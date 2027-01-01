import {approvedSource} from './skills/common/plugin-runtime/sdk/src/index.ts';
import {activatePublisher} from './skills/common/plugins/redis-transport/src/adapter.ts';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
const ctx={contract:{artifacts:[],lease:{attempt:{runId:'demo'}}}};
for(const binding of [undefined,{stageId:'pre',inputDigest:'sha256:'+'1'.repeat(64)}]){
 try{console.log('approval',await approvedSource(ctx,binding))}catch(e){console.log(e.message)}
}
for(const p of ['./scripts/yaml-field-path.mjs','./scripts/lib/docs-retained-yaml-field-path.mjs']){
 const m=await import(p);
 for(const key of ['x.y','x]y'])try{console.log(p,m.yamlFieldPathTokens(m.yamlFieldPath([key])))}catch(e){console.log(e.message)}
}
for(const [port,dedupTtlMs] of [[6379,1000],[6379,1],[70000,1000]]){
 try{let a=activatePublisher({config:{url:'redis://demo:'+port,passwordSecret:'demo',streamPrefix:'demo',maxLen:10,timeoutMs:100,dedupTtlMs}});await a.ready();console.log(port,dedupTtlMs,'ready')}catch(e){console.log(port,dedupTtlMs,e.code)}
}
const original=JSON.parse(fs.readFileSync('skills/nova/plugins/project-summary/plugin.json'));
const extra={...original,id:'kubeclaw.q3-summary',stages:[{...original.stages[0],type:'kubeclaw.report.q3-summary'}]};
const dir=fs.mkdtempSync('q3tmp-');
try{
 fs.writeFileSync(dir+'/plugin.json',JSON.stringify(extra));
 for(const args of [[],['--additional-plugin','nova='+dir+'/plugin.json'],['--additional-plugin','nova='+dir+'/plugin.json','--role-addition','nova='+extra.id]]){
 try{console.log(execFileSync(process.execPath,['scripts/check-runtime-role-manifests.mjs',...args],{stdio:'pipe'}).toString())}catch(e){console.log(e.stderr.toString().split('\n').filter(l=>l.includes('AssertionError')))}
 }
}finally{fs.rmSync(dir,{recursive:true})}

const {withRuntimeDispatchProfile:bind,CURRENT_RUNTIME_DISPATCH_PROFILE:profile}=await import('@kubeclaw/plugin-sdk');
const request={operation:'dispatch',resource:{type:'runtime.agent',canonicalId:'demo'},payload:{}};
console.log(bind(request)===request,bind(request,profile).runtimeDispatchProfile);
try{bind(bind(request,profile),profile)}catch(e){console.log(e.message)}
