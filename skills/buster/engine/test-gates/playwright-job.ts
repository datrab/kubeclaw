import { pipeline } from 'node:stream/promises';
import { spawn } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import type { ResolvedInputV1 } from '@kubeclaw/pipeline-test-gate-contract';
import type { TestProviderCapabilityRequest } from '@kubeclaw/plugin-sdk';
import type { BrowserPlaywrightCapabilityInvokerOptions } from './browser-playwright-runtime.ts';

export interface PlaywrightJob { image: string; controllerNamespace: string }
export const worker = '/app/skills/buster/engine/test-gates/playwright-job-worker.ts';
const label = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/u;
export function jobNamespace(inputs: readonly ResolvedInputV1[], origin: string): string {
  const fixtures = inputs.flatMap(input => {
    if (input.kind !== 'value' || input.schemaId !== 'kubeclaw.kubernetes-deployment-fixture@1') return [];
    const fixture = input.value as { namespace: string; leaseName: string; endpoints: { url: string; name: string }[] };
    const ns = fixture.namespace;
    if (typeof ns !== 'string' || !label.test(ns) || fixture.leaseName !== ns) return [];
    return fixture.endpoints.some(e => label.test(e.name) && new URL(e.url).origin === origin &&
      new URL(origin).hostname === e.name + '.' + ns + '.svc.cluster.local') ? [ns] : [];
  });
  if (fixtures.length !== 1) throw new Error('BROWSER_PLAYWRIGHT_JOB_FIXTURE_INVALID');
  return fixtures[0]!;
}

export function suiteJob(image: string, ns: string, name: string, memory: number, timeout: number) {
  if (!/^[a-z0-9./:_-]+@sha256:[0-9a-f]{64}$/u.test(image)) throw new Error('BROWSER_PLAYWRIGHT_JOB_IMAGE_INVALID');
  return { apiVersion: 'batch/v1', kind: 'Job', metadata: { name, namespace: ns },
    spec: { backoffLimit: 0, ttlSecondsAfterFinished: 120, activeDeadlineSeconds: Math.ceil(timeout / 1000),
      template: { metadata: { labels: { 'app.kubernetes.io/component': 'playwright-suite' } },
        spec: { restartPolicy: 'Never', terminationGracePeriodSeconds: 3, automountServiceAccountToken: false,
          enableServiceLinks: false, securityContext: { runAsNonRoot: true, runAsUser: crypto.randomInt(10000000, 20000000),
            runAsGroup: 1000, fsGroup: 1000, seccompProfile: { type: 'RuntimeDefault' } },
          containers: [{ name: 'suite', image, imagePullPolicy: 'IfNotPresent', command: ['node', worker],
            stdin: true, stdinOnce: true, workingDir: '/tmp',
            securityContext: { allowPrivilegeEscalation: false, readOnlyRootFilesystem: true, capabilities: { drop: ['ALL'] } },
            resources: { requests: { cpu: '100m', memory: String(Math.min(memory, 134217728)), 'ephemeral-storage': '128Mi' },
              limits: { cpu: '1500m', memory: String(memory), 'ephemeral-storage': '4Gi' } },
            volumeMounts: [{ name: 'work', mountPath: '/tmp' }] }],
          volumes: [{ name: 'work', emptyDir: { sizeLimit: '3Gi' } }] } } } };
}

// Length-delimited records keep memory bounded independently of repository size.
export async function* projectFiles(root: string, dir = ''): AsyncGenerator<Buffer> {
  for (const entry of await fs.promises.readdir(path.join(root,dir), { withFileTypes: true })) {
    if (['.git','node_modules'].includes(entry.name)) continue;
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) { yield* projectFiles(root,file); continue; }
    if (!entry.isFile()) throw new Error('BROWSER_PLAYWRIGHT_JOB_FILE_INVALID');
    const source = await fs.promises.open(path.join(root,file), fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW);
    try {
      const stat = await source.stat();
      if (!stat.isFile()) throw new Error('BROWSER_PLAYWRIGHT_JOB_FILE_INVALID');
      yield Buffer.from(JSON.stringify({ file, size: stat.size, mode: stat.mode & 0o111 ? 0o700 : 0o600 })+'\n');
      if (stat.size) yield* source.createReadStream({autoClose:false,end:stat.size-1});
    } finally { await source.close(); }
  }
}

async function kube(ns: string, args: string[], signal: AbortSignal, input?: AsyncIterable<Buffer>, limit=4194304) {
  signal.throwIfAborted();
  const child = spawn('/usr/local/bin/kubectl',['-n',ns,...args],{signal,env:{PATH:'/usr/local/bin:/usr/bin:/bin',
    HOME:process.env.HOME,KUBECONFIG:process.env.KUBECONFIG}});
  const chunks: Buffer[] = [];
  let length=0;
  child.stderr.resume();
  const done = new Promise<void>((resolve,reject)=>{
    child.once('error',reject);
    child.once('close',code=>code===0 ? resolve() : reject(new Error('BROWSER_PLAYWRIGHT_JOB_'+args[0]!.toUpperCase()+'_FAILED')));
    child.stdout.on('data',(b:Buffer)=>{
      if ((length+=b.length)>limit) { child.kill(); reject(new Error('BROWSER_PLAYWRIGHT_JOB_OUTPUT_LIMIT')); }
      else chunks.push(b);
    });
  });
  try {
    await Promise.all([done,input ? pipeline(input,child.stdin,{signal}) : child.stdin.end()]);
    return Buffer.concat(chunks);
  } finally { if (child.exitCode===null) child.kill(); }
}

