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

Die stärkste zusammenhängende Gegenprobe ist C08 → C08-I. Der Import liest die unveränderten XML-Bytes des jeweiligen Providerlaufs. Ein erfolgreiches Kommando ersetzt keine Fallliste. Der Import prüft bei JUnit mindestens einen ausgeführten Fall, aber keine unabhängige Liste der Pflichtfälle. Die folgenden Gate-Vektoren sind davon getrennt.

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

## E09 · Reaktion und Nachweisgrenze

Ein fehlender Sollwert geht an den Testverantwortlichen. Verbindungsausfall und fehlender Report brauchen getrennte Diagnosen für Betrieb und Evidenzablage. Bei gültigem Vertrag und bestätigter falscher Antwort ist der Service zuständig. Das ist die Zuordnung für den Neubau. Der Bestand lässt diese Unterscheidung an mehreren Stellen verloren gehen. Keine reale Reparatur oder Zuweisung ausgelöst. Die folgenden IDs bezeichnen unabhängige Versuche. C09 und h5 haben verschiedene Antworten nach dem Neustart.

### T03 · Gegenproben an Provider und Leser

Modus L an D. Auf einer Wegwerfkopie aus der Repositorywurzel mit Node 24.24.0 und `timeout 30s node probe.mjs`. Der unten zugehörige Versuchscode verwendet keine Installation. Für den Wiederholungslauf den Code in der temporären D-Wurzel ablegen. Messfenster bis Rückgabe oder Prozessfrist, HTTP 1 s, lokale Kindprozesse 2 s. Die erste CLI-Kalibrierung mit 250 ms lief auch für beide Kontrollen ab und wurde verworfen. Die gemeldeten drei CLI-Werte stammen gemeinsam aus dem anschliessenden Lauf mit 2 s. Keine produktiven Starts, Modelle, Cluster- oder externen Anfragen. Je Provider-ID genau ein direkter Aufruf. Keine Orchestratorversuche oder Aussage zur späten Zustellung. Testverzeichnisse nach Auslesen entfernt, lokaler Dienst gestoppt. Präfix t03fault für synthetische Providerläufe. Identische Eingabe bei Wiederholung mit separatem Messverzeichnis. Die Fragmente verwenden unveränderte Quellzeilen, ihre Umgebung ist synthetisch. Kein Schluss auf einen vollständigen installierten Runner.

#### E08

- **c1–c4** · coverage-budget/src/provider.js 14–40, 56–96. Mindestwert 100. LF=1/LH=1 und DA:1,1 ergibt 100 %. Nur LF auf 2 zu setzen ergibt weiterhin 100 %, obwohl LH/LF 50 % ergibt und der zweite Detailwert fehlt. Die tatsächliche Deckung ist damit unbekannt. Mit explizitem DA:2,0 misst der Leser 50 % und scheitert sogar bei Exit 0. Ohne Artefakt COVERAGE_INPUT_REQUIRED. Integrität der Datei und inhaltliche Konsistenz getrennt prüfen. Diese Zeilendeckung sagt nichts über Pflicht-AC aus.
- **d1–d3** · direct-command/src/provider.js 139–181, junit-report-adapter/src/adapter.js 347–364 und engine/test-gates/report-finalizer.ts 4–40. Je ein realer Node-Leerprozess über lokalen Adapter, drei Starts und Enden, null aktuelle Fälle. d1 ohne Datei ENOENT. Vor d2 eine alte positive A1-Datei abgelegt. Vor d2 und d3 jeweils den Inhalt gelesen, nach Kopie digestgleich, je eine positive JUnit-Auswertung. Keine zweite fachliche Leistung. Der Runner muss die Entstehung im aktuellen Versuch belegen. Bei fehlendem Beleg ist zuerst die Ausgabe des Testprogramms zu prüfen.
- **j1/j2** · gleicher positiver Einzelfall, unabhängig null fehlgeschlagene Fälle. Nur das Suite-Attribut failures wechselt von 0 auf 1. Beide Importe liefern 1 passed. Widerspruch an Reporter und Adapter zurückgeben. **j5/j6** schützen dagegen vor rein übersprungenen Tests im Pflichtmodus und leerem Bericht mit TEST_REPORT_NO_EXECUTED_CASES bzw. TEST_REPORT_ZERO_CASES. Das belegt keine allgemeine Skip-Sperre.
- **a1–a3** · axe/src/provider.js 69–85, 107–114. Je ein synthetisches browser.axe-Ergebnis für dieselbe Desktop-Route. Ein gemeldeter Pass und null Regeln ergeben beide passed, total 1 bzw. 0. Ein verletzter Knoten erzeugt failed. Tatsächlich im Browser ausgeführte Regeln in diesem Versuch 0. Echte Regelauswahl und Laufwirkung bleiben BLOCKED.
- **l5–l7** · Nova lint/src/engine/container-yaml-tools.ts 12–68, parsers.ts 4–10. Ein Dockerfile, synthetisches Toolresultat. Dasselbe X-Diagnoseobjekt in einer Liste ergibt einen Fehler, direkt als Objekt bei Exit 0 null. Bei Exit 1 wird dagegen der failParse-Zweig erreicht. Den Formatfehler dem Werkzeugadapter zuweisen. Kein Hadolint-Prozess gestartet.

#### E09

- **h1–h7** · api-flow/src/provider.js 63–76, 110–113, 123–149. Der unabhängige Client erfasste lokal Status 500 und Text 4. Dieselbe Antwort scheitert mit Statusforderung 200 und Text 4, ohne Erwartung besteht sie. h3 Statusforderung 700 endet mit API_FLOW_EXPECT_INVALID vor dem Transport. Testautor zuständig. h4 nach Stop des Dienstes scheitert beim Abruf. Vor h5 kein Bericht zu h4 und genau eine empfangene Anfrage seit Start. Nur den Dienst auf demselben Port wieder gestartet, gleiche fachliche Eingabe, weiterhin 500 und damit failed. Infrastrukturwiederanlauf beseitigt die Assertion nicht. h6 empfängt 500 und verwirft die Antwort vor Übergabe, LOST_BEFORE_RECEIPT ohne neuen Bericht. h7 positive Gegenkontrolle mit 200 und Text 4. Insgesamt vier am Dienst gezählte Requests einschliesslich Aufnahme, vier Ergebnisdateien h1/h2/h5/h7. Nur bestätigte Vertragsabweichungen an den verantwortlichen Service, fehlenden Transport an den Betreiber, fehlende Assertion an die Testplanung. h6 ist kein Forge-Versuch und schliesst Q6-R04 nicht.
- **j3/j4** · Ein einzelnes error bzw. failure ergibt am Adapter errored=1/failed=0 bzw. 0/1. report-finalizer.ts 14–28 addiert beide zu einem failed, identische Summary. Rohzählung aufbewahren. Nova remote-result-authority.ts 117–120, 157–168 prüft beide Fehlerarten als Disjunktion. Bei blockierendem Check kann beides dieselbe Reaktion auslösen. Aus dem XML-Typ allein ist die Produktursache offen.
- **o1–o4** · openapi/src/provider.js 86–89, 190–257. Synthetische JSON-Antworten bei 200. Der 28. und der unmögliche 30. Februar 2026 um Mitternacht UTC bestehen. maxLength 1 akzeptiert x und verwirft 😀 mit einem Codepunkt, zwei UTF-16-Einheiten. Gegenprüfung am Schemaprüfer vor jeder Produktreaktion.
- **k1/k2** · kubernetes-fixture/src/provider.js 156–177. Zwei eingespeiste ok=false mit identischem Container-Exit 1, einmal Transport und einmal Assertion als Diagnose. Beide failed, readiness-Finding, Provider-Exit null. Die Summary bewahrt den Unterschied. Ohne failureEvidence führt der Quellzweig zu KUBERNETES_FIXTURE_PREPARATION_FAILED. Zuständigkeit nach Beleg, keine automatische Produktreparatur. Echte Controllerwirkung und tatsächliche Zuweisung bleiben BLOCKED.
- **l1–l4** · Nova lint/src/engine/openapi-tool.ts 6–56, direkter Objektleser. GET {} liefert zwei Fehler, TRACE {} keinen, GET mit operationId und responses als leere Liste keinen, gültiges GET ebenfalls keinen. Schema- und Methodenprüfung an Lint zurückgeben. Kein YAML-Loader oder vollständiger Lintlauf.
- **r1–r3** · nova-dispatch-retained-authority.test.mjs 73–83, 93, 103–104. Originalassertion Z. 83 mit synthetischem Store. Ablehnung vor Callback (0 Aufrufe) und assert.fail im unerwünschten Callback (1 Aufruf) bestehen. Normale Auflösung scheitert. Gleiche unqualifizierte Form bei Z. 93, qualifizierte Gegenprobe Z. 104. Nur Aussage zum Testorakel, kein Nachweis einer realen Autorisierung.
- **t1–t3** · check-project-compiler.mts 174, 192–195. Originalassertionen Z. 194 nach launch bei fehlender Ausgabe. Lokale Kindprozesse mit Status 0, 1, null/ETIMEDOUT. 0 wird verworfen, beide übrigen akzeptiert. Auch 1 enthält hier keine Fachdiagnose. Testautor muss Nachricht und Prozessfehler getrennt prüfen. Tatsächlicher Compiler im Probeprozess nicht gestartet.

