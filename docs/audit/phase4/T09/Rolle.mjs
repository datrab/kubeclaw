import {buildRequest} from './skills/nova/plugins/implementation-agent/src/protocol.ts'
import {buildOpenClawTask as build,assertOpenClawPromptBudget as check} from './skills/common/plugins/runtime-dispatch/src/openclaw.ts'
import {targetsFrom} from './skills/common/plugins/runtime-dispatch/src/openclaw-config.ts'
import {createPromptEnvelope} from './skills/common/plugins/prompt-contract/src/index.ts'
const target=agentId=>targetsFrom({targets:{forge:{agentId,endpoint:'http://localhost',runtime:'subagent',model:'test',cwd:'/tmp',repositoryRoot:'/tmp',resultPathPrefix:'result',tokenSecret:'test'}}}).get('forge')
const t=target('main')
console.log(['main','bad!',undefined].map(x=>target(x).agentId))
for(const attempt of [1,2]){
 const req=buildRequest('forge',{runId:'t09',moduleId:'A',attempt,task:'A1',headBefore:'1'.repeat(40)})
 try{createPromptEnvelope(req)}catch(e){console.log(e.message)}
 for(const terminal of [false,true]){
 let task=build(req,'result.json',terminal); check(task,t)
 console.log(attempt,terminal,Buffer.byteLength(task),task.includes('only mutable'),JSON.parse(task.slice(task.indexOf('{'))).identity)
 }}
for(const n of [899999,900000,900001,120]){
 const s='abcdefg '.repeat(Math.floor((n-2)/8))+'x'.repeat((n-2)%8)+'ä'
 try{check(s,t);console.log(n,'accepted')}catch(e){console.log(n,e.message)}
}
