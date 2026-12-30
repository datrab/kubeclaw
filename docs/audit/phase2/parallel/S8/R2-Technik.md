# S8 Runde 2 · Technische Gegenproben K06–K11

Produkt D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`, Inventar und Kontrollmenge aus `7c07daa1c9af1c3225fdb651c5def62c90726156`. Quellen der Berichtszeilen in Belege06-11.csv für A09 und A21

- S1 `858f3252cdd54deff4ac4f05b171067a333e0d1f`
- S2 `025aade606b2e9e41bb994a9978f2ccbdacb247a`
- S3 `6365dedba6bcc09f759143ab95ec4ff4910613fe`
- S4 `d9ebc467c157ef745e41eb07796194eab8c9a0a1`
- S5 `dc6a8d168dfff28da3448d7649a97500b85dfcbc`

286 einzelne PASS-Zeilen in den sechs Kriterien, davon 66 ausserhalb der 102 GitOps-Pakete. 285 tragen die ausdrücklich eingegrenzte Aussage, eine Korrektur in pass.csv. Die Spalte Beobachtung gibt den Wortlaut der jeweiligen K-Zeile wieder. Die Abwägung beurteilt die Tragweite dieser Begründung. Gemeinsame Verträge haben denselben Prüfmassstab. Die Spalte nennt bei Bundles zusätzlich die eigene Messung M je Paket. Nur die nachfolgenden Pfade wurden hier erneut ausgeführt. Ein bestätigter statischer Teilbeleg oder ein plausibel belegter Versuch im Erstbericht ist keine unabhängige Verifikation des gesamten Produkts.

## G · A09-P012 von Anforderungen zu Stufen

Soll aus `skills/nova/project/README.md` an D. Stabile topologische Reihenfolge, eine Publikationsspur, getrennte Verantwortungsbereiche, nichtleere Anforderungen und mindestens ein aktiver blockierender Test. Die sechs lokalen Projektmodule sind Originalcode. Über den Modul-Hook ersetzte SDKs, feste Digests und leere Schema- und Coverage-Prüfer isolieren die Entscheidung des Compilers. Die synthetischen Minimalpläne sind keine produktionsfähigen Testpläne.

- Umgekehrte Modulreihenfolge liefert denselben Graph mit 14 Stufen. UI wartet auf test-api und test-db. Die Aufgabe enthält die Anforderung, die Modulabdeckung übernimmt ihren Inhalt, die finale Abdeckung enthält alle drei Modul-IDs. Der Modulfehler verweist auf seine Implementierung.
- Neun Einzelabweichungen ergeben die erwarteten Fehlercodes für Zyklus, Fremdkante, verschachtelte Eigentümerschaft, fehlende Anforderung, doppelte ID, leere oder vollständig übersprungene Testliste, fremden Run und abweichenden Plan-Digest. Der intakte Plan erzeugt anschliessend denselben Graph. Die Digestprobe prüft den Vergleich mit dem Kontrollwert, keine echte Digestberechnung.
- Mit verschiedenen IDs stehen „render ui“ und „never render ui“ zusammen in der Aufgabe. Der Vertrag fordert keine allgemeine inhaltliche Konfliktanalyse. Das ist eine Grenze der Planungsprüfung. Widersprüche vor Freigabe fachlich entscheiden und die Entscheidung über konkrete erforderliche Prüfungen nachvollziehbar machen.

## L · A09-P012, Q004 und Q014

Der originale Diamond-Prüfer akzeptiert die vier Module der D-Fixture und verwirft eine fehlende Abhängigkeit. Als Projekt-IDs scheitern die unveränderten Kennungen bereits an `PROJECT_ID_INVALID:01-nginx`. Für den Vergleich erhalten alle Projektkennungen und Kanten konsistent das Präfix m. Die getrennte Übernahme der Modul-IDs ist in der Projektanleitung ausdrücklich vorgesehen.

Der HTTP-Pfad verwendet die Originalteile 419–446 und 594–742 von `run-v2-production-pipeline.mts` mit nachgebautem Kontext, Parallelmodus und abgefangener Graphübergabe. Die Providerauflösung ist simuliert. Projekt und HTTP verwenden im Versuch HEAD mit derselben vorgegebenen Baseline. Das belegt keine Identität tatsächlich ausgecheckter Revisionen.

| Beobachtung | Projektcompiler | HTTP-Diamond |
|---|---|---|
| Parallelität | 1 | 2 |
| Drittes Modul wartet auf | test-m01-nginx, test-m02-nginx | architecture-approval, buster-01-nginx, forge-02-nginx |
| Quelle von Finaltest und Review | implement-m04-nginx | forge-04-nginx |
| request_fix am Abschluss | Ausnahme ohne Ergebniszustand | blocked bei ausgeschöpftem Budget |

Q004 bestätigt zwei unterschiedliche Übergaberegeln. Im HTTP-Pfad kann die nächste Implementierung vor dem unabhängigen vorigen Test starten. Eine gemeinsame, deklarierte Prüfung von Kanten, Publikationsreihenfolge und Kandidatenrevision sollte beide Graphbauer abdecken. Eine identische Parallelität ist dafür nicht erforderlich.

Q014 betrifft den Verbraucher. Laut `skills/nova/core/lifecycle/README.md` endet Budgeterschöpfung in blocked. Die Projektanleitung schliesst ein implizites Reparaturziel im letzten Modul aus. Bei explizit eingespeistem request_fix in blueprint-sync, final-lint, final-review und final-test werfen D-Reducer und Ereigniswiedergabe jeweils `STAGE_REMEDIATION_UNDECLARED:<Stufe>` (8/8). Ein definierter Stop mit Ursache und Zuständigkeit fehlt an dieser Grenze. Für passed und cancelled entstehen bei Wiedergabe succeeded und cancelled, test-m02-nginx plant korrekt implement-m02-nginx. Die vier HTTP-Stufen module-review, manifest-lint, final-review und final-buster erreichen direkt und nach Wiedergabe blocked. Den Abschluss ohne Ziel explizit entscheiden und die gleiche Entscheidung im Replay verlangen. Kein Nachweis, dass jede Stufe diesen Eingang erzeugt oder eine ganze Journaldatei erfolgreich wiederhergestellt wurde.

## C · A21-P002 und P115, Pflichtmenge und Wirkung

Der Workflow verlangt drei Ergebnisse. Der originale Inline-Schritt läuft separat mit kontrolliertem RESULTS. Alle drei erfolgreich ergeben 0, failure, cancelled oder skipped bei stage-contracts ergeben jeweils 1. Fehlt stage-contracts ganz oder ist das Objekt leer, ergibt der Schritt 0 trotz unvollständiger Pflichtmenge. S5-A21-P002-F01 bestätigt. Die Pflichtschlüssel vor der Erfolgsprüfung abgleichen. Kein Nachweis, dass Actions diesen Zustand tatsächlich liefert oder ein Release freigegeben wurde.

Der echte Aufruf von stage-contracts observers ohne verfügbares npm verarbeitet alle vier Einträge und endet mit 1. Viermal status null neben suite und seconds, keine konkrete Ursache. S3-A21-P115-F02 bestätigt. Bei fehlendem Start Fehlercode und Operation, bei Abbruch das Signal ausgeben.

Die Auswahl aus allen 138 Namen ergibt überschneidungsfrei 32/32/32/33 core, vier services und fünf native. Entfernen einer vorgeschriebenen nativen Datei scheitert, eine leere Core-Auswahl ebenfalls. Das ist eine Auswahlprüfung. Danach laufen die originale Core-CLI, Node-Testläufer, Reporter und Gewichtsimport mit genau einer synthetischen Core-Datei. Die neun übrigen Dateien sind leere Namenshalter, der ausführbare Sandbox-Pfad erfüllt nur die Existenzbedingung. Keine Ausführung der 138 Produkttests.

| Dateiinhalt | CLI | Erfolg laut Messdatei | Gewichtsimport |
|---|---:|---|---|
| ein ausgeführter erfolgreicher Test | 0 | true | akzeptiert |
| geworfener Fehler | 1 | false | abgewiesen |
| ausschliesslich test.skip | 0 | true | akzeptiert |
| kein Test | 0 | kein Eintrag | abgewiesen |

Die letzte Datei erzeugt tatsächlich eine neue Messdatei mit passender Commitmarke und leerem files-Objekt. Ein erfolgreicher Messwert im Skip-Fall belegt keine ausgeführte Pflichtprüfung. S3-A21-P115 K10 trägt die Datei- und Reporterprobe. K11 ist bereits FINDING. Als Ergänzung zu F01 die erwarteten Pflichtfälle und die Anzahl wirklich ausgeführter Fälle je Datei getrennt von den Laufzeiten prüfen. Ein optionaler Skip ist allein kein Produktfehler. Die beiden letzten Zeilen verletzen das hier bewusst strengere Akzeptanzkriterium für den Nachweis einer ausgeführten Pflichtprüfung.

## M · A21-P008 bis P106 und P121 bis P123

Alle 102 Receipts wurden am D-Blob mit dem Inventar abgeglichen. Der D-Code prüft die effektiven Codequellen einschliesslich Run, Attempt, Rolle, URL und Format. Die Rollen sind geordnet, die Gruppen je Bundle verschieden und die Objektidentitäten einschliesslich API-Gruppe je Bundle eindeutig. Aus den echten Receipt-Listen entstehen synthetische Dokumente mit allen Identitäten und je einem Deployment als Träger der zusammengefassten Image- und Secret-Referenzen. Der originale Gruppenleser prüft dabei Pfade, Wellen, Namen, Inventare und Besitzer. Git-Lesen, Digest-Rückgabe, YAML-Parsing und Renderprüfung sind hier ersetzt. Diese Probe kann die tatsächliche Verteilung auf Container oder eine falsche Herkunft der YAML-Daten nicht belegen. Der direkte YAML-Abgleich der Hauptprüfung ist davon unabhängig.

In Belege06-11.csv bedeutet M gefolgt von zehn Zeichen die Kurzform des Code-Commits im Receipt. Darauf folgen für Buster, Prism und Nova jeweils Ressourcen/Images/Secret-Einträge. Das vollständige Receipt ist über Paket und Inventar eindeutig. 23 Pakete mit 89, drei mit 91 und 76 mit 93 Objekten ergeben 9 388 Einträge. Unter den 76 haben 75 die Verteilung 26/49/18 und eines 25/51/17. Zusätzlich 1 326 Image- und 2 190 Secret-Einträge, jeweils pro Gruppe gezählt. Alle 306 Rollen bestehen die positive Probe und die Rückkehr nach den Einzeländerungen. Fünf erwartete Abweisungen je Rolle, insgesamt 1 530, für falschen Code-URL-Suffix, geleerte Inventarliste, anderen Besitzer, fremden Deployment-Namespace und veränderliches Image.

**A21-P008 K10 von PASS zu FINDING.** AC-B/C tragen die Inventarprüfung. AC-E und S1-A21-P008-F02 betreffen zusätzlich den Bestandstest `tests/verification/deployment/gitops-buster-scope.test.mjs:67`. Seine Fixture folgt der D-Auswahl aus `gitops/production/selection.json`, also P123, nicht dem historischen Bundle P008. Bei Nova fehlt source bereits. Die Löschung lässt das Objekt nachweislich gleich und D validateScope akzeptiert es. Die Prism-Löschung und ein tatsächlich abweichender Commit bei beiden Rollen scheitern rollenspezifisch. Die Ausnahmeerwartung bei unveränderter Eingabe macht den Test fehlerhaft. Die funktionierende Ablehnung geänderter Herkunft bleibt erhalten. K10 im Paket mit dem bereits dort erfassten Befund in Einklang bringen. Keine Verallgemeinerung auf die übrigen Bundle-Inventare.

## Reproduktion

Node 24.24.0 unter Windows in einer frischen, isolierten Teilkopie ohne installierte Pakete. D-Dateien bytegenau mit ihren relativen Pfaden übernehmen. Die ersten beiden Abschnitte benötigen die Dateien aus ids und more, M zusätzlich die folgenden fünf D-Dateien und alle 102 Receipt-Pfade. Nur in der leeren Teilkopie arbeiten, weil C Testdateien und lokale Messungen schreibt.

- `scripts/gitops-bundle.mjs` · 9e0d292c555d9a9283846a294d0b8c44b9009bba
- `scripts/updates/code-release.mjs` · 53b31c3ea4b45a628d924f77d61aa69243b11fad
- `scripts/updates/runtime-components.mjs` · 47810011854ab871ea548de41ff91d9258485625
- `scripts/gitops-buster-scope.mjs` · 82649709ef07647d51f8e8cf75b5820a622efb51
- `scripts/gitops.mjs` · 4b5bfbb7068ff19f22650525654c7c014fbd0590

Aus `docs/audit/inventory.csv` am Basiscommit die Zeilen mit Pfad passend zu `^tests/verification/reliability/[^/]+[.]test[.]m[jt]s,` nehmen und nur die Dateinamen ohne Pfad, einen pro Zeile, als names.txt ablegen. Für list.csv alle unveränderten Zeilen mit `/bundle.receipt,` ohne Kopfzeile übernehmen. UTF-8 ohne BOM.

1. Ersten Block als check.mjs speichern. `node check.mjs` führt G und C aus. Exit 1 kennzeichnet die vier beschriebenen Abweichungen vom Nachweissoll. Die protokollierten Einzelwerte abgleichen.
2. Für graphs.mjs aus dem ersten Block alles vor der Zeile `const run=` übernehmen und den zweiten Block anfügen. `node graphs.mjs` führt G und L aus. Exit 1 markiert die acht Ausnahmen. Die nachfolgenden vier HTTP-Ergebnisse müssen noch erscheinen.
3. Den dritten Block als receipts.mjs ausführen mit `node receipts.mjs`. Erwartet sind 102 Ergebniszeilen und Exit 0. Im ersten und zweiten Versuch markiert ein abgebrochener Lauf mit Assertion keine erfolgreiche Reproduktion.

### check.mjs

```js
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,existsSync,mkdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {spawnSync} from 'node:child_process'
import {resolve} from 'node:path'
import {registerHooks} from 'node:module'
const ids={
  ".github/workflows/pipeline-reliability.yaml": "3803d19af114b9bf515e1e40d8763f689ef48167",
  "scripts/ci/reliability-reporter.mjs": "7df576586cc03e8c448a7d2b01f6f0ca2b669f6c",
  "scripts/ci/reliability-weights.json": "c4d4819c811813a842d38a51c04663f38e157b9a",
  "scripts/ci/stage-contracts.mjs": "16ded70b6f1fa7814ec6bfb1fb6c82a92416d419",
  "scripts/ci/update-reliability-weights.mjs": "eb5651ebbc59127890dc27832d6e631a19cb045b",
  "scripts/reliability-tests.mjs": "355390e0f047c867cb2a4178ee13163330d4ce06",
  "skills/nova/project/compiler.ts": "dbbbdf3f00cd1aa741defc95b4c453af69bab31e",
  "skills/nova/project/coverage.ts": "1d7e534f70980ed04043f01506126834c6022643",
  "skills/nova/project/delivery-manifest.ts": "faf84b770ad58e9761b8ab3ba523ebae6c86b9f2",
  "skills/nova/project/demo.ts": "19e8c3c47382a2e416634ce901839f3bf01b75bb",
  "skills/nova/project/review-semantics.ts": "3a13f2edd5ab050aa1696d66e6ca116f1b3de191",
  "skills/nova/project/source.ts": "6fb0bc2f6df98e5dfb071846f8c1abfe0aff5e13"
}
for(const [f,id] of Object.entries(ids)){
 const b=readFileSync(f)
 assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),id)
}
const doubles=`
 export const PORTABLE_JSON_ENCODING='kubeclaw-json.utf16.v1', DELIVERY_MANIFEST_ENCODING='delivery-manifest.utf16-v1'
 export const canonicalJson=JSON.stringify,portableJson=JSON.stringify,parseReviewSource=x=>x
 export const sha256Text=()=> 'sha256:'+'0'.repeat(64),reviewIdentityDigest=sha256Text,gateCoverageDigest=sha256Text,resolvedTestPlanDigest=sha256Text
 export const validateContractValue=()=>{},validatePipelineTestGateContract=()=>{},assertCoveragePlan=()=>{}
 export const coverageReviewPrefixes=c=>c.modules.flatMap(m=>m.ownedPaths),coverageReviewRequirements=c=>c.modules.flatMap(m=>m.requirements)
`
registerHooks({resolve(name,c,next){return name.startsWith('@kubeclaw/')?{url:'data:text/javascript,'+encodeURIComponent(doubles),shortCircuit:true}:next(name,c)}})
const {compileProject}=await import('./skills/nova/project/compiler.ts')
const lint={policyProject:'p',policyPath:resolve('policy')}
const test=id=>({requiredChecks:[],providerPlan:{plan:{
 runId:'R',project:'p',scope:{moduleId:id,gateId:id?null:'final-test'},planDigest:'sha256:'+'0'.repeat(64),
 nodes:[{kind:'test',mode:'blocking',skipReason:null}]
}}})
const mod=(id,dependsOn=[])=>({id,dependsOn,task:id,ownedPaths:['src/'+id],requirements:[{id:'r'+id,statement:'render '+id}],test:test(id),lint,
 implementation:{agent:'forge'},blueprint:{modulePath:'blueprints/'+id,serveDockerfile:null,apiSpecFile:null}})
