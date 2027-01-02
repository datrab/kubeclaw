# T02 · Reparatur und Review am 02.01.2027

Prüfbasis f0c1c4f74045ee3a5eb5708f36b1b0ce6ff1f94a, Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Nur Modus L. Branch vor erster Sicherung identisch mit der Basis und ohne T02-Verzeichnis. Keine Änderungen an Produkt, Cluster, CI oder zentralen Registern. Keine Betriebsfreigabe.

## E06 · Wer darf was erneut schreiben?

Eine Budgetbuchung beweist keine einmalige Git-Wirkung. Vor der Wiederholung müssen Ziel, Quelle, bereits veröffentlichter Stand und Arbeitsbereich gemeinsam geprüft werden. Der Adapter kann ein bekanntes Merge-Ergebnis wiederfinden. Diese Eigenschaft lässt sich nicht auf einen erneuten Aufruf des schreibenden Fixture-Plugins übertragen.

**T02R.** Node 24.24.0, Git 2.56.1, Linux. Lokale D-Kopie mit Workspace-Links, temporäres Projekt über projectSourceFixture, keine externen Agenten. Für den Compiler stehen api und ui für zwei geordnete Module. Die unabhängige A/B-Permutation prüft separat die Zielregel des Treibers. Keine F1-Integration. Die genaue Eingabe des Beobachters folgt unten. Aufruf `timeout -k 2 45 node R.mjs` im D-Wurzelverzeichnis. Jeder Aufruf verwendet frische Zustände. Die beiden Treiberreihenfolgen unterscheiden sich durch das Ziel, bei der lokalen Korrelation zusätzlich ab und ba verwenden.

Der Adapter erhält für einen Produktfehler und für fehlende Ausführung jeweils den Zustand failed. Beide Male folgt request_fix an implement-api. Bei execution_error und review_required stoppt er. Ein bereits als passed eingestufter skipped-Knoten erscheint positiv. Das ist eine Gegenprobe hinter der Zulassungsprüfung. Die Coverage-Prüfung in gate-decision.ts:87–97 kann unvollständiges v2 bereits vorher ablehnen. Es wurde kein Providerlauf daraus abgeleitet.

Q007 betrifft vier letzte Ziele im Treiber, Q014 die fehlende Deklaration des Compilers. Bei vertauschter Reihenfolge kippt die Adresse, doch bereits Versuch eins endet bei maxAttempts 1 mit stop. Null falsche Dispatches in dieser Probe. Beim kompilierten final-test, final-lint und blueprint-sync scheitern Entscheidung und Wiederlesen übereinstimmend vor der Budgetprüfung. Für J11 eine begründete Zuordnung oder Klärung vor der Buchung verlangen. Eine höhere Grenze allein würde beim Treiber den falschen Empfänger erreichbar machen.

<details><summary>Reproduktion der direkten Entscheidung und des Ereignispräfixes</summary>

