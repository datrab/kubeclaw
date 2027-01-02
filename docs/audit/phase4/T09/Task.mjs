import {buildRequest as R} from './skills/nova/plugins/implementation-agent/src/protocol.ts'
import {buildRuntimeAgentTask as T} from './skills/common/plugin-runtime/sdk/src/runtime-agent-task.ts'
import assert from 'node:assert/strict'
const req=R('forge',{runId:'t09qa',moduleId:'A',attempt:1,headBefore:'1'.repeat(40),task:'A1'},'H09\n\nE09')
for(const terminalOnly of [false,true]){
 for(const n of [2047,2048,2049,10]){
 const path='ä'.repeat(n>>1)+'x'.repeat(n%2)
 if(n>2048){assert.throws(()=>T(req,path,{terminalOnly}),/RUNTIME_RESULT_FILE_PATH_TOO_LONG/);console.log(terminalOnly,n,'rejected');continue}
 const task=T(req,path,{terminalOnly}), out=JSON.parse(task.slice(task.indexOf('\n{')))
 assert.deepEqual(out,req);assert.equal(task.includes(path),!terminalOnly);assert.equal(task.split('H09').length,2);assert.equal(task.split('E09').length,2)
 console.log(terminalOnly,n,Buffer.byteLength(task),out.agent,out.identity.runId)
 }
}
