import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { syncVersions, versionOutputs } from '../../../scripts/versions.mjs';
import { syncCodexLock } from '../../../scripts/sync-codex-lock.mjs';
import { syncCentralPackageLocks } from '../../../scripts/central-packages.mjs';

const root = path.resolve(import.meta.dirname, '../../..');

test('central versions update actual build/deployment files and reject drift without repairing it', () => {
  const copy = fs.mkdtempSync(path.join(os.tmpdir(), 'kubeclaw-versions-'));
  try {
    for (const file of ['versions.json', ...versionOutputs(root).keys()]) {
      fs.mkdirSync(path.dirname(path.join(copy, file)), { recursive: true });
      fs.copyFileSync(path.join(root, file), path.join(copy, file));
    }
    assert.equal(syncVersions(copy).changed.length, 0);
    const busterPath = path.join(copy, 'docker/Dockerfile.buster-runtime');
    const buster = fs.readFileSync(busterPath, 'utf8');
    assert.match(buster, /^ARG TRIVY_DATABASE_REFRESH=manual$/m);
    assert.match(buster, /^RUN test -n "\$TRIVY_DATABASE_REFRESH" && setpriv /m);
    assert.equal((buster.match(/TRIVY_DATABASE_REFRESH/g) ?? []).length, 2);
    fs.appendFileSync(busterPath, '\nARG TRIVY_DATABASE_REFRESH_VERSION=1.0\n');
    assert.throws(() => versionOutputs(copy), /unmanaged version argument/);
    fs.writeFileSync(busterPath, buster.replace(/^FROM \S+/m, 'FROM ${TRIVY_DATABASE_REFRESH}'));
    assert.throws(() => versionOutputs(copy), /unknown base argument/);
    fs.writeFileSync(busterPath, buster);
    const manifest = JSON.parse(fs.readFileSync(path.join(copy, 'versions.json'), 'utf8'));
    // A synthetic version tests propagation only; it is never built or declared a real release.
    manifest.openclaw.version = '2099.1.1';
    manifest.codex.version = '99.1.2';
    manifest.redisProduction.chartVersion = '25.99.1';
    manifest.monitoringCharts.loki.version = '99.1.2';
    manifest.redisProduction.image = `registry-1.docker.io/bitnami/redis:latest@sha256:${'a'.repeat(64)}`;
    manifest.buildArgs.KUBECTL_VERSION = '1.99.9';
    manifest.buildArgs.BUILDKIT_BASE = `moby/buildkit:v99.0.0-rootless@sha256:${'c'.repeat(64)}`;
    manifest.imageOverrides['ops-pod'].HELM_VERSION = 'v3.99.9';
    const npmPin = manifest.runtimePackages.npm.find(item => item.packageFile === 'package.json');
    npmPin.version = '99.2.3';
    manifest.runtimePackages.alpine.archviewer.curl = '99.2.3-r0';
    manifest.runtimePackages.debian.studio.libc6 = '2.41-12+deb13u99';
    manifest.runtimePackages.pythonOverrides.mcp = '1.99.3';
    manifest.runtimePackages.goOverrides[0].version = 'v2.99.3';
    fs.writeFileSync(path.join(copy, 'versions.json'), JSON.stringify(manifest));
    const before = fs.readFileSync(path.join(copy, 'docker/Dockerfile.prism-agent'), 'utf8');
    assert.throws(() => syncVersions(copy), /Version drift/);
    assert.equal(fs.readFileSync(path.join(copy, 'docker/Dockerfile.prism-agent'), 'utf8'), before);
    assert.ok(syncVersions(copy, false).changed.includes('charts/kubeclaw/values.yaml'));
    assert.equal(JSON.parse(fs.readFileSync(path.join(copy, npmPin.packageFile), 'utf8'))[npmPin.path[0]][npmPin.path[1]], '99.2.3');
    assert.match(fs.readFileSync(path.join(copy, 'docker/Dockerfile.archviewer'), 'utf8'), /curl=99\.2\.3-r0/);
    assert.match(fs.readFileSync(path.join(copy, 'docker/Dockerfile.prism-studio'), 'utf8'), /^ARG STUDIO_LIBC_VERSION=2\.41-12\+deb13u99$/m);
    assert.match(fs.readFileSync(path.join(copy, 'docker/python-tools/security-overrides.txt'), 'utf8'), /mcp==1\.99\.3/);
    assert.equal(JSON.parse(fs.readFileSync(path.join(copy, 'docker/python-tools/security-patch.json'), 'utf8')).replacementRequirement, 'mcp==1.99.3');
    for (const directory of manifest.runtimePackages.goOverrides[0].lockDirectories) {
      assert.match(fs.readFileSync(path.join(copy, `docker/runtime-binaries/${directory}/go.mod`), 'utf8'), /containerd\/containerd\/v2 v2\.99\.3/);
    }
    const packagePath = path.join(copy, 'package.json');
    const packageSource = fs.readFileSync(packagePath, 'utf8');
    const unmanaged = JSON.parse(packageSource);
    unmanaged.dependencies = { ...unmanaged.dependencies, 'unmanaged-security-fixture': '1.0.0' };
    fs.writeFileSync(packagePath, JSON.stringify(unmanaged));
    assert.throws(() => syncVersions(copy, false), /UNMANAGED_NPM_PACKAGE/);
    fs.writeFileSync(packagePath, packageSource);
    assert.match(fs.readFileSync(path.join(copy, 'gitops/platform/bootstrap/redis.yaml'), 'utf8'), /targetRevision: 25\.99\.1/);
    assert.ok(fs.readFileSync(path.join(copy, 'gitops/platform/values/redis.yaml'), 'utf8').includes(`digest: sha256:${'a'.repeat(64)}`));
    assert.equal(JSON.parse(fs.readFileSync(path.join(copy, 'versions.json'), 'utf8')).infrastructureCharts.redis.version, manifest.infrastructureCharts.redis.version);
    assert.match(fs.readFileSync(path.join(copy, 'gitops/platform/bootstrap/loki.yaml'), 'utf8'), /targetRevision: 99\.1\.2/);
    const deploy = fs.readFileSync(path.join(copy, 'scripts/deploy.sh'), 'utf8');
    assert.ok(deploy.includes(`BUILDKIT_ROOTLESS_PREFLIGHT_IMAGE="${'${BUILDKIT_ROOTLESS_PREFLIGHT_IMAGE:-'}${manifest.buildArgs.BUILDKIT_BASE}}"`));
    assert.ok(fs.readFileSync(path.join(copy, 'docker/Dockerfile.buster-runtime'), 'utf8')
      .includes(`ARG BUILDKIT_BASE=${manifest.buildArgs.BUILDKIT_BASE}`));
    for (const role of ['nova', 'prism-agent', 'buster-gateway']) {
      const dockerfile = fs.readFileSync(path.join(copy, `docker/Dockerfile.${role}`), 'utf8');
      assert.ok(dockerfile.includes('openclaw:2099.1.1@sha256:'));
      assert.ok(dockerfile.includes('ARG OPENCLAW_PLUGIN_VERSION=2099.1.1'));
    }
    assert.ok(fs.readFileSync(path.join(copy, 'charts/kubeclaw/values.yaml'), 'utf8').includes('npm:@openclaw/acpx@2099.1.1'));
    assert.equal(JSON.parse(fs.readFileSync(path.join(copy, 'ops/pod/package.json'), 'utf8')).dependencies['@openai/codex'], '99.1.2');
    assert.match(fs.readFileSync(path.join(copy, 'charts/ops-pod/Chart.yaml'), 'utf8'), /appVersion: "99\.1\.2"/);
    assert.equal(JSON.parse(fs.readFileSync(path.join(copy, 'scripts/generated/ops-tool-versions.json'), 'utf8')).codex.version, '99.1.2');
    const policy = fs.readFileSync(path.join(copy, 'charts/kubeclaw/files/config/lint-policy.json'), 'utf8');
    assert.ok(policy.includes('"kubernetes_version": "1.99.9"'));
    assert.ok(policy.includes('/v1.99.9-standalone-strict/'));
    const opsWorkflow = fs.readFileSync(path.join(copy, '.github/workflows/build-ops-mcp.yaml'), 'utf8');
    assert.equal((opsWorkflow.match(/^          version: v3\.99\.9$/gm) ?? []).length, 2);
    fs.writeFileSync(path.join(copy, '.github/workflows/build-ops-mcp.yaml'), opsWorkflow.replace('          version: v3.99.9', '          removed: true'));
    assert.throws(() => versionOutputs(copy), /version field missing or ambiguous/);
    fs.writeFileSync(path.join(copy, '.github/workflows/build-ops-mcp.yaml'), opsWorkflow);
    assert.deepEqual(syncVersions(copy).changed, []);
    assert.deepEqual(syncVersions(copy, false).changed, []);
    manifest.imageOverrides['buster-runtime'].BUILDKIT_BASE = `moby/buildkit:v99.1.0-rootless@sha256:${'d'.repeat(64)}`;
    fs.writeFileSync(path.join(copy, 'versions.json'), JSON.stringify(manifest));
    syncVersions(copy, false);
    const effectiveBuildkit = manifest.imageOverrides['buster-runtime'].BUILDKIT_BASE;
    assert.ok(fs.readFileSync(path.join(copy, 'scripts/deploy.sh'), 'utf8')
      .includes(`BUILDKIT_ROOTLESS_PREFLIGHT_IMAGE="${'${BUILDKIT_ROOTLESS_PREFLIGHT_IMAGE:-'}${effectiveBuildkit}}"`));
    assert.ok(fs.readFileSync(path.join(copy, 'docker/Dockerfile.buster-runtime'), 'utf8')
      .includes(`ARG BUILDKIT_BASE=${effectiveBuildkit}`));
    fs.appendFileSync(path.join(copy, 'docker/Dockerfile.prism-agent'), '\nARG UNMANAGED_VERSION=1.0\n');
    assert.throws(() => syncVersions(copy, false), /unmanaged version argument/);
    fs.writeFileSync(path.join(copy, 'docker/Dockerfile.prism-agent'), before);
    manifest.openclaw.digest = 'sha256:invalid';
    fs.writeFileSync(path.join(copy, 'versions.json'), JSON.stringify(manifest));
    assert.throws(() => syncVersions(copy, false), /Invalid OpenClaw/);
  } finally { fs.rmSync(copy, { recursive: true, force: true }); }
});