#### E10 · statische Gegenprüfung

Standardpfad lint-policy.json 3 → lint-baseline.json 9 → policy.ts 240–241 → lint-governance.ts 12–14,39. Der Vergleich expires < today lässt den 04.11.2026 zu und verweigert den Folgetag sowie 02.01.2027. engine/index.ts 85 vor 116 und 119–134 schliesst bei diesem Fehler auch die eigene Ermittlung veralteter Fingerprints aus. scripts/run-lint-report.mjs 113–125,136–143 schreibt dann keinen neuen Bericht und setzt Exit 1. Ein alter Zielbericht beweist keine neue Ausführung. Das Urteil gilt nur für die gewählte Baseline.


## Unabhängige Prüfung vom Empfänger aus

Referenz D. Die unten aufgeführten Dateien stammen aus Einzelabrufen mit festem Commit. Die Blob-IDs stimmen mit `git hash-object` überein. Prüfungen in Node v24.24.0, L. Die beiden Befehle `timeout 5 node qa.mjs` und `timeout 5 node cover.mjs` führten reine Auswertungen aus. Pro Serie ein gestarteter und beendeter Prozess, keine externen Aufrufe, Modelle, Runnerstarts oder dauerhaften Produktwirkungen. Keine Probe erzeugte eine echte Run-, Attempt- oder Trace-ID. Die lokalen Kürzel benennen Eingaben. Nach jeder Auswertung wurde der Rückgabewert vor einer weiteren Eingabe gelesen. Die Wiederholungen prüfen deterministische Auswertung, keine Prozesswiederaufnahme.

**E10.** Von `lint/src/stage.ts` 25–55 und 84–101 rückwärts entsteht der Artefaktverweis erst nach Ergebnisprüfung. Der Toolfehler hat Vorrang vor blockierenden Findings. Eine ungültige Policy entsteht bereits in `engine/policy.ts` 234–264. Die Baseline geht dem Pack voraus. `engine/index.ts` 85–128 erreicht bei Ladeabbruch weder die Registry-Ausführung in 116 noch die Stale-Prüfung. Bei abgelaufener Standardbaseline kann ein zusätzlich fehlendes Pack verdeckt sein. Einen zweiten Defekt deshalb an gültigem Datum isolieren. Ein Ladefehler ist kein gemessener Stage-Rückgabewert `blocked` aus resultForReport. Dieser Zweig braucht einen gültigen Report.

**E08.** Von `buster-quality-gate/src/stage.ts` 19–49 zurück führt der Agenteninput nur über native Freigabe und aktivierten Agenten. `gate-decision.ts` 85–120 verwirft widersprüchliche Coverage-Erfolge, verdichtet aber skipped und advisory_failure im Agentenfeld auf true. Die Summary bewahrt den Unterschied. `remote-result-import.ts` 237–258 prüft abgeschlossene Ergebnisse vor der Entscheidung. In `remote-result-authority.ts` 70–80, 140–189 sind state=skipped ohne Attempt und completed mit outcome=skipped verschiedene Pfade. Ersterer erzeugt den Effekt skipped, Letzterer kann ausserhalb der JUnit-Pflicht trotz fehlender Arbeit den Effekt passed erhalten. Die nachgeschaltete Coverage kann den verlorenen Unterschied nicht rekonstruieren.

Gegenprobe QA1–QA6 mit der unveränderten Funktion coverageCheckStatuses in coverage.ts 98–112. Eine Anforderung A erwartet A1. Die Folge ergibt passed, skipped, advisory, missing, failed, passed. Einziger lokaler Resolver verweist auf D für canonical-json. Kein Schema- oder Remote-Importlauf. Der Leser unterscheidet fehlende und fehlgeschlagene Anforderungen. Bei nativem failed liefert gate-decision.ts 46–47 für beide request_fix. Das begründet noch keine konkrete Forge-Zustellung.

**E09.** In `api-flow/src/provider.js` 116–121 hängen Findings von den gespeicherten Fehlern und der Zahl ausgeführter Hauptschritte ab. Zeilen 103–114, 139–149 prüfen einen Status nur bei Deklaration. Ein Transportfehler wird erneut geworfen, bevor der Bericht geschrieben wird. Die Prüfung eines leeren Erwartungssatzes gehört dem Testautor. Ein falscher Status gegen eine gültige Erwartung braucht eine geprüfte Zielidentität, bevor das Produktteam übernimmt. Ein fehlender Bericht gehört zunächst zum Runner, dessen Primärdiagnose erhalten bleiben muss. Die Playwright-Liveprobe verlangt in tests/live-function.test.ts 41–48 und 60–61 Fallzahlen und Nullfallablehnung. Sie enthält keinen Beleg der Erstursache eines fehlenden JSON-Berichts.

**Zusätzliche positive Funktion ohne Ausgangsbefund.** Playwright prüft die Eindeutigkeit der Pflichttitel unabhängig von der Anzahl grüner Zeilen. Unveränderter Leser assessPlaywrightReport in provider.js 34–58, konsumiert 80–88. PW1 und PW5 bestehen mit zwei positiven Pflichtfällen und einem optionalen Skip. PW2 fällt mit drei positiven Zeilen durch, da A2 doppelt vorkommt. PW3 fällt wegen fehlendem A2 durch. PW4 wirft PLAYWRIGHT_ZERO_TESTS. Diese Kontrollen sollten bleiben. PW6 und PW7 zeigen die Grenze. Derselbe rohe Fehlschlag für A1 wird bei erwarteter Niederlage als passed und bei unerwarteter Niederlage als failed ausgewiesen. Für eine positive Fachanforderung muss zusätzlich die Art der Erwartung belegt sein. Kein Chromium-Lauf, keine echte F1-Implementierung, kein Rückschluss auf Modell oder Gesamt-Summary.

Reproduktion ab isoliertem D-Root, Skripte in der Reihenfolge qa.mjs und cover.mjs

```js
import {assessPlaywrightReport as assess} from './skills/buster/plugins/playwright/src/provider.js';
const specs=['A1','A2','optional'].map(title=>({title,tests:[{status:title==='optional'?'skipped':'expected',results:[{status:title==='optional'?'skipped':'passed'}]}]}));
for(const [id,rows] of Object.entries({PW1:specs,PW2:specs.concat(specs[1]),PW3:specs.slice(0,1),PW4:[],PW5:specs})){
try{
let r=assess({suites:[{specs:rows}]},{requiredTests:['A1','A2']},'blocking');
console.log(id,r.outcome,r.passed,r.skipped,r.findings.map(x=>x.message));
}catch(e){console.log(id,e.message)}
}
for(const [id,status] of [['PW6','expected'],['PW7','unexpected']]){
const rows=structuredClone(specs);
Object.assign(rows[0].tests[0],{status,expectedStatus:status==='expected'?'failed':'passed',results:[{status:'failed'}]});
const r=assess({suites:[{specs:rows}]},{requiredTests:['A1','A2']},'blocking');
console.log(id,r.outcome,r.passed,r.failed,r.testCases[0]);
}
```

