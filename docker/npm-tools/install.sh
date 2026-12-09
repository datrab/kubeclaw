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
JS
node apply-tar8.mjs node_modules/npm node_modules/tar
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

node verify-tar8.mjs node_modules/npm