test('every central base requires a digest, including non-OpenClaw runtimes', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'versions.json'), 'utf8'));
  for (const [key, value] of Object.entries(manifest.buildArgs)) {
    if (key.endsWith('_BASE')) assert.match(value, /@sha256:[a-f0-9]{64}$/);
  }
  assert.equal(fs.existsSync(path.join(root, 'docker/Dockerfile.general')), false);
});

test('the generated Codex package and integrity lock agree with the central version', () => {
  const version = JSON.parse(fs.readFileSync(path.join(root, 'versions.json'), 'utf8')).codex.version;
  assert.deepEqual(syncCodexLock(root), { changed: false, version });
  const copy = fs.mkdtempSync(path.join(os.tmpdir(), 'kubeclaw-codex-lock-'));
  try {
    fs.mkdirSync(path.join(copy, 'ops/pod'), { recursive: true });
    for (const file of ['package.json', 'package-lock.json']) {
      fs.copyFileSync(path.join(root, 'ops/pod', file), path.join(copy, 'ops/pod', file));
    }
    const lockFile = path.join(copy, 'ops/pod/package-lock.json');
    const lock = JSON.parse(fs.readFileSync(lockFile, 'utf8'));
    lock.packages['node_modules/@openai/codex'].version = '0.0.0';
    fs.writeFileSync(lockFile, JSON.stringify(lock));
    assert.throws(() => syncCodexLock(copy), /Codex lock drift/);
  } finally { fs.rmSync(copy, { recursive: true, force: true }); }
});

