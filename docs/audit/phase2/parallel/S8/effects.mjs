// node effects.mjs <isolierte Kopie von D> nach probes.mjs
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {spawnSync} from 'node:child_process'
import {registerHooks} from 'node:module'
import {createHash} from 'node:crypto'
const root=process.argv[2]
const url=p=>pathToFileURL(resolve(root,p)).href
const sdk=url('skills/common/plugin-runtime/sdk/src/values.ts')
const b=readFileSync(new URL(sdk))
assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),'8c929f75a7eb22830fffc39347f541ffc8d89eb6')
registerHooks({resolve(s,ctx,next){return s==='@kubeclaw/plugin-sdk'?{shortCircuit:true,url:sdk}:next(s,ctx)}})
const {verifiedArchitectureValue:verify}=await import(url('skills/nova/plugins/prism-design/src/architecture.ts'))
const value={name:'ä'}, bytes=JSON.stringify(value)
const ref={encoding:'kubeclaw-json.utf16.v1',digest:'sha256:'+createHash('sha256').update(bytes).digest('hex'),sizeBytes:Buffer.byteLength(bytes)}
const response={artifact:ref,digest:ref.digest,sizeBytes:ref.sizeBytes,value}
assert.equal(verify(response,ref),value)
for(const x of [{value:{}},{sizeBytes:bytes.length},{digest:''},{}]){
 const r={...response,...x}
 if(!Object.keys(x).length)delete r.value
 assert.throws(()=>verify(r,ref),/PROOF_INVALID/)
}
console.log('A15-P001 K03 verifiedArchitectureValue',ref.sizeBytes,'Bytes, vier Ablehnungen')
const o=await import(url('skills/common/plugins/agent-observability/src/observers.ts'))
const d={deliveryId:'d',event:{type:'t',eventId:'abc',payload:{n:1,token:'example'}}}
for(const [fn,cap,op] of [[o.ingest,'telemetry.emit','append'],[o.recordEvidence,'artifacts.write','put_json']]){
 let calls=[]
 await fn(d,{invoke:async(...args)=>calls.push(args)})
 assert.equal(calls.length,1)
 const [[name,{payload,operation}]]=calls
 assert.equal(name,cap);assert.equal(operation,op)
 assert.deepEqual((payload.value??payload).payload,{n:1,token:'[redacted]'})
 await assert.rejects(fn(d,{invoke:async()=>{throw Error('DENY')}}),/DENY/)
 console.log('A17-P005 K01',cap,op,'Ablehnung propagiert')
}
const entry=resolve(root,'skills/nova/pipeline.ts')
for(const mode of ['import','direct','missing']){
 const hook=`import {registerHooks} from 'node:module'
 registerHooks({resolve(s,c,n){
 if(s==='./core/src/index.ts')return {shortCircuit:true,url:'data:text/javascript,export const marker=42'}
 if(s==='./project/cli.ts')return {shortCircuit:true,url:${mode==='missing'?"'data:text/javascript,throw Error(%22CLI_MISSING%22)'":"'data:text/javascript,console.log(process.argv.slice(2).join(%22%20%22))%3Bprocess.exitCode=7'"}}
 return n(s,c)}})`
 const args=mode==='import'?['--input-type=module','-e','console.log((await import('+JSON.stringify(pathToFileURL(entry).href)+')).marker)']:[entry,'--project','x']
 const out=spawnSync(process.execPath,['--import','data:text/javascript,'+encodeURIComponent(hook),...args],{encoding:'utf8',timeout:5000})
 assert.equal(out.status,({direct:7,import:0,missing:1})[mode],out.stderr)
 if(mode==='missing')assert.match(out.stderr,/Error: CLI_MISSING/)
 assert.equal(out.stdout.trim(),({direct:'--project x',import:'42',missing:''})[mode])
 console.log('A06-P001 K02',mode,out.status,out.stdout.trim())
}
