import { discardLegacyJournal } from './discard-legacy-journal.ts';
import { retentionPolicy } from './run-retention.ts';
import { fixtureDiagnosisAgent } from './fixture-diagnosis-agent.ts';
import fs from 'node:fs';
import { validateRegistryHealth } from './registry-health-access.ts';
import path from 'node:path';
import { loadPlatformConfig } from '@kubeclaw/plugin-foundation/config/platform';
import { buildRegistry } from '@kubeclaw/plugin-foundation/registry/build';
import { discoverPackages } from '@kubeclaw/plugin-foundation/registry/discovery';
import { BusterRemotePlanRuntime } from './remote-plan-runtime.ts';
import { BusterRemotePlanService, FileBusterPlanJobStore } from './remote-plan-service.ts';

function object(value: unknown, label: string): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(`BUSTER_REMOTE_CONFIG_INVALID:${label}`);
  return value as Record<string, unknown>;
}

function integer(value: unknown, label: string, minimum = 1): number {
  if (!Number.isSafeInteger(value) || (value as number) < minimum) throw new Error(`BUSTER_REMOTE_CONFIG_INVALID:${label}`);
  return value as number;
}

function optionalDatabasePolicy(value: unknown) {
  if (value === undefined) return {};
  const source = object(value, 'securityScan.databasePolicy');
  return { databasePolicy: {
    maximumVulnerabilityAgeMs: integer(source.maximumVulnerabilityAgeMs, 'securityScan.databasePolicy.maximumVulnerabilityAgeMs'),
    maximumJavaAgeMs: integer(source.maximumJavaAgeMs, 'securityScan.databasePolicy.maximumJavaAgeMs'),
    maximumDatabaseBytes: integer(source.maximumDatabaseBytes, 'securityScan.databasePolicy.maximumDatabaseBytes'),
  } };
}

function boolean(value: unknown, label: string): boolean {
  if (typeof value !== 'boolean') throw new Error(`BUSTER_REMOTE_CONFIG_INVALID:${label}`);
  return value;
}

function stringMap(value: unknown, label: string): ReadonlyMap<string, string> {
  const source = object(value, label);
  if (Object.values(source).some((item) => typeof item !== 'string' || item.length === 0)) {
    throw new Error(`BUSTER_REMOTE_CONFIG_INVALID:${label}`);
  }
  return new Map(Object.entries(source) as [string, string][]);
}

function stringArray(value: unknown, label: string): readonly string[] {
  if (!Array.isArray(value) || value.length === 0 || value.length > 32
    || value.some((item) => typeof item !== 'string' || item.length === 0)) {
    throw new Error(`BUSTER_REMOTE_CONFIG_INVALID:${label}`);
  }
  return [...value] as string[];
}

function optionalStringArray(value: unknown, label: string): readonly string[] {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.length > 32
    || value.some((item) => typeof item !== 'string' || item.length === 0)) {
    throw new Error(`BUSTER_REMOTE_CONFIG_INVALID:${label}`);
  }
  return [...value] as string[];
}

function browserExecutableMap(value: unknown, label: string): Partial<Readonly<Record<'chromium' | 'firefox' | 'webkit', string>>> {
  if (value === undefined) return {};
  const source = object(value, label);
  const allowed = new Set(['chromium', 'firefox', 'webkit']);
  if (Object.keys(source).some((name) => !allowed.has(name))) throw new Error(`BUSTER_REMOTE_CONFIG_INVALID:${label}`);
  const result: Partial<Record<'chromium' | 'firefox' | 'webkit', string>> = {};
  for (const [name, executable] of Object.entries(source)) {
    if (typeof executable !== 'string' || !path.isAbsolute(executable)) throw new Error(`BUSTER_REMOTE_CONFIG_INVALID:${label}`);
    let canonical: string;
    try { canonical = fs.realpathSync(executable); fs.accessSync(canonical, fs.constants.X_OK); }
    catch { throw new Error(`BUSTER_REMOTE_CONFIG_INVALID:${label}`); }
    result[name as 'chromium' | 'firefox' | 'webkit'] = canonical;
  }
  return result;
}

function integerArray(value: unknown, label: string, maximum: number): readonly number[] {
  if (!Array.isArray(value) || value.length === 0 || value.length > 32
    || value.some((item) => !Number.isSafeInteger(item) || Number(item) < 1 || Number(item) > maximum)) {
    throw new Error(`BUSTER_REMOTE_CONFIG_INVALID:${label}`);
  }
  return [...new Set(value.map(Number))];
}

