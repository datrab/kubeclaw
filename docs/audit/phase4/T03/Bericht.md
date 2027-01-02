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

## E08 · Ausführung und Entscheidung

Die stärkste zusammenhängende Gegenprobe ist C08 → C08-I. Die Dateien werden dieselben gebliebenen Bytes einer Ausführung zugeordnet. Ein erfolgreiches Kommando ersetzt keine Fallliste. Der Import prüft bei JUnit mindestens einen ausgeführten Fall, aber keine unabhängige Liste der Pflichtfälle. Die folgenden Gate-Vektoren sind davon getrennt.

`node gate.mjs` mit D-Fixture, AJV 8.20.0 und ajv-formats 3.0.1. Je Zeile ein synthetischer Plan, eine lokale Auswertung. Spalten nach ID sind importierte Attempts, Effekt, Coverage, Zustand, Stage, Grund und zwei Wahrheitswerte für Plan und Knoten. Echte Ergebnis-, Status- und Receiptprüfung ab verifyCompletedResult, kein Dispatch oder vollständiger Jobvalidator. Keine der übermittelten Assertion-Zahlen ist ein beobachteter Runnerstart. Der erste Pflichtfall hat im doneSkip-Vektor null Ausführungen. Der Unterschied zu noAttemptV2 entsteht bereits vor der Coverage. Beim advisory-Vektor bleibt die Warnung im Text, das boolesche Ergebnis ist positiv. Ohne Bindung ist keine Aussage über Pflichterfüllung zulässig. Der geänderte Plan wird abgewiesen. again ist eine frische Kontrolle.

`timeout 25 node matrix.mjs` prüft Wiederverwendung, Checkpoint und drei lokale Kinder. Das dritte Argument in der Kindmessung ist der gemeldete Exit, der Prozess liefert separat 0. Nur das Vergleichsfragment von Prism zwischen Baselinevergleich und Ausgabe wurde isoliert ausgewertet. Keine Livebefehle. Mit `timeout 20 node tests/verification/e2e/audit-failure-matrix-contracts.mjs --suite full-pipeline-smoke --json` zuerst fehlende nginx-project-Fixture in der Teilkopie, nach Ergänzung aus D success in fresh und restored ok. Mit `--suites '' --json` ebenfalls ok, jedoch null Materialisierungen. In beiden Fällen null Pipelineausführungen.

`python parity.py` aus dem Elternordner von D. Temporäre Eingaben ausschliesslich ausserhalb von D. L16 betrifft den direkten CLI-Leser check-suite-parity-ledger, kein Aufruf im D-Root-package.json. Unit und Visual sind eigenständige Leser. Der direkte CLI-Vertrag bleibt auch ohne belegten npm-Aufruf relevant. 1/0 und 0/1 scheitern, 0/0 bei deklariertem Soll 1 besteht. Für Phase 5 dieselben Einzelbelege, falschen IDs und fehlenden Dateien gegen ein separat eingefrorenes Soll mit Versionsbindung erneut auswerten. Bis zur Übereinstimmung im Schattenbetrieb alte Autorität und Originalbelege erhalten, bei Abweichung zur alten Auswertung zurückkehren und Freigabe offen lassen. Kein Ersatz nachgewiesen oder beschlossen.


### D/gate.mjs