```js
import {registerHooks} from 'node:module';
registerHooks({resolve(s,c,next){return s==='@kubeclaw/pipeline-observability-contract/canonical-json'?{shortCircuit:true,url:new URL('./contracts/pipeline-observability/v1/src/canonical-json.ts',import.meta.url).href}:next(s,c)}});
const {coverageCheckStatuses:check}=await import('./contracts/pipeline-test-gate/v1/src/coverage.ts');
for(const [id,mode,eff] of [['QA1','blocking','passed'],['QA2','blocking','skipped'],['QA3','advisory','advisory_failure'],['QA4',null,null],['QA5','blocking','failed'],['QA6','blocking','passed']]){
let plan={coverage:{policy:{requiredChecks:[{checkId:'A',nodeIds:['A1']}]},excludedNodeIds:[]},nodes:mode?[{id:'A1',kind:'test',mode,variation:{},skipReason:null}]:[]};
console.log(id,check(plan,new Map([['A1',{effect:eff}]])));
}
```

Geprüfte Quellen

```text
skills/buster/plugins/playwright/src/provider.js 64277be006950dd097e856df55f077d842520c9d
skills/nova/core/test-gates/production.ts c8acb53cf8493f1282d8d8374acff9050dcf4f64
skills/nova/plugins/buster-quality-gate/src/stage.ts 18d523c5b080d4ce0aeb2f604ef9d7fbb7753486
skills/nova/core/test-gates/remote-result-import.ts 3856e24aa2626024c78c81528bdd54946ce6a341
skills/buster/plugins/api-flow/src/provider.js 928552783674cba37ce5732cb2d5919c9ee92f33
skills/nova/plugins/lint/src/stage.ts f289382a58e7490a00f38557d764af77e8c74c0a
skills/nova/core/test-gates/remote-result-authority.ts 8b3fbdb13bf746d7cec982425a4382f71b2fee38
skills/nova/plugins/lint/src/engine/report-contract.ts 1824df15d12421469311a6334de447a39f71429b
skills/nova/plugins/lint/src/engine/index.ts a170a941424d01b9b4639ae320336c4a90018e00
skills/nova/plugins/lint/src/engine/policy.ts 1d96fdccf16537865f18503432c003666c5da4b7
contracts/pipeline-test-gate/v1/src/gate-decision.ts 58be5ebba6b566ca0996afbfe3fee435aa222624
contracts/pipeline-test-gate/v1/src/coverage.ts 3a7f85172561c015d3726cfdf7df60b6874f5d8f
contracts/pipeline-test-gate/v1/src/digest.ts 395e6d8d9c9f641dd04bd4083d85bf4f1490178c
contracts/pipeline-observability/v1/src/canonical-json.ts 92199ac1536600614af4b46d21a4d61fe883f443
skills/buster/plugins/playwright/tests/live-function.test.ts 9fcdfc4ec5948f279a375247a3cc186f40730721
```



## Durchlauf bis zur Summary

Aus dem Auftragscommit phase3/Q2/Abnahme.mjs neben package.json in die D-Wegwerfkopie kopiert. Node 24.24.0, Git lokal, Original-Workspace-Quellen mit AJV 8.20.0, ajv-formats 3.0.1 und yaml 2.9.1. Jeweils timeout 30 node Abnahme.mjs mit den unten benannten Optionen, Kindfrist 5 s. Zwei getrennte Läufe ohne Assertions, je drei echte Node-Aufrufe, je null Tests, je drei positive Befehlsresultate und ein Manifest in Memory. Je Gegenlauf ein gestartetes und beendetes Kind mit roter Assertion. Es wird nur test-api ausgewertet. Das kontrollierte Ende ist kein beobachteter Abbruch eines vollständigen Laufs. Alle anderen Stufen, Remote-Transport und Artefaktkontext sind synthetisch. Der kontrollierte Loop bildet keine laufende Installation ab. Die Zusammenfassung wird nicht aus den getrennten C08-I-Daten erzeugt. Ursprünglich fehlende Schema- und Fixturedateien in Teilkopien wurden aus D nachgezogen. Keine Änderung der Assertions.


### Abnahme.mjs 

```
Absent api.mjs and ui.mjs 882c87335e83d8c996b3c0502c72d740cd2cfa59
run.created
run.started
stage.started
stage.succeeded
stage.started
stage.succeeded
stage.started
stage.succeeded
stage.started
stage.succeeded
stage.started
test-api 0 ℹ tests 0
{ total: 1, passed: 1, failed: 0, skipped: 0 } passed [
  {
    checkId: 'declared-tests',
    declarationId: 'assertion',
    nodeId: 'assertion',
    state: 'passed'
  }
]
test-api passed
stage.succeeded
stage.started
stage.succeeded
stage.started
stage.succeeded
stage.started
test-ui 0 ℹ tests 0
{ total: 1, passed: 1, failed: 0, skipped: 0 } passed [
  {
    checkId: 'declared-tests',
    declarationId: 'assertion',
    nodeId: 'assertion',
    state: 'passed'
  }
]
test-ui passed
stage.succeeded
stage.started
stage.succeeded
stage.started
final-test 0 ℹ tests 0
{ total: 1, passed: 1, failed: 0, skipped: 0 } passed [
  {
    checkId: 'declared-tests',
    declarationId: 'assertion',
    nodeId: 'assertion',
    state: 'passed'
  }
]
final-test passed
stage.succeeded
stage.started
delivery-manifest.v3 [
  {
    checkId: 'declared-tests',
    declarationId: 'assertion',
    nodeId: 'assertion',
    state: 'passed'
  }
]
changed final requirement rejected
stage.succeeded
run.succeeded
```

### Abnahme.mjs --control

```
Absent api.mjs and ui.mjs a582a56804aa101c48779158d855504fcc716fd2
test-api 1 node:internal/modules/run_main:107
{ total: 1, passed: 0, failed: 1, skipped: 0 } failed [
  {
    checkId: 'declared-tests',
    declarationId: 'assertion',
    nodeId: 'assertion',
    state: 'failed'
  }
]
test-api request_fix
```

### Abnahme.mjs --v2

```
Absent api.mjs and ui.mjs 48d5a9d91a127921a7ba90da80ad41db34a549c3
run.created
run.started
stage.started
stage.succeeded
stage.started
stage.succeeded
stage.started
stage.succeeded
stage.started
stage.succeeded
stage.started
test-api 0 ℹ tests 0
{ total: 1, passed: 1, failed: 0, skipped: 0 } passed [
  {
    checkId: 'declared-tests',
    declarationId: 'assertion',
    nodeId: 'assertion',
    state: 'passed'
  }
]
test-api passed
stage.succeeded
stage.started
stage.succeeded
stage.started
stage.succeeded
stage.started
test-ui 0 ℹ tests 0
{ total: 1, passed: 1, failed: 0, skipped: 0 } passed [
  {
    checkId: 'declared-tests',
    declarationId: 'assertion',
    nodeId: 'assertion',
    state: 'passed'
  }
]
test-ui passed
stage.succeeded
stage.started
stage.succeeded
stage.started
final-test 0 ℹ tests 0
{ total: 1, passed: 1, failed: 0, skipped: 0 } passed [
  {
    checkId: 'declared-tests',
    declarationId: 'assertion',
    nodeId: 'assertion',
    state: 'passed'
  }
]
final-test passed
stage.succeeded
stage.started
delivery-manifest.v2 [
  {
    checkId: 'declared-tests',
    declarationId: 'assertion',
    nodeId: 'assertion',
    state: 'passed'
  }
]
changed final requirement rejected
stage.succeeded
run.succeeded
```

### Abnahme.mjs --v2 --control

```
Absent api.mjs and ui.mjs 20d3150248696778152343e6295c2a03686e3586
test-api 1 node:internal/modules/run_main:107
{ total: 1, passed: 0, failed: 1, skipped: 0 } failed [
  {
    checkId: 'declared-tests',
    declarationId: 'assertion',
    nodeId: 'assertion',
    state: 'failed'
  }
]
test-api request_fix
```

## Reproduktion der Teilproben

Je Gruppe eine neue Arbeitskopie verwenden. Ausgaben ausserhalb von Git aufbewahren. C08 benötigt f1/run.mjs in einem separaten Testrepository. Den Import erst nach dc.mjs starten. Der Zusatz f1.mts ist ein lokaler Testtreiber. Der D-Bestandstest bleibt unverändert. Die Zeitwerte in eingespeisten Providerantworten sind synthetisch. Alle Listen mit Varianten sind getrennte Beobachtungen. Gleichnamige lokale Kontroll-IDs gelten nur in der jeweiligen Gruppe.

