import fs from 'node:fs'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const require=createRequire(process.cwd()+'/package.json')
const Ajv=require('ajv/dist/2020.js'),formats=require('ajv-formats')
const {renderEventReference}=await import(pathToFileURL('scripts/lib/docs-event-reference.mjs'))
const {resolveSchema}=await import(pathToFileURL('scripts/lib/telemetry-type-generation.mjs'))
const adapter={pluginId:'sample',registration:{id:'a',export:'x'},deliveredRoles:['nova'],path:'plugin.json',modulePath:'x.ts'}
for (const observers of [[],[{...adapter,pluginId:'observer'}]]){
 const report=renderEventReference({schemaVersion:'event-contract-reference.v1',families:[],activation:{meaning:'sample input',observers,adapters:[adapter]}})
 console.log('observers',observers.length,'adapter',report.includes('sample/a'))
 assert.equal(report.includes('sample/a'),observers.length===1)
}
const dir='contracts/telemetry/v1/',read=p=>JSON.parse(fs.readFileSync(dir+p))
const sources=Object.fromEntries(['correlation_identity.schema.json','envelope.schema.json'].map(n=>[n,read(n)]))
for (const alias of [false,true]){
 const ajv=new Ajv({strict:false,allErrors:true})
 formats(ajv)
 for(const [name,s] of Object.entries(sources)){ajv.addSchema(s,name);if(alias)ajv.addSchema(s,'../'+name)}
 for(const d of ['payloads','events','bundle']){
  let errors=0,ok=0,resolved=0
  for(const name of fs.readdirSync(dir+d).filter(n=>n.endsWith('.schema.json'))){
   const schema=read(d+'/'+name)
   try{ajv.compile(schema);ok++}catch(e){if(!e.missingRef)throw e;errors++}
   if(resolveSchema(schema,sources))resolved++
  }
  console.log({alias,d,ok,errors,resolved})
 }
}
const {renderCliDocumentationFacts:render}=await import(pathToFileURL('scripts/lib/cli/cli-semantic-composition.mjs'))
for(const launchesScript of [true,false]){
 const row={path:'x.mjs',ownership:{kind:'supported',boundary:'fixture'},sourceBindings:[]}
 const doc=render({schemaVersion:'cli-documentation-facts.v1',sourceRevision:'ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9',sources:[row],manifestInterfaces:[{kind:'npm-script-declaration',manifest:'package.json',name:'lint'}],launchGraph:{targets:[{targetPath:row.path,launchesScript,targetRole:launchesScript?'script':'syntax-only-source-reference',virtualSource:{manifest:'package.json',jsonPointer:'/scripts/lint'}}]}})
 console.log(launchesScript,doc.includes('declaration /scripts/lint'))
}
