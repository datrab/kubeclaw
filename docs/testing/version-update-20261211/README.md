# Supported version refresh — 2026-12-11

Status: qualified source; publication and live rollout tracked separately in PR #88
Owner: Kubeclaw runtime maintainers
Last verified: 2026-12-11

Familyclaw was delivered first in datrab/Familyclaw#37 (merged 64d400a). This is the separate Kubeclaw refresh in #88. The executable/configuration source under test is 0b5254e7d753ce59e431cf3df3427ad48a6c1770. Later evidence-only commits do not change these inputs.

## Selected changes

- OpenClaw 2026.12.8; Codex 0.177.1; owned Node 26.15.0 LTS; official immutable base references. OpenClaw's own embedded Node remains its upstream choice, not the owned Node toolchain.
- BuildKit 0.35.2 (image and verified source module locks), GitHub CLI 2.107.0 (real source closure), runtime kubectl 1.35.12 with a schema repository commit actually containing the matching strict Deployment schema, Renovate 45.28.5, Ruff 0.17.7 and Semgrep 1.189.0 hash locks.
- Alloy 1.16.1 and PostgreSQL chart 18.12.33 within the existing application/data major. Existing PostgreSQL/Redis production selections and chart-major migrations are not silently replaced.
- Current direct npm candidates include ioredis 6, entities 9, parse5 8, json-schema-to-typescript 16, pixelmatch 8, Vite 8, React plugin 6 and Vitest 5. TypeScript remains 6.0.3 within typescript-eslint's supported peer range. Consumer-bound transitive API majors (e.g. npm's undici 6) are not force-replaced by incompatible majors.
- tar 8.1.7 retains the source-hash-guarded migration of all seven owned npm 12.2.3 archive consumers. Native pack/install/diff/download/node-gyp, malformed archive, traversal/symlink containment and integrity behavior passed. No scanner exception, source version relabeling or safety waiver was introduced.

## Native acceptance

Three signed Buster jobs passed with complete imports and no runner cleanup errors. Adjacent summaries record exact job/plan/result/evidence identities and immutable probe images. Each proof marker was independently extracted from the final image.

1. Actual Buster Gateway Dockerfile, offline plugin installation/discovery and role tool isolation checks against OpenClaw 2026.12.8.
2. All four real spike verify suites (Puck, mobile editor, preview isolation and PGlite retrieval) inside the immutable Playwright 1.66.0 browser image with the actual owned Node 26.15.0 binary. These are synthetic browser/PGlite fixtures, not a production database test. The two obsolete absolute Chromium revision paths were removed; a regression test requires package-managed discovery.
3. All three actual Helm-generated Nova/Buster/Prism configurations after six real offline acpx/discord installs and managed configuration restoration, then the native OpenClaw config validator. Every exit status is zero. Native config hashes match the byte-identical canonical release renderings.

Rendering used the checksum-verified publisher Helm 3.22.2 archive, not an unverified same-version host binary. Both canonical and tested renders explicitly use the same required test registry discovery binding (the internal HTTP lab registry). Config acceptance is not a full live Gateway/model-visible tool catalog or production rollout claim.

`source-closures.json` binds unchanged committed product inputs and generated fixture hashes. `retention.json` proves all three results returned HTTP 410 only after verified import and acknowledgement. Earlier Familyclaw admissions rejected for a client registry-snapshot mismatch were not passing Kubeclaw jobs; the client was aligned to the actual running worker revision without relaxing validation.

## Local and CI boundaries

64 TypeScript projects and integration types passed. Puck's six unit cases pass under Vitest 5; browser-discovery and runtime dependency-graph tests pass. Initial host browser attempts were not passes: first a stale absolute path, then missing host libglib. The real Buster browser run above supersedes that environment limitation; no host packages or browser checks were waived.

The standalone documentation runtime-bundle-copy custody tests already fail seven cases on baseline 756f494f3 because of pre-existing static authority hash drift. The same failure was reproduced independently on the baseline. This change does not weaken those fail-closed pins. The required documentation CI is separate.

Structured review found a mismatched Kubernetes schema pin; it was corrected against the actual upstream 1.35.12 Deployment schema. Re-review found no actionable issue but reported diff truncation and unavailable shell inspection (confidence 0.41); this is not described as an unrestricted independent repository audit.

Final complete CI/image/security results and publication/rollout status must be verified separately. Probe images do not constitute release promotion. No real family credentials, documents, financial mutations or model requests were used by these probes.

## Source candidate acceptance

All seven source-head PR workflows passed, including all ten runtime image build/native/security gates, both Ops image gates and all nineteen reliability jobs. `source-ci-acceptance.json` records those exact run/job identities for source 0b5254e7d. Final evidence-only head checks and the main publication/production selection remain distinct verification steps; this source acceptance does not claim them completed.