### C · f1/run.mjs

```
import fs from 'node:fs'
import assert from 'node:assert/strict'
const [mode]=process.argv.slice(2)
function double(v){if(typeof v!='number')throw Error('invalid input');return 2*v}
let cases=[]
for(const [id,test] of [['A1',()=>assert.equal(double(2),4)],['A2',()=>assert.throws(()=>double('x'),/invalid input/)],['O1',()=>assert.ok(true)]]){
if(['empty','old','exit'].includes(mode))continue
if(mode==='skip'&&id==='A2'){cases.push('<testcase name="A2"><skipped/></testcase>');continue}
if(mode==='warn'&&id==='O1'){console.log('optional warning O1');continue}
console.log('start',id);test();console.log('end',id);cases.push('<testcase name="'+id+'"/>')
}
if(!['old','missing','exit'].includes(mode))fs.writeFileSync('report.xml','<testsuite tests="'+cases.length+'">'+cases.join('')+'</testsuite>')
```

### C · dc.mjs

```
import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
import {provider} from './skills/buster/plugins/direct-command/src/provider.js'
for(let m of ['ctrl','old','empty','skip','missing','exit','warn','recover']){
let ev='ev-'+m
fs.mkdirSync(ev);if(m!='old')fs.rmSync('f1/report.xml',{force:true})
let values={executable:'node',args:['run.mjs',m],resultMode:'junit-required',reports:[{id:'a',path:'report.xml',format:'junit',mediaType:'application/xml'}]}
if(m=='exit'){values.resultMode='exit-code';delete values.reports}
try{let r=await provider().execute({configuration:{values},workspace:{repository:'f1',evidence:ev},limits:{artifactBytes:65536,artifactFiles:4},timeoutMs:3000},{workspaceRoot:process.cwd(),invoke(k,{payload:p}){let t=spawnSync(process.execPath,p.args,{cwd:p.workingDirectory,encoding:'utf8',timeout:3000});console.log(m,t.status,t.stdout.trim().split('\n').join(' '));return {exitCode:t.status,signal:t.signal}}})
console.log(m,r.outcome,r.counts.total,fs.existsSync(ev+'/report-a.xml')?fs.readFileSync(ev+'/report-a.xml','utf8'):'no report')}catch(e){console.log(m,e.message)}
}
```

### C · final.mjs

```
import fs from 'node:fs'
import {adapt} from './skills/buster/plugins/junit-report-adapter/src/adapter.js'
import {finalizeDirectCommandReports as finish} from './skills/buster/engine/test-gates/report-finalizer.ts'
for(let m of ['ctrl','old','empty','skip','warn','recover','skipped','error','failure']){
let bytes=['error','failure','skipped'].includes(m)?Buffer.from('<testsuite><testcase name="A1"><'+m+' message="probe"/></testcase></testsuite>'):fs.readFileSync('ev-'+m+'/report-a.xml')
try{let r=adapt({bytes,mediaType:'application/xml',limits:{maximumCases:100,maximumFindings:100,maximumCaseFindings:10}})
let t=finish({outcome:'passed',findings:[]},[r],true)
console.log(m,r.counts,t.outcome,t.summary)}catch(e){console.log(m,e.message)}
}
```

### C · tests/verification/contracts/f1.mts

