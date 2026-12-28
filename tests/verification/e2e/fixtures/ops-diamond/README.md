# Ops diamond

Nova acceptance project for an isolated backend and frontend run. The blueprint declares the four Forge tasks, dependency edges and file ownership. Project generation takes the reviewed commit of the separate project and prepares the run-specific .swarm files from a committed baseline. KubeClaw supplies read-only templates. Forge merges into a fresh independent local repository without any remote. Never use the KubeClaw checkout or ClawDeck as the project repository. Run offline inspection from a temporary directory outside the checkout.

## Prepare

Use a clean checkout of this revision with the repository's locked dependencies and test provider catalog. The registered build reads the registry contract from the production Buster overlay when KUBECLAW_REGISTRY_CONFIG is absent. The pinned Dockerfile base is a template input only. Buster must build the application, apply the resulting immutable digest before policy validation and deploy that exact artifact. An explicit REAL_E2E_DEPLOYMENT_IMAGE remains subject to registry and digest validation. The normal Nova and Buster configuration is required for validated preparation. No credentials belong in the repository.

Use a new run ID for each immutable source. For example,
`ops_pipeline_prepare({"run":"ops-test-http-003","repository":"datrab/ops-diamond","revision":"10465b805dc21785077d75f1b72c0f6e61cddc8a"})`.
Run `ops_pipeline_preflight` with a valid run ID before preparation. This read-only check reports CLI availability, GitHub authentication, Git HTTPS access to the runtime source and presence of the provider catalogue and gateway root. An unsuccessful authentication skips the HTTPS check. It cannot certify project access or a successful run.

The temporary `gh` transport uses the existing device login through Git's credential helper, restricted to the previously approved source in the release policy. Keep the optional reader disabled for this mode. For dynamic selection enable `githubProjectReader` after the ESO binding is verified, switch the release policy transport to `github-app` and remove `approvedRepository`. There is no automatic fallback between transports. The GitHub App installation must explicitly select the repository. Nova's local reader requests a single-repository contents-read token. The project ID comes from the unique Projects/<id>/src/blueprint.json, independently of the GitHub name. The HTTP profile still validates all four module contracts. A new source or revision requires a new run ID. No project catalog or naming prefix is required. Preparation checks Nova's expected release against the installed bundle before fetching that exact KubeClaw revision, installing locked dependencies with lifecycle scripts disabled and invoking the registered profile. It reports candidate after checking both file hashes. It cannot grant approval or invoke a pipeline. The released profile requires a noninteractive HTTPS credential helper, a configured writable registry and a digest-pinned build input.

For local verification only, use an independent checkout at the reviewed revision. From the KubeClaw checkout in Nova, pass a unique run identifier, the absolute path to the project checkout and the reviewed full Git SHA. A dirty checkout or mismatched HEAD is rejected. The generated baseline has the supplied commit as its parent.

```sh
node tests/verification/e2e/fixtures/ops-diamond/prepare.mjs ops-test-http-001 "$PROJECT_CHECKOUT" "$PROJECT_SHA"
```

With --seed-only the script creates an isolated project under the current working directory for offline inspection. It does not publish an Ops candidate. The normal invocation creates an independent local repository under the Nova workspace's ops-projects directory and writes a candidate under ops-tests only after installed-runtime validation. Existing run directories are never replaced.

## Review and execution

The generated graph is an explicit pipeline-definition.v2 graph. Like the native nova-project.v2 compiler, it orders Forge stages that publish to the same approved HEAD. Backend verification and frontend implementation can overlap. Both branch verdicts are required before integration. Review the generated platform and graph and follow the existing independent Ops approval procedure. Preparation does not grant approval or start a run. Verify the approved run reports prepared before issuing one start request.

## Acceptance

Require real Forge changes in independent worktrees, overlapping backend and frontend execution, both Buster verdicts before integration, the exact new build digest in the policy-checked deployment artifact, two distinct request IDs displayed in the deployed browser page, Echo review, and complete observer receipts. The live project requests the standard test namespace lease with retention until expiry (1800 seconds). Record the real namespace, service, expiry and rendered browser result before cleanup. A successful preparation or CI check is not an acceptance run.
