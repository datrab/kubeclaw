import { canonicalJson, readBoundArtifact, sha256Text, type PluginInvocationContext } from '@kubeclaw/plugin-sdk';
import { parseGateDecision } from '@kubeclaw/pipeline-test-gate-contract/gate-decision';
import { assertCoverageDecision, coveragePassed, coverageReviewPrefixes, coverageReviewRequirements, validatePipelineTestGateContract,
  type GateCoverageV1 } from '@kubeclaw/pipeline-test-gate-contract';
import type { ReviewStageInput } from './review-stage-input.ts';
import { reviewEvidenceJson } from './review-evidence-encoding.ts';

export function assertReviewCoverage(input: ReviewStageInput): GateCoverageV1 | undefined {
  const evidence = input.evidence.filter(item => item.kind === 'gate-coverage');
  if (!evidence.length) return;
  if (evidence.length !== 1) throw new Error('REVIEW_COVERAGE_AMBIGUOUS');
  const item = evidence[0]!;
  const parsed: unknown = JSON.parse(item.content);
  validatePipelineTestGateContract('gateCoverage', parsed);
  const coverage = parsed as GateCoverageV1;
  if (item.digest !== sha256Text(reviewEvidenceJson(coverage, item.encoding))) throw new Error('REVIEW_COVERAGE_DIGEST_MISMATCH');
  if (coverage.kind === 'cumulative' && input.revisions.base !== coverage.baseRevision) throw new Error('REVIEW_COVERAGE_BASE_MISMATCH');
  if (canonicalJson(input.requirements) !== canonicalJson(coverageReviewRequirements(coverage))
    || canonicalJson(input.scope.allowedPrefixes) !== canonicalJson(coverageReviewPrefixes(coverage))) throw new Error('REVIEW_COVERAGE_SCOPE_MISMATCH');
  return coverage;
}

// Only the upstream stage can supply a decision. A declaration is never proof.
export async function bindReviewGate(input: ReviewStageInput, context: PluginInvocationContext): Promise<ReviewStageInput> {
  const requests = input.evidence.filter(item => item.kind === 'gate-result-request');
  if (input.evidence.some(item => item.kind === 'verified-gate-result')) throw new Error('REVIEW_GATE_RESERVED');
  if (!requests.length) return input;
  const coverage = assertReviewCoverage(input);
  const stageId: unknown = JSON.parse(requests[0]!.content);
  if (!coverage || !input.revisions.head || requests.length !== 1 || typeof stageId !== 'string' || !stageId) {
    throw new Error('REVIEW_GATE_REQUEST_INVALID');
  }
  const runId = context.contract.lease.attempt.runId;
  const candidates = context.contract.artifacts.filter(ref => ref.namespace === 'kubeclaw.buster-quality-gate'
    && ref.producer.runId === runId && ref.producer.stageId === stageId);
  const latest = Math.max(...candidates.map(ref => ref.producer.attemptNumber));
  const refs = candidates.filter(ref => ref.producer.attemptNumber === latest && ref.artifactId.includes(':decision:'));
  if (refs.length !== 1) throw new Error('REVIEW_GATE_DECISION_MISSING_OR_AMBIGUOUS');
  const decision = parseGateDecision(await readBoundArtifact(refs[0]!, context));
  assertCoverageDecision(decision, coverage, input.revisions.head, stageId);
  if (decision.runId !== runId || decision.state !== 'passed' || !coveragePassed(decision.coverage!)) {
    throw new Error('REVIEW_GATE_NOT_PASSED');
  }
  const content = canonicalJson({ runId, stageId, sourceRevision: input.revisions.head,
    decisionDigest: decision.decisionDigest, resultDigest: decision.resultDigest,
    state: decision.state, checks: decision.coverage!.checks, nodes: decision.nodes });
  return { ...input, evidence: input.evidence.map(item => item.kind === 'gate-result-request'
    ? { kind: 'verified-gate-result', digest: sha256Text(content), content } : item) };
}
