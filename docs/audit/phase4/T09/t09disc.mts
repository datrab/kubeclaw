import {resolveCapabilityGrants,validatePipelineDefinitionAgainstRegistry} from '@kubeclaw/nova-core';
import { checkLegacyProjectImport } from './project-legacy-import-cases.mts';
import { gateCoverageDigest } from '@kubeclaw/pipeline-test-gate-contract';
import { PORTABLE_JSON_ENCODING } from '@kubeclaw/plugin-sdk';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { buildRegistry, discoverPackages, resolveTestPlan, validatePipelineRuntimeV2 } from '@kubeclaw/nova-core';

const root = path.resolve('.');
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'nova-project-proof-'));
try {
  const archive = process.argv[2];
  let runtime = path.join(root, 'skills/nova');
  let pluginRoots = ['common', 'nova'].map(role => path.join(root, `skills/${role}/plugins`));
  if (archive) {
    const extracted = path.join(temporary, 'runtime'); fs.mkdirSync(extracted);
    execFileSync('tar', ['-xzf', path.resolve(archive), '-C', extracted]);
    const entries = fs.readdirSync(extracted); assert.equal(entries.length, 1);
    runtime = path.join(extracted, entries[0]!, 'skills'); pluginRoots = [path.join(runtime, 'plugins')];
  }
  const compilerFile = archive ? path.join(runtime, 'packages/nova-project/compiler.ts') : path.join(runtime, 'project/compiler.ts');
  const { compileProject } = await import(pathToFileURL(compilerFile).href);
  const repo = path.join(temporary, 'repository'); const workspaces = path.join(temporary, 'workspaces');
  fs.mkdirSync(repo); fs.mkdirSync(workspaces);
  fs.writeFileSync(path.join(repo, 'README.md'), 'compiler proof\n');
  for (const moduleId of ['app','library']) {
    fs.mkdirSync(path.join(repo,'modules',moduleId),{recursive:true});
    fs.writeFileSync(path.join(repo,'modules',moduleId,'FORGE.md'),'```kubeclaw-deliverables\n'+JSON.stringify({schemaVersion:'forge-deliverables.v1',moduleId,substep:null,deliverables:[]})+'\n```');
  }
  execFileSync('git', ['init', '-q', repo]);
  execFileSync('git', ['-C', repo, 'add', '.']);
  execFileSync('git', ['-C', repo, '-c', 'user.name=Proof', '-c', 'user.email=proof@example.invalid', 'commit', '-qm', 'baseline']);
  const baseline = execFileSync('git', ['-C', repo, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  const providersRoot = path.join(root, 'skills/buster/plugins');
  const registry = buildRegistry(discoverPackages({ installationRoots: [providersRoot], trustPolicy: {
    trustedBuiltinRoots: [providersRoot], allowedSourceDigests: new Map(), verifiedAttestations: new Map(), verifierId: 'project-proof' } }));
  const limits = { cpuMillis: 30000, memoryBytes: 512 * 1024 * 1024, logBytes: 1024 * 1024, artifactBytes: 1024 * 1024, artifactFiles: 16, processes: 16 };
  const runId = 'run:project-proof';
  const module = (id: string, dependsOn: string[]) => {
    const requirements = [{ id: `${id}-works`, statement: `${id} must satisfy its source assertions.` }];
    const requiredChecks = [{ checkId: `${id}-check`, requirementRefs: [{ moduleId: id, requirementId: `${id}-works` }], nodeIds: ['unit/assertion'] }];
    const unsignedCoverage = { schemaVersion: 'gate-coverage.v1' as const, projectId: 'proof', kind: 'module' as const, baseRevision: baseline,
      modules: [{ moduleId: id, ownedPaths: [id], requirements }], integrationRequirements: [], requiredChecks };
    const coverage = { ...unsignedCoverage, policyDigest: gateCoverageDigest(unsignedCoverage) };
    const plan = resolveTestPlan({ planId: `plan:${id}`, runId, project: 'proof', scope: { moduleId: id, gateId: null },
      createdAt: '2026-09-06T00:00:00Z', registry,
      declaration: { coverage, suites: { unit: { uses: 'kubeclaw.unit-suite@1', add: {
        assertion: { uses: 'kubeclaw.direct-command@1', mode: 'blocking', config: {
          executable: 'node', args: ['--test'], workingDirectory: '.', resultMode: 'exit-code' } },
      } } } },
      suiteTemplates: [JSON.parse(fs.readFileSync(path.join(root, 'contracts/pipeline-test-gate/v1/suites/unit.v1.json'), 'utf8'))],
      facts: { changedPaths: [], moduleType: 'service', pipelineStage: 'test' },
      policy: { defaultTimeoutMs: 30000, maximumTimeoutMs: 60000, defaultLimits: limits, maximumLimits: limits,
        maximumRetryCount: 1, maximumMatrixSize: 4, maximumNodes: 8, defaultConcurrencyLimit: 1, maximumConcurrencyLimits: { unit: 4 } } });
    return { id, dependsOn, blueprint:{modulePath:`modules/${id}`,serveDockerfile:null,apiSpecFile:null}, task: `Implement ${id}.`, ownedPaths: [id], requirements,
      implementation: { agent: 'forge' }, review: { agent: 'echo' }, lint: { policyPath: path.join(temporary, 'lint.json'), policyProject: 'proof' },
      test: { agent: 'buster', requiredChecks, providerPlan: { repositoryId: 'proof', plan,
        grants: Object.fromEntries(plan.nodes.map(node => [node.id, ['command.execute']])), maximumConcurrency: 1, submittedAt: plan.createdAt, timeoutMs: 60000 } } };
  };
  const project: any = { schemaVersion: 'nova-project.v2', id: 'proof', runId, repositoryRoot: repo, workspaceRoot: workspaces,
    baseRevision: baseline, architecture: {ref:'HEAD',requiredFiles:['README.md']}, modules: [module('app', ['library']), module('library', [])] };
  const finalModules = project.modules.map((item: any) => ({ moduleId: item.id, ownedPaths: item.ownedPaths, requirements: item.requirements }))
    .sort((a: any, b: any) => a.moduleId.localeCompare(b.moduleId));
  const integrationRequirements = [{ id: 'integration', statement: 'The application consumes the library correctly.' }];
  const requiredChecks = [{ checkId: 'integration', requirementRefs: [
    ...finalModules.flatMap((item: any) => item.requirements.map((requirement: any) => ({ moduleId: item.moduleId, requirementId: requirement.id }))),
    { moduleId: null, requirementId: 'integration' }], nodeIds: ['integrated'] }];
  const unsignedCoverage = { schemaVersion: 'gate-coverage.v1' as const, projectId: 'proof', kind: 'cumulative' as const,
    baseRevision: baseline, modules: finalModules, integrationRequirements, requiredChecks };
  const finalCoverage = { ...unsignedCoverage, policyDigest: gateCoverageDigest(unsignedCoverage) };
  const finalPlan = resolveTestPlan({ planId: 'plan:final', runId, project: 'proof', scope: { moduleId: null, gateId: 'final-test' },
    createdAt: '2026-09-09T00:00:00Z', registry, declaration: { coverage: finalCoverage, tests: { integrated: {
      uses: 'kubeclaw.direct-command@1', config: { executable: 'node', args: ['--test'], resultMode: 'exit-code' } } } },
    suiteTemplates: [], facts: { changedPaths: [], moduleType: null, pipelineStage: null },
    policy: { defaultTimeoutMs: 30000, maximumTimeoutMs: 60000, defaultLimits: limits, maximumLimits: limits,
      maximumRetryCount: 1, maximumMatrixSize: 4, maximumNodes: 8, defaultConcurrencyLimit: 1, maximumConcurrencyLimits: {} } });
  project.final = { lint: project.modules[0].lint, integrationRequirements, test: { requiredChecks,
    providerPlan: { ...project.modules[0].test.providerPlan, plan: finalPlan, grants: { integrated: ['command.execute'] } } } };
  const compiled = compileProject(project);
  const artifact = (namespace: string) => ({ allowedNamespaces: [namespace] });
  const origins = ['http://127.0.0.1:9'];
  const platform = {
    schemaVersion: 'pipeline-platform.v2', installationRoots: pluginRoots, trustedBuiltinRoots: pluginRoots,
    externalTrust: { allowedSourceDigests: {}, verifiedAttestations: {} },
    providers: {
      'runtime.dispatch': 'kubeclaw.runtime-dispatch:runtime', 'network.http': 'kubeclaw.network-http:http',
      'secrets.read': 'kubeclaw.secret-resolver:secrets', 'artifacts.read': 'kubeclaw.artifact-store:artifact-store', 'artifacts.write': 'kubeclaw.artifact-store:artifact-store',
      'git.workspace.create': 'kubeclaw.git-workspace:git', 'git.workspace.remove': 'kubeclaw.git-workspace:git', 'git.commit': 'kubeclaw.git-workspace:git', 'git.merge': 'kubeclaw.git-workspace:git',
      'git.sync':'kubeclaw.git-workspace:git','state.append':'kubeclaw.state-store:state',
      'git.repository.read': 'kubeclaw.repository-adapter:repository', 'lint.execute': 'kubeclaw.lint:executor', 'test.plan.execute': 'kubeclaw.remote-test-gate:plan',
    },
    grants: {
      'kubeclaw.preflight-contract:source': {'git.repository.read':{allowedPrefixes:['.']},'artifacts.write':artifact('kubeclaw.preflight-contract')},
      'kubeclaw.blueprint-sync:sync': {'git.sync':{allowedRoots:[repo]},'git.commit':{allowedRoots:[repo]},'state.append':{allowedNamespaces:['kubeclaw.blueprint-sync']},'artifacts.read':{allowedNamespaces:['kubeclaw.preflight-contract','kubeclaw.architecture-validator','kubeclaw.human-approval']},'artifacts.write':artifact('kubeclaw.blueprint-sync')},
      'kubeclaw.implementation-agent:implementation': { 'artifacts.read': { allowedNamespaces: ['kubeclaw.lint', 'kubeclaw.review', 'kubeclaw.buster-quality-gate','kubeclaw.preflight-contract','kubeclaw.blueprint-sync','kubeclaw.implementation-agent'] }, 'runtime.dispatch': { allowedAgents: ['forge'] }, 'artifacts.write': artifact('kubeclaw.implementation-agent'),
        'git.workspace.create': { allowedRoots: [repo, workspaces], allowedWorkspaceRoots: [workspaces] },
        'git.workspace.remove': { allowedRoots: [repo, workspaces], allowedWorkspaceRoots: [workspaces] },
        'git.commit': { allowedRoots: [repo, workspaces] }, 'git.merge': { allowedRoots: [repo, workspaces] } },
      'kubeclaw.lint:full': { 'lint.execute': { allowedRoots: [repo], allowedPolicyRoots: [temporary], allowedProjects: ['proof'] }, 'artifacts.write': artifact('kubeclaw.lint'), 'artifacts.read': artifact('kubeclaw.implementation-agent') },
      'kubeclaw.review:review': { 'runtime.dispatch': { allowedAgents: ['echo'] }, 'git.repository.read': { allowedPrefixes: ['.'] }, 'artifacts.read': { allowedNamespaces: ['kubeclaw.review', 'kubeclaw.implementation-agent'] }, 'artifacts.write': artifact('kubeclaw.review') },
      'kubeclaw.buster-quality-gate:quality': { 'runtime.dispatch': { allowedAgents: ['buster'] }, 'test.plan.execute': { allowedRoots: [repo] }, 'artifacts.read': artifact('kubeclaw.implementation-agent'), 'artifacts.write': artifact('kubeclaw.buster-quality-gate') },
      'kubeclaw.project-summary:summary': { 'artifacts.read': { allowedNamespaces: ['kubeclaw.implementation-agent', 'kubeclaw.lint', 'kubeclaw.review', 'kubeclaw.buster-quality-gate'] }, 'artifacts.write': artifact('kubeclaw.project-summary') },
      'kubeclaw.runtime-dispatch:runtime': { 'network.http': { allowedOrigins: origins }, 'secrets.read': { allowedNames: ['worker'] } },
      'kubeclaw.remote-test-gate:plan': { 'secrets.read': { allowedNames: ['worker', 'source-key'] } },
    },
    adapters: {
      'kubeclaw.state-store:state':{root:path.join(temporary,'state-adapter')},
      'kubeclaw.runtime-dispatch:runtime': { targets: Object.fromEntries(['forge', 'echo', 'buster'].map(agent => [agent, { endpoint: `${origins[0]}/dispatch`, tokenSecret: 'worker' }])) },
      'kubeclaw.network-http:http': { allowedOrigins: origins, allowedMethods: ['POST'], allowedHeaders: ['authorization', 'content-type', 'idempotency-key'] },
      'kubeclaw.secret-resolver:secrets': { environment: { worker: 'PROJECT_TEST_TOKEN', 'source-key': 'PROJECT_TEST_SOURCE_KEY' } },
      'kubeclaw.artifact-store:artifact-store': { artifactRoot: path.join(temporary, 'artifacts') },
      'kubeclaw.git-workspace:git': { allowedRepositoryRoots: [repo], workspaceRoot: workspaces, gitExecutable: '/usr/bin/git', authorName: 'Proof', authorEmail: 'proof@example.invalid', maxExecutionMs: 30000, maxOutputBytes: 1048576, terminationGraceMs: 1000 },
      'kubeclaw.repository-adapter:repository': { repositoryRoot: repo },
      'kubeclaw.lint:executor': { allowedRepositoryRoots: [repo], allowedPolicyRoots: [temporary] },
      'kubeclaw.remote-test-gate:plan': { endpoint: origins[0], authentication: 'bearer', tokenSecret: 'worker', sourcePrivateKeySecret: 'source-key', sourceAuthority: 'nova:production', stateRoot: path.join(temporary, 'gates'), allowedRepositoryRoots: [repo] },
    },
    activeAdapters: [], observers: {}, storageRoot: path.join(temporary, 'state'), shutdownTimeoutMs: 1000, orchestratorIssuerId: 'proof', administrativeDecisionIssuers: [],
  };
const archiveProject=JSON.stringify(project), originalPlatform=JSON.stringify(platform);
console.log({baseline});
for(const id of ['noDemoPackage','normal','noReview','noFinalLint','noGrant','noReviewPackage','noSummaryPackage','independent','reopen']){
const p=JSON.parse(archiveProject),pl=JSON.parse(originalPlatform);
if(id==='noReview'||id==='noReviewPackage')for(const m of p.modules)delete m.review;
if(id==='noFinalLint')delete p.final.lint;
if(id==='noGrant')delete pl.grants['kubeclaw.project-summary:summary']['artifacts.write'];
if(id==='independent')p.modules[0].dependsOn=[];
if(id==='noDemoPackage'||id==='noReviewPackage'||id==='noSummaryPackage'){
const dir=path.join(root,'.t09disc-'+id);
fs.mkdirSync(dir);
for(const name of fs.readdirSync(pluginRoots[1])){
 if(name===(id==='noDemoPackage'?'demo-handoff':id==='noReviewPackage'?'review':'project-summary'))continue;
 fs.cpSync(path.join(pluginRoots[1],name),path.join(dir,name),{recursive:true});
}
pl.installationRoots=pl.trustedBuiltinRoots=[pluginRoots[0],dir];
}
try {
const def=compileProject(p).definition;
console.log(id,def.stages.length,def.stages.filter(s=>s.id.startsWith('implement-')).map(s=>[s.id,s.dependsOn]),'identical',JSON.stringify(compiled.definition)===JSON.stringify(def));
const roots=pl.installationRoots;
const snapshot=buildRegistry(discoverPackages({installationRoots:roots,trustPolicy:{trustedBuiltinRoots:roots,allowedSourceDigests:new Map(),verifiedAttestations:new Map(),verifierId:'t09'}}));
console.log('packages',snapshot.packages.size,'demo',snapshot.packages.has('kubeclaw.demo-handoff'));
const enabled=new Set(def.stages.map(stage=>{const owner=snapshot.stages.get(stage.type); if(!owner) return 'absent:'+stage.type;return owner.package.manifest.id+':'+owner.registration.id}));
const grants=new Map(Object.entries(pl.grants).map(([k,v])=>[k,new Map(Object.entries(v))]));
const granted=resolveCapabilityGrants(snapshot,{enabledRegistrations:enabled,grants,providers:new Map(Object.entries(pl.providers))});
validatePipelineDefinitionAgainstRegistry(def,granted);
console.log('valid',id,[...enabled]);
} catch(e){console.log(id,e.message)}
finally{if(pl.installationRoots[1]!==pluginRoots[1])fs.rmSync(pl.installationRoots[1],{recursive:true,force:true})}
}
console.log('stored',fs.existsSync(platform.storageRoot))
}finally{fs.rmSync(temporary,{recursive:true,force:true})}