export async function runSuite(options: BrowserPlaywrightCapabilityInvokerOptions, request: TestProviderCapabilityRequest,
  inputs: readonly ResolvedInputV1[], origin: string, project: string, config: string, workers: number, memory: number,
  timeout: number, maxResult: number, cancel: AbortSignal): Promise<Record<string,unknown>> {
  const { image, controllerNamespace } = options.job!;
  const ns = jobNamespace(inputs,origin);
  const name = 'playwright-'+crypto.randomUUID();
  const signal = AbortSignal.any([cancel,AbortSignal.timeout(timeout)]);
  const manifest = suiteJob(image,ns,name,memory,timeout);
  const lease = JSON.parse((await kube(controllerNamespace,['get','busternamespacelease',ns,'-o','json'],signal)).toString());
  if (lease.metadata.deletionTimestamp || lease.spec.namespaceName!==ns || lease.status.phase!=='Ready' ||
      origin!=='http://'+lease.spec.serviceName+'.'+ns+'.svc.cluster.local:'+lease.spec.servicePort) {
    throw new Error('BROWSER_PLAYWRIGHT_JOB_LEASE_INVALID');
  }
  const key=crypto.randomBytes(32);
  async function* stream() {
    const { workspaceRoot, job, cgroupRoot, runAsUid, runAsGid, ...policy } = options;
    const payload={...(request.payload as Record<string,unknown>),repository:'project',projectDirectory:'.',configFile:path.relative(project,config)};
    yield Buffer.from(JSON.stringify({policy,request:{...request,payload},origin,key:key.toString('base64')})+'\n');
    yield* projectFiles(project);
    yield Buffer.from('null\n');
  }
  const created=JSON.parse((await kube(ns,['create','-f','-','-o','json'],signal,
    (async function*(){yield Buffer.from(JSON.stringify(manifest));})())).toString());
  if (!created.metadata.uid || created.metadata.name!==name) throw new Error('BROWSER_PLAYWRIGHT_JOB_CREATE_INVALID');
  try {
    let pod;
    for (;;) {
      const list=JSON.parse((await kube(ns,['get','pods','-l','batch.kubernetes.io/controller-uid='+created.metadata.uid,'-o','json'],signal)).toString());
      if (list.items.length>1) throw new Error('BROWSER_PLAYWRIGHT_JOB_AMBIGUOUS');
      pod=list.items[0];
      if (pod?.status.phase==='Running') break;
      if (pod && pod.status.phase!=='Pending') throw new Error('BROWSER_PLAYWRIGHT_JOB_START_FAILED');
      await sleep(600,undefined,{signal});
    }
    const container=pod.spec.containers[0];
    if (pod.metadata.ownerReferences?.find((r:{controller:boolean})=>r.controller)?.uid!==created.metadata.uid ||
      pod.spec.containers.length!==1 || container.image!==image || container.name!=='suite' ||
      JSON.stringify(container.command)!==JSON.stringify(['node',worker]) || pod.spec.automountServiceAccountToken!==false)
      throw new Error('BROWSER_PLAYWRIGHT_JOB_POD_INVALID');
    const bytes=await kube(ns,['attach','-i',pod.metadata.name,'-c','suite'],signal,stream(),2*maxResult+4096);
    const sealed=Buffer.from(bytes.toString().trim(),'base64');
    const decipher=crypto.createDecipheriv('aes-256-gcm',key,sealed.subarray(0,12));
    decipher.setAuthTag(sealed.subarray(12,28));
    const plain=Buffer.concat([decipher.update(sealed.subarray(28)),decipher.final()]);
    if (plain.length>maxResult) throw new Error('BROWSER_PLAYWRIGHT_RESULT_LIMIT_EXCEEDED');
    const result=JSON.parse(plain.toString());
    if (/^BROWSER_PLAYWRIGHT_[A-Z_]+$/u.test(result.error)) throw new Error(result.error);
    if (result.schemaVersion!=='browser-playwright-result.v1' || result.targetOrigin!==origin || result.workers!==workers ||
      result.resources?.enforcement!=='cgroup-v2' || !result.report || !Array.isArray(result.artifacts))
      throw new Error('BROWSER_PLAYWRIGHT_JOB_RESULT_INVALID');
    await kube(ns,['wait','--for=condition=complete','job/'+name,'--timeout=30s'],signal);
    return result;
  } finally {
    await kube(ns,['delete','job',name,'--cascade=foreground','--wait=true','--ignore-not-found'],AbortSignal.timeout(20000));
  }
}
