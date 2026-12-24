import test from 'node:test';
import assert from 'node:assert/strict';
import { HOST_TOOLS, authorizeTool, createAccessPolicy } from '../src/access-policy.mjs';
import { readHost, validateSnapshot } from '../src/host-status.mjs';

test('host summaries require explicit and global access, never legacy bearer', () => {
  const token='a'.repeat(40);
  const legacy=createAccessPolicy({bearer:{token},namespaces:[],localOnly:true}).authenticate('Bearer '+token);
  assert.equal(HOST_TOOLS.length,6);
  for (const tool of HOST_TOOLS) {
    assert(!legacy.tools.includes(tool));
    assert.throws(()=>authorizeTool({tools:[tool]},tool,{}),/FORBIDDEN/);
    assert.throws(()=>authorizeTool({tools:[],readAllNamespaces:true},tool,{}),/FORBIDDEN/);
    authorizeTool({tools:[tool],readOnly:true,readAllNamespaces:true},tool,{});
  }
});
test('unsupported inputs, stale and malformed results are rejected', async () => {
  await assert.rejects(readHost('unknown','127.0.0.1'),/INVALID/);
  await assert.rejects(readHost('get_host_health','203.0.113.1'),/INVALID/);
  const v={sampledAt:Math.floor(Date.now()/1000),status:'ok',data:{enabled:null,rotation:'unknown',hashesMatch:null}};
  const check=x=>validateSnapshot('get_secrets_encryption_status',x);
  assert.equal(check(v).data.enabled,null);
  for (const invalid of [{...v,sampledAt:0},{...v,data:{...v.data,raw:'private'}},{...v,status:'unavailable'}])
    assert.throws(()=>check(invalid),/UNAVAILABLE/);
});
