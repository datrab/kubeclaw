// Vom D-Checkout aus mit Node 24.24.0 starten. Nur Modulauflösung auf unveränderte Quellen umlenken.
import {registerHooks} from 'node:module'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const url = p=>pathToFileURL('skills/'+p).href
const base='common/plugin-runtime/'
const sdk=['values','review-cache-profile','generated/contracts'].map(n=>"export * from '"+url(base+'sdk/src/'+n+'.ts')+"'").join('\n')
const aliases={'@kubeclaw/plugin-sdk':'data:text/javascript,'+encodeURIComponent(sdk),'@kubeclaw/plugin-foundation/registry/frozen-map':url(base+'foundation/registry/frozen-map.ts')}
registerHooks({resolve(s,c,next){return aliases[s]?{url:aliases[s],shortCircuit:true}:next(s,c)}})
const core=n=>import(url('nova/core/'+n+'.ts'))
const {applyStageResult}=await core('lifecycle/reducer')
const {applyRecoveryEvent}=await core('lifecycle/recovery-state')
const {applyRepair,repairRequest}=await core('lifecycle/remediation')
const {repairDisposition}=await core('lifecycle/repair-budget')
const {decisionWait}=await core('lifecycle/wait-request')
const {ExecutionGraph}=await core('execution/graph')
const execution={maxAttempts:4,maxRemediationCycles:1,timeoutMs:1000,orchestratorAfterAttempt:2}
const stage=(id,...dependsOn)=>({id,dependsOn,execution,config:{},input:{}})
const stages=[stage('forge'),stage('review','forge'),stage('test','forge'),stage('join','review','test'),stage('other')]
const digest=s=>new ExecutionGraph(s).snapshot('p',2).digest
assert.equal(digest(stages),digest([...stages].reverse()))
for(const change of [s=>s[0].input.spec=2,s=>s[2].input.suite=2,s=>s[2].dependsOn.push('other'),s=>s.push(stage('more'))]){
 const copy=structuredClone(stages);change(copy);assert.notEqual(digest(stages),digest(copy))
}
const state=(id,n=1)=>({stageId:id,status:'running',attemptNumber:n,attemptsUsed:n,remediationCyclesUsed:0})
const result=outcome=>({schemaVersion:'stage-result.v2',outcome,artifacts:[],reason:{code:'test',message:'test'}})
const decide=(out,n)=>applyStageResult(stages[1],state('review',n),result(out))
assert.deepEqual([0,1,2,3].map(n=>decide('retry',n).action.type),['schedule_attempt','request_orchestrator','schedule_attempt','stop'])
for(const [x,y] of [['timed_out','failed'],['cancelled','cancelled'],['rate_limited','waiting']]){
 const r={...result(x),retryAt:'2030-01-01T00:00:00Z'}
 assert.equal(applyStageResult(stages[1],state('review'),r).state.status,y)
}
assert.throws(()=>decide('request_fix',1),/STAGE_REMEDIATION_UNDECLARED/)
const wait=decisionWait(decide('retry',1),'run','nova')
assert.equal(wait.signalType,'core.orchestrator.resume')
assert.notEqual(wait.waitId,decisionWait(decide('retry',1),'other','nova').waitId)
const states=new Map(stages.map(({id})=>[id,{...state(id),status:'succeeded',facts:{old:true}}]))
const req=repairRequest(stages,'review','forge',1,result('request_fix'))
assert.deepEqual(req.invalidatedStageIds,['join','review','test'])
applyRepair(states,req)
assert.equal(states.get('review').status,'waiting')
for(const id of ['forge','review','test','join'])assert.equal(states.get(id).facts,undefined)
assert.equal(states.get('other').facts.old,true)
assert.equal(states.get('test').attemptsUsed,1)
applyRecoveryEvent({stages},states,{type:'stage.succeeded',identity:{stageId:'test'},payload:{facts:{old:true}}},'nova')
assert.equal(states.get('test').facts.old,true)
applyRepair(states,req)
assert.equal(states.get('test').facts,undefined)
const owner={id:'forge',execution:{repairBudget:{categories:{lint:1},maximumOrchestratorOrders:1}}}
const order={category:'lint'}
assert.deepEqual([[],[order],[{...order,authorization:{}}]].map(history=>repairDisposition([owner],{request:req,category:'lint',history})),['allowed','authorize','blocked'])
const {sha256Text:h,CURRENT_REVIEW_CACHE_PROFILE:profile}=await import('@kubeclaw/plugin-sdk')
const {runWithReviewCache}=await import(url('nova/plugins/review/src/review-content-cache.ts'))
const cache=new Map(),store={read:k=>cache.get(k),write:r=>cache.set(r.cacheKey,r)}
const identity={policyDigest:h('policy'),reviewerProtocol:'p',reviewerModel:'m',reviewerRuntimeIdentityDigest:h('runtime'),evidenceVersion:'v'}
const calls=[]
async function run(b,model='m'){
 return runWithReviewCache([{id:'a',digest:h('a')},{id:'b',digest:h(b)}],{...identity,reviewerModel:model},store,async units=>{
 calls.push(units.map(u=>u.id));return new Map(units.map(u=>[u.id,{ok:true}]))
 },()=>true,profile)
}
for(const [b,m,n] of [['b','m',2],['b','m',0],['b2','m',1],['b2','m2',2]])assert.equal((await run(b,m)).misses,n)
assert.deepEqual(calls,[['a','b'],['b'],['a','b']])
console.log(JSON.stringify({graph:digest(stages),wait:wait.waitId,invalidated:req.invalidatedStageIds,calls}))
const unit={id:'c',digest:h('c')}
const divergent=await runWithReviewCache([unit],identity,store,async (_,checkpoint)=>{
 await checkpoint('c',{value:1})
 return new Map([['c',{value:2}]])
},()=>true,profile)
const again=await runWithReviewCache([unit],identity,store,async()=>assert.fail(),()=>true,profile)
assert.deepEqual([divergent.values.get('c').value,again.values.get('c').value],[2,1])
console.log('Checkpoint: live 2, cache 1')
const {validateLintPolicy}=await import(url('nova/plugins/lint/src/engine/policy.ts'))
const fs=await import('node:fs')
const p=fs.realpathSync('charts/kubeclaw/files/config/lint-policy.json')
const policy=today=>validateLintPolicy(JSON.parse(fs.readFileSync(p)),p,{today})
assert.equal(policy('2026-11-04').tools.length,31)
for(const today of ['2026-11-05','2027-01-01'])assert.throws(()=>policy(today),/expired on 2026-11-04/)
console.log('Q001 confirmed')
