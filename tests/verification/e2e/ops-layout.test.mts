import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { installedNovaPlatform, opsLayout, opsModel, opsRuntimePaths, publishCandidate } from './ops-layout.mts';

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

test('Ops runtime uses bundled Nova plugins with remote Buster and no local runner', () => {
  const local = {
    installationRoots: ['/source/skills/buster/plugins'],
    trustedBuiltinRoots: ['/source/skills/buster/plugins'],
    providers: { 'command.execute': 'kubeclaw.command-runner:command', 'test.plan.execute': 'kubeclaw.remote-test-gate:plan' },
    adapters: { 'kubeclaw.command-runner:command': {}, 'kubeclaw.remote-test-gate:plan': { authentication: 'bearer' } },
  };
  const projected = installedNovaPlatform(local);
  assert.deepEqual(projected.installationRoots, ['/app/skills/plugins']);
  assert.deepEqual(projected.trustedBuiltinRoots, projected.installationRoots);
  assert.deepEqual(projected.providers, { 'test.plan.execute': 'kubeclaw.remote-test-gate:plan' });
  assert.deepEqual(projected.adapters, { 'kubeclaw.remote-test-gate:plan': { authentication: 'bearer' } });
  assert.equal(Object.keys(local.adapters).length, 2);
  assert.throws(() => installedNovaPlatform({ ...local, providers: {} }), /REMOTE_GATE_REQUIRED/);
});

test('Ops runtime writes leave review HEAD clean without hiding project files', t => {
  const parent = fs.mkdtempSync(fs.realpathSync(tmpdir()) + '/ops-review-');
  t.after(() => fs.rmSync(parent, { recursive: true, force: true }));
  const repo = parent + '/project';
  const git = (...args: string[]) => execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8' }).trim();
  fs.mkdirSync(repo);
  git('init', '-q');
  fs.mkdirSync(repo + '/Projects/sample/src/.swarm', { recursive: true });
  const source = 'Projects/sample/src/index.html';
  fs.writeFileSync(repo + '/' + source, 'baseline');
  git('add', source);
  git('-c', 'user.email=test@example.invalid', '-c', 'user.name=test', 'commit', '-qm', 'baseline');
  const { root } = opsLayout(parent, 'ops-test-clean', false, true);
  const paths = opsRuntimePaths(root, repo);
  for (const dir of Object.values(paths)) {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(dir + '/generated', 'runtime');
  }
  const status = () => git('status', '--porcelain=v1', '--untracked-files=all');
  assert.equal(status(), '');
  assert.throws(() => opsRuntimePaths(root, repo));
  fs.appendFileSync(repo + '/' + source, 'edit');
  fs.writeFileSync(repo + '/Projects/sample/src/.swarm/unexpected', 'unexpected');
  assert.match(status(), /M Projects\/sample\/src\/index.html/u);
  assert.match(status(), /\?\? Projects\/sample\/src\/\.swarm\/unexpected/u);
});

test('Ops dispatch follows the installed primary and rejects stale choices', () => {
  const defaults = { model: { primary: 'provider/current' }, modelPolicy: { allow: ['provider/current', 'provider/other'] } };
  const config = { agents: { defaults } };
  assert.equal(opsModel(config), 'provider/current');
  assert.throws(() => opsModel(config, 'provider/other'), /OPS_MODEL_OVERRIDE_INVALID/u);
  defaults.model.primary = 'provider/other';
  assert.equal(opsModel(config), 'provider/other');
  defaults.model.primary = 'provider/removed';
  assert.throws(() => opsModel(config), /OPS_PRIMARY_MODEL_NOT_ALLOWED/u);
  assert.throws(() => opsModel({}), /OPS_PRIMARY_MODEL_NOT_ALLOWED/u);
});
