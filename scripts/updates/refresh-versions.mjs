import fs from 'node:fs';
import { fetchUpstream } from './upstream-fetch.mjs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { syncVersions } from '../versions.mjs';
import { updateRuntimeToolLocks } from '../runtime-tool-locks.mjs';
import { syncCentralPackageLocks } from '../central-packages.mjs';
import { syncCodexLock } from '../sync-codex-lock.mjs';

// Mounted read-only from the trusted default-branch checkout, never from a bot PR.
const root = process.cwd();
const file = path.join(root, 'versions.json');
const original = fs.readFileSync(file, 'utf8');
const next = JSON.parse(original);
const before = JSON.parse(execFileSync('git', ['show', 'HEAD:versions.json'], { encoding: 'utf8' }));
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
async function get(url, headers = {}) {
  if (new URL(url).hostname === 'api.github.com' && process.env.RENOVATE_TOKEN) headers = { ...headers, Authorization: `Bearer ${process.env.RENOVATE_TOKEN}` };
  return fetchUpstream(url, { headers });
}
async function text(url) { return (await get(url)).text(); }
async function checksum(url, name) {
  const lines = (await text(url)).split('\n');
  const matches = lines.filter(line => line.trim().split(/\s+/).at(-1)?.replace(/^\*/, '') === name);
  if (matches.length !== 1 || !/^[a-f0-9]{64}\s/.test(matches[0])) throw new Error(`Missing or ambiguous checksum: ${name}`);
  return matches[0].split(/\s+/)[0];
}
async function verified(url, expected) {
  if (!/^[a-f0-9]{64}$/.test(expected)) throw new Error(`Invalid checksum: ${url}`);
  const bytes = Buffer.from(await (await get(url)).arrayBuffer());
  if (sha(bytes) !== expected) throw new Error(`Checksum mismatch: ${url}`);
  return expected;
}
async function githubTagCommit(repository, tag) {
  let object = (await (await get(`https://api.github.com/repos/${repository}/git/ref/tags/${tag}`)).json()).object;
  for (let depth = 0; depth < 5; depth++) {
    if (object?.type === 'commit' && /^[a-f0-9]{40}$/.test(object.sha ?? '')) return object.sha;
    if (object?.type !== 'tag' || !object.url?.startsWith('https://api.github.com/')) break;
    object = (await (await get(object.url)).json()).object;
  }
  throw new Error(`Cannot resolve ${repository} tag ${tag} to a commit`);
}
async function imageDigest(reference) {
  const tag = reference.split('@')[0];
  const slash = tag.indexOf('/');
  const explicit = slash >= 0 && /[.:]/.test(tag.slice(0, slash));
  let host = explicit ? tag.slice(0, slash) : 'registry-1.docker.io';
  let image = explicit ? tag.slice(slash + 1) : tag;
  if (host === 'docker.io') host = 'registry-1.docker.io';
  if (!image.includes('/')) image = `library/${image}`;
  const colon = image.lastIndexOf(':');
  if (colon < 0) throw new Error('Image tag required');
  const url = `https://${host}/v2/${image.slice(0, colon)}/manifests/${image.slice(colon + 1)}`;
  const headers = { Accept: 'application/vnd.oci.image.index.v1+json, application/vnd.docker.distribution.manifest.list.v2+json, application/vnd.oci.image.manifest.v1+json, application/vnd.docker.distribution.manifest.v2+json' };
  let response = await fetch(url, { headers, signal: AbortSignal.timeout(60000) });
  if (response.status === 401) {
    const challenge = response.headers.get('www-authenticate') ?? '';
    const fields = Object.fromEntries([...challenge.matchAll(/(realm|service|scope)="([^"]+)"/g)].map(m => [m[1], m[2]]));
    const tokenUrl = new URL(fields.realm);
    if (tokenUrl.protocol !== 'https:') throw new Error('HTTPS registry authentication required');
    for (const key of ['service', 'scope']) if (fields[key]) tokenUrl.searchParams.set(key, fields[key]);
    const token = await (await get(tokenUrl)).json();
    headers.Authorization = `Bearer ${token.token ?? token.access_token}`;
    response = await get(url, headers);
  }
  if (!response.ok) throw new Error(`Cannot resolve image: ${tag}`);
  const digest = `sha256:${sha(Buffer.from(await response.arrayBuffer()))}`;
  if (digest !== response.headers.get('docker-content-digest')) throw new Error(`Registry digest mismatch: ${tag}`);
  return digest;
}
if (next.openclaw.version !== before.openclaw.version) {
  for (const plugin of ['acpx', 'discord']) await get(`https://registry.npmjs.org/@openclaw%2f${plugin}/${next.openclaw.version}`);
  next.openclaw.digest = await imageDigest(`ghcr.io/openclaw/openclaw:${next.openclaw.version}`);
}
const codexChanged = next.codex.version !== before.codex.version;
if (codexChanged) {
  const release = await (await get(`https://registry.npmjs.org/@openai%2fcodex/${next.codex.version}`)).json();
  if (release.name !== '@openai/codex' || release.version !== next.codex.version) throw new Error(`Codex release unavailable: ${next.codex.version}`);
}
for (const section of ['buildArgs', 'infrastructure', 'automation']) {
  for (const [key, value] of Object.entries(next[section] ?? {})) {
    if (typeof value !== 'string' || !value.includes('@sha256:') || value === before[section]?.[key]) continue;
    const digest = await imageDigest(value);
    if (value.split('@')[1] !== digest) throw new Error(`Updater supplied stale digest: ${key}`);
  }
}
async function releaseArtifact(tool, version, arch) {
let url, digest;
if (tool === 'GO') {
  const releases = await (await get('https://go.dev/dl/?mode=json&include=all')).json();
  const artifact = releases.find(r => r.version === `go${version}`)?.files.find(f => f.os === 'linux' && f.arch === arch && f.kind === 'archive');
  if (!artifact) throw new Error(`Go release unavailable: ${version}/${arch}`);
  url = `https://go.dev/dl/${artifact.filename}`; digest = artifact.sha256;
} else if (tool === 'SHFMT') {
  const release = await (await get(`https://api.github.com/repos/mvdan/sh/releases/tags/v${version}`)).json();
  const asset = release.assets?.find(a => a.name === `shfmt_v${version}_linux_${arch}`);
  if (!/^sha256:[a-f0-9]{64}$/.test(asset?.digest)) throw new Error(`Missing published shfmt digest: ${version}/${arch}`);
  url = asset.browser_download_url; digest = asset.digest.slice(7);
} else if (tool === 'HADOLINT') {
  const release = await (await get(`https://api.github.com/repos/hadolint/hadolint/releases/tags/v${version}`)).json();
  const suffix = arch === 'amd64' ? 'x86_64' : 'arm64';
  // Match the Docker recipe: current lowercase assets, then legacy Linux casing.
  const asset = release.assets?.find(a => a.name === `hadolint-linux-${suffix}`)
    ?? release.assets?.find(a => a.name === `hadolint-Linux-${suffix}`);
  if (!asset?.browser_download_url) throw new Error(`Missing hadolint asset: ${version}/${arch}`);
  url = asset.browser_download_url;
  digest = /^sha256:[a-f0-9]{64}$/.test(asset.digest ?? '') ? asset.digest.slice(7)
    : (await text(`${url}.sha256`)).trim().split(/\s+/)[0];
} else if (tool === 'HELM') {
  url = `https://get.helm.sh/helm-v${version}-linux-${arch}.tar.gz`;
  digest = (await text(`${url}.sha256sum`)).trim().split(/\s+/)[0];
} else if (tool === 'KUBECONFORM') {
  const name = `kubeconform-linux-${arch}.tar.gz`;
  const base = `https://github.com/yannh/kubeconform/releases/download/v${version}`;
  url = `${base}/${name}`; digest = await checksum(`${base}/CHECKSUMS`, name);
} else if (tool === 'KUBECTL') {
  url = `https://dl.k8s.io/release/v${version}/bin/linux/${arch}/kubectl`; digest = (await text(`${url}.sha256`)).trim();
} else {
  const names = { TERRAFORM: `terraform_${version}_linux_${arch}.zip`, TFLINT: `tflint_linux_${arch}.zip`, TRIVY: `trivy_${version}_Linux-${arch === 'amd64' ? '64bit' : 'ARM64'}.tar.gz` };
  const bases = { TERRAFORM: `https://releases.hashicorp.com/terraform/${version}`, TFLINT: `https://github.com/terraform-linters/tflint/releases/download/v${version}`, TRIVY: `https://github.com/aquasecurity/trivy/releases/download/v${version}` };
  const lists = { TERRAFORM: `terraform_${version}_SHA256SUMS`, TFLINT: 'checksums.txt', TRIVY: `trivy_${version}_checksums.txt` };
  url = `${bases[tool]}/${names[tool]}`; digest = await checksum(`${bases[tool]}/${lists[tool]}`, names[tool]);
}
  return { url, digest };
}

for (const [args, previous] of [[next.buildArgs, before.buildArgs],
  [next.imageOverrides['ops-pod'], before.imageOverrides['ops-pod']]]) {
for (const tool of ['GO', 'SHFMT', 'TERRAFORM', 'TFLINT', 'TRIVY', 'KUBECTL', 'HADOLINT', 'HELM', 'KUBECONFORM']) {
  if (!args[`${tool}_VERSION`] || args[`${tool}_VERSION`] === previous[`${tool}_VERSION`]) continue;
  const version = args[`${tool}_VERSION`].replace(/^v/, '');
  if (tool === 'KUBECTL' && args === next.imageOverrides['ops-pod']) {
    const moduleVersion = `v0.${version.split('.').slice(1).join('.')}`;
    if (!fs.readFileSync('ops/pod/kubectl-build/go.mod', 'utf8').includes(`k8s.io/kubectl ${moduleVersion}`)) {
      throw new Error('Update the Ops kubectl source module locks before changing its version');
    }
    continue;
  }
  if (tool === 'HELM' && args === next.imageOverrides['ops-pod']) {
    const tag = `v${version}`;
    const source = await get(`https://codeload.github.com/helm/helm/tar.gz/refs/tags/${tag}`);
    next.buildArgs.OPS_HELM_SOURCE_SHA256 = sha(Buffer.from(await source.arrayBuffer()));
    next.buildArgs.OPS_HELM_GIT_COMMIT = await githubTagCommit('helm/helm', tag);
    continue;
  }
  for (const arch of ['amd64', 'arm64']) {
    console.log(`Verifying upstream ${tool} ${version} linux/${arch}`);
    const { url, digest } = await releaseArtifact(tool, version, arch);
    args[`${tool}_SHA256_${arch.toUpperCase()}`] = await verified(url, digest);
  }
}
}
if (next.buildArgs.TERRAFORM_VERSION !== before.buildArgs.TERRAFORM_VERSION) {
  const source = await get(`https://codeload.github.com/hashicorp/terraform/tar.gz/refs/tags/v${next.buildArgs.TERRAFORM_VERSION}`);
  next.buildArgs.TERRAFORM_SOURCE_SHA256 = sha(Buffer.from(await source.arrayBuffer()));
}
if (next.buildArgs.GH_VERSION !== before.buildArgs.GH_VERSION) {
  const source = await get(`https://codeload.github.com/cli/cli/tar.gz/refs/tags/v${next.buildArgs.GH_VERSION}`);
  next.buildArgs.GH_SOURCE_SHA256 = sha(Buffer.from(await source.arrayBuffer()));
}
try {
  fs.writeFileSync(file, `${JSON.stringify(next, null, 2)}\n`);
  const projection = syncVersions(root, false);
  console.log(JSON.stringify(projection));
  console.log(JSON.stringify(syncCentralPackageLocks(root, projection.changed)));
  console.log(JSON.stringify(syncCodexLock(root, codexChanged)));
  console.log(JSON.stringify(updateRuntimeToolLocks(root)));
} catch (error) { fs.writeFileSync(file, original); throw error; }
