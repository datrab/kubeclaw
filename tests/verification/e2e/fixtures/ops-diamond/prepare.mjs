#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import { checkLocation, checkRepository } from './isolation.mjs';

const [run, checkout, requested, mode, ...extra] = process.argv.slice(2);
const remote = checkout === '--registered';
function registration() {
  const fail = () => { throw new Error('OPS_PROJECT_REGISTRATION_INVALID'); };
  if (!/^[a-zA-Z0-9-]{1,39}\/[a-zA-Z0-9_.-]{1,100}$/.test(requested ?? '') || mode !== undefined) fail();
  const record = JSON.parse(fs.readFileSync(0,'utf8'));
  if (record.repository !== requested || record.profile !== 'http-diamond-v1' ||
      typeof record.revision !== 'string') fail();
  return record;
}
const profile = remote ? registration() : null;
const revision = remote ? profile.revision : requested;
if (!/^ops-test-[a-z0-9][a-z0-9-]{0,39}$/.test(run ?? '') || (!remote && !path.isAbsolute(checkout ?? '')) ||
    !/^[0-9a-f]{40}$/.test(revision ?? '') || extra.length || (mode !== undefined && mode !== '--seed-only')) {
  throw new Error('Usage: node tests/verification/e2e/fixtures/ops-diamond/prepare.mjs ops-test-<new-id> (--registered <owner/repository> | <absolute-project-checkout> <commit-sha> [--seed-only])');
}
const root = fileURLToPath(new URL('../../../../../', import.meta.url));
const source = remote ? null : fs.realpathSync(checkout);
if (!remote) {
  checkLocation(root, source);
  const read = (...args) => execFileSync('git', ['-C', source, ...args], {encoding:'utf8'}).trim();
  if (read('rev-parse','--show-toplevel') !== source || read('rev-parse','HEAD') !== revision ||
      read('status','--porcelain') !== '') throw new Error('OPS_PROJECT_REVISION_MISMATCH');
}
const e2e = path.join(root, 'tests/verification/e2e');
const blueprint = JSON.parse(fs.readFileSync(new URL('./blueprint.json', import.meta.url), 'utf8'));

