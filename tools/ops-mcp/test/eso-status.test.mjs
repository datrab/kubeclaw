import test from 'node:test';
import assert from 'node:assert/strict';
import {classify,esoStatus} from '../src/eso-status.mjs';
import {authorizeTool} from '../src/access-policy.mjs';
const record = {namespace:'platform-tunnel',name:'openai-mcp-tunnel',controllerKind:'ExternalSecret',error:'cannot find secret data for key: "private"'};
const rs='platform-eso-external-secrets-abcdefgh';
const pod={status:{phase:'Running'},metadata:{name:rs+'-abc12',labels:{'app.kubernetes.io/instance':'platform-eso','app.kubernetes.io/name':'external-secrets'},ownerReferences:[{controller:true,kind:'ReplicaSet',name:rs}]},spec:{serviceAccountName:'platform-eso',containers:[{name:'external-secrets'}]}};
test('tunnel diagnostics never return input, other objects or arbitrary upstream errors',async()=>{
  assert.equal(classify('private'),undefined);
  assert.equal(classify(JSON.stringify({...record,name:'other'})),undefined);
  assert.equal(classify(JSON.stringify({...record,error:'private'})),'OTHER_ERROR');
  const get=async (path,options)=>{
    if (!options) return {items:[pod]};
    assert.match(path,/^\/api\/v1\/namespaces\/platform-eso\/pods\/platform-eso-external-secrets-abcdefgh-abc12\/log\?container=external-secrets&tailLines=500&limitBytes=262144&sinceSeconds=900$/);
    return JSON.stringify(record)+'\nprivate';
  };
  assert.deepEqual(await esoStatus(get),{state:'FIELD_MISSING',source:'recent_controller_error',windowSeconds:900});
  assert.deepEqual(await esoStatus(async()=>{throw Error('private')}),{state:'DIAGNOSTICS_UNAVAILABLE'});
  assert.deepEqual(await esoStatus(async()=>({items:[{...pod,spec:{}}]})),{state:'NO_CONTROLLER'});
});
test('grant specific to ops, protected logs and exec still denied',()=>{
 const client={id:'codex',readAllNamespaces:true,tools:['get_eso_diagnostic','get_pod_logs','exec_pod'],exec:[]};
 authorizeTool(client,'get_eso_diagnostic',{});
 for (const other of [{id:'nova'},{readAllNamespaces:false},{tools:[]}]) assert.throws(()=>authorizeTool({...client,...other},'get_eso_diagnostic',{}));
 for (const name of ['get_pod_logs','exec_pod']) assert.throws(()=>authorizeTool(client,name,{namespace:'platform-eso'}),/OPS_NAMESPACE_FORBIDDEN/);
});
