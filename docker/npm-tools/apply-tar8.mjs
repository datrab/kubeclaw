import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const migration = read(new URL('./tar8-callers.json', import.meta.url));
const root = path.resolve(process.argv[2]);
const replacement = process.argv[3] && path.resolve(process.argv[3]);
if (read(path.join(root, 'package.json')).version !== migration.npmVersion
  || read(path.join(replacement ?? path.join(root, 'node_modules/tar'), 'package.json')).version !== migration.tarVersion) {
  throw new Error('npm/tar migration versions changed; requalify consumers');
}
// Check the complete consumer closure before changing any upstream source.
const edits = migration.patches.map(patch => {
  const file = path.join(root, patch.path);
  let source = fs.readFileSync(file, 'utf8');
  if (createHash('sha256').update(source).digest('hex') !== patch.sha256)
    throw new Error(`npm tar consumer drift: ${patch.path}`);
  for (const change of patch.changes) {
    const before = change.old.join('');
    if (!before || source.split(before).length !== 2) throw new Error(`Ambiguous tar migration: ${patch.path}`);
    source = source.replace(before, () => change.new.join(''));
  }
  return [file, source];
});
for (const [file, source] of edits) fs.writeFileSync(file, source);
if (replacement) {
  fs.rmSync(path.join(root, 'node_modules/tar'), { recursive: true });
  fs.cpSync(replacement, path.join(root, 'node_modules/tar'), { recursive: true });
}

// npm install may retain private tar-7 copies to satisfy old consumer ranges.
// All seven consumers above have been migrated; remove those stale copies so
// Node resolves the single tar-8 implementation. Never relabel old tar code.
const tarRoots = [];
function findTar(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const child = path.join(directory, entry.name);
    if (entry.name === 'tar' && fs.existsSync(path.join(child, 'package.json'))
      && read(path.join(child, 'package.json')).name === 'tar') {
      if (child !== path.join(root, 'node_modules/tar')) tarRoots.push(child);
    } else findTar(child);
  }
}
findTar(path.join(root, 'node_modules'));
for (const directory of tarRoots) fs.rmSync(directory, { recursive: true });
