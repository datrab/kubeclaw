// Status metadata only. Never copy manifest bodies, messages or sync results.
export function argoReview(app) {
  const resources = app?.status?.resources;
  if (!Array.isArray(resources)) return { available: false };
  const relevant = resources.filter(r => r && (
    r.status === 'OutOfSync' || r.requiresPruning === true ||
    ['Progressing', 'Missing', 'Degraded', 'Unknown'].includes(r.health?.status)
  ));
  return {
    available: true, count: relevant.length, truncated: relevant.length > 20,
    resources: relevant.slice(0, 20).map(r => ({
      kind: r.kind, group: r.group, namespace: r.namespace,
      name: r.kind === 'Secret' ? null : r.name,
      sync: r.status, health: r.health?.status, requiresPruning: r.requiresPruning === true,
    })),
  };
}

// A missing controller does not prove a workload is safe to remove.
export function podOwner(pod) {
  const owner = pod?.metadata?.ownerReferences?.find(ref => ref.controller === true);
  return owner ? { kind: owner.kind, name: owner.name } : null;
}
