# Linux und lokale Manifeste · Runde 2

D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`. Zugriff ausschliesslich per ops_agent_exec, mit leeren Umgebungen für die Anwendungen (env -i, PATH, isolierte HOME, TMPDIR, XDG_CACHE_HOME, LANG=C.UTF-8, nice 14), kein Kube-Kontext. Abruf über https://codeload.github.com/datrab/kubeclaw/tar.gz/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9 auf Nova und Buster, je 37’576’713 Bytes, SHA-256 fe38d5c6c8fce43ac99465e6e97e08d1b9b8157cd475185338a4c6063c1a20c4. Nur temporäre Verzeichnisse, keine Änderung laufender Dienste. Die Prüfungen referenzieren die Zeilen in results.csv über Paket und Kriterium. Soll und Ursache der jeweiligen ursprünglichen Sperre stehen dort mit Belegcommit. Alle Zeitangaben sind Einzelbeobachtungen.

agent-nova-5c56968fc4-vf5fz / kubeclaw. Node 24.24.0, npm 12.2.3, Ajv 8.20.0, Helm 3.22.2, simulierte Kubernetes-Version 1.36.4. Zum Nachstellen Archiv mit --strip-components=1 in leeren Ordner entpacken. Keine Installation in den Werkzeugbestand.

## R2-H1 · A20-P028 K11 PASS und K06/K07/K08/K09 BLOCKED · AC-028-A/B/C

Soll laut Originalbericht sind die zehn externen Vorgaben einschliesslich der sechs noch nicht vollständig geprüften Chart-Verbraucher. Alle elf Values-Blobs inkl. codex-ops per git hash-object gegen D identisch. codex-ops ist der separate interne Receipt-Pfad aus AC-019, keine elfte externe Quelle.

Vier Archive mit passender Chartversion und SHA-256 gleich Dateistamm in scripts/vendor/external-helm-charts. Die übrigen sechs lokalen Versionen (Alloy 1.12.1, Loki 18.13.1, Stack 91.4.0, SPIRE 0.30.0, CRDs 0.6.0, SMB 1.20.0) kamen nicht als Ersatz zum Einsatz. Stattdessen einzelne helm pull über die in D angegebenen Helm-Repositories. Kein Clusterzugriff. js-yaml 5.6.0 brach bei SPIRE 559 mit deficient indentation ab und bietet keinen ESM-Default für check-monitoring. npm install --ignore-scripts --no-audit --no-fund js-yaml@4.3.3 im Wegwerfbaum installierte auch Workspace-Abhängigkeiten, änderte dort package.json und Lock. Beide aus D wiederhergestellt und über OID kontrolliert. Für Wiederholung js-yaml 4.3.3 aus Projekt-Lock verwenden (npm ci --ignore-scripts). Keine Wertung als Fehler des Charts. Als he.mjs im Arbeitsbaum ausführen, Ausgabe im leeren Elternverzeichnis.

```js
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {execFileSync as exec} from 'node:child_process'
import * as y from 'js-yaml'
const read=f=>y.load(fs.readFileSync(f,'utf8'))
const charts={}
for(const f of fs.globSync('scripts/vendor/external-helm-charts/*.tgz')){
 if(!f.includes(createHash('sha256').update(fs.readFileSync(f)).digest('hex')))throw Error(f)
 const {name,version}=y.load(exec('helm',['show','chart',f],{encoding:'utf8'}))
 charts[name+'@'+version]=f
}
for (let app of process.argv.slice(2)){
 let {sources:[s],destination:d}=read('gitops/platform/bootstrap/'+app+'.yaml').spec
 let f=charts[s.chart+'@'+s.targetRevision]
 if(!f){console.log(s.chart,s.targetRevision,Object.keys(charts));continue}
 let t=performance.now(),b=exec('helm',['template',app,f,'-n',d.namespace,'--include-crds','--kube-version','1.36.4','-f',s.helm.valueFiles[0].slice(8)],{maxBuffer:16<<20,timeout:7000})
 fs.writeFileSync('../'+app+'-render.yaml',b)
 console.log(app,s.targetRevision,b.length,Math.round(performance.now()-t))
}
```

```sh
node he.mjs redis postgresql tailscale-operator promtail
APPS="spire-crds spire csi-driver-smb alloy loki prometheus"
for app in $APPS;do f=gitops/platform/bootstrap/$app.yaml; set -- $(node -e 'let s=require("js-yaml").load(require("fs").readFileSync(process.argv[1],"utf8")).spec,{repoURL,chart,targetRevision,helm}=s.sources[0];console.log(repoURL,chart,targetRevision,s.destination.namespace,helm.valueFiles[0].slice(8))' $f); echo "$app $1 $2 $3"; timeout 5 helm pull --repo "$1" "$2" --version "$3" -d .. && helm template "$app" "../$2-$3.tgz" -n "$4" --include-crds --kube-version 1.36.4 -f "$5" > "../$app-render.yaml" && wc -c "../$app-render.yaml" || echo "status $?"; done
MONITORING_RENDER_DIR=$(realpath ..) node scripts/check-monitoring.mjs
node fields.cjs
```

```
fe38d5c6c8fce43ac99465e6e97e08d1b9b8157cd475185338a4c6063c1a20c4  ../D.tgz
8824f0eef40576212d2ad7dc4cfc08ffe6423e768354ce057b71406d172a107b  ../alloy-1.16.1.tgz
598c300ffc83aba97850b95c7ac78ade06f7aebd80980dbc68b7ff59404a02ac  ../csi-driver-smb-1.20.4.tgz
75ee7cf15ee9492faf1babc0682237caf6ba706700370cd34b1ea261cee737fe  ../kube-prometheus-stack-91.9.0.tgz
37f99274f671f3d602edb490caf0281130e1d14a89622ccbb61a6cf01af09b0b  ../loki-18.17.1.tgz
fadcfc86674c88d83fd3a7a0d6379933fd1f6b0e5cd31b292e6e9571917ef6af  ../spire-0.31.1.tgz
ce982e63fc375e392b014fc99e621a55442ab886052413e9bb052f72d66580a8  ../spire-crds-0.6.1.tgz
  10729 ../alloy-render.yaml
  19023 ../csi-driver-smb-render.yaml
  13464 ../loki-render.yaml
   9403 ../postgresql-render.yaml

