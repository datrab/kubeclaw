// node recovery.mjs <isolierte Kopie von D>
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {registerHooks} from 'node:module'
import {createHash} from 'node:crypto'
const p=resolve(process.argv[2],'skills/worker/core/worker/native-attempt-recovery.ts')
const b=readFileSync(p)
assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),'f0b303a8f3c85d8ae9f9fc28b9551e3cce829ef4')
const deps=new Map([
 ['@kubeclaw/pipeline-worker-core-contract','export const canonicalJson=JSON.stringify'],
 ['./native-journal-state.ts','export const journalIdentity=x=>x.id'],
 ['./native-result.ts','export const interruptedNativeWorkerResult=()=>({cleanup:{state:"ok"}}),finalizeNativeWorkerResult=()=>{throw Error("unexpected")}']
])
registerHooks({resolve(s,c,next){return deps.has(s)?{url:'data:text/javascript,'+encodeURIComponent(deps.get(s)),shortCircuit:true}:next(s,c)}})
const {recoverNativeWorkerAttempts:recover}=await import(pathToFileURL(p))
for(const mode of ['empty','cached','failed','open','interrupted','io']){
 let events=[],cached=['cached','failed'].includes(mode)?{cleanup:{state:mode}}:null
 const journal={
  acceptedEnvelopes:()=>mode==='empty'?[]:[{id:1}],
  withAttempt:async(e,f)=>{events.push('lock');try{return await f({acceptedAt:1})}finally{events.push('unlock')}},
  readResult:()=>{events.push('read');if(mode==='io')throw Error('read-failed');return cached},
  readProcess:()=>null,seal:(e,v)=>{events.push('seal');return cached=v}
 }
 const owner={record:()=>mode==='open'?{phase:'running'}:null,fenceAdmission:()=>events.push('fence')}
 if(['open','io'].includes(mode))await assert.rejects(recover(journal,owner),mode==='open'?/WORKER_NATIVE_RECOVERY_NOT_QUIESCENT/:/read-failed/)
 else await recover(journal,owner)
 if(mode==='interrupted')await recover(journal,owner)
 const expected={empty:'',cached:'lock read unlock',failed:'lock read unlock fence',open:'lock read unlock fence',io:'lock read unlock fence',interrupted:'lock read seal unlock lock read unlock'}
 assert.equal(events.join(' '),expected[mode])
 console.log(mode,events.join(' '))
}