function optionalEnvironmentSecret(source: Record<string, unknown>, field: string, environment: Readonly<Record<string, string | undefined>>): string | undefined {
  const name = source[field];
  if (name === undefined) return undefined;
  if (typeof name !== 'string' || !/^[A-Z][A-Z0-9_]*$/u.test(name)) throw new Error(`BUSTER_REMOTE_CONFIG_INVALID:${field}`);
  const value = environment[name];
  if (!value) throw new Error(`BUSTER_REMOTE_CONFIG_SECRET_MISSING:${field}`);
  return value;
}

function registryHealthConfiguration(enabled: unknown, source: Record<string, unknown> | null, username: string | undefined, password: string | undefined) {
  if (enabled !== true || !source) throw new Error('BUSTER_REGISTRY_HEALTH_CONFIG_INVALID');
  const options = { origin: String(source.registryBaseUrl),
    ...(username === undefined ? {} : { username, password: password! }) };
  validateRegistryHealth(options);
  if (new URL(options.origin).host !== source.registryReference) throw new Error('BUSTER_REGISTRY_HEALTH_ENDPOINT_MISMATCH');
  return options;
}

function scannerRegistry(source:Record<string,unknown>,environment:NodeJS.ProcessEnv,directory:string){
  if(source.registry===undefined)return {};
  const registry=object(source.registry,'securityScan.registry');
  const username=optionalEnvironmentSecret(registry,'registryUsernameEnvironmentVariable',environment);
  const password=optionalEnvironmentSecret(registry,'registryPasswordEnvironmentVariable',environment);
  if((username===undefined)!==(password===undefined))throw new Error('BUSTER_SCAN_REGISTRY_CREDENTIALS_INCOMPLETE');
  const url=new URL(String(registry.registryBaseUrl));
  if(url.username || url.password || url.search || url.hash || url.pathname!=='/' || !['https:','http:'].includes(url.protocol) || url.host!==registry.registryReference || (username!==undefined && url.protocol!=='https:'))throw new Error('BUSTER_SCAN_REGISTRY_ENDPOINT_INVALID');
  if(url.protocol==='http:')return {unsupportedHttpRegistry:url.host};
  if(username===undefined)throw new Error('BUSTER_SCAN_REGISTRY_CREDENTIALS_REQUIRED');
  return {registryAccess:{registryReference:url.host,username,password:password!,
    ...(registry.registryCaFile?{caFile:path.resolve(directory,String(registry.registryCaFile))}:{})}};
}

