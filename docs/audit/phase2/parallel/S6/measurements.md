# Lokale Messungen auf D

Revision und Quellen über pins.json und blocked.csv (Schlüssel Paket/K). Windows x64, Node 24.24.0, isolierter Quellbaum mit Git-Blob-Abgleich. Skripte unten jeweils im Wurzelverzeichnis der temporären Kopie ablegen.

## A03-P006 K09 · AC36-D / S6-M1 · BLOCKED

Ajv 8.20.0 und ajv-formats 3.0.1 aus lokalem Cache. `node bench.mjs`. Soll pro Grösse gültige Zuordnung akzeptieren und zweite Zuordnung auf a0 statt letzter ID ablehnen. Alle fünf Paare korrekt, jeweils genau die Meldung /missingClosureIds require an attributed missing-closure item. Ein Prozess in Tabellenreihenfolge, letzter Wert kumulatives maxRSS in KiB nach dem jeweiligen Paar. Initiale Kompilierung im ersten Fall enthalten.

IDs | gültig ms | gestört ms | Peak KiB
---|---:|---:|---:
10|28.58|0.22|84296
100|0.54|0.48|84616
1000|11.38|9.46|87364
3000|90.56|76.47|87364
10000|715.20|666.22|89660

Keine vereinbarten Obergrenzen und kein Zielhost. Vor Freigabe auf Zielhardware mit Sollbudget und Wiederholungen messen. Keine Aussage zu Go (A03-P005).

```js
import fs from 'node:fs'
import {checkPipelineObservabilityContract as check} from './contracts/pipeline-observability/v1/src/validation.ts'
const {producer}=JSON.parse(fs.readFileSync('contracts/pipeline-observability/v1/fixtures/producer-record.json'))
for(let n of [10,100,1000,3000,10000])for(let bad of [false,true]){
 const ids=Array.from({length:n},(_,i)=>'a'+i)
 const value={schemaVersion:'observability-completeness.v1',pipelineRunId:'run:1',state:'partial',requiredClosureIds:ids,admittedClosureIds:[],missingClosureIds:ids,missingRanges:[],evaluatedAt:'2026-08-09T12:03:00Z',unresolvedItems:ids.map(id=>({itemId:id,kind:'missing-closure',producer,subjectId:id,reasonCode:'absent'}))}
 if(bad)value.unresolvedItems.at(-1).subjectId='a0'
 let t=performance.now(),r=check('observabilityCompleteness',value)
 console.log(n,bad,(performance.now()-t).toFixed(2),process.resourceUsage().maxRSS,JSON.stringify(r).slice(0,165))
}
```

## A20-P032 K09/K10 · AC32-C / S6-M2 · BLOCKED

`node resources.mjs` mit nodeca/js-yaml 4.1.1 dist/js-yaml.mjs als yaml.mjs (Blob b87ca0e027d49bd4b2d44f4f7b188cb1c2fb606d). Soll die drei gespeicherten Gruppen nach AC32-C mit 250m Gateway, 1000m Nova, 500m Prism-Agent und 350m für Control, Studio, Worker, PostgreSQL ausweisen. Alle vier Werte bestätigt. Zusätzlich 50m je Trust-Proxy bei Control und Worker. Die vier genannten Hauptcontainer allein erfassen deshalb 100m weniger als die vier Pods. I = Init, C = regulär, dann Name, CPU und RAM Request, CPU und RAM Limit. Direkte Pod-Templates, keine CronJob-Untervorlagen, keine Zeitgleichheit unterstellt.

```js
import {loadAll} from './yaml.mjs'
import fs from 'node:fs'
for(let name of ['buster','nova','prism']){
 let docs=loadAll(fs.readFileSync('releases/gitops/runtime-52357462678-1/'+name+'/resources.yaml','utf8'))
 console.log(name,docs.length)
 for(let x of docs)if(x?.spec?.template?.spec?.containers){
 let s=x.spec.template.spec
 console.log(x.kind,x.metadata.name,x.spec.replicas??'-',...[...s.initContainers??[],...s.containers].map(c=>[s.containers.includes(c)?'C':'I',c.name,...['requests','limits'].flatMap(k=>[c.resources?.[k]?.cpu??'-',c.resources?.[k]?.memory??'-'])].join(':')))
 }
}
```

```text
buster 26
Deployment agent-buster-namespace-controller 1 C:controller:50m:128Mi:500m:512Mi
Deployment agent-buster 1 I:tmp-permissions:10m:16Mi:50m:32Mi I:openclaw-state-permissions:10m:32Mi:100m:128Mi I:openclaw-state-migration:100m:256Mi:2:4Gi I:init-setup:500m:1Gi:2:8Gi C:kubeclaw:250m:1Gi:1:24Gi C:buster-v2-runtime:500m:2Gi:1500m:24Gi C:worker-trust-proxy:50m:64Mi:500m:256Mi
nova 18
Deployment agent-nova 1 I:tmp-permissions:10m:16Mi:50m:32Mi I:openclaw-state-permissions:10m:32Mi:100m:128Mi I:openclaw-state-migration:100m:256Mi:2:4Gi I:init-setup:500m:1Gi:2:8Gi C:kubeclaw:1000m:12Gi:4:16Gi C:archviewer:50m:64Mi:200m:128Mi C:worker-trust-proxy:50m:64Mi:500m:256Mi
prism 49
Deployment prism-control 1 C:control:100m:1Gi:4:4Gi C:worker-trust-proxy:50m:64Mi:500m:256Mi
Deployment prism-studio 1 C:studio:50m:256Mi:2:1Gi
Deployment prism-worker 1 C:worker:100m:2Gi:8:8Gi C:worker-trust-proxy:50m:64Mi:500m:256Mi
StatefulSet prism-postgresql 1 C:postgresql:100m:1Gi:4:8Gi
Job prism-backup-storage-check - C:storage-check:50m:64Mi:200m:128Mi
Job prism-migrate - I:bootstrap-database-roles:100m:128Mi:1:512Mi C:migrate:100m:128Mi:1:1Gi
Deployment agent-prism 1 I:tmp-permissions:10m:16Mi:50m:32Mi I:openclaw-state-permissions:10m:32Mi:100m:128Mi I:openclaw-state-migration:100m:256Mi:2:4Gi I:init-setup:100m:256Mi:1000m:2Gi C:kubeclaw:500m:2Gi:2:8Gi C:prism-agent-bridge:50m:128Mi:500m:512Mi C:worker-trust-proxy:50m:64Mi:500m:256Mi
```

Kein frischer Export. Helm 3.22.2 fehlt auch in der lokalen Werkzeug- und Arbeitsverzeichnissuche. `curl.exe -IsS https://get.helm.sh/helm-v3.22.2-windows-amd64.zip` endet mit DNS 6. Quellmodule ersetzen den Build ohne Go und Modulzugang nicht. Offene Wiederholung AC32-A/B und beide Exporte gegen diese Werte, zusätzlich Beispiel ohne private Eingaben. AX41-Leerlauf, Surge und Überlappung erfordern separate Messungen. Diese Produktstände ersetzen auch keine externen Charts aus A20-P028 AC-028-A.
