import { coverageCheckStatuses } from '@kubeclaw/pipeline-test-gate-contract';
import { registryTestContract } from './registry-test-contract.mjs';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';
import { buildProgress, writeRealE2ESwarmFiles } from './real-run-workspace.mjs';

import { checkRepository } from './fixtures/ops-diamond/isolation.mjs';
import { validateDiamond } from './production-diamond.mts';

test('diamond rejects serial edges, incomplete joins and overlapping ownership', () => {
  const modules = {
    base: { depends_on: [] },
    left: { depends_on: ['base'], owned_paths: ['src/api'] },
    right: { depends_on: ['base'], owned_paths: ['src/web'] },
    zjoin: { depends_on: ['left', 'right'] },
  };
  validateDiamond(modules);
  assert.throws(() => validateDiamond({ ...modules, right: { ...modules.right, depends_on: ['base', 'left'] } }), /DEPENDENCIES_INVALID/);
  assert.throws(() => validateDiamond({ ...modules, zjoin: { depends_on: ['left'] } }), /DEPENDENCIES_INVALID/);
  for (const file of ['src/api', 'src/api/main.js', 'src']) {
    assert.throws(() => validateDiamond({ ...modules, right: { ...modules.right, owned_paths: [file] } }), /OWNERSHIP_OVERLAP/);
  }
  for (const file of ['/src/api', 'src/../api', 'src//api', './src/api']) {
    assert.throws(() => validateDiamond({ ...modules, right: { ...modules.right, owned_paths: [file] } }), /OWNERSHIP_INVALID/);
  }
});

