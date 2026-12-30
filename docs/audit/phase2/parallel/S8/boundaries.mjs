// node boundaries.mjs <isolierte Kopie von D>
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
const list=[
 [
  "skills/prism/pipeline-adapter/index.ts",
  "a508a2ee510649fc016808ef1bc6af15c9d09d77"
 ],
 [
  "docker/runtime-binaries/README.md",
  "aa011389a3bba218a3b60af6cfedcab979825a4d"
 ],
 [
  "skills/common/plugins/command-runner/src/runner.ts",
  "f03c94a9221dd91726d095ad99268d38b249e6bc"
 ],
 [
  "skills/common/plugins/command-runner/tests/process-group-exit.test.ts",
  "78c9f01136d9eb8b618d6ae8587653b010e6eac6"
 ],
 [
  "skills/common/plugins/command-runner/tests/process-group.test.ts",
  "8c011f6704f6dacd4b79de36fd5e4c0eeef840dd"
 ],
 [
  "docker/runtime-binaries/build.sh",
  "07aa5abfa7d99168f5166fe3ba39fe79a7a39584"
 ],
 [
  "skills/common/plugins/command-runner/src/process-group.ts",
  "718d97dbf44698672015ce2c4cb38687986b4b50"
 ]
]
const file=i=>resolve(process.argv[2],list[i][0])
const t=list.map(([p,sha],i)=>{
 const b=fs.readFileSync(file(i))
 assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),sha,p)
 return b.toString()
})
const {toBusterPlan:B,toForgeAssignments:F}=await import(pathToFileURL(file(0)).href)
const base={baselineDigest:'sha256:'+'a'.repeat(64),projectId:'one',targets:[]}
assert.throws(()=>B(base),/at least one/)
assert.deepEqual(F(base,[]),[])
const target={id:'a',view:'v',state:'s',viewport:'compact',fidelity:'exact',path:'/a'}
const data={...base,targets:[target,{...target,path:'/b'}]}
const assignment=[{moduleId:'m',targetIds:['a']}]
assert.deepEqual(B(data).targets.map(x=>x.path),['/a','/b'])
assert.equal(F(data,assignment)[0].targets[0].path,'/b')
assert.throws(()=>F(data,[{moduleId:'m',targetIds:['z']}]),/unknown design target/)
assert.equal(B(data).targets[0].viewport.width,390)
const unique={...base,targets:[target]}
const first=B(unique)
first.targets[0].viewport.width=17
const second=B({...unique,projectId:'two'})
console.log('A15-P013 K02/K05 Folgeaufruf compact',second.targets[0].viewport.width,'statt 390, identische Referenz',first.targets[0].viewport===second.targets[0].viewport)
if(second.targets[0].viewport.width!==390) process.exitCode=1 // erwarteter Vertrag verletzt
assert.equal(F({...base,targets:[target]},assignment)[0].targets[0],target)
for(const name of ['kubectl','rootlesskit','shfmt','tflint'])assert.ok(t[5].includes('    '+name+')'))
assert.match(t[1],/Each directory contains a normal Go module/)
assert.match(t[1],/regenerate its Go locks/)
console.log('A19 K12 gemeinsame Anleitung und vier Buildzweige')
assert.ok(t[2].includes('sandboxExecutable ? Math.max(250, this.#options.terminationGraceMs)'))
assert.match(t[3],/CommandProcessGroup\(leader, 25\)/)
assert.match(t[4],/terminationGraceMs: 40/)
assert.match(t[6],/Date.now\(\) \+ this.#graceMs/)
console.log('A04-P024 K02 25 direkt, 40 Runner, 250 Mindestwert bei Sandbox')

