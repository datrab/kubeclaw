import {buildRequest} from './skills/nova/plugins/implementation-agent/src/protocol.ts'
import {prepareOpenClawTask as prep} from './skills/common/plugins/runtime-dispatch/src/openclaw.ts'
const payload={...buildRequest('forge',{runId:'t09',moduleId:'M',attempt:1,headBefore:'a'.repeat(40),task:'ä'}),runtimeDispatchAttempt:1,workspaceReference:{tag:'t09-outside'}}
let base={tokenizerEncoding:'o200k_base',maxInputTokens:4096,maxPromptBytes:65536,maxOutputTokens:512,maxContextTokens:8192}
const run=(p={},v=payload)=>prep(v,'out.json',{...base,...p})
const task=run(), bytes=Buffer.byteLength(task)
const rendered=JSON.parse(task.split('\n\n').at(-1))
console.log(bytes, Object.keys(rendered), rendered.agent,rendered.identity,rendered.task.includes('ä'))
for(const p of [{maxPromptBytes:bytes-1},{maxPromptBytes:bytes},{maxInputTokens:1},{maxContextTokens:513},{}]){
try{console.log(p,run(p)===task)}catch(e){console.log(p,e.message)}
}
console.log('terminal',Buffer.byteLength(run({terminalOnly:true})))
