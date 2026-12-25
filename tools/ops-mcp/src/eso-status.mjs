// Fixed categories only. No log text, provider bodies, field names, IDs or caller-controlled query.
const controller = 'platform-eso-external-secrets';
const scope = '/api/v1/namespaces/platform-eso/pods';
const selector = 'app.kubernetes.io/instance=platform-eso,app.kubernetes.io/name=external-secrets';
export function classify(line) {
  let e;
  try { e = JSON.parse(line); } catch { return; }
  if (e?.controllerKind !== 'ExternalSecret' || e.namespace !== 'platform-tunnel' ||
      e.name !== 'openai-mcp-tunnel' || typeof e.error !== 'string') return;
  const message = e.error;
  if (/cannot find secret data for key:/i.test(message)) return 'FIELD_MISSING';
  if (/x509:|tls:|certificate signed/i.test(message)) return 'TLS_ERROR';
  if (/permission denied|forbidden|code: 403/i.test(message)) return 'ACCESS_DENIED';
  if (/secret not found|no secret exists|code: 404/i.test(message)) return 'NOT_FOUND';
  if (/context deadline exceeded|connection refused|timeout/i.test(message)) return 'UNREACHABLE';
  return 'OTHER_ERROR';
}
export async function esoStatus(get) {
  try {
    const {items} = await get(scope+'?'+new URLSearchParams({labelSelector:selector,limit:'10'}));
    const pod = items.filter(p => p.status?.phase==='Running' && !p.metadata.deletionTimestamp &&
      p.metadata.labels?.['app.kubernetes.io/name']==='external-secrets' &&
      p.metadata.labels?.['app.kubernetes.io/instance']==='platform-eso' &&
      p.spec?.serviceAccountName==='platform-eso' &&
      p.spec.containers?.some(c=>c.name==='external-secrets') &&
      /^platform-eso-external-secrets-[a-z0-9]+-[a-z0-9]+$/.test(p.metadata.name) &&
      p.metadata.ownerReferences?.some(r=>r.controller && r.kind==='ReplicaSet' &&
        r.name===p.metadata.name.slice(0,p.metadata.name.lastIndexOf('-')) && r.name.startsWith(controller+'-')))
      .sort((a,b)=>Date.parse(b.metadata.creationTimestamp)-Date.parse(a.metadata.creationTimestamp))[0];
    if (!pod) return {state:'NO_CONTROLLER'};
    const logs = await get(scope+'/'+pod.metadata.name+'/log?container=external-secrets&tailLines=500&limitBytes=262144&sinceSeconds=900',{asText:true});
    for (const line of logs.split('\n').reverse()) {
      const state=classify(line);
      if (state) return {state,source:'recent_controller_error',windowSeconds:900};
    }
    return {state:'NO_MATCHING_EVENT'};
  } catch { return {state:'DIAGNOSTICS_UNAVAILABLE'}; }
}
