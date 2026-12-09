#!/bin/sh
set -eu
cd "$(dirname "$0")"
npm ci --ignore-scripts --no-audit --no-fund
# npm ships bundled dependencies, which npm overrides do not replace.
# Replace only this owned CLI's undici with the integrity-locked patch release.
node --input-type=module - <<'JS'
import fs from 'node:fs';
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const declared = read('package.json');
const lock = read('package-lock.json');
const patch = read('node_modules/undici/package.json');
const bundled = read('node_modules/npm/node_modules/undici/package.json');
const expectedBundled = lock.packages?.['node_modules/npm/node_modules/undici']?.version;
const target = patch.version.split('.').map(Number);
const baseline = bundled.version.split('.').map(Number);
const compatibleUpgrade = /^6\.\d+\.\d+$/.test(patch.version) && /^6\.\d+\.\d+$/.test(bundled.version)
  && (target[1] > baseline[1] || (target[1] === baseline[1] && target[2] >= baseline[2]));
if (patch.version !== declared.dependencies.undici || !expectedBundled || bundled.version !== expectedBundled
  || !compatibleUpgrade || Object.keys(patch.dependencies ?? {}).length) {
  throw new Error('npm undici patch assumptions changed; review the locked replacement');
}
fs.rmSync('node_modules/npm/node_modules/undici', { recursive: true });
fs.cpSync('node_modules/undici', 'node_modules/npm/node_modules/undici', { recursive: true });
// Stay on npm's tar 7 API until upstream supports tar 8; never conceal the
// remaining advisories. Require the exact same dependency contract as bundled.
const tarPatch = read('node_modules/tar/package.json');
const tarBundled = read('node_modules/npm/node_modules/tar/package.json');
const tarTarget = tarPatch.version.split('.').map(Number);
const tarBaseline = tarBundled.version.split('.').map(Number);
const tarUpgrade = tarTarget[1] > tarBaseline[1] || (tarTarget[1] === tarBaseline[1] && tarTarget[2] >= tarBaseline[2]);
const canonicalDependencies = value => JSON.stringify(Object.entries(value ?? {}).sort(([a],[b]) => a.localeCompare(b)));
if (tarPatch.version !== declared.dependencies.tar || !/^7\.\d+\.\d+$/.test(tarPatch.version)
  || tarBundled.version !== lock.packages?.['node_modules/npm/node_modules/tar']?.version
  || !/^7\.\d+\.\d+$/.test(tarBundled.version) || !tarUpgrade
  || canonicalDependencies(tarPatch.dependencies) !== canonicalDependencies(tarBundled.dependencies)) {
  throw new Error('npm tar patch assumptions changed; review the locked replacement');
}
fs.rmSync('node_modules/npm/node_modules/tar', { recursive: true });
fs.cpSync('node_modules/tar', 'node_modules/npm/node_modules/tar', { recursive: true });


JS
node node_modules/npm/bin/npm-cli.js --version

# Exercise npm's real pack and extraction paths, not just version reporting.
proof=$(mktemp -d)
trap 'rm -rf -- "$proof"' EXIT HUP INT TERM
mkdir -p "$proof/source" "$proof/consumer"
printf '%s\n' '{"name":"kubeclaw-npm-proof","version":"1.0.0","main":"index.js"}' > "$proof/source/package.json"
printf '%s\n' 'module.exports = "verified-tar-roundtrip";' > "$proof/source/index.js"
node node_modules/npm/bin/npm-cli.js pack "$proof/source" --offline --ignore-scripts --pack-destination "$proof" >/dev/null
node node_modules/npm/bin/npm-cli.js install --prefix "$proof/consumer" "$proof/kubeclaw-npm-proof-1.0.0.tgz" --offline --ignore-scripts --no-audit --no-fund >/dev/null
node -e 'if(require(process.argv[1]) !== "verified-tar-roundtrip") process.exit(1)' "$proof/consumer/node_modules/kubeclaw-npm-proof"
