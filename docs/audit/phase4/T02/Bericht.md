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

In B und G jeweils A2 weglassen bzw. dessen evidence leeren ergibt vier weitere blocked, falsche ID-Menge bzw. fehlende Pflichtreferenz. Alle fünf Ablehnungen mit kubeclaw.review.untrusted_state. 8/8/8 direkte Reduktionen geplant/gestartet/beendet, 3 passed, 5 blocked, 0 Modellaufrufe, Jobs oder persistierte Reviews. Diese Grenze prüft IDs und angebotene Referenzen, belegt weder Wahrheit der Antwort noch Bindung der Rohantwort an geänderten Anforderungstext. Ob alte Antworten im echten Transport überhaupt eintreffen, bleibt BLOCKED. Keine Bewertung der Modellgüte oder des produktiven Wiederanlaufs.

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


## Auswertung und Beleggrenzen

113 Protokollzeilen aus 106 lokalen Varianten. Sieben werden unter beiden Fall-IDs ausgewertet (Sync, Move, Width und vier Src-Varianten). Solche Querverweise und mehrere Leser derselben Ausführung erhöhen keine Laufzahl. 57 PASS, 42 FINDING, 14 BLOCKED. Unter den 52 Belegen 11 PASS, 36 FINDING und 5 BLOCKED. Die 13 Zusatzschlüssel haben jeweils mindestens eine Abweichung. Das umfasst auch die unwirksame Textvorgabe Q006 und den bedingten Entfall L14. Es sind keine 13 neuen Fehler. Die 2 Fälle bleiben FINDING. Bei gemischter Evidenz stehen die offenen Teilurteile im Abgleich. Ein PASS bezieht sich nur auf die bezeichnete Grenze.

| Fall | Eingriff | Geplante Stufen | Dispatches / Abschlüsse aller Versuche | Source-Starts | Commitdelta / Buchungsdelta nach Freigabe |
|---|---|---:|---:|---:|---:|
| T02S-ctrl | Freigabe | 4 | 10 / 10 | 4 | 1 / 1 |
| T02S-kill | Prozessverlust | 4 | 11 / 10 | 5 | 2 / 1 |
| T02S-delay | Verzögerung | 4 | 11 / 11 | 5 | 2 / 1 |
| T02-grant | Weitere Kategorie nach Zusatz | 4 | 10 / 10 | 4 | 1 / 1 |

Das Originaljournal enthält bei kill keinen Abschluss für den abgebrochenen Versuch. Bei delay liegt hingegen ein abgeschlossener technischer Fehler vor. In den drei T02S-Journalen jeweils zehn artifact.created. Die Zählung verwendet attempt.dispatched und attempt.completed, Git-Historie und version.txt separat. Beobachtungsende ist die terminale Gegenprobe. Keine Garantie für beliebig späte Zustellungen. Keine produktiven Starts oder Modellaufrufe. Die vier Stufen sind source, lint, review, test der Budget-Fixture. Die A/B/C-Integration mit realen Agenten, unabhängiger Buster-Abnahme und externen Reports war in L nicht verfügbar. Kein Kostenmodell aus synthetischen Prompts.

**Befundzuordnung.** Die AC19-A-Gegenprobe nutzt echten ArtifactCheckpointRecorder über lokalen Abschlussdaten. Versuch 1 mit Quelle a bleibt blocked und hinterlässt einen Beleg. Derselbe Beleg verhindert unter gleicher Quelle einen zweiten Dispatch. Nur Wechsel auf b führt zu einem weiteren Dispatch. Beides unterscheidet sich von T02KF2A, wo schon die Sessionprüfung den fachlichen Beleg verhindert. Den alten Arbeitsbereich vor jedem Folgeversuch separat prüfen. J14 benötigt die Eigentümerprüfung und die Prüfung auf eine inzwischen veränderte Zielrevision.

**Gate und Übersicht.** gate.mjs benutzt die Originalfixture remote-plan.mts und lokal erzeugte Eingaben. Anders als bei R.mjs werden Status und Ergebnis vor der Entscheidung geprüft. Ziel ist eine fachlich ausgeführte Pflichtprüfung. Bei completed/skipped sind total und skipped je eins, passed und failed null. Die normale Entscheidung ist trotzdem passed. missing ergibt request_fix wie failed. Ein kaputtes Reportobjekt scheitert an der Schemaebene. Modul A ist in dieser Fixture module. Die Zielprojektion der separaten Zwei-Modul-Probe bleibt ein anderer Versuch. Für AC5 das unveränderte unsigned aus contracts/delivery-manifest/v3/tests/contract.test.mts bis vor dem ersten test als Eingabebauer verwenden. Zweites Modul new mit web, neuen Stage-IDs und Referenzen ergänzen, final auf implement-new binden. Bei gleicher Policy und neu berechneten Digests nur die Revision des ersten Moduls samt coverage.sourceRevision ändern. Der pauschale Vergleich in validateModules sperrt auch diesen Fall. Für AC110 in tests/verification/e2e/real-run-evidence.test.mjs nur die Fixture bis Zeile 121 nutzen und workspace.runId bei festem Report wechseln. Der unabhängige Leser vertraut dem Lauf aus dem Bericht. Kein echter Lauf wurde damit freigegeben.

**Review und Revalidierung.** AC13 nutzt die Fixture aus scalable-review-verification.unit.test.mjs:1–26. Ohne Vorschlag bleiben auch unverified und violated im Preflight ohne unvollständigen Job. Zwei Jobs mit gleichem Fingerprint, entgegengesetztem Urteil und vertauschter ID-Zuordnung ändern die Entscheidung. Die Deduplizierung muss den Konflikt erhalten. Eine fehlende Vorschlags-ID bleibt korrekt unvollständig. Ein erfolgreich erstellter Auditbericht kann weiterhin bestätigte Befunde enthalten. Für die spätere Revalidierung verlangt der Parser aktuelle Belege und Befehle. Deren Nennung belegt keine Ausführung. Beim Test der Writer-Quittung nur die zurückgegebene attemptNumber auf 99 ändern, die Lease bleibt auf 0. Das Ergebnis ist passed. Eine unabhängige Nachlese dieser künstlich abweichenden Quittung ist offen.

**L14 und optionale Beiträge.** Die Importe in scripts/repository-review-status.mjs:4 und scripts/supervise-repository-review.mjs:6 sowie die Supervisor-Tests brauchen den zweiten Resolver noch. Beide kennen v2-Vorrang, nur Core unterstützt die Gesamtbytegrenze. Ein fehlendes Journal wird abgewiesen, ein defektes kann wie eine fremde Identität zur v2-Wahl führen. Ein defekter Tail nach Erfolg lässt succeeded trotz finalReport=false bestehen. Expliziter Startmodus hat Vorrang vor auto, der Recoveryaufruf reicht kein Freigabesignal weiter. Keine Löschfreigabe. Erst beide Aufrufer gegen denselben schreibgeschützten Altbestand, defekte, fremde und grosse Journale sowie aktive Leases prüfen. Vor einer Umschaltung alte Verzeichnisse und Leser unverändert sichern, Wahl und Ergebnis vergleichen, bei Unklarheit ohne neuen Start zum alten Leser zurückkehren. Die YAML-Kopie und die beiden Berichtseingänge sind getrennte Verträge. Die zusätzliche Architekturprüfung ist optional, der obligatorische Preflight bleibt wirksam. Die verfügbare Grundfunktion rechtfertigt keine neue Prozessgrenze.

