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
node node_modules/npm/bin/npm-cli.js --version
