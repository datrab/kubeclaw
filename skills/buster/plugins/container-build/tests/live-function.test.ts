import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { provider } from '../src/provider.js';

import { manifestProvider } from '../src/image-manifest.js';

const manifestRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'image-manifest-'));
try {
  const repository = path.join(manifestRoot, 'repository');
  const evidence = path.join(manifestRoot, 'evidence');
  const folder = path.join(repository, 'deploy');
  fs.mkdirSync(folder, { recursive: true });
  fs.mkdirSync(evidence);
  const seed = 'registry.test:5443/library/nginx:1.27-alpine@sha256:' + 'a'.repeat(64);
  const digest = 'sha256:' + 'b'.repeat(64);
  const image = { schemaVersion: 'container-image.v1', reference: 'registry.test/build@' + digest, digest };
  const manifest = path.join(folder, 'deployment.yaml');
  const original = 'spec:\n  containers:\n    - name: web\n      image: ' + seed + '\n';
  fs.writeFileSync(manifest, original);
  const bind = (value = image, artifactBytes = 65536, source = 'deploy/deployment.yaml', initial = seed) => manifestProvider().execute({
    workspace: { repository: 'repository', evidence: 'evidence' },
    configuration: { values: { manifest: source, seed: initial } },
    inputs: [{ name: 'image', kind: 'value', schemaId: 'kubeclaw.container-image@1', value }],
    limits: { artifactFiles: 1, artifactBytes },
  }, { workspaceRoot: manifestRoot });
  await assert.rejects(bind({ ...image, digest: 'sha256:' + 'c'.repeat(64) }), /BUILD_INVALID/);
  await assert.rejects(bind(image, 65536, '../deployment.yaml'), /CONFIG_INVALID/);
  await assert.rejects(bind(image, 65536, '/deploy/deployment.yaml'), /CONFIG_INVALID/);
  for (const invalid of ['registry.test/seed:latest', seed.replace('1.27-alpine', '-bad'), seed.replace('1.27-alpine', 'a'.repeat(129))]) {
    await assert.rejects(bind(image, 65536, 'deploy/deployment.yaml', invalid), /CONFIG_INVALID/);
  }
  await assert.rejects(bind(image, 10), /MANIFEST_LIMIT/);
  fs.appendFileSync(manifest, '          image: ' + seed + '\n');
  await assert.rejects(bind(), /SEED_MISMATCH/);
  fs.writeFileSync(manifest, original);
  const result = await bind();
  assert.equal(result.outcome, 'passed');
  assert.equal(result.outputs[0]!.evidenceId, result.evidenceFiles[0]!.evidenceId);
  assert.equal(fs.readFileSync(path.join(evidence, result.evidenceFiles[0]!.file), 'utf8'), original.replace(seed, image.reference));
  assert.equal(fs.readFileSync(manifest, 'utf8'), original);
  await assert.rejects(bind(), /EEXIST/);
} finally {
  fs.rmSync(manifestRoot, { recursive: true, force: true });
}

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'container-build-provider-'));
try {
  const repository = path.join(root, 'repository');
  const scratch = path.join(root, 'scratch');
  const evidence = path.join(root, 'evidence');
  for (const directory of [repository, scratch, evidence]) fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(repository, 'Dockerfile'), 'FROM scratch\n');
  const invocation: any = { attemptId: 'attempt:aaaaaaaa', moduleId: 'app', nodeId: 'build',
    workspace: { repository: 'repository', scratch: 'scratch', evidence: 'evidence' },
    configuration: { values: { buildContext: '.', definition: { type: 'dockerfile', dockerfile: 'Dockerfile' } } },
    limits: { logBytes: 1024 }, timeoutMs: 1000 };
  const guard = { workspaceRoot: root, log() {}, async invoke() {
    throw new Error('negative validation reached the capability boundary');
  } };

  assert.equal(typeof provider().execute, 'function');
  // Observe original consumer selection, then stop at the capability boundary.
  // This does not execute BuildKit or return a synthetic image result.
  const selected: any[] = [];
  const observe = { ...guard, async invoke(capability: string, request: any) {
    assert.equal(capability, 'container.build');
    selected.push(request);
    throw new Error('CONTAINER_BUILD_SELECTION_PROBE_STOP');
  } };
  await assert.rejects(() => provider().execute({ ...invocation, moduleId: 'Module / Alpha' }, observe),
    /CONTAINER_BUILD_SELECTION_PROBE_STOP/u);
  assert.equal(selected[0].payload.platform, 'linux/amd64');
  assert.equal(selected[0].payload.outputName, 'module---alpha');
  await assert.rejects(() => provider().execute({ ...invocation, moduleId: undefined, nodeId: 'Node / Beta' }, observe),
    /CONTAINER_BUILD_SELECTION_PROBE_STOP/u);
  assert.equal(selected[1].payload.outputName, 'node---beta');
  await assert.rejects(() => provider().execute({ ...invocation, configuration: { values: {
    ...invocation.configuration.values, outputName: 'selected-name', platform: 'linux/arm64',
  } } }, observe), /CONTAINER_BUILD_SELECTION_PROBE_STOP/u);
  assert.equal(selected[2].payload.outputName, 'selected-name');
  assert.equal(selected[2].payload.platform, 'linux/arm64');
  await assert.rejects(() => provider().execute({ ...invocation, configuration: { values: {
    ...invocation.configuration.values, outputName: '',
  } } }, guard), /CONTAINER_BUILD_OUTPUT_NAME_INVALID/u);
  await assert.rejects(() => provider().execute({ ...invocation, configuration: { values: {
    ...invocation.configuration.values, platform: '',
  } } }, guard), /CONTAINER_BUILD_PLATFORM_INVALID/u);
  await assert.rejects(() => provider().execute({ ...invocation,
    configuration: { values: { buildContext: '..', definition: { type: 'dockerfile', dockerfile: 'Dockerfile' } } } },
  guard), /CONTAINER_BUILD_PATH_INVALID/u);
  await assert.rejects(() => provider().execute({ ...invocation,
    configuration: { values: { buildContext: '.', definition: { type: 'template', template: 'unknown@1' } } } },
  guard), /CONTAINER_BUILD_TEMPLATE_UNKNOWN/u);
  for (const name of ['password', 'api_key', 'apiKey', 'CREDENTIAL']) {
    const protectedArgument = { ...invocation, configuration: { values: { buildContext: '.',
      definition: { type: 'dockerfile', dockerfile: 'Dockerfile', buildArgs: { [name]: 'not-allowed' } } } } };
    await assert.rejects(() => provider().execute(protectedArgument, guard), /CONTAINER_BUILD_ARGUMENT_INVALID/u);
  }
  const source = fs.readFileSync(path.join(import.meta.dirname, '../src/provider.js'), 'utf8');
  assert.match(source, /context\.invoke\('container\.build'/u);
  assert.match(source, /schemaVersion: 'container-image\.v1'/u);
  assert.match(source, /'node-static@1'/u);
  assert.doesNotMatch(source, /mock|fake|emulator/iu);
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}
console.log(JSON.stringify({ ok: true, provider: 'container-build', validation: 'real-files',
  acceptance: 'verify:test-gate:container-build-live', mocks: 0, emulators: 0 }));
