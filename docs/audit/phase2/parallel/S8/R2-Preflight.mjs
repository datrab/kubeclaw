// node R2-Preflight.mjs <Pfad zum D-Skript>
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'
import {syncBuiltinESMExports} from 'node:module'
import cp from 'node:child_process'
import assert from 'node:assert/strict'
const file=process.argv[2], b=readFileSync(file)
assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),'36ed656bba27f14b2cb61a9f2b81968d2c6eb276')
let mode,scenario
cp.execFile=(bin,args,options,cb)=>{
 assert.equal(bin,'openclaw')
 const {name}=JSON.parse(args[args.indexOf('--params')+1])
 const item={runId:scenario==='foreign'?'other':'run',status:scenario==='failed'?'failed':'completed',output:['valid','foreign'].includes(scenario)?'PREFLIGHT_OK':'WRONG'}
 const tasks=scenario==='empty'?[]:[item]
 const details=name==='sessions_spawn'?{status:'accepted',runId:'run',childSessionKey:'key'}:name==='agents_wait'?{completed:tasks}:{tasks}
 cb(null,{stdout:JSON.stringify({ok:true,output:{details}})})
}
syncBuiltinESMExports()
const write=process.stdout.write
for(mode of ['true','false'])for(scenario of ['valid','failed','foreign','wrong','empty']){
 process.argv=['node',file,'--model','stub','--collector-mode',mode,'--timeout-ms','220']
 let stdout='',error=''
 process.stdout.write=s=>{stdout+=s;return true}
 try{await import(pathToFileURL(file).href+'?'+mode+scenario)}catch(e){error=e.message}
 finally{process.stdout.write=write}
 const output=stdout?JSON.parse(stdout):{}
 const success=output.status==='passed'&&output.requested===1&&output.accepted===1&&output.completed===1
 console.log(mode,scenario,output.status||error,success===(scenario==='valid')?'OK':'ABWEICHUNG')
 if(success!==(scenario==='valid')||(!success&&!error))process.exitCode=1
}