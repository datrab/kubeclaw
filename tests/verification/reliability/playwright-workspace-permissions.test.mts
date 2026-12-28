import assert from 'node:assert/strict';
import { test } from 'node:test';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('Playwright resolves only granted child directories under Node permissions', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'playwright-grants-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const repo = path.join(root, 'repo');
  const evidence = path.join(root, 'evidence');
  fs.mkdirSync(path.join(repo, 'app'), { recursive: true });
  fs.mkdirSync(evidence);
  fs.writeFileSync(path.join(repo, 'app', 'config.ts'), '');
  const module = new URL('../../../skills/buster/plugins/playwright/src/provider.js', import.meta.url);
  const script = `import { provider } from ${JSON.stringify(module.href)};
    import assert from 'node:assert/strict';
    const workspaceRoot = ${JSON.stringify(root)};
    assert.equal(process.permission.has('fs.read', workspaceRoot), false);
    await assert.rejects(provider().execute({ configuration: { values: { projectDirectory: 'app', configFile: 'config.ts' } },
      workspace: { repository: 'repo', evidence: 'evidence' }, inputs: [] }, { workspaceRoot }), /PLAYWRIGHT_TARGET_REQUIRED/);`;
  const result = spawnSync(process.execPath, ['--permission', '--allow-fs-read=' + path.dirname(fileURLToPath(module)),
    '--allow-fs-read=' + repo, '--allow-fs-read=' + evidence, '--input-type=module', '-e', script], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
});
