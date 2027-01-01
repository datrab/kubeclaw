import {PORTABLE_JSON_ENCODING as P} from '@kubeclaw/plugin-sdk'
import {PROJECT_REVIEW_SEMANTIC_ENCODING as M} from './skills/nova/project/review-semantics.ts'
import {DELIVERY_MANIFEST_ENCODING as E} from './skills/nova/project/delivery-manifest.ts'
import {gateCoverageDigest} from '@kubeclaw/pipeline-test-gate-contract';
// Copy next to package.json in a disposable D tree. Synthetic transport and artifact context.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {PipelineLoop} from './skills/nova/core/execution/pipeline-loop.ts';
import {ExecutionGraph} from './skills/nova/core/execution/graph.ts';
import {applyStageResult} from './skills/nova/core/lifecycle/reducer.ts';
import {execute as summaryStage} from './skills/nova/plugins/project-summary/src/stage.ts';
import {spawnSync} from 'node:child_process';
import {provider} from './skills/buster/plugins/direct-command/src/provider.js';
import {decideResult} from './skills/nova/core/test-gates/remote-result-authority.ts';
import {projectSourceFixture} from './tests/verification/reliability/project-source-fixture.mjs';
import {execute} from './skills/nova/plugins/buster-quality-gate/src/stage.ts';
import {buildSummary} from './skills/nova/plugins/project-summary/src/summary.ts';
import {compileProject} from './skills/nova/project/compiler.ts';
import {sha256Text} from '@kubeclaw/plugin-sdk';
const temporary=fs.mkdtempSync(path.join(process.cwd(),'q2-'));
const f=await projectSourceFixture(temporary);
const repository=f.repository;
for(const item of [...f.project.modules,f.project.final])item.test.testAgentEnabled=false;
const mode=process.argv.includes('--v2')?undefined:E;
const stages=(mode?compileProject(f.project,P,P,M,E):compileProject(f.project)).definition.stages;
const control=process.argv.includes('--control');
if(control){
 fs.writeFileSync(path.join(repository,'exists.test.mjs'),"import fs from 'node:fs'; import assert from 'node:assert/strict'; assert.equal(fs.existsSync('api.mjs'),true);");
 f.git('add','.'); f.git('commit','-qm','Independent API assertion');
}
const revision=f.git('rev-parse','HEAD'),runId=f.runId;
const artifacts=[], savedArtifacts=new Map();
function put(stageId,namespace,artifactId,value){
 const jsonBytes=JSON.stringify(value),digest=sha256Text(jsonBytes),sizeBytes=Buffer.byteLength(jsonBytes);
 const artifact={producer:{runId,stageId,attemptId:'try:'+stageId,attemptNumber:1},artifactId,namespace,digest,sizeBytes,mediaType:'application/json'};
 artifacts.push(artifact);
 savedArtifacts.set(artifactId,{schemaVersion:'artifact-json-bytes.v1',jsonBytes,digest,sizeBytes,artifact,value});
 return {artifact};
}
for(const id of ['api','ui']){
 assert.equal(fs.existsSync(path.join(repository,id+'.mjs')),false);
 put('implement-'+id,'kubeclaw.implementation-agent','implementation:'+id,{status:'ready_for_testing',sourceRevision:revision});
}
put('final-lint','kubeclaw.lint','lint:final',{sourceRevision:revision,summary:{tools_failed:0,total_blocking:0}});
console.log('Absent api.mjs and ui.mjs',revision);
try{
async function evaluate(stageId){
 if(!['test-api','test-ui','final-test','project-summary'].includes(stageId))
   return {schemaVersion:'stage-result.v2',outcome:'passed',artifacts:[]}; // test doubles
 const {input,config}=stages.find(s=>s.id===stageId);
 const context={contract:{config,artifacts,lease:{attempt:{stageId,runId,attemptNumber:1}}},
  async invoke(cap,{payload,resource}){
   if(cap==='artifacts.read')return savedArtifacts.get(resource.canonicalId);
   if(cap==='artifacts.write')return put(stageId,payload.namespace,resource.canonicalId,payload.value);
   assert.equal(cap,'test.plan.execute');
   const plan=payload.plan;
   const node=plan.nodes[0];
   const p=await provider().execute({...node,workspace:{repository:'repository',evidence:'installed'}},{
     workspaceRoot:temporary,log(){},async invoke(name,{payload}){
       assert.equal(name,'command.execute');
       assert.deepEqual(payload.args,['--test']);
       const r=spawnSync(process.execPath,['--test'],{cwd:repository,encoding:'utf8',timeout:5000});
       assert.equal(r.signal,null);
       console.log(stageId,r.status,r.stdout.split('\n')[0]);
       return {exitCode:r.status,signal:null,stdout:r.stdout};
     }});
   const job={jobId:'job:'+stageId,plan,pipelineStageId:stageId,sourceSnapshot:{revision:'git:'+revision,tree:'git:'+f.git('rev-parse','HEAD^{tree}'),archiveContentDigest:sha256Text('fixture')}};
   const result={nodes:[{nodeId:node.id,state:'completed',outcome:p.outcome,finalAttemptId:'attempt'}],
     attempts:[{nodeId:node.id,attemptId:'attempt',reports:p.reports}],cleanupErrors:[],resultDigest:sha256Text(JSON.stringify(p))};
   const d=decideResult(job,result);
   console.log(p.counts,d.state,d.coverage.checks);
   return d;
  }};
 if(stageId==='project-summary'){
  const result=await buildSummary(input,context,mode);
  const successful=await summaryStage(input,context);
  assert.equal(successful.outcome,'passed');
  console.log(result.schemaVersion,result.final.coverage.checks);
  const changed=JSON.parse(JSON.stringify(input));
  changed.final.expectedCoverage.modules[0].requirements[0].statement='Updated AC';
  const {policyDigest,...policy}=changed.final.expectedCoverage;
  changed.final.expectedCoverage.policyDigest=gateCoverageDigest(policy);
  await assert.rejects(buildSummary(changed,context,mode),/DELIVERY_CUMULATIVE_MODULES_MISMATCH/);
  const mod=changed.modules[0].expectedCoverage;
  mod.modules[0].requirements[0].statement='Updated AC';
  const {policyDigest:old,...unsigned}=mod;
  mod.policyDigest=gateCoverageDigest(unsigned);
  await assert.rejects(buildSummary(changed,context,mode),/COVERAGE_EXPECTED_POLICY_MISMATCH/);
  console.log('changed final requirement rejected');return successful;
 }else{
  const result=await execute(input,context);
  console.log(stageId,result.outcome);
  if(control){assert.equal(result.outcome,'request_fix');return result}
  assert.equal(result.outcome,'passed');return result;
 }
}
if(control)await evaluate('test-api');
else{
 const graph=new ExecutionGraph(stages);
 const loop=new PipelineLoop({options:{},graph,maxConcurrency:1,overrides:new Set(),append(type){console.log(type)},async flush(){},
  checkpoints:{completedResult(){}},result:(_,status)=>status,
  executor:{async execute(_,current){
   const result=await evaluate(current.stageId);
   return {...applyStageResult(graph.stage(current.stageId),{...current,status:'running'},result),result};
  }}});
 assert.equal(await loop.run({runId}),'succeeded');
}
}finally{await f.close();fs.rmSync(temporary,{recursive:true,force:true});}
