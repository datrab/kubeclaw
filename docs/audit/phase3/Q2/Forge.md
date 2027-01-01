# Q2 · Von der Spezifikation bis zum Reviewausgang

**Q2-F06. Ein dokumentiert verletztes Kriterium kann die Review-Stufe bestehen.** Der lokale Versuch E verlangt den Export 3, Git enthält 2. Echo benennt im simulierten Ergebnis den richtigen Fehler mit direktem Quellbeleg und Priorität P1. Die unveränderte Review-Stufe schreibt Bundle und Bericht und liefert `passed`. Das Standardprofil `gate` reserviert die semantische Prüfung für P0. Das Verhalten entspricht dieser Priorisierung. Die fachliche Lücke entsteht, wenn ein Empfänger daraus die Erfüllung jeder Anforderung ableitet. Der Gesamtabschluss prüft im finalen Review Stand, Coverage, Bericht und Bundle. Er muss sich für die tatsächliche Wirkung auf ein separat aussagekräftiges Testgate stützen. Dieser Versuch endet beim Review. Er beweist keinen grünen Gesamtlauf.

[14 Übergaben mit 61 verschiedenen Quellpfaden in 31 Paketen](Forge.json) · Basis 226fa30102ef3cfbda5de83f013ca83aad1663d9 · D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9 · Node 24.24.0, Git 2.56.1, Linux. Die Git-Blob-IDs der 61 Pfade wurden in der isolierten Kopie gegen das Inventar geprüft. Keine Live-Ausführung. 168 lokale K-Antworten, darunter 108 PASS, 54 FINDING, vier BLOCKED und zwei N/A. Keine Änderung der Einzelurteile aus Phase 2. Die jeweilige Aussage in K bezieht sich auf die mitgelieferten Zeilen, Probe und Grenze derselben Übergabe. Ein lokaler Fehler bleibt auch bei offenen Teilnachweisen sichtbar. Ohne hinreichende Identitätskontrolle bleibt die Übernahme von F01 offen.

## Herleitung und Grenzen

Vorwärts führten die registrierten Stufen aus Phase 1, Abschnitt 10, zum Projektcompiler, zur Source-Freigabe, zur Implementierung sowie zum Snapshot und den beiden Review-Dispatches. Im alternativen HTTP-Graphen ist der letzte Buster-Entscheid selbst Review-Eingabe. Rückwärts führten die Leser des Abschlussberichts über die erwarteten Felder zu Review-Artefakt, Coverage und erster bzw. letzter Implementierung. Der Leser des Repair-Auftrags verlangt eine andere Evidenz. Von den Berichtsempfängern kamen die eigenständigen Repository-, Revalidierungs- und Pipeline-Berichte hinzu. Die Statusprojektion gemäss Phase 1, Abschnitt 8, war Anlass für den separaten Supervisorvergleich. Die Nachweise an D stehen je Operation in `forward`, `backward` und `evidence`. Die Federführung bezieht sich auf die fachliche Auswirkung. Graphänderungen gehen an Q1, Commitquittung, Persistenz und technische Wiederherstellung an Q5.