## Reproduktion und Aufwand

Linux, Node 24.24.0, Git 2.56.1, npm 11.21.3. Als Wegwerfverzeichnis pro Test ein eigenes leeres TMPDIR, für die Hauptproben zusätzlich die isolierte D-Kopie. npm ci --offline --ignore-scripts --no-audit --no-fund endete mit ENOTCACHED. Workspace-Links und vorhandene lokale Pakete verwendet. Versionsabgleich gegen package-lock.json für Ajv 8.20.0, ajv-formats 3.0.1, yaml 2.9.1, tiktoken 1.0.22, js-tiktoken 1.0.21, base64-js 1.5.1, fast-uri 3.1.9, fast-deep-equal 3.1.3, json-schema-traverse 1.0.0 und require-from-string 2.0.2. Keine Behauptung einer vollständigen npm-Installation.

Anlaufprobleme waren fehlender Cache, fehlende Tokenizer, temporärer Platzmangel und Zeitgrenzen. Die beiden gemischten 300-s-Läufe endeten mit 23/9/2 und 20/7/1 bestanden/fehlgeschlagen/abgebrochen. Kein Gesamt-PASS daraus. Die neun Quelltests wurden nach Ergänzung von tiktoken geschlossen wiederholt, 9/9 in 120,475 s. Darin mit und ohne Architekturrolle, Kontrollfehler vor Dispatch, geänderte Quelle beim Merge sowie zwei Approval-Varianten. Die zwölf Budget- und Recoverytests bestanden im zweiten gemischten Lauf. Separat im 120-s-Lauf 10/11, darunter der semantische Summary-Leser. Der fehlende Tokenizer beim elften Test wurde ergänzt. Beim Einzelstart blieb der frühere Fehler im Vertragstest an Zeile 116 bestehen. Der echte Request-Builder ist mit vollständigem Snapshot in t02prompt separat erreichbar. Der Request wiederholt die Quelle in Task und Bundle. 10815 Bytes im lokalen Vektor, keine Tokenhochrechnung. Kein Test wurde zur Herstellung eines positiven Ergebnisses verändert.

```bash
timeout -k 2 390 node --test --test-reporter=tap tests/verification/reliability/project-source.test.mjs
timeout -k 3 300 node --test --test-concurrency=2 tests/verification/reliability/{repair-budget,repair-budget-recovery,project-source,review-report-crash-independent,review-report-storage-boundary,review-semantic-summary}.test.mjs tests/verification/reliability/{repair-evidence,review-candidate}.test.mts skills/nova/plugins/review/tests/{review-slicing,review-content-cache,review-stage-verification,scalable-review-verification}.unit.test.mjs contracts/delivery-manifest/v3/tests/contract.test.mts
timeout -k 3 120 node --test --test-concurrency=2 tests/verification/reliability/{review-report-crash-independent,review-report-storage-boundary,review-semantic-summary}.test.mjs tests/verification/reliability/{repair-evidence,review-candidate}.test.mts skills/nova/plugins/review/tests/{stage,echo-review-output}.unit.test.mjs tests/verification/contracts/check-plugin-agent-output-contracts.mts
timeout 25 node tests/verification/contracts/check-plugin-agent-output-contracts.mts
(cd skills/nova/plugins/review && timeout 105 node --test --test-concurrency=1 tests/{repository-audit-stage,repository-revalidation,review-quality-corpus}.unit.test.mjs)
```

**Phase 5.** Q1-G11 bleibt für zwei konkurrierende Jobs offen. Q5-F02 ist für den geforderten lokalen Store-Abbruch mit festem Schlüssel positiv nachgeprüft. Ein automatisches Nachlesen der fertigen Modellantwort durch den Orchestrator bleibt offen. Für die weiteren BLOCKED-Zeilen stehen Grund, Alternative und nächster Prüfschritt im Laufprotokoll. Die 14 Zeilen sind keine 14 unabhängigen Ursachen. Insbesondere K08 bei Q1-R08 und Q2-G14 nur lokal, K08 bei Q2-F06 und Q2-G23 ohne authentisierte Zustellung. K09 bei Q1-A09, Q2-F12 und Q2-F14 ohne Zielprofil. K06 bei Q5-F01 ohne vollständigen Forge-Neustart. K06/K11 bei Q5-F02 nur auf Adapterebene. Die ursprünglichen Register bleiben historisch.

**Phase 6.** Erhalten werden sollten die eindeutige Bindung von Reparaturziel und Besitzer, die gezielte Entwertung, das getrennte Retry-Budget, die bestätigte Arbeitsbasis und die Verifierbindung. Vorschlag für die kleinste Abnahme je Fachfunktion. Ein gespeicherter Git-Effekt und eine Buchung bleiben nach Prozessverlust und Verzögerung genau einmal sichtbar. Bei geänderter Quelle, unklarer Wirkung oder falscher Freigabe vor neuer Arbeit sperren. Der Auftrag bleibt bei Modul A unabhängig von der Reihenfolge. J15 erfordert nach reiner Übergabestörung null zusätzliche Modellaufrufe und denselben überprüften Bericht. J16 verlangt je Anforderung ein sichtbares Ergebnis mit aktuellem Baum und Solltext, keine Freigabe bei unverified, fehlendem Test oder widersprüchlichen Urteilen. Ein unabhängiger Test führt A1 und A2 tatsächlich aus. Zuerst diese Verträge im bestehenden Ausführungsmodell prüfen. Keine Architekturentscheidung.

## Zuordnung der Quellen

Je ID gelten die Originalzeilen und die zwölf geordneten K-Werte aus phase3/Belege.csv. Die folgende Tabelle dient dem Nachschlagen und übernimmt keine früheren Urteile als Laufnachweis. P = PASS, F = FINDING, B = BLOCKED, N = N/A. Bei Q5 zusätzlich Q5/Abnahme.csv. Die Quellpfade sind relativ zu D. Die vollständigen OIDs der Laufgrenzen stehen im Protokoll.

