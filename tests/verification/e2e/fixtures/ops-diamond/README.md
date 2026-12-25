# Ops diamond

Nova acceptance project for an isolated backend and frontend run. The blueprint declares the four Forge tasks, dependency edges and file ownership. Project generation reuses the repository's Nginx template and prepares the run-specific .swarm files from a committed baseline. KubeClaw supplies read-only templates. Forge merges into a fresh independent local repository without any remote. Never use the KubeClaw checkout or ClawDeck as the project repository. Run offline inspection from a temporary directory outside the checkout.

## Prepare

Use a clean checkout of this revision with the repository's locked dependencies and test provider catalog. The site operator supplies KUBECLAW_REGISTRY_CONFIG and an immutable REAL_E2E_DEPLOYMENT_IMAGE from the writable registry. The normal Nova and Buster configuration is required for validated preparation. No credentials belong in the repository.

From the source checkout in Nova, use a unique run identifier.

```sh
node tests/verification/e2e/fixtures/ops-diamond/prepare.mjs ops-test-http-001
```

With --seed-only the script creates an isolated project under the current working directory for offline inspection. It does not publish an Ops candidate. The normal invocation creates an independent local repository under the Nova workspace's ops-projects directory and writes a candidate under ops-tests only after installed-runtime validation. Existing run directories are never replaced.

## Review and execution

The generated graph is an explicit pipeline-definition.v2 graph. The native nova-project.v2 compiler intentionally serializes its publication lane. Review the generated platform and graph and follow the existing independent Ops approval procedure. Preparation does not grant approval or start a run. Verify the approved run reports prepared before issuing one start request.

## Acceptance

Require real Forge changes in independent worktrees, overlapping backend and frontend execution, both Buster verdicts before integration, the exact new build digest in the policy-checked deployment artifact, two distinct request IDs displayed in the deployed browser page, Echo review, and complete observer receipts. The live project requests the standard test namespace lease with retention until expiry (1800 seconds). Record the real namespace, service, expiry and rendered browser result before cleanup. A successful preparation or CI check is not an acceptance run.