```
// These are explicit remote contract vectors, not claims of a native Buster execution.
import { spawnSync } from 'node:child_process';
import http from 'node:http';
import { once } from 'node:events';
import { pathToFileURL } from 'node:url';
import { adapt } from '../../../skills/buster/plugins/junit-report-adapter/src/adapter.js';
import { finalizeDirectCommandReports } from '../../../skills/buster/engine/test-gates/report-finalizer.ts';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  attemptResultDigest, nodeResultDigest, remotePlanDigest, remotePlanResultDigest,
  remotePlanResultReceipt, resolvedTestPlanDigest,
  stableTestIdentity,
  attestSourceSnapshot,
  type ArtifactRefV1, type AttemptResultV1, type NodeResultV1, type ProviderResultV1, type ReportAdapterResultV1,
  type RemotePlanJobV1, type RemotePlanResultV1, type RemotePlanStatusV1, type ResolvedTestPlanV1,
} from '../../../contracts/pipeline-test-gate/v1/src/index.ts';
import { createRemotePlanJob, HttpRemotePlanTransport } from '../../../skills/nova/core/test-gates/remote-dispatch.ts';
import {
  FileNovaGateImportStore, NovaRemoteGateImporter, gateDecisionStageResult,
} from '../../../skills/nova/core/test-gates/remote-result-import.ts';

const digest = `sha256:${'a'.repeat(64)}`;
const provider = { packageId: 'provider', packageVersion: '1.0.0', contentDigest: digest,
  registrationId: 'provider.test', contractId: 'kubeclaw.direct-command@1' };
const limits = { cpuMillis: 1000, memoryBytes: 1024, logBytes: 1024,
  artifactBytes: 1024 * 1024, artifactFiles: 10, processes: 2 };

function plan(mode: 'blocking' | 'advisory', reviewAgent: string | null): ResolvedTestPlanV1 {
  const unsigned = { schemaVersion: 'resolved-test-plan.v1' as const, planId: 'plan:import', runId: 'run:import',
    project: 'project', scope: { moduleId: 'module', gateId: null }, registrySnapshotDigest: digest,
    createdAt: '2026-08-10T03:00:00.000Z', suites: [], nodes: [{ id: 'test', executionId: 'execution:test',
      testIdentity: stableTestIdentity({ project: 'project', moduleId: 'module', gateId: null,
        suiteInstanceId: null, nodeId: 'test', variation: {} }),
      suiteInstanceId: null, kind: 'test' as const, provider, reportAdapters: [], mode, reviewAgent,
      configuration: { schemaVersion: 'provider-configuration.v1' as const, contractId: provider.contractId,
        schemaDigest: digest, values: { resultMode: 'junit-required' } }, dependencies: [], timeoutMs: 1000, limits, retryCount: 0,
      concurrencyGroup: null, parentNodeId: null, variation: {},
      evidence: { onPass: ['log'], onFail: ['log'], onError: ['log'] }, skipReason: null }],
    links: [], concurrencyLimits: { default: 1 } };
  return { ...unsigned, planDigest: resolvedTestPlanDigest(unsigned) };
}

function authorityReceipt(planDigest: string, resultDigest: string, suffix: string) {
  const receiptId = `receipt:${suffix}`;
  return { receiptId, receiptDigest: remotePlanDigest({ authorityId: `test-runner:${planDigest}`, receiptId, resultDigest }) };
}

function completed(job: RemotePlanJobV1, options: {
  outcome: 'passed' | 'failed'; state?: 'completed' | 'errored'; artifact?: ArtifactRefV1;
  reportFailure?: boolean; cleanup?: boolean; reports: ReportAdapterResultV1[]; counts: ProviderResultV1['counts'];
}): { status: RemotePlanStatusV1; result: RemotePlanResultV1 } {
  const node = job.plan.nodes[0]!;
  const attemptUnsigned = { schemaVersion: 'attempt-result.v1' as const, planId: job.plan.planId,
    runId: job.plan.runId, moduleId: job.plan.scope.moduleId, gateId: job.plan.scope.gateId,
    suiteInstanceId: null, nodeId: node.id, executionId: node.executionId, testIdentity: node.testIdentity, nodeKind: node.kind,
    attemptId: 'attempt:test:1', attemptNumber: 1, provider: node.provider, mode: node.mode,
    executionState: options.state ?? 'completed', outcome: options.state === 'errored' ? null : options.outcome,
    startedAt: '2026-08-10T03:00:01.000Z', completedAt: '2026-08-10T03:00:02.000Z', durationMs: 1000,
    summary: options.outcome, counts: options.counts, findings: [], metrics: [],
    reports: options.reports,
    evidence: options.artifact ? [{ evidenceId: 'junit', type: options.artifact.type, artifact: options.artifact }] : [],
    outputs: [], resources: { logBytes: 0, artifactBytes: options.artifact?.sizeBytes ?? 0 },
    exitCode: options.state === 'errored' ? null : options.outcome === 'passed' ? 0 : 1,
    signal: null, providerDetails: null };
  const attemptDigest = attemptResultDigest(attemptUnsigned);
  const attempt: AttemptResultV1 = { ...attemptUnsigned, resultDigest: attemptDigest,
    receipt: authorityReceipt(job.plan.planDigest, attemptDigest, 'attempt') };
  const nodeUnsigned = { schemaVersion: 'node-result.v1' as const, planId: job.plan.planId, runId: job.plan.runId,
    moduleId: job.plan.scope.moduleId, gateId: job.plan.scope.gateId, suiteInstanceId: null,
    nodeId: node.id, executionId: node.executionId, testIdentity: node.testIdentity, nodeKind: node.kind, mode: node.mode,
    state: options.state ?? 'completed', outcome: options.state === 'errored' ? null : options.outcome,
    attemptIds: [attempt.attemptId], finalAttemptId: attempt.attemptId, unstable: false, skipReason: null };
  const nodeDigest = nodeResultDigest(nodeUnsigned);
  const resultNode: NodeResultV1 = { ...nodeUnsigned, resultDigest: nodeDigest,
    receipt: authorityReceipt(job.plan.planDigest, nodeDigest, 'node') };
  const resultUnsigned = { schemaVersion: 'buster-plan-result.v1' as const,
    workerRevision: 'a'.repeat(40), jobId: job.jobId,
    planId: job.plan.planId, planDigest: job.plan.planDigest, runId: job.plan.runId,
    attempts: [attempt], nodes: [resultNode], cleanupErrors: options.cleanup ? [{ nodeId: node.id, message: 'cleanup' }] : [],
    completedAt: '2026-08-10T03:00:03.000Z' };
  const resultDigest = remotePlanResultDigest(resultUnsigned);
  const result: RemotePlanResultV1 = { ...resultUnsigned, resultDigest, receipt: remotePlanResultReceipt(job.jobId, resultDigest) };
  const bytes = Buffer.from(JSON.stringify(result));
  const contentDigest = `sha256:${crypto.createHash('sha256').update(bytes).digest('hex')}`;
  return { result, status: { schemaVersion: 'buster-plan-status.v1', jobId: job.jobId, requestDigest: job.requestDigest,
    state: 'completed', submittedAt: job.submittedAt, updatedAt: result.completedAt,
    result: { schemaVersion: 'buster-plan-result-ref.v1', resultDigest, contentDigest, sizeBytes: bytes.byteLength }, error: null } };
}

const archive = Buffer.from('archive');
const sourceSnapshotPrivateKey = crypto.generateKeyPairSync('ed25519').privateKey.export({ type: 'pkcs8', format: 'pem' });
const sourceSnapshot = attestSourceSnapshot({ schemaVersion: 'source-snapshot.v1' as const, sourceType: 'git-commit' as const,
  pipelineStageId: 'stage:test-gate',
  repositoryId: 'repository:import', revision: `git:${'a'.repeat(40)}`, tree: `git:${'b'.repeat(40)}`,
  archiveContentDigest: `sha256:${crypto.createHash('sha256').update(archive).digest('hex')}`,
  archiveSizeBytes: archive.byteLength, creatorAuthority: 'nova:test' }, sourceSnapshotPrivateKey);

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'junit-execution-required-'));
const recordLimits = { maximumRecords: 100, maximumBytes: 8 * 1024 * 1024, maximumRecordBytes: 2 * 1024 * 1024 };
try { for(let name of ['ctrl','old','skip','warn','recover']) { const scenario={name,executed:true,failed:false},child={status:0},reportFile=path.resolve('ev-'+name,'report-a.xml')
    const bytes = fs.readFileSync(reportFile);
    const artifact: ArtifactRefV1 = { artifactId: `artifact:${scenario.name}`, type: 'test-report', mediaType: 'application/junit+xml',
      contentDigest: `sha256:${crypto.createHash('sha256').update(bytes).digest('hex')}`, sizeBytes: bytes.length, storageUrl: pathToFileURL(reportFile).href };
    const parsed = adapt({bytes, mediaType: artifact.mediaType, limits: {maximumCases: 100, maximumFindings: 100, maximumCaseFindings: 10}});
    const report: ReportAdapterResultV1 = { schemaVersion: 'report-adapter-result.v1',
      adapter: {adapterId:'junit',format:'junit',contractVersion:1,package:{packageId:'kubeclaw.junit-report',packageVersion:'1.0.0',contentDigest:digest}},
      sourceArtifact: artifact, ...parsed };
{ const mode='blocking'
      const base: ProviderResultV1 = {schemaVersion:'provider-result.v1',outcome:scenario.failed?'failed':'passed',summary:'actual Node exit',
        counts:{total:1,passed:scenario.failed?0:1,failed:scenario.failed?1:0,skipped:0},
        findings:[],metrics:[],evidenceFiles:[],reports:[{evidenceId:'junit',format:'junit'}],outputs:[],exitCode:child.status,signal:null,providerDetails:null};
      const zero = scenario.name === 'zero';
      if (zero) assert.throws(()=>finalizeDirectCommandReports(base,[report],mode==='blocking'), /TEST_REPORT_ZERO_CASES/u);
      // A zero-case terminal is a defensive Nova input vector; Buster rejects it above.
      const finalized = zero ? {...base, counts:{total:0,passed:0,failed:0,skipped:0}}
        : finalizeDirectCommandReports(base,[report],mode==='blocking');
      const missing = !scenario.executed && mode==='blocking';
      if (!zero) assert.equal(finalized.outcome, missing||scenario.failed?'failed':'passed');
      assert.equal(finalized.counts.failed, parsed.counts.failed + parsed.counts.errored);
      if (missing && !zero) assert.match(finalized.summary,/TEST_REPORT_NO_EXECUTED_CASES/u);
      if (scenario.name==='mixed') assert.match(finalized.summary,/1 JUnit case\(s\) passed; 1 skipped/u);
      // A forged/old passed outcome must also fail Nova's independent report check.
      for (const remoteOutcome of new Set([finalized.outcome, 'passed'] as const)) {
        const key = `${scenario.name}:${mode}:${remoteOutcome}`;
        const job = createRemotePlanJob({idempotencyKey:key,pipelineStageId:'stage:test-gate',plan:plan(mode,'buster'),
          sourceSnapshot,repositoryArchive:archive,grants:new Map([['test',[]]]),maximumConcurrency:1,submittedAt:'2026-08-10T03:00:00.000Z'});
        const terminal = completed(job,{outcome:remoteOutcome,artifact,reports:[report],counts:finalized.counts});
        const server = http.createServer((request,response)=>{
          if (request.url?.includes('/evidence/')) response.end(bytes);
          else if(request.url?.includes('/results/')) response.end(JSON.stringify(terminal.result));
          else {response.statusCode=404;response.end();}
        });
        server.listen(0,'127.0.0.1'); await once(server,'listening');
        try {
          const address=server.address(); assert(address&&typeof address!=='string');
          const transport=new HttpRemotePlanTransport({endpoint:`http://127.0.0.1:${address.port}`,authentication:'spiffe-proxy',maximumResponseBytes:2*1024*1024});
          const storePath=path.join(root,key);
          const store=new FileNovaGateImportStore(storePath,{recordLimits,maximumEvidenceStoreBytes:2*1024*1024});
          const importer=new NovaRemoteGateImporter({store,evidence:transport,results:transport,maximumEvidenceBytes:2*1024*1024,maximumResultBytes:2*1024*1024});
          const decision=await importer.import(job,terminal.status);
          assert.equal(decision.state,mode==='blocking'&&(missing||scenario.failed)?'failed':'passed');
          assert.equal(decision.reviews.length,0);
          if(missing) assert.match(decision.nodes[0]!.reason,/TEST_REPORT_NO_EXECUTED_CASES/u);
          assert.equal(gateDecisionStageResult(decision).outcome,decision.state==='failed'?'request_fix':'passed');
          const reopened=new FileNovaGateImportStore(storePath,{recordLimits,maximumEvidenceStoreBytes:2*1024*1024});
          assert.equal((await reopened.readExecutionGraphs())[0]!.decisionDigest,decision.decisionDigest);