// Validate the actual production graph against installed schemas; no adapters,
// agents, model outputs or provider success results are substituted.
test('production harness validates native module gates and rejects counter-based repair fixtures', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'production-graph-'));
  const repo = path.join(root, 'repo');
  const projectName = 'graph-proof';
  const source = path.join(repo, 'Projects', projectName, 'src');
  const swarm = path.join(source, '.swarm');
  const oldRegistry = process.env.KUBECLAW_REGISTRY_CONFIG;
  process.env.KUBECLAW_REGISTRY_CONFIG = registryTestContract;
  const oldImage = process.env.REAL_E2E_DEPLOYMENT_IMAGE;
  process.env.REAL_E2E_DEPLOYMENT_IMAGE = `registry.example.test:5443/library/nginx@sha256:${'a'.repeat(64)}`;
  try {
    fs.cpSync(new URL('./fixtures/nginx-project', import.meta.url), source, { recursive: true });
    const runId = 'run:production-graph';
    const progress = buildProgress({ projectName, runId });
    execFileSync('git', ['init', '-q', repo]);
    execFileSync('git', ['-C', repo, 'add', '.']);
    execFileSync('git', ['-C', repo, '-c', 'user.name=Graph', '-c', 'user.email=graph@example.invalid', 'commit', '-qm', 'fixture']);
    progress.real_e2e.coverage_base_revision = execFileSync('git', ['-C', repo, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
    writeRealE2ESwarmFiles(swarm, progress);
    fs.writeFileSync(path.join(swarm, 'progress.json'), JSON.stringify(progress));
    const run = (...extra: string[]) => spawnSync(process.execPath, [new URL('./run-v2-production-pipeline.mts', import.meta.url).pathname,
      '--project', projectName, '--repo', repo, '--dry-run', 'true', ...extra], { encoding: 'utf8',
      env: { ...process.env, OPENCLAW_GATEWAY_TOKEN: 'unused-dry-run', BUSTER_V2_TOKEN: 'unused-dry-run',
        BUSTER_SOURCE_ATTESTATION_PRIVATE_KEY: 'unused-dry-run', BUSTER_GATEWAY_TOKEN: 'unused-dry-run',
        BUSTER_GATEWAY_REPOSITORY_ROOT: path.join(root, 'remote-buster'), DISCORD_WEBHOOK: 'http://127.0.0.1:9/unused',
        KUBECLAW_CAPABILITY_PROVIDERS: JSON.stringify({ buster: { agentRole: 'buster', capabilities: {
          'test.plan.execute': { adapter: 'buster-plan-v1', endpoint: 'http://127.0.0.1:9' },
          'runtime.dispatch': { adapter: 'openclaw', endpoint: 'http://127.0.0.1:9' },
        } } }) }, timeout: 30000 });
    const valid = run();
    assert.equal(valid.status, 0, valid.stderr + valid.stdout);
    const graph = JSON.parse(fs.readFileSync(path.join(swarm, 'v2-runtime/pipeline.json'), 'utf8'));
    assert.equal(graph.maxConcurrency, 1);
    for (const stage of graph.stages.filter((stage: any) => stage.id.startsWith('buster-'))) {
      assert.equal(stage.type, 'kubeclaw.test.quality-evaluation');
      assert.deepEqual(Object.keys(stage.input).sort(), ['expectedCoverage', 'gateId', 'providerPlan', 'task']);
    }
    assert.equal(fs.existsSync(path.join(swarm, 'v2-runtime/runs')), false);
    const final = graph.stages.find((stage: any) => stage.id === 'final-buster');
    const modules = Object.keys(progress.modules);
    assert.deepEqual(final.input.expectedCoverage.modules.map((module: any) => module.moduleId), modules);
    assert.ok(coverageCheckStatuses(final.input.providerPlan.plan).every(check => check.state === 'ready'));
    const parallel = run('--parallel-diamond', 'true');
    assert.equal(parallel.status, 0, parallel.stderr + parallel.stdout);
    const diamond = JSON.parse(fs.readFileSync(path.join(swarm, 'v2-runtime/pipeline.json'), 'utf8'));
    assert.equal(diamond.maxConcurrency, 2);
    const stage = (id: string) => diamond.stages.find((s: { id: string }) => s.id === id);
    assert.deepEqual(stage('forge-01-nginx').dependsOn, ['architecture-approval']);
    for (const id of ['02-nginx', '03-nginx']) {
      const dependencies = ['architecture-approval', 'buster-01-nginx'];
      if (id === '03-nginx') dependencies.push('forge-02-nginx');
      assert.deepEqual(stage('forge-' + id).dependsOn, dependencies);
      assert.deepEqual(stage('buster-' + id).dependsOn, ['forge-' + id]);
      assert.equal(stage('buster-' + id).input.providerPlan.sourceStageId, 'forge-' + id);
      assert.ok(stage('forge-04-nginx').dependsOn.includes('buster-' + id));
    }
    const modulesReview = stage('module-review').input;
    const deploymentReview = stage('final-review').input;
    assert.deepEqual(modulesReview.requirements, deploymentReview.requirements.filter((item: any) => item.id.startsWith('module:')));
    assert.deepEqual(deploymentReview.evidence[0].content, stage('final-buster').input.expectedCoverage);
    assert.equal(deploymentReview.evidence[1].content, 'final-buster');
    const integrationTask = stage('forge-04-nginx').input.task;
    assert.match(integrationTask, /Preserve the literal REAL_E2E_RUN_ID_PLACEHOLDER/);
    assert.ok(!integrationTask.includes(runId));
    const page = path.join(source, 'src/index.html');
    const originalHtml = fs.readFileSync(page, 'utf8');
    try {
      const composed = originalHtml.replace('<main>', '<main data-composition="content-and-assets">');
      assert.notEqual(composed, originalHtml);
      fs.writeFileSync(page, composed);
      execFileSync('npm', ['run', 'verify:04-nginx'], { cwd: source, stdio: 'pipe' });
      fs.writeFileSync(page, composed.replace('REAL_E2E_RUN_ID_PLACEHOLDER', runId));
      const wrong = spawnSync('npm', ['run', 'verify:04-nginx'], { cwd: source, encoding: 'utf8' });
      assert.notEqual(wrong.status, 0);
      assert.match(wrong.stderr, /html run id placeholder/);
    } finally {
      fs.writeFileSync(page, originalHtml);
    }
    const left = stage('forge-02-nginx').input.workspace;
    const right = stage('forge-03-nginx').input.workspace;
    assert.notEqual(left.workspacePath, right.workspacePath);
    assert.notEqual(left.branch, right.branch);
    assert.equal(left.mergeTarget, right.mergeTarget);
    assert.equal(fs.existsSync(path.join(swarm, 'v2-runtime/runs')), false);
    const manifestFile = path.join(source, 'k8s/deployment.yaml');
    const template = fs.readFileSync(manifestFile, 'utf8');
    const reference = process.env.REAL_E2E_DEPLOYMENT_IMAGE;
    assert.ok(reference);
    const manifest = template.replace('real-pipeline-e2e-nginx:verification', reference)
      .replace('    spec:\n      containers:', '        kubeclaw/e2e-target: "true"\n    spec:\n      containers:')
      .replace('      port: 80\n', '      port: 18080\n');
    const verifyIntegration = (yaml: string) => {
      fs.writeFileSync(manifestFile, yaml);
      return spawnSync(process.execPath, ['scripts/verify-fixture.mjs', '--module', '04-nginx'], { cwd: source, encoding: 'utf8' });
    };
    try {
      assert.notEqual(verifyIntegration(manifest).status, 0);
      fs.writeFileSync(path.join(swarm, 'progress.json'), JSON.stringify({
        ...progress, real_e2e: { ...progress.real_e2e, manifest_materialized: true },
      }));
      const pinned = verifyIntegration(manifest);
      assert.equal(pinned.status, 0, pinned.stderr);
      assert.match(verifyIntegration(manifest.replace(reference, reference.slice(0, -1) + 'b')).stderr, /materialized image/);
      assert.match(verifyIntegration(manifest.replace('port: 18080', 'port: 80')).stderr, /service target port/);
      assert.match(verifyIntegration(manifest.replace('kubeclaw/e2e-target: "true"', '')).stderr, /deployment target marker/);
    } finally {
      fs.writeFileSync(manifestFile, template);
      fs.writeFileSync(path.join(swarm, 'progress.json'), JSON.stringify(progress));
    }
    const prepare = new URL('./fixtures/ops-diamond/prepare.mjs', import.meta.url).pathname;
    const override = spawnSync(process.execPath, [prepare, 'ops-test-ci-project', '--registered', 'https://example.invalid'],
      { cwd: root, encoding: 'utf8' });
    assert.match(override.stderr, /OPS_PROJECT_REGISTRATION_INVALID/);
    const missingSetup = spawnSync(process.execPath, [prepare, 'ops-test-ci-project', '--registered', 'example/another-app'],
      { cwd: root, env: {}, encoding: 'utf8', input: JSON.stringify({ project: 'another-app', profile: 'http-diamond-v1',
        repository: 'example/another-app', revision: 'a'.repeat(40) }) });
    assert.match(missingSetup.stderr, /OPS_PREREQUISITES_MISSING/);
    const checkout = path.join(root, 'project-source');
    const projectTemplate = path.join(checkout, 'Projects/ops-diamond/src');
    fs.cpSync(new URL('./fixtures/nginx-project', import.meta.url), projectTemplate, { recursive: true });
    fs.copyFileSync(new URL('./fixtures/ops-diamond/blueprint.json', import.meta.url), path.join(projectTemplate, 'blueprint.json'));
    const projectGit = (...args: string[]) => execFileSync('git', ['-C', checkout, ...args], { encoding: 'utf8' }).trim();
    projectGit('init', '-q', '-b', 'main');
    projectGit('add', '--force', 'Projects');
    projectGit('-c', 'user.name=Graph', '-c', 'user.email=graph@example.invalid', 'commit', '-qm', 'Project source');
    const revision = projectGit('rev-parse', 'HEAD');
    const seedArgs = [prepare, 'ops-test-ci-project', checkout, revision, '--seed-only'];
    const stale = spawnSync(process.execPath, [prepare, 'ops-test-ci-project', checkout, '0'.repeat(40), '--seed-only'],
      { cwd: root, encoding: 'utf8' });
    assert.match(stale.stderr, /OPS_PROJECT_REVISION_MISMATCH/);
    const buildEnv = { ...process.env };
    delete buildEnv.REAL_E2E_DEPLOYMENT_IMAGE;
    delete buildEnv.KUBECLAW_REGISTRY_CONFIG;
    const seed = spawnSync(process.execPath, seedArgs, { cwd: root, encoding: 'utf8', env: buildEnv });
    assert.equal(seed.status, 0, seed.stderr);
    const isolated = path.join(root, 'ops-test-ci-project');
    assert.equal(execFileSync('git', ['-C', isolated, 'status', '--porcelain'], { encoding: 'utf8' }), '');
    assert.equal(execFileSync('git', ['-C', isolated, 'remote'], { encoding: 'utf8' }), '');
    checkRepository(repo, isolated);
    assert.throws(() => checkRepository(repo, repo), /OPS_PROJECT_NOT_ISOLATED/);
    execFileSync('git', ['-C', isolated, 'remote', 'add', 'origin', repo]);
    assert.throws(() => checkRepository(repo, isolated), /OPS_PROJECT_NOT_ISOLATED/);
    execFileSync('git', ['-C', isolated, 'remote', 'remove', 'origin']);
    const isolatedSource = path.join(isolated, 'Projects/ops-diamond/src');
    const seeded = JSON.parse(fs.readFileSync(path.join(isolatedSource, '.swarm/progress.json'), 'utf8'));
    assert.equal(seeded.real_e2e.http_diamond, true);
    assert.equal(seeded.real_e2e.coverage_base_revision, revision);
    assert.equal(execFileSync('git', ['-C', isolated, 'rev-parse', 'HEAD^'], { encoding: 'utf8' }).trim(), revision);
    assert.equal(projectGit('status', '--porcelain'), '');
    assert.equal(projectGit('rev-parse', 'HEAD'), revision);
    assert.equal(seeded.contracts.deployable_artifact.image.role, 'manifest_seed');
    assert.equal(seeded.modules['01-nginx'].test_config.serve.image, undefined);
    assert.equal(seeded.run_id, 'ops-test-ci-project');
    assert.match(fs.readFileSync(path.join(isolatedSource, 'k8s/deployment.yaml'), 'utf8'), /port: 18080/);
    const duplicate = spawnSync(process.execPath, seedArgs, { cwd: root, encoding: 'utf8' });
    assert.notEqual(duplicate.status, 0);
    assert.match(duplicate.stderr, /EEXIST/);
    // Generate the opt-in profile in a separate process to avoid changing
    // fixture policy for the regular graph and its negative controls below.
    const generator = new URL('./real-run-workspace.mjs', import.meta.url).href;
    execFileSync(process.execPath, ['--input-type=module', '--eval', `
      const {buildProgress, writeRealE2ESwarmFiles} = await import(process.argv[1]);
      const fs = await import('node:fs');
      const p = buildProgress({projectName:process.argv[2], runId:'ops-test-http-proof'});
      p.real_e2e.coverage_base_revision = process.argv[3];
      writeRealE2ESwarmFiles(process.argv[4], p);
      fs.writeFileSync(process.argv[4] + '/progress.json', JSON.stringify(p));
    `, generator, projectName, progress.real_e2e.coverage_base_revision, swarm], {
      env: { ...process.env, REAL_E2E_HTTP_DIAMOND: '1' },
    });
    const http = run('--parallel-diamond', 'true');
    assert.equal(http.status, 0, http.stderr + http.stdout);
    const httpGraph = JSON.parse(fs.readFileSync(path.join(swarm, 'v2-runtime/pipeline.json'), 'utf8'));
    const config = JSON.parse(fs.readFileSync(path.join(swarm, 'v2-runtime/platform.json'), 'utf8'));
    const targets = config.adapters['kubeclaw.runtime-dispatch:openclaw'].targets;
    const workspaceRoot = config.adapters['kubeclaw.git-workspace:git'].workspaceRoot;
    assert.equal(workspaceRoot, path.join(swarm, 'v2-runtime/forge-worktrees'));
    for (const id of ['01-nginx', '02-nginx', '03-nginx', '04-nginx']) {
      const target = targets['forge.' + id];
      assert.equal(target.workspaceRoot, workspaceRoot);
      assert.equal(target.cwd, repo);
      assert.equal(target.repositoryRoot, repo);
      assert.equal(target.resultPathPrefix, '.swarm/runtime-results');
    }
    const remoteIds = Object.keys(targets).filter(id => id.startsWith('buster.'));
    assert.equal(remoteIds.length, 5);
    for (const id of remoteIds) {
      assert.equal(targets[id].cwd, path.join(root, 'remote-buster'));
      assert.equal(targets[id].repositoryRoot, repo);
      assert.equal(targets[id].terminalOnly, true);
      assert.equal(targets[id].collectorMode, false);
    }
    assert.equal(targets['forge.01-nginx'].collectorMode, true);
    assert.equal(targets['echo.final-review'].collectorMode, true);
    const forgeInputs = httpGraph.stages.filter((s: { id: string }) => s.id.startsWith('forge-')).map((s: { input: { runId: string } }) => s.input.runId);
    assert.deepEqual(forgeInputs, Array(4).fill('ops-test-http-proof'));
    const gate = JSON.parse(fs.readFileSync(path.join(swarm, 'pipeline.json'), 'utf8')).gates['final-buster'];
    const binding = gate.tests['checked-manifest'];
    const deployed = gate.fixtures['kubernetes-deployment'];
    assert.equal(binding.uses, 'kubeclaw.image-manifest@1');
    assert.deepEqual(binding.inputs.image, { from: 'container-build', output: 'image' });
    assert.deepEqual(binding.inputs.image, deployed.inputs.image);
    assert.ok(deployed.needs.includes('kubernetes-policy-security'));
    assert.deepEqual(deployed.inputs['checked-manifest'], gate.tests['kubernetes-policy-security'].inputs['checked-manifest']);
    const task = (id: string) => httpGraph.stages.find((s: { id: string }) => s.id === id).input.task;
    assert.match(task('forge-02-nginx'), /nginx\/status\.inc/);
    assert.match(task('forge-03-nginx'), /src\/assets\/status\.js/);
    assert.match(task('forge-04-nginx'), /COPY/);
    assert.match(fs.readFileSync(path.join(swarm, 'e2e/home.spec.ts'), 'utf8'), /not.toEqual\(initial\)/);
    const incomplete = spawnSync(process.execPath, ['scripts/verify-fixture.mjs', '--module', '02-nginx'], { cwd: source, encoding: 'utf8' });
    assert.notEqual(incomplete.status, 0);
    assert.match(incomplete.stderr, /status\.inc/);
    fs.unlinkSync(path.join(swarm, 'http-diamond.json'));
    writeRealE2ESwarmFiles(swarm, progress);
    fs.writeFileSync(path.join(swarm, 'progress.json'), JSON.stringify(progress));
    const declarationPath = path.join(swarm, 'pipeline.json');
    const declaration = JSON.parse(fs.readFileSync(declarationPath, 'utf8'));
    const originalDeclaration = structuredClone(declaration);
    for (const moduleId of modules) {
      const command = declaration.gates['final-buster'].suites.unit.add[`command-${moduleId}`].config;
      assert.deepEqual(command.args, ['run', `verify:${moduleId}`]);
      execFileSync(command.executable, command.args, { cwd: source, stdio: 'pipe' });
    }
    const originalDigest = declaration.gates['final-buster'].coverage.policyDigest;
    delete declaration.gates['final-buster'].suites.unit.add['command-01-nginx'];
    fs.writeFileSync(declarationPath, JSON.stringify(declaration));
    const missing = run();
    assert.equal(missing.status, 0, missing.stderr + missing.stdout);
    const missingGraph = JSON.parse(fs.readFileSync(path.join(swarm, 'v2-runtime/pipeline.json'), 'utf8'));
    const missingFinal = missingGraph.stages.find((stage: any) => stage.id === 'final-buster');
    assert.equal(missingFinal.input.expectedCoverage.policyDigest, originalDigest);
    assert.ok(coverageCheckStatuses(missingFinal.input.providerPlan.plan).some(check => check.checkId === 'contract-01-nginx' && check.state === 'missing'));
    declaration.gates['final-buster'].suites.unit.add['command-01-nginx'] = {
      ...originalDeclaration.gates['final-buster'].suites.unit.add['command-01-nginx'], mode: 'advisory',
    };
    fs.writeFileSync(declarationPath, JSON.stringify(declaration));
    const advisory = run();
    assert.equal(advisory.status, 0, advisory.stderr + advisory.stdout);
    const advisoryGraph = JSON.parse(fs.readFileSync(path.join(swarm, 'v2-runtime/pipeline.json'), 'utf8'));
    assert.ok(coverageCheckStatuses(advisoryGraph.stages.find((stage: any) => stage.id === 'final-buster').input.providerPlan.plan)
      .some(check => check.checkId === 'contract-01-nginx' && check.state === 'advisory'));
    fs.writeFileSync(declarationPath, JSON.stringify(originalDeclaration));

    progress.modules['01-nginx'].real_e2e_command_suites = [{ kind: 'fail-once', suite: 'retry-fixture' }];
    fs.writeFileSync(path.join(swarm, 'progress.json'), JSON.stringify(progress));
    const rejected = run();
    assert.equal(rejected.status, 1);
    assert.match(rejected.stderr, /RETRY_FIXTURE_REQUIRES_COMMITTED_DEFECT/);
  } finally {
    if (oldRegistry === undefined) delete process.env.KUBECLAW_REGISTRY_CONFIG; else process.env.KUBECLAW_REGISTRY_CONFIG = oldRegistry;
    if (oldImage === undefined) delete process.env.REAL_E2E_DEPLOYMENT_IMAGE; else process.env.REAL_E2E_DEPLOYMENT_IMAGE = oldImage;
    fs.rmSync(root, { recursive: true, force: true });
  }
});
