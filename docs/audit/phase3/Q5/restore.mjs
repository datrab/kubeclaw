import fs from 'node:fs/promises'
import path from 'node:path'
import os from 'node:os'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const tmp=await fs.mkdtemp(path.join(os.tmpdir(),'q5-restore-'))
try {
const lines=(await fs.readFile(path.join(process.argv[2],'skills/prism/storage/index.ts'),'utf8')).split('\n')
const file=tmp+'/revision.mts'
await fs.writeFile(file,["import {createHash,randomUUID} from 'node:crypto'",...[[18,19],[81,96],[128,332]].map(([a,b])=>lines.slice(a-1,b).join('\n'))].join('\n'))
const {RevisionRepository}=await import(pathToFileURL(file))
let head={id:'a',content:{meta:{revision:3,schema:'s'}}},writes=[],next
const db={async query(sql,v){
 if(sql.startsWith('SELECT content'))return {rows:v[0]==='old'&&v[1]==='doc'?[{content:{meta:{revision:1,schema:'s'}}}]:[]}
 if(sql.startsWith('SELECT r.id'))return {rows:[head]}
 if(sql.startsWith('INSERT INTO prism.design_revision'))next={id:v[0],content:JSON.parse(v[4]),parent:v[6]}
 else if(sql.startsWith('UPDATE prism.design_document')){
 assert.equal(head.id,v[2]);assert.equal(next.id,v[0]);return {rows:[{id:v[1]}]}
 }else if(sql==='COMMIT'){writes.push(next);head=next}
 else if(!['BEGIN','ROLLBACK'].includes(sql))throw Error(sql)
 return {rows:[]}
}}
const repo=new RevisionRepository(db)
await assert.rejects(repo.restore('foreignDoc','old','user'),/revision not found/)
await assert.rejects(repo.restore('doc','foreign','user'),/revision not found/)
await repo.restore('doc','old','user') // Antwort unbeachtet
await repo.restore('doc','old','user')
assert.equal(writes[1].parent,writes[0].id)
assert.deepEqual(writes.map(r=>r.content.meta.revision),[4,5])
await assert.rejects(repo.replace('doc','a',{}, {},'user'),/revision conflict/)
console.log('P04 two requests, revisions 4 and 5, stale replace refused')
} finally {await fs.rm(tmp,{recursive:true,force:true})}
