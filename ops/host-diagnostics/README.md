# Read-only K3s host diagnostics

Optional Linux systemd integration. A local root timer with loopback-only IP access collects six summaries every minute. An unprivileged TLS responder reads the most recent files. Requests cannot start probes, change a command, choose a host or supply paths. No host mounts, additional Kubernetes permissions, update execution or remote shell. A failed probe is unavailable. Results expire after 180 seconds.

| MCP tool | Meaning |
|---|---|
| get_secrets_encryption_status | Enabled flag, rotation stage and hash agreement from K3s status. Unknown fields remain unknown. This cannot prove each record was rewritten. |
| get_host_resources | Logical CPU count, total and available RAM, total and free swap in bytes. Compare to Kubernetes allocatable in platform_cluster_state. |
| get_host_storage | Filesystem capacity, available bytes and free inodes for root, K3s and local-path when present. Never sum paths on the same filesystem. No per-PVC usage. |
| get_host_services | Active state of four fixed systemd units. Unavailable or inactive units need separate confirmation. |
| get_host_updates | Count from local English APT list output and reboot marker. No refresh. Cache may be stale. |
| get_host_health | Uptime, load averages and failed unit count. |

## Private installation

1. Require a reviewed Linux K3s server, Python 3.10+, systemd with IP filtering and a dedicated, previously unused kubeclaw-status account. Verify the K3s binary path and loopback status API. Restrict inbound TCP 9444 on the private interface to the trusted MCP route. Keep the port off the public Internet.
2. Use a dedicated private CA. Server leaf requires serverAuth and IP SAN matching the configured private address. Client leaf requires clientAuth and URI SAN `urn:kubeclaw:ops-mcp:host-reader`. Use separate keys. Keep CA signing keys offline. In the protected host directory /etc/kubeclaw-host-status provision ca.crt, tls.crt, tls.key and listener.env containing one LISTEN_IP assignment. Never commit material or print status command output to tickets.
3. From a reviewed checkout run `bash ops/host-diagnostics/install.sh` once through an authorized host administrator. Confirm timer and service health. After certificate replacement restart kubeclaw-host-status. Verify the last probe on the real node. A server-side error cannot establish encryption.
4. Build and select an Ops release containing this chart and MCP client. Provision a dedicated client Secret with ca.crt, tls.crt and tls.key in the MCP namespace through the private credential workflow. The client rereads them per request. Restrict exec, debug and workload mutation on the MCP deployment to trusted administrators.
5. In the private Helm values set mcp.hostStatus.enabled to true, address to the private IPv4 SAN and clientSecret to the dedicated Secret name. Append only the desired tool names to an explicitly trusted mcp.clients entry with readAllNamespaces enabled. Preserve other policy entries. No automatic grants. Verify TCP reachability from the MCP process and the effective host firewall. Kubernetes policy alone may not filter same-node traffic.
6. Verify tools/list as the permitted client and an unrelated client. Compare the first encryption summary locally. Confirm stale data is rejected when the timer stops. Roll back by disabling the chart setting and removing the explicit grants first, then disabling both units and revoking the client identity.

## Offline checks

Install the MCP test dependencies and run npm test under tools/ops-mcp. From repository root run `python3 ops/host-diagnostics/test_status.py` with Node and OpenSSL available. The test uses loopback, synthetic snapshots and temporary certificates only.
