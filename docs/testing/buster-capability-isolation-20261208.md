# Buster job capability isolation — 2026-12-08

Status: implemented; live deployment unverified
Audience: maintainer, operator
Owner: Buster runtime maintainers
Evidence: skills/buster/engine/test-gates/remote-plan-service.ts
Applies to: per-job capability initialization and mounted cgroup controls
Last verified: 2026-12-08

## Root cause and correction

The worker constructed every globally enabled capability invoker for each job.
A browser cgroup failure could therefore fail a container-only job before execution.
Invoker construction now uses the union of per-node grants for nodes in the admitted
plan. Admission still validates each grant against the registered provider and worker
allowlist; dispatch retains node-specific grants. No capability authority is expanded.

Readiness additionally reports the browser delegation diagnostic independently of
service availability. It checks the mounted cgroup v2 filesystem, local controllers,
empty parent, writable controls and local child capacity without mutation. Host
ancestors are intentionally inaccessible. This is not a full browser launch guarantee.
Existing BuildKit admission/readiness behavior is unchanged.

## Verification

- Native HTTP remote-plan integration: a plan without browser grants completes with
  broken browser configuration; a browser-granted plan fails before provider execution.
  The provider executor in these two cases is a test double.
- Seven focused readiness/dependency tests; the controls test doubles filesystem type.
- Buster engine TypeScript check.
- Real existing Buster runtime: readiness 200, native BuildKit worker available,
  delegated cpu/memory/pids readable under UID1000. Root exec lacks DAC override;
  its access denial is not the worker's failure.
- Real signed Familyclaw build completed and registry manifest verified:
  job:38351a505e58421f2aab6f1beaa0224537cf368020f2bfc3185b0520d2be83b7,
  image digest sha256:53654e79eb1b8f1866a0f60ac3ffef7c477bbc70f2d1275a7248b8850bfc6736.
  This used the existing worker, NOT this candidate runtime. It does not prove rollout
  of this patch or end-to-end browser execution.

The historical missing-file event predates the current worker Pod; its original host
cause is not certified by today's observations. No host configuration was changed.
