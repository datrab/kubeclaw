// node R2-Index.mjs <D> <0e5427a9392396026003be5816637242021f4520> in einem temporären Verzeichnis
import {mkdtempSync,readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {dirname,resolve} from 'node:path'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
const root=mkdtempSync('index-')
const git=(...args)=>execFileSync('git',['-c','core.autocrlf=false',...args],{cwd:root,encoding:'utf8'})
const file=(i,p)=>readFileSync(resolve(process.argv[i],p),'utf8')
const stage=file(2,'.github/workflows/rollback-runtime.yaml').match(/git add (.*)/)[1].trim().split(' ')
const code='releases/runtime-code.json'
assert.deepEqual([...stage].sort(),["gitops/production/apps/applications.yaml","gitops/production/bootstrap.yaml","gitops/production/selection.json","releases/runtime-images.json","releases/values/buster.yaml","releases/values/nova.yaml","releases/values/prism-agent.yaml","releases/values/prism.yaml"])
const planned=[...stage,code]
const copy=i=>{for(const p of planned){const dst=resolve(root,p);mkdirSync(dirname(dst),{recursive:true});writeFileSync(dst,file(i,p))}}
git('init','-q');copy(2);git('add','--',...planned)
const tree=git('write-tree').trim()
copy(3);git('add','--',...stage)
function check(){
 const drift=planned.filter(p=>git('show',':'+p)!==file(3,p))
 console.log('changed vs D',git('diff','--cached','--name-only',tree).trim().split('\n').length,'drift',drift,'code',JSON.parse(git('show',':'+code)).commit)
 return drift
}
const delta=check()
git('add','--',code);assert.deepEqual(check(),[])
assert.deepEqual(delta,[],'Workflow muss alle geänderten Planpfade übernehmen')
