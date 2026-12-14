# Nova Gateway access

Private Tailscale HTTPS ingress for the existing agent-nova Gateway Service.
No Funnel, NodePort, token publication, auth-mode change, or runtime rollout.
The NetworkPolicy rule permits only this Ingress operator proxy identity on TCP 18789.

## Activation

1. Sync `kubeclaw-nova-gateway-access`; read the allocated hostname and proxy Pod IP.
2. Through the approved OpenClaw configuration workflow, preserve existing
   `gateway.trustedProxies` and add only the observed proxy source IP (/32).
   Keep Gateway token authentication and device pairing enabled. Validate config.
3. Test HTTPS health and an authenticated WebSocket from a Tailnet client.
4. In Android enter the allocated hostname, port 443, Secure (TLS), and privately
   provisioned Gateway token. Approve only the intended device pairing.

A proxy Pod replacement may change its IP. Re-verify and update the narrow
trusted-proxy entry when that happens; never trust the whole Pod CIDR. A stale
entry should fail closed. Do not claim activation from Argo sync alone.

## Rollback

Disable automated self-heal for this access Application before deleting its
Ingress and NetworkPolicy, then remove the Application/manifests. `prune:false`
means removing Git files alone does not remove live exposure. Remove only this
proxy's trusted-proxy entry via the approved OpenClaw workflow. Existing Gateway
Service and other Ingresses remain unchanged.
