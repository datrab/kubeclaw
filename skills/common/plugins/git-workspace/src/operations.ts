import fs from 'node:fs';
import path from 'node:path';
import type { AdapterInvocation } from '@kubeclaw/plugin-sdk';
import type { GitRunner } from './runner.ts';
import { recordWorkspaceOwner, verifyWorkspaceOwner } from './workspace-ownership.ts';
import { verifyApprovedGitSource, verifyApprovedWorkspace, verifyApprovedTransition, verifyWorkspaceCommit, pinnedMergeRevision } from './review-source.ts';
import { authorizedDirectory, canonicalExistingDirectory, commitMessage, gitRef, gitToken, pathInside, scopedPaths, workspaceDestination } from './values.ts';

interface GitContext { readonly roots: readonly string[]; readonly workspaceRoot: string; readonly runner: GitRunner; }
type Result = Readonly<Record<string, unknown>>;

async function createWorkspace(ctx: GitContext, invocation: AdapterInvocation): Promise<Result> {
  const { request, signal } = invocation;
  const repository = authorizedDirectory(request.payload.repositoryRoot ?? request.resource.canonicalId, ctx.roots, 'repositoryRoot');
  if (request.resource.canonicalId !== repository) throw new Error('GIT_RESOURCE_MISMATCH');
  const workspace = workspaceDestination(request.payload.workspacePath, ctx.workspaceRoot);
  const branch = gitToken(request.payload.branch, 'branch');
  const approved = await verifyApprovedGitSource(repository, invocation, ctx.runner);
  await verifyApprovedWorkspace(repository, invocation, ctx.runner);
  await ctx.runner.run(repository, ['worktree', 'add', '-b', branch, '--', workspace, approved ?? gitToken(request.payload.baseRef, 'baseRef')], signal);
  const canonical = canonicalExistingDirectory(workspace, 'workspacePath');
  if (!pathInside(canonical, ctx.workspaceRoot)) throw new Error(`GIT_PATH_DENIED:${canonical}`);
  const revision = await ctx.runner.run(canonical, ['rev-parse', '--verify', 'HEAD'], signal);
  const sourceRevision = String(revision.stdout).trim();
  if (approved && sourceRevision !== approved) throw new Error('SOURCE_APPROVAL_WORKSPACE_MISMATCH');
  const workspaceReference = { schemaVersion: 'runtime-workspace.v1' as const, repositoryRoot: repository,
    workspaceRoot: ctx.workspaceRoot, workspacePath: canonical, branch, sourceRevision, owner: request.attempt };
  recordWorkspaceOwner(workspaceReference);
  return { workspace: canonical, sourceRevision, workspaceReference };
}

async function removeWorkspace(ctx: GitContext, invocation: AdapterInvocation): Promise<Result> {
  const { request, signal } = invocation;
  const repository = authorizedDirectory(request.payload.repositoryRoot ?? request.resource.canonicalId, ctx.roots, 'repositoryRoot');
  if (request.resource.canonicalId !== repository) throw new Error('GIT_RESOURCE_MISMATCH');
  const workspace = request.payload.workspacePath;
  if (request.payload.workspaceReference !== undefined) {
    const ref = verifyWorkspaceOwner(request.payload.workspaceReference, request.attempt, ctx.workspaceRoot);
    if (ref.repositoryRoot !== repository || ref.workspacePath !== workspace || ref.branch !== request.payload.branch) throw new Error('GIT_WORKSPACE_RESOURCE_MISMATCH');
  }
  if (typeof workspace !== 'string' || !path.isAbsolute(workspace) || path.resolve(workspace) !== workspace || !pathInside(workspace, ctx.workspaceRoot) || workspace === ctx.workspaceRoot) throw new Error(`GIT_PATH_DENIED:${String(workspace)}`);
  const branch = request.payload.branch === undefined ? undefined : gitToken(request.payload.branch, 'branch');
  const existed = fs.existsSync(workspace);
  if (existed) await ctx.runner.run(repository, ['worktree', 'remove', '--force', '--', authorizedDirectory(workspace, [ctx.workspaceRoot], 'workspacePath')], signal);
  if (branch) await ctx.runner.run(repository, ['branch', '-D', '--', branch], signal);
  return { removed: existed, branchRemoved: branch !== undefined };
}

async function syncPaths(ctx: GitContext, workspace: string, invocation: AdapterInvocation): Promise<Result> {
  const { request, signal } = invocation;
  const ref = gitRef(request.payload.ref, 'ref');
  await verifyApprovedGitSource(workspace, invocation, ctx.runner);
  const resolved = await ctx.runner.run(workspace, ['rev-parse', '--verify', `${ref}^{tree}`], signal);
  const tree = String(resolved.stdout).trim();
  if (!/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(tree)) throw new Error('GIT_SYNC_TREE_INVALID');
  const synced: Array<{ path: string; action: 'created' | 'updated' }> = [];
  const missing: string[] = [];
  for (const file of scopedPaths(request.payload.paths, workspace)) {
    const listing = await ctx.runner.run(workspace, ['--literal-pathspecs', 'ls-tree', '-z', '--full-tree', tree, '--', file], signal);
    if (listing.stdout === '') { missing.push(file); continue; }
    const metadata = String(listing.stdout);
    if (!/^[0-7]{6} blob [a-f0-9]{40,64}\t/.test(metadata) || metadata.slice(metadata.indexOf('\t') + 1) !== `${file}\0`) throw new Error(`GIT_SYNC_NOT_A_FILE:${file}`);
    const remote = await ctx.runner.run(workspace, ['show', `${tree}:${file}`], signal);
    const destination = path.join(workspace, file);
    const local = fs.existsSync(destination) ? fs.readFileSync(destination, 'utf8') : undefined;
    const localMode = fs.existsSync(destination) ? fs.lstatSync(destination) : undefined;
    const modeMatches = localMode?.isFile() && (localMode.mode & 0o111 ? '100755' : '100644') === metadata.slice(0, 6);
    if (local !== undefined && local === String(remote.stdout) && modeMatches) continue;
    await ctx.runner.run(workspace, ['--literal-pathspecs', 'checkout', tree, '--', file], signal);
    synced.push({ path: file, action: local === undefined ? 'created' : 'updated' });
  }
  return { synced, missing };
}

