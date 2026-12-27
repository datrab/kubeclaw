import { readFileSync } from 'node:fs';

const program = readFileSync(new URL('./nova-command.txt', import.meta.url), 'utf8');
export const actions = ['preflight','prepare','start','status','stop','resume','recover','evidence'];
const states = ['preparing','candidate','blocked_bundle','blocked_source','blocked_dependencies','blocked_configuration','blocked_project','blocked_validation','unprepared','prepared','starting','running','resuming','recovering','waiting','blocked','failed','succeeded','cancelled','unknown','stop_requested','busy','invalid','unavailable'];
export async function callNova({action,run,repository,revision},list,exec,signal) {
  if (!actions.includes(action) || typeof run!=='string' || !/^ops-test-[a-z0-9][a-z0-9-]{0,39}$/.test(run)) throw Error('NOVA_ARGUMENT');
  if (action==='prepare'
      ? typeof repository!=='string' || !/^[a-zA-Z0-9-]{1,39}\/[a-zA-Z0-9_.-]{1,100}$/.test(repository)
        || typeof revision!=='string' || !/^[a-f0-9]{40}$/.test(revision)
      : repository!==undefined || revision!==undefined) throw Error('NOVA_ARGUMENT');
  const page=await list('/api/v1/namespaces/kubeclaw/pods',{maxPages:1,pageSize:8,
    params:{labelSelector:'app.kubernetes.io/instance=agent-nova,app.kubernetes.io/name=kubeclaw'}});
  const ready=page.items.filter(p=>p.metadata?.labels?.['app.kubernetes.io/instance']==='agent-nova'
    && p.metadata.labels['app.kubernetes.io/name']==='kubeclaw'
    && /^agent-nova-[a-z0-9]+-[a-z0-9]+$/.test(p.metadata.name)
    && p.metadata.namespace==='kubeclaw' && !p.metadata.deletionTimestamp
    && p.metadata.ownerReferences?.some(o=>o.controller && o.kind==='ReplicaSet' && o.name===p.metadata.name.slice(0,p.metadata.name.lastIndexOf('-')))
    && p.status?.conditions?.some(c=>c.type==='Ready' && c.status==='True'));
  if(page.partial || ready.length!==1) throw Error('NOVA_TARGET_UNAVAILABLE');
  const result=await exec({namespace:'kubeclaw',pod:ready[0].metadata.name,container:'kubeclaw',
    command:['node','--input-type=module','--eval',program,'--',action,run,...(action==='prepare'?[repository,revision]:[])],timeoutSeconds:10,maxOutputBytes:action==='preflight'?65536:4096},signal);
  let value;
  try { value=JSON.parse(result.stdout); } catch { throw Error('NOVA_RESPONSE_UNKNOWN'); }
  if(result.exitCode!==0 || !(states.includes(value?.state)||(action==='preflight'&&value?.state==='ready'))) throw Error('NOVA_RESPONSE_UNKNOWN');
  const output={run,state:value.state};
  if(action==='preflight'){
    const checks={};
    for(const key of ['gh','auth','https','providers','gatewayRoot']){
      if(typeof value.checks?.[key]!=='boolean')throw Error('NOVA_RESPONSE_UNKNOWN');
      checks[key]=value.checks[key];
    }
    const state=Object.values(checks).every(Boolean)?'ready':'blocked';
    if(value.state!==state)throw Error('NOVA_RESPONSE_UNKNOWN');
    const probes={};
    for (const key of ['gh','auth','https']){
      const p=value.probes?.[key];
      if (!p || typeof p.stdout!=='string' || typeof p.stderr!=='string' || !Array.isArray(p.command)
          || (p.exitCode!==null && !Number.isInteger(p.exitCode)) || checks[key]!==(p.exitCode===0))
        throw Error('NOVA_RESPONSE_UNKNOWN');
      const {command,exitCode,stdout,stderr,signal,error}=p;
      probes[key]={command,exitCode,stdout,stderr,signal,error};
    }
    return {run,state,checks,probes,pod:ready[0].metadata.name};
  }
  if(action==='evidence' && value.evidence){
    output.evidence={};
    for(const key of ['source','observed','missing','unexpected','duplicates','changed']){
      const n=value.evidence[key];
      if(!Number.isSafeInteger(n)||n<0||n>10000000) throw Error('NOVA_EVIDENCE_INVALID');
      output.evidence[key]=n;
    }
  }
  return output;
}