```js
import {projectSourceFixture} from './tests/verification/reliability/project-source-fixture.mjs'
import {applyStageResult} from './skills/nova/core/lifecycle/reducer.ts'
import {recoverStageStates} from './skills/nova/core/lifecycle/recovery.ts'
import {gateDecisionStageResult,gateDecisionEvidence} from './contracts/pipeline-test-gate/v1/src/gate-decision.ts'
import fs from 'node:fs'
let root=fs.mkdtempSync(process.env.TMPDIR+'/R-'),f=await projectSourceFixture(root)
try{
const graph=f.compiled.definition
for(let d of graph.stages.filter(s=>['test-api','blueprint-sync','final-test','final-lint'].includes(s.id)).concat(['ab','ba'].map(order=>({id:'final-buster',execution:{maxAttempts:1,maxRemediationCycles:0},on:{request_fix:'forge-'+order.at(-1)}})))){
for(let [name,state,effect] of [['control','passed','passed'],['defect','failed','failed'],['missing','failed','skipped'],['skip','passed','skipped'],['tool','execution_error','execution_error'],['review','review_required','review_required']]){
let runId='T02R-'+d.id+'-'+name,stageId=d.id,decision={state,nodes:[{nodeId:'api-A',effect}],jobId:'job',planId:'p',decisionDigest:'d'}
let result=gateDecisionStageResult(decision)
if(stageId==='blueprint-sync'){if(name!=='missing') continue; result.reason.code='blueprint.control_files_missing'}
let records=['stage.started','attempt.created','attempt.completed'].map(type=>({entry:{type,schemaVersion:'lifecycle-event.v2',identity:{runId,stageId},payload:type==='attempt.completed'?{result}:{attemptNumber:1}}}))
let safe=fn=>{try{return fn()}catch(e){return e.message}}
let a=safe(()=>applyStageResult(d,{status:'running',attemptNumber:0,attemptsUsed:0,remediationCyclesUsed:0},result).action.type)
let b=safe(()=>recoverStageStates({...graph,stages:[...graph.stages.filter(x=>x.id!==stageId),d]},records,runId,'nova').get(stageId).status)
console.log(stageId,d.on?.request_fix,name,gateDecisionEvidence(decision)[1].passed,result.outcome,a,b)
}}
}finally{await f.close();fs.rmSync(root,{recursive:true})}

```

</details>

### T02S-M · zwei Schreibbereiche am selben Parent

D, Node 24.24.0, Git 2.56.1. Direkter Aufruf von `invokeGit` mit echtem `GitRunner` (5 s, 50 000 Bytes), ohne Host-Fence, SDK-Module values, review-subject und runtime-workspace direkt exportiert. `node --import ./hook.mjs merge.mjs` startete zwei Prozesse sequenziell. Nachbau mit `skills/common/plugins/git-workspace/src/operations.ts:13–30,75–111,121ff` und `review-source.ts:6–20,45ff`. Pro A und B mit eigenem Owner einen Worktree auf demselben Ausgangsstand 3d38cee6 anlegen. Jeweils gleichnamige Datei hinzufügen und mit expectedParent, Workspace-Referenz und genau diesem Pfad committen (2f3bb5dd, e162484e). Die Wiederholung beider Commitanfragen stoppt mit GIT_WORKSPACE_SOURCE_MOVED. A mit sourceRevision des Commits und Workspace-Referenz mergen, Prozess vor Weitergabe des Ergebnisses mit Exit 41 beenden.

Neuer Prozess liest `git rev-parse HEAD`, `git rev-list --count --first-parent BASE..HEAD` und `git ls-tree --name-only HEAD`. A erneut anbieten. Vorher und nachher ac7d7e1c, 1 Merge, A und spec. B am fremden Workspace-Root ergibt GIT_WORKSPACE_RESOURCE_MISMATCH. B mit approvedSource der Ausgangsrevision und HEAD als Architekturref ergibt REVIEW_SUBJECT_STALE. Weiterhin ac7d7e1c. Ohne die optionale approvedSource integriert der Adapter B vom alten gemeinsamen Parent, ce0eb6ee, zwei Merges, A und B sowie spec. Bilanz 4 Commitanfragen, 2 Commits, 5 Mergeanfragen, 3 Git-Mergeaufrufe und 2 Mergecommits. Quellenpin schützt die Quelle, Zielaktualität bleibt von der Übergabe abhängig (Forge stage.ts:43–59). Getrennte Worktrees im Adapterlabor, keine zwei produktiven Jobs, keine Aussage zum automatischen Recovery des Dispatchers.

### T02S · verlorene Git-Bestätigung am Originaljournal

