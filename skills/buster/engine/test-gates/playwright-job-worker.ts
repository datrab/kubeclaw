import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { BrowserPlaywrightCapabilityInvoker } from './browser-playwright-runtime.ts';

const chunks=process.stdin[Symbol.asyncIterator]();
let buffer: Buffer=Buffer.alloc(0);
async function fill() {
  const part=await chunks.next();
  if (part.done) throw new Error('BROWSER_PLAYWRIGHT_JOB_TRUNCATED');
  buffer=buffer.length ? Buffer.concat([buffer,part.value]) : part.value;
}
async function record() {
  while (!buffer.includes(10)) {
    if (buffer.length>65536) throw new Error('BROWSER_PLAYWRIGHT_JOB_HEADER_INVALID');
    await fill();
  }
  const i=buffer.indexOf(10);
  const data=JSON.parse(buffer.subarray(0,i).toString());
  buffer=buffer.subarray(i+1);
  return data;
}

const root=fs.mkdtempSync('/tmp/suite-');
const project=path.join(root,'project');
fs.mkdirSync(project);
const {policy,request,origin,key}=await record();
async function execute() {
  for (;;) {
    const item=await record();
    if (item===null) break;
    const dest=path.resolve(project,item.file);
    if (!dest.startsWith(project+'/') || !Number.isSafeInteger(item.size) || item.size<0)
      throw new Error('BROWSER_PLAYWRIGHT_JOB_FILE_INVALID');
    fs.mkdirSync(path.dirname(dest),{recursive:true});
    const fd=fs.openSync(dest,'wx',item.mode===0o700?0o700:0o600);
    try {
      let remaining=item.size;
      while (remaining>0) {
        if (!buffer.length) await fill();
        const written=fs.writeSync(fd,buffer,0,Math.min(buffer.length,remaining));
        buffer=buffer.subarray(written);
        remaining-=written;
      }
    } finally { fs.closeSync(fd); }
  }
  const invoker=new BrowserPlaywrightCapabilityInvoker({...policy,workspaceRoot:root,allowedOrigins:[origin],
    sandboxExecutable:'/app/skills/common/plugin-runtime/foundation/isolation/plugin-sandbox',podAccounting:true});
  return invoker.invoke('browser.playwright',request,new AbortController().signal);
}

// The runtime also writes container stdout to logs. Only the attaching Buster holds the per-job key.
const result=await execute().catch(error=>({error:/^BROWSER_PLAYWRIGHT_[A-Z_]+$/u.test(error.message)
  ? error.message : 'BROWSER_PLAYWRIGHT_JOB_WORKER_FAILED'}));
const iv=crypto.randomBytes(12);
const cipher=crypto.createCipheriv('aes-256-gcm',Buffer.from(key,'base64'),iv);
const body=Buffer.concat([cipher.update(JSON.stringify(result)),cipher.final()]);
process.stdout.write(Buffer.concat([iv,cipher.getAuthTag(),body]).toString('base64')+'\n');