const project={schemaVersion:'nova-project.v2',id:'p',runId:'R',repositoryRoot:resolve('repo'),workspaceRoot:resolve('work'),baseRevision:'a'.repeat(40),
 architecture:{ref:'main',requiredFiles:['arch.md']},modules:[mod('ui',['api']),mod('api'),mod('db')],final:{integrationRequirements:[],lint,test:test(null)}}
const compile=p=>compileProject(p).definition
const d=compile(project),st=id=>d.stages.find(q=>q.id===id)
assert.deepEqual(d,compile({...project,modules:project.modules.toReversed()}))
assert.equal(d.maxConcurrency,1)
assert.deepEqual(d.stages.map(s=>s.id),['source-preflight','blueprint-sync','implement-api','lint-api','test-api','implement-db','lint-db','test-db','implement-ui','lint-ui','test-ui','final-lint','final-test','project-summary'])
assert.deepEqual(st('implement-ui').dependsOn,['test-api','test-db'])
assert.deepEqual(st('implement-db').dependsOn,['test-api'])
assert.deepEqual(st('final-lint').dependsOn,['test-api','test-db','test-ui'])
assert.deepEqual(st('test-api').input.expectedCoverage.modules[0].requirements,project.modules[1].requirements)
assert.match(st('implement-api').input.task,/render api/)
assert.deepEqual(st('final-test').input.expectedCoverage.modules.map(x=>x.moduleId),['api','db','ui'])
assert.equal(st('test-api').on.request_fix,'implement-api')
assert.equal(st('final-test').on,undefined)
console.log('graph',d.stages.length,st('implement-ui').dependsOn)
for(const [reason,edit] of [
 ['DEPENDENCY_CYCLE',m=>m[1].dependsOn=['ui']],['DEPENDENCY_UNKNOWN',m=>m[0].dependsOn=['absent']],
 ['OWNERSHIP_OVERLAP',m=>m[2].ownedPaths=['src/ui/nested']],['REQUIREMENTS_REQUIRED',m=>m[0].requirements=[]],
 ['REQUIREMENT_DUPLICATE',m=>m[0].requirements.push({id:'rui',statement:'never render ui'})],
 ['BLOCKING_TEST_REQUIRED',m=>m[0].test.providerPlan.plan.nodes=[]],
 ['BLOCKING_TEST_REQUIRED',m=>m[0].test.providerPlan.plan.nodes[0].skipReason='ignored'],
 ['PLAN_SCOPE_MISMATCH',m=>m[0].test.providerPlan.plan.runId='other'],
 ['PLAN_DIGEST_MISMATCH',m=>m[0].test.providerPlan.plan.planDigest='wrong']
]){
 const v=structuredClone(project);edit(v.modules)
 assert.throws(()=>compile(v),new RegExp('PROJECT_'+reason));console.log(reason)
}
assert.deepEqual(compile(project),d)
const contradiction=structuredClone(project)
contradiction.modules[0].requirements.push({id:'deny',statement:'never render ui'})
const uiTask=compile(contradiction).stages.find(x=>x.id==='implement-ui').input.task
assert.ok(uiTask.includes('never render ui')&&uiTask.includes('"render ui"'))
console.log('two statements forwarded')
const run=(args,env={})=>spawnSync(process.execPath,args,{timeout:15000,encoding:'utf8',env:{...env,PATH:'',SystemRoot:process.env.SystemRoot||''}})
const flow=readFileSync('.github/workflows/pipeline-reliability.yaml','utf8')
const decision=flow.match(/run: node -e '([^']+)'/)[1]
const names=['core-source','core-contracts','stage-contracts']
for(const name of names)assert.ok(flow.includes('      - '+name+'\n'))
const normal=Object.fromEntries(names.map(x=>[x,{result:'success'}]))
for(const [label,jobs,expected] of [
 ['success',normal,0],...['failure','cancelled','skipped'].map(result=>[result,{...normal,'stage-contracts':{result}},1]),
 ['missing',{...normal,'stage-contracts':undefined},1],['empty',{},1]
]){
 const q=run(['-e',decision],{RESULTS:JSON.stringify(jobs)})
 console.log('decision',label,'expected',expected,'actual',q.status)
 if(q.status!==expected)process.exitCode=1
}
const r=run(['scripts/ci/stage-contracts.mjs','observers'])
assert.equal(r.status,1);const results=r.stdout.trim().split('\n').map(l=>JSON.parse(l))
assert.equal(results.length,4)
console.log('missing npm',results.map(x=>x.status),Object.keys(results[0]),r.stderr)
const {selectTests,nativeTests,serviceTests}=await import('./scripts/reliability-tests.mjs')
const files=readFileSync('names.txt','utf8').trim().split(/\r?\n/)
const groups=[1,2,3,4].map(i=>selectTests(files,'core',i,4)).concat([selectTests(files,'services'),selectTests(files,'native')])
assert.deepEqual(groups.flat().sort(),[...files].sort())
assert.equal(new Set(groups.flat()).size,138)
assert.throws(()=>selectTests(files.filter(f=>f!==nativeTests[0]),'core'),/Reliability test missing/)
console.log('shards',groups.map(g=>g.length))
const dir='tests/verification/reliability'
assert.ok(!existsSync(dir),'only run in a new partial copy')
mkdirSync(dir,{recursive:true})
for(const file of [...nativeTests,...serviceTests])writeFileSync(dir+'/'+file,'')
const empty=run(['scripts/reliability-tests.mjs','core'])
assert.equal(empty.status,1);assert.match(empty.stderr,/Empty reliability shard/)
const sandbox='skills/common/plugin-runtime/foundation/isolation'
mkdirSync(sandbox,{recursive:true});writeFileSync(sandbox+'/plugin-sandbox','',{mode:0o755})
const fixture=dir+'/probe.test.mjs',out='dist/ci-timings/reliability-core-1.json'
for(const [label,body,expected] of [['ok','test("ok",()=>{})',0],['error','test("bad",()=>{throw Error("BAD")})',1],['skip','test.skip("skip",()=>{})',1],['none','',1]]){
 writeFileSync(fixture,'import test from "node:test";'+body+'\n')
 const result=run(['scripts/reliability-tests.mjs','core'],{GITHUB_SHA:'fixture-'+label})
 const report=JSON.parse(readFileSync(out,'utf8'))
 assert.equal(report.commit,'fixture-'+label)
 const row=report.files['probe.test.mjs']
 const merged=run(['scripts/ci/update-reliability-weights.mjs',out])
 console.log('test',label,'expected semantic',expected,'actual',result.status,'success',row?.success,'weight status',merged.status)
 if(result.status!==expected)process.exitCode=1
}
```

### Zusatz für graphs.mjs

```js
import {stripTypeScriptTypes} from 'node:module'
import path from 'node:path'
import crypto from 'node:crypto'
const more={
  "skills/nova/core/lifecycle/recovery-state.ts": "aa4e57283bb70622f01385d1654938e9deb08d88",
  "skills/nova/core/lifecycle/reducer.ts": "0982f190222618795011e82ff892ecc1873ba902",
  "skills/nova/core/lifecycle/remediation.ts": "a9797eed624d10b8eb3f675d6108932d3bb78090",
  "skills/nova/core/lifecycle/repair-authorization.ts": "4260eecf3b0fbeb5c25e4a27fafb48f3d500f77b",
  "skills/nova/core/lifecycle/repair-budget.ts": "70b69cb0fa657f280741395bb01a5f948f407da8",
  "skills/nova/core/lifecycle/repair-projection.ts": "b4bc9588529e4bf324ae3b2eb7308c5ffdf737c1",
  "skills/nova/core/lifecycle/wait-request.ts": "56c61640805ac9714c53c14638049f7d1e285650",
  "tests/verification/e2e/run-v2-production-pipeline.mts": "b0b0a96fa1ce8190b6c27d071ea8cb3d2aeeae87",
  "tests/verification/e2e/fixtures/ops-diamond/blueprint.json": "f954ac7bcefce4e18507b40878e3f622c903cfff",
  "tests/verification/e2e/production-diamond.mts": "f93f5ce92c69b64fa002e0db2fa68e29411f879a"
}
for(const [f,id] of Object.entries(more)){
 const b=readFileSync(f)
 assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),id)
}
const {applyStageResult}=await import('./skills/nova/core/lifecycle/reducer.ts')
const {initialStageStates,applyRecoveryEvent}=await import('./skills/nova/core/lifecycle/recovery-state.ts')
const {validateDiamond}=await import('./tests/verification/e2e/production-diamond.mts')
const bp=JSON.parse(readFileSync('tests/verification/e2e/fixtures/ops-diamond/blueprint.json','utf8'))
const moduleIds=bp.modules.map(m=>m.id).sort()
const modules=Object.fromEntries(bp.modules.map(m=>[m.id,{depends_on:m.dependsOn,owned_paths:m.ownedPaths,title:m.id}]))
validateDiamond(modules)
const bad=structuredClone(modules);bad[moduleIds[2]].depends_on=[]
assert.throws(()=>validateDiamond(bad),/DIAMOND_DEPENDENCIES_INVALID/)
const raw=readFileSync('tests/verification/e2e/run-v2-production-pipeline.mts','utf8').split('\n')
const extract=(a,b)=>raw.slice(a-1,b).join('\n')
const src=extract(419,446)+'\n'+extract(594,742)
const fromRunner=env=>{let result
 const ctx={...env,path,crypto,writeJson:(_,graph)=>result=graph,stages:[],swarm:'.',suiteTemplates:[],pipelinePath:'x',workspaces:'work',roles:{},runId:'R',headBefore:project.baseRevision,
  repo:project.repositoryRoot,moduleTask:()=>'',projectRelative:'',httpDiamond:true,safe:x=>x,
  projectName:'p',modules,moduleIds,expectedCoverageByStage:new Map([['final-buster',{baseRevision:project.baseRevision,requiredChecks:[]}]]),
  canonicalJson:JSON.stringify,gateCoverageDigest:()=>'',coverageReviewPrefixes:()=>[],coverageReviewRequirements:()=>[],lintPolicyPath:'x',lintDeclaration:{},
  loadPipelineTestScope:()=>({declaration:{},project:'p'}),resolveTestPlan:()=>({nodes:[{id:'t',provider:{contractId:'kubeclaw.dependency-scan-trivy@1'}}]}),
  providerRegistry:{testProviderContracts:new Map([['kubeclaw.dependency-scan-trivy@1',{declaration:{requiredCapabilities:[]}}]])}}
 Function(...Object.keys(ctx),stripTypeScriptTypes(src))(...Object.values(ctx))
 return result
}
const http=fromRunner({parallel:true})
const fromBlueprint=(rename)=>({...project,final:{...project.final,review:{agent:'echo'}},modules:bp.modules.map(b=>({...mod(rename(b.id),b.dependsOn.map(rename)),ownedPaths:b.ownedPaths}))})
assert.throws(()=>compile(fromBlueprint(x=>x)),/PROJECT_ID_INVALID:01-nginx/)
const product=compile(fromBlueprint(x=>'m'+x))
const pstage=(g,id)=>g.stages.find(s=>s.id===id)
assert.equal(product.maxConcurrency,1)
assert.equal(http.maxConcurrency,2)
for(const [g,id] of [[product,'implement-m03-nginx'],[http,'forge-03-nginx']]){
 const s=pstage(g,id)
 console.log(id,s.dependsOn,s.input.workspace.baseRef,s.input.headBefore)
}
assert.deepEqual(pstage(product,'implement-m03-nginx').dependsOn,['test-m01-nginx','test-m02-nginx'])
assert.deepEqual(pstage(http,'forge-03-nginx').dependsOn,['architecture-approval','buster-01-nginx','forge-02-nginx'])
for(const [g,id,producer] of [[product,'final-test','implement-m04-nginx'],[http,'final-buster','forge-04-nginx']]){
 assert.equal(pstage(g,id).input.providerPlan.sourceStageId,producer)
 assert.equal(pstage(g,'final-review').input.revisions.sourceStageId,producer)
 assert.equal(pstage(g,'final-review').input.revisions.base,project.baseRevision)
}
const apply=(graph,stageId,replay=false,outcome='request_fix')=>{
 const states=initialStageStates(graph),current={...states.get(stageId),status:'running'}
 const result={schemaVersion:'stage-result.v2',outcome,reason:'r',artifacts:[]}
 if(!replay)return applyStageResult(pstage(graph,stageId),current,result)
 states.set(stageId,{...current,attemptNumber:1,attemptsUsed:1})
 applyRecoveryEvent(graph,states,{type:'attempt.completed',identity:{stageId,runId:'R'},payload:{result}},'issuer')
 return states.get(stageId)
}
for(const id of ['blueprint-sync','final-lint','final-review','final-test']){
 for(const replay of [false,true]){
  let error
  try{apply(product,id,replay)}catch(e){error=e.message}
  console.log(id,replay,error)
  assert.equal(error,'STAGE_REMEDIATION_UNDECLARED:'+id)
  process.exitCode=1
 }
 assert.equal(apply(product,id,true,'passed').status,'succeeded')
 assert.equal(apply(product,id,true,'cancelled').status,'cancelled')
}
assert.deepEqual(apply(product,'test-m02-nginx').action,{type:'schedule_remediation',stageId:'implement-m02-nginx'})
for(const id of ['module-review','manifest-lint','final-review','final-buster']){
 assert.equal(apply(http,id).state.status,'blocked')
 assert.equal(apply(http,id,true).status,'blocked')
 console.log(id,'http initial+replay blocked')
}
```

### receipts.mjs

```js
import assert from 'node:assert/strict'
import {isDeepStrictEqual} from 'node:util'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
const read=p=>readFileSync(p,'utf8')
const part=(file,start,end)=>{
 const s=read('scripts/'+file+'.mjs')
 assert(s.indexOf(start)>=0&&s.indexOf(end)>s.indexOf(start))
 return s.slice(s.indexOf(start),s.indexOf(end)).replaceAll('export ','')
}
const {validateCodeReceipt,inspectGitOpsResources,validateScope,componentSource,gitOpsName,inspectCommittedGroup}=
 Function('isDeepStrictEqual','gitFile','gitOpsDigest','validateRenderedRelease','yaml',
 part('updates/runtime-components','export function componentSource','export function novaPreparationInput')+
 part('updates/code-release','export function validateCodeReceipt','export function selectedCode')+
 part('gitops-buster-scope','function sameCode','function activePath')+
 part('gitops-bundle','export const gitOpsName','function renderGroup')+
 part('gitops','function inspectCommittedGroup','function verifyCommittedChart')+
 'return {validateCodeReceipt,inspectGitOpsResources,validateScope,componentSource,gitOpsName,inspectCommittedGroup}')(
 isDeepStrictEqual,r=>r,d=>d.digest,()=>{},{loadAll:d=>d.docs})