|Beleg|K01 bis K12 in Phase 3|Quellstellen und Verbraucher|
|---|---|---|
|Q1-A09|PPPPFFFPBPFF|skills/nova/project/source.ts:64-66 · skills/nova/plugins/blueprint-sync/plugin.json:6-14 · skills/nova/plugins/blueprint-sync/src/stage.ts:9-64 · skills/common/plugins/git-workspace/src/operations.ts:49-72,110-111 · skills/common/plugin-runtime/sdk/src/source-approval.ts:66-78|
|Q1-G11|PPPPPBPBBBBP|skills/nova/project/compiler.ts:66-74 · skills/nova/plugins/implementation-agent/src/stage.ts:43-60 · skills/nova/plugins/implementation-agent/src/stage.ts:146-150 · skills/common/plugins/git-workspace/src/operations.ts:100-108 · skills/common/plugins/git-workspace/src/operations.ts:120-145 · skills/nova/project/README.md:98-99|
|Q1-G13|PPFFFFFNPPFP|skills/nova/project/coverage.ts:43-56 · tests/verification/e2e/run-v2-production-pipeline.mts:659-722 · skills/nova/core/execution/stage-executor.ts:44-52 · skills/nova/core/lifecycle/reducer.ts:86-94 · skills/nova/core/lifecycle/reducer.ts:111-135 · skills/nova/project/README.md:44-44|
|Q1-G14|PPPPFFPNFPPN|skills/nova/project/compiler.ts:66-73 · tests/verification/e2e/run-v2-production-pipeline.mts:597-608 · skills/nova/core/execution/run-decisions.ts:69-80 · skills/nova/core/lifecycle/remediation.ts:15-36 · skills/nova/core/execution/pipeline-loop.ts:29-35 · skills/nova/core/execution/README.md:11-18|
|Q1-R06|PPPPPPPPPPPP|skills/nova/core/execution/run-decisions.ts:69-85,113-126 · skills/nova/core/lifecycle/remediation.ts:15-58 · skills/nova/core/execution/pipeline-loop.ts:20-36,86-102,118-126 · docs/use/workflows/repair-retry.md:206-211|
|Q1-R08|PPPPPPPBPPPF|skills/nova/core/lifecycle/repair-budget.ts:48-98 · skills/nova/core/lifecycle/repair-authorization.ts:6-30 · skills/nova/core/lifecycle/recovery-state.ts:163-166 · skills/nova/core/lifecycle/README.md:14-23|
|Q1-R09|PPPFFPFPFPFP|skills/nova/project/compiler.ts:55-85 · skills/common/plugin-runtime/sdk/src/source-revision.ts:31-39 · skills/nova/plugins/buster-quality-gate/src/stage.ts:14-39,59-69 · contracts/pipeline-test-gate/v1/src/gate-decision.ts:40-50,87-97,115-119 · skills/nova/core/lifecycle/reducer.ts:86-94 · docs/understand/nova-core.md:274-284 · skills/nova/core/test-gates/remote-result-authority.ts:72-80,148-169|
|Q1-R10|PPFFPFFPPPFP|skills/nova/project/coverage.ts:44-57 · skills/nova/plugins/buster-quality-gate/src/stage.ts:27-36 · contracts/pipeline-test-gate/v1/src/gate-decision.ts:44-50 · skills/nova/core/lifecycle/reducer.ts:86-94 · skills/nova/core/lifecycle/recovery-state.ts:49-61 · docs/reference/nova-project.md:289-294|
|Q1-R11|FPFFPPFPPPFP|tests/verification/e2e/run-v2-production-pipeline.mts:620-639,650-685,695-722 · skills/nova/core/lifecycle/reducer.ts:86-94 · skills/nova/core/lifecycle/remediation.ts:15-36 · docs/reference/nova-project.md:251-254|
|Q2-F04|PPPFFFFPFPFP|skills/nova/plugins/implementation-agent/src/stage.ts:43-73 · skills/common/plugins/git-workspace/src/operations.ts:75-111 · skills/common/plugins/git-workspace/src/runner.ts:59-73 · skills/nova/plugins/implementation-agent/src/stage.ts:100-152 · skills/common/plugin-runtime/sdk/src/source-revision.ts:6-50 · tests/verification/reliability/project-source.test.mjs:45-75 · tests/verification/reliability/review-candidate.test.mts:54-108 · skills/common/plugins/git-workspace/src/operations.ts:13-45|
|Q2-F08|PPPFPPFPPPFP|skills/nova/project/compiler.ts:58-85 · skills/nova/core/lifecycle/remediation.ts:15-57 · skills/nova/core/lifecycle/repair-budget.ts:38-91 · skills/nova/plugins/implementation-agent/src/repair-evidence.ts:4-47 · skills/nova/plugins/implementation-agent/src/stage.ts:88-100 · tests/verification/reliability/repair-evidence.test.mts:10-51 · tests/verification/reliability/repair-budget.test.mjs:1-120 · tests/verification/reliability/repair-budget-recovery.test.mjs:1-105|
|Q2-G14|PPPPPPPBPPPF|skills/nova/project/compiler.ts:58-85 · skills/nova/core/lifecycle/reducer.ts:86-94,111-135 · skills/nova/core/lifecycle/repair-budget.ts:48-99 · skills/nova/core/lifecycle/remediation.ts:19-57 · tests/verification/reliability/repair-budget.test.mjs:22-108|
|Q3-P18|PPPPFPPNPPPP|skills/nova/core/lifecycle/repair-budget.ts:33-46 · skills/nova/core/lifecycle/remediation.ts:15-45|
|Q5-R05|PPPFPFFPPPPP|skills/nova/core/execution/stage-executor.ts:82-94 · skills/nova/core/execution/adapters.ts:52-67 · skills/common/plugins/state-store/src/adapter.ts:19-81 · skills/common/plugin-runtime/foundation/observability/durable-records.ts:65-110 · skills/common/plugins/state-store/tests/live-function.test.ts:1-86 · skills/common/plugins/state-store/README.md:1-12|
|Q5-X04|PPPFPFPPFPFN|tests/fixtures/repair-budget/plugin/stage.mjs:6-26 · skills/nova/core/execution/stage-executor.ts:82-96 · skills/nova/core/execution/stage-executor.ts:113-140|
|Q6-R05|PPPPPNPPPPPP|skills/nova/plugins/implementation-agent/src/repair-evidence.ts:10-46 · skills/nova/plugins/implementation-agent/src/stage.ts:33-40 · skills/nova/plugins/implementation-agent/src/stage.ts:86-114 · skills/nova/plugins/implementation-agent/src/protocol.ts:40-53|
|Q1-A04|PPPPPPFPPPPF|skills/nova/project/compiler.ts:116-135,170-185 · skills/nova/project/source.ts:19-51,64-66 · skills/common/plugin-runtime/sdk/src/review-subject.ts:21-34 · docs/reference/nova-project.md:101-125|
|Q1-A05|PPPFFFFPPPFP|skills/nova/project/source.ts:37-50 · skills/nova/plugins/preflight-contract/plugin.json:18-30 · skills/nova/plugins/preflight-contract/src/source-stage.ts:15-41 · skills/common/plugin-runtime/sdk/src/review-subject.ts:51-83 · skills/common/plugin-runtime/sdk/src/source-preflight.ts:25-39 · tests/verification/reliability/project-source.test.mjs:37-54|
|Q1-A10|PPPFFFFPPPFP|skills/nova/project/compiler.ts:66-72 · skills/nova/plugins/implementation-agent/plugin.json:6-14 · skills/nova/plugins/implementation-agent/src/stage.ts:13-30,93-115,123-150 · skills/common/plugin-runtime/sdk/src/source-approval.ts:66-96 · skills/common/plugins/git-workspace/src/operations.ts:12-26 · skills/common/plugins/git-workspace/src/review-source.ts:26-51|
|Q1-R17|PPPFPFFPPPFP|skills/nova/plugins/review/src/repository-audit-stage.ts:580-614 · skills/nova/plugins/review/src/review-content-cache.ts:4-12,80-99,141-190 · skills/nova/plugins/review/src/scalable-review-execution.ts:54-72 · skills/nova/plugins/review/src/scalable-review-verification.ts:342-360 · skills/nova/core/execution/README.md:25-36|
|Q1-R35|PPPPPPPPPPPP|skills/nova/plugins/review/src/repository-audit-stage.ts:725-770 · skills/nova/core/execution/stage-executor.ts:35-52 · skills/nova/core/lifecycle/reducer.ts:75-94,104-109 · skills/nova/plugins/review/plugin.json:1-54|
|Q1-R36|PPPPPPPPPPPP|skills/nova/plugins/review/src/repository-revalidation-stage.ts:290-315,343-355 · skills/nova/core/execution/stage-executor.ts:35-52 · skills/nova/core/lifecycle/reducer.ts:75-94,104-109 · skills/nova/plugins/review/plugin.json:1-54|
|Q1-R39|PPPPPFFPPPFP|scripts/repository-review-status.mjs:149-175 · scripts/supervise-repository-review.mjs:53-78,196-216,230-250 · skills/nova/core/cli.ts:56-68 · skills/nova/core/execution/engine-run.ts:63-68 · docs/understand/nova-core.md:1238|
|Q2-B18|PFPPFFPFPFFF|tests/verification/e2e/checkpoints.mjs:126-133,304-418 · tests/verification/e2e/real-run-evidence.mjs:288-305,340-350,397-447 · tests/verification/e2e/run-real-pipeline-e2e.mjs:1315-1347|
|Q2-F02|PPPPPFFPPPFP|skills/nova/plugins/implementation-agent/plugin.json:2-22 · skills/nova/plugins/implementation-agent/src/stage.ts:13-39 · skills/nova/plugins/implementation-agent/src/stage.ts:81-112 · skills/nova/plugins/implementation-agent/src/protocol.ts:40-76 · skills/common/plugin-runtime/sdk/src/source-approval.ts:46-96 · tests/verification/reliability/project-source.test.mjs:17-106|
|Q2-F05|PPPPPPFPPPPP|skills/nova/project/coverage.ts:45-57 · skills/nova/plugins/review/src/stage.ts:275-291 · skills/common/plugin-runtime/sdk/src/source-revision.ts:42-50 · skills/nova/plugins/review/src/review-coverage.ts:8-46 · skills/nova/plugins/review/src/review-preparation.ts:114-139 · skills/nova/plugins/review/src/protocol.ts:31-55 · skills/nova/plugins/review/src/stage.ts:179-196 · tests/verification/reliability/review-candidate.test.mts:69-108|
|Q2-F06|PPPPFPFBPFFP|skills/nova/plugins/review/src/stage.ts:40-50 · skills/nova/plugins/review/src/stage.ts:235-269 · skills/nova/plugins/review/src/protocol.ts:46-56 · skills/nova/plugins/review/src/review-policy-profiles.ts:22-57 · skills/nova/plugins/review/src/review-proposal-preflight.ts:95-112 · skills/nova/plugins/review/src/review-semantic-flow.ts:93-122 · skills/nova/plugins/review/src/review-verifier.ts:15-37 · skills/nova/plugins/review/src/review-stage-verification.ts:137-150 · skills/nova/plugins/review/src/review-stage-verification.ts:277-303 · skills/nova/plugins/review/src/review-reducer.ts:180-273 · skills/nova/plugins/review/src/review-governor-decision.ts:20-35 · skills/nova/plugins/review/src/review-report-builder.ts:96-108 · tests/verification/reliability/review-candidate.test.mts:1-57 · skills/nova/plugins/review/tests/review-stage-verification.unit.test.mjs:17-57 · skills/nova/plugins/review/tests/review-verification-reconciliation.unit.test.mjs:1-30 · skills/nova/plugins/review/src/review-governor.ts:108-158 · skills/nova/plugins/review/plugin.json:5-20 · skills/nova/plugins/review/src/review-verification-reconciliation.ts:76-111 · skills/nova/plugins/review/src/review-report-flow.ts:46-78|
|Q2-F07|PPPPPPFPFPPP|skills/nova/plugins/review/src/review-report-flow.ts:46-78 · skills/nova/plugins/review/src/review-report-storage.ts:42-81 · skills/nova/plugins/project-summary/src/summary.ts:50-76 · skills/nova/plugins/project-summary/src/summary.ts:108-146 · skills/nova/project/coverage.ts:54-65|
|Q2-F09|PFPFFPFPPFFP|skills/nova/plugins/review/plugin.json:5-34 · skills/nova/plugins/review/src/repository-audit-stage.ts:421-458 · skills/nova/plugins/review/src/repository-audit-stage.ts:694-759 · skills/nova/plugins/review/src/scalable-review-verification.ts:130-167 · skills/nova/plugins/review/src/scalable-review-verification.ts:366-386 · skills/nova/plugins/review/tests/scalable-review-verification.unit.test.mjs:13-58|
|Q2-F10|PFPFFFFPPFFP|skills/nova/plugins/review/src/repository-audit-stage.ts:574-631 · skills/nova/plugins/review/src/review-content-cache.ts:140-190 · skills/nova/plugins/review/tests/review-content-cache.unit.test.mjs:1-36|
|Q2-F11|PPPFFFPFPPFP|skills/nova/plugins/review/plugin.json:35-46 · skills/nova/plugins/review/src/repository-revalidation-stage.ts:117-139 · skills/nova/plugins/review/src/repository-revalidation-stage.ts:292-346 · skills/nova/plugins/review/src/repository-audit-stage.ts:653-681|
|Q2-F12|PPPPFPFPBFPP|skills/nova/plugins/pipeline-review/src/stage.ts:4-32 · skills/nova/plugins/pipeline-review/src/protocol.ts:16-53 · skills/nova/plugins/project-summary/src/summary.ts:61-76|
|Q2-F14|PPPFFFFPBPFN|scripts/supervise-repository-review.mjs:193-216 · scripts/repository-review-status.mjs:117-174 · scripts/lib/repository-review-run-root.mjs:6-65 · skills/nova/core/execution/run-root.ts:61-76 · tests/verification/contracts/check-nova-run-root.mts:1-19|
|Q2-F19|PPPFFNFNPFFF|package.json:161-162 · tests/verification/contracts/check-plugin-agent-output-contracts.mts:107-141 · skills/nova/plugins/review/src/protocol.ts:22-29 · skills/nova/plugins/review/src/protocol.ts:62-73 · skills/nova/plugins/review/src/review-policy-resolver.ts:112-123 · skills/common/plugin-runtime/sdk/src/values.ts:60-75 · skills/nova/plugins/review/src/stage.ts:81-90|
|Q2-G23|PFPFFFFBFPFF|tests/verification/e2e/checkpoints.mjs:126-137,400-425 · tests/verification/e2e/checkpoints.mjs:509-540,651-655|
|Q2-G35|PFPPFPFPFPFF|tests/verification/e2e/run-v2-production-pipeline.mts:284,488-491 · skills/nova/plugins/repository-adapter/src/adapter.ts:12-32 · skills/nova/plugins/repository-adapter/src/revision-reader.ts:130-156,266-283 · skills/nova/plugins/review/src/review-context-production.ts:159-174,228-233|
|Q3-P06|PPFPFFFPPPFP|skills/common/plugin-runtime/sdk/src/source-approval.ts:80-95 · skills/nova/plugins/implementation-agent/src/stage.ts:81-103|
|Q3-P14|PPPFFNFNNPFF|scripts/yaml-field-path.mjs:5-50 · scripts/lib/docs-retained-yaml-field-path.mjs:5-50|
|Q3-R11|PPPFFFFPFPFP|scripts/lib/repository-review-run-root.mjs:54-65 · scripts/supervise-repository-review.mjs:210-217 · skills/nova/core/execution/run-root.ts:8–76|
|Q3-R25|PPPFFNPPNPPN|skills/nova/plugins/case-study/src/protocol.ts:13-21 · skills/nova/plugins/pipeline-review/src/protocol.ts:13-21|
|Q3-R26|PPPFFNNPPPPN|skills/nova/plugins/preflight-contract/schemas/input.schema.json:1-26 · skills/nova/plugins/preflight-contract/schemas/source-input.schema.json:74-139|
|Q5-F01|PPPFPBFPPPFN|skills/nova/plugins/implementation-agent/src/stage.ts:90-150 · skills/nova/plugins/implementation-agent/src/repair-evidence.ts:1-28|
|Q5-F02|PPPPPBPPPPBN|skills/nova/plugins/review/src/review-report-flow.ts:53-68 · skills/nova/plugins/review/src/review-report-storage.ts:65-110|
|Q5-F03|PPPFFFFPFPFP|scripts/lib/repository-review-run-root.mjs:20-48 · scripts/lib/repository-review-run-root.mjs:55-64 · scripts/supervise-repository-review.mjs:210-248|
|Q5-F04|PPPFFFFFPPFF|scripts/repository-review-status.mjs:95-164 · scripts/supervise-repository-review.mjs:52-74 · scripts/supervise-repository-review.mjs:155-166 · scripts/supervise-repository-review.mjs:235-248|
|Q6-R07|PPPFPNPPFPPP|docs/understand/echo.md:13-23 · skills/nova/project/compiler.ts:75-81 · skills/nova/plugins/review/src/protocol.ts:20-74 · skills/nova/plugins/review/src/stage.ts:81-90 · skills/nova/plugins/review/src/stage.ts:179-196 · skills/common/plugins/runtime-dispatch/src/openclaw.ts:74-78 · skills/common/plugin-runtime/sdk/src/runtime-agent-task.ts:14-28 · skills/common/plugins/runtime-dispatch/src/openclaw.ts:155-160|
|Q6-R08|PFFFFNPPFPFF|skills/nova/plugins/review/src/protocol.ts:31-39 · skills/nova/plugins/review/src/stage.ts:109-127 · skills/nova/plugins/review/src/stage.ts:183-196 · skills/nova/plugins/review/src/review-slicing.ts:167-175 · skills/nova/plugins/review/src/review-context-production.ts:27-58 · skills/nova/plugins/review/src/review-context-production.ts:185-190|
|Q6-R09|PPPPPPPPPPPP|skills/nova/plugins/review/src/verification-protocol.ts:20-73 · skills/nova/plugins/review/src/echo-review-verification-parser.ts:69-84 · skills/nova/plugins/review/src/review-verification-reconciliation.ts:79-113 · docs/understand/echo.md:13-20 · skills/nova/plugins/review/src/echo-review-verification-contract.ts:6|
|Q6-R10|PPPFFPFPPPFF|skills/nova/plugins/review/src/scalable-review-jobs.ts:90-112 · skills/nova/plugins/review/src/scalable-review-jobs.ts:157-164 · skills/nova/plugins/review/src/scalable-review-execution.ts:20-43 · skills/nova/plugins/review/src/scalable-review-verification.ts:130-167|
|Q6-R11|PPPPPPPPPPPP|skills/nova/plugins/review/src/scalable-review-verification.ts:194-224 · skills/nova/plugins/review/src/scalable-review-verification.ts:234-241 · skills/nova/plugins/review/src/scalable-review-verification.ts:277-302 · skills/nova/plugins/review/src/scalable-review-verification.ts:319-339 · skills/nova/plugins/review/src/echo-review-verification-parser.ts:69-84|
|Q6-R12|PPPPPPPPPPPP|skills/nova/plugins/review/src/repository-revalidation-stage.ts:58-81 · skills/nova/plugins/review/src/repository-revalidation-stage.ts:162-209 · skills/nova/plugins/review/src/repository-revalidation-contract.ts:85-136|
|Q6-R23|PPPFFFFPPPFF|skills/nova/plugins/implementation-agent/src/stage.ts:92-102 · skills/nova/plugins/implementation-agent/src/stage.ts:119-150 · skills/common/plugin-runtime/sdk/src/source-approval.ts:57-64 · skills/common/plugin-runtime/sdk/src/source-approval.ts:80-96 · my-values/nova-values.yaml:245-250|

