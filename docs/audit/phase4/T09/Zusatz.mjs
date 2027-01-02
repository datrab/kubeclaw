import {registeredSessionIdentity as read} from './skills/common/plugins/runtime-dispatch/src/openclaw-session.ts'
import {ReviewDispatchBudget as Budget} from './skills/nova/plugins/review/src/review-prompt-budget.ts'
import {withRuntimeDispatchProfile as w,CURRENT_RUNTIME_DISPATCH_PROFILE as p} from '@kubeclaw/plugin-sdk'
const r={capability:'runtime.dispatch'},s=w(r,p)
console.log(w(r)===r,s.runtimeDispatchProfile===p)
try{w(s,p)}catch(e){console.log(e.message)}
for (const model of ['ok',undefined,'bad','ok'])try{console.log(model,read({tasks:[{runId:'t09',sessionKey:'s',label:'L',model}]},'L','ok')?.model)}catch(e){console.log(e.message)}
const l={tokenizerEncoding:'o200k_base',maxInputTokensPerJob:8000,maxOutputTokensPerJob:30,maxContextTokensPerJob:8030,maxPromptBytesPerJob:50000,maxTotalInputTokens:50000,maxInitialInputTokens:50000,inputUsdPerMillionTokens:1,outputUsdPerMillionTokens:1,maxEstimatedCostUsd:5}
const b=new Budget(l); b.reserve({task:'test'});const x=b.snapshot();console.log(x.calls,x.reservedInputTokens)
for (const n of [29,30])try{new Budget({...l,maxContextTokensPerJob:x.reservedInputTokens+n}).reserve({task:'test'});console.log(n,'ok')}catch(e){console.log(e.message)}
