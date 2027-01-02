import {GateDeadline} from './skills/nova/core/test-gates/deadline.ts'
import {retentionPolicy} from './skills/buster/engine/test-gates/run-retention.ts'
import {createPromptEnvelope} from './skills/common/plugins/prompt-contract/src/index.ts'
for(const n of [2147483647,2147483648,30000]){
 const d=new GateDeadline(n);await new Promise(r=>setTimeout(r,20));console.log(n,d.signal.aborted);d.dispose()
}
for(const days of [0,2,14,15])try{console.log(retentionPolicy({mode:'retain_days',days}))}catch(e){console.log(e.message)}
for(const guidance of [null,[],'x'])try{console.log(createPromptEnvelope({task:'x',evidence:{},responseContract:{},guidance}).guidance)}catch(e){console.log(e.message)}
