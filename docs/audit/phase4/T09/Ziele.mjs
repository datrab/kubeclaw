import {toBusterPlan as b,toForgeAssignments as f} from './skills/prism/pipeline-adapter/index.ts'
const t={id:'one',view:'login',state:'init',viewport:'compact',fidelity:'exact',path:'a'}, p={projectId:'P',baselineDigest:'sha256:'+'1'.repeat(64),targets:[t]},m=[{moduleId:'M',targetIds:['one']}]
const q=structuredClone({...p,projectId:'Q'}),d={...p,targets:[t,{...t,path:'b'}]},read=x=>[b(x),f(x,m)[0]], out=x=>read(x).map(a=>a.targets.map(y=>[y.name??y.id,y.path]));
console.log('start',b(p).targets[0].viewport.width,'duplicate',JSON.stringify(out(d)),'reread',JSON.stringify(out(d)),'restored',JSON.stringify(out(p)))
console.log('project equal',read(p).map((a,i)=>JSON.stringify(a)===JSON.stringify(read(q)[i])))
const v=b(p).targets[0].viewport; v.width=17;
const w=b(q).targets[0].viewport;
console.log('shared',v===w,w.width)