In einer isolierten D-Kopie mit lokalen Abhängigkeiten laut Lockfile, Node 24.24.0 und Git 2.56.1, je Variante separates Repository. `node journal.mjs ctrl start`, danach für ctrl je eigener Prozess mit `wrong`, `old`, `resume`, `resume`. Für kill und delay jeweils `start`, `ROOT="$PWD/temp/$n" MODE="$n" PATH="$PWD/bin:$PATH" node journal.mjs "$n" resume`, danach `read`, `recover`, `resume`. Der temporäre Treiber verwendet `budgetFixture(root,{lint:[1,2,3]})` aus tests/verification/reliability/repair-budget-fixture.mjs, runPipelineV2, persistierte Definition und das Signal aus repair-budget.test.mjs:13–16 mit Grund T02S. Pro Neustart budgetPlatform(root), resumePipelineV2 bzw. recoverPipelineV2. Messung mit FileJournal.records() und recoverStageStates sowie unabhängig mit `git rev-parse HEAD`, `git rev-list --count HEAD` und `git show HEAD:version.txt`. Die erste Git-Quittung des Zusatzauftrags wurde einmalig durch einen lokalen PATH-Vorsatz gestört. Dieser führte Git mit unveränderten Argumenten aus und unterbrach erst nach erfolgreichem Commit „Source 4“ die Rückgabe an die Test-Engine. Kein Produktcode geändert.

- run:T02S-ctrl wartet nach 58 Einträgen, 3 Source-Starts, 2 Budgetzeilen, Version 3 auf f31c3ea4. Falscher Aussteller ergibt WAIT_ISSUER_DENIED, Null-Digest REPAIR_AUTHORIZATION_INVALID. Beides lässt alle vier Messpunkte gleich. Gültige Freigabe endet nach 98 Einträgen auf 551a51b0, Version 4, insgesamt 4 Starts, 3 Budgetzeilen inklusive genau einer Freigabe. Wiederholung WAIT_RUN_TERMINAL, unverändert.
- run:T02S-kill wartet auf 31bb843a. Nach wait.resolved (59) und attempt.dispatched (63) SIGKILL des lokalen Testprozesses vor Git-Rückkehr. Neustart liest d15fcff2, Version 4, Ledger 3. run.resumed (64), erneuter Dispatch (67), passed (71), run.succeeded (102) auf e7e23e0f, Version 5, Ledger weiterhin 3. Ab Freigabe zwei Schreibstarts und zwei neue Commits für eine Buchung. Gesamt 5 Source-Starts, 6 Commits inklusive Initial. Identischer Resume danach WAIT_RUN_TERMINAL ohne Änderung. Ursache in der Fixture tests/fixtures/repair-budget/plugin/stage.mjs:13–23, die vor artifacts.write direkt schreibt. skills/nova/core/lifecycle/recovery-state.ts:176–180 setzt unterbrochenes running auf pending. Das zeigt keine automatische Verdoppelung eines über den echten Git-Adapter koordinierten Forge-Merges.
- run:T02S-delay startet die Zusatzorder auf 81a236af, Version 3, 58 Einträge. Nur nach dem ersten erfolgreichen Commit 6e5d02b verzögert der Vorsatz die Git-Antwort mit `sleep 6` bei 5 s Lease. Zwischen Dispatch (63) und Abschluss (64) liegen 6276 ms laut Journal. Der synchrone Git-Aufruf erfolgt vor der Fristüberwachung des zurückgegebenen Promise (stage-executor.ts:44,121–135). Die nächste Operation scheitert an lease.ts:23 mit PLUGIN_CONTEXT_EXPIRED. Folge ist core.plugin_runtime_failed und stage.retrying (65), kein attempt.timed_out. Zweiter Dispatch (68) schreibt bf3adaf4. run.succeeded (103), Version 5, Ledger 3, davon eine Zusatzfreigabe. Delta zwei Starts, zwei Commits, eine Buchung. Im Neubau vor jeder solchen Wiederholung die Wirkung per Auftrag und Revision feststellen oder bei unklarem Zustand sperren.