console.log(name,artifact.contentDigest,parsed.counts,decision.state,gateDecisionStageResult(decision).outcome,decision.decisionDigest)
        } finally {server.close();await once(server,'close');}
      }
    }
  }
} finally {fs.rmSync(root,{recursive:true,force:true});}
```

### C · api.mjs

```
import fs from 'node:fs'
import http from 'node:http'
import {provider} from './skills/buster/plugins/api-flow/src/provider.js'
let status=200,hits=0
let s=http.createServer((q,r)=>{hits++;r.writeHead(status,{'Connection':'close'});r.end('4')})
let listen=port=>new Promise(resolve=>s.listen(port,'127.0.0.1',resolve))
let stop=()=>new Promise(resolve=>s.close(resolve))
await listen(0)
let port=s.address().port,url='http://127.0.0.1:'+port
for(let m of ['ctrl','500','bare','invalid','down','restore','lost','missing-report']){
hits=0;status=['500','bare'].includes(m)?500:200
if(m=='down')await stop()
if(m=='restore')await listen(port)
let step={id:'a1',path:'/double/2',expect:{status:200,bodyContains:'4'}}
if(m=='bare')delete step.expect
if(m=='invalid')step.expect.status=700
let d='api-'+m
fs.mkdirSync(d);fs.writeFileSync(d+'/flow.json',JSON.stringify({schemaVersion:'kubeclaw.api-flow.v1',steps:[step]}))
if(m!='down')await new Promise((resolve,reject)=>http.get(url+step.path,r=>{let b='';r.on('data',t=>b+=t);r.on('end',()=>{console.log(m,'reader',r.statusCode,b);resolve()})}).on('error',reject))
hits=0
try{let r=await provider().execute({configuration:{values:{flowFile:'flow.json',url}},inputs:[],workspace:{repository:d,evidence:m=='missing-report'?'absent':d},timeoutMs:2000,testIdentity:'T03-'+m},{workspaceRoot:process.cwd(),signal:AbortSignal.timeout(3000),async invoke(k,q){let t=await fetch(q.resource.canonicalId,{signal:AbortSignal.timeout(2000)});let body=await t.text();if(m=='lost')throw Error('response lost');return {status:t.status,body}}});console.log(m,hits,r.outcome,r.summary,JSON.parse(fs.readFileSync(d+'/api-flow-result.json')).records)}catch(e){console.log(m,hits,e.cause?.code||e.message,fs.existsSync(d+'/api-flow-result.json'))}
}
await stop()
```

### C · cov.mjs

```
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {provider} from './skills/buster/plugins/coverage-budget/src/provider.js'
for(let m of ['ctrl','lie','low','none','empty','digest','recover']){
let text=m=='empty'?'':['SF:A.js','DA:1,1','DA:2,'+(m=='low'?0:1),'LF:'+(m=='lie'?100:2),'LH:'+(m=='low'?1:2),'end_of_record',''].join('\n')
let file=new URL(m+'.lcov',import.meta.url)
fs.writeFileSync(file,text)
let artifact={mediaType:'text/lcov',storageUrl:file.href,sizeBytes:text.length,contentDigest:'sha256:'+createHash('sha256').update(m=='digest'?'bad':text).digest('hex')}
try{let r=await provider().execute({configuration:{values:{minimumLinePercent:90}},inputs:m=='none'?[]:[{name:'a',kind:'artifact',artifact}]});console.log(m,r.outcome,r.metrics.map(t=>t.value),r.exitCode)}catch(e){console.log(m,e.message)}
}
```

### C · oa2.mjs

```
import {openapiContractTool} from './skills/nova/plugins/lint/src/engine/openapi-tool.ts'
import fs from 'node:fs'
let policy=JSON.parse(fs.readFileSync('charts/kubeclaw/files/config/lint-policy.json'))
for(let [method,op] of [['get',{operationId:'ok',responses:{200:{description:'yes'}}}],['get',{}],['trace',{}],['get',null],['get',{operationId:'',responses:[]}]]){
let spec={openapi:'3.0.3',info:{title:'probe',version:'1'},paths:{'/a':{[method]:op}}}
fs.writeFileSync('f1/openapi.json',JSON.stringify(spec))
console.log(method,op,openapiContractTool().run({repoRoot:process.cwd(),policy,tool:policy.tools.find(t=>t.id=='openapi-contract'),changedFilesRequested:true,changedFiles:['f1/openapi.json']}))
}
```

### Gegenproben · probe.mjs

```
import fs from 'node:fs';
import http from 'node:http';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {adapt} from './skills/buster/plugins/junit-report-adapter/src/adapter.js';
import {finalizeDirectCommandReports as finish} from './skills/buster/engine/test-gates/report-finalizer.ts';
const root=fs.mkdtempSync('/tmp/t03fault-'), repo=root+'/repo/';
fs.mkdirSync(repo);
const xml=(tag='',fail=0)=>'<testsuite tests="1" failures="'+fail+'"><testcase name="A1">'+tag+'</testcase></testsuite>';
const junit=bytes=>adapt({bytes:Buffer.from(bytes),mediaType:'application/xml',limits:{maximumCases:10,maximumCaseFindings:10}});
const digest=s=>'sha256:'+crypto.createHash('sha256').update(s).digest('hex');
function artifact(name,mediaType,s){
 fs.writeFileSync(repo+name,s);
 return {name,kind:'artifact',artifact:{mediaType,sizeBytes:Buffer.byteLength(s),contentDigest:digest(s),storageUrl:pathToFileURL(repo+name).href}};
}
async function run(id,name,values,invoke,inputs=[]){
 const p=(await import('./skills/buster/plugins/'+name+'/src/provider.js')).provider();
 const evidence='t03fault-'+id;
 fs.mkdirSync(root+'/'+evidence,{recursive:true});
 let calls=0;
 try{
 const result=await p.execute({runId:evidence,nodeId:'a',attemptId:'one',testIdentity:'A1',configuration:{values},workspace:{repository:'repo',evidence},timeoutMs:1000,limits:{artifactFiles:5,artifactBytes:100000,processes:2,logBytes:1000},inputs},
 {workspaceRoot:root,signal:AbortSignal.timeout(2000),invoke:async(...a)=>{calls++;return invoke(...a)}});
 console.log(id,calls,result.outcome,result.counts,result.summary,result.exitCode);
 return result;
 }catch(e){console.log(id,calls,e.message)}
}
try{
for(const [id,n,da] of [['c1',1,''],['c2',2,''],['c3',2,'DA:2,0\n'],['c4',0,'']])
 await run(id,'coverage-budget',{minimumLinePercent:100},null,n?[artifact('lcov','text/lcov','SF:a\nDA:1,1\n'+da+'LF:'+n+'\nLH:1\nend_of_record\n')]:[]);
for(const [id,axe] of [['a1',{passes:[{id:'lang'}]}],['a2',{passes:[]}],['a3',{violations:[{id:'lang',nodes:[{target:['html']}]}]}]])
 await run(id,'axe',{url:'http://127.0.0.1',routes:['/'],profiles:['desktop']},()=>({schemaVersion:'browser-axe-result.v1',results:[{route:'/',profile:'desktop',axe}]}));
for(const [id,body] of [['j1',xml()],['j2',xml('',1)],['j3',xml('<error/>')],['j4',xml('<failure/>',1)],['j5',xml('<skipped/>')],['j6','<testsuite/>']]){
 try{const j=junit(body);console.log(id,j.counts,finish({outcome:'passed',findings:[]},[j],true).summary)}catch(e){console.log(id,e.message)}
}
for(const id of ['d1','d2','d3']){
 if(id==='d2')fs.writeFileSync(repo+'out.xml',xml());
 const before=fs.existsSync(repo+'out.xml')?digest(fs.readFileSync(repo+'out.xml')):null;
 const res=await run(id,'direct-command',{executable:'node',args:['-e',''],resultMode:'junit-required',reports:[{id:'a',path:'out.xml',format:'junit',mediaType:'application/xml'}]},(_,r)=>{
 const cmd=spawnSync(process.execPath,r.payload.args,{cwd:r.payload.workingDirectory,timeout:2000});return {exitCode:cmd.status,signal:cmd.signal}});
 if(res){const b=fs.readFileSync(root+'/t03fault-'+id+'/'+res.evidenceFiles[0].file);console.log(id,before===digest(b),finish(res,[junit(b)],true).summary)}
}
const url='http://127.0.0.1';
for(const [id,schema,value] of [['o1',{format:'date-time'},'2026-02-28T00:00:00Z'],['o2',{format:'date-time'},'2026-02-30T00:00:00Z'],['o3',{maxLength:1},'x'],['o4',{maxLength:1},'😀']]){
 const op={operationId:'read',responses:{200:{description:'ok',content:{'application/json':{schema:{type:'string',...schema}}}}}};
 fs.writeFileSync(repo+'spec',JSON.stringify({openapi:'3.1.0',paths:{'/':{get:op}}}));
 await run(id,'openapi',{url,specFile:'spec',operations:[{operationId:'read'}]},()=>({status:200,body:JSON.stringify(value),headers:{'content-type':'application/json'}}));
}
const image={digest:digest('demo'),reference:'local.invalid/demo@'+digest('demo')};
for(const [id,cause] of [['k1','transport'],['k2','assertion']])
 await run(id,'kubernetes-fixture',{image,serviceName:'demo',servicePort:80},()=>({ok:false,namespace:'demo',errorCode:'TEST',failureEvidence:{diagnosis:{cause},pods:[{containerStatuses:[{state:{terminated:{exitCode:1}}}]}]}}),[artifact('checked-manifest','application/vnd.kubeclaw.checked-kubernetes-yaml','kind: Service')]);
let code=500,requests=0;
const server=http.createServer((req,res)=>{requests++;res.writeHead(code,{'Connection':'close'});res.end('4')});
const start=port=>new Promise(resolve=>server.listen(port,'127.0.0.1',resolve)),stop=()=>new Promise(resolve=>server.close(resolve));
await start(0);const port=server.address().port;
const local=url+':'+port;
async function request(u){const r=await fetch(u,{signal:AbortSignal.timeout(1000)});return {status:r.status,body:await r.text()}}
try{
 const captured=await request(local+'/');console.log('captured',captured);
 const expect={status:200,bodyContains:'4'};
 for(const [id,exp] of [['h1',expect],['h2',undefined],['h3',{status:700}],['h4',expect],['h5',expect],['h6',expect],['h7',expect]]){
 if(id==='h4')await stop();
 if(id==='h5')await start(port);
 if(id==='h7')code=200;
 const file=root+'/t03fault-'+(id==='h5'?'h4':id)+'/api-flow-result.json';
 if(id==='h5')console.log('before replay',fs.existsSync(file),requests);
 fs.writeFileSync(repo+'flow',JSON.stringify({schemaVersion:'kubeclaw.api-flow.v1',steps:[{id:'a',path:'/',expect:exp}]}));
 await run(id,'api-flow',{url:local,flowFile:'flow'},async(_,r)=>{
 const response=['h1','h2'].includes(id)?captured:await request(r.resource.canonicalId);
 if(id==='h6'){console.log('lost',response);throw Error('LOST_BEFORE_RECEIPT')}
 return response});
 console.log('requests',requests,'artifact',fs.existsSync(root+'/t03fault-'+id+'/api-flow-result.json'));
 }
}finally{if(server.listening)await stop()}
}finally{fs.rmSync(root,{recursive:true});console.log('remaining',fs.existsSync(root))}
import {stripTypeScriptTypes} from 'node:module';
import path from 'node:path';
import assert from 'node:assert/strict';
const span=(p,a,b)=>fs.readFileSync(new URL('./'+p,import.meta.url),'utf8').split('\n').slice(a-1,b).join('\n');
const lint='skills/nova/plugins/lint/src/engine/';
const specFindings=Function(stripTypeScriptTypes(span(lint+'openapi-tool.ts',6,56))+'\nreturn specFindings')();
for(const [id,item] of [['l1',{get:{}}],['l2',{trace:{}}],['l3',{get:{operationId:'a',responses:[]}}],['l4',{get:{operationId:'a',responses:{200:{description:'ok'}}}}]])
 console.log(id,specFindings('openapi.json',{openapi:'3.1.0',paths:{'/':item}}).map(x=>x.code));
