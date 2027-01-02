# T03 · Was ein positives Gate belegt

Auftrag f0c1c4f74045ee3a5eb5708f36b1b0ce6ff1f94a, Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. 02.01.2027. Nur lokale Teilproben L. Keine CI, Cluster-, Agenten- oder Modellstarts. Keine geänderte Produktregel, Ausnahme oder Baseline. Die HTTP-Testkonfiguration erzeugt der vorhandene D-Writer in einem separaten Wegwerfverzeichnis. Alle Befehle und Fragmente unten beziehen sich auf isolierte Kopien von D.

## E10 · Erst das Profil, dann die Ausführung

Der einzige P0 Q001 bleibt bestehen. Das Ablaufdatum gilt einschliesslich 04.11.2026 UTC. Der nächste Tag und der Prüftag stoppen bereits an baseline.groups[0].expires. Ohne Bericht kann der reguläre Bereinigungsweg keine veralteten Fingerprints aus diesem Lauf beziehen. Das HTTP-Profil ist eine Gegenprobe mit eigener Projektauswahl, kein zulässiger Ersatz für die Standardprüfung.

Helm 3.22.2 gemäss versions.json, Prüfsumme geprüft. Aus charts/kubeclaw nur Chart.yaml, values.yaml, files/config und templates/{_helpers.tpl,configmap-swarm-config.yaml} in ../chart übernehmen. `helm template t03 ../chart > ../render`. 14 Schlüssel, genau ein Pack referenziert, null geliefert. Beide Kopierlisten in deployment.yaml 741–749 und 772–778 helfen auf frischem Volume nicht. Keine Aussage über vorbefüllte PVCs. C nutzt die gerenderte ConfigMap, P beschränkt die HTTP-Dateien auf deren Schlüssel. D und H verwenden das Originalpack. Keine Anpassung nach Ablehnung.

Node 24.24.0, yaml 2.9.1, D-Workspace-Exports lokal verlinkt. Leeres Git-Projekt ../fixture mit http.yaml als S1 committen, ../bin nur mit git. Uhr über node:test, Kindprozesse über diagnostics_channel. Je CLI-Aufruf 10 s. Null erreichte Scanner in der folgenden Matrix. Am gültigen Tag fehlt der kleinen Fixture go.mod, bei HTTP fehlt der absolute Schemapfad. Die 31 Einträge sind Deklarationen. Der zusätzliche direkte Werkzeugaufruf unten prüft ausschliesslich die Packwirkung. Kein vollständiges Lint-Gate, kein Nachweis nach Genehmigung oder nach PVC-Unterbruch.

### fixture/http.yaml

```
apiVersion: batch/v1
kind: Job
metadata: {name: t03}
spec: {template: {spec: {restartPolicy: Never, containers: [{name: app, image: example.invalid/app:1}]}}}
```

### D/date.mjs

```
import dc from 'node:diagnostics_channel'
import {mock} from 'node:test'
mock.timers.enable({apis:['Date'],now:Date.parse(process.env.DAY+'T12:00Z')})
dc.subscribe('child_process',({process:p})=>{p.on('spawn',()=>console.error('START',p.spawnfile));p.on('error',e=>console.error('ERR',p.spawnfile,e.code))})
```

### D/lint.mjs

```
import fs from 'node:fs'
import {parse} from 'yaml'
import {spawnSync} from 'node:child_process'
import {validateLintPolicy} from './skills/nova/plugins/lint/src/engine/policy.ts'
import {writeRunLintPolicy} from './tests/verification/e2e/manifest-lint-production.mts'
let root=process.cwd(),c=root+'/charts/kubeclaw/files/config',h=writeRunLintPolicy(root,root+'/state',{policyProject:"http",rawManifests:["http.yaml"],helmCharts:[]})
for(let dir of ['cm','hp'])fs.mkdirSync(dir,{recursive:true})
for(let [f,s] of Object.entries(parse(fs.readFileSync('../render','utf8')).data)){fs.writeFileSync('cm/'+f,s);fs.copyFileSync('state/lint-config/'+f,'hp/'+f)}
for(let [n,p] of [['D',c+'/lint-policy.json'],['H',h],['C',root+'/cm/lint-policy.json'],['P',root+'/hp/lint-policy.json']])for(let today of ['2026-11-04','2026-11-05','2027-01-02']){
try{let q=validateLintPolicy(JSON.parse(fs.readFileSync(p)),p,{today});console.log(n,today,q.tools.length,q.baseline.entries.length,Object.keys(q.kubernetes_policy_packs))}catch(e){console.log(n,today,e.message)}
let out='../'+n+today+'.json',z=spawnSync(process.execPath,['--import','./date.mjs','scripts/run-lint-report.mjs','--policy',p,'--policy-project','HP'.includes(n)?'http':'workspace','--working-directory','../fixture','--output',out,'--include-debt'],{timeout:10000,encoding:'utf8',env:{DAY:today,PATH:root+'/../bin',HOME:root+'/../fixture'}})
console.log(z.status,z.stderr.split('\n').filter(s=>/^(START|ERR|\{)/.test(s)).join(' ').slice(0,320),z.stdout.slice(0,150),fs.existsSync(out))}
```

