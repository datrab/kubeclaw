import { HOST_TOOLS } from '../src/access-policy.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Real HTTP MCP requests with deliberately absent Kubernetes credentials.
// Denials must happen before any Kubernetes operation is attempted.
test('concurrent MCP clients get distinct tool lists and cannot cross namespace or identity boundaries', async t => {
  const dir = mkdtempSync(join(tmpdir(), 'ops-central-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const tokens = { codex: 'c'.repeat(40), nova: 'n'.repeat(40), buster: 'b'.repeat(40) };
  const clients = Object.entries(tokens).map(([id, token]) => {
    writeFileSync(join(dir, id), token);
    return { id, tokenFile: join(dir, id), namespaces: id === 'buster' ? [] : [id === 'codex' ? 'kubeclaw' : 'argocd'], namespacePrefixes: ['test'],
      readOnly: id === 'codex', readAllNamespaces: id === 'codex', tools: id === 'codex' ? [...HOST_TOOLS, 'platform_cluster_state', 'get_pod', 'get_resource_inventory', 'get_monitoring_metrics', 'get_monitoring_alerts'] : ['get_pod'], exec: [] };
  });
  const policy = join(dir, 'policy'); writeFileSync(policy, JSON.stringify({ clients }));
  const child = spawn(process.execPath, [fileURLToPath(new URL('../src/server.mjs', import.meta.url))], {
    env: { ...process.env, OPS_MCP_POLICY_FILE: policy, OPS_HOST_STATUS_IP: '127.0.0.1', OPS_LOCAL_ONLY: '1', HOST: '127.0.0.1', PORT: '0',
      OPS_MCP_BEARER_TOKEN: '', OPS_MCP_BEARER_TOKEN_FILE: '', OPS_ALLOWED_NAMESPACES: 'kubeclaw,argocd', OPS_ALLOWED_NAMESPACE_PREFIXES: 'test', OPS_READ_ALL_NAMESPACES: '1',
      KUBERNETES_TOKEN_FILE: join(dir, 'forbidden-api-credential') }, stdio: ['ignore', 'ignore', 'pipe'] });
  let log = '';
  child.stderr.on('data', data => { log += data; });
  t.after(async () => { if (child.exitCode === null) { const exited = once(child, 'exit'); child.kill('SIGTERM'); await exited; } });
  const port = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Startup timeout: ' + log)), 5000);
    child.once('exit', code => { clearTimeout(timer); reject(new Error(`Startup failed ${code}: ${log}`)); });
    child.stderr.on('data', data => { const match = /127\.0\.0\.1:(\d+)\/mcp/.exec(String(data)); if (match) { clearTimeout(timer); resolve(match[1]); } });
  });
  const call = async (id, method, params) => {
    const res = await fetch(`http://127.0.0.1:${port}/mcp`, { method: 'POST', headers: {
      authorization: `Bearer ${tokens[id]}`, 'content-type': 'application/json', accept: 'application/json, text/event-stream',
    }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }) });
    const text = await res.text();
    return res.headers.get('content-type')?.includes('text/event-stream')
      ? JSON.parse(text.split('\n').find(x => x.startsWith('data:')).slice(5)) : JSON.parse(text);
  };
  const lists = await Promise.all(Array.from({ length: 12 }, (_, i) => call(i % 2 ? 'nova' : 'codex', 'tools/list', {})));
  lists.forEach((list, i) => assert.deepEqual(list.result.tools.map(x => x.name).sort(), i % 2 ? ['get_pod'] : [...HOST_TOOLS, 'get_monitoring_alerts', 'get_monitoring_metrics', 'get_pod', 'get_resource_inventory', 'platform_cluster_state'].sort()));
  const denied = await call('nova', 'tools/call', { name: 'get_pod', arguments: { namespace: 'kubeclaw', pod: 'private' } });
  assert.match(JSON.stringify(denied), /NAMESPACE_FORBIDDEN/);
  assert.doesNotMatch(JSON.stringify(denied), /forbidden-api-credential/);
  const hidden = await call('nova', 'tools/call', { name: 'exec_pod', arguments: { namespace: 'argocd', pod: 'controller', container: 'controller', command: ['id'] } });
  assert.ok(hidden.error || hidden.result?.isError);
  for (const id of ['buster', 'nova', 'codex']) {
    const result = await call(id, 'tools/call', { name: 'get_pod', arguments: { namespace: 'TeSt-New', pod: 'runtime' } });
    assert.match(JSON.stringify(result), /forbidden-api-credential/, 'dynamic prefix must pass input and client checks before reaching the fixture backend');
    assert.doesNotMatch(JSON.stringify(result), /NAMESPACE_FORBIDDEN|outside the MCP scope/);
  }
  const busterDenied = await call('buster', 'tools/call', { name: 'get_pod', arguments: { namespace: 'kubeclaw', pod: 'private' } });
  assert.match(JSON.stringify(busterDenied), /NAMESPACE_FORBIDDEN/);
  assert.doesNotMatch(JSON.stringify(busterDenied), /forbidden-api-credential/);
  const allNamespacesRead = await call('codex', 'tools/call', { name: 'get_pod', arguments: { namespace: 'Production-Future', pod: 'runtime' } });
  assert.match(JSON.stringify(allNamespacesRead), /forbidden-api-credential/);
  for (const id of ['nova', 'buster']) {
    const denied = await call(id, 'tools/call', { name: 'get_pod', arguments: { namespace: 'production-future', pod: 'runtime' } });
    assert.match(JSON.stringify(denied), /NAMESPACE_FORBIDDEN/);
    assert.doesNotMatch(JSON.stringify(denied), /forbidden-api-credential/);
    const discovery = await call(id, 'tools/call', { name: 'platform_cluster_state', arguments: { resource: 'namespaces' } });
    assert.ok(discovery.error || discovery.result?.isError);
  }
  const forbiddenExec = await call('codex', 'tools/call', { name: 'exec_pod', arguments: { namespace: 'production-future', pod: 'runtime', container: 'runtime', command: ['id'] } });
  assert.ok(forbiddenExec.error || forbiddenExec.result?.isError);
  assert.doesNotMatch(JSON.stringify(forbiddenExec), /forbidden-api-credential/);
  for (const tool of ['get_monitoring_metrics', 'get_monitoring_alerts', 'get_resource_inventory']) {
    const list = lists[0].result.tools.find(x => x.name === tool);
    assert.equal(list.annotations.readOnlyHint, true);
  }
  const inventory = await call('codex', 'tools/call', { name: 'get_resource_inventory', arguments: { namespace: 'kubeclaw', resource: 'pods' } });
  assert.match(JSON.stringify(inventory), /forbidden-api-credential/);
  const monitoring = await call('codex', 'tools/call', { name: 'get_monitoring_metrics', arguments: { metric: 'filesystems' } });
  assert.match(JSON.stringify(monitoring), /NOT_CONFIGURED/);
  const discovery = await call('codex', 'tools/call', { name: 'platform_cluster_state', arguments: { resource: 'namespaces' } });
  assert.match(JSON.stringify(discovery), /forbidden-api-credential/);
  const nodeResources = await call('codex', 'tools/call', { name: 'platform_cluster_state', arguments: { resource: 'nodes', node: 'ax41-production' } });
  assert.match(JSON.stringify(nodeResources), /forbidden-api-credential/);
  for (const args of [{ resource: 'namespaces', node: 'ax41-production' }, { resource: 'nodes', node: 'ax41-production', continueToken: 'token' },
    ...['../node', 'node,other', 'node/secret', 'node..example', '-node'].map(node => ({ resource: 'nodes', node }))]) {
    const invalid = await call('codex', 'tools/call', { name: 'platform_cluster_state', arguments: args });
    assert.ok(invalid.error || invalid.result?.isError);
    assert.doesNotMatch(JSON.stringify(invalid), /forbidden-api-credential/);
  }
  // A malformed/revoked policy must reject an already authenticated client on
  // its very next request, regardless of a legacy MCP session header.
  writeFileSync(policy, '{invalid');
  const res = await fetch(`http://127.0.0.1:${port}/mcp`, { headers: { authorization: `Bearer ${tokens.codex}`, 'mcp-session-id': 'old-session' } });
  assert.equal(res.status, 401);
  assert.doesNotMatch(log, new RegExp(tokens.codex + '|' + tokens.nova));
  assert.match(log, /ops-mcp-audit/);
});
