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
