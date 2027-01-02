import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os';
import {discoverPackages,buildRegistry,resolveCapabilityGrants,activateRegistry} from './skills/nova/core/src/index.ts'
const index=roots=>buildRegistry(discoverPackages({installationRoots:roots,trustPolicy:{trustedBuiltinRoots:roots,allowedSourceDigests:new Map(),verifiedAttestations:new Map(),verifierId:'test:t09'}}))
const roots=['common','nova','buster'].map(r=>path.resolve('skills',r,'plugins')), snap=index(roots)
const id='kubeclaw.project-summary:summary', prov='kubeclaw.artifact-store:artifact-store', r='artifacts.read',w='artifacts.write';
for(let mode of ['full','noGrant','noProvider','full']){
const grants=new Map([[r,{allowedNamespaces:['kubeclaw.lint']}],[w,{allowedNamespaces:['kubeclaw.project-summary']}]])
const providers=new Map([[r,prov],[w,prov]])
if(mode==='noGrant')grants.delete(w)
if(mode==='noProvider')providers.delete(w)
try{const g=resolveCapabilityGrants(snap,{enabledRegistrations:new Set([id]),providers,grants:new Map([[id,grants]])}); console.log(mode,g.grants.get(id).length)}catch(e){console.log(mode,e.code,e.message)}
}
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'t09-grant-'));
try{
for(let mode of ['absent','full','noExport','full']){
const dir=path.join(temp,mode+Math.random()), plugin=path.join(dir,'greeting')
fs.mkdirSync(dir)
if(mode!=='absent')fs.cpSync('docs/extend/examples/minimal-stage',plugin,{recursive:true})
if(mode==='noExport')fs.writeFileSync(path.join(plugin,'src/stage.js'),'export {};')
const s=index([dir]);console.log(mode,'indexed',s.stages.size)
try{const a=await activateRegistry(s,new Set(['example.greeting:say'])); console.log('active',a.stages.size);if(a.stages.size)console.log(await a.stages.get('example.greeting.say').execute({name:'T09'},{contract:{config:{prefix:'Hallo'}}}))}catch(e){console.log(e.code,e.message)}
}
}finally{fs.rmSync(temp,{recursive:true,force:true})}
