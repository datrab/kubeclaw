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