* **F01–F04.** In der Source-Fixture wird api-exists in den Forge-Auftrag übernommen. Der lokale HTTP-Doppelgänger schreibt api.mjs mit answer = 42 und bestätigt den eigenen Inhalt. Die Anforderung lautet lediglich, das Modul zu implementieren. Der deklarierte Check declared-tests zielt auf assertion mit node --test und Exitcode. Die Fixture kürzt den Graphen vor Lint, Modulreview und Buster. Ihre Option review schaltet das Architekturreview. Aus einem bestandenen Präfix ergibt sich keine Modulabnahme. Belege in tests/verification/reliability/approval-source-fixture.mjs:26–37 (ergänzender Fixture-Kontext A22-P135, Blob 244687c74cd9cb65b171c80811d52c675d6ce856) sowie project-source-fixture.mjs:31–55. Für V hängen bei unverändertem sourceBinding.inputDigest die Tests je nach Konfiguration an Lint oder Review. Auch agent=forge als Reviewer passiert die Kompilierung. CLI und installierte Grants sind eine weitere Grenze. Ein geändertes Statement gegen den alten Plan scheitert bereits früher. Nach S2-A04-P019-F01 kann die erhaltene Blockade den nächsten Auftrag verhindern. Das ist von der Ablehnung einer echten Fremdrevision zu trennen.
* **F05–F07.** Der Leser verwendet für eine Modulreparatur die erste Basis und den jüngsten integrierten Kopf. Nachträglich verschobener HEAD, fremde Evidenz und doppelte Belege dürfen keine Prüfung eines anderen Stands erlauben. Die aus S6 übernommene Änderung A11-P012/K06 belegt die lokale Persistenz im geprüften Umfang. DELIVERY-OUTPUTS-001 bleibt für den gemeinsamen unabhängigen Abruf offen. Echo und sein semantischer Zweitaufruf erhalten in E dasselbe Ziel. Es besteht keine Evidenz für getrennte Personen, Sitzungen oder Modelle. Die Zahl der Dispatches belegt keine gespeicherte Wirkung.
* **F08.** Zwei Reparaturen je Kategorie, danach höchstens eine modulweite Zusatzorder. Bei aktiviertem Review ergibt das höchstens sieben fachliche Aufträge zusätzlich zur ersten Arbeit und dem separaten technischen Wiederholungsbudget. Die Zähler aus T überstehen die simulierten Journalabbrüche. S6-R5-B02 zeigt die Grenze an der Repair-Fixture. Die einmalige Buchung beweist keine einmalige externe Wirkung. Nach Q012 kann ein korrekt gebundener Beleg den konkreten Reproducer vermissen lassen. Die beiden N/A in A10-P004 für K06 und K09 bleiben auf den Protokolltest beschränkt. Ausführungszeit und Persistenz wurden an den aufrufenden Stufen bewertet.
* **F09–F12 und F14.** Beim Repository-Audit gehen ungeklärte Anforderungen schon im Preflight verloren. Das unterscheidet sich von F06. Der separate Bericht mit fünf Dimensionen bezeichnet sich ausdrücklich als Entwurf. Der gemeinsame Cache kann bei identischer Eingabe einen neuen Aufruf sparen. C zeigt, dass der zweite Leser einen anderen Wert sehen kann. L14 bleibt bedingt, solange Status, Supervisor und ältere Journale denselben Pfad brauchen. Der isolierte Core-Test prüft nicht die Parität bei unlesbaren oder sehr grossen Journalen.
* **F13.** Das beobachtbare Kriterium ist der erhaltene Platzhalter in 04-nginx. Der Auftrag fordert ihn, der lokale Graph-Test erzeugt selbst die erwartete Komposition. Die echte Modulprüfung verwirft den konkreten Runwert und verlangt den Platzhalter. Die Tests bestätigen zudem die Übergabe der Modulanforderungen und den Verweis des finalen Echo auf final-buster. Ein ausgeliefertes HTML oder ein echter Agentenlauf wurde nicht beobachtet. Q007 ist auf diesem Pfad mit heutigem Limit kein nachgewiesener Fehlversand. Erst ein geöffnetes Budget macht das hart codierte Ziel wirksam.

## Übergaben und Optionen