## Lokale Beobachter

In der Wegwerfkopie ausführen. Die folgenden Ausschnitte sind Teststeuerung und Eingabedaten. Die Originalquellen bleiben unverändert. Die Zeitgrenzen sind Beobachtungsgrenzen. Für T02Store je ein leeres Verzeichnis Control und Store vorbereiten. Zuerst control, danach kill, dann replay mit demselben Store. Für grant.mjs ein leeres Verzeichnis grant verwenden, für state.mjs ein gemeinsames Verzeichnis state. Vor dem Aufräumen die Zeilen von effects.jsonl, die IDs in artifacts/records/store.json und die Summary vergleichen. Lokale Probenverzeichnisse enthalten keine externen Ressourcen.

```bash
timeout -k 2 45 node store.mjs "$TMPDIR/Control" control
timeout -k 2 45 node store.mjs "$TMPDIR/Store" kill
timeout -k 2 45 node store.mjs "$TMPDIR/Store" replay
for mode in start wrong digest ok replay; do timeout -k 2 120 node grant.mjs "$TMPDIR/grant" "$mode"; done
timeout 12 node state.mjs "$TMPDIR/state" a lost
timeout 12 node state.mjs "$TMPDIR/state" a
timeout 12 node state.mjs "$TMPDIR/state" b
timeout 30 node source.mjs
timeout 15 node gate.mjs
timeout 20 node local.mjs
timeout 15 node check.mjs
```

