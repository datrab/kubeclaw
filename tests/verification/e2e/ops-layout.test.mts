import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { opsLayout, publishCandidate } from './ops-layout.mts';

test('Ops dry run publishes a candidate but cannot start or replace a run', t => {
  const parent = fs.mkdtempSync(fs.realpathSync(tmpdir()) + '/ops-layout-');
  t.after(() => fs.rmSync(parent, { recursive: true, force: true }));
  const run = 'ops-test-live-diamond';
  assert.throws(() => opsLayout(parent, '../escape', false, true));
  assert.throws(() => opsLayout(parent, run, true, true));
  assert.throws(() => opsLayout(parent, run, false, false));
  const { root, storageRoot, telemetry } = opsLayout(parent, run, false, true);
  assert.throws(() => opsLayout(parent, run, false, true));
  assert.equal(telemetry, root + '/telemetry');
  fs.writeFileSync(root + '/platform.json', JSON.stringify({ storageRoot }));
  fs.writeFileSync(root + '/pipeline.json', '{}');
  publishCandidate(root, run);
  assert.throws(() => publishCandidate(root, run));
  assert.equal(fs.existsSync(root + '/approved.json'), false);
  const code = fs.readFileSync(new URL('../../../tools/ops-mcp/src/nova-command.txt', import.meta.url), 'utf8')
    .replaceAll('/home/node/.openclaw/workspace/ops-tests', parent)
    .replaceAll('/app/skills/pipeline.ts', parent + '/stub.mjs');
  fs.writeFileSync(parent + '/stub.mjs', `
    import fs from 'node:fs';
    export const loadPlatformConfig = file => JSON.parse(fs.readFileSync(file, 'utf8'));
    export const loadPipelineDefinition = loadPlatformConfig;
  `);
  const call = (action: string) => JSON.parse(execFileSync(process.execPath,
    ['--input-type=module', '--eval', code, '--', action, run], { encoding: 'utf8' })).state;
  assert.equal(call('start'), 'unprepared');
  fs.renameSync(root + '/candidate.json', root + '/approved.json');
  assert.equal(call('status'), 'prepared');
  fs.appendFileSync(root + '/pipeline.json', ' ');
  assert.equal(call('status'), 'unavailable');
});
