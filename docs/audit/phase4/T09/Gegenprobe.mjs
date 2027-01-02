import {serializePromptEnvelope as E} from './skills/common/plugins/prompt-contract/src/index.ts';
import {toBusterPlan as B,toForgeAssignments as F} from './skills/prism/pipeline-adapter/index.ts';
import {resolveCapabilityGrants as G} from './skills/common/plugin-runtime/foundation/registry/capabilities.ts';
import fs from 'node:fs'; import assert from 'node:assert/strict';
const x={task:'t09qa',evidence:{z:0,a:'😀'},responseContract:{}};
const n=Buffer.byteLength(E(x)); assert.equal(E(x,{maxBytes:n}),E({...x,evidence:{a:'😀',z:0}}));assert.throws(()=>E(x,{maxBytes:n-1}),/SIZE_EXCEEDED/);
let calls=0;assert.throws(()=>E({...x,get guidance(){calls++;return []}}),/PROPERTY_INVALID/);assert.equal(calls,0); assert.equal(JSON.parse(E(x)).evidence.a,'😀'); console.log('E22',n,calls)
const h={projectId:'P',baselineDigest:'sha256:'+'1'.repeat(64),targets:['two','one'].map((id,i)=>({id,path:i?'a':'b',view:'V',state:'default',viewport:'compact',fidelity:'exact'}))};const f=h=>F(h,[{moduleId:'M',targetIds:['one','two']}])[0]; 
const b=B(h),a=f(h);assert.deepEqual(a.targets.map(t=>[t.id,t.path]).sort(),b.targets.map(t=>[t.name,t.path]).sort()); assert.equal(a.baselineDigest,b.baselineDigest);assert.throws(()=>F(h,[{moduleId:'M',targetIds:['other']}]),/unknown design target/); h.targets[1].path='c'; console.log('E27',a.targets[0].path,b.targets[1].path,a.access)
const S='kubeclaw.project-summary:summary',L='kubeclaw.lint:full',A='kubeclaw.artifact-store:artifact-store';
function check(skip,deny,bad){
const snapshot={stages:new Map(),adapters:new Map(),observers:new Map()};
for(const p of ['common/plugins/artifact-store','nova/plugins/lint','nova/plugins/project-summary','nova/plugins/review']){
if(p.endsWith(skip)) continue;
const manifest=JSON.parse(fs.readFileSync('skills/'+p+'/plugin.json'));
const pkg={manifest,provenance:{package:{id:manifest.id,version:manifest.packageVersion}}};
for(const registration of manifest.stages)snapshot.stages.set(registration.type,{registration,package:pkg});
for(const registration of manifest.adapters)snapshot.adapters.set(manifest.id+':'+registration.id,{registration,package:pkg});
}
const providers=new Map([['artifacts.read',bad?'kubeclaw.lint:executor':A],['artifacts.write',A],['lint.execute','kubeclaw.lint:executor']]);
const grants=new Map([[L,new Map([['lint.execute',{allowedProjects:['qa'],allowedRoots:[process.cwd()],allowedPolicyRoots:[process.cwd()]}],['artifacts.read',{allowedNamespaces:['kubeclaw.implementation-agent']}],['artifacts.write',{allowedNamespaces:['kubeclaw.lint']}]])],[S,new Map([['artifacts.read',{allowedNamespaces:['kubeclaw.lint','kubeclaw.implementation-agent','kubeclaw.buster-quality-gate']}],['artifacts.write',{allowedNamespaces:['kubeclaw.project-summary']}]])]]);
if(deny)grants.get(S).delete('artifacts.read');
try{const y=G(snapshot,{enabledRegistrations:new Set([L,S]),providers,grants});return [y.grants.get(L).length,y.grants.get(S).length,y.enabledRegistrations.size]}catch(e){return e.code}
}
for(const t of [['none'],['review'],['project-summary'],['none',true],['none',false,true],['none']])console.log('E28',t,check(...t))