```
import {plan,completed} from './tests/fixtures/test-gate/remote-plan.mts'
import {verifyCompletedResult,decide} from './skills/nova/core/test-gates/remote-result-authority.ts'
import * as C from '@kubeclaw/pipeline-test-gate-contract'
import {parseGateDecision,gateDecisionStageResult,gateDecisionEvidence} from '@kubeclaw/pipeline-test-gate-contract/gate-decision'
import crypto from 'node:crypto'
let sha='sha256:'+'a'.repeat(64),git='git:'+'a'.repeat(40)
for(let t of ['green','missing','red','doneSkip','noAttempt','noAttemptV2','warn','warnV2','cleanup','stale','again']){
try{
let p=plan(t.startsWith('warn')?'advisory':'blocking',null)
p.runId='run:t03-'+t
if(!['warn','noAttempt'].includes(t)){
let u={schemaVersion:'gate-coverage.v1',projectId:'project',kind:'module',baseRevision:'a'.repeat(40),modules:[{moduleId:'module',ownedPaths:['api'],requirements:[{id:'a1',statement:'A1 equals four.'}]}],integrationRequirements:[],requiredChecks:[{checkId:'check',requirementRefs:[{moduleId:'module',requirementId:'a1'}],nodeIds:[t==='missing'?'absent':'test']}]}
p.coverage={policy:{...u,policyDigest:C.gateCoverageDigest(u)},excludedNodeIds:[]}}
p.planDigest=C.resolvedTestPlanDigest(p)
let j={jobId:'job:t03-'+t,plan:p,submittedAt:p.createdAt,requestDigest:sha,pipelineStageId:'gate',sourceSnapshot:{revision:git,tree:git,archiveContentDigest:sha}}
let {result:r,status:s}=completed(j,{outcome:t.startsWith('warn')||t==='red'?'failed':'passed',cleanup:t==='cleanup'})
let a=r.attempts[0],n=r.nodes[0]
function seal(x,d){x.resultDigest=d;x.receipt.receiptDigest=C.remotePlanDigest({authorityId:'test-runner:'+p.planDigest,receiptId:x.receipt.receiptId,resultDigest:d})}
if(t==='doneSkip'){a.outcome=n.outcome='skipped';a.counts.passed=0;a.counts.skipped=1;a.summary='skipped';seal(a,C.attemptResultDigest(a))}
if(t.startsWith('noAttempt')){r.attempts=[];Object.assign(n,{state:'skipped',outcome:'skipped',attemptIds:[],finalAttemptId:null,skipReason:'unexpected'})}
seal(n,C.nodeResultDigest(n));r.resultDigest=C.remotePlanResultDigest(r);r.receipt=C.remotePlanResultReceipt(j.jobId,r.resultDigest)
let b=Buffer.from(JSON.stringify(r));s.result={...s.result,resultDigest:r.resultDigest,sizeBytes:b.length,contentDigest:'sha256:'+crypto.createHash('sha256').update(b).digest('hex')}
if(t==='stale'){p.nodes[0].timeoutMs++;p.planDigest=C.resolvedTestPlanDigest(p)}
verifyCompletedResult(j,s,r)
let d=parseGateDecision(decide(j,s,r)),z=gateDecisionStageResult(d)
console.log(t,r.attempts.length,d.nodes[0].effect,d.coverage?.checks[0].state,d.state,z.outcome,z.reason?.code,gateDecisionEvidence(d).map(x=>x.passed))
}catch(e){console.log(t,e.message.slice(0,200))}}

```

### gate.log

```
green 1 passed passed passed passed undefined [ true, true ]
missing 1 passed missing failed request_fix test_gate.failed [ false, true ]
red 1 failed failed failed request_fix test_gate.failed [ false, false ]
doneSkip 1 passed passed passed passed undefined [ true, true ]
noAttempt 0 skipped undefined passed passed undefined [ true, true ]
noAttemptV2 0 skipped skipped failed request_fix test_gate.failed [ false, true ]
warn 1 advisory_failure undefined passed passed undefined [ true, true ]
warnV2 1 advisory_failure advisory failed request_fix test_gate.failed [ false, true ]
cleanup 1 execution_error failed execution_error blocked test_gate.execution_error [ false, false ]
stale NOVA_REMOTE_RESULT_OWNERSHIP_MISMATCH
again 1 passed passed passed passed undefined [ true, true ]

```

### D/matrix.mjs

