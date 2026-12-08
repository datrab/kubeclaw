import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { browserCgroupDiagnostic } from '../../../skills/buster/engine/test-gates/browser-cgroup-readiness.ts';

test('browser diagnostic rejects missing roots and ordinary directories without repairing them', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'browser-cgroup-readiness-'));
  try {
    assert.equal(browserCgroupDiagnostic(root).controlsAvailable, false);
    fs.writeFileSync(path.join(root, 'cgroup.controllers'), 'cpu memory pids\n');
    fs.writeFileSync(path.join(root, 'cgroup.subtree_control'), 'cpu memory\n');
    fs.writeFileSync(path.join(root, 'cgroup.procs'), '');
    assert.equal(browserCgroupDiagnostic(root).code, 'BROWSER_PLAYWRIGHT_CGROUP_UNAVAILABLE');
    assert.equal(fs.readFileSync(path.join(root, 'cgroup.subtree_control'), 'utf8'), 'cpu memory\n');
    fs.writeFileSync(path.join(root, 'cgroup.subtree_control'), 'cpu memory pids\n');
    assert.equal(browserCgroupDiagnostic(root).controlsAvailable, false, 'copied control files are not a kernel cgroup');
    fs.writeFileSync(path.join(root, 'cgroup.procs'), '123\n');
    assert.equal(browserCgroupDiagnostic(root).controlsAvailable, false);
    assert.equal(browserCgroupDiagnostic('/sys/fs/cgroup').code, 'BROWSER_PLAYWRIGHT_CGROUP_UNSAFE');
    assert.equal(browserCgroupDiagnostic(undefined).controlsAvailable, false);
    assert.doesNotMatch(JSON.stringify(browserCgroupDiagnostic(path.join(root, 'private'))), /private|ENOENT/u);
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});

// Filesystem-type double only: kernel enforcement is qualified separately on Buster.
test('browser diagnostic checks delegation and child-cgroup capacity without writes', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'browser-cgroup-controls-'));
  try {
    t.mock.method(fs, 'statfsSync', () => ({ type: 0x63677270 }));
    const put = (file: string, value: string) => fs.writeFileSync(path.join(root, file), value);
    put('cgroup.controllers', 'cpu memory pids');
    put('cgroup.subtree_control', 'cpu memory');
    put('cgroup.procs', '');
    assert.equal(browserCgroupDiagnostic(root).code, 'BROWSER_PLAYWRIGHT_CGROUP_NOT_DELEGATED');
    assert.equal(fs.readFileSync(path.join(root, 'cgroup.subtree_control'), 'utf8'), 'cpu memory');
    put('cgroup.subtree_control', 'cpu memory pids');
    put('cgroup.max.depth', 'max'); put('cgroup.max.descendants', 'max'); put('cgroup.stat', 'nr_descendants 0\n');
    assert.equal(browserCgroupDiagnostic(root).controlsAvailable, true);
    put('cgroup.max.depth', '0');
    assert.equal(browserCgroupDiagnostic(root).code, 'BROWSER_PLAYWRIGHT_CGROUP_CAPACITY_UNAVAILABLE');
    put('cgroup.max.depth', '1'); put('cgroup.max.descendants', '1'); put('cgroup.stat', 'nr_descendants 1\n');
    assert.equal(browserCgroupDiagnostic(root).code, 'BROWSER_PLAYWRIGHT_CGROUP_CAPACITY_UNAVAILABLE');
    put('cgroup.max.descendants', 'max'); put('cgroup.procs', '123');
    assert.equal(browserCgroupDiagnostic(root).code, 'BROWSER_PLAYWRIGHT_CGROUP_NOT_DELEGATED');
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});
