import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { fetchUpstream } from './upstream-fetch.mjs';

const kevUrl = 'https://raw.githubusercontent.com/cisagov/kev-data/develop/known_exploited_vulnerabilities.json';
const sha = /^sha256:[0-9a-f]{64}$/;
const hub = repo => 'https://hub.docker.com/v2/repositories/' + repo + '/tags/';
const request = (url, headers) => fetchUpstream(url, { headers, attempts: 2, timeoutMs: 20000 });

// Only final, unmodified vendor images. Never match a base, a local build or an owned release.
const channels = [
  ['automation.renovate', 'renovate/renovate', 'renovate/renovate', 'latest'],
  ['automation.testRegistry', 'registry', 'library/registry', 'latest'],
  ['infrastructure.registryMirror', 'docker.io/library/registry', 'library/registry', 'latest'],
  ['infrastructure.tailscaleOperator', 'docker.io/tailscale/k8s-operator', 'tailscale/k8s-operator', 'tailscale'],
  ['infrastructure.tailscaleProxy', 'docker.io/tailscale/tailscale', 'tailscale/tailscale', 'tailscale'],
  ['infrastructure.envoy', 'envoyproxy/envoy', 'envoyproxy/envoy', 'envoyproxy/envoy'],
  ['litellmProduction.image', 'ghcr.io/berriai/litellm', 'berriai/litellm', 'BerriAI/litellm'],
  ...['redis', 'postgresql'].flatMap(name => ['infrastructure.' + name, name + 'Production.image']
    .map(key => [key, 'registry-1.docker.io/bitnami/' + name, 'bitnami/' + name, 'latest'])),
];

async function stableTag(repo, channel, get) {
  if (channel === 'latest') return 'latest';
  if (channel === 'tailscale') {
    // Tailscale's floating aliases can lag the versioned operator and proxy images.
    const index = await (await get('https://pkgs.tailscale.com/helmcharts/index.yaml')).text();
    const version = index.match(/tailscale-operator:\s*\n\s*- apiVersion: v2[\s\S]*?\n\s+version: (\d+\.\d+\.\d+)\s*\n\s+appVersion: v\1\s*\n/);
    if (!version) throw Error('Cannot identify current Tailscale chart');
    const tags = await (await get(hub(repo) + '?name=v&page_size=100')).json();
    const current = tags.results.filter(t => /^v\d+\.\d+\.\d+$/.test(t.name))
      .sort((a,b) => b.name.localeCompare(a.name, 'en', { numeric:true }))[0];
    if (current?.name !== 'v' + version[1]) throw Error('Tailscale chart and latest published image disagree');
    return current.name;
  }
  const release = await (await get('https://api.github.com/repos/' + channel + '/releases/latest')).json();
  if (release.draft !== false || release.prerelease !== false || !/^v\d+\.\d+\.\d+$/.test(release.tag_name))
    throw Error('Cannot identify stable upstream release');
  return release.tag_name;
}

async function resolveDigest(repo, tag, get) {
  if (repo !== 'berriai/litellm') {
    const data = await (await get(hub(repo) + tag)).json();
    if (data.name !== tag || data.tag_status !== 'active' || !sha.test(data.digest)) throw Error('Invalid registry tag');
    return data.digest;
  }
  const { token } = await (await get('https://ghcr.io/token?service=ghcr.io&scope=repository:berriai/litellm:pull')).json();
  if (!token) throw Error('Missing GHCR read token');
  const response = await get('https://ghcr.io/v2/berriai/litellm/manifests/' + tag, {
    Authorization: 'Bearer ' + token,
    Accept: 'application/vnd.oci.image.index.v1+json, application/vnd.docker.distribution.manifest.list.v2+json, application/vnd.oci.image.manifest.v1+json',
  });
  const digest = 'sha256:' + createHash('sha256').update(new Uint8Array(await response.arrayBuffer())).digest('hex');
  if (digest !== response.headers.get('docker-content-digest')) throw Error('GHCR digest mismatch');
  return digest;
}

export async function assessVendor(image, get = request) {
  if (image.status !== 'vulnerable' || image.localImageId || !image.findings.some(f => f.fixed && !f.deferredReason)
    || image.categories.some(c => c === 'Build input' || c === 'Selected release')) return image;
  const [name, digest] = image.reference.split('@');
  const [repository, pin] = name.split(':');
  if (!sha.test(digest) || !channels.some(([, expected]) => expected === repository)) return image;
  try {
    const versions = JSON.parse(fs.readFileSync('versions.json', 'utf8'));
    const match = channels.find(([key, expected]) => expected === repository &&
      key.split('.').reduce((obj, field) => obj?.[field], versions) === image.reference);
    if (!match) return image;
    const [, , repo, channel] = match;
    const tag = await stableTag(repo, channel, get);
    const current = await resolveDigest(repo, tag, get);
    const evidence = { repository, tag, digest: current, checkedAt: new Date().toISOString() };
    if (digest !== current || (pin !== tag && await resolveDigest(repo, pin, get) !== digest))
      return { ...image, vendor: { ...evidence, current: false } };

    const kev = await (await get(kevUrl)).json();
    const age = Date.now() - Date.parse(kev.dateReleased);
    if (!(age >= 0 && age < 7 * 86400000) || !Array.isArray(kev.vulnerabilities) ||
      !kev.count || kev.vulnerabilities.length !== kev.count || kev.vulnerabilities.some(v => !/^CVE-\d{4}-\d+$/.test(v.cveID)))
      throw Error('Missing, invalid or stale CISA KEV catalog');
    const exploited = new Set(kev.vulnerabilities.map(v => v.cveID));
    return { ...image, vendor: { ...evidence, current: true, kevDate: kev.dateReleased },
      findings: image.findings.map(f => {
        if (exploited.has(f.id)) return { ...f, riskReview: 'CISA KEV' };
        if (!f.fixed || f.deferredReason || !/^CVE-\d{4}-\d+$/.test(f.id)) return f;
        return { ...f, deferredReason: 'current-vendor-image', upstreamReference: image.reference };
      }) };
  } catch (error) {
    return { ...image, status: 'error', error: 'Vendor verification failed: ' + error.message };
  }
}
