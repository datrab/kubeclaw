import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

// Keep Forge worktrees under the fixture repository for gateway-relative result paths.
// The Ops controller owns the separate run journal and file observer paths.
export function opsLayout(parent: string, run: string, resume: boolean, dryRun: boolean) {
  if (!/^ops-test-[a-z0-9][a-z0-9-]{0,39}$/.test(run) || resume || !dryRun) {
    throw new Error('OPS_PREPARATION_ARGUMENT_INVALID');
  }
  if (!path.isAbsolute(parent)) throw new Error('OPS_PARENT_INVALID');
  if (!fs.existsSync(parent)) fs.mkdirSync(parent, { mode: 0o700 });
  if (fs.realpathSync(parent) !== parent) throw new Error('OPS_PARENT_INVALID');
  const root = path.join(parent, run);
  fs.mkdirSync(root, { mode: 0o700 });
  return { root, storageRoot: path.join(root, 'state'), telemetry: path.join(root, 'telemetry') };
}

// The gateway needs repository-relative result and workspace paths. Reserve only
// these two empty namespaces in the isolated checkout, never the project .swarm.
export function opsRuntimePaths(root: string, repo: string) {
  const local = path.join(repo, '.swarm');
  const workspaces = path.join(local, 'forge-worktrees');
  const runtimeResults = path.join(local, 'runtime-results');
  fs.mkdirSync(local, { recursive: true, mode: 0o700 });
  if (fs.realpathSync(local) !== local) throw new Error('OPS_RUNTIME_ROOT_INVALID');
  for (const dir of [workspaces, runtimeResults]) fs.mkdirSync(dir, { mode: 0o700 });
  const exclude = path.join(repo, '.git', 'info', 'exclude');
  fs.appendFileSync(exclude, '\n/.swarm/forge-worktrees/\n/.swarm/runtime-results/\n');
  return { workspaces, runtimeResults, stateRoot: path.join(root, 'runtime'), artifacts: path.join(root, 'artifacts') };
}

// Publish only after registry validation. This is a review candidate, never start authority.
export function publishCandidate(root: string, run: string) {
  const digest = (name: string) => createHash('sha256').update(fs.readFileSync(path.join(root, name))).digest('hex');
  const candidate = { run, 'platform.json': digest('platform.json'), 'pipeline.json': digest('pipeline.json') };
  fs.writeFileSync(path.join(root, 'candidate.json'), JSON.stringify(candidate) + '\n', { flag: 'wx', mode: 0o600 });
}

export function installedNovaPlatform(config: Record<string, any>) {
  // Buster executes the resolved plan remotely. No local command execution in Nova.
  const providers = { ...config.providers };
  const adapters = { ...config.adapters };
  delete providers['command.execute'];
  delete adapters['kubeclaw.command-runner:command'];
  if (providers['test.plan.execute'] !== 'kubeclaw.remote-test-gate:plan') {
    throw new Error('OPS_REMOTE_GATE_REQUIRED');
  }
  const roots = ['/app/skills/plugins'];
  return { ...config, installationRoots: roots, trustedBuiltinRoots: roots, adapters, providers };
}

export async function validateInstalledNova(root: string) {
  // Resolve the installed facade exactly as the production Ops controller does.
  const entrypoint = 'file:///app/skills/pipeline.ts';
  const engine = await import(entrypoint);
  const platform = engine.loadPlatformConfig(path.join(root, 'platform.json'));
  if (platform.storageRoot !== path.join(root, 'state')) throw new Error('OPS_STORAGE_ROOT_INVALID');
  const graph = engine.loadPipelineDefinition(path.join(root, 'pipeline.json'));
  return engine.validatePipelineRuntimeV2(platform, graph);
}

// Use the same operator-owned primary model for the seed and dispatch. Never
// select a model from the application repository or silently fall back.
export function opsModel(config: Record<string, any>, requested?: string) {
  const defaults = config.agents?.defaults;
  const primary = defaults?.model?.primary;
  const allowed = defaults?.modelPolicy?.allow;
  if (typeof primary !== 'string' || !primary.trim() || !Array.isArray(allowed) || !allowed.includes(primary)) {
    throw new Error('OPS_PRIMARY_MODEL_NOT_ALLOWED');
  }
  if (requested !== undefined && requested !== primary) throw new Error('OPS_MODEL_OVERRIDE_INVALID');
  return primary;
}

export function installedOpsModel(requested?: string) {
  return opsModel(JSON.parse(fs.readFileSync('/home/node/.openclaw/openclaw.json', 'utf8')), requested);
}