```
import {readReusedCapabilityProbeResult as read} from './tests/verification/e2e/check-real-e2e-capabilities.mjs'
import {validateCheckpointState} from './tests/verification/e2e/checkpoints.mjs'
import {runScenario} from './tests/verification/e2e/run-real-pipeline-failure-matrix.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
for(let failures of [undefined,[],[{ok:false}]])console.log('reuse',failures,read({REAL_E2E_CAPABILITY_PROBE_RESULT_JSON:JSON.stringify({id:'t03',ok:true,checks:[{ok:false}],failures})}).ok)
for(let t of ['own','foreign','terminal','absent']){
let d=t+'/v2-runtime/runs/demo/';fs.mkdirSync(d,{recursive:true});fs.writeFileSync(t+'/progress.json','{}');fs.writeFileSync(d+'effects.jsonl','')
let e=t==='absent'?[]:[{type:'attempt.completed',identity:{runId:t==='foreign'?'other':'demo',stageId:'architecture'},payload:{outcome:'passed'}}]
if(t==='terminal')e.push({type:'run.failed'})
fs.writeFileSync(d+'events.jsonl',e.map(entry=>JSON.stringify({entry})+'\n').join(''))
let v=validateCheckpointState({checkpoint:'pre-forge',swarmDir:t});console.log(t,v.ok,v.missing)}
let scenario='retry-buster-pass-echo-rejects'
for(let [id,ok,exit_code] of [['wrong',true,1],[scenario,false,1],[scenario,true,0]]){
let obj={ok,scenario:{id},exit_code,errors:exit_code?[{reason:'FAILED'}]:[]}
fs.writeFileSync('child.mjs','import fs from "node:fs";fs.writeFileSync(process.argv[process.argv.indexOf("--result-path")+1],'+JSON.stringify(JSON.stringify(obj))+')')
let z=await runScenario({mode:'full',scenario,runnerPath:'./child.mjs',scenarioTimeoutMs:5000,happyPathTimeoutMs:5000,rateLimitTimeoutExtensionMs:0})
console.log(id,ok,exit_code,z.exit,z.ok,z.result?.scenario)}
let s=fs.readFileSync('tests/verification/live/prism-production-failures.mjs','utf8')
let compare=new Function('assert','defects','corrected','checks',s.slice(s.indexOf('assert.equal(defects.baselineDigest'),s.indexOf('console.log')))
let report=a=>({baselineDigest:'same',results:['visual-reg','a11y'].flatMap(suite=>a.map(status=>({suite,status})))})
for(let a of [['PASS'],['FAIL'],['PASS','FAIL']])try{compare(assert,report(['FAIL']),report(a),[]);console.log(a,true)}catch(e){console.log(a,e.message)}

```

### matrix.log

```
reuse undefined false
reuse [] true
reuse [ { ok: false } ] false
own true []
foreign true []
terminal true []
absent false []
wrong true 1 {
  code: 0,
  signal: null,
  timed_out: false,
  rate_limit_timeout_extended: false,
  rate_limit_timeout_extensions: 0
} true { id: 'wrong' }
retry-buster-pass-echo-rejects false 1 {
  code: 0,
  signal: null,
  timed_out: false,
  rate_limit_timeout_extended: false,
  rate_limit_timeout_extensions: 0
} false { id: 'retry-buster-pass-echo-rejects' }
retry-buster-pass-echo-rejects true 0 {
  code: 0,
  signal: null,
  timed_out: false,
  rate_limit_timeout_extended: false,
  rate_limit_timeout_extensions: 0
} true { id: 'retry-buster-pass-echo-rejects' }
[ 'PASS' ] true
[ 'FAIL' ] Buster did not pass the corrected visual-reg result
[ 'PASS', 'FAIL' ] true

```

### parity.py

