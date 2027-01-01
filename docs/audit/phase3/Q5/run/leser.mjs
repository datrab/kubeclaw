import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import assert from 'node:assert/strict'
import {FileJournal} from './skills/nova/core/state/journal.ts'
import {PipelineRunner} from './skills/nova/core/execution/runner.ts'
import {graphSnapshot,writeRunSnapshots,readRunSnapshot} from './skills/nova/core/execution/engine-snapshots.ts'
import {validateReferencedSchema} from '@kubeclaw/plugin-foundation/registry/schema'
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'q5-run-'))
const at=name=>path.join(dir,name)
const stage={id:'test',type:'q5.test',dependsOn:[],execution:{timeoutMs:5000,maxAttempts:2,maxRemediationCycles:0},config:{},input:{}}
const definition={id:'q5.example',maxConcurrency:1,stages:[stage]}
const passed={schemaVersion:'stage-result.v2',outcome:'passed',artifacts:[]}
try {
const {readRunEvidence}=await import('./skills/nova/core/state/read-run-evidence.ts')
const {runRoot}=await import('./skills/nova/core/execution/run-root.ts')
const schema=at('fixture.json')
fs.writeFileSync(schema,'{}')
const resultSchema=path.resolve('skills/nova/plugins/project-summary/schemas/result.schema.json')
const pkg={pluginId:'q5.demo',apiVersion:'pipeline-plugin-v2',packageVersion:'1.0.0',contentDigest:'sha256:'+'1'.repeat(64)}
const owner={package:{root:'/',manifest:{id:pkg.pluginId}},registration:{id:'test',configSchema:schema,inputSchema:schema,resultSchema},provenance:{package:{package:pkg}}}
const schemas=new Map([[schema,validateReferencedSchema('{}',schema)],[resultSchema,validateReferencedSchema(fs.readFileSync(resultSchema,'utf8'),resultSchema)]])
const registry={snapshot:{stages:new Map([[stage.type,owner]]),schemas},grants:new Map()}
for (const mode of ['control','lost','wrong']){
const root=runRoot(dir,mode)
fs.mkdirSync(root,{recursive:true})
writeRunSnapshots(root,graphSnapshot(definition),{effectAuditVersion:'coordinator-mode.v1'})
let injected=false
class LostAck extends FileJournal{
 appendSequenced(create){const rec=super.appendSequenced(create)
 if(mode==='lost'&&!injected&&rec.entry.type==='attempt.completed'){injected=true;throw new Error('ACK_LOST')}
 return rec}
}
const journal=new LostAck(path.join(root,'events.jsonl'))
const activated={stages:new Map([[stage.type,{execute:async(_,ctx)=>{
const producer={...ctx.contract.lease.attempt}
if(mode==='wrong')producer.attemptId='attempt:missing'
return {...passed,artifacts:[{artifactId:'q5:artifact',namespace:'q5.test',mediaType:'application/json',sizeBytes:2,digest:'sha256:'+'1'.repeat(64),producer}]}
}}]])}
const run=await new PipelineRunner({definition,registry,activated,adapters:{},journal,orchestratorIssuerId:'nova'}).run(mode)
assert.equal(run.status,'succeeded')
const selection={runId:mode,journalHead:journal.records().at(-1).hash,snapshotDigest:readRunSnapshot(root).digest}
const read=()=>readRunEvidence(selection,{storageRoot:dir,maximumBytes:1024*1024,orchestratorIssuerId:'nova'})
if(mode==='control')assert.equal(read().artifacts.length,1)
else assert.throws(read,mode==='lost'?/RUN_EVIDENCE_ATTEMPT_INVALID/:/RUN_EVIDENCE_ARTIFACT_OWNER_INVALID/)
console.log('readRunEvidence',mode,'runner',run.status,'expected projection check confirmed')
}
}finally{fs.rmSync(dir,{recursive:true,force:true})}
