// In isolierter D-Kopie im Root nach sync-contract ausführen.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import assert from 'node:assert/strict';
import {ObserverRuntime} from './skills/nova/core/telemetry/observers.ts';
import {FileJournal} from './skills/nova/core/state/journal.ts';
import {validateReferencedSchema} from './skills/common/plugin-runtime/foundation/registry/schema.ts';
import {observe} from './skills/common/plugins/telemetry-observer/src/observer.ts';
import {activate} from './skills/common/plugins/telemetry-store/src/adapter.ts';
import {activate as operator} from './skills/common/plugins/operator-messaging/src/adapter.ts';
import {createOpenClawAgentObserver} from './skills/common/plugins/openclaw-agent-observer/src/index.ts';
import {activateWithSdk,normalizeAgentEvent} from './skills/common/plugins/openclaw-agent-events/src/adapter.ts';
import {buildClawDeckObservationView} from './skills/common/plugin-runtime/foundation/observability/clawdeck-view.ts';
import {discordReceipt,validateDiscordReceipt} from './skills/common/plugins/operator-messaging/src/discord-receipt.ts';
import {receiverReceipt} from './skills/common/plugins/operator-messaging/src/receiver.ts';
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'q5-events-'));
const signal=new AbortController().signal;
const fence={assertCurrent(){}};
try {
const root=path.resolve('skills/common/plugins/telemetry-observer');
const manifest=JSON.parse(fs.readFileSync(root+'/plugin.json'));
const registration=manifest.observers[0];
const id=manifest.id+':'+registration.id;
const provenance={registrationId:registration.id,package:{package:{pluginId:manifest.id,packageVersion:manifest.packageVersion,contentDigest:'q5-local'}}};
const schemas=new Map([registration.configSchema,registration.checkpointSchema].map(s=>{const p=path.join(root,s);return [p,validateReferencedSchema(fs.readFileSync(p,'utf8'),p)]}));
for(const mode of ['ok','empty','normal','denied','cut']){
 const dir=path.join(tmp,mode);fs.mkdirSync(dir);
 const journal=n=>new FileJournal(path.join(dir,n));
 const events=journal('events'),deliveries=journal('deliveries'),checkpoints=journal('checkpoints');
 const sink=activate({config:{root:path.join(dir,'sink')}});
 const policy={...registration.failurePolicy,...(mode==='empty'?{mode:'required'}:{})};
 const entry={provenance,package:{root},registration:{...registration,failurePolicy:policy}};
 const registry={snapshot:{observers:new Map([[id,entry]]),schemas},grants:new Map([[id,[{capability:'telemetry.emit',constraints:{allowedEventPrefixes:[mode==='denied'?'stage.':'run.']}}]]]),selectedProviders:new Map()};
 let sent=0;
 const options={registry,events,deliveries,checkpoints,configs:new Map(),wait:async()=>{},
  adapters:{invoke:async(capability,attempt,idempotencyKey,req)=>{sent++;return sink.invoke({request:{...req,capability,attempt,idempotencyKey},signal,fence})}},
  activated:{observers:new Map([[id,{execute:async(...a)=>{if(mode==='empty'||mode==='normal')throw Error(mode==='empty'?'':'synthetic');await observe(...a)}}]])}};
 for(const sequence of [1,2])events.append({schemaVersion:'lifecycle-event.v2',type:'run.started',eventId:'evt'+sequence,identity:{runId:'demo'},sequence,occurredAt:'2026-01-01T00:00:00Z',causationId:null,payload:{note:'ok'}});
 if(mode==='cut') {
   const transact=checkpoints.transact.bind(checkpoints);
   checkpoints.transact=()=>{throw Error('cut')};
   await assert.rejects(new ObserverRuntime(options).drain(),/cut/);
   checkpoints.transact=transact;
 }
 const drain=()=>new ObserverRuntime({...options,deliveries:journal('deliveries'),checkpoints:journal('checkpoints'),events:journal('events')}).drain();
 const first=await drain(), next=await drain();
 const stored=fs.existsSync(path.join(dir,'sink/records/store.json'))?JSON.parse(fs.readFileSync(path.join(dir,'sink/records/store.json'))).records.length:0;
 const states=journal('deliveries').records().map(r=>r.entry.status);
 console.log(mode,JSON.stringify({first,next,states,sent,stored,cursor:journal('checkpoints').records().at(-1)?.entry.sequence??0}));
}
let on;
const ingress=activateWithSdk({config:{hooks:['agent_end']},emit:async()=>{throw Error('offline')}},{on(k,cb){on=cb;return ()=>{}}});
await ingress.ready();on({count:1});on({runId:'r',inputTokens:9,count:3});
console.log('ingress',normalizeAgentEvent({runId:'r',inputTokens:9,count:3}),await ingress.invoke({request:{capability:'agent.events.subscribe',operation:'status'},signal,fence}));await ingress.shutdown(signal);
const writes=[];
const host=createOpenClawAgentObserver({env:{},initialConfig:{enabled:true,redisHost:'127.0.0.1',redisPort:6379,redisTls:false,redisNetworkIsolation:'strict',maxEventBytes:65536,maxQueuePerStream:32,redisCommandTimeoutMs:100,streamMaxLen:5000,deadLetterMaxLen:500,controlWriteMaxAttempts:2,controlWriteRetryBaseMs:1,controlWriteRetryMaxMs:1,hookPriority:0,hookTimeoutMs:1000},logger:{info(){},debug(){},warn(){}},diagnosticSubscriberFactory:()=>()=>{},redisClientFactory:()=>({async xadd(...a){writes.push(a);if(writes.length===1)throw Error('ack lost');return '2-0'},async quit(){}})});
host.start();host.handleAgentEvent({stream:'lifecycle',runId:'run:probe',sessionKey:'session:probe',data:{phase:'start'}});await host.flush();console.log('redis',writes.length,writes[0]?.[4],writes[0]?.at(-1)===writes[1]?.at(-1),host.getStats().written);await host.stop();
let posts=0;
const op=operator({config:{deliveryRoot:path.join(tmp,'ops'),targets:{demo:{endpoint:'https://example.invalid/send',tokenSecret:'test'}}},invoke:async cap=>{if(cap==='secrets.read')return {value:'fixture'};posts++;return {status:202,body:{}}}});
const invoke=()=>op.invoke({request:{capability:'operator.request',operation:'publish',resource:{type:'operator.target',canonicalId:'demo'},attempt:{runId:'r',attemptId:'a',stageId:'s',attemptNumber:1},payload:{type:'run.failed'},idempotencyKey:'once'},fence,signal});
console.log('json',await invoke(),await invoke(),posts);
const req={idempotencyKey:'d',resource:{canonicalId:'demo'}};
const receipt=discordReceipt(req,{x:1},{status:200,body:{id:'42'}});
assert.equal(validateDiscordReceipt(receipt,req,{x:1}).messageId,'42');
assert.throws(()=>validateDiscordReceipt(receipt,req,{x:2}),/UNBOUND/);
assert.throws(()=>discordReceipt(req,{x:1},{status:200,body:{}}),/INVALID/);
const lookup=status=>receiverReceipt({invokeConfidential:async(_,q)=>({status:200,body:{protocol:'kubeclaw.operator-delivery.v1',deliveryId:'d',payloadDigest:new URL(q.resource.canonicalId).searchParams.get('payloadDigest'),status,messageId:'42'}})},'https://example.invalid/receipt','d','{}','fixture');
assert.equal((await lookup('accepted')).messageId,'42');assert.equal(await lookup('absent'),undefined);await assert.rejects(lookup('pending'),/INVALID/);
const source=fs.readFileSync('tests/verification/contracts/check-pipeline-observability-nova-reconciliation.mts','utf8').split('\n');
const fixture=source.slice(0,138).join('\n').replaceAll('../../../','./');
const extra=`
const view=async req=>buildClawDeckObservationView({pipelineRunId:'run:scale',requiredClosures:req,admissionStore:admission,attemptStore:store});
for(const req of [[],closures]){
const v=await view(req); console.log('before',req.length,v.attempts.length,v.rawRecords.length,v.completeness.state);
}
for (const n of order) await store.resumeCompletion('run:scale','attempt:'+n,1,admission);
const v=await view(closures);
for(const a of v.attempts)assert.equal(v.rawRecords.filter(r=>r.record.correlation.attemptId===a.attemptId&&r.record.correlation.claimGeneration===a.claimGeneration&&r.record.payload.resultDigest===a.result.resultDigest).length,1);
console.log('after',v.attempts.length,v.rawRecords.length,v.completeness.state);
} finally {fs.rmSync(root,{recursive:true,force:true})}
`;
const file=path.resolve('q5-derived-'+path.basename(tmp)+'.mts');
fs.writeFileSync(file,"import {buildClawDeckObservationView} from './skills/common/plugin-runtime/foundation/observability/clawdeck-view.ts';\n"+fixture+'\n'+extra,{flag:'wx'});
try {await import(file)} finally {fs.unlinkSync(file)}
} finally {fs.rmSync(tmp,{force:true,recursive:true})}