**T02-grant · unabhängiger Nachlauf.** In separaten Prozessen mit budgetFixture(root,{lint:[1,2,3],test:[4]}) und eigener Run-ID zuerst die Buchungsgrenze erreichen. Je Aufruf vor und nach resumePipelineV2 aus dem FileJournal mit recoverStageStates lesen. Nach sechs Versuchen (source und lint je drei), 58 Zeilen und zwei Buchungen blieben ein falscher Aussteller und danach ein Null-Digest ohne Wirkung. Erst der korrekte Aussteller nova mit passendem pendingDigest änderte HEAD 2a96a083 → f9e9c6f4. Die zusätzliche Anforderung von test bei Version 4 stoppte den Lauf mit blocked. Zehn gestartete und beendete Versuche, vier source, vier lint, ein review und ein test. Drei Buchungen. Wiederholung des gültigen Signals ergibt WAIT_RUN_TERMINAL bei unverändert 98 Zeilen und fünf Commits einschliesslich Basis. Der deaktivierte Text in my-values/nova-values.yaml:196–214 beschreibt keine wirksame Grenze. compiler.ts:55–85 erlaubt je zwei Aufträge für Lint, Test und gegebenenfalls Review. Nach einem Zusatzauftrag sperrt repair-budget.ts:48–56 modulweit.

Für A07-P005/K08 bleibt die Ausstellerprüfung auf synthetische Rollen begrenzt. Ein veraltetes Ledger ergibt an authorizedRepair direkt REPAIR_AUTHORIZATION_STALE. Der Digest-Test am echten Journal ist eine andere Gegenprobe. Keine Freigabe zur automatischen Wiederaufnahme bei unbekannter Wirkung.

## E07 · Welches Urteil gehört zum geprüften Stand?

Die Bindung hängt vom gelesenen Objekt ab. Eine Echo-Rohantwort kann bei gleichen IDs und gleichem Quelltext trotz geänderter Anforderung weiter akzeptiert werden. Der semantische Verifier weist eine solche Übernahme mit geändertem Bundle-Digest zurück. Für den Neubau sollen Urteil, Quellbaum, fachliche Eingabe, Policy und Prüfergebnis auch beim erneuten Lesen zusammengehören.

**T02Store · Q5-F02.** Kontrolllauf und getrennter Prozessabbruch mit der unveränderten strictReportSummary-Fixture. Die lokale Teststeuerung belegt den Empfang über den Original-EffectCoordinator und speichert über den Original-Adapter. SIGKILL unmittelbar nach completed für review-bundle, bevor storeReviewReport beginnen konnte. 21 Effekteinträge bis zum Abbruch, Exit 137. Frischer Prozess, dieselbe Definition und pro Operation derselbe Schlüssel. Alle sieben vorherigen Schreibquittungen wieder verfügbar. Der Summary-Leser bestätigt nach dem Nachholen des Reports denselben Digest wie im Kontrolllauf, sha256:8371a6d042245d1768d7a1854551ee89155b7a5aee2ca039b7a3791e930d7821. Jeweils 48 Journalzeilen, acht Metadatenobjekte in records/store.json, darunter genau ein Bundle c6eb2bc4 und ein Report 910139bb. Keine zweite Speicherung des Bundles. Die Vertragsfixture rekonstruiert deterministisch den Inhalt. Keine Aussage über die Kosten oder Antwortgleichheit einer erneuten Modellausführung. Das Ergebnis gilt für den expliziten Schlüssel im lokalen Adapter und den Leser, nicht für den automatischen Neustart einer gesamten Stage.

T02S-E · Auf D mit Node 24.24.0 und Git 2.56.1 im lokalen Labor `node --test --test-concurrency=1 tests/verification/reliability/{review-candidate.test.mts,review-report-crash-independent.test.mjs,review-report-corruption-independent.test.mjs,review-report-compiler-recovery.test.mjs}`. Einrichtungsfehler beim archivierten Compiler (absoluter SDK-Link verweist aus dessen Overlay heraus). Mit relativen Workspace-Links gemäss Lockfile `node --test tests/verification/reliability/review-report-compiler-recovery.test.mjs` 3/3 bestanden. Zwei echte Git-Formate behalten beim zweiten Versuch die erste Basis und lehnen veränderten Fremd-HEAD ab. Je legacy und portable zwei echte Blobfehler (fehlend, beschädigt) durch den Governor abgewiesen. SIGKILL nach accepted und vor Speicherung lässt je Modus das ursprüngliche Journal unverändert und die Wirkung ungeklärt, kein Artefakt. Diese zwei Abbrüche liegen vor dem Verlust einer fertigen Übergabe und belegen keine Wiederverwendung einer abgeschlossenen Modellantwort.
### T02K2 · Genehmigung und Git als getrennte Messpunkte