export function loadProductionBusterRemotePlanRuntime(
  file: string,
  environment: Readonly<Record<string, string | undefined>> = process.env,
): BusterRemotePlanRuntime {
  const canonical = fs.realpathSync(file);
  const workerRevision = environment.KUBECLAW_BUILD_REVISION;
  if (!workerRevision || !/^[a-f0-9]{40,64}$/u.test(workerRevision)) {
    throw new Error('BUSTER_REMOTE_WORKER_REVISION_INVALID');
  }
  const directory = path.dirname(canonical);
  const value = object(JSON.parse(fs.readFileSync(canonical, 'utf8')), 'root');
  if (value.schemaVersion !== 'buster-remote-plan-runtime.v1') throw new Error('BUSTER_REMOTE_CONFIG_VERSION_INVALID');
  for (const name of ['platformConfig', 'host', 'sourceAttestationPublicKeyEnvironmentVariable',
    'trustedSourceAuthority',
    'stateRoot', 'runtimeRoot', 'tarExecutable']) {
    if (typeof value[name] !== 'string' || value[name].length === 0) throw new Error(`BUSTER_REMOTE_CONFIG_INVALID:${name}`);
  }
  const trustedPeerSpiffeIds = value.trustedPeerSpiffeIds === undefined
    ? undefined : stringArray(value.trustedPeerSpiffeIds, 'trustedPeerSpiffeIds');
  let token: string | undefined;
  let tokenName: string | undefined;
  if (!trustedPeerSpiffeIds) {
    if (typeof value.tokenEnvironmentVariable !== 'string'
      || !/^[A-Z][A-Z0-9_]*$/u.test(value.tokenEnvironmentVariable)) {
      throw new Error('BUSTER_REMOTE_CONFIG_TOKEN_ENV_INVALID');
    }
    tokenName = value.tokenEnvironmentVariable;
    token = environment[tokenName];
    if (!token) throw new Error('BUSTER_REMOTE_CONFIG_TOKEN_MISSING');
  }
  const sourceKeyName = value.sourceAttestationPublicKeyEnvironmentVariable as string;
  if (!/^[A-Z][A-Z0-9_]*$/u.test(sourceKeyName) || sourceKeyName === tokenName) {
    throw new Error('BUSTER_SOURCE_ATTESTATION_ENV_INVALID');
  }
  const sourceAttestationPublicKey = environment[sourceKeyName];
  if (!sourceAttestationPublicKey) throw new Error('BUSTER_SOURCE_ATTESTATION_PUBLIC_KEY_MISSING');
  const platform = loadPlatformConfig(path.resolve(directory, value.platformConfig as string));
  const registry = buildRegistry(discoverPackages({
    installationRoots: platform.installationRoots,
    trustPolicy: {
      trustedBuiltinRoots: platform.trustedBuiltinRoots,
      allowedSourceDigests: new Map(Object.entries(platform.externalTrust.allowedSourceDigests)),
      verifiedAttestations: new Map(Object.entries(platform.externalTrust.verifiedAttestations)),
      verifierId: 'kubeclaw-platform-v2',
    },
  }));
  const records = object(value.recordLimits, 'recordLimits');
  const allowedCapabilities = new Set(Array.isArray(value.allowedCapabilities)
    && value.allowedCapabilities.every((item) => typeof item === 'string') ? value.allowedCapabilities : (() => {
      throw new Error('BUSTER_REMOTE_CONFIG_INVALID:allowedCapabilities');
    })());
  const directCommandSource = value.directCommand === undefined ? null : object(value.directCommand, 'directCommand');
  if (allowedCapabilities.has('command.execute') && !directCommandSource) {
    throw new Error('BUSTER_DIRECT_COMMAND_CONFIG_REQUIRED');
  }
  const directCommandCgroup = typeof directCommandSource?.cgroupRoot === 'string'
    && directCommandSource.cgroupRoot.length > 0 ? directCommandSource.cgroupRoot : undefined;
  const allowSampledProcessLimit = directCommandSource?.allowSampledProcessLimit === true;
  if (directCommandSource && !directCommandCgroup && !allowSampledProcessLimit) {
    throw new Error('BUSTER_DIRECT_COMMAND_ISOLATION_REQUIRED');
  }
  const containerBuildSource = value.containerBuild === undefined ? null : object(value.containerBuild, 'containerBuild');
  if (allowedCapabilities.has('container.build') && !containerBuildSource) throw new Error('BUSTER_CONTAINER_BUILD_CONFIG_REQUIRED');
  const registryUsername = containerBuildSource ? optionalEnvironmentSecret(containerBuildSource, 'registryUsernameEnvironmentVariable', environment) : undefined;
  const registryPassword = containerBuildSource ? optionalEnvironmentSecret(containerBuildSource, 'registryPasswordEnvironmentVariable', environment) : undefined;
  if ((registryUsername === undefined) !== (registryPassword === undefined)) throw new Error('BUSTER_CONTAINER_BUILD_REGISTRY_CREDENTIALS_INCOMPLETE');
  const kubernetesFixtureSource = value.kubernetesFixture === undefined ? null : object(value.kubernetesFixture, 'kubernetesFixture');
  if (allowedCapabilities.has('kubernetes.fixture') && !kubernetesFixtureSource) {
    throw new Error('BUSTER_KUBERNETES_FIXTURE_CONFIG_REQUIRED');
  }
  const tailscaleExposureSource = value.tailscaleExposure === undefined ? null : object(value.tailscaleExposure, 'tailscaleExposure');
  if (allowedCapabilities.has('kubernetes.exposure') && !tailscaleExposureSource) {
    throw new Error('BUSTER_TAILSCALE_EXPOSURE_CONFIG_REQUIRED');
  }
  const networkHttpSource = value.networkHttp === undefined ? null : object(value.networkHttp, 'networkHttp');
  if (allowedCapabilities.has('network.http') && !networkHttpSource) throw new Error('BUSTER_NETWORK_HTTP_CONFIG_REQUIRED');
  const browserAxeSource = value.browserAxe === undefined ? null : object(value.browserAxe, 'browserAxe');
  if (allowedCapabilities.has('browser.axe') && !browserAxeSource) throw new Error('BUSTER_BROWSER_AXE_CONFIG_REQUIRED');
  const browserLighthouseSource = value.browserLighthouse === undefined ? null : object(value.browserLighthouse, 'browserLighthouse');
  if (allowedCapabilities.has('browser.lighthouse') && !browserLighthouseSource) {
    throw new Error('BUSTER_BROWSER_LIGHTHOUSE_CONFIG_REQUIRED');
  }
  const browserVisualSource = value.browserVisual === undefined ? null : object(value.browserVisual, 'browserVisual');
  if (allowedCapabilities.has('browser.visual') && !browserVisualSource) throw new Error('BUSTER_BROWSER_VISUAL_CONFIG_REQUIRED');
  const browserPlaywrightSource = value.browserPlaywright === undefined ? null : object(value.browserPlaywright, 'browserPlaywright');
  if (allowedCapabilities.has('browser.playwright') && !browserPlaywrightSource) throw new Error('BUSTER_BROWSER_PLAYWRIGHT_CONFIG_REQUIRED');
  const browserPlaywrightCgroup = typeof browserPlaywrightSource?.cgroupRoot === 'string'
    && browserPlaywrightSource.cgroupRoot.length > 0 ? browserPlaywrightSource.cgroupRoot : undefined;
  const jobImage = browserPlaywrightSource?.jobImage;
  if (jobImage !== undefined && (typeof jobImage !== 'string' || !/^[a-z0-9./:_-]+@sha256:[0-9a-f]{64}$/u.test(jobImage) ||
    !kubernetesFixtureSource || browserPlaywrightCgroup)) throw new Error('BUSTER_PLAYWRIGHT_JOB_CONFIG_INVALID');
  if (browserPlaywrightSource && !jobImage && !browserPlaywrightCgroup) throw new Error('BUSTER_BROWSER_PLAYWRIGHT_CGROUP_REQUIRED');
  const securityScanSource = value.securityScan === undefined ? null : object(value.securityScan, 'securityScan');
  if (allowedCapabilities.has('security.scan') && !securityScanSource) throw new Error('BUSTER_SECURITY_SCAN_CONFIG_REQUIRED');
  const kubernetesRuntimeSecuritySource = value.kubernetesRuntimeSecurity === undefined
    ? null : object(value.kubernetesRuntimeSecurity, 'kubernetesRuntimeSecurity');
  if (allowedCapabilities.has('kubernetes.runtime-security') && !kubernetesRuntimeSecuritySource) {
    throw new Error('BUSTER_KUBERNETES_RUNTIME_SECURITY_CONFIG_REQUIRED');
  }
  const stateRoot = path.resolve(directory, value.stateRoot as string);
  if(value.discardLegacyJournal!==undefined&&typeof value.discardLegacyJournal!=='boolean')throw new Error('BUSTER_RETENTION_INVALID');
  const prepareStorage=value.discardLegacyJournal===true?async()=>{console.log(JSON.stringify({event:'buster.legacy-discard',...await discardLegacyJournal(stateRoot,{maximumRecordBytes:integer(records.maximumRecordBytes,'recordLimits.maximumRecordBytes'),maximumBytes:integer(records.maximumBytes,'recordLimits.maximumBytes'),maximumRecords:integer(records.maximumRecords,'recordLimits.maximumRecords')},new Date().toISOString())}));}:undefined;
  const service = new BusterRemotePlanService({
    store: new FileBusterPlanJobStore(stateRoot, {
      retention: retentionPolicy(value.retention),
      discardLegacyJournal: value.discardLegacyJournal===true,
      recordLimits: {
        maximumRecords: integer(records.maximumRecords, 'recordLimits.maximumRecords'),
        maximumBytes: integer(records.maximumBytes, 'recordLimits.maximumBytes'),
        maximumRecordBytes: integer(records.maximumRecordBytes, 'recordLimits.maximumRecordBytes'),
      },
      maximumArchiveBytes: integer(value.maximumArchiveBytes, 'maximumArchiveBytes'),
      maximumResultBytes: integer(value.maximumResultBytes, 'maximumResultBytes'),
      maximumResultStoreBytes: integer(value.maximumResultStoreBytes, 'maximumResultStoreBytes'),
      trustedSourceAuthority: value.trustedSourceAuthority as string,
      sourceAttestationPublicKey,
    }),
    registry,
    ...(value.dependencyReadiness === undefined ? {} : { dependencyReadiness: {
      maximumExecutionMs: integer(object(value.dependencyReadiness, 'dependencyReadiness').maximumExecutionMs, 'dependencyReadiness.maximumExecutionMs'),
      maximumOutputBytes: integer(object(value.dependencyReadiness, 'dependencyReadiness').maximumOutputBytes, 'dependencyReadiness.maximumOutputBytes'),
    } }),
    workerRevision,
    runtimeRoot: path.resolve(directory, value.runtimeRoot as string),
    tarExecutable: path.resolve(directory, value.tarExecutable as string),
    maximumExtractedBytes: integer(value.maximumExtractedBytes, 'maximumExtractedBytes'),
    maximumActiveJobs: integer(value.maximumActiveJobs ?? 2, 'maximumActiveJobs'),
    maximumQueuedJobs: integer(value.maximumQueuedJobs ?? 16, 'maximumQueuedJobs'),
    maximumConcurrentAttempts: integer(value.maximumConcurrentAttempts ?? 64, 'maximumConcurrentAttempts'),
    allowedCapabilities,
    ...(directCommandSource ? { directCommand: {
      executableCatalog: stringMap(directCommandSource.executableCatalog, 'directCommand.executableCatalog'),
      executableSearchPath: stringArray(directCommandSource.executableSearchPath, 'directCommand.executableSearchPath'),
      runtimeReadRoots: stringArray(directCommandSource.runtimeReadRoots, 'directCommand.runtimeReadRoots'),
      maximumOutputBytes: integer(directCommandSource.maximumOutputBytes, 'directCommand.maximumOutputBytes'),
      maximumExecutionMs: integer(directCommandSource.maximumExecutionMs, 'directCommand.maximumExecutionMs'),
      maximumProcesses: integer(directCommandSource.maximumProcesses, 'directCommand.maximumProcesses'),
      maximumMemoryBytes: integer(directCommandSource.maximumMemoryBytes, 'directCommand.maximumMemoryBytes'),
      maximumCpuMillis: integer(directCommandSource.maximumCpuMillis, 'directCommand.maximumCpuMillis'),
      terminationGraceMs: integer(directCommandSource.terminationGraceMs, 'directCommand.terminationGraceMs'),
      ...(directCommandCgroup ? { cgroupRoot: path.resolve(directory, directCommandCgroup) } : {}),
      ...(allowSampledProcessLimit ? { allowSampledProcessLimit: true } : {}),
    } } : {}),
    ...(containerBuildSource ? { containerBuild: {
      buildctlExecutable: path.resolve(directory, String(containerBuildSource.buildctlExecutable)),
      buildkitHost: String(containerBuildSource.buildkitHost),
      registryBaseUrl: String(containerBuildSource.registryBaseUrl),
      registryReference: String(containerBuildSource.registryReference),
      repositoryPrefix: String(containerBuildSource.repositoryPrefix),
      allowedPlatforms: stringArray(containerBuildSource.allowedPlatforms, 'containerBuild.allowedPlatforms'),
      allowedBuildArguments: optionalStringArray(containerBuildSource.allowedBuildArguments, 'containerBuild.allowedBuildArguments'),
      maximumLogBytes: integer(containerBuildSource.maximumLogBytes, 'containerBuild.maximumLogBytes'),
      maximumExecutionMs: integer(containerBuildSource.maximumExecutionMs, 'containerBuild.maximumExecutionMs'),
      maximumManifestBytes: integer(containerBuildSource.maximumManifestBytes, 'containerBuild.maximumManifestBytes'),
      ...(registryUsername !== undefined ? { registryUsername, registryPassword: registryPassword! } : {}),
    } } : {}),
    ...(kubernetesFixtureSource ? { kubernetesFixture: {
      ...(kubernetesFixtureSource.failureDiagnosis === undefined ? {} : { failureDiagnosis: fixtureDiagnosisAgent(kubernetesFixtureSource.failureDiagnosis, environment)! }),
      kubectlExecutable: path.resolve(directory, String(kubernetesFixtureSource.kubectlExecutable)),
      controllerNamespace: String(kubernetesFixtureSource.controllerNamespace),
      leaseApiGroup: String(kubernetesFixtureSource.leaseApiGroup),
      leaseApiVersion: String(kubernetesFixtureSource.leaseApiVersion),
      allowedNamespacePrefixes: stringArray(kubernetesFixtureSource.allowedNamespacePrefixes, 'kubernetesFixture.allowedNamespacePrefixes'),
      allowedRegistryPrefixes: stringArray(kubernetesFixtureSource.allowedRegistryPrefixes, 'kubernetesFixture.allowedRegistryPrefixes'),
      allowedSecretReferences: optionalStringArray(kubernetesFixtureSource.allowedSecretReferences,
        'kubernetesFixture.allowedSecretReferences'),
      allowedStorageClasses: optionalStringArray(kubernetesFixtureSource.allowedStorageClasses,
        'kubernetesFixture.allowedStorageClasses'),
      allowDefaultStorageClass: boolean(kubernetesFixtureSource.allowDefaultStorageClass,
        'kubernetesFixture.allowDefaultStorageClass'),
      maximumManifestBytes: integer(kubernetesFixtureSource.maximumManifestBytes, 'kubernetesFixture.maximumManifestBytes'),
      maximumResources: integer(kubernetesFixtureSource.maximumResources, 'kubernetesFixture.maximumResources'),
      maximumPersistentVolumeClaimBytes: integer(kubernetesFixtureSource.maximumPersistentVolumeClaimBytes,
        'kubernetesFixture.maximumPersistentVolumeClaimBytes'),
      maximumPersistentVolumeTotalBytes: integer(kubernetesFixtureSource.maximumPersistentVolumeTotalBytes,
        'kubernetesFixture.maximumPersistentVolumeTotalBytes'),
      maximumRetentionSeconds: integer(kubernetesFixtureSource.maximumRetentionSeconds, 'kubernetesFixture.maximumRetentionSeconds'),
      maximumExecutionMs: integer(kubernetesFixtureSource.maximumExecutionMs, 'kubernetesFixture.maximumExecutionMs'),
      ...(kubernetesFixtureSource.pollIntervalMs === undefined ? {} : {
        pollIntervalMs: integer(kubernetesFixtureSource.pollIntervalMs, 'kubernetesFixture.pollIntervalMs'),
      }),
    } } : {}),
    ...(tailscaleExposureSource ? { tailscaleExposure: {
      kubectlExecutable: path.resolve(directory, String(tailscaleExposureSource.kubectlExecutable)),
      controllerNamespace: String(tailscaleExposureSource.controllerNamespace),
      leaseApiGroup: String(tailscaleExposureSource.leaseApiGroup),
      leaseApiVersion: String(tailscaleExposureSource.leaseApiVersion),
      allowedNamespacePrefixes: stringArray(tailscaleExposureSource.allowedNamespacePrefixes,
        'tailscaleExposure.allowedNamespacePrefixes'),
      allowedHostSuffixes: stringArray(tailscaleExposureSource.allowedHostSuffixes,
        'tailscaleExposure.allowedHostSuffixes'),
      maximumExecutionMs: integer(tailscaleExposureSource.maximumExecutionMs,
        'tailscaleExposure.maximumExecutionMs'),
      ...(tailscaleExposureSource.pollIntervalMs === undefined ? {} : {
        pollIntervalMs: integer(tailscaleExposureSource.pollIntervalMs, 'tailscaleExposure.pollIntervalMs'),
      }),
    } } : {}),
    ...(networkHttpSource ? { networkHttp: {
      ...(networkHttpSource.registryHealth === undefined ? {} : {
        registryHealth: registryHealthConfiguration(networkHttpSource.registryHealth, containerBuildSource, registryUsername, registryPassword),
      }),
      ...(networkHttpSource.previewNamespace === undefined ? {} : {
        previewNamespace: String(networkHttpSource.previewNamespace),
      }),
      allowedOrigins: optionalStringArray(networkHttpSource.allowedOrigins, 'networkHttp.allowedOrigins'),
      allowedHostSuffixes: optionalStringArray(networkHttpSource.allowedHostSuffixes, 'networkHttp.allowedHostSuffixes'),
      allowedPorts: integerArray(networkHttpSource.allowedPorts, 'networkHttp.allowedPorts', 65_535),
      maximumResponseBytes: integer(networkHttpSource.maximumResponseBytes, 'networkHttp.maximumResponseBytes'),
      maximumExecutionMs: integer(networkHttpSource.maximumExecutionMs, 'networkHttp.maximumExecutionMs'),
      ...(networkHttpSource.maximumRequestBytes === undefined ? {} : {
        maximumRequestBytes: integer(networkHttpSource.maximumRequestBytes, 'networkHttp.maximumRequestBytes'),
      }),
      ...(networkHttpSource.allowedMethods === undefined ? {} : {
        allowedMethods: stringArray(networkHttpSource.allowedMethods, 'networkHttp.allowedMethods'),
      }),
      ...(networkHttpSource.allowedRequestHeaders === undefined ? {} : {
        allowedRequestHeaders: stringArray(networkHttpSource.allowedRequestHeaders, 'networkHttp.allowedRequestHeaders'),
      }),
      allowWebSocket: networkHttpSource.allowWebSocket === true,
    } } : {}),
    ...(browserAxeSource ? { browserAxe: {
      allowedOrigins: optionalStringArray(browserAxeSource.allowedOrigins, 'browserAxe.allowedOrigins'),
      allowedBrowsers: stringArray(browserAxeSource.allowedBrowsers, 'browserAxe.allowedBrowsers') as ('chromium' | 'firefox' | 'webkit')[],
      browserExecutables: browserExecutableMap(browserAxeSource.browserExecutables, 'browserAxe.browserExecutables'),
      maximumCombinations: integer(browserAxeSource.maximumCombinations, 'browserAxe.maximumCombinations'),
      maximumConcurrency: integer(browserAxeSource.maximumConcurrency, 'browserAxe.maximumConcurrency'),
      maximumExecutionMs: integer(browserAxeSource.maximumExecutionMs, 'browserAxe.maximumExecutionMs'),
      maximumResultBytes: integer(browserAxeSource.maximumResultBytes, 'browserAxe.maximumResultBytes'),
      maximumScreenshots: integer(browserAxeSource.maximumScreenshots, 'browserAxe.maximumScreenshots'),
      maximumScreenshotBytes: integer(browserAxeSource.maximumScreenshotBytes, 'browserAxe.maximumScreenshotBytes'),
    } } : {}),
    ...(browserLighthouseSource ? { browserLighthouse: {
      allowedOrigins: optionalStringArray(browserLighthouseSource.allowedOrigins, 'browserLighthouse.allowedOrigins'),
      chromeExecutable: browserExecutableMap({ chromium: browserLighthouseSource.chromeExecutable },
        'browserLighthouse.chromeExecutable').chromium!,
      maximumRuns: integer(browserLighthouseSource.maximumRuns, 'browserLighthouse.maximumRuns'),
      maximumExecutionMs: integer(browserLighthouseSource.maximumExecutionMs, 'browserLighthouse.maximumExecutionMs'),
      maximumResultBytes: integer(browserLighthouseSource.maximumResultBytes, 'browserLighthouse.maximumResultBytes'),
    } } : {}),
    ...(browserVisualSource ? { browserVisual: {
      allowedOrigins: optionalStringArray(browserVisualSource.allowedOrigins, 'browserVisual.allowedOrigins'),
      allowedBrowsers: stringArray(browserVisualSource.allowedBrowsers, 'browserVisual.allowedBrowsers') as ('chromium' | 'firefox' | 'webkit')[],
      browserExecutables: browserExecutableMap(browserVisualSource.browserExecutables, 'browserVisual.browserExecutables'),
      maximumCombinations: integer(browserVisualSource.maximumCombinations, 'browserVisual.maximumCombinations'),
      maximumConcurrency: integer(browserVisualSource.maximumConcurrency, 'browserVisual.maximumConcurrency'),
      maximumExecutionMs: integer(browserVisualSource.maximumExecutionMs, 'browserVisual.maximumExecutionMs'),
      maximumResultBytes: integer(browserVisualSource.maximumResultBytes, 'browserVisual.maximumResultBytes'),
      maximumScreenshotBytes: integer(browserVisualSource.maximumScreenshotBytes, 'browserVisual.maximumScreenshotBytes'),
      maximumMasksPerCombination: integer(browserVisualSource.maximumMasksPerCombination, 'browserVisual.maximumMasksPerCombination'),
    } } : {}),
    ...(browserPlaywrightSource ? { browserPlaywright: {
      allowedOrigins: optionalStringArray(browserPlaywrightSource.allowedOrigins, 'browserPlaywright.allowedOrigins'),
      allowedTargetPorts: integerArray(browserPlaywrightSource.allowedTargetPorts, 'browserPlaywright.allowedTargetPorts', 65535),
      playwrightExecutable: path.resolve(directory, String(browserPlaywrightSource.playwrightExecutable)),
      sandboxExecutable: path.resolve(directory, String(browserPlaywrightSource.sandboxExecutable)),
      runtimeNodeModules: path.resolve(directory, String(browserPlaywrightSource.runtimeNodeModules)),
      browsersPath: path.resolve(directory, String(browserPlaywrightSource.browsersPath)),
      readOnlyRoots: stringArray(browserPlaywrightSource.readOnlyRoots, 'browserPlaywright.readOnlyRoots'),
      maximumWorkers: integer(browserPlaywrightSource.maximumWorkers, 'browserPlaywright.maximumWorkers'),
      maximumExecutionMs: integer(browserPlaywrightSource.maximumExecutionMs, 'browserPlaywright.maximumExecutionMs'),
      maximumOutputBytes: integer(browserPlaywrightSource.maximumOutputBytes, 'browserPlaywright.maximumOutputBytes'),
      maximumResultBytes: integer(browserPlaywrightSource.maximumResultBytes, 'browserPlaywright.maximumResultBytes'),
      maximumArtifactBytes: integer(browserPlaywrightSource.maximumArtifactBytes, 'browserPlaywright.maximumArtifactBytes'),
      maximumArtifactFiles: integer(browserPlaywrightSource.maximumArtifactFiles, 'browserPlaywright.maximumArtifactFiles'),
      maximumProcesses: integer(browserPlaywrightSource.maximumProcesses, 'browserPlaywright.maximumProcesses'),
      maximumMemoryBytes: integer(browserPlaywrightSource.maximumMemoryBytes, 'browserPlaywright.maximumMemoryBytes'),
      maximumCpuMillis: integer(browserPlaywrightSource.maximumCpuMillis, 'browserPlaywright.maximumCpuMillis'),
      terminationGraceMs: integer(browserPlaywrightSource.terminationGraceMs, 'browserPlaywright.terminationGraceMs'),
      ...(typeof jobImage === 'string'
        ? { job: { image: jobImage, controllerNamespace: String(kubernetesFixtureSource!.controllerNamespace) } }
        : { cgroupRoot: path.resolve(directory, browserPlaywrightCgroup!) }),
      runAsUid: integer(browserPlaywrightSource.runAsUid, 'browserPlaywright.runAsUid'),
      runAsGid: integer(browserPlaywrightSource.runAsGid, 'browserPlaywright.runAsGid'),
    } } : {}),
    ...(securityScanSource ? { securityScan: {
      trivyExecutable: path.resolve(directory, String(securityScanSource.trivyExecutable)),
      allowedRegistryPrefixes: stringArray(securityScanSource.allowedRegistryPrefixes,
        'securityScan.allowedRegistryPrefixes'),
      maximumExecutionMs: integer(securityScanSource.maximumExecutionMs, 'securityScan.maximumExecutionMs'),
      maximumOutputBytes: integer(securityScanSource.maximumOutputBytes, 'securityScan.maximumOutputBytes'),
      cacheDirectory: path.resolve(directory, String(securityScanSource.cacheDirectory)),
      ...optionalDatabasePolicy(securityScanSource.databasePolicy),
      ...scannerRegistry(securityScanSource,environment,directory),
    } } : {}),
    ...(kubernetesRuntimeSecuritySource ? { kubernetesRuntimeSecurity: {
      kubectlExecutable: path.resolve(directory, String(kubernetesRuntimeSecuritySource.kubectlExecutable)),
      controllerNamespace: String(kubernetesRuntimeSecuritySource.controllerNamespace),
      leaseApiGroup: String(kubernetesRuntimeSecuritySource.leaseApiGroup),
      allowedNamespacePrefixes: stringArray(kubernetesRuntimeSecuritySource.allowedNamespacePrefixes,
        'kubernetesRuntimeSecurity.allowedNamespacePrefixes'),
      maximumExecutionMs: integer(kubernetesRuntimeSecuritySource.maximumExecutionMs,
        'kubernetesRuntimeSecurity.maximumExecutionMs'),
      maximumOutputBytes: integer(kubernetesRuntimeSecuritySource.maximumOutputBytes,
        'kubernetesRuntimeSecurity.maximumOutputBytes'),
      maximumObservationAgeMs: integer(kubernetesRuntimeSecuritySource.maximumObservationAgeMs,
        'kubernetesRuntimeSecurity.maximumObservationAgeMs'),
      ...(kubernetesRuntimeSecuritySource.pollIntervalMs === undefined ? {} : {
        pollIntervalMs: integer(kubernetesRuntimeSecuritySource.pollIntervalMs,
          'kubernetesRuntimeSecurity.pollIntervalMs'),
      }),
    } } : {}),
  });
  const tlsSource = value.tls === undefined ? null : object(value.tls, 'tls');
  const tls = tlsSource ? {
    key: fs.readFileSync(fs.realpathSync(path.resolve(directory, String(tlsSource.keyPath)))),
    cert: fs.readFileSync(fs.realpathSync(path.resolve(directory, String(tlsSource.certificatePath)))),
  } : undefined;
  const host = value.host as string;
  return new BusterRemotePlanRuntime({
    ...(prepareStorage?{prepareStorage}:{}),
    service,
    host,
    port: integer(value.port, 'port', 0),
    ...(trustedPeerSpiffeIds ? { trustedPeerSpiffeIds } : { token: token! }),
    maximumRequestBytes: integer(value.maximumRequestBytes, 'maximumRequestBytes'),
    maximumResponseBytes: integer(value.maximumResponseBytes, 'maximumResponseBytes'),
    maximumResultBytes: integer(value.maximumResultBytes, 'maximumResultBytes'),
    shutdownTimeoutMs: integer(value.shutdownTimeoutMs, 'shutdownTimeoutMs'),
    ...(tls ? { tls } : {}),
  });
}