```
import os,json,subprocess,tempfile,pathlib
root=os.path.abspath('D')
def go(path):
 z=subprocess.run(['node',root+'/'+path],capture_output=True,timeout=8,text=True);print(path.split('/')[-1],z.returncode,z.stdout.strip() or next((x for x in z.stderr.splitlines() if 'Error' in x),'rejected'))
def put(path,obj):open(path,'w').write(json.dumps(obj))
u='tests/verification/contracts/check-pipeline-unit-parity-ledger.mjs';v='tests/verification/contracts/check-pipeline-visual-parity.mts'
with tempfile.TemporaryDirectory() as td:
 os.chdir(td);os.makedirs('docs/architecture');b='docs/architecture/pipeline-test-gate-'
 go(u);go(v)
 open(b+'unit-baseline.md','w').close()
 for n in [0,1]:
  put(b+'unit-parity-ledger.json',dict(schemaVersion='pipeline-test-gate-unit-parity-ledger.v1',suite='unit',baseline=b+'unit-baseline.md',entries={},expectedItemCount=n,productionAcceptance=dict(status='pending-deployment',requiredCommand='./scripts/deploy.sh nova-unit-preflight',receipt='dist/verification/unit-production-receipt.json'),cutover=dict(status='complete',scope='source',phase=10,authority='replacement-only',proof='tests/verification/contracts/check-pipeline-phase10-cutover.mts')))
  go(u)
 open('proof','w').write('A')
 for n,proof in [(1,['proof']),(1,[]),(1,['gone']),(0,[])]:
  put('input',dict(items=[dict(id='A')]*n,expectedItemCount=n));put(b+'visual-parity-ledger.json',dict(baseline='input',entries={'A':dict(status='proved',rationale='independent case A verified',proof=proof)} if n else {}));go(v)
 for a,j in [(1,1),(1,0),(0,0),(0,1),(1,1)]:
  put('a',dict(items=[dict(id='A')]*a,expectedItemCount=1));put('j',dict(schemaVersion='pipeline-test-gate-suite-parity-ledger.v1',baseline='a',entries={'A':dict(status='proved',rationale='independent case A verified',proof=['proof'],disposition='preserved')} if j else {},expectedItemCount=1,authority=dict(old='authoritative',replacement='shadow-only')))
  z=subprocess.run(['node',root+'/scripts/check-suite-parity-ledger.mjs','a','j'],capture_output=True,text=True,timeout=8);print(a,j,z.returncode,z.stdout.strip())

```

### parity.log

```
check-pipeline-unit-parity-ledger.mjs 1 Error: ENOENT: no such file or directory, open 'docs/architecture/pipeline-test-gate-unit-baseline.md'
check-pipeline-visual-parity.mts 1 Error: ENOENT: no such file or directory, open 'docs/architecture/pipeline-test-gate-visual-parity-ledger.json'
check-pipeline-unit-parity-ledger.mjs 0 {"ok":true,"suite":"unit","parityItems":0,"dispositions":{},"statuses":{}}
check-pipeline-unit-parity-ledger.mjs 1 AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
check-pipeline-visual-parity.mts 0 {"ok":true,"phase":"visual-parity","items":1}
check-pipeline-visual-parity.mts 0 {"ok":true,"phase":"visual-parity","items":1}
check-pipeline-visual-parity.mts 1 AssertionError [ERR_ASSERTION]: missing proof gone
check-pipeline-visual-parity.mts 0 {"ok":true,"phase":"visual-parity","items":0}
1 1 0 {"ok":true,"parityItems":1,"dispositions":{"preserved":1},"authority":{"old":"authoritative","replacement":"shadow-only"}}
1 0 1 
0 0 0 {"ok":true,"parityItems":0,"dispositions":{},"authority":{"old":"authoritative","replacement":"shadow-only"}}
0 1 1 
1 1 0 {"ok":true,"parityItems":1,"dispositions":{"preserved":1},"authority":{"old":"authoritative","replacement":"shadow-only"}}

```
## Unabhängige Kontrollläufe T03-C am Produkt D

Lokale Teilproben mit Node v24.24.0 und den unveränderten D-Quellen. Dateien, Kindprozesse und Loopback waren real. Die lokalen Adapter für command.execute und network.http belegen keine Buster-Isolation, Zustellung oder Nova-Freigabe. Die folgenden IDs sind lokale Messkennungen. Keiner dieser Aufrufe startete einen Agenten, einen Clusterjob oder ein Modell. Die Proben im Bericht sind für frische Wegwerfkopien angegeben.

### C10 · Policy und Bericht

