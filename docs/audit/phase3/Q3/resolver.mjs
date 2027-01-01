import fs from 'node:fs'
import {tmpdir} from 'node:os'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const {runRoot}=await import(pathToFileURL('skills/nova/core/execution/run-root.ts'))
const {repositoryReviewRunRoot:script}=await import(pathToFileURL('scripts/lib/repository-review-run-root.mjs'))
const root=fs.mkdtempSync(tmpdir()+'/q3-')
const dir=root+'/runs/r_x',file=dir+'/events.jsonl'
fs.mkdirSync(dir,{recursive:true})
const row=JSON.stringify({identity:{runId:'r:x'}})
function check(id,expected){
  const got=[runRoot,script,(r,i)=>runRoot(r,i,{maximumLegacyBytes:16})].map(f=>{
    try{return f(root,id)===dir?'legacy':'v2'}catch(e){return e.message.split(':')[0]}
  })
  console.log(id,got)
  assert.deepEqual(got,expected.split(' '))
}
try {
  const err='PIPELINE_RUN_ID_LEGACY_UNVERIFIED'
  check('r:x',[err,err,err].join(' '))
  fs.writeFileSync(file,row)
  check('r:x','legacy legacy LEGACY_SCAN_BYTE_LIMIT')
  check('r_x','v2 v2 LEGACY_SCAN_BYTE_LIMIT')
  fs.writeFileSync(file,'{')
  check('r:x','v2 v2 v2')
  fs.writeFileSync(file,row.padEnd(262181))
  check('r:x','v2 v2 LEGACY_SCAN_BYTE_LIMIT')
  fs.mkdirSync(script(root,'r:x'))
  fs.writeFileSync(file,row)
  check('r:x','v2 v2 v2')
} finally {fs.rmSync(root,{recursive:true,force:true})}