Die Ergänzungen zu bestehenden Test-Fixtures werden als eigene Datei neben der genannten Originaldatei mit ihrem angegebenen Präfix ausgeführt. Vor dem Wiederholen jeweils ein frisches Verzeichnis verwenden. Die direkten Eingaben arbeiten ohne Modell. Für t02re im Testpräfix nur die simulierte Antwort in Zeile 155 auf producer mit kopiertem attempt und attemptNumber 99 setzen. Für Prio dem Export parseReport alle fünf Dimensionen mit finding A und evidenceIds [x] geben, evidence enthält evidenceId x. Für Caller direkt directlyReferences aus revision-parsers.ts für src/a.ts gegen src/m/index.ts mit Kommentar und Import zu ./m/index und Import zu ./m aufrufen. Alle drei true, aber referenceNeedle liefert index, wodurch der Vorfilter ./m verfehlt.

<details><summary>grant.mjs</summary>

```js
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {budgetFixture,budgetPlatform} from './tests/verification/reliability/repair-budget-fixture.mjs'
import {runPipelineV2,resumePipelineV2} from './skills/nova/core/execution/engine.ts'
import {FileJournal} from './skills/nova/core/state/journal.ts'
import {runRoot} from './skills/nova/core/execution/run-root.ts'
import {recoverStageStates} from './skills/nova/core/lifecycle/recovery.ts'
let [,,root,mode]=process.argv,run='T02-grant'
let p=budgetPlatform(root),file=runRoot(p.storageRoot,run)+'/events.jsonl',def=root+'/def'
if(mode==='start'){
let f=budgetFixture(root,{lint:[1,2,3],test:[4]});fs.writeFileSync(def,JSON.stringify(f.definition))
console.log((await runPipelineV2(p,f.definition,run)).status)}
let d=JSON.parse(fs.readFileSync(def)),git=(...args)=>execFileSync('git',['-C',root+'/repository',...args],{encoding:'utf8'}).trim()
function read(){let r=new FileJournal(file).records(),s=recoverStageStates(d,r,run,'nova');console.log(mode,r.length,git('rev-parse','HEAD'),git('rev-list','--count','HEAD'),s.get('source').repairLedger.length,r.filter(e=>e.entry.type==='attempt.created').map(e=>e.entry.identity.stageId).join(','),r.filter(e=>e.entry.type==='attempt.completed').length);return s}
let w=read().get('lint').wait
if(mode==='start'){fs.writeFileSync(root+'/signal',JSON.stringify({schemaVersion:'resume-signal.v2',signalId:'signal:extra',idempotencyKey:'key:extra',waitId:w.waitId,signalType:w.signalType,issuer:w.authorizedIssuer,issuedAt:new Date().toISOString(),payload:{repairAuthorization:{pendingDigest:w.request.repairAuthorization.digest,reason:'T02'}}}))}
else{let signal=JSON.parse(fs.readFileSync(root+'/signal'))
if(mode==='wrong')signal.issuer.id='other'
if(mode==='digest')signal.payload.repairAuthorization.pendingDigest='sha256:'+'0'.repeat(64)
try{console.log((await resumePipelineV2(p,d,run,signal)).status)}catch(e){console.log(e.message)}
read()}

```