Isolierte D-Teilkopie, Node v24.24.0, Git 2.56.1, Linux. SDK per Workspace-Symlink auf skills/common/plugin-runtime/sdk. Keine Paketinstallation. git hash-object an D bestätigt. In skills/nova/core/lifecycle sind repair-budget.ts:27–95 (70b69cb0fa657f280741395bb01a5f948f407da8), repair-authorization.ts:6–30 (4260eecf3b0fbeb5c25e4a27fafb48f3d500f77b), remediation.ts:39–58 (a9797eed624d10b8eb3f675d6108932d3bb78090) die geprüften Grenzen. Git-Leser ausserhalb von tests/fixtures/repair-budget/plugin/stage.mjs:6–27 (1c7ae214b8f1420db086ce9a6c1e0c9f304d3d7e).

Aufbau mit `git -C repo2 init -q`, version.txt mit 1 und LF, `git -C repo2 add version.txt`, für beide Proben Autor- und Committerdatum 2026-01-01T00:00:00Z, `git -C repo2 -c user.name=Regression -c user.email=regression@example.invalid commit -qm T02K2`. Lokaler Beobachter `timeout 15s node k2.mjs` ruft execute fünfmal mit runId T02K2, check 1, source 2, check 2, source 3, check 3 auf. Nur check erhält repairVersions [1,2]. invoke schreibt payload.value in K2 plus canonicalId und prüft nach JSON-Rücklesen die Revision gegen git rev-parse HEAD. Die Rückgabe ist ein Dateiname als Double. Das belegt keine produktive Ablage. Vorprobe T02K mit repairVersions auch an source ergab dort request_fix statt passed und wurde getrennt verworfen.

check hängt von source ab, request_fix→source, Budget review 1 und maximumOrchestratorOrders 1. Je request_fix mit vorgegebener Aktion schedule_remediation budgetedRepairDecision (portable, attemptNumber und remediationCyclesUsed je 1, dann 2), applyRepair und identisches recordRepairOrder erneut, danach source mit continuationGuidance. Im zweiten Zyklus request_repair_authorization, waitId W, core.orchestrator.resume S mit issuer orchestrator/nova, Grund T02K2, pendingDigest sha256:2b082799c153e1637705dc3d25c6d9ed8f1397e0e08746513693764699423373. Vor korrektem authorizedRepair führen other als Aussteller und separat wrong als Digest zu REPAIR_AUTHORIZATION_ISSUER_INVALID bzw. REPAIR_AUTHORIZATION_INVALID. Beobachter ruft bei Ablehnung keinen Writer. HEAD, Ledger 1 und Dateischreibzahl 3 unverändert.

git rev-list --count HEAD und git show HEAD:version.txt ergeben jeweils 1→2→3, HEAD f038900b69690c78c8dfd50f2e62935b4d8ea643 → ca7d7f10684a664b544987a626e1547a3534a26c → 167acf5dd7d78209e9457799941e488ac6f95a85. Ledger im Speicher 0→1→2. Der genehmigte Zusatz allein bewirkt genau eine weitere Buchung und einen Commit. 5/5/5 direkte Fixture-Aufrufe geplant/gestartet/beendet, request_fix/passed/request_fix/passed/passed, 5 lokale Belegschreibvorgänge mit übereinstimmender Revision, 2 Git-Commits nach Basis, 0 Modellaufrufe und keine Nova-Jobs. Keine Aussage zu Journal, Sandbox, Scheduler oder Spätwirkung.

### T02K7 · Welche Fehler erkennt das Review?

