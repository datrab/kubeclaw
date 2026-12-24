import test from 'node:test';
import assert from 'node:assert/strict';
import {parseBridge,BRIDGE_TOOLS} from '../src/secret-bridge.mjs';
import {parsePolicy,authorizeTool} from '../src/access-policy.mjs';
test('explicit bridge capabilities only',()=>{
  const base={id:'pilot',tokenFile:'/token',readOnly:true,namespaces:[],tools:['ops_secret_status'],exec:[]};
  const policy=c=>parsePolicy(JSON.stringify({clients:[c]}),[]);
  assert.equal(policy(base).length,1);
  assert.throws(()=>policy({...base,tools:BRIDGE_TOOLS}));
  assert.throws(()=>authorizeTool(base,'ops_secret_apply',{}));
  assert.equal(policy({...base,readOnly:false,tools:BRIDGE_TOOLS}).length,1);
  assert.throws(()=>parseBridge('ops_secret_apply',{result:'applied',template:'v1',extra:'bad'}));
  assert.throws(()=>parseBridge('ops_secret_status',{raw:'bad'}));
  assert.deepEqual(parseBridge('ops_tunnel_check',{healthz:true,readyz:false}),{healthz:true,readyz:false});
});