1. **Phase 4, zuerst F06 und F13.** Aus identischem Source-Subject einen Kandidaten beta=2 und die Korrektur beta=3 erzeugen. Einen sachfremden erfolgreichen Check mit demselben Namen gegen einen Import mit echter Werteassertion austauschen. Vor dem Gate die alte positive Referenz erneut vorlegen. Bei Änderung der Anforderung oder des Kandidaten muss die bisherige Abnahme ungültig sein. Erwartet werden die konkrete AC, Soll und Ist, Plan, Revision, Gate und die Entscheidung im Abschlussbericht. Danach beim HTTP-Diamond den Platzhalter vor Packaging und die vorgesehene Ersetzung am tatsächlichen Leser prüfen. Fehlender Pflichtbeleg muss den Abschluss verhindern.
2. **Phase 4, F02/F04/F08.** Nach Merge vor Quittung und nach Quittung vor Workspace-Löschung abbrechen. Nova liest Owner, Versuch, HEAD und Artefakt vor einer Wiederholung. Abnahme verlangt einen integrierten Kandidaten, genau eine Ledger-Buchung, aufgelösten Arbeitsbereich und neu bewertete abhängige Stufen. Zielvariante mit getrennten Jobs für Forge, Echo, Buster und Tests gegen den aktuellen Dispatch vergleichen. Der Forge-Job darf den eigenen Arbeitsstand schreiben, Echo erhält eine eingefrorene Lesesicht. Tests benötigen isolierte Fixtures und veröffentlichen Ergebnisse für denselben Versuch. Ein verspäteter Job darf kein neueres Urteil verdrängen. Unterschiedliche Grants, Ressourcen, Abbruch und Aufräumen am Ziel messen. D2 und die offenen S6-Zeilen 362/363 bleiben vor Übernahme zu klären.
3. **Phase 5 und 6.** Entscheiden, ob Reviewpflicht und Trennung als prüfbare Spec-Anforderung gelten. Für Spec Driven Development die Abnahme von module:beta:three aus dem öffentlichen Verhalten ableiten. KISS und YAGNI sprechen für eine deterministische Werteassertion ohne zweiten Modellaufruf bei gleichem Kandidaten. DRY spricht für genau eine AC-Quelle und eine bestätigte Cache-Ausgabe. SOLID trennt Quellprüfung, Implementierung, Reviewentscheidung und unabhängige Wirkung. Ein zweiter Prüfschritt an einer Vertrauensgrenze bleibt sinnvoll. J14–J16, L14, U14 und P15 sind Optionen. Keine Architektur- oder Löschfreigabe.

## Reproduktion

Jeden Block separat aus dem Wurzelverzeichnis einer neuen wegwerfbaren Kopie von D mit den Projektabhängigkeiten starten. Alle Zusatzproben verwenden synthetische Eingaben. Die lokalen Shell-Blöcke sind ausschliesslich Prüfbelege.

### T und H · Bestand

T erreichte nach einem ersten umgebungsbedingten Abbruch in einer frischen Kopie 29/29, H 2/2 im Dry-Run. Der abschliessende Core-Check meldete Erfolg. Dies sind lokale Test-Runner-Ergebnisse. Sie zählen keine produktiven Jobs.

```bash
node --test --test-concurrency=1 tests/verification/reliability/{project-source.test.mjs,repair-budget.test.mjs,repair-budget-recovery.test.mjs,repair-evidence.test.mts,review-candidate.test.mts} skills/nova/plugins/{implementation-agent/tests/protocol.test.ts,review/tests/{review-stage-verification,scalable-review-verification,review-verification-reconciliation,review-reducer}.unit.test.mjs}
node --test tests/verification/e2e/production-graph-validation.test.mts
node tests/verification/contracts/check-nova-run-root.mts
```

### V · Compiler und Rollen

Bei den drei Varianten denselben Digest innerhalb eines Laufs und wechselnde Vorgänger vergleichen.

```bash
node --input-type=module <<'JS'
import {projectSourceFixture} from './tests/verification/reliability/project-source-fixture.mjs'
import {compileProject} from './skills/nova/project/compiler.ts'
import {PROJECT_REVIEW_SEMANTIC_ENCODING as M} from './skills/nova/project/review-semantics.ts'
import {DELIVERY_MANIFEST_ENCODING as E} from './skills/nova/project/delivery-manifest.ts'
import {PORTABLE_JSON_ENCODING as P} from '@kubeclaw/plugin-sdk'
import fs from 'node:fs'
const root=fs.mkdtempSync('/tmp/q2-project-'),f=await projectSourceFixture(root)
try{for(const agent of [undefined,'echo','forge']){
 const p=structuredClone(f.project)
 if(agent) p.final.review=p.modules[0].review={agent}
 const ss=compileProject(p,P,P,M,E).definition.stages
 console.log(agent,ss.find(s=>s.id==='blueprint-sync').input.sourceBinding.inputDigest,ss.find(s=>s.id==='test-api').dependsOn,ss.find(s=>s.id==='final-test').dependsOn)
 if(agent==='echo'){
 p.modules[0].requirements[0].statement='api needs more'
 try{compileProject(p,P,P,M,E)}catch(e){console.log(e.message)}
 }
}}finally{await f.close();fs.rmSync(root,{recursive:true})}
JS
```