```

### Ergebnis und Gegenprobe

- D verlangt Standalone, Digest, bestehenden Secret-Verweis und 1 bzw. 2 GiB. Je ein StatefulSet, je eine Replik, jeweiliger Digest statt latest, postgresql-secrets und redis-secrets, Claims 1Gi und 2Gi. Keine PVC- oder Secret-Werte aus einem Cluster.
- SPIRE-CRDs drei Dokumente ohne Workload. SPIRE ohne OIDC-Pod, je ein Agent und SPIFFE-CSI je geeignetem Node, CSI 0.2.13, Server mit Controller und 1Gi. In der Ausgabe per grep -E 'worker-trust|spiffeIDTemplate' die Selektion kubeclaw.dev/worker-trust=true und spiffe://{{ .TrustDomain }}/ns/{{ .PodMeta.Namespace }}/sa/{{ .PodSpec.ServiceAccountName }} bestätigt. Kein Beleg für Webhook-Aktivität.
- SMB mit genau einem Controller, getrennten Linux- und Windows-DaemonSets und passender Treiberversion. Tailscale mit operator v1.102.3, SA operator, Verweis operator-oauth. Leere OAuth-Eingaben belegen keine Betriebsbereitschaft.
- Originalprüfung check-monitoring bestanden mit vier Ausgaben einschliesslich Grafana-Referenz, Speicher, CRDs und Log-Übergabe. Die getrennten Renderings von Alloy und dem stillzulegenden Promtail erzeugen beide DaemonSets. Keine Annahme über gleichzeitigen Betrieb.
- 20 ausgewählte Objekte, 30 reguläre und 4 Init-Container. Requests und Limits unten nach Replik bzw. pro passendem Knoten. Fehlende Felder sind unbekannt. Init-Spitzen sind keine additiven Dauerlasten. Prometheus ist hier eine CR, keine generierte Pod-Liste. K11 deckt damit den externen Übergang bis zum Manifest ab. Effektive Identitäten, Reconciliation, Wiederanlauf der Positionsdateien, Fehlerkorrelation sowie Kosten mit Operator und Nodezahl bleiben offen.

### fields.cjs

```js
const y=require('js-yaml'),fs=require('fs')
for(let f of fs.readdirSync('..').filter(f=>f.endsWith('-render.yaml'))){
 let a=y.loadAll(fs.readFileSync('../'+f,'utf8')).filter(Boolean)
 console.log(f,a.length)
 for(let m of a.filter(m=>['Deployment','DaemonSet','StatefulSet','Job','CronJob','Prometheus','Alertmanager','PersistentVolumeClaim'].includes(m.kind))){
 let s=m.spec.jobTemplate?.spec||m.spec,t=s.template?.spec||s
 let c=l=>(l||[]).map(x=>[x.name,x.image,x.resources?.requests,x.resources?.limits])
 let refs=[...new Set([...JSON.stringify(t).matchAll(/"secretName":"([^"]+)"|"secretKeyRef":\{"name":"([^"]+)"/g)].map(x=>x[1]||x[2]))]
 console.log(JSON.stringify([m.kind,m.metadata.name,s.replicas??(m.kind=='DaemonSet'?'node':1),t.serviceAccountName,refs,(t.volumes||[]).flatMap(v=>v.persistentVolumeClaim?.claimName||[]),s.volumeClaimTemplates?.map(v=>v.spec.resources.requests),s.resources,c(t.containers),c(t.initContainers)]))
 }
}
```

Je Zeile Kind, Name, Faktor, ServiceAccount, erkannte Secret-Namen, PVC-Referenzen, Claim-Requests, Ressourcen des Objekts, reguläre und Init-Container mit Name/Image/Requests/Limits. Die Key-Extraktion deckt nur secretName und secretKeyRef mit name als erstem Schlüssel ab. Keine Inventur externer Identitäten.

```
alloy-render.yaml 6
["DaemonSet","alloy","node","alloy",[],[],null,null,[["alloy","docker.io/grafana/alloy:v1.22.1",{"cpu":"50m","memory":"64Mi"},{"cpu":"200m","memory":"256Mi"}],["config-reloader","quay.io/prometheus-operator/prometheus-config-reloader:v0.94.2@sha256:a1897c67478bc23434534e91ad3855280771196b1daf17144db9dbcb655bef71",{"cpu":"10m","memory":"50Mi"},null]],[]]
csi-driver-smb-render.yaml 12
["DaemonSet","csi-smb-node-win","node","csi-smb-node-sa",[],[],null,null,[["node-driver-registrar","registry.k8s.io/sig-storage/csi-node-driver-registrar:v2.17.0",{"cpu":"10m","memory":"40Mi"},{"memory":"150Mi"}],["smb","registry.k8s.io/sig-storage/smbplugin:v1.20.4-windows-hp",{"cpu":"10m","memory":"40Mi"},{"memory":"600Mi"}]],[["init","registry.k8s.io/sig-storage/smbplugin:v1.20.4-windows-hp",null,null]]]
["DaemonSet","csi-smb-node","node","csi-smb-node-sa",[],[],null,null,[["liveness-probe","registry.k8s.io/sig-storage/livenessprobe:v2.19.0",{"cpu":"10m","memory":"20Mi"},{"memory":"100Mi"}],["node-driver-registrar","registry.k8s.io/sig-storage/csi-node-driver-registrar:v2.17.0",{"cpu":"10m","memory":"20Mi"},{"memory":"100Mi"}],["smb","registry.k8s.io/sig-storage/smbplugin:v1.20.4",{"cpu":"10m","memory":"20Mi"},{"memory":"200Mi"}]],[]]
["Deployment","csi-smb-controller",1,"csi-smb-controller-sa",[],[],null,null,[["csi-provisioner","registry.k8s.io/sig-storage/csi-provisioner:v6.3.0",{"cpu":"10m","memory":"20Mi"},{"memory":"400Mi"}],["csi-resizer","registry.k8s.io/sig-storage/csi-resizer:v2.2.1",{"cpu":"10m","memory":"20Mi"},{"memory":"400Mi"}],["liveness-probe","registry.k8s.io/sig-storage/livenessprobe:v2.19.0",{"cpu":"10m","memory":"20Mi"},{"memory":"100Mi"}],["smb","registry.k8s.io/sig-storage/smbplugin:v1.20.4",{"cpu":"10m","memory":"20Mi"},{"memory":"200Mi"}]],[]]
loki-render.yaml 10
["StatefulSet","loki",1,"loki",[],[],[{"storage":"20Gi"}],null,[["loki","docker.io/grafana/loki:3.7.8",{"cpu":"100m","memory":"256Mi"},{"cpu":"500m","memory":"512Mi"}],["loki-sc-rules","docker.io/kiwigrid/k8s-sidecar:2.14.1",null,null]],[]]
postgresql-render.yaml 6
["StatefulSet","postgresql",1,"postgresql",["postgresql-secrets"],[],[{"storage":"1Gi"}],null,[["postgresql","registry-1.docker.io/bitnami/postgresql@sha256:b69d1fca390fb131639e86e820f248acfc5d911339dc884796f8009260c598d7",{"cpu":"50m","memory":"128Mi"},{"cpu":"250m","memory":"256Mi"}]],[]]
prometheus-render.yaml 130
["PersistentVolumeClaim","prometheus-grafana",1,null,[],[],null,{"requests":{"storage":"5Gi"}},[],[]]
["DaemonSet","prometheus-prometheus-node-exporter","node","prometheus-prometheus-node-exporter",[],[],null,null,[["node-exporter","quay.io/prometheus/node-exporter:v1.12.1-distroless",{"cpu":"50m","memory":"32Mi"},{"cpu":"200m","memory":"64Mi"}]],[]]
["Deployment","prometheus-grafana",1,"prometheus-grafana",["prometheus-grafana"],["prometheus-grafana"],null,null,[["grafana-sc-dashboard","quay.io/kiwigrid/k8s-sidecar:2.11.2",null,null],["grafana-sc-datasources","quay.io/kiwigrid/k8s-sidecar:2.11.2",null,null],["grafana","docker.io/grafana/grafana:13.2.3-distroless",{"cpu":"100m","memory":"128Mi"},{"cpu":"500m","memory":"256Mi"}]],[["init-chown-data","docker.io/library/busybox:1.38.0",null,null]]]
["Deployment","prometheus-kube-state-metrics",1,"prometheus-kube-state-metrics",[],[],null,null,[["kube-state-metrics","registry.k8s.io/kube-state-metrics/kube-state-metrics:v2.20.0",{"cpu":"50m","memory":"64Mi"},{"cpu":"200m","memory":"128Mi"}]],[]]
["Deployment","prometheus-kube-prometheus-operator",1,"prometheus-kube-prometheus-operator",["prometheus-kube-prometheus-admission"],[],null,null,[["kube-prometheus-stack","quay.io/prometheus-operator/prometheus-operator:v0.94.1",null,null]],[]]
["Prometheus","prometheus-kube-prometheus-prometheus",1,"prometheus-kube-prometheus-prometheus",[],[],null,{"limits":{"cpu":"1000m","memory":"1536Mi"},"requests":{"cpu":"200m","memory":"512Mi"}},[],[]]
["Job","prometheus-kube-prometheus-admission-create",1,"prometheus-kube-prometheus-admission",[],[],null,null,[["create","ghcr.io/jkroepke/kube-webhook-certgen:1.8.9",null,null]],[]]
["Job","prometheus-kube-prometheus-admission-patch",1,"prometheus-kube-prometheus-admission",[],[],null,null,[["patch","ghcr.io/jkroepke/kube-webhook-certgen:1.8.9",null,null]],[]]
promtail-render.yaml 5
["DaemonSet","promtail","node","promtail",["promtail"],[],null,null,[["promtail","docker.io/grafana/promtail:3.5.1",{"cpu":"50m","memory":"64Mi"},{"cpu":"200m","memory":"128Mi"}]],[]]
redis-render.yaml 9
["StatefulSet","redis-master",1,"redis-master",["redis-secrets"],[],[{"storage":"2Gi"}],null,[["redis","registry-1.docker.io/bitnami/redis@sha256:ffa455a3ad00bccc24dfde113ef55329dde687da242e9feb6ccd2b30eb93e8f3",{"cpu":"50m","memory":"64Mi"},{"cpu":"250m","memory":"256Mi"}]],[]]
spire-crds-render.yaml 3
spire-render.yaml 26
["DaemonSet","spire-spiffe-csi-driver","node","spire-spiffe-csi-driver",[],[],null,null,[["spiffe-csi-driver","ghcr.io/spiffe/spiffe-csi-driver:0.2.13",null,null],["node-driver-registrar","registry.k8s.io/sig-storage/csi-node-driver-registrar:v2.18.0",null,null]],[]]
["DaemonSet","spire-agent","node","spire-agent",[],[],null,null,[["spire-agent","ghcr.io/spiffe/spire-agent:1.16.0",null,null]],[["ensure-alternate-names","cgr.dev/chainguard/bash:latest@sha256:2d2c16c60135177c694a1a013f403fba5c92252a7d0b7a02c5a875d2a69f45ec",null,null],["fsgroupfix","cgr.dev/chainguard/bash:latest@sha256:2d2c16c60135177c694a1a013f403fba5c92252a7d0b7a02c5a875d2a69f45ec",null,null]]]
["StatefulSet","spire-server",1,"spire-server",[],[],[{"storage":"1Gi"}],null,[["spire-server","ghcr.io/spiffe/spire-server:1.16.0",null,null],["spire-controller-manager","ghcr.io/spiffe/spire-controller-manager:0.8.1",null,null]],[]]
tailscale-operator-render.yaml 18
["Deployment","operator",1,"operator",["operator-oauth"],[],null,null,[["operator","tailscale/k8s-operator:v1.102.3",{"cpu":"50m","memory":"128Mi"},{"cpu":"250m","memory":"256Mi"}]],[]]

