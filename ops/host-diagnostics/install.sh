#!/bin/bash
# Run on a reviewed host checkout, after installing private TLS materials separately.
set -euo pipefail
[[ $EUID == 0 ]] || exit 1
cd "$(dirname "$0")"
cfg=/etc/kubeclaw-host-status
for file in ca.crt tls.crt tls.key listener.env; do
  [[ -f $cfg/$file && ! -L $cfg/$file ]] || { echo "Missing dedicated $file" >&2; exit 1; }
done
[[ -x /usr/local/bin/k3s ]] || { echo "Expected standard K3s server installation" >&2; exit 1; }
if ! id kubeclaw-status >/dev/null 2>&1; then
  useradd --system --user-group --no-create-home --shell /usr/sbin/nologin kubeclaw-status
fi
[[ $(id -gn kubeclaw-status) == kubeclaw-status && $(id -u kubeclaw-status) != 0 ]] || exit 1
chown root:kubeclaw-status "$cfg" "$cfg"/{ca.crt,tls.crt,tls.key,listener.env}
chmod 0750 "$cfg"
chmod 0640 "$cfg"/{ca.crt,tls.crt,tls.key,listener.env}
install -d -m 0755 /opt/kubeclaw-host-status
install -m 0644 collect.py serve.py /opt/kubeclaw-host-status/
install -m 0644 kubeclaw-host-collect.service kubeclaw-host-collect.timer kubeclaw-host-status.service /etc/systemd/system/
systemctl daemon-reload
systemctl enable --now kubeclaw-host-collect.timer kubeclaw-host-status.service
systemctl start kubeclaw-host-collect.service
systemctl restart kubeclaw-host-status.service
