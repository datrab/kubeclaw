// Adoption definitions for independently synchronized identity and storage services.
export function platformServices(versions, repository) {
  const server = 'https://kubernetes.default.svc';
  const spiffe = 'https://spiffe.github.io/helm-charts-hardened/';
  const smb = 'https://kubernetes-csi.github.io/csi-driver-smb';
  const project = (name, repo, namespaces, clusterResources) => ({
    apiVersion: 'argoproj.io/v1alpha1', kind: 'AppProject',
    metadata: { name, namespace: 'argocd', annotations: { 'argocd.argoproj.io/sync-wave': '-1' } },
    spec: {
      description: 'Existing platform services; manual sync, no automatic pruning.',
      sourceRepos: [repository, repo],
      destinations: namespaces.map(namespace => ({ server, namespace })),
      clusterResourceWhitelist: clusterResources.map(([group, kind]) => ({ group, kind })),
      namespaceResourceWhitelist: [{ group: '*', kind: '*' }],
    },
  });
  const rbac = [['rbac.authorization.k8s.io', 'ClusterRole'], ['rbac.authorization.k8s.io', 'ClusterRoleBinding']];
  const identity = project('identity', spiffe, ['spire-server', 'spire-system'], [...rbac,
    ['', 'Namespace'], ['apiextensions.k8s.io', 'CustomResourceDefinition'],
    ['storage.k8s.io', 'CSIDriver'], ['spire.spiffe.io', 'ClusterSPIFFEID'],
    ['admissionregistration.k8s.io', 'ValidatingWebhookConfiguration'],
  ]);
  const storage = project('storage-drivers', smb, ['kube-system'], [...rbac, ['storage.k8s.io', 'CSIDriver']]);
  const applications = [
    ['spire-crds', 'identity', spiffe, 'spire-server'],
    ['spire', 'identity', spiffe, 'spire-server'],
    ['csi-driver-smb', 'storage-drivers', smb, 'kube-system'],
  ].map(([name, projectName, repoURL, namespace]) => ({
    apiVersion: 'argoproj.io/v1alpha1', kind: 'Application',
    metadata: { name, namespace: 'argocd' },
    spec: {
      project: projectName,
      sources: [
        { repoURL, chart: name, targetRevision: versions.platformCharts[name].version,
          helm: { releaseName: name, skipTests: true, valueFiles: [`$values/gitops/platform/values/${name}.yaml`] } },
        { repoURL: repository, targetRevision: 'main', ref: 'values' },
      ],
      destination: { server, namespace },
      syncPolicy: { syncOptions: ['FailOnSharedResource=true', 'ServerSideApply=true'] },
    },
  }));
  const spire = applications.find(app => app.metadata.name === 'spire');
  // Let the API server compare its associative webhook list and defaulted fields.
  spire.metadata.annotations = { 'argocd.argoproj.io/compare-options': 'ServerSideDiff=true' };
  // Adoption only: the existing webhook must already have a CA and Fail policies.
  // The chart emits Ignore for one webhook even with hooks disabled. Preserve
  // live admission enforcement instead of reapplying that bootstrap default.
  spire.spec.ignoreDifferences = [{
    group: 'admissionregistration.k8s.io', kind: 'ValidatingWebhookConfiguration',
    name: 'spire-server-spire-controller-manager-webhook',
    jqPathExpressions: ['.webhooks[]?.clientConfig.caBundle', '.webhooks[]?.failurePolicy'],
  }, {
    group: 'apps', kind: 'StatefulSet', name: 'spire-server', namespace: 'spire-server',
    // API-added TypeMeta only; keep PVC metadata and the entire storage spec visible.
    jqPathExpressions: ['.spec.volumeClaimTemplates[]?.apiVersion', '.spec.volumeClaimTemplates[]?.kind'],
  }];
  spire.spec.syncPolicy.syncOptions.push('RespectIgnoreDifferences=true');
  const litellm = {
    apiVersion: 'argoproj.io/v1alpha1', kind: 'Application',
    metadata: { name: 'litellm', namespace: 'argocd' },
    spec: {
      project: 'infra',
      source: { repoURL: repository, targetRevision: 'main', path: 'gitops/platform/litellm', directory: { recurse: false } },
      destination: { server, namespace: 'kubeclaw' },
      syncPolicy: { syncOptions: ['FailOnSharedResource=true'] },
    },
  };
  const novaArgoAccess = {
    apiVersion: 'argoproj.io/v1alpha1', kind: 'Application',
    metadata: {name: 'nova-argocd-access', namespace: 'argocd'},
    spec: {
      project: 'infra',
      source: {repoURL: repository, targetRevision: 'main', path: 'gitops/platform/nova-argocd-access', directory: {include: 'resources.yaml'}},
      destination: {server, namespace: 'kubeclaw'},
      // This new, narrowly scoped network path is explicitly authorized for auto-setup.
      syncPolicy: {automated: {prune: false, selfHeal: true, allowEmpty: false},
        syncOptions: ['FailOnSharedResource=true', 'RespectIgnoreDifferences=true']},
      // Only the operator's CNAME target is mutable; keep target annotation and ports reviewed.
      ignoreDifferences: [{group: '', kind: 'Service', name: 'nova-argocd-egress', namespace: 'kubeclaw', jsonPointers: ['/spec/externalName']}],
    },
  };
  const familyclawRepository = {
    apiVersion: 'argoproj.io/v1alpha1', kind: 'Application',
    metadata: {name: 'familyclaw-repository', namespace: 'argocd'},
    spec: {
      project: 'infra',
      source: {repoURL: repository, targetRevision: 'main', path: 'gitops/platform/familyclaw-repository'},
      destination: {server, namespace: 'argocd'},
      // Prune superseded bootstrap Jobs/ConfigMaps after the replacement runs;
      // the repository Secret itself has Prune=false and Delete=false.
      syncPolicy: {automated: {prune: true, selfHeal: true, allowEmpty: false},
        syncOptions: ['FailOnSharedResource=true', 'RespectIgnoreDifferences=true', 'PruneLast=true']},
      ignoreDifferences: [{group: '', kind: 'Secret', name: 'familyclaw-repository', namespace: 'argocd', jsonPointers: ['/data']}],
    },
  };
  const familyclawInitializationProject = project('familyclaw-initialization', repository,
    ['argocd', 'kubeclaw-ops', 'familyclaw'], [['', 'Namespace']]);
  familyclawInitializationProject.spec.sourceRepos = [repository];
  familyclawInitializationProject.spec.namespaceResourceWhitelist = [
    ['', 'ConfigMap'], ['', 'ServiceAccount'], ['rbac.authorization.k8s.io', 'Role'],
    ['rbac.authorization.k8s.io', 'RoleBinding'], ['batch', 'Job'],
  ].map(([group, kind]) => ({group, kind}));
  const familyclawInitialization = {
    apiVersion: 'argoproj.io/v1alpha1', kind: 'Application',
    metadata: {name: 'familyclaw-initialization', namespace: 'argocd'},
    spec: {
      project: 'familyclaw-initialization',
      source: {repoURL: repository, targetRevision: 'main', path: 'gitops/platform/familyclaw-initialization'},
      destination: {server, namespace: 'argocd'},
      syncPolicy: {automated: {prune: true, selfHeal: true, allowEmpty: false}, retry: {limit: 0},
        syncOptions: ['FailOnSharedResource=true', 'PruneLast=true']},
    },
  };
  // Register only the manual parent. Its pinned directory contains Application definitions.
  const privateSource = 'https://github.com/datrab/platform-infra.git';
  const registrationProject = {
    apiVersion: 'argoproj.io/v1alpha1', kind: 'AppProject',
    metadata: {name: 'ps-registration', namespace: 'argocd', annotations: {'argocd.argoproj.io/sync-wave': '-1'}},
    spec: {
      sourceRepos: [privateSource],
      destinations: [{server, namespace: 'argocd'}],
      clusterResourceBlacklist: [{group: '*', kind: '*'}],
      namespaceResourceWhitelist: [{group: 'argoproj.io', kind: 'Application'}],
    },
  };
  const secretManagement = {
    apiVersion: 'argoproj.io/v1alpha1', kind: 'Application',
    metadata: {name: 'secret-management', namespace: 'argocd'},
    spec: {
      project: registrationProject.metadata.name,
      source: {
        repoURL: privateSource,
        targetRevision: 'b495533259312e32fd0fb06d560f14ad492bde22',
        path: 'gitops/secret-management',
        directory: {recurse: false, include: 'applications.yaml'},
      },
      destination: {server, namespace: 'argocd'},
      syncPolicy: {syncOptions: ['FailOnSharedResource=true', 'Prune=false']},
    },
  };
  // A manual, pinned bootstrap. Keep cluster permissions out of infra and ps-registration.
  const admission = ['store', 'sync', 'generator', 'runtime'].map(s => 'platform-tunnel-' + s);
  const namespaces = ['platform-secrets', 'platform-eso', 'platform-tunnel'];
  const named = (group, kind, names) => names.map(name => ({group, kind, name}));
  const foundationProject = {
    apiVersion: 'argoproj.io/v1alpha1', kind: 'AppProject',
    metadata: {name: 'ps-foundation', namespace: 'argocd', annotations: {'argocd.argoproj.io/sync-wave': '-1'}},
    spec: {
      sourceRepos: [privateSource],
      destinations: namespaces.map(namespace => ({server, namespace})),
      namespaceResourceWhitelist: [{group: 'networking.k8s.io', kind: 'NetworkPolicy'}],
      clusterResourceWhitelist: [
        ...named('', 'Namespace', namespaces),
        ...named('storage.k8s.io', 'StorageClass', ['platform-secrets-retain']),
        ...named('rbac.authorization.k8s.io', 'ClusterRole', ['platform-bao-reviewer']),
        ...named('rbac.authorization.k8s.io', 'ClusterRoleBinding', ['platform-bao-reviewer']),
        ...named('apiextensions.k8s.io', 'CustomResourceDefinition', [
          'externalsecrets.external-secrets.io', 'secretstores.external-secrets.io',
          'generatorstates.generators.external-secrets.io',
        ]),
        ...named('admissionregistration.k8s.io', 'ValidatingAdmissionPolicy', admission),
        ...named('admissionregistration.k8s.io', 'ValidatingAdmissionPolicyBinding', admission),
      ],
    },
  };
  const foundation = {
    apiVersion: 'argoproj.io/v1alpha1', kind: 'Application',
    metadata: {name: 'secret-foundation', namespace: 'argocd'},
    spec: {
      project: foundationProject.metadata.name,
      source: {
        repoURL: privateSource,
        targetRevision: 'd93d3b30788b0a9f4e49ace50615d44ec16b895e',
        path: 'gitops/secret-foundation',
        directory: {recurse: false, include: '*.yaml'},
      },
      destination: {server, namespace: 'platform-secrets'},
      syncPolicy: {syncOptions: ['FailOnSharedResource=true', 'Prune=false']},
    },
  };
  // Register only. Operators independently approve access, network and runtime.
  const bridgeProject = {
    apiVersion:'argoproj.io/v1alpha1', kind:'AppProject',
    metadata:{name:'ps-bridge', namespace:'argocd', annotations:{'argocd.argoproj.io/sync-wave':'-1'}},
    spec:{
      sourceRepos:[privateSource], destinations:[{server,namespace:'platform-tunnel'}],
      clusterResourceBlacklist:[{group:'*',kind:'*'}],
      namespaceResourceWhitelist:[
        {group:'',kind:'ServiceAccount'}, {group:'',kind:'ConfigMap'}, {group:'apps',kind:'Deployment'},
        {group:'rbac.authorization.k8s.io',kind:'Role'}, {group:'rbac.authorization.k8s.io',kind:'RoleBinding'},
      ],
    },
  };
  const linkProject = {
    apiVersion:'argoproj.io/v1alpha1', kind:'AppProject',
    metadata:{name:'ps-ops-link',namespace:'argocd',annotations:{'argocd.argoproj.io/sync-wave':'-1'}},
    spec:{
      sourceRepos:[privateSource], destinations:[{server,namespace:'kubeclaw-ops'}],
      clusterResourceBlacklist:[{group:'*',kind:'*'}],
      namespaceResourceWhitelist:[
        {group:'networking.k8s.io',kind:'NetworkPolicy'},
        {group:'rbac.authorization.k8s.io',kind:'Role'},
        {group:'rbac.authorization.k8s.io',kind:'RoleBinding'},
      ],
    },
  };
  const readerRevision = '46c85015e47b5e5c3b9e1a9537d7d1edd101fe4a';
  const bridgeApps = ['access','network','runtime','link'].map(part => ({
    apiVersion:'argoproj.io/v1alpha1',kind:'Application',
    metadata:{name:'ops-bridge-'+part,namespace:'argocd'},
    spec:{
      project:part==='link'?'ps-ops-link':part==='network'?'ps-bao':'ps-bridge',
      source:{repoURL:privateSource,targetRevision:part==='runtime'?'1452a9111fdd3d9a8b2d952f6681e40d20730515':part==='link'?readerRevision:'835e9d50e8777bab7f1e2b192f9d3cecbddccd5b',
        path:'bridge',directory:{recurse:false,include:part+'.yaml'}},
      destination:{server,namespace:part==='link'?'kubeclaw-ops':part==='network'?'platform-secrets':'platform-tunnel'},
      syncPolicy:{syncOptions:['FailOnSharedResource=true','Prune=false']},
    },
  }));
  // The platform owns the namespace, network policies and worker identities.
  const workerName = 'kubeclaw-v2-poc';
  const workerRepo = 'https://github.com/datrab/kubeclaw-v2.git';
  const workerDestination = {namespace: workerName, server};
  const workerProject = {
    apiVersion: 'argoproj.io/v1alpha1', kind: 'AppProject',
    metadata: {name: workerName, namespace: 'argocd', annotations: {'argocd.argoproj.io/sync-wave': '-1'}},
    spec: {
      sourceRepos: [workerRepo], destinations: [workerDestination],
      clusterResourceBlacklist: [{group: '*', kind: '*'}],
      namespaceResourceWhitelist: [{group: 'batch', kind: 'Job'}, {group: '', kind: 'ConfigMap'}],
    },
  };
  const workerApp = {
    apiVersion: 'argoproj.io/v1alpha1', kind: 'Application',
    metadata: {name: workerName, namespace: 'argocd'},
    spec: {
      project: workerName,
      source: {repoURL: workerRepo, targetRevision: 'main', path: 'deploy/poc'},
      destination: workerDestination,
      syncPolicy: {syncOptions: ['FailOnSharedResource=true']},
    },
  };
  return [workerProject, workerApp, bridgeProject, linkProject, ...bridgeApps, identity, storage, ...applications, litellm, novaArgoAccess, familyclawRepository,
    familyclawInitializationProject, familyclawInitialization, registrationProject, secretManagement, foundationProject, foundation];
}
