// node controls.mjs <isolierte Kopie von D> nach boundaries.mjs in neuem Prozess
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const load=async(p,sha)=>{
 const f=resolve(process.argv[2],p),b=readFileSync(f)
 assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),sha)
 return import(pathToFileURL(f))
}
const {loadOpsMcpConfig:config}=await load('tools/ops-mcp/src/config.mjs','c3ae80a60df52feddc0e367dbc0c382ff6fa8f01')
assert.equal(config({}).port,8080)
assert.equal(config({}).host,'0.0.0.0')
assert.equal(config({PORT:'0',HOST:'127.0.0.1'}).port,0)
assert.equal(config({HOST:'127.0.0.1'}).host,'127.0.0.1')
assert.throws(()=>config({PORT:'65536'}),/listen port/)
console.log('A18-P015 K02 Default und lokale Überschreibung, Portgrenze')
const {toBusterPlan:plan}=await load('skills/prism/pipeline-adapter/index.ts','a508a2ee510649fc016808ef1bc6af15c9d09d77')
const input=(id,viewport='compact')=>({projectId:id,baselineDigest:'sha256:'+'b'.repeat(64),targets:[{id:'only',view:'a',state:'s',viewport,fidelity:'exact',path:'/'}]})
const result=(...args)=>plan(input(...args)).targets[0].viewport
const a=result('first')
assert.equal(a.width,390)
assert.equal(result('second').width,390)
const copy=structuredClone(a)
copy.width=17
assert.equal(result('third').width,390)
a.width=17
const b=result('fourth')
assert.equal(result('fifth','wide').width,1440)
console.log('A15-P013 unabhängige Eingaben, kompakt',b.width,'gemeinsame Referenz',a===b)
assert.equal(b.width,390,'compact muss bei einem neuen Aufruf weiterhin 390 breit sein')