</details>

<details><summary>source.mjs</summary>

```js
import {execute} from './skills/nova/plugins/implementation-agent/src/stage.ts'
import {ArtifactCheckpointRecorder} from './skills/nova/core/execution/artifact-checkpoints.ts'
import {portableJson,sha256Text,PORTABLE_JSON_ENCODING as encoding} from '@kubeclaw/plugin-sdk'
const runId='T02-source',stageId='forge',contract={version:'S1'},inputDigest=sha256Text(portableJson(contract)),db=new Map()
function put(artifactId,namespace,producer,value){let jsonBytes=portableJson(value),digest=sha256Text(jsonBytes),sizeBytes=Buffer.byteLength(jsonBytes),artifact={namespace,artifactId,producer,digest,sizeBytes,encoding,mediaType:'application/json'};db.set(digest,{schemaVersion:'artifact-json-bytes.v1',artifact,jsonBytes,value,digest,sizeBytes});return artifact}
let count=0,history=[]
for(let [n,c] of [[1,'a'],[2,'a'],[3,'b']]){
let attempt={runId,stageId,attemptId:'f'+n,attemptNumber:n},sourceRevision=c.repeat(40),repositoryRoot='/T02',s={runId,projectId:'demo',repositoryRoot,architectureRef:'design',paths:['p.md'],identityEncoding:encoding,architectureRevision:'d'.repeat(40),sourceRevision,inputDigest,files:[{path:'p.md',mode:'100644',content:'ok',digest:sha256Text('ok'),sizeBytes:2}]},subject={...s,digest:sha256Text(portableJson(s))}
let pre=put('source-preflight','kubeclaw.preflight-contract',{...attempt,stageId:'preflight'},{schemaVersion:'source-preflight.v1',outcome:'passed',subject,contract})
let recorder=new ArtifactCheckpointRecorder({records:()=>history},()=>{})
let r=await execute({moduleId:'m',task:'A',sourceBinding:{stageId:'preflight',inputDigest,identityEncoding:encoding},workspace:{repositoryRoot,workspacePath:'/w/m',branch:'m',mergeTarget:repositoryRoot,baseRef:'HEAD',commitMessage:'A'}},{contract:{artifacts:[pre,...recorder.artifacts(runId)],lease:{attempt},config:{agent:'forge'}},invoke:async(k,{payload:p,resource})=>{
if(k==='artifacts.read')return db.get(p.digest)
if(k==='git.workspace.create')return {sourceRevision,workspaceReference:{schemaVersion:'runtime-workspace.v1',repositoryRoot,workspaceRoot:'/w',workspacePath:p.workspacePath,branch:p.branch,sourceRevision,owner:attempt}}
if(k==='runtime.dispatch'){count++;return {result:{status:'blocked',summary:'pending',checks:[],changedPaths:[],session:{termination:'blocked',sessionId:'s',startedAt:'2026-01-01',completedAt:'2026-01-02',transcriptDigest:'a'.repeat(64),handoffs:0}}}}
if(k==='artifacts.write')return {artifact:put(resource.canonicalId,p.namespace,attempt,p.value)}
throw Error(k)}})
console.log(n,c,count,r.reason?.code,r.reason?.message,r.artifacts.length)
history.push({entry:{schemaVersion:'lifecycle-event.v2',type:'attempt.completed',identity:attempt,payload:{result:r}}})
}

```

</details>

<details><summary>state.mjs</summary>

```js
import {activate} from './skills/common/plugins/state-store/src/adapter.ts'
let a=activate({config:{root:process.argv[2]}});await a.ready()
let op=(operation,idempotencyKey)=>a.invoke({request:{operation,idempotencyKey,capability:'state.'+operation,resource:{canonicalId:'t02/run'},payload:{task:'A'}},signal:new AbortController().signal,fence:{assertCurrent(){}}})
console.log((await op('read','r')).entries.length,(await op('append',process.argv[3])).appended,(await op('read','r')).entries.length)
if(process.argv[4])process.exit(41)
await a.shutdown()

```

</details>

<details><summary>gate.mjs</summary>

