import fs from 'node:fs/promises'
import path from 'node:path'
import os from 'node:os'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const D=path.resolve(process.argv[2]),tmp=await fs.mkdtemp(path.join(os.tmpdir(),'q5-'))
const url=n=>pathToFileURL(path.join(D,n)).href
const part=async(n,a,b)=>(await fs.readFile(path.join(D,n),'utf8')).split('\n').slice(a-1,b).join('\n')
try{
const {ContentAddressedArtifactStore}=await import(url('skills/prism/storage/artifacts.ts'))
const cas=new ContentAddressedArtifactStore(tmp+'/objects'), bytes=Buffer.from('abc')
const puts=Array.from({length:8},()=>cas.put(bytes))
bytes.fill(0)
const saved=await Promise.all(puts),{artifactId,digest}=saved[0]
assert.equal(new Set(saved.map(s=>s.artifactId)).size,1)
assert.equal(String(await cas.get(artifactId)),'abc')
const key=digest.slice(7),file=tmp+'/objects/'+key.slice(0,2)+'/'+key
await fs.writeFile(file,'bad')
await assert.rejects(cas.get(artifactId),/CORRUPT/)
await assert.rejects(cas.put(Buffer.from('abc')),/CORRUPT/)
await fs.unlink(file)
await assert.rejects(cas.get(artifactId),/ENOENT/)
console.log('P01 eight puts, same ID, copied input, corrupt read/write rejected, ENOENT')
const {callNova}=await import(url('tools/ops-mcp/src/nova.mjs'))
const list=async()=>({items:[{metadata:{name:'agent-nova-a-b',namespace:'kubeclaw',labels:{'app.kubernetes.io/instance':'agent-nova','app.kubernetes.io/name':'kubeclaw'},ownerReferences:[{controller:true,kind:'ReplicaSet',name:'agent-nova-a'}]},status:{conditions:[{type:'Ready',status:'True'}]}}]})
const read=evidence=>callNova({action:'evidence',run:'ops-test-q5'},list,async()=>({exitCode:0,stdout:JSON.stringify({state:'succeeded',evidence})}))
const good={source:1,observed:1,missing:0,unexpected:0,duplicates:0,changed:0}
assert.deepEqual((await read(good)).evidence,good)
await assert.rejects(read({}),/EVIDENCE_INVALID/)
assert.deepEqual(await read(undefined),{run:'ops-test-q5',state:'succeeded'})
console.log('O01 missing',await read(undefined))
const {logObservation}=await import(url('tools/ops-mcp/src/diagnostics.mjs'))
const log=logObservation('a'.repeat(65535)+'ä\nend',{tailLines:2})
assert.equal(log.text.length,65535)
assert.equal(log.byteLimited,true)
assert.equal(log.historicalCompleteness,'unknown')
console.log('O02 truncated, valid UTF8, coverage unknown')
const gate='skills/buster/engine/test-gates/'
const moduleFile=tmp+'/case.mts'
await fs.writeFile(moduleFile,[
"import fs from 'node:fs/promises';import path from 'node:path';import {constants} from 'node:fs';import crypto,{randomUUID,createHash} from 'node:crypto';",
await part('contracts/pipeline-observability/v1/src/canonical-json.ts',1,2),
await part('skills/common/plugin-runtime/foundation/observability/durable-delivery.ts',125,184),
await part(gate+'run-records.ts',17,23),await part(gate+'run-retention.ts',6),
await part('skills/worker/core/worker/native-output-spool.ts',7)
].join('\n'))
const {BusterRunRetention,runDirectory,NativeWorkerOutputSpool}=await import(pathToFileURL(moduleFile))
const spool=await NativeWorkerOutputSpool.create(tmp+'/out',2)
await spool.append('stdout',Buffer.from('ab'))
await assert.rejects(spool.append('stderr',Buffer.from('x')),/SPOOL_LIMIT/)
await spool.flush()
await spool.close()
assert.equal(await fs.readFile(tmp+'/out/stdout','utf8'),'ab')
console.log('W02 combined limit 2, third byte rejected')
const jobId='job:'+'1'.repeat(64), requestDigest='sha256:'+'2'.repeat(64),resultDigest='sha256:'+'3'.repeat(64)
const day=d=>new Date(Date.UTC(2026,0,1+d)).toISOString()
const header={jobId,requestDigest,quiescent:true,committedAt:day(0),status:{jobId,requestDigest,state:'completed',updatedAt:day(0),result:{resultDigest},error:null}}
for(const mode of ['ack','short','default']){
 const root=tmp+'/'+mode,rt=root+'/runtime',policy=mode==='short'?{mode:'retain_days',days:2}:undefined
 const store=()=>new BusterRunRetention(root,policy)
 for(const dir of [rt,root+'/jobs']) await fs.mkdir(runDirectory(dir,jobId),{recursive:true})
 const sweep=(d,h=header,held=false)=>store().sweep([h],day(d),rt,new Set(held?[jobId]:[]))
 if(mode==='ack'){
  await assert.rejects(store().confirm(header,{requestDigest,resultDigest:null},day(0)),/CONFLICT/)
  const ack=await store().confirm(header,{requestDigest,resultDigest},day(0))
  assert.deepEqual(await store().confirm(header,{requestDigest,resultDigest},day(1)),ack)
 }
 const due=mode==='short'?2:mode==='ack'?1:14
 if(mode!=='ack')assert.equal((await sweep(due-1)).deleted.length,0)
 assert.equal((await sweep(due,header,true)).deleted.length,0)
 assert.deepEqual((await sweep(due,{...header,quiescent:false})).held,[jobId])
 assert.deepEqual((await sweep(due)).deleted,[jobId])
 await assert.rejects(fs.stat(runDirectory(rt,jobId)),/ENOENT/)
 const receipt=await store().receipt(jobId)
 assert.equal(receipt.deletedAt,day(due))
 assert.equal(receipt.deliveredAt,mode==='ack'?day(0):null)
 console.log('B02',mode,receipt.deliveredAt,receipt.deletedAt)
}
} finally {await fs.rm(tmp,{recursive:true,force:true})}