test('version projection stays internal and Renovate retains the actual generated companion', () => {
  const outputs = versionOutputs(root);
  assert.ok(outputs.has('scripts/generated/ops-tool-versions.json'));
  assert.ok([...outputs.keys()].every(file => !file.startsWith('docs/') && !file.startsWith('docs/_legacy-source/') && !file.startsWith('docs/ops/')));
  const config = JSON.parse(fs.readFileSync(path.join(root, 'renovate.json'), 'utf8'));
  const rule = config.packageRules.find(rule => rule.matchFileNames?.includes('versions.json') && rule.postUpgradeTasks);
  assert.ok(rule.postUpgradeTasks.fileFilters.includes('scripts/generated/ops-tool-versions.json'));
});


test('standalone Docker workspace refreshes its own lock and the parent workspace lock', () => {
  const copy = fs.mkdtempSync(path.join(os.tmpdir(), 'kubeclaw-standalone-lock-'));
  const previousCache = process.env.NPM_CONFIG_CACHE;
  const write = (file, value) => {
    fs.mkdirSync(path.dirname(path.join(copy, file)), {recursive:true});
    fs.writeFileSync(path.join(copy, file), JSON.stringify(value));
  };
  try {
    process.env.NPM_CONFIG_CACHE = path.join(copy, 'cache');
    const parent = {name:'fixture-root', version:'1.0.0', private:true, workspaces:['packages/observer']};
    const child = {name:'fixture-observer', version:'1.0.0', private:true};
    write('package.json', parent);
    write('packages/observer/package.json', {...child, version:'1.1.0'});
    write('package-lock.json', {name:parent.name, version:parent.version, lockfileVersion:3, packages:{'':parent,
      'node_modules/fixture-observer':{resolved:'packages/observer', link:true}, 'packages/observer':child}});
    write('packages/observer/package-lock.json', {name:child.name, version:child.version, lockfileVersion:3, packages:{'':child}});
    write('versions.json', {runtimePackages:{goOverrides:[]}});
    const result = syncCentralPackageLocks(copy, ['packages/observer/package.json']);
    assert.equal(result.npmLockRoots, 2);
    const own = JSON.parse(fs.readFileSync(path.join(copy, 'packages/observer/package-lock.json')));
    const shared = JSON.parse(fs.readFileSync(path.join(copy, 'package-lock.json')));
    assert.equal(own.packages[''].version, '1.1.0');
    assert.equal(shared.packages['packages/observer'].version, '1.1.0');
  } finally {
    if (previousCache === undefined) delete process.env.NPM_CONFIG_CACHE;
    else process.env.NPM_CONFIG_CACHE = previousCache;
    fs.rmSync(copy, {recursive:true, force:true});
  }
});
