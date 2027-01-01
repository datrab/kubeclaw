import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {FileJournal} from './skills/nova/core/state/journal.ts'
import {PipelineRunner} from './skills/nova/core/execution/runner.ts'
import {recoverStageStates} from './skills/nova/core/lifecycle/recovery.ts'
import {graphSnapshot,writeRunSnapshots,verifyPinnedGraph,readRunSnapshot} from './skills/nova/core/execution/engine-snapshots.ts'
import {validateReferencedSchema} from '@kubeclaw/plugin-foundation/registry/schema'
import {FileResourceLockManager} from './skills/nova/core/effects/locks.ts'
import {FileEffectJournal} from './skills/nova/core/effects/journal.ts'
import {EffectCoordinator} from './skills/nova/core/effects/coordinator.ts'
import {assertEffectRecoverySafe} from './skills/nova/core/execution/effect-recovery.ts'
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'q5-run-'))
const at=name=>path.join(dir,name)
const stage={id:'test',type:'q5.test',dependsOn:[],execution:{timeoutMs:5000,maxAttempts:2,maxRemediationCycles:0},config:{},input:{}}
const definition={id:'q5.example',maxConcurrency:1,stages:[stage]}
const passed={schemaVersion:'stage-result.v2',outcome:'passed',artifacts:[]}
try {
const graph=graphSnapshot(definition)
writeRunSnapshots(dir,graph,{})
assert.equal(verifyPinnedGraph(dir,definition).digest,graph.digest)
assert.throws(()=>writeRunSnapshots(dir,graph,{}),/RUN_ALREADY_EXISTS/)
assert.throws(()=>verifyPinnedGraph(dir,{...definition,maxConcurrency:2}),/RECOVERY_GRAPH_DIGEST_MISMATCH/)
console.log('R01',readRunSnapshot(dir).schemaVersion,graph.schemaVersion)
await Promise.all([0,1].map(async id=>{
const child=spawn(process.execPath,['--input-type=module','-e',`import {FileJournal} from './skills/nova/core/state/journal.ts'
const j=new FileJournal(process.argv[1]);for(let i=0;i<12;i++)j.append({i,id:${id}})`,at('append')],{stdio:'inherit'})
assert.equal((await once(child,'exit'))[0],0)
}))
const live=new FileJournal(at('append'))
assert.equal(live.records().length,24)
const prefix=fs.readFileSync(at('append'))
fs.appendFileSync(at('append'),'{"partial":')
assert.equal(new FileJournal(at('append')).records().length,24)
fs.writeFileSync(at('append'),prefix.subarray(0,prefix.length-1))
assert.throws(()=>live.refresh(),/JOURNAL_REWIND_OR_DIVERGENCE/)
assert.equal(new FileJournal(at('append')).records().length,23)
console.log('R02 parallel 24, tail 24, lost LF hot rejects / cold 23')
const resource={type:'q5.item',canonicalId:'q5'}
let clock=0
const lock=new FileResourceLockManager(at('lock'),()=>new Date(clock))
const one=lock.acquire(resource,'one',5); clock=7
assert.throws(()=>lock.assertCurrent(one.lockId,'one'),/RESOURCE_LOCK/)
assert.throws(()=>lock.acquire(resource,'two',5),/RESOURCE_LOCKED/)
lock.release(one.lockId,'one')
const two=lock.acquire(resource,'two',5)
assert.equal(two.fencingToken,one.fencingToken+1)
lock.release(one.lockId,'one')
lock.assertCurrent(two.lockId,'two')
console.log('R03 expired owner denied, PID held, fence',one.fencingToken,two.fencingToken)
const schema=at('fixture.json')
fs.writeFileSync(schema,'{}')
const owner={package:{root:dir,manifest:{id:'q5.example'}},registration:{id:'test',configSchema:'fixture.json',inputSchema:'fixture.json',resultSchema:'fixture.json'},provenance:{package:{package:{pluginId:'q5.example'}}}}
const registry={snapshot:{stages:new Map([[stage.type,owner]]),schemas:new Map([[schema,validateReferencedSchema('{}',schema)]])},grants:new Map()}
for (const injected of [false,true]) {
const file=at('events'+injected)
let calls=0,fail=injected
class LostAck extends FileJournal {
 appendSequenced(create){const rec=super.appendSequenced(create)
 if (fail && rec.entry.type==='attempt.completed'){fail=false;throw new Error('ACK_LOST')}
 return rec}
}
const activated={stages:new Map([[stage.type,{execute:async()=>{calls++;return passed}}]])}
const run=await new PipelineRunner({definition,registry,activated,adapters:{},journal:new LostAck(file),orchestratorIssuerId:'nova'}).run('q5')
const rows=new FileJournal(file).records()
const endings=rows.map(({entry})=>entry).filter(e=>e.type==='attempt.completed')
assert.equal(run.status,'succeeded')
assert.equal(calls,injected?2:1)
if(injected){
 assert.equal(endings[0].identity.attemptId,endings[1].identity.attemptId)
 const cut=rows.slice(0,rows.findIndex(r=>r.entry===endings[1])+1)
 const replay=recoverStageStates(definition,cut,'q5','nova').get('test')
 console.log('R04',run.status,calls,endings.map(e=>e.payload.outcome),endings[1].payload.reason.code,'prefix',replay.status)
 assert.equal(replay.status,'succeeded')
}
}
const {activate}=await import('./skills/common/plugins/state-store/src/adapter.ts')
const state=activate({config:{root:at('state')}})
const signal=new AbortController().signal
const locks=new FileResourceLockManager(at('data-locks'))
const ej=new FileEffectJournal(at('effects.jsonl'))
const coordinator=new EffectCoordinator(ej,()=>new Date(),undefined,locks)
const attempt={runId:'q5',stageId:'test',attemptId:'a1',attemptNumber:1}
const invocation={idempotencyKey:'q5:test:1:1',attempt,capability:'state.append',operation:'append',resource,payload:{action:'one'}}
const adapter={invoke:async input=>{await state.invoke(input);throw Error('ACK_LOST')}}
const provider={pluginId:'q5.demo',packageVersion:'1.0.0',contentDigest:'sha256:'+'1'.repeat(64),apiVersion:'pipeline-plugin-v2',registrationId:'test'}
const receipt=await coordinator.invoke(adapter,provider,invocation,signal)
const count=async()=> (await state.invoke({signal,request:{operation:'read',capability:'state.read',resource},fence:{assertCurrent(){}}})).entries.length
assert.equal(receipt.status,'failed')
assert.equal(await count(),1)
assert.deepEqual(await coordinator.invoke(state,provider,invocation,signal),receipt)
assert.equal(await count(),1)
await assert.rejects(coordinator.invoke(state,provider,{...invocation,payload:{action:'two'}},signal),/EFFECT_IDEMPOTENCY_CONFLICT/)
const events=new FileJournal(at('effects-test-events'))
await assert.rejects(assertEffectRecoverySafe(dir,'q5',definition,events),/EXTERNAL_CONTINUATION_REQUIRED/)
events.append({schemaVersion:'lifecycle-event.v2',type:'attempt.completed',identity:attempt})
await assertEffectRecoverySafe(dir,'q5',definition,events)
const next={...invocation,idempotencyKey:'q5:test:2:1',attempt:{...attempt,attemptId:'a2',attemptNumber:2}}
const repeated=await coordinator.invoke(state,provider,next,signal)
assert.equal(repeated.status,'completed')
assert.equal(await count(),2)
console.log('R05,R06 first failed+1, same key 1, new attempt',await count())
const {activate:artifacts}=await import('./skills/common/plugins/artifact-store/src/adapter.ts')
const {artifactFromWrite,ArtifactCheckpointRecorder}=await import('./skills/nova/core/execution/artifact-checkpoints.ts')
const art=artifacts({config:{artifactRoot:at('art')}})
const put={...invocation,capability:'artifacts.write',operation:'put_json',payload:{checkpoint:true,mediaType:'application/json',namespace:'q5.test',value:{ok:true}}}
const response=await coordinator.invoke(art,provider,{...put,idempotencyKey:'q5:test:1:2'},signal)
assert.equal(response.status,'completed')
const ref=artifactFromWrite(attempt,put,response.result)
assert.throws(()=>artifactFromWrite(next.attempt,put,response.result),/CHECKPOINT_PRODUCER_INVALID/)
const read=await art.invoke({request:{...put,capability:'artifacts.read',operation:'get_json',payload:{digest:ref.digest,namespace:ref.namespace}},signal,fence:{assertCurrent(){}}})
assert.equal(read.value.ok,true)
const emitted=[]
const recorder=new ArtifactCheckpointRecorder(new FileJournal(at('art-check')), (...args)=>emitted.push(args))
recorder.checkpoint(ref);recorder.checkpoint(ref)
assert.equal(emitted.length,1)
assert.throws(()=>recorder.checkpoint({...ref,sizeBytes:999}),/CHECKPOINT_CONFLICT/)
console.log('R07 checkpoint and read',read.value,'one event')
const wrong={...ref,producer:next.attempt}
const activated={stages:new Map([[stage.type,{execute:async()=>({...passed,artifacts:[wrong]})}]])}
const journal=new FileJournal(at('wrong-producer'))
const result=await new PipelineRunner({definition,registry,activated,adapters:{},journal,orchestratorIssuerId:'nova'}).run('q5')
assert.equal(result.status,'succeeded')
const created=journal.records().find(r=>r.entry.type==='artifact.created').entry
assert.equal(created.causationId,'a2')
assert.ok(!journal.records().some(r=>r.entry.type==='attempt.created'&&r.entry.identity.attemptId==='a2'))
console.log('R08',result.status,'causation',created.causationId,'without matching attempt')
const big={...repeated,effectId:'effect:big',idempotencyKey:'large',result:{data:'a'.repeat(70000)}}
const largeFile=at('large.jsonl')
await new FileEffectJournal(largeFile).completed(big)
assert.deepEqual(await new FileEffectJournal(largeFile).receipt('large'),big)
const shard=at('effect-results/sha256')
const leaf=fs.readdirSync(shard,{recursive:true}).find(x=>x.endsWith('.json'))
fs.renameSync(path.join(shard,leaf),at('saved-blob'))
assert.throws(()=>new FileEffectJournal(largeFile),/ENOENT/)
console.log('R09 sidecar intact, absent rejects')
}finally{fs.rmSync(dir,{recursive:true,force:true})}