process.env.REAL_E2E_HTTP_DIAMOND = '1';
process.env.REAL_E2E_EXECUTION_BOUNDARY = 'full';
const parent = mode === '--seed-only' ? process.cwd() : '/home/node/.openclaw/workspace/ops-projects';
if (!mode) {
  const required = ['OPENCLAW_GATEWAY_TOKEN', 'BUSTER_V2_TOKEN', 'BUSTER_SOURCE_ATTESTATION_PRIVATE_KEY',
    'BUSTER_GATEWAY_TOKEN', 'BUSTER_GATEWAY_REPOSITORY_ROOT', 'KUBECLAW_CAPABILITY_PROVIDERS', 'DISCORD_WEBHOOK'];
  const missing = required.filter(name => !process.env[name]);
  for (const file of ['/app/skills/pipeline.ts', '/app/skills/plugins']) if (!fs.existsSync(file)) missing.push(file);
  if (missing.length) throw new Error('OPS_PREREQUISITES_MISSING ' + missing.join(', '));
  if (fs.existsSync('/home/node/.openclaw/workspace/ops-tests/' + run)) throw new Error('OPS_RUN_EXISTS');
}
checkLocation(root, path.join(parent, run));
if (!fs.existsSync(parent)) fs.mkdirSync(parent, {mode:0o700});
assert.equal(fs.realpathSync(parent), parent);
const repo = path.join(parent, run);
fs.mkdirSync(repo, {mode:0o700});
const git = (...args) => execFileSync('git', ['-C',repo,...args], {encoding:'utf8'}).trim();
const commit = message => {
  git('add','--force','--','Projects');
  git('-c','user.name=Nova acceptance','-c','user.email=nova@example.invalid','commit','-qm',message);
  return git('rev-parse','HEAD');
};
git('init','-q','-b','main');
checkRepository(root, repo);
// Fetch the pinned commit directly, with no configured push remote or shared object database.
if (remote) {
  const {fetchProject,fetchApprovedProject}=await import('../../github-checkout.mjs');
  const policy=JSON.parse(fs.readFileSync(path.join(e2e,'registered-project.json'),'utf8'));
  if(policy.transport==='gh'&&profile.transport==='gh')fetchApprovedProject(repo,profile.repository,revision,policy);
  else if(policy.transport==='github-app'&&!profile.transport)await fetchProject(repo,profile.repository,revision);
  else throw Error('OPS_PROJECT_TRANSPORT_MISMATCH');
} else git('fetch','-q','--no-tags','--no-recurse-submodules',source,revision);
assert.equal(git('rev-parse','FETCH_HEAD'),revision);
if (git('ls-tree','-r','-z',revision).split('\0').some(entry => entry && !/^100(?:644|755) blob /.test(entry))) {
  throw new Error('OPS_PROJECT_UNSUPPORTED_ENTRY');
}
git('checkout','-q','-B','main',revision);
checkRepository(root, repo);
if (remote) {
  const ids = fs.readdirSync(path.join(repo,'Projects'),{withFileTypes:true})
    .filter(d=>d.isDirectory() && fs.existsSync(path.join(repo,'Projects',d.name,'src','blueprint.json')));
  if (ids.length!==1 || !/^[a-z][a-z0-9-]{0,47}$/.test(ids[0].name)) throw Error('OPS_BLUEPRINT_AMBIGUOUS');
  blueprint.id=ids[0].name;
}
const project = path.join(repo, 'Projects', blueprint.id, 'src');
const swarm = path.join(project, '.swarm');
assert.deepEqual(JSON.parse(fs.readFileSync(path.join(project,'blueprint.json'),'utf8')),blueprint);
const {buildProgress, writeRealE2ESwarmFiles, materializeManifest} = await import('../../real-run-workspace.mjs');
const { realE2ERegistryTarget } = await import('../../registry-target.mjs');
if (!process.env.KUBECLAW_REGISTRY_CONFIG) {
  const {parse} = await import('yaml');
  const production = path.join(root, 'gitops/production');
  const config = JSON.parse(fs.readFileSync(path.join(production, 'config.json'),'utf8'));
  const overlay = fs.realpathSync(path.resolve(root, config.overlays.buster));
  if (!overlay.startsWith(production + path.sep)) throw new Error('OPS_REGISTRY_OVERLAY_INVALID');
  const {registry} = parse(fs.readFileSync(overlay, 'utf8')).runtimeInfrastructure;
  process.env.KUBECLAW_REGISTRY_CONFIG = JSON.stringify({schemaVersion:'registry-clients.v1',registry});
}
// Some Nova images still export the old host. Accept only an exact match
// with the validated operator endpoint and pass only the current contract on.
const { KUBECLAW_LOCAL_REGISTRY: inheritedHost, ...environment } = process.env;
const target = realE2ERegistryTarget(environment);
if (inheritedHost !== undefined && inheritedHost !== target.host) throw Error('OPS_REGISTRY_HOST_MISMATCH');
delete process.env.KUBECLAW_LOCAL_REGISTRY;
// The source template is bound before policy evaluation. It is not a prebuilt release.
const sourceDockerfile = process.env.REAL_E2E_DEPLOYMENT_IMAGE ? null : fs.readFileSync(path.join(project,'Dockerfile'),'utf8');
const opsModel = mode ? undefined : (await import('../../ops-layout.mts')).installedOpsModel();
const progress = buildProgress({projectName: blueprint.id, runId: run, sourceDockerfile, opsModel});
// Use the existing fixture lease to allow live inspection until expiry.
if (!mode) progress.real_e2e.kubernetes_fixture.retention_mode = 'retain';
assert.deepEqual(Object.keys(progress.modules).sort(), blueprint.modules.map(m => m.id));
for (const m of blueprint.modules) {
  const resolved = progress.modules[m.id];
  assert.deepEqual(resolved.owned_paths, m.ownedPaths);
  assert.deepEqual(resolved.depends_on, m.dependsOn);
  assert.equal(resolved.role, m.role);
}
progress.real_e2e.coverage_base_revision = revision;
materializeManifest(project, progress);
// Bind the project's reviewed browser pair to the same revision as its application.
const visualRoot = revision + ':Projects/' + blueprint.id + '/src/.swarm/';
writeRealE2ESwarmFiles(swarm, progress, {
  manifest: git('show', visualRoot + 'visual/baselines.json') + '\n',
  profiles: git('show', visualRoot + 'browser-profiles.json') + '\n',
});
fs.writeFileSync(path.join(swarm, 'progress.json'), JSON.stringify(progress, null, 2)+'\n');
const baseline = commit('Bind module contracts, acceptance policy and deployment seed' +
  (remote ? '\n\nProject: ' + blueprint.id +
    '\nSource: ' + profile.repository + '@' + revision : ''));
assert.equal(git('status','--porcelain'), '');
if (!mode) {
  execFileSync(process.execPath, [path.join(e2e,'run-v2-production-pipeline.mts'),
    '--project', blueprint.id, '--repo', repo, '--dry-run','true','--parallel-diamond','true','--ops-prepare',run],
    {cwd:root, stdio:'inherit'});
}
console.log(JSON.stringify({run, revision, baseline, repo, status:mode ? 'seeded' : 'candidate', execution:false}));
