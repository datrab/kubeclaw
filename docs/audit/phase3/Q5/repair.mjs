import {execFileSync} from 'node:child_process'
import {mkdtemp,rm,writeFile} from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const {execute}=await import(pathToFileURL(path.resolve(process.argv[2],'tests/fixtures/repair-budget/plugin/stage.mjs')))
const repository=await mkdtemp(path.join(os.tmpdir(),'q5git-'))
const git=(...args)=>execFileSync('git',['-c','user.name=Q5','-c','user.email=q5@example.invalid',...args],{cwd:repository,encoding:'utf8'}).trim()
try {
git('init','-q')
await writeFile(path.join(repository,'version.txt'),'0\n')
git('add','version.txt')
git('commit','-qm','base')
const writes=[]
async function attempt(attemptNumber,lose){
 return execute({}, {contract:{config:{repository,mode:'source'},lease:{attempt:{stageId:'q5',attemptNumber}}},
 invoke:async(name,req)=>{assert.equal(name,'artifacts.write');writes.push(req.payload.value.revision);if(lose)throw Error('response lost');return {artifact:{key:req.resource.canonicalId}}}})
}
await assert.rejects(attempt(1,true),/response lost/)
const second=await attempt(2,false)
assert.equal(second.outcome,'passed')
assert.equal(new Set(writes).size,2)
assert.equal(git('rev-list','--count','HEAD'),'3')
console.log('X04',second.outcome,git('log','--format=%s','--reverse'))
} finally {await rm(repository,{recursive:true,force:true})}
