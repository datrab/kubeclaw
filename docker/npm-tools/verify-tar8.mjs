import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { createRequire } from 'node:module';
import { promisify } from 'node:util';
import { execFile } from 'node:child_process';
import { createServer } from 'node:http';
import { createHash } from 'node:crypto';
const execute = promisify(execFile);
const root = path.resolve(process.argv[2] ?? new URL('./node_modules/npm', import.meta.url).pathname);
const require = createRequire(path.join(root, 'package.json'));
const tar = require('tar');
const pacote = require('pacote');
const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'kubeclaw-tar8-'));
const env = { ...process.env, NPM_CONFIG_CACHE: path.join(temp, 'cache'), npm_config_cache: path.join(temp, 'cache') };
const cli = (...args) => execute(process.execPath, [path.join(root, 'bin/npm-cli.js'), ...args], { cwd: temp, env, timeout: 60000 });
const server = createServer();
try {
  const migration = JSON.parse(await fs.readFile(new URL('./tar8-callers.json', import.meta.url), 'utf8'));
  const guard = path.join(temp, 'guard');
  await fs.mkdir(path.join(guard, 'node_modules/tar'), { recursive: true });
  await fs.writeFile(path.join(guard, 'package.json'), JSON.stringify({ version: migration.npmVersion }));
  await fs.writeFile(path.join(guard, 'node_modules/tar/package.json'), JSON.stringify({ version: migration.tarVersion }));
  const originals = [];
  for (const patch of migration.patches) {
    assert.equal(createRequire(path.join(root, patch.path))('tar/package.json').version, migration.tarVersion);
    let source = await fs.readFile(path.join(root, patch.path), 'utf8');
    for (const change of [...patch.changes].reverse()) source = source.replace(change.new.join(''), () => change.old.join(''));
    assert.equal(createHash('sha256').update(source).digest('hex'), patch.sha256);
    const file = path.join(guard, patch.path);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, source);
    originals.push([file, source]);
  }
  await fs.appendFile(originals.at(-1)[0], '// upstream source drift\n');
  await assert.rejects(execute(process.execPath, [new URL('./apply-tar8.mjs', import.meta.url).pathname, guard]), /npm tar consumer drift/);
  assert.equal(await fs.readFile(originals[0][0], 'utf8'), originals[0][1]);
  for (const version of ['1.0.0', '1.0.1']) {
    const source = path.join(temp, version);
    await fs.mkdir(source);
    await fs.writeFile(path.join(source, 'package.json'), JSON.stringify({ name: 'migration-proof', version, bin: { proof: 'bin.js' } }));
    await fs.writeFile(path.join(source, 'bin.js'), `#!/usr/bin/env node\nconsole.log('${version}')\n`);
    await cli('pack', source, '--offline', '--ignore-scripts', '--pack-destination', temp);
  }
  const archive = path.join(temp, 'migration-proof-1.0.0.tgz');
  const data = await fs.readFile(archive);
  const contents = await require('./lib/utils/tar.js').getContents({ name: 'migration-proof', version: '1.0.0' }, data);
  assert.equal(contents.files.length, 2);
  assert(contents.files.some(file => file.path === 'bin.js' && (file.mode & 0o111)));
  await cli('install', '--prefix', path.join(temp, 'consumer'), archive, '--offline', '--ignore-scripts', '--no-audit', '--no-fund');
  assert.match((await execute(process.execPath, [path.join(temp, 'consumer/node_modules/migration-proof/bin.js')])).stdout, /1.0.0/);
  const diff = await cli('diff', '--diff', archive, '--diff', path.join(temp, 'migration-proof-1.0.1.tgz'), '--offline');
  assert.match(diff.stdout, /1\.0\.1/);
  // Exercise libnpmdiff's distinct installed-node_modules packing path.
  const installed = path.join(temp, 'consumer/node_modules/migration-proof');
  const installedArchive = await require('libnpmdiff/lib/tarball.js')({ _resolved: installed, name: 'migration-proof', version: '1.0.0' }, { where: temp });
  assert(Buffer.isBuffer(installedArchive));
  await assert.rejects(pacote.extract(path.join(temp, 'bad.tgz'), path.join(temp, 'bad-output'), { cache: env.NPM_CONFIG_CACHE }), /ENOENT/);
  await fs.writeFile(path.join(temp, 'bad.tgz'), 'not a tar archive');
  await assert.rejects(pacote.extract(path.join(temp, 'bad.tgz'), path.join(temp, 'bad-output'), { cache: env.NPM_CONFIG_CACHE }));
  // Raw adversarial headers exercise the actual extractor, without relying on
  // the safe writer (which correctly refuses to create these member paths).
  const rawEntry = (name, body, type = '0', link = '') => {
    const bytes = Buffer.from(body);
    const header = Buffer.alloc(512);
    header.write(name, 0, 100);
    header.write('0000644\0', 100); header.write('0000000\0', 108); header.write('0000000\0', 116);
    header.write(bytes.length.toString(8).padStart(11, '0') + '\0', 124);
    header.write('00000000000\0', 136); header.fill(32, 148, 156);
    header.write(type, 156); header.write(link, 157, 100); header.write('ustar\0', 257); header.write('00', 263);
    const sum = header.reduce((total, byte) => total + byte, 0);
    header.write(sum.toString(8).padStart(6, '0') + '\0 ', 148);
    return Buffer.concat([header, bytes, Buffer.alloc((512 - bytes.length % 512) % 512)]);
  };
  const hostile = path.join(temp, 'hostile.tar');
  await fs.writeFile(hostile, Buffer.concat([
    rawEntry('package/package.json', '{"name":"hostile","version":"1.0.0"}'),
    rawEntry('package/../escaped', 'must not escape'),
    rawEntry('package/link', '', '2', '../outside'),
    rawEntry('package/link/owned', 'must not follow a link'),
    Buffer.alloc(1024),
  ]));
  await pacote.extract(hostile, path.join(temp, 'sandbox'), { cache: env.NPM_CONFIG_CACHE });
  await assert.rejects(fs.access(path.join(temp, 'escaped')));
  await assert.rejects(fs.access(path.join(temp, 'outside/owned')));
  // Real staged-download and node-gyp network sinks against a loopback server.
  const headers = path.join(temp, 'headers');
  await fs.mkdir(path.join(headers, 'node/include/node'), { recursive: true });
  await fs.writeFile(path.join(headers, 'node/include/node/node.h'), '// synthetic header fixture\n');
  await fs.writeFile(path.join(headers, 'node/include/node/config.gypi'), '{}\n');
  const headerFile = path.join(temp, `node-v${process.versions.node}-headers.tar.gz`);
  await tar.create({ cwd: headers, file: headerFile, gzip: true }, ['node']);
  const headerData = Buffer.concat([await fs.readFile(headerFile), Buffer.alloc(65536)]);
  server.on('request', (req, res) => {
    if (req.url === '/integrity.tgz') {
      res.write(data);
      setTimeout(() => res.end(Buffer.alloc(1024)), 100);
      return;
    }
    if (req.url.endsWith('/tarball')) { res.end(data); return; }
    if (req.url.endsWith('/SHASUMS256.txt')) { res.end(`${createHash('sha256').update(headerData).digest('hex')}  ${path.basename(headerFile)}\n`); return; }
    if (req.url.endsWith(path.basename(headerFile))) {
      res.write(headerData.subarray(0, headerData.length - 65536));
      setTimeout(() => res.end(headerData.subarray(-65536)), 100);
      return;
    }
    res.writeHead(404); res.end();
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const url = `http://127.0.0.1:${server.address().port}`;
  await assert.rejects(pacote.extract(`${url}/integrity.tgz`, path.join(temp, 'integrity-output'), {
    cache: env.NPM_CONFIG_CACHE, integrity: require('ssri').fromData(data).toString(),
  }), error => error.code === 'EINTEGRITY');
  await cli('stage', 'download', '00000000-0000-4000-8000-000000000001', '--registry', url);
  assert.deepEqual(await fs.readFile(path.join(temp, 'migration-proof-1.0.0-00000000-0000-4000-8000-000000000001.tgz')), data);
  await execute(process.execPath, [path.join(root, 'node_modules/node-gyp/bin/node-gyp.js'), 'install', '--target', process.versions.node, '--dist-url', url, '--devdir', path.join(temp, 'gyp')], { cwd: temp, env, timeout: 60000 });
  assert.equal(await fs.readFile(path.join(temp, 'gyp', process.versions.node, 'include/node/node.h'), 'utf8'), '// synthetic header fixture\n');
  console.log('PASS tar8: npm pack/install/diff, installed-package pack, staged download, node-gyp streamed headers, malformed archive rejection, traversal/symlink containment');
} finally {
  await new Promise(resolve => server.close(resolve));
  await fs.rm(temp, { recursive: true, force: true });
}