```

## R2-H2 · A20-P006 K10, A20-P032 K10 · BLOCKED

Soll fünf unveränderte Node-Dateien mit Helm, lokaler HTTPS-Gegenprobe und negativem Provider sowie separater Controller-Lifecycle. Erste Extraktion ohne releases/values ergab ENOENT buster.yaml und fehlendes nova.yaml. Nach Ergänzung aus D für diese zwei Dateien 2+2 grün inkl. beabsichtigter Ablehnung eines unbekannten Providers. Registry 5, Worker Trust 3, Konfigurationsumfang 3 bestanden. Insgesamt 15/15 ohne Dopplung. Node 24 statt früher 26. Kein Controller-Go-Build auf Produktionshost, keine Exportidentität privater Overlays.
 
```sh
for x in registry-client-config worker-trust-readiness ax41-buster-overlay archviewer-policy-provider buster-configuration-scope; do echo "$x"; timeout 4 node --test --test-concurrency=1 tests/verification/deployment/$x.test.mjs > ../$x.log 2>&1 && echo OK || echo $?; grep -E 'pass |fail |error:|Error:|✖' ../$x.log|cut -c1-115|head -6;done
```

## R2-H3 · A04-P011 K02/K05/K06/K09/K10 · AC11-A bis D

Zusätzlich zu runtime-r2.md mit echten Linux-Sperren node engine.mjs im Workspace. Alle drei Werte 60000, 300000 als Default und 86400000 mit je zwei Effekten bei drei Aufrufen bestätigt, keine Wiederholung der abgeleiteten Variante auf Nova. Original mit `node --test --test-reporter=spec tests/skills/nova/project_setup/scaffold-publication.test.mjs` (3080effa1156a5f80630f99e359ec3289b6823d1). EISDIR, inkonsistente Publikation und konkurrierende Autoren bestanden. SIGKILL-Fall scheitert in FSWatcher Zeile 41 mit kill EACCES, errno -13. 3/4 in 4150.68 ms. Kein Beleg eines gemischten Produktzustands. K06/K10 brauchen einen eigenen Runner mit Signalen an Testkinder, K09 zusätzlich die 64-MiB-Grenzprobe. Ein gemeinsamer früher Ops-Aufruf mit Hubble und Chartinformationen lieferte INVALID_ARGUMENT ohne auswertbare Testzahl. Keine automatische Wiederholung.