### lint.log

```
D 2026-11-04 31 1 [ '0' ]
1 {"ok":false,"code":"LINT_POLICY_INVALID","error":"policy project go module: does not exist: go.mod"}  false
D 2026-11-05 baseline.groups[0].expires: expired on 2026-11-04; remove or renew through explicit approval
1 {"ok":false,"code":"LINT_POLICY_INVALID","error":"baseline.groups[0].expires: expired on 2026-11-04; remove or renew through explicit approval"}  false
D 2027-01-02 baseline.groups[0].expires: expired on 2026-11-04; remove or renew through explicit approval
1 {"ok":false,"code":"LINT_POLICY_INVALID","error":"baseline.groups[0].expires: expired on 2026-11-04; remove or renew through explicit approval"}  false
H 2026-11-04 31 0 [ '0' ]
1 {"ok":false,"code":"LINT_POLICY_INVALID","error":"policy project kubernetes schema_location: local schema directory does not exist: /opt/kubeclaw-kubernetes-schemas/v1.35.12-standalone-strict"}  false
H 2026-11-05 31 0 [ '0' ]
1 {"ok":false,"code":"LINT_POLICY_INVALID","error":"policy project kubernetes schema_location: local schema directory does not exist: /opt/kubeclaw-kubernetes-schemas/v1.35.12-standalone-strict"}  false
H 2027-01-02 31 0 [ '0' ]
1 {"ok":false,"code":"LINT_POLICY_INVALID","error":"policy project kubernetes schema_location: local schema directory does not exist: /opt/kubeclaw-kubernetes-schemas/v1.35.12-standalone-strict"}  false
C 2026-11-04 policy.kubernetes_policy_packs[0].path: file does not exist: kubernetes-policy-pack-default.json
1 {"ok":false,"code":"LINT_POLICY_INVALID","error":"policy.kubernetes_policy_packs[0].path: file does not exist: kubernetes-policy-pack-default.json"}  false
C 2026-11-05 baseline.groups[0].expires: expired on 2026-11-04; remove or renew through explicit approval
1 {"ok":false,"code":"LINT_POLICY_INVALID","error":"baseline.groups[0].expires: expired on 2026-11-04; remove or renew through explicit approval"}  false
C 2027-01-02 baseline.groups[0].expires: expired on 2026-11-04; remove or renew through explicit approval
1 {"ok":false,"code":"LINT_POLICY_INVALID","error":"baseline.groups[0].expires: expired on 2026-11-04; remove or renew through explicit approval"}  false
P 2026-11-04 policy.kubernetes_policy_packs[0].path: file does not exist: kubernetes-policy-pack-default.json
1 {"ok":false,"code":"LINT_POLICY_INVALID","error":"policy.kubernetes_policy_packs[0].path: file does not exist: kubernetes-policy-pack-default.json"}  false
P 2026-11-05 policy.kubernetes_policy_packs[0].path: file does not exist: kubernetes-policy-pack-default.json
1 {"ok":false,"code":"LINT_POLICY_INVALID","error":"policy.kubernetes_policy_packs[0].path: file does not exist: kubernetes-policy-pack-default.json"}  false
P 2027-01-02 policy.kubernetes_policy_packs[0].path: file does not exist: kubernetes-policy-pack-default.json
1 {"ok":false,"code":"LINT_POLICY_INVALID","error":"policy.kubernetes_policy_packs[0].path: file does not exist: kubernetes-policy-pack-default.json"}  false
```

### D/stage.mjs