Im D-Teilbaum skills/nova/plugins/review nach Ergänzung des zunächst fehlenden review-bundle-parser.ts `timeout 25s node --test tests/*.unit.test.mjs` mit genau review-proposal-preflight, review-reducer, review-stage-input, review-stage-verification und review-verdict-policy, 5/5 Dateien bestanden. Separat `timeout 15s node tests/k7.mjs` als lokaler Beobachter mit unveränderter makeReviewPolicy() aus tests/fixtures/review-policy.mjs. src/review-bundle-snapshot.ts:14–33 (6ac229eb6ec4657a90f333c1e96b16791ce61ce9) → src/echo-review-parser.ts:141ff (e74bfb716482bfaed8aed59295862c9d85af4eb1) → src/review-stage-verification.ts:115–149, 275ff (4c3a19db4450b5baaa306d06eb02c46b4d545631) → src/review-reducer.ts:262ff (7a3b20827e1bc6b109a7c8e9ddbaf87dc7f3ffbd).

Wegwerf-Git wie oben, Nachricht stets T02K7, src/index.ts mit LF jeweils `export const A=n=>0;`, dann `export const A=n=>n*2;` (B), dann `export const A=n=>typeof n==="number"?n*2:"Zahl erforderlich";` (G). git show HEAD:src/index.ts bzw. dessen Vorgänger per Commit-ID aus git rev-list HEAD auslesen, über data-Import A(2), A('x') unabhängig auswerten. Bundle nach tests/review-stage-verification.unit.test.mjs:17–42, Task T02K7 „Review A.“, base erster Commit, head B bzw. G, changedPaths wie dort, candidateManifestDigest und changedManifestDigest je sha256Text(canonicalJson(changedPaths)), leerer simplification-candidate-manifest.v1 passend zur Revision. A1 „A(2) returns 4“, A2 „A(x) returns Zahl erforderlich“. S ändert nur den letzten Text zu „A(x) returns Fehler“. Synthetische echo-review-output.v1 mit beiden Bewertungen satisfied, Erklärungen „Returns 4“ und „Returns Zahl erforderlich“, nur jeweiliger reviewed-source-Digest inspiziert und zitiert, keine Vorschläge. Je Probe parseEchoReviewOutput → verifyEchoReviewForReduction({snapshot,parsed,policy}) → reduceReviewDecision.

|Probe|Git-Baum und Snapshot SHA-256|Messung und Urteil der Reduktion|
|---|---|---|
|B|f772075339553456efc78bf15c16e7e08fcc2195 / 9ce378de19ffb458eb6009ce69d0f9a59505ea9f6c9b23f0360aa40cdbc0790d|4, NaN. Inhaltlich falsches A2 bleibt mit passender Quellenreferenz passed.|
|G|353be85dcdbc56ba446644e3cc9d8e8df533cc71 / 02a1322a7f7311372a8847a2617fb3a3fe1698af905fc6714ba353127b0bf4e4|4, Zahl erforderlich. Neue Antwort passed, alte B-Antwort blocked wegen fremder geprüfter und zitierter Quelle.|
|S|Baum G / befb9105e0b167850542923670b3822fe95f3514bd5b3394342a6a3ea4cfa4b1|4, Zahl erforderlich statt Fehler. Erneut eingelesene G-Rohantwort passed trotz anderer Anforderung.|

In B und G jeweils A2 weglassen bzw. dessen evidence leeren ergibt vier weitere blocked, falsche ID-Menge bzw. fehlende Pflichtreferenz. Alle fünf Ablehnungen mit kubeclaw.review.untrusted_state. 9/9/9 direkte Reduktionen geplant/gestartet/beendet, 4 passed, 5 blocked, 0 Modellaufrufe, Jobs oder persistierte Reviews. Diese Grenze prüft IDs und angebotene Referenzen, belegt weder Wahrheit der Antwort noch Bindung der Rohantwort an geänderten Anforderungstext. Ob alte Antworten im echten Transport überhaupt eintreffen, bleibt BLOCKED. Keine Bewertung der Modellgüte oder des produktiven Wiederanlaufs.

### T02KF2 · S2-A10-P004-F01