### E · Unveränderte Review-Stufe mit realem Git und lokalem Artefaktspeicher

Der Zusatztest übernimmt nur die Vorbereitung und den Abbau der Bestandsfixture. Der Name des ausgegebenen Testfalls stammt aus dieser Vorlage. Massgeblich ist die protokollierte Entscheidung. Beide Git-Formate liefern mit P1 einen Echo-Aufruf und passed mit zwei Referenzen. Bei P0 antwortet auch der zweite simulierte Aufruf absichtlich mit einem unpassenden Schema. Beide blockieren mit untrusted_state. Ohne stageLifecycle ergab ein Vorversuch governor_invalid_state. Der Test erzeugt das Implementierungsartefakt direkt und prüft keinen Forge-Schreibvorgang.

```bash
cd tests/verification/reliability
f=review-candidate.test.mts
( sed -n '1,57p' $f
cat <<'JS'
const {gateCoverageDigest,coverageReviewRequirements}=await import('@kubeclaw/pipeline-test-gate-contract')
const policy={schemaVersion:'gate-coverage.v1',projectId:'source',kind:'cumulative',baseRevision:moduleA,modules:[{moduleId:'beta',ownedPaths:['beta'],requirements:[{id:'three',statement:'beta must export 3'}]}],integrationRequirements:[],requiredChecks:[{checkId:'declared-tests',requirementRefs:[{moduleId:'beta',requirementId:'three'}],nodeIds:['assertion']}]}
const content={...policy,policyDigest:gateCoverageDigest(policy)}
const request={task:{id:'beta',statement:'Export beta = 3'},revisions:{sourceStageId:'implement-beta'},scope:{allowedPrefixes:['beta'],ownershipPrefixes:['beta']},requirements:coverageReviewRequirements(content),evidence:[{kind:'gate-coverage',digest:sha256Text(canonicalJson(content)),content}],contextCandidates:[]}
const e=[{kind:'reviewed-source',digest:sha256Text('export const beta = 2;\n')}]
const calls=[]
const result=await executeReview(request,{...context,contract:{...context.contract,stageLifecycle:{remediationCyclesUsed:0},config:{agent:'echo',reviewSemanticEncoding:'review-semantics.utf16-v1',reportArtifactEncoding:(await import('@kubeclaw/plugin-sdk')).PORTABLE_JSON_ENCODING}},invoke:async (c,r)=>{
if(c!=='runtime.dispatch')return invoke(c,r)
calls.push(r.resource.canonicalId)
return {result:{schemaVersion:'echo-review-output.v1',summary:'Expected 3',inspectedEvidence:e,requirementAssessments:{'module:beta:three':{assessment:'violated',explanation:'Exports 2.',evidence:e}},proposedFindings:[{category:'correctness',priority:process.env.P,claim:'Exports 2.',impact:'Expected 3.',locations:[{path:'beta/value.ts',lineHint:1}],evidence:e,recommendedFix:'Export 3.',changeRelation:'introduced',scopeRelation:'inside',evidenceStrength:'direct'}]}}
}})
console.log(process.env.P,calls,result.outcome,result.artifacts.map(a=>a.artifactId),result.reason)
JS
sed -n '109,114p' $f ) > q2-probe.mts
for P in P1 P0; do P=$P node q2-probe.mts; done
```

### R · Direkte Reduktion

P1 und P2 bestehen, P0 ohne Verifikation und violated ohne Vorschlag blockieren. Unverified blockiert, ein leeres Assessment scheitert am Parser. Eine falsche satisfied-Aussage besteht bei gültigen Referenzen.