`timeout 10 node lint.mjs` ruft für den absoluten Standardpfad charts/kubeclaw/files/config/lint-policy.json und für den Rückgabepfad von `writeRunLintPolicy(root,state,{policyProject:"http",rawManifests:["http.yaml"],helmCharts:[]})` aus tests/verification/e2e/manifest-lint-production.mts jeweils `validateLintPolicy(JSON.parse(fs.readFileSync(p)),p,{today})` auf. D-Validator skills/nova/plugins/lint/src/engine/policy.ts ab Z. 225. HTTP nutzt nur die vom vorhandenen Writer erzeugte separate Testkonfiguration. Der Standard blieb unverändert. Am 04.11.2026 liefert workspace 31 Tools, eine Baseline-Ausnahme und ein Pack. Am 05.11.2026 und 02.01.2027 verwirft der Validator baseline.groups[0].expires wegen Ablauf am 04.11. Das HTTP-Profil liefert jeweils 31/0/1. Diese sechs Prüfungen zählen Deklarationen. Der Validator startet keine Werkzeuge.

Nach Ergänzen der D-Workspace-Imports und yaml 2.9.1 ergibt `timeout 10 node scripts/run-lint-report.mjs --policy charts/kubeclaw/files/config/lint-policy.json --policy-project workspace --include-debt --output deb.json` Exit 1, LINT_POLICY_INVALID mit demselben Feld und Datum, keine Datei. engine/index.ts Z. 85 lädt vor Z. 116. Der Bereinigungsbericht ist auf diesem Weg nicht erreichbar. Fehlende SDK-Imports im ersten Aufbau sind kein Produktbefund.

### C08 · Fallidentität und Pflichtabdeckung

Lokales S1-Repository, Sollcommit d04116b063b0f3b11b271ccc95a16be099254093 vor der Fixture 00516710e9e8283dd1dcbf1f538df7ecbdfc4bcb. A1 prüft 2→4, A2 bei x die Ausnahme „invalid input“, O1 ist eine optionale Kontrollassertion. `timeout 30 node dc.mjs` ruft skills/buster/plugins/direct-command/src/provider.js Z. 140–205 mit executable node, args [run.mjs, Modus], junit-required, Bericht a (report.xml, application/xml), separatem Evidenzordner und 3 s Kindfrist auf. invoke führt spawnSync mit dem aktuellen Node aus. Die Kindprozesse protokollieren Start und Ende um jede Assertion und schreiben je ausgeführtem Test ein testcase-Element in testsuite. Nur old übernimmt die Datei von ctrl und schreibt nichts. Nur exit verwendet exit-code ohne Berichtsdeklaration. `timeout 10 node final.mjs` liest die übernommenen report-a.xml mit junit-report-adapter/src/adapter.js Z. 347–365 (8002e521e0aed7c0c788c3d982fe55c0cb016d58), adapt mit Limits 100/100/10 und application/xml. Anschliessend finalizeDirectCommandReports({outcome:'passed',findings:[]},[report],true) wie im Pflichtzweig runner.ts Z. 1469–1513, report-finalizer.ts Z. 4–40. Der letzte Schritt ist eine gezielte Wiederbewertung der Originaldateien mit dem beobachteten Prozessurteil.

| C08-Modus | Gestartet und beendet | Empfänger |
|---|---|---|
| ctrl | A1 A2 O1 | 3 bestanden |
| old | keine | 3 bestanden, identische SHA-256 a0495828f981e7451d0b8c63699b7e6ec8ac6900d054ecce2cf153c4e5076eb5 |
| empty | keine | leere Suite, TEST_REPORT_ZERO_CASES |
| skip | A1 O1 | 2 bestanden, A2 skipped, Gesamturteil passed |
| missing | A1 A2 O1 | Datei fehlt, ENOENT vor Adapter |
| exit | keine | ein erfolgreicher Prozess, keine JUnit-Auswertung |
| warn | A1 A2 | O1 nur als Warnung im Rohlog, 2 bestanden |
| recover | A1 A2 O1 | frische Datei, 3 bestanden |