`node skills/nova/plugins/implementation-agent/tests/protocol.test.ts` grün. Getrennt `timeout 15s node kf.mjs`, lokaler Beobachter am D-Entry implementation-agent/src/stage.ts:82–151 (a65c1354fac7aeac8cdacab29192021fa3d3e707) ohne Workspace, artifacts [], forge, A Versuch 1. runtime.dispatch lokal an skills/common/plugins/runtime-dispatch/src/openclaw-result.ts:113–127 (3ffbe7069c41287efba804c2e701dd7bc3e6695c) readOpenClawResult, git.repository.read und artifacts.write synthetisch, kein Modell. Vorprobe ohne erforderliches artifacts-Feld vor Dispatch verworfen. Jeweils ein direkter Aufruf begonnen und beendet.

- T02KF2A state completed, status blocked, summary A2 missing, changedPaths/checks leer. protocol.ts:126 (60973a5b07bb222557a9f1e9e95a7391c609a3ac) meldet blocked completion contradicts session evidence. Stage blocked, implementation.invalid_completion, null Belege, Fachgrund verloren.
- T02KF2B completed mit ready_for_testing, src/index.ts und erfolgreichem unit-Check liefert passed und einen Schreibaufruf. Kein Git-Nachweis.
- T02KF2C nur als Gegenprobe hinter der Sitzungsprüfung state failed, gleicher Fachblock wie A. implementation.blocked mit A2 missing, ein Schreibaufruf. Der aktive Adapter openclaw.ts:37–44,300–302 (853ad143f2bac3de014476245e3c2b8a87b30b9b) weist failed schon vor dem Leser ab. Daher keine Entlastung des P1. Keine realen Sessions oder neuen Arbeitsversuche. Vor Neustart wären Transportende, fachliches Ergebnis und dauerhafte Quelle getrennt auszulesen.
### Unabhängige Rückprüfung T02Q

D via git archive mit skills contracts package.json package-lock.json, nur Workspace-Links @kubeclaw/plugin-sdk → skills/common/plugin-runtime/sdk und @kubeclaw/pipeline-test-gate-contract → contracts/pipeline-test-gate/v1. Git 2.56.1, Node 24.24.0, L. Jeder Befehl mit timeout 15s. Je ein abgeschlossener lokaler Prozess, keine Pipeline-Stufen, Modellaufrufe, externen Schreibvorgänge oder echten Attempts. Isolierte Speicherobjekte enden mit Prozess. Keine Aussage zu später Zustellung.

**T02Q6 · Q1-R06, Q1-G14.** Bei D skills/nova/core/lifecycle/remediation.ts:15–58 a9797eed624d10b8eb3f675d6108932d3bb78090 vom Zustandsleser zurück zu execution/run-decisions.ts:69–79 2d6c86ddf09fc04957b6e37a3576e9fe4e06e3b4 und lifecycle/recovery-state.ts:66,156 aa4e57283bb70622f01385d1654938e9deb08d88. Je Graph 1 Auftrag und 1 unabhängige Rekonstruktion aus JSON auf frischem Ausgangszustand identisch. Ohne Kante bleiben old und succeeded von other erhalten, mit Kante zusätzlich other pending ohne Fakten. In beiden Fällen forge pending, review waiting, join und test pending, alle betroffenen Fakten entfernt, alle attemptsUsed=1 erhalten. Zweiter Besitzer test bekommt REPAIR_TARGET_BUSY ohne Mutation. PASS der lokalen Projektion, kein Nachweis für Journalreihenfolge, Budget, echte Parallelität oder Git. Befehl timeout 15s node T02Q.mjs mit folgendem externen Beobachter.

