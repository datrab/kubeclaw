import fs from 'node:fs'
import {tmpdir} from 'node:os'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
const dir=fs.mkdtempSync(tmpdir()+'/q3-parity-')
const a=dir+'/baseline',b=dir+'/ledger',p=dir+'/proof'
const entry={disposition:'preserved',status:'proved',rationale:'The requirement A is covered by its own test.',proof:[p]}
try{
  fs.writeFileSync(p,'A')
  for(const [items,entries,status] of [[[ {id:'A'} ],{A:entry},0],[[{id:'A'}],{},1],[[],{},0]]){
    fs.writeFileSync(a,JSON.stringify({expectedItemCount:1,items}))
    fs.writeFileSync(b,JSON.stringify({schemaVersion:'pipeline-test-gate-suite-parity-ledger.v1',baseline:a,expectedItemCount:1,entries,authority:{old:'authoritative',replacement:'shadow-only'}}))
    const result=spawnSync(process.execPath,['scripts/check-suite-parity-ledger.mjs',a,b],{encoding:'utf8',timeout:5000})
    console.log(items.length,Object.keys(entries).length,result.status,result.stdout.trim())
    assert.equal(result.status,status)
    if(status)assert.match(result.stderr,/ledger must exactly match/)
    else assert.equal(JSON.parse(result.stdout).parityItems,items.length)
  }
}finally{fs.rmSync(dir,{recursive:true,force:true})}
