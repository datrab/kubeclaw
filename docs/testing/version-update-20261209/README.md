# Supported version update — 2026-12-09

Status: source update; final image acceptance and release selection tracked in PR #87
Owner: Kubeclaw runtime maintainers
Last verified: 2026-12-09

Familyclaw was delivered first in datrab/Familyclaw#36. This is the separate
Kubeclaw source update; source pins, qualified images, release selection and live
rollout are different steps.

## Selection

- OpenClaw 2026.12.6, verified multi-platform manifest and bundled Node 24.22.1.
- Codex 0.175.0; project-owned Node images 26.14.0; Go 1.27.5.
- Helm 3.22.2 remains on the source-compatible v3 module branch.
- Runtime kubectl 1.35.11: matching Go source module and both architecture binaries
  exist. A newer binary alone is not sufficient. Ops client remains on 1.34.13.
- npm dependencies use compatible maintenance releases. TypeScript remains 6.0.3
  within the installed typescript-eslint peer range. Incompatible ecosystem major
  upgrades are not silently forced.
- Semgrep retains its audited MCP 1.x packaging patch, now SDK 1.30.0.
- LiteLLM v1.113.0 is bound to the official tag's image revision and digest.
- Desired Redis/PostgreSQL defaults advance separately from the retained
  production selections. Existing stateful production pins are not upgraded
  without backup/restore and migration qualification. Those namespaces were not
  accessible through the current operations policy.

## Native checks and compatibility fixes

The signed Buster receipt and independently extracted image marker prove an
intermediate native Gateway Dockerfile, offline plugin registration and tool
isolation. Its exact source closure is retained. The final candidate also changes
the Debian snapshot and must pass canonical CI image acceptance; the intermediate
probe is **not** a production release or proof of the final byte-identical image.

Local checks passed: all 64 TypeScript projects and integration types, 38 initial
version/release tests, 17 helper tests, nine native Ops kubectl tests, Knip and the
actual npm tool installer. All eight runtime Go module closures were downloaded
and verified with checksum verification enabled. Ops Helm/GitHub CLI locks were
derived from the actual authenticated release archives, preserving higher patched
requirements. Module verification is not a substitute for compiling the images.

The upgrade exposed and repairs: npm workspace lock routing, isolated contract
ambient types, Puck's external-font CSS under the existing CSP, version-bound test
oracles, Renovate's dashboard schema and client-module coupling, npm's bundled
undici patch guard, archived PostgreSQL test package transport with original
authenticated hashes, the coherent Debian security snapshot, and fixable BusyBox
packages in the retained nginx base. Hadolint accepts both upstream asset casings
in the updater and Docker recipe, always checking the selected checksum.

The current release manifest still selects old runtime images. Scanning them
finds fixable vulnerabilities and correctly blocks their promotion. No security
gate or CSP has been relaxed. New source builds must pass acceptance and their
published receipts must be selected before claiming the runtime update delivered.

## Reproducibility and retention

Use the declared toolchain and a writable task-local npm/Go/uv cache. npm 12's
bundled-package lock refresh required a one-command remote-policy override only
after checking that all declared/resolved downloads used the official npm
registry; no global or repository policy was changed. Normal installs use the
resulting complete lock without that override.

All three initial Gateway Buster jobs, including two failed attempts, were completely
imported and acknowledged. Each result endpoint returned HTTP 410; exact worker
receipts record delivery/deletion and both payload/run directories were absent.
Only sanitized proofs and source hashes are retained here.

## Remaining upstream release blocker

The previous candidate built successfully but failed the unchanged security gate
on 21 tar-7 advisories. A blind tar-8 replacement broke npm's Node-stream callers.
The correction migrates all seven tar consumers in the owned npm 12.2.3 CLI to
tar 8.1.5: pacote creation/extraction, npm content listing and staged downloads,
libnpmdiff creation/listing, and node-gyp streamed header extraction.

Every source file is SHA-256 bound to the integrity-locked upstream npm release;
all source checks precede writes. Version or source drift fails the build rather
than applying a guessed patch. The tar implementation retains its real upstream
version. No advisory suppression or security-gate exception is added.

The native verifier runs real pack/install, version diff, installed-package
packing, staged download and checksummed node-gyp header download against a
loopback HTTP server. Malformed input, path traversal and symlink escape are
also checked. Both image builds execute this verifier. Codex Ops now builds with
the repository root context to consume the same migration files as Buster;
`docker build -f ops/pod/Dockerfile .` is its manual build command.

Image security acceptance, merge and rollout are separate evidence boundaries;
local verifier success does not establish a successful production rollout.

## Distroless libc correction

The current official Studio base still contains libc6 2.41-12+deb13u5. Its fixable
CVE-2026-136270 is corrected by overlaying the same Debian package at u6 from the
fixed signed security snapshot. No shell, package manager or extra runtime rights
are added. Both binaries and exact dpkg control/checksum inventory come from the
same package. Independently checked: all284 old tracked files exist in the new
package and extracted contents match its checksums. The native Docker build must
verify APT signatures, run the packaged Studio service and pass the security scan
before this correction is qualified. See studio-libc-package-proof.json.

## Rendered deployment configuration acceptance

A separate signed Buster build used the exact Helm3.22.2 rendering of the actual
Nova/Buster/Prism role values and current chart, including the production registry
binding required by the Buster sidecar. Inside native OpenClaw2026.12.6 it performed
six real offline acpx/Discord installations, ran the product's managed-plugin
configuration restore, and successfully validated all three effective configs.
Networking was disabled for this stage; no model requests or live credentials were
used. Prism's real plugin files were provided for its schema validation. This is
configuration compatibility acceptance, not full role startup or a live rollout.

The independently extracted immutable image marker, exact chart/value input hashes,
build receipt and delivery/physical-deletion receipts are retained here. Those
inputs were unchanged at fa4f92dcb (the source update after the rendering).
The extra config-validation job was completely imported/acknowledged, returned410,
and had its worker payload/run tree deleted. It is additional to the initial three
Gateway jobs. Never treat a successful version command alone as this proof.

The Studio libc version is a distro package under
`runtimePackages.debian.studio`, curated atomically with `DEBIAN_SNAPSHOT`, like
our centrally selected Alpine packages. It is not an independently updatable tool
release. Renovate's deb datasource cannot currently read this security snapshot's
xz-only package index (its gzip URL returns404), so no fictitious automatic lookup
is claimed. Native signed APT/package-file validation and the image security scan
qualify this pair; version projection tests cover its central propagation. Advance
snapshot and package together for future fixes.