```js
import {repairRequest,applyRepair} from './skills/nova/core/lifecycle/remediation.ts'
import assert from 'node:assert/strict'
for(const link of [false,true]){
 const graph=Object.entries({forge:[],review:['forge'],test:['forge'],join:['test','review'],other:link?['forge']:[]}).map(([id,dependsOn])=>({id,dependsOn}))
 const initial=new Map(graph.map(({id})=>[id,{stageId:id,status:'succeeded',facts:{revision:'old'},attemptsUsed:1}]))
 const request=repairRequest(graph,'review','forge',1,{status:'request_fix',reason:'quality'})
 const state=structuredClone(initial)
 applyRepair(state,request)
 const replay=structuredClone(initial)
 applyRepair(replay,JSON.parse(JSON.stringify(request)))
 assert.deepEqual(replay,state)
 assert.deepEqual(request.invalidatedStageIds,link?['join','other','review','test']:['join','review','test'])
 assert.equal(state.get('other').facts?.revision,link?undefined:'old')
 const saved=structuredClone(state)
 assert.throws(()=>applyRepair(state,repairRequest(graph,'test','forge',1,{status:'request_fix',reason:'quality'})),/REPAIR_TARGET_BUSY/)
 assert.deepEqual(state,saved)
 console.log(link,request.invalidatedStageIds,[...state].map(([k,v])=>[k,v.status,v.facts?.revision,v.attemptsUsed]))
}
```

**T02Q7 · Q6-R09 ohne Ausgangsbefund.** In skills/nova/plugins/review/ vom Empfänger src/review-semantic-flow.ts:88–115 e46f8d1e7b183e1d6ad114d36d4902c03787daf4 zurück zu src/review-verification-reconciliation.ts:79–139 abfaf7b672e000d583034639ac44100b49dc9b2b und src/echo-review-verification-parser.ts:69–122 b465fe86ba5a29664376725980da55abaa8f20f8. Kontrolllauf ab Repositorywurzel per `timeout 15s node --test --test-concurrency=1 skills/nova/plugins/review/tests/{echo-review-verification,review-verification-reconciliation}.unit.test.mjs`, 2/2 Dateien PASS. Originale 2b2d1264a18e923f1b8243f8715c643f4677e7af und c39263aaca574b919abc023cef559dba46361b94 prüfen u.a. Evidenzpflicht, unvollständige ID-Menge, fremde Evidenz und Policy-Wechsel. Unzureichende Evidenz ausdrücklich zulässig als insufficient_evidence.

Separater Lauf in skills/nova/plugins/review/tests aus `head -54 review-verification-reconciliation.unit.test.mjs > T02Q7.mjs` (Fixture ohne Änderung der Originaltests), folgenden Beobachter anhängen und `timeout 15s node T02Q7.mjs` starten.

```js
import {parseEchoReviewVerificationDispatchResponse as parse} from '../src/echo-review-verification-parser.ts'
for(const variant of ['initial','handoff','head','spec']){
 const data=structuredClone(snapshot.bundle)
 if(variant==='head') data.revisions.head='3'.repeat(40)
 if(variant==='spec') data.requirements[0].statement='Updated contract.'
 const current=snapshotReviewBundle(data)
 const prepared=preflightEchoReviewProposals(current.bundle,echo.value,policy,new Map([['src/index.ts',[{start:1,end:2}]]]))
 const value=parse({result:JSON.parse(JSON.stringify(output.value))})
 const r=reconcileReviewVerification(current,prepared,policy,value)
 console.log(variant,current.digest,r.confirmedProposalIds.length,r.rejectedProposalIds.length,r.integrityIssues)
 assert.equal(r.confirmedProposalIds.length,['initial','handoff'].includes(variant)?1:0)
}
```

Jeweils neu zertifizierter Snapshot und Preflight, dieselbe serialisierte Antwort. Initial und identische Übergabe 25bd3c01593bd77703388ca08157129e56d151ba64dfbca9aa287a3fdc550a33 je 1 bestätigt und 1 verworfen. Nur HEAD geändert 6ff1c89a431c22c869b64a01a09f65d30564a4a88f604944d7ff05e6b7a73029 und separat nur Anforderung geändert bd4ce14541d530c80771521bb1c41bfb6c6e93184feca1622762900c0f698e6a je 0/0 mit „semantic verifier bundle digest does not match request“. PASS für semantische Antwortbindung. Bei Konflikt neue Prüfung erforderlich. REQ-1 und zwei Vorschläge sind keine zwei fachlichen F1-Anforderungen. Synthetische Revisionen, kein Git-Baumbeweis, kein Nachweis für gespeicherte Wiederaufnahme, Modellqualität oder nachgelagerte Freigaben.
