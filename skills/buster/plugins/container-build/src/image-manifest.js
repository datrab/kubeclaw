import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const imagePattern = /^[a-z0-9.-]+(?::[0-9]{1,5})?\/[a-z0-9]+(?:[._/-][a-z0-9]+)*(?::[A-Za-z0-9_][A-Za-z0-9_.-]{0,127})?@(sha256:[a-f0-9]{64})$/u;
const mediaType = 'application/vnd.kubeclaw.checked-kubernetes-yaml';

function directory(root, relative) {
  const resolved = path.resolve(root, relative);
  if (!resolved.startsWith(root + path.sep) || fs.realpathSync(resolved) !== resolved || !fs.statSync(resolved).isDirectory()) {
    throw new Error('IMAGE_MANIFEST_DIRECTORY_INVALID');
  }
  return resolved;
}

// Bind one unquoted image scalar. Kubernetes parsing and policy remain downstream.
// Emit a new artifact. Source bytes and the checked artifact are never edited.
export function manifestProvider() {
  return {
    async execute(invocation, context) {
      const { manifest, seed } = invocation.configuration.values;
      if (typeof manifest !== 'string' || manifest.length > 512 ||
          !/^(?:[a-zA-Z0-9_-][a-zA-Z0-9_.-]*\/)*[a-zA-Z0-9_-][a-zA-Z0-9_.-]*\.ya?ml$/u.test(manifest) ||
          typeof seed !== 'string' || !imagePattern.test(seed)) throw new Error('IMAGE_MANIFEST_CONFIG_INVALID');
      const [input] = invocation.inputs;
      const image = input?.value;
      if (invocation.inputs.length !== 1 || input?.name !== 'image' || input.kind !== 'value'
          || input.schemaId !== 'kubeclaw.container-image@1' || image?.schemaVersion !== 'container-image.v1'
          || typeof image.reference !== 'string' || typeof image.digest !== 'string'
          || imagePattern.exec(image.reference)?.[1] !== image.digest) throw new Error('IMAGE_MANIFEST_BUILD_INVALID');
      const root = fs.realpathSync(context.workspaceRoot);
      const repository = directory(root, invocation.workspace.repository);
      const evidence = directory(root, invocation.workspace.evidence);
      const source = path.join(repository, manifest);
      if (fs.realpathSync(source) !== source) throw new Error('IMAGE_MANIFEST_PATH_INVALID');
      const stat = fs.statSync(source);
      if (!stat.isFile() || stat.size > 65536) throw new Error('IMAGE_MANIFEST_SIZE_INVALID');
      const text = fs.readFileSync(source, 'utf8');
      const images = [...text.matchAll(/^([ \t]*(?:-[ \t]+)?image:[ \t]*)([^\r\n]*)/gmu)];
      const target = images[0];
      if (images.length !== 1 || !target || target[2].trimEnd() !== seed) throw new Error('IMAGE_MANIFEST_SEED_MISMATCH');
      const start = target.index + target[1].length;
      const content = text.slice(0, start) + image.reference + text.slice(start + seed.length);
      const size = Buffer.byteLength(content);
      if (!(invocation.limits.artifactFiles >= 1 && invocation.limits.artifactBytes >= size)) throw new Error('IMAGE_MANIFEST_LIMIT');
      const file = 'checked-deployment.yaml';
      fs.writeFileSync(path.join(evidence, file), content, { flag: 'wx', mode: 0o600 });
      const schemaId = 'kubeclaw.image-manifest-details.v1';
      return {
        schemaVersion: 'provider-result.v1', outcome: 'passed', summary: 'Bound deployment manifest to the verified build output.',
        counts: { total: 1, passed: 1, failed: 0, skipped: 0 }, findings: [], metrics: [], reports: [],
        evidenceFiles: [{ evidenceId: 'checked-manifest', type: 'artifact', file, mediaType }],
        outputs: [{ name: 'artifact-1', kind: 'artifact', evidenceId: 'checked-manifest' }],
        exitCode: null, signal: null,
        providerDetails: { schemaId, schemaDigest: 'sha256:' + crypto.createHash('sha256').update(schemaId).digest('hex'),
          values: { imageDigest: image.digest, manifestDigest: 'sha256:' + crypto.createHash('sha256').update(content).digest('hex') } },
      };
    },
  };
}
