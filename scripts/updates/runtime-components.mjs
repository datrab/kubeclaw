import { execFileSync } from 'node:child_process';

export const runtimeImages = ['nova', 'prism-agent', 'buster-gateway', 'buster-runtime', 'namespace-controller', 'archviewer', 'prism-control', 'prism-studio', 'prism-worker', 'prism-ingestion'];
export const runtimeRoles = ['nova', 'buster', 'prism'];
const observer = ['tsconfig.base.json', 'contracts/agent-observability/v1/', 'skills/common/plugins/openclaw-agent-observer/'];
const workspace = ['package.json', 'package-lock.json', 'tsconfig.base.json', 'contracts/', 'skills/prism/', 'skills/worker/core/', 'skills/common/plugin-runtime/'];
// Include source used by build/acceptance stages as well as the final image.
// COPY . in Prism stages installs workspaces; all workspace manifests affect npm ci.
const inputs = {
  nova: ['ops/pod/gh-build/', 'docker/runtime-binaries/', ...observer, 'docker/nova-tools/', 'docker/python-tools/', 'docker/go-tools/'],
  'buster-gateway': [...observer, 'docker/openclaw-tools/'],
  'buster-runtime': ['docker/runtime-binaries/', 'docker/npm-tools/', 'package.json', 'package-lock.json', 'contracts/', 'skills/', 'scripts/build-plugin-sandbox.mjs', 'scripts/registry-client-config.mjs', 'docker/python-tools/', 'docker/buster-runtime-entrypoint.sh', 'tests/verification/deployment/buster-buildkit-state.mjs', 'tests/verification/contracts/check-pipeline-container-build-production.mts', 'tests/verification/contracts/check-pipeline-container-build-recovery.mts'],
  'namespace-controller': ['go.mod', 'go.sum', 'cmd/buster-namespace-controller/'],
  archviewer: ['docker/archviewer.nginx.conf'],
  'prism-agent': [...observer, ...workspace, 'docker/openclaw-tools/'],
  'prism-control': [...workspace, 'tests/verification/live/', 'docker/upgrade-debian-snapshot.sh'],
  'prism-studio': workspace,
  'prism-worker': workspace,
  'prism-ingestion': [...workspace, 'docker/upgrade-debian-snapshot.sh'],
};
const under = (file, source) => source.endsWith('/') ? file.startsWith(source) : file === source;
export function imageInput(name, file) {
  if (!inputs[name]) throw new Error(`UNKNOWN_RUNTIME_IMAGE:${name}`);
  return file === `docker/Dockerfile.${name}` || file === '.dockerignore' || file === 'versions.json'
    || file === 'scripts/check-built-runtime-image.sh'
    || (['nova', 'buster-gateway'].includes(name) && file === 'scripts/check-root-state-image.sh')
    || (['nova', 'buster-runtime'].includes(name) && file === 'tests/verification/deployment/semgrep-security-smoke.py')
    || (['nova', 'prism-agent', 'buster-gateway'].includes(name) && file === 'scripts/check-role-image.sh')
    || file === 'scripts/versions.mjs' || file === 'scripts/central-packages.mjs'
    || inputs[name].some(source => under(file, source))
    || (name.startsWith('prism-') && /^skills\/.*\/package(?:-lock)?\.json$/u.test(file));
}
export function componentSource(receipt, component, kind) {
  return (kind === 'image' ? receipt.imageSources?.[component] : receipt.bundles?.[component]?.source) ?? {
    commit: receipt.commit, sourceRunId: receipt.sourceRunId, sourceRunAttempt: receipt.sourceRunAttempt,
  };
}
export function validSource(source) {
  return source && /^[a-f0-9]{40}$/u.test(source.commit)
    && Number.isSafeInteger(source.sourceRunId) && source.sourceRunId > 0
    && Number.isSafeInteger(source.sourceRunAttempt) && source.sourceRunAttempt > 0;
}
// Nova resolves the registered preparation entrypoint from the bundle's exact
// source commit. Track its source even though it isn't copied into the image.
export function novaPreparationInput(file) {
  // Nova compiles plans from this checkout's complete Buster provider registry.
  // Buster verifies the registry snapshot digest before accepting any plan.
  return file.startsWith('skills/buster/plugins/')
    || (file.startsWith('tests/verification/e2e/') && !/\.test\.[cm]?[jt]s$/u.test(file)
    && /\.(?:[cm]?[jt]s|json|ya?ml)$/u.test(file))
    || file === 'scripts/registry-client-config.mjs'
    || file === 'gitops/production/config.json'
    || /^gitops\/production\/overlays\/buster[^/]*\.yaml$/u.test(file)
    || file.startsWith('contracts/pipeline-test-gate/v1/suites/');
}

const cache = new Map();
export function bundleInput(root, revision, role) {
  const key = JSON.stringify([root, revision, role]);
  if (cache.has(key)) return cache.get(key);
  const read = file => JSON.parse(execFileSync('git', ['-C', root, 'show', `${revision}:${file}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }));
  const ownership = read('packaging/runtime/package-ownership.json');
  const manifest = read(`packaging/runtime/roles/${role}.json`);
  const sources = manifest.packages.map(id => {
    const entry = ownership.packages.find(item => item.id === id);
    if (!entry) throw new Error(`UNKNOWN_RUNTIME_PACKAGE:${id}`);
    return entry.bundle.kind === 'entrypoint' ? `${entry.source}/${manifest.entrypoint.path}` : `${entry.source}/`;
  });
  const plugins = execFileSync('git', ['-C', root, 'ls-tree', '-r', '--name-only', revision, '--', 'skills'], { encoding: 'utf8' })
    .split('\n').filter(file => /^skills\/(?:common|nova|buster|prism)\/plugins\/[^/]+\/plugin.json$/u.test(file));
  const found = new Set();
  for (const file of plugins) {
    const plugin = read(file);
    if (manifest.plugins.includes(plugin.id)) { sources.push(file.slice(0, -'plugin.json'.length)); found.add(plugin.id); }
  }
  for (const id of manifest.plugins) if (!found.has(id)) throw new Error(`UNKNOWN_RUNTIME_PLUGIN:${id}`);
  for (const extension of manifest.extensions) {
    if (extension !== 'kubeclaw-agent-observer') throw new Error(`UNKNOWN_RUNTIME_EXTENSION:${extension}`);
    sources.push('skills/common/plugins/openclaw-agent-observer/', 'contracts/agent-observability/v1/');
  }
  const predicate = file => (role === 'nova' && novaPreparationInput(file))
    || sources.some(source => under(file, source))
    || ['package.json', 'package-lock.json', 'tsconfig.base.json', 'packaging/runtime/package-ownership.json', `packaging/runtime/roles/${role}.json`,
      'scripts/package-agent-skill-bundle.sh', 'scripts/build-runtime-role-bundle.mjs', 'scripts/check-runtime-role-manifests.mjs', 'scripts/build-plugin-sandbox.mjs'].includes(file);
  cache.set(key, predicate);
  return predicate;
}