Alle acht Kindprozesse endeten mit 0. Der Provider meldete siebenmal passed mit total=1 und brach einmal beim Kopieren ab. Die Prüfung einzelner Pflicht-IDs ist eine unabhängige F1-Erwartung. Der Finalizer verlangt mindestens einen ausgeführten Fall. Ein separater Einzelfall mit skipped ergab korrekt TEST_REPORT_NO_EXECUTED_CASES. Abnahme für den Neubau verlangt frische, versuchsgebundene Belege für A1 und A2. Ein optionaler Beitrag darf ihre Abwesenheit nicht verdecken.

### C08-L · Coverage

`timeout 10 node cov.mjs` übergibt je Datei den tatsächlichen file-URL, Byteumfang und SHA-256 an coverage-budget/src/provider.js Z. 8–98, text/lcov, minimumLinePercent 90. Zwei DA mit je einem Treffer ergeben 100 % bei LF=LH=2, ebenso bei LF=100 und LH=2 trotz 2 % laut Zusammenfassung. Ein Treffer bei zwei DA ergibt failed 50 % trotz exitCode 0. Ohne Eingabe, mit leerer Datei und mit unpassendem Digest erfolgen getrennte Ablehnungen COVERAGE_INPUT_REQUIRED, COVERAGE_LCOV_EMPTY und COVERAGE_INPUT_DIGEST_MISMATCH. Frischer Kontrollversuch wieder 100 %. `timeout 10 node more100.mjs` reproduziert AC135-C bei 100 % Budget mit den Zeilen SF:a, DA:1,1, LF:2, LH:1 jeweils mit und ohne end_of_record. Beide Male passed 1/1 trotz 1/2 im Summenpaar. Diese Messung prüft die Konsistenz des Berichts. Sie erlaubt keine Aussage zur tatsächlichen Abdeckung des Produktcodes.

Die beiden D-Bestandstests `timeout 10 node skills/buster/plugins/direct-command/tests/live-function.test.ts` und `timeout 10 node skills/buster/plugins/coverage-budget/tests/live-function.test.ts` melden jeweils ok=true.

### C09 · Ursachen und Empfänger

`timeout 20 node api.mjs` führt api-flow/src/provider.js Z. 102–150 über fetch mit 2 s Frist gegen einen Node-HTTP-Dienst auf 127.0.0.1 aus. Ein getrennter http.get-Client liest je verfügbarem Dienst vor dem Provider GET /double/2. Sein Zugriff zählt nicht zum Provider. Ein Flow v1 mit einem Schritt a1 erwartet 200 und Text 4. In ctrl bestätigt die Datei api-flow-result.json passed. Bei HTTP 500 und gleichem Inhalt entspricht der unabhängige Messwert dem Report „Expected status 200; received 500.“ Ohne expect meldet derselbe Provider bei derselben 500-Antwort passed. Nur die erste Abweichung ist hier als Verletzung des vorgegebenen HTTP-Vertrags an die Implementierung zu geben. Fehlt der Sollwert, muss der Testverantwortliche die Aussage klären.

Status 700 als Erwartung führt vor dem Abruf zu API_FLOW_EXPECT_INVALID. Bei gestopptem Server entsteht ECONNREFUSED. Nur den Dienst auf demselben Port neu zu starten liefert wieder 200, Text 4 und passed. In lost verwirft der Adapter nach vollständig gelesenem 200 die Antwort vor Übergabe an den Provider. In missing-report fehlt das Evidenzverzeichnis beim Schreiben nach 200, ENOENT. Beide Male bleibt das Ergebnis ohne Datei. Die acht Varianten erzeugen sechs Provideranfragen und vier gespeicherte Reports. Eingabefehler gehören zum Testautor, Verbindungsfehler zum Dienstbetrieb, fehlende Belege zur Laufzeit und Evidenzablage. Bei unbestätigter Wirkung vor Wiederholung den Empfänger lesen. Der Loopback-GET belegt keine Einmaligkeit von Schreibzugriffen.