```
import fs from 'node:fs'
import {executeFull} from './skills/nova/plugins/lint/src/stage.ts'
import {execute} from './skills/nova/plugins/delivery-lint/src/stage.ts'
import {registerKubernetesPolicyTools} from './skills/nova/plugins/lint/src/engine/kubernetes-policy-tools.ts'
import {validateLintPolicy} from './skills/nova/plugins/lint/src/engine/policy.ts'
import {validateLintReport} from './skills/nova/plugins/lint/src/engine/report-contract.ts'
import crypto from 'node:crypto'
let {report,expected}=new Function('crypto',fs.readFileSync('skills/nova/plugins/lint/tests/report-contract.test.mjs','utf8').split('const policyDigest =')[1].split('function hostile')[0].replace(/^/,'const policyDigest =')+';return {report,expected}')(crypto)
for(let i of ['red','empty','error','red2']){
let r=report(),n=0
if(i==='empty'){r.tools={};for(let k in r.summary)r.summary[k]=0}
if(i==='error'){Object.assign(r.tools.fixture,{status:'error',error:'ENOENT',code:'tool-missing'});r.summary.total_errors=r.summary.total_blocking=0;r.summary.tools_failed=1;r.summary.tools_ok=0}
try{validateLintReport(r,expected)}catch(e){console.log(i,e.message)}
try{let z=await executeFull({workingDirectory:'.',project:'fixture'},{contract:{config:{policyPath:'p',policyProject:'fixture'}},invoke:async k=>k==='lint.execute'?{report:r}:{artifact:{id:++n}}});console.log(i,z.outcome,n)}catch(e){console.log(e.message)}}
for(let s of [null,'/app','/bad','error','/app']){
let n=0,z=await execute({moduleId:'M',dockerfile:s?'Dockerfile':null,staticPath:'/app'},{invoke:async k=>{if(k==='artifacts.write')return {artifact:{id:++n}};if(s==='error')throw Error('EIO');return {content:'FROM scratch\nCOPY src '+s+'\n'}}});console.log(s,z.outcome,z.reason?.code,n)}
let p=process.cwd()+'/state/lint-config/lint-policy.json',policy=validateLintPolicy(JSON.parse(fs.readFileSync(p)),p,{today:'2027-01-02'}),tool;registerKubernetesPolicyTools(t=>tool=t)
let z=await tool.run({repoRoot:process.cwd()+'/../fixture',policy,policyProject:policy.projects[0]});console.log(z.findings.map(f=>f.message),z.evidence)
```

### stage.log

```
red request_fix 1
empty report.tools: expected exact tool inventory: fixture
empty passed 1
error blocked 1
red2 request_fix 1
null passed undefined 1
/app passed undefined 1
/bad request_fix delivery_lint.static_path_mismatch 1
error request_fix delivery_lint.dockerfile_unavailable 1
/app passed undefined 1
[
  "Job/t03 container 'app' does not declare required environment variable REDIS_HOST.",
  "Job/t03 container 'app' has no readinessProbe.",
  "Job/t03 container 'app' has no livenessProbe.",
  "Job/t03 container 'app' has no CPU limit.",
  "Job/t03 container 'app' has no memory limit."
] [
  {
    kind: 'raw-manifest',
    source: 'http.yaml',
    sha256: 'd51829dcb4786beed856ffbd0c64de57b6fe4cbf422e1c96e594c887b4c534bf',
    bytes: 159
  },
  {
    kind: 'policy-pack',
    source: 'kubernetes-policy-pack-default.json',
    sha256: '3c0e2815bc1154e89fdeca2623adbc5018a4b6348f966bdec6dadf82cbc32781',
    bytes: 1050
  }
]
```

Die getrennte Stage-Probe mit einem synthetischen Adapter zählt je einen Schreibaufruf. Der vollständige Validator verwirft das leere Inventar, executeFull akzeptiert es. Ein deklarierter Toolfehler blockiert. Beim Dockerfile führen EIO und falscher COPY beide zur Reparatur trotz verschiedener Ursache. Ein erneuter korrekter COPY besteht. Der einmalige Job ohne Dienst erhält neben Ressourcenfunden beide Probe-Anforderungen. Die Eignung dieser Regeln für Batch bleibt offen. Den wirksamen Packdigest, getrennte Toolfehler und den genauen Pfadvergleich erhalten. Für die Abnahme den Pflichtumfang vor der Antwort festhalten und nur gegen dieselbe Revision auswerten. Bei request_fix ohne finales on ist STAGE_REMEDIATION_UNDECLARED am Reducer zu erwarten. Das ist eine statische Grenze, kein ausgeführter Reparaturversuch.
