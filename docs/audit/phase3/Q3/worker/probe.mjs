// Aus dem Root der isolierten D-Kopie mit node /pfad/zu/probe.mjs ausführen.
import {PassThrough} from 'node:stream'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const {captureNativeWorkerOutput:capture}=await import(pathToFileURL('skills/worker/core/worker/native-process-output.ts'))
for (const mode of ['absent','ok','io']) {
  const child={stdout:new PassThrough(),stderr:new PassThrough()},codes=[]
  let q=Promise.resolve()
  const out=capture(child,4,c=>codes.push(c),mode==='absent'?undefined:{
    append(){return q=mode==='ok'?Promise.resolve():Promise.reject(Error('synthetic IO'))},
    flush(){return q}
  })
  child.stdout.write('ab')
  await new Promise(r=>setImmediate(r))
  const result=await out.flush().then(()=>'ok',e=>e.message)
  const observed=[codes,result,out.snapshot().stdout.toString(),child.stdout.destroyed]
  console.log(mode,observed)
  // Charakterisierung des Ist-Zustands einschliesslich S5-A05-P005-F01.
  assert.deepEqual(observed,mode==='io'?[['WORKER_NATIVE_OUTPUT_PERSISTENCE_FAILED'],'synthetic IO','ab',true]:[[],'ok','ab',false])
}