const hadolint=Function('fs','path','configuredTargetFilesForScope','requireToolExecution','safeExec','failParse',
 stripTypeScriptTypes(span(lint+'parsers.ts',4,10)+'\n'+span(lint+'container-yaml-tools.ts',12,68))+'\nreturn hadolintTool()');
const tmp=fs.mkdtempSync('/tmp/t03parser-'),file=tmp+'/Dockerfile';
try{
 fs.writeFileSync(file,'FROM scratch');
 const item={code:'X',level:'error',line:1,message:'demo'};
 for(const [id,form,exitCode] of [['l5',[item],0],['l6',item,0],['l7',item,1]]){
 const tool=hadolint(fs,path,()=>[file],x=>x,async()=>({stdout:JSON.stringify(form),exitCode}),()=>({errors:'failParse'}));
 console.log(id,(await tool.run({repoRoot:tmp,tool:{timeout_ms:1000}})).errors);
 }
 const statement=span('tests/verification/contracts/check-project-compiler.mts',194,194).split('launch(); ')[1];
 const check=Function('assert','fs','rejected','output',statement);
 for(const [id,cmd] of [['t1',''],['t2','process.exit(1)'],['t3','setTimeout(()=>{},5000)']]){
 const r=spawnSync(process.execPath,['-e',cmd],{timeout:2000});
 try{check(assert,fs,r,tmp+'/absent');console.log(id,r.status,r.error?.code,'accepted')}catch{console.log(id,r.status,'refused')}
 }
 for(const [id,mode] of [['r1','deny'],['r2','call'],['r3','resolve']]){
 let calls=0;
 const f={store:{withRetainedImport:async(a,b,cb)=>{if(mode==='deny')throw Error('DENIED');if(mode==='call'){calls++;await cb()}}}};
 const test=Function('assert','f','current','return (async()=>{'+span('tests/verification/reliability/nova-dispatch-retained-authority.test.mjs',83,83)+'})()');
 try{await test(assert,f,{});console.log(id,calls,'accepted')}catch{console.log(id,calls,'refused')}
 }
}finally{fs.rmSync(tmp,{recursive:true})}
```

### HTTP-Textregel · node text.mjs

```
import {provider} from './skills/buster/plugins/http/src/provider.js'
for(let body of ['healthy','unhealthy','down','timeout','healthy']){
let z=await provider().execute({configuration:{values:{url:'http://127.0.0.1:8080',expectedText:'healthy',expectedStatuses:[200]}},timeoutMs:1000,inputs:[]},{log(){},invoke(){if(body==='timeout')throw Error('HTTP_REQUEST_TIMEOUT');return {status:200,body,sizeBytes:body.length,durationMs:1,bodyDigest:'sha256:'+'1'.repeat(64)}}})
console.log(body,z.outcome,z.findings.map(x=>x.rule))}
```

### HTTP-Textregel · Rückgabe

```
healthy passed []
unhealthy passed []
down failed [ 'http.response-text' ]
timeout failed [ 'http.timeout' ]
healthy passed []
```

## Auswertung für Phase 5 und 6

**Prüfumfang.** Alle 66 Originalobjekte über ID, Hauptbeleg, Quelle und AC zugeordnet. 265 Referenzen auf 136 D-Pfade gegen das Blob-Inventar geprüft. Die 792 K-Ausgangswerte ergeben 460 PASS, 287 FINDING, 24 BLOCKED und 21 N/A. Sie bleiben im Abgleich der Quellpfade erhalten. Alle 24 offenen Einzelkriterien werden separat weitergeführt. Keine der zentralen Hauptblockaden ist T03 zugeteilt. Q5-R21 folgt der Abnahme von B06, bleibt eine eigene Sicht. Die 27 priorisierten Originalgegenproben stehen neben L16 und neun Folgeaufträgen. Q001 stammt historisch aus einem früheren Stand. Alle neuen Aussagen gelten für D.

**Leseschlüssel.** D-Zeilen im Laufprotokoll sind statische Quervergleiche. Eingangs- und Empfängerpfade samt Zeilen und Git-OID gehören zusammen. Die K-Spalte im Belegindex bleibt das Ausgangsurteil. Der Belegabgleich zählt weder zusätzliche Läufe noch voneinander unabhängige Fehler. Zeitfenster sind Obergrenzen, keine gemessenen Laufzeiten. Die lokalen Kennungen verweisen über Dateiname und Eingabe auf die Versuche oben. Stufenzahlen gelten nur für die angegebene Messstelle. Null bei direkten Funktionsaufrufen bedeutet keine geplante Pipeline-Stufe. Ein im Eingabeartefakt behaupteter Attempt ist kein beobachteter Prozess. Die 11 Starts und 11 Enden je Abnahme-Loop umfassen künstlich beantwortete Stufen. Die 17 und fünf Store-Kontrollen sind getrennt. Keine Hochrechnung auf Produktionskosten. Temporäre Dateien dienen nur der Nachprüfung. Keine Aussage über verspätete externe Wirkungen.

**Abnahmereihenfolge.** Vor dem ersten Versuch die versionierte Liste der Pflicht-IDs, Quelle, Scope und erwartete Antwort sichern. Die Provider müssen einzeln ausweisen, was sie messen. Ein Befehl, eine geprüfte Zeile, ein Browserfall und ein unabhängiges Abnahmekriterium haben verschiedene Bedeutungen. Das native Veto vor dem optionalen Testagenten, explizite JUnit-Mindestprüfung, Eindeutigkeit der Titel, Digestbindung und Wiederlesen erhalten. Mit und ohne optionalen Agenten muss derselbe fehlende Pflichtfall sperren. Fehlende, alte und widersprüchliche Belege getrennt diagnostizieren. Vor Wiederholung zuerst am Empfänger lesen. Der zweite Anlauf darf ohne erneute Ausführung keine neue Leistung zählen.

**Offene Entscheidungen.** Phase 5 prüft die statischen Providergrenzen mit echten, getrennt freigegebenen Laufpaaren, den unbekannten externen Gebrauch der Paritätsskripte, den Zeitpunkt der Testplanänderung, die Wiederaufnahme nach verlorener Forge-Antwort und das Profil auf frischem Volume. Weder ein neuer Genehmigungsstand noch ein echter Modelllauf wurden hergestellt. Phase 6 soll pro Anbieter Mindestmenge, Gültigkeitsbereich, Ablaufdiagnose und Empfänger festlegen. J08 und J17 gemeinsam gegen eine fehlende Pflicht-ID und gegen einen echten fachlichen Fehler testen. D12 braucht eine prüfbare Trennung von Ablaufdiagnose und fachlicher Abnahme. Für L16 ist der Wechsel erst nach Vergleich mit einer unabhängigen Sollmenge bewertbar. Keine Architekturentscheidung oder Freigabe.

## Nachprüfung über lokale Nova- und Buster-Stores

`timeout 35 node tests/verification/reliability/coverage-remote.test.mts` auf D mit unverändertem Test, Node 24.24.0, Git, tar und lokal verlinkten Workspaces. Nach Ergänzung fehlender Registry-Schemata aus D lief der Test mit einem PASS in 3,237 s. Beide Stores, Git-Kandidat und der Buster-Dienst auf Loopback waren real. Kein produktiver Start. Die drei Pläne von run:coverage erreichen completed. Die Pfadbedingung verhindert jeweils die Ausführung des Testknotens. Ohne Coverage bleibt die Entscheidung passed, mit Pflicht für denselben Knoten failed/skipped und bei fehlender Deklaration failed/missing. Die Assertions prüfen Kandidat und Plandigest bei beiden Pflichten. Der Test beendet den Dienst und entfernt den temporären Baum.

Dies grenzt die Befunde aus gate.mjs ein. Ein vom Plan vorgesehener Skip ist von einem unvorhergesehenen Skip ohne Versuch und von einem abgeschlossenen Versuch mit übersprungenem Ergebnis zu unterscheiden. Die zuletzt genannte Hülle verlor diese Information auf dem Weg zur Coverage. Die nachgelagerte Speicherung eines solchen echten Providerlaufs ist weiterhin offen.

**Weitere Gegenproben.** Bei Abnahme.mjs Z. 80–90 scheitert die geänderte finale Anforderung bei beiden Manifestversionen mit DELIVERY_CUMULATIVE_MODULES_MISMATCH. Nach zusätzlicher Änderung des Modulsolls scheitert die frühere Entscheidung mit COVERAGE_EXPECTED_POLICY_MISMATCH. Das sind zwei Leseprüfungen innerhalb jedes bestehenden Laufs. Ein Wiederanlauf nach zwei echten Merges bleibt offen. Verweise über die Fallgrenze dienen der Einordnung, die Zuständigkeit bleibt bei der ursprünglichen Belegzeile.

Der separate Visual-Leser akzeptiert 0/0, verwirft doppelte IDs und eine Unterschreitung der deklarierten Zahl. Die synthetischen Eingaben liegen in frischen Verzeichnissen ausserhalb von D. Beim erneuten Packvergleich beanstandet der direkte Leser für Job und Deployment dieselben fünf Eigenschaften. Die Ressourcengrenzen sind für beide sinnvoll. Ob der Batch-Job Dienstproben braucht, muss separat begründet werden.

### visual.py

```
import os,json,subprocess,tempfile
script=os.path.abspath('D/tests/verification/contracts/check-pipeline-visual-baseline.mjs')
with tempfile.TemporaryDirectory() as d:
 os.makedirs(d+'/docs/architecture')
 for n,ids in [(None,[]),(1,['A']),(2,['A','A']),(1,[]),(0,[])]:
  if n!=None:
   with open(d+'/docs/architecture/pipeline-test-gate-visual-baseline.json','w') as f:json.dump(dict(schemaVersion='suite-baseline.v1',legacySuite='visual-reg',successor='kubeclaw.visual@1',expectedItemCount=n,items=[dict(id=i) for i in ids]),f)
  p=subprocess.run(['node',script],cwd=d,timeout=8,capture_output=True,text=True)
  print(n,ids,p.returncode,p.stdout.strip() or ('ENOENT' if 'ENOENT' in p.stderr else 'Assertion' if 'AssertionError' in p.stderr else 'unknown'))

