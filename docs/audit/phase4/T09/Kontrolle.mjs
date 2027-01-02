import {serializePromptEnvelope} from './skills/common/plugins/prompt-contract/src/index.ts';
import {toBusterPlan,toForgeAssignments} from './skills/prism/pipeline-adapter/index.ts';
const input=evidence=>({task:'t09', evidence,responseContract:{}});
const overhead=Buffer.byteLength(serializePromptEnvelope(input('')));
for(const [id,n,mb] of [['C1',262143,0],['C2',262144,0],['C3',262145,0],['C4',262144,1],['C5',262145,1],['C6',overhead+1,0]]){
const evidence='x'.repeat(n-overhead-2*mb)+(mb?'ä':'');
const independent=Buffer.byteLength(JSON.stringify({...input(evidence),schemaVersion:'prompt-envelope.v1',guidance:[]}));
global.gc();let before=process.memoryUsage().heapUsed, result;
try{result=Buffer.byteLength(serializePromptEnvelope(input(evidence)))}catch(e){result=e.message}
console.log({id,n,independent,chars:evidence.length,result,heapDelta:process.memoryUsage().heapUsed-before,maxRSS:process.resourceUsage().maxRSS});
}
const a={id:'one',path:'a',view:'main',state:'default',viewport:'compact',fidelity:'exact'},b={...a,id:'two',path:'b'};
for(const [id,targets,projectId] of [['C7',[a],'P'],['C8',[a,b],'P'],['C9',[b,a],'P'],['C10',[a],'Q']]){
let source={projectId,targets,baselineDigest:'sha256:'+'a'.repeat(64)};
let B=toBusterPlan(source),F=toForgeAssignments(source,[{moduleId:'t09',targetIds:targets.map(t=>t.id).sort()}])[0];
console.log({id,projectId,B:B.targets.map(t=>[t.name,t.path]),F:F.targets.map(t=>[t.id,t.path]),projectInOutput:[B.projectId,F.projectId],digest:[B.baselineDigest===source.baselineDigest,F.baselineDigest===source.baselineDigest]});
}
