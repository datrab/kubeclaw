import assert from 'node:assert/strict';
import test from 'node:test';
import {callNova} from '../src/nova.mjs';
const request={action:'status',run:'ops-test-foo'};
const pod={metadata:{namespace:'kubeclaw',name:'agent-nova-abc-xyz',
  labels:{'app.kubernetes.io/instance':'agent-nova','app.kubernetes.io/name':'kubeclaw'},
  ownerReferences:[{controller:true,kind:'ReplicaSet',name:'agent-nova-abc'}]},status:{conditions:[{type:'Ready',status:'True'}]}};
test('dedicated client only',async()=>{
  const {authorizeTool}=await import('../src/access-policy.mjs');
  const client={id:'bridge-nova',namespaces:['kubeclaw'],tools:['nova_control'],exec:[]};
  authorizeTool(client,'nova_control',request);
  for(const patch of [{id:'bridge-reader'},{readOnly:true},{readAllNamespaces:true},{exec:[{}]}])
    assert.throws(()=>authorizeTool({...client,...patch},'nova_control',request));
  assert.throws(()=>authorizeTool(client,'exec_pod',{}));
});
test('single Nova pod, fixed arguments, projected output',async()=>{
  for(const items of [[],[pod,pod],[{...pod,status:{}}]]){
    await assert.rejects(callNova(request,async()=>({items})),/TARGET/);
  }
  for(const input of [{action:'exec',run:request.run},{...request,run:'../other'}])
    await assert.rejects(callNova(input),/ARGUMENT/);
  const out=await callNova(request,async()=>({items:[pod]}),async target=>{
    assert.equal(target.container,'kubeclaw');
    assert.deepEqual(target.command.slice(-3),['--','status',request.run]);
    return {exitCode:0,stdout:'{"state":"running","details":"private"}'};
  });
  assert.deepEqual(out,{run:request.run,state:'running'});
});