```bash
cd skills/nova/plugins/review/tests
( sed -n '1,12p' review-stage-verification.unit.test.mjs
echo "import {getReviewPolicyProfile} from '../src/review-policy-profiles.ts'; const policy=resolveReviewPolicy({builtIn:getReviewPolicyProfile('gate')});"
sed -n '17,57p' review-stage-verification.unit.test.mjs
cat <<'JS'
for(const variant of ['P0','P1','P2','none','unverified','satisfied','omitted']){
const x=structuredClone(parsed.value)
if(variant[0]=='P') x.proposedFindings[0].priority=variant
else {x.proposedFindings=[]; if(variant=='omitted') x.requirementAssessments={};else if(variant!='none') x.requirementAssessments['REQ-1'].assessment=variant;}
const y=parseEchoReviewOutput(x)
if(!y.ok){console.log(variant,y);continue}
const pf=x.proposedFindings.length?preflightEchoReviewProposals(snapshot.bundle,y.value,policy,new Map([['src/index.ts',[{start:1,end:1}]]])):undefined
const state=verifyEchoReviewForReduction({snapshot,parsed:y,policy,preflight:pf,findings:[]})
const r=reduceReviewDecision(state)
console.log(variant,pf?.eligibleProposalIds.length,state.integrityIssues,r.outcome,r.reason?.code)
}
JS
) |node --input-type=module
```

### Q · Reparaturziel

Erst stop, danach im geänderten Budget schedule_remediation für forge-04-nginx.

```bash
node --input-type=module <<'JS'
import {applyStageResult} from './skills/nova/core/lifecycle/reducer.ts'
for(const [maxAttempts,maxRemediationCycles] of [[1,0],[2,1]])console.log(applyStageResult({id:'final-review',on:{request_fix:'forge-04-nginx'},execution:{maxAttempts,maxRemediationCycles}},{stageId:'final-review',status:'running',attemptNumber:0,attemptsUsed:0,remediationCyclesUsed:0},{schemaVersion:'stage-result.v2',outcome:'request_fix',reason:{code:'review',message:'01-nginx'},artifacts:[]}).action)
JS
```

### C · Checkpoint

Mit demselben Schlüssel zuerst B und beim Treffer A.

```bash
cd skills/nova/plugins/review/tests
( head -n 19 review-content-cache.unit.test.mjs
cat <<'JS'
const store2=new MemoryStore()
for(let i=0;i<2;i++){
const r=await runWithReviewCache([units[0]],identity,store2,async(misses,save)=>{await save('slice-a',{result:'A'});return new Map([['slice-a',{result:'B'}]])})
console.log(r)
}
JS
)| node --input-type=module
```

### Zusatzvergleich F12 und F09

Der lokale Parser behält high und das Array. Alle drei Varianten des Repository-Preflights liefern leere Mengen für Vorschläge, Integritätsprobleme und unvollständige Jobs.

```bash
node --input-type=module <<'JS'
import {parseReport} from './skills/nova/plugins/pipeline-review/src/protocol.ts'
for(const priority of ['high',['high']]){
const observations=['architecture','agents','prompts','tests','configuration'].map(dimension=>({dimension,finding:'check',priority,evidenceIds:['e']}))
console.log(parseReport({status:'reviewed',summary:'x',observations},{},{runId:'probe',attemptNumber:1},{evidence:[{evidenceId:'e'}],target:{}}).observations[0])
}
JS
cd skills/nova/plugins/review/tests
(head -n 26 scalable-review-verification.unit.test.mjs
cat <<'JS'
import {parseEchoReviewOutput} from '../src/echo-review-parser.ts'
for(const assessment of ['satisfied','unverified','violated']){
let x=structuredClone(parsed.value);x.proposedFindings=[];x.requirementAssessments['component.correctness']={assessment,explanation:'test',evidence:assessment==='unverified'?[]:[evidence]}
console.log(assessment,preflightScalableReviewResults([job],[{jobId:job.id,jobDigest:job.digest,parsed:parseEchoReviewOutput(x)}]))}
JS
)|node --input-type=module
```
