import { requestWorkerResult } from './control/worker-operation-transport.ts';
import { createServer } from 'node:http';
import { once } from 'node:events';
import assert from 'node:assert/strict';
let body, count=0;
const server=createServer(async(req,res)=>{
  assert.equal(req.method,'POST');
  assert.equal(req.url,'/v1/attempts');
  for await (const _ of req) {}
  count++;
  res.write(body.subarray(0,1));
  setImmediate(()=>res.end(body.subarray(1)));
});
server.listen(0,'127.0.0.1');
await once(server,'listening');
try {
  for (const [value,limit,code] of [['"ä"',4,null],['"ä"',3,'PRISM_NATIVE_RESULT_BODY_LIMIT'],[Buffer.from([34,255,34]),3,'ERR_ENCODING_INVALID_ENCODED_DATA']]){
    body=Buffer.from(value);
    const result=requestWorkerResult({workerUrl:'http://127.0.0.1:'+server.address().port,spiffeEnabled:true,nativeWorkerDispatchTimeoutMs:5000,maximumWorkerResponseBytes:limit},{});
    if(code) await assert.rejects(result,e=>e.code===code || e.message===code);
    else assert.equal(await result,'ä');
    console.log(limit,code||'ä');
  }
  assert.equal(count,3);
  console.log(count,'POSTs');
} finally {server.close();}