```js
import {plan,completed} from './tests/fixtures/test-gate/remote-plan.mts'
import {createRemotePlanJob} from './skills/nova/core/test-gates/remote-dispatch.ts'
import {verifyCompletedResult,decide} from './skills/nova/core/test-gates/remote-result-authority.ts'
import {gateCoverageDigest,attestSourceSnapshot,resolvedTestPlanDigest,remotePlanDigest,remotePlanResultDigest,remotePlanResultReceipt,attemptResultDigest,parseGateDecision,gateDecisionStageResult} from './contracts/pipeline-test-gate/v1/src/index.ts'
import crypto from 'node:crypto'
const archive = Buffer.from('archive');
const sourceSnapshotPrivateKey = crypto.generateKeyPairSync('ed25519').privateKey.export({ type: 'pkcs8', format: 'pem' });
const sourceSnapshot = attestSourceSnapshot({ schemaVersion: 'source-snapshot.v1', sourceType: 'git-commit',
  pipelineStageId: 'stage:test-gate',
  repositoryId: 'repository:import', revision: `git:${'a'.repeat(40)}`, tree: `git:${'b'.repeat(40)}`,
  archiveContentDigest: `sha256:${crypto.createHash('sha256').update(archive).digest('hex')}`,
  archiveSizeBytes: archive.byteLength, creatorAuthority: 'nova:test' }, sourceSnapshotPrivateKey);
for(const k of ['passed','missing','skipped','broken','tool','failed']){
try{
let {planDigest,...p}=plan('blocking',null),u={schemaVersion:'gate-coverage.v1',projectId:'project',kind:'module',baseRevision:'a'.repeat(40),modules:[{moduleId:'module',ownedPaths:['api'],requirements:[{id:'A1',statement:'A works'}]}],integrationRequirements:[],requiredChecks:[{checkId:'check',requirementRefs:[{moduleId:'module',requirementId:'A1'}],nodeIds:[k==='missing'?'absent':'test']}]}
p.coverage={policy:{...u,policyDigest:gateCoverageDigest(u)},excludedNodeIds:[]}
let job=createRemotePlanJob({idempotencyKey:'T02-'+k,pipelineStageId:'stage:test-gate',plan:{...p,planDigest:resolvedTestPlanDigest(p)},sourceSnapshot,repositoryArchive:archive,grants:new Map([['test',[]]]),maximumConcurrency:1,submittedAt:'2026-08-10T03:00:00.000Z'})
let {result:r,status:s}=completed(job,{outcome:['failed','skipped'].includes(k)?k:'passed',...(k==='tool'?{state:'errored'}:{})})
let a=r.attempts[0]
if(k==='broken')a.reports=[{}]
if(k==='skipped'){a.counts.skipped=1;a.exitCode=0;a.resultDigest=attemptResultDigest(a);a.receipt.receiptDigest=remotePlanDigest({authorityId:'test-runner:'+job.plan.planDigest,receiptId:a.receipt.receiptId,resultDigest:a.resultDigest})
r.resultDigest=remotePlanResultDigest(r);r.receipt=remotePlanResultReceipt(job.jobId,r.resultDigest);s.result.resultDigest=r.resultDigest;s.result.contentDigest='sha256:'+crypto.createHash('sha256').update(JSON.stringify(r)).digest('hex');s.result.sizeBytes=Buffer.byteLength(JSON.stringify(r))}
verifyCompletedResult(job,s,r);let d=parseGateDecision(decide(job,s,r));console.log(k,d.nodes[0].effect,d.coverage.checks[0].state,d.state,gateDecisionStageResult(d).outcome)
}catch(e){console.log(k,e.message.slice(0,170))}}

```

</details>

<details><summary>store.mjs</summary>

```js
import fs from 'node:fs'
import {activate} from './skills/common/plugins/artifact-store/src/adapter.ts'
import {EffectCoordinator} from './skills/nova/core/effects/coordinator.ts'
import {FileEffectJournal} from './skills/nova/core/effects/journal.ts'
import {FileResourceLockManager} from './skills/nova/core/effects/locks.ts'
import {strictReportSummary} from './tests/verification/reliability/review-report-summary-fixture.mjs'
let root=process.argv[2],adapter=activate({config:{artifactRoot:root+'/artifacts'}})
let coordinator=new EffectCoordinator(new FileEffectJournal(root+'/effects.jsonl'),undefined,undefined,new FileResourceLockManager(root+'/locks'))
let owner={pluginId:'kubeclaw.artifact-store',apiVersion:'pipeline-plugin-v2',packageVersion:'1.0.0',contentDigest:'sha256:'+'a'.repeat(64)}
await adapter.ready()
let factory=(attempt,artifacts)=>({contract:{artifacts,lease:{attempt}},invoke:async(capability,request)=>{
let id=request.resource.canonicalId
let receipt=await coordinator.invoke(adapter,owner,{...request,capability,attempt,idempotencyKey:'T02:'+capability+':'+id},new AbortController().signal)
console.log(capability,id,receipt.status)
if(id.startsWith('review-bundle:')&&process.argv[3]==='kill'&&receipt.status==='completed')process.kill(process.pid,'SIGKILL')
return receipt.result}})
try{let result=await strictReportSummary(factory);console.log(Object.keys(result),result.summaryDigest)}finally{await adapter.shutdown()}

```

</details>

<details><summary>local.mjs</summary>

```js
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
import {runRoot} from './skills/nova/core/execution/run-root.ts'
import {repositoryReviewRunRoot as review} from './scripts/lib/repository-review-run-root.mjs'
import {canonicalJson,sha256Text,parseReviewSource} from '@kubeclaw/plugin-sdk'
import Ajv from 'ajv/dist/2020.js'
let root=fs.mkdtempSync(process.env.TMPDIR+'/L-'),runId='T02:L',legacy=root+'/runs/T02_L',file=legacy+'/events.jsonl',v2=runRoot(root,runId),safe=f=>{try{return f()}catch(e){return e.message}}
fs.mkdirSync(legacy,{recursive:true})
const event=id=>JSON.stringify({entry:{type:'run.succeeded',identity:{runId:id}}})+'\n'
for(let s of [null,event(runId),event('other'),'{',event(runId)+'{']){
 if(s)fs.writeFileSync(file,s)
 console.log('root',s?.length,...[runRoot,review].map(f=>safe(()=>f(root,runId).split('/').pop().slice(0,6))),safe(()=>runRoot(root,runId,{maximumLegacyBytes:2})))
}
fs.writeFileSync(root+'/p',JSON.stringify({storageRoot:root,adapters:{'kubeclaw.artifact-store:artifact-store':{artifactRoot:root}}}))
let status=JSON.parse(execFileSync(process.execPath,['scripts/repository-review-status.mjs','--platform',root+'/p','--run-id',runId]))
console.log(status.status,status.finalReport)
fs.mkdirSync(v2);console.log(runRoot(root,runId)===v2,review(root,runId)===v2)
fs.rmSync(root,{recursive:true})
for(let p of ['./scripts/yaml-field-path.mjs','./scripts/lib/docs-retained-yaml-field-path.mjs']){
let a=await import(p);for(let t of ['x.y','x]y'])console.log(p,safe(()=>a.yamlFieldPathTokens(a.yamlFieldPath([t]))))}
let target={runId,journalHead:'h',snapshotDigest:'d',sourceStageId:'forge',sourceRevision:'a'.repeat(40)},u={schemaVersion:'report-source-bundle.v1',target,pipelineId:'p',evidence:[{evidenceId:'x',artifact:{artifactId:'a'}}],facts:[]}
for(let p of ['case-study','pipeline-review']){
 let a=await import('./skills/nova/plugins/'+p+'/src/protocol.ts')
 for(let artifactId of ['a','b'])console.log(p,safe(()=>a.validateBundle({...u,digest:sha256Text(canonicalJson(u))},{...target,artifacts:[{artifactId}]}).schemaVersion))}
for(let n of [128,129])console.log(n,safe(()=>parseReviewSource({projectId:'p',repositoryRoot:'/test',architectureRef:'a',paths:Array.from({length:n},(_,i)=>'f'+i)}).paths.length))
let schema=p=>JSON.parse(fs.readFileSync('skills/nova/plugins/preflight-contract/schemas/'+p+'.schema.json'))
let s=schema('input'),t=schema('source-input').properties.contract.properties.modules.items
console.log('schema',canonicalJson(s)===canonicalJson(t))
for(let v of [s,t]){let check=new Ajv().compile(v);for(let moduleId of ['m',''])console.log(check({moduleId,modulePath:'m',ownedPaths:['m'],serveDockerfile:null,apiSpecFile:null}))}

```

