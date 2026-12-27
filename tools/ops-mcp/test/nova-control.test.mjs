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
import {readFileSync,mkdtempSync,writeFileSync,mkdirSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {setTimeout as delay} from 'node:timers/promises';
test('real subprocess boundary with stub engine, state, duplicate and stop', async t=>{
  const dir=mkdtempSync(tmpdir()+'/nova-control-');
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const root=dir+'/'+request.run;
  mkdirSync(root);
  const code=readFileSync(new URL('../src/nova-command.txt',import.meta.url),'utf8')
    .replaceAll('/home/node/.openclaw/workspace/ops-tests',dir)
    .replaceAll('/app/skills/pipeline.ts',dir+'/engine.mjs');
  writeFileSync(dir+'/engine.mjs',`
    export const loadPlatformConfig=()=>({storageRoot:${JSON.stringify(root+'/state')}});
    export const loadPipelineDefinition=()=>({});
    export const runPipelineV2=async (p,g,runId,signal)=>{
      await new Promise(resolve=>{const timer=setTimeout(resolve,8000);signal.addEventListener('abort',()=>{clearTimeout(timer);resolve()});});
      return {runId,status:signal.aborted?'cancelled':'failed'};
    };`);
  const call=action=>{
    const r=spawnSync(process.execPath,['--input-type=module','--eval',code,'--',action,request.run],{encoding:'utf8'});
    assert.equal(r.status,0,r.stderr);
    return JSON.parse(r.stdout).state;
  };
  assert.equal(call('status'),'unprepared');
  const approval={run:request.run};
  for(const name of ['pipeline.json','platform.json']){
    writeFileSync(root+'/'+name,'{}');
    approval[name]=createHash('sha256').update('{}').digest('hex');
  }
  writeFileSync(root+'/approved.json',JSON.stringify(approval));
  assert.equal(call('status'),'prepared');
  assert.equal(call('start'),'starting');
  const until=async state=>{
    for(let i=0;i<30;i++){if(call('status')===state)return;await delay(100);}
    assert.fail(state);
  };
  await until('running');
  assert.equal(call('start'),'invalid');
  assert.equal(call('stop'),'stop_requested');
  await until('cancelled');
  assert.equal(call('recover'),'invalid');
});

test('preparation is separate from launch and refuses to use an unverified release', async t=>{
  const dir=mkdtempSync(tmpdir()+'/nova-prepare-');
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const program=readFileSync(new URL('../src/nova-command.txt',import.meta.url),'utf8')
    .replaceAll('/home/node/.openclaw/workspace/ops-tests',dir)
    .replaceAll('/runtime-config/code-bundle-manifest.json',dir+'/manifest.json');
  const call=(action,sha='a'.repeat(40))=>{
    const result=spawnSync(process.execPath,['--input-type=module','--eval',program,'--',action,request.run,...(action==='prepare'?['datrab/ops-diamond',sha]:[])],{encoding:'utf8',env:{}});
    assert.equal(result.status,0,result.stderr);
    return JSON.parse(result.stdout).state;
  };
  assert.equal(call('status'),'unprepared');
  assert.equal(call('prepare'),'preparing');
  for(let n=0;n<40 && call('status')==='preparing';n++)await delay(50);
  assert.equal(call('status'),'blocked_bundle');
  assert.equal(call('prepare'),'blocked_bundle');
  assert.equal(call('prepare','b'.repeat(40)),'invalid');
  assert.equal(call('start'),'unprepared');
  assert.throws(()=>readFileSync(dir+'/'+request.run+'/approved.json'),/ENOENT/);
});

test('prepare only accepts a repository and full SHA as separate arguments',async()=>{
  const input={...request,action:'prepare',repository:'example/Calendar_App',revision:'b'.repeat(40)};
  for(const patch of [{action:'status'},{action:'start'},{revision:'main'},{revision:undefined},
    {repository:'../other'},{repository:'https://github.com/example/app'},{repository:undefined}])
    await assert.rejects(callNova({...input,...patch}),/NOVA_ARGUMENT/);
  await callNova(input,async()=>({items:[pod]}),async target=>{
    assert.deepEqual(target.command.slice(-5),['--','prepare',request.run,input.repository,input.revision]);
    return {exitCode:0,stdout:'{"state":"preparing"}'};
  });
});

test('resolve source without a name prefix before installation authorization',t=>{
  const dir=mkdtempSync(tmpdir()+'/nova-policy-test-');
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const policy=new URL('../../../tests/verification/e2e/registered-project.json',import.meta.url);
  writeFileSync(dir+'/registered-project.json',readFileSync(policy));
  const program=readFileSync(new URL('../src/nova-command.txt',import.meta.url),'utf8')
    .replace("const preparation=root+'.prepare';","const preparation=process.cwd();")
    .replace(/main\(\)\.catch[\s\S]*$/, 'resolveProject(process.cwd());');
  const revision='a'.repeat(40);
  const run=repo=>spawnSync(process.execPath,['--input-type=module','--eval',program,'--','prepare',request.run,repo,revision],
    {cwd:dir,env:{},encoding:'utf8'});
  assert.notEqual(run('example/Calendar_App').status,0);
  assert.equal(run('datrab/ops-diamond').status,0);
  assert.equal(JSON.parse(readFileSync(dir+'/source.json')).transport,'gh');
  rmSync(dir+'/source.json');
  writeFileSync(dir+'/registered-project.json',JSON.stringify({profile:'http-diamond-v1',transport:'github-app'}));
  for(const repo of ['datrab/kubeclaw','datrab/platform-infra','example/..','example/app.git'])
    assert.notEqual(run(repo).status,0);
  for(const repository of ['datrab/ops-diamond','example/Calendar_App']){
    const ok=run(repository);
    assert.equal(ok.status,0,ok.stderr);
    assert.deepEqual(JSON.parse(readFileSync(dir+'/source.json','utf8')),
      {repository,revision,profile:'http-diamond-v1'});
    rmSync(dir+'/source.json');
  }
});

test('preflight preserves actual command results and cannot run a supplied command',async()=>{
  const input={...request,action:'preflight'};
  const checks={gh:true,auth:true,https:true,providers:true,gatewayRoot:false};
  const probes=Object.fromEntries(['gh','auth','https'].map(key=>[key,{command:[key],exitCode:0,stdout:'  ok\n',stderr:'warning\n',signal:null,error:null}]));
  const invoke=value=>callNova(input,async()=>({items:[pod]}),async target=>{
    assert.deepEqual(target.command.slice(-3),['--','preflight',request.run]);
    return {exitCode:0,stdout:JSON.stringify(value)};
  });
  assert.deepEqual(await invoke({state:'blocked',checks:{...checks,extra:'private'},probes}),
    {run:request.run,state:'blocked',checks,probes,pod:pod.metadata.name});
  await assert.rejects(invoke({state:'ready',checks}),/UNKNOWN/);
  await assert.rejects(invoke({state:'blocked',checks:{...checks,auth:'false'}}),/UNKNOWN/);
  await assert.rejects(callNova({...input,repository:'example/repo'}),/ARGUMENT/);
  const program=readFileSync(new URL('../src/nova-command.txt',import.meta.url),'utf8');
  const r=spawnSync(process.execPath,['--input-type=module','--eval',program,'--','preflight',request.run],
    {env:{PATH:'/nonexistent',BUSTER_GATEWAY_REPOSITORY_ROOT:'/test'},encoding:'utf8'});
  const actual=JSON.parse(r.stdout);
  assert.deepEqual(actual.checks,{gh:false,auth:false,https:false,providers:false,gatewayRoot:true});
  assert.equal(actual.probes.auth.error,'ENOENT');
  assert.equal(actual.probes.auth.exitCode,null);
  assert.equal(actual.probes.https.error,'ENOENT');
});

test('bridge exec is restricted to regular agent containers in kubeclaw',async()=>{
  const {authorizeTool,authorizeExec}=await import('../src/access-policy.mjs');
  for(const role of ['nova','buster','prism']){
    const instance='agent-'+role;
    const labels={'app.kubernetes.io/name':'kubeclaw','app.kubernetes.io/instance':instance,'kubeclaw/role':role};
    const containers=role==='buster'?['kubeclaw','buster-v2-runtime']:['kubeclaw'];
    const grant={namespace:'kubeclaw',podLabels:labels,containers,timeoutSeconds:30,maxOutputBytes:65536};
    const principal={id:'bridge-nova',namespaces:['kubeclaw'],tools:['exec_pod','nova_control'],exec:[grant]};
    const target={metadata:{namespace:'kubeclaw',name:instance+'-abc-def',labels,ownerReferences:[{controller:true,kind:'ReplicaSet',name:instance+'-abc'}]},
      spec:{containers:[...containers,'worker-trust-proxy'].map(name=>({name}))}};
    const args={namespace:'kubeclaw',pod:target.metadata.name,container:'kubeclaw',command:['false'],timeoutSeconds:30,maxOutputBytes:65536};
    authorizeTool(principal,'nova_control',request);
    authorizeTool(principal,'exec_pod',args);
    for(const container of containers)assert.equal(authorizeExec(principal,{...args,container},target).container,container);
    assert.throws(()=>authorizeExec(principal,{...args,container:'worker-trust-proxy'},target),/FORBIDDEN/);
    assert.throws(()=>authorizeTool(principal,'exec_pod',{...args,namespace:'test-foo'}),/FORBIDDEN/);
    assert.throws(()=>authorizeExec(principal,args,{...target,metadata:{...target.metadata,ownerReferences:[]}}),/FORBIDDEN/);
    assert.throws(()=>authorizeTool({...principal,exec:[{...grant,allPods:true}]},'exec_pod',args),/FORBIDDEN/);
  }
});

test('Git HTTPS actually runs after auth failure and preserves both streams and status',t=>{
  const dir=mkdtempSync(tmpdir()+'/probe-');
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  writeFileSync(dir+'/gh','#!/bin/sh\n[ "$1" = "--version" ] && exit 0\nprintf " denied  \\n" >&2\nexit 4\n',{mode:0o700});
  writeFileSync(dir+'/git','#!/bin/sh\nprintf "a\\tHEAD\\n"\n',{mode:0o700});
  const program=readFileSync(new URL('../src/nova-command.txt',import.meta.url),'utf8');
  const r=spawnSync(process.execPath,['--input-type=module','--eval',program,'--','preflight',request.run],{encoding:'utf8',env:{PATH:dir}});
  const actual=JSON.parse(r.stdout);
  assert.equal(actual.checks.auth,false);
  assert.equal(actual.probes.auth.stderr,' denied  \n');
  assert.equal(actual.probes.auth.exitCode,4);
  assert.equal(actual.checks.https,true);
  assert.equal(actual.probes.https.stdout,'a\tHEAD\n');
});