function verifyOperationWorkspace(ctx: GitContext, workspace: string, invocation: AdapterInvocation): void {
  const { request } = invocation;
  if (request.payload.workspaceReference !== undefined) {
    const ref = verifyWorkspaceOwner(request.payload.workspaceReference, request.attempt, ctx.workspaceRoot);
    const matches = request.capability === 'git.merge'
      ? ref.repositoryRoot === workspace && request.payload.sourceRef === ref.branch
      : ref.workspacePath === workspace;
    if (!matches) throw new Error('GIT_WORKSPACE_RESOURCE_MISMATCH');
  }
}

async function workspaceOperation(ctx: GitContext, workspace: string, invocation: AdapterInvocation): Promise<Result> {
  const { request, signal } = invocation;
  verifyOperationWorkspace(ctx, workspace, invocation);
  if (request.capability === 'git.commit' && request.operation === 'commit') {
    await verifyWorkspaceCommit(workspace, invocation, ctx.runner);
    await verifyApprovedGitSource(workspace, invocation, ctx.runner, true);
    const paths = scopedPaths(request.payload.paths, workspace);
    await ctx.runner.run(workspace, ['add', '--', ...paths], signal);
    const result = await ctx.runner.run(workspace, ['commit', '-m', commitMessage(request.payload.message), '--', ...paths], signal);
    const revision = await ctx.runner.run(workspace, ['rev-parse', '--verify', 'HEAD'], signal);
    await verifyWorkspaceCommit(workspace, invocation, ctx.runner, String(revision.stdout).trim());
    await verifyApprovedTransition(workspace, invocation, ctx.runner, String(revision.stdout).trim());
    return { ...result, sourceRevision: String(revision.stdout).trim() };
  }
  if (request.capability === 'git.merge' && request.operation === 'merge') {
    await verifyApprovedGitSource(workspace, invocation, ctx.runner);
    const source = await ctx.runner.run(workspace, ['rev-parse', '--verify', `${gitToken(request.payload.sourceRef, 'sourceRef')}^{commit}`], signal);
    const sourceRevision = pinnedMergeRevision(invocation, String(source.stdout).trim());
    await verifyApprovedWorkspace(workspace, invocation, ctx.runner, sourceRevision);
    const result = await ctx.runner.run(workspace, ['merge', '--no-edit', '--no-ff', sourceRevision], signal);
    const revision = await ctx.runner.run(workspace, ['rev-parse', '--verify', 'HEAD'], signal);
    await verifyApprovedTransition(workspace, invocation, ctx.runner, String(revision.stdout).trim());
    return { ...result, sourceRevision: String(revision.stdout).trim() };
  }
  if (request.capability === 'git.sync' && request.operation === 'sync_paths') return syncPaths(ctx, workspace, invocation);
  if (request.capability === 'git.sync' && request.operation === 'fetch') return ctx.runner.run(workspace, ['fetch', '--prune', '--', gitToken(request.payload.remote ?? 'origin', 'remote')], signal);
  if (request.capability === 'git.sync' && request.operation === 'rebase') return ctx.runner.run(workspace, ['rebase', '--', gitRef(request.payload.upstreamRef, 'upstreamRef')], signal);
  if (request.capability === 'git.sync' && request.operation === 'push') {
    const remote = gitToken(request.payload.remote ?? 'origin', 'remote');
    return ctx.runner.run(workspace, ['push', '--porcelain', '--', remote, `${gitRef(request.payload.localRef, 'localRef')}:${gitRef(request.payload.remoteRef, 'remoteRef')}`], signal);
  }
  throw new Error(`GIT_OPERATION_UNSUPPORTED:${request.capability}:${request.operation}`);
}

// One Nova runtime can dispatch multiple Forge stages into distinct worktrees.
// Serialize the full merge transaction including source checks and HEAD capture.
const mergeTails = new Map<string, Promise<void>>();

async function mergeInOrder(ctx: GitContext, workspace: string, invocation: AdapterInvocation): Promise<Result> {
  const prior = mergeTails.get(workspace);
  let release!: () => void;
  const tail = new Promise<void>(resolve => { release = resolve; });
  mergeTails.set(workspace, tail);
  try {
    await prior;
    if (invocation.signal.aborted) throw new Error('ADAPTER_CANCELLED');
    if (!invocation.confidential) invocation.fence.assertCurrent();
    return await workspaceOperation(ctx, workspace, invocation);
  } finally {
    release();
    if (mergeTails.get(workspace) === tail) mergeTails.delete(workspace);
  }
}

export async function invokeGit(ctx: GitContext, invocation: AdapterInvocation): Promise<Result> {
  const { request } = invocation;
  if (request.capability === 'git.workspace.create' && request.operation === 'create') return createWorkspace(ctx, invocation);
  if (request.capability === 'git.workspace.remove' && request.operation === 'remove') return removeWorkspace(ctx, invocation);
  const workspace = authorizedDirectory(request.resource.canonicalId, [ctx.workspaceRoot, ...ctx.roots], 'workspace');
  if (request.capability === 'git.merge' && request.operation === 'merge') return mergeInOrder(ctx, workspace, invocation);
  return workspaceOperation(ctx, workspace, invocation);
}
