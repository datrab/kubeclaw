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