```

### visual.log

```
None [] 1 ENOENT
1 ['A'] 0 {"ok":true,"phase":"visual-baseline","items":1}
2 ['A', 'A'] 1 Assertion
1 [] 1 Assertion
0 [] 0 {"ok":true,"phase":"visual-baseline","items":0}

```

### D/workload.mjs

```
import fs from 'node:fs'
import {registerKubernetesPolicyTools} from './skills/nova/plugins/lint/src/engine/kubernetes-policy-tools.ts'
import {validateLintPolicy} from './skills/nova/plugins/lint/src/engine/policy.ts'
let p=process.cwd()+'/state/lint-config/lint-policy.json',policy=validateLintPolicy(JSON.parse(fs.readFileSync(p)),p,{today:'2027-01-02'}),tool;registerKubernetesPolicyTools(t=>tool=t)
let root=fs.mkdtempSync('../workload-')
try{
for(let kind of ['Job','Deployment']){
let value={kind,apiVersion:kind==='Job'?'batch/v1':'apps/v1',metadata:{name:'demo'},spec:{template:{metadata:{labels:{app:'demo'}},spec:{containers:[{name:'app',image:'example.invalid/a:1'}]}}}}
if(kind==='Job')value.spec.template.spec.restartPolicy='Never'
else value.spec.selector={matchLabels:{app:'demo'}}
fs.writeFileSync(root+'/http.yaml',JSON.stringify(value))
let r=await tool.run({repoRoot:root,policy,policyProject:policy.projects[0]});console.log(kind,r.evidence[0].sha256,r.findings.map(x=>x.message))}
}finally{fs.rmSync(root,{recursive:true})}

```

### workload.log

```
Job edc80bfdabb43bdec5e2d28f8859850237a0ca35f203cb2cdfa6fc8c3675cc51 [
  "Job/demo container 'app' does not declare required environment variable REDIS_HOST.",
  "Job/demo container 'app' has no readinessProbe.",
  "Job/demo container 'app' has no livenessProbe.",
  "Job/demo container 'app' has no CPU limit.",
  "Job/demo container 'app' has no memory limit."
]
Deployment 7dc6443d3108fb346486066dced16f242b862364dc5767f265b1ccc501c0e541 [
  "Deployment/demo container 'app' does not declare required environment variable REDIS_HOST.",
  "Deployment/demo container 'app' has no readinessProbe.",
  "Deployment/demo container 'app' has no livenessProbe.",
  "Deployment/demo container 'app' has no CPU limit.",
  "Deployment/demo container 'app' has no memory limit."
]

```