</details>

<details><summary>check.mjs</summary>

```js
import fs from 'node:fs'
import {validateCheckpointState} from './tests/verification/e2e/checkpoints.mjs'
const swarmDir=fs.mkdtempSync('./sample-'), p=swarmDir+'/v2-runtime/runs/demo'
fs.mkdirSync(p,{recursive:true})
fs.writeFileSync(swarmDir+'/progress.json',JSON.stringify({real_e2e:{scenario_id:'T02-wrong'}}))
fs.writeFileSync(p+'/effects.jsonl','')
for(const [runId,outcome,end] of [['demo','passed',false],['demo','failed',false],['other','passed',false],['demo','passed',true]]){
 const events=[{type:'run.created',identity:{runId:'demo'}},{type:'attempt.completed',identity:{runId,stageId:'architecture'},payload:{outcome}}]
 if(end) events.push({type:'run.failed',identity:{runId:'demo'}})
 fs.writeFileSync(p+'/events.jsonl',events.map(entry=>JSON.stringify({entry})+'\n').join(''))
 console.log(validateCheckpointState({checkpoint:'pre-forge',swarmDir}).ok)
}
fs.rmSync(swarmDir,{recursive:true})

```

</details>

<details><summary>contracts/delivery-manifest/v3/tests/t02.mts · nach contract.test.mts Z1–52</summary>

```js
let u:any=unsigned()
let m=JSON.parse(JSON.stringify(u.modules[0]).replaceAll('"module"','"new"').replaceAll('implement-module','implement-new').replaceAll('test-module','test-new').replaceAll('"src"','"web"'))
m.expectedCoverage.kind='module'
function update(v:any){let {policyDigest,...p}=v.expectedCoverage;v.expectedCoverage.policyDigest=gateCoverageDigest(p);v.coverage.policy=v.expectedCoverage;let {coverageDigest,...q}=v.coverage;v.coverage.coverageDigest=remotePlanDigest(q)}
update(m);u.modules.push(m)
u.final.expectedCoverage.modules.push(m.expectedCoverage.modules[0]);u.final.expectedCoverage.requiredChecks[0].requirementRefs.push({moduleId:'new',requirementId:'REQ-1'});update(u.final)
u.final.sourceStageId='implement-new';let refs=JSON.parse(JSON.stringify(u.evidence.slice(0,3)).replaceAll('module','new'));u.evidence.splice(3,1,...refs,refs[0])
for(let c of ['a','c']){let a=u.modules[0];a.sourceRevision=c.repeat(40);a.coverage.sourceRevision='git:'+a.sourceRevision;update(a);try{console.log(c,createDeliveryManifestV3(u).digest)}catch(e){console.log(c,e.message)}}
```

</details>

<details><summary>tests/verification/e2e/t02.mjs · nach real-run-evidence.test.mjs Z1–121</summary>

```js
for(const rid of ['run:v2-evidence','T02other']){let f=workspaceWithV2Result();try{console.log(rid,(await verifyExpectedFailureEvidence({...f.workspace,runId:rid},resolveRealE2EScenario('architecture-validator-block'))).ok)}finally{fs.rmSync(f.root,{recursive:true})}}
```

</details>

<details><summary>skills/nova/plugins/review/tests/t02.mjs · nach scalable-review-verification.unit.test.mjs Z1–26</summary>

```js
import {parseEchoReviewOutput} from '../src/echo-review-parser.ts'
for(let assessment of ['satisfied','unverified','violated']){
let x=structuredClone(parsed.value);x.proposedFindings=[];let r=x.requirementAssessments['component.correctness'];r.assessment=assessment;if(assessment==='unverified')r.evidence=[]
let p=parseEchoReviewOutput(x);console.log(assessment,p.ok,preflightScalableReviewResults([job],[{jobId:job.id,jobDigest:job.digest,parsed:p}]))}
let jobs=[job,{...job,id:'component:slice-2',digest:digest('c')}],p=preflightScalableReviewResults(jobs,jobs.map(j=>({jobId:j.id,jobDigest:j.digest,parsed}))),policyDigest=digest('d'),vs=buildScalableVerificationJobs(p,jobs,policyDigest)
console.log(Object.keys(vs[0]))
for(let pair of [['confirmed','rejected'],['rejected','confirmed'],['insufficient_evidence','insufficient_evidence']]){
let r=reduceScalableReview(vs,vs.map((v,i)=>({jobId:v.id,parsed:{ok:true,value:{schemaVersion:'echo-review-verification.v1',bundleDigest:v.digest,policyDigest,proposalSetDigest:v.proposalSetDigest,results:{[v.proposal.id]:{verdict:pair[i],reason:'synthetic',evidence:[evidence]}}}}})));console.log(pair,r.confirmed.length,r.rejected.length,r.duplicateCount,r.incompleteJobs)}
```

</details>

<details><summary>skills/nova/plugins/review/tests/t02ctx.mjs · nach echo-review-output.unit.test.mjs Z1–69</summary>

```js
import {mergeSlicedEchoOutputs} from '../src/review-slicing.ts'
let a=parseEchoReviewOutput(requesting)
console.log(a.ok,a.value.contextRequest.paths,mergeSlicedEchoOutputs([a,parseEchoReviewOutput(valid)]))
```

</details>

<details><summary>skills/nova/plugins/review/tests/t02cache.mjs · nach review-content-cache.unit.test.mjs Z1–19</summary>

```js
const store=new MemoryStore()
try{await runWithReviewCache(units,identity,store,async(m,cp)=>{await cp('slice-a',1);throw Error('lost')})}catch(e){console.log(e.message)}
let x=await runWithReviewCache(units,identity,store,async(m,cp)=>{await cp('slice-b',2);return new Map([['slice-b',3]])})
console.log(x.hits,x.misses,[...x.values])
let y=await runWithReviewCache(units,identity,store,async()=>{throw Error()})
console.log(y.hits,y.misses,[...y.values])
```

</details>

<details><summary>skills/nova/plugins/review/tests/t02id.mjs · nach scalable-review-verification.unit.test.mjs Z1–51</summary>

```js
verified.value.results={};console.log(reduceScalableReview(verificationJobs,[{jobId:verification.id,parsed:verified}]))
```

</details>

<details><summary>skills/nova/plugins/review/tests/t02prompt.mjs · nach review-stage-verification.unit.test.mjs Z1–41</summary>

```js
import {buildReviewDispatchRequest} from '../src/protocol.ts'
let r=buildReviewDispatchRequest('echo',snapshot,'',policy)
console.log(Buffer.byteLength(JSON.stringify(r)),JSON.stringify(r).split('export const value = false').length-1)
```

</details>

