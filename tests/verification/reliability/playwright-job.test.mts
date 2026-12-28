import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { jobNamespace, projectFiles, suiteJob } from '../../../skills/buster/engine/test-gates/playwright-job.ts';

const origin='http://web.test-1.svc.cluster.local:18080';
const fixture={ kind:'value', schemaId:'kubeclaw.kubernetes-deployment-fixture@1',
  value:{namespace:'test-1',leaseName:'test-1',endpoints:[{name:'web',url:origin}]} };
test('Playwright requires exactly one matching fixture and lease-bound Service',()=>{
  assert.equal(jobNamespace([fixture] as never,origin),'test-1');
  for(const values of [[],[fixture,fixture],[{...fixture,value:{...fixture.value,namespace:'other'}}]]) {
    assert.throws(()=>jobNamespace(values as never,origin),/FIXTURE_INVALID/u);
  }
  assert.throws(()=>jobNamespace([fixture] as never,'http://other.test-1.svc.cluster.local:18080'),/FIXTURE_INVALID/u);
});
test('suite job is disposable and receives no container credentials or host mounts',()=>{
  assert.throws(()=>suiteJob('image:latest','test-1','pw',1024,120000),/IMAGE_INVALID/u);
  const {spec}=suiteJob('registry/buster@sha256:'+'1'.repeat(64),'test-1','pw',536870912,120000);
  assert.equal(spec.activeDeadlineSeconds,120);
  assert.equal(spec.backoffLimit,0);
  const pod=spec.template.spec;
  assert.equal(pod.automountServiceAccountToken,false);
  assert.equal(pod.restartPolicy,'Never');
  assert.deepEqual(pod.volumes,[{name:'work',emptyDir:{sizeLimit:'3Gi'}}]);
  const container=pod.containers[0];
  assert.equal(container.securityContext.allowPrivilegeEscalation,false);
  assert.equal(container.resources.limits.memory,'536870912');
  assert.equal(container.stdinOnce,true);
});
test('suite input preserves binary bytes, ignores dependency and git state and rejects links',async t=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'pw-'));
  t.after(()=>fs.rmSync(dir,{recursive:true,force:true}));
  for(const folder of ['.git','node_modules']) fs.mkdirSync(path.join(dir,folder));
  fs.writeFileSync(path.join(dir,'spec'),Buffer.from([0,10,255]));
  const read=async()=>{const parts=[];for await(const b of projectFiles(dir)) parts.push(b);return Buffer.concat(parts);};
  const data=await read();
  assert.deepEqual([...data.subarray(data.indexOf(10)+1)],[0,10,255]);
  fs.symlinkSync('/tmp',path.join(dir,'link'));
  await assert.rejects(read,/FILE_INVALID/u);
});