let n=0
for(const line of read('list.csv').trim().split(/\r?\n/)){
 const [p,,,oid,,,,,,id]=line.split(','),raw=read(p)
 assert.equal(createHash('sha1').update('blob '+Buffer.byteLength(raw)+'\0').update(raw).digest('hex'),oid)
 const {schemaVersion,receipt,groups}=JSON.parse(raw), owned=new Set(),dir=p.slice(0,p.lastIndexOf('/'))
 assert.equal(schemaVersion,'kubeclaw-gitops-bundle.v1')
 assert.deepEqual(groups.map(g=>g.role),['buster','prism','nova'])
 assert.equal(new Set(groups.map(g=>g.name)).size,3)
 validateCodeReceipt(receipt.code)
 const counts=[]
 for(const g of groups){
   const altered=structuredClone(receipt.code)
   altered.bundles[g.role].url+='x'
   assert.throws(()=>validateCodeReceipt(altered),/CODE_BUNDLE_INVALID/)
   const docs=g.resources.map(({apiVersion,kind,namespace,name})=>{
    const identity=[apiVersion.split('/').slice(0,-1).join('/'),kind,namespace,name].join('/')
    assert(!owned.has(identity));owned.add(identity)
    return {apiVersion,kind,metadata:{namespace,name,labels:{'kubeclaw.dev/gitops-owner':g.name}}}
   })
   const a=docs.find(d=>d.kind==='Deployment')
   a.spec={containers:g.images.map((image,i)=>({image,name:'c'+i})),volumes:g.requiredSecrets.map(({name,keys})=>({secret:{secretName:name,items:keys.map(key=>({key}))}}))}
   const verify=(group=g)=>inspectCommittedGroup({docs,digest:g.manifestDigest},dir,'',group,receipt)
   assert.deepEqual(verify(),g.resources)
   assert.throws(()=>verify({...g,resources:[]}),/INVENTORY_MISMATCH:resources/)
   a.metadata.labels['kubeclaw.dev/gitops-owner']='other'
   assert.throws(()=>verify(),/RESOURCE_OWNER_MISMATCH/)
   a.metadata.labels['kubeclaw.dev/gitops-owner']=g.name
   a.metadata.namespace='other'
   assert.throws(()=>verify(),new RegExp('CROSS_NAMESPACE_RESOURCE:Deployment/'+a.metadata.name))
   a.metadata.namespace=g.namespace
   a.spec.containers[0].image='mutable'
   assert.throws(()=>verify(),/IMAGE_NOT_IMMUTABLE:c0/)
   a.spec.containers[0].image=g.images[0]
   assert.deepEqual(verify(),g.resources)
   counts.push([g.resources.length,g.images.length,g.requiredSecrets.length].join('/'))
 }
 if(id==='A21-P123')for(const role of ['nova','prism']){
   const c=structuredClone(receipt)
   delete c.code.bundles[role].source
   if(role==='nova'){assert.deepEqual(c,receipt);validateScope(receipt,c)}
   else assert.throws(()=>validateScope(receipt,c),/SCOPE_CODE_CHANGED:prism/)
   c.code.bundles[role].source={...componentSource(receipt.code,role,'bundle'),commit:'b'.repeat(40)}
   assert.throws(()=>validateScope(receipt,c),new RegExp('SCOPE_CODE_CHANGED:'+role))
 }
 console.log(id,receipt.code.commit.slice(0,10),...counts)
 n++
}
assert.equal(n,102)
```