Zwei weitere Einzelfallberichte mit error bzw. failure in final.mjs ergeben beim Adapter errored=1 bzw. failed=1. Der Finalizer fasst beide zu failed=1 und „1 JUnit case(s) failed or errored.“ zusammen. Für Routing Rohfall und Fehlermeldung erhalten. `timeout 10 node oa2.mjs` prüft openapiContractTool().run mit yaml 2.9.1, D-Toolauswahl und changedFiles=[f1/openapi.json], OpenAPI 3.0.3, /a. Gültiges GET ergibt 0, get:{} zwei Fehler für ID und Antworten. trace:{}, get:null und GET mit leerer ID und responses:[] ergeben jeweils 0. openapi-tool.ts Z. 29–41 überspringt TRACE und falsy-Werte, Arrays gelten als Objekte. Der lokale Leser beweist keine vollständige Spezifikationsprüfung.

### C08-J · Originaler Import bis zur gespeicherten Entscheidung

Nach Auflösung der D-Workspaces und Prüfung der sechs AJV-Abhängigkeiten einschliesslich ajv 8.20.0 und ajv-formats 3.0.1 gegen die Integritätswerte des D-Lockfiles lief `timeout 30 node tests/verification/contracts/check-junit-executed-required.mts` mit Exit 0 und PASS. Blob 49d026b2e2526113914796beb9afbc240e107e0e, Z. 103–172. Sechs Node-Kinder, davon zwei mit nachträglichen XML-Vertragsvektoren für zero und errored. Die Schleifen über blocking/advisory und eindeutige Remote-Urteile ergeben 17 Import- und Wiederleseprüfungen. Auch bei übermitteltem passed enden im Pflichtmodus all-skipped, zero, failed und errored mit failed und request_fix. Mixed mit einem ausgeführten und einem übersprungenen Fall besteht. Advisory blockiert in diesen Vektoren nicht. Der Finalizer verwirft zero bereits vor dem separat angesetzten Import. Bei allen 17 wird nach erneuter Öffnung derselbe decisionDigest geprüft. Der Test räumt das temporäre Verzeichnis auf. Diese Kontrolle nutzt lokale HTTP-Vertragsantworten und echte Nova-Importlogik. Sie ist unabhängig von C08 und belegt weder native Runner noch die Übernahme des alten F1-Berichts durch Nova.

### C08-I · Dieselben F1-Bytes am Nova-Empfänger

`timeout 45 node tests/verification/contracts/f1.mts` nutzt in einem separaten lokalen Harness die Hilfen des obigen D-Tests Z. 1–103, 121–127, 129–170 und 172. Für ctrl, old, skip, warn und recover wird jeweils ev-<Modus>/report-a.xml von C08 gelesen, child.status=0 laut Kindprotokoll, mode=blocking. Die synthetische Remote-Hülle stellt jeweils einen erfolgreich abgeschlossenen Versuch dar, die Datei und ihr Digest stammen aus C08. Der Plan kennt nur einen blockierenden JUnit-Knoten, keine einzelnen F1-Pflicht-IDs. Keine vorhandene Assertion wurde geändert. Alle fünf Importe und Stage-Abbildungen melden passed, die Dateiablage liefert nach Wiederöffnung jeweils denselben Entscheidungsdigest. Bei old bestätigt dies trotz null neuen Assertions 3/3, bei skip trotz fehlendem Pflichtfall A2 2+1 skipped. Entscheidungsdigests old 55c621c1da174c6b32888e467dc8ee0a407340d06f6bdb603f04e66daea5aea0 und skip 59fb87f9bfb470f7816d846bd0f8d0c8394132ce9f73733f10e8d5c1b1afd41c. Kein Nachweis eines nativen Remote-Laufs, einer nachgelagerten Pipeline-Summary oder einer Produktivfreigabe. Der Adaptervertrag trägt die fachliche Identität und Aktualität der erwarteten Fälle nicht bis in diese Entscheidung.
