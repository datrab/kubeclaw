# Agent observability bridge contract v1

This package is the neutral, versioned wire contract between the OpenClaw agent observer and pipeline ingestion. The observer produces these records; the pipeline validates and promotes them into the canonical telemetry contract under `contracts/telemetry/v1`.

The package contains no OpenClaw hooks, Redis client, pipeline lifecycle logic, or telemetry projections. Breaking wire changes require a new versioned contract directory.

Validation first checks the whole event iteratively, before recursive field
validation. The maximum JSON depth is 256 (event root at depth 0); the node
budget is 2,621,440 serialized value occurrences, derived from the existing
5 MiB absolute event limit and minimum array-element encoding. Shared acyclic
references count once per occurrence; cycles and enumerable accessors are
rejected. Excess complexity returns `ok: false`; the assert API preserves its
`AgentObservabilityContractError`. No content is truncated. Byte-size checking
remains the separate existing transport/`checkPayloadSize` responsibility.
The extension sync script copies this admission check with the contract source.

## Passive observation and ClawDeck acceptance criteria

The OpenClaw observer registers the typed hooks plus the names in RAW_HOOKS.
Unknown event properties survive under payload.source_fields after bounded JSON
conversion. Identical same-name values stay in the normalized payload. The
top-level pluginConfig is excluded. A separate hook context contributes selected
identity fields only. New hook names still need an explicit compatibility review.
Treat payloads as private data. The size and complexity limits still apply.

The payload stream also carries openclaw.hook.<name> observations. This includes
before_tool_call and after_tool_call when the tool or parent model ID is missing.
Keep these as evidence without fabricating a parent or counting another call.
Do not promote raw records to canonical lifecycle events. Upgrade validators
before enabling writers. Check for older consumers rejecting the added types.
Nova publishes through its separate lifecycle observer. Test subscription parity
against the plugin system schema whenever the schema changes.

### Target behaviour for the external consumer

ClawDeck runs separately from Kinea on the pipeline host. Use one deployment
profile with PostgreSQL and persistent blob storage. UI and read-only MCP share
queries. Initial UI control is limited to pending approvals handled by Nova.
MCP control is deferred to v2. Nova owns execution even if ClawDeck is offline.
OpenTelemetry can correlate resource saturation, concurrency and queue latency
with attempts. Retain the domain history independently of sampled traces.

These are consumer acceptance tests, not claims about existing producers.

1. Select a failed Buster case. Follow test plan and artifact IDs back through
   the revision, module 07, Forge attempt 3, Echo finding, Nova decision and
   original request. Link model calls, tools and usage to the right attempt.
   Use explicit causation and correlation IDs. Keep Nova and OpenClaw IDs in
   separate namespaces. Count each model charge once.
2. Select a configuration diff. Record the effective configuration digest at
   attempt start, including resolved overrides, pipeline.json, graph, prompt,
   model, plugin versions and source revision. Compare attempts that actually
   used each digest, including retries within a run. A run started later with
   the old digest belongs to the old cohort. Display sample size, test failures,
   attempts, duration, tokens and cost per success. Show concurrent changes of
   model, code, environment and test plan. Mark missing evidence and distinguish
   observed differences from causal effects.
3. Replay with a duplicate delivery, a missing parent, a late artifact and an
   interrupted consumer. Verify stable totals and explicit gaps in UI and MCP.
   Persist before acknowledgement. Recover links when late evidence arrives.

### Rollout checks

Verify the requested openai/gpt-6.3-astra identifier with an actual Codex call
per gateway and check the model served before promoting the generated releases.
Run the observer against the pinned gateway, check passive callbacks and inspect
payload size, rejected writes and consumer lag under concurrent agent load.

Redis production and candidate images have separate qualification paths in
scripts/versions.mjs. The GitOps production file specifies 256 MiB and 2 GiB
storage. The candidate file specifies 4 GiB, 20 GiB, 1 GiB maxmemory, AOF and
noeviction. The files do not establish two live services. Keep image promotion
independent. Before converging on one runtime policy, verify the active release,
PVC expansion, ACK recovery and persistence under load. Size each stream from
peak events per second times tolerated outage seconds, then measure memory with
real payload sizes, other keys and rewrite headroom. Alert independently on
missing heartbeats, drops and lag. Deliver issues to the agent for diagnosis.
