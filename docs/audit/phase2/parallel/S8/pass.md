# S8 · Technische Gegenproben und Reichweite K06–K11

Grundlage D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`, CHECKLIST.md und DT Labs. Neue unabhängige Versuche in isolierter Kopie unter Windows mit Node 24.24.0. Getestet wurden unveränderte Einzelmodule, ihre Blob-IDs vor Ausführung mit inventory.csv verglichen. Keine installierten Workspace-Pakete nötig. Bei den acht Modulen aus check.mjs sind alle verwendeten Importabhängigkeiten ausser Node-Bordmitteln reine Typen. Die gesonderte Corpus-Probe ersetzt einen unbenutzten Speicherimport. Typen und Vollständigkeit der künstlichen Aufruferobjekte sind damit nicht geprüft. Alle Assertions des untenstehenden Laufs erfüllt. Die Corpus-Probe weist eine zusätzliche Abweichung vom fachlichen Soll aus.

## Soll, Beobachtung und Grenze

- **S8-WAIT · S4 A07-P004 K09/K02, AC74-W.** Gemäss AC74-W und dem Wartevertrag in resource-acquisition.ts endet die Reservierungswartezeit bei Konflikt gemäss TTL bzw. 30 s. Diesmal Originalfunktion samt Timer, echte Uhr, nur Sperranbieter als Testdouble. Mit TTL 5 ms ein Aufruf in 15,86 ms, bei 90000 ms 1901 Aufrufe in 30007,50 ms, jeweils EFFECT_RESOURCE_WAIT_TIMEOUT mit Konfliktursache. Timer wecken erst nach dem Sollzeitpunkt. Abbruch vor Start null, während des Wartens genau ein Aufruf. Fremder Fehler durchgereicht, einmalige Belegung gefolgt von Freigabe liefert dieselbe Sperre. Die virtuellen 3000 Versuche aus AC74-W sind keine Laufzeitgarantie. Bestätigt die Fristentscheidung bei antwortendem Anbieter, keine harte Obergrenze für blockierende acquire-Aufrufe.
- **S8-SNAPSHOT · S2 A07-P006 K08, AC6-A.** state/README.md fordert nicht veränderliche Kopien. Original nach Kopie auf 2 geändert, Kopie bleibt 1 und bis zum Blatt eingefroren. Optionales Feld entfällt. Leeres Array bleibt leer. Zyklus, Arraylücke, Infinity und Getter abgewiesen, Getter nie ausgeführt. Bestätigt den Dateneigentumsanteil. Kein Prozesslock- oder Neustarttest. FileMutex verlangt /usr/bin/flock, die Probe vermeidet einen simulierten Linux-Erfolg.
- **S8-LEASE · S5 A08-P002 K08, AC3.** Lease-Grenze bei 5000 ms, eine Millisekunde vorher nutzbar, bei Gleichheit EXPIRED. Widerruf sperrt den Zugriff auch bei zurückgesetzter Uhr, zweiter Widerruf behält erstes Objekt. Bestätigt lokale Sperrentscheidung, kein Operator- oder Empfängerbeleg.
- **S8-BUDGET · S5 A08-P002.** execution/README.md verlangt Budgetprüfung beim Erstellen des Graphen. S8-Prüffall mit Erstversuch, zwei Reparaturen, einer Orchestratororder und einer technischen Wiederholung benötigt fünf Versuche. Fünf akzeptiert, vier verweigert, leere Kategorien und 101 technische Wiederholungen separat diagnostiziert. Gültige Wiederholung nach den drei Fehlern erfolgreich. Nur Validator, keine Ausführung oder Budgetabbuchung.
- **S8-QUEUE · S2 A17-P007 K09, AC3.** openclaw-agent-events/README.md schliesst das aktive Emit in beide Grenzen ein. Leere Queue sofort drainbar. Ein belegter Platz mit vier Bytes, weiterer Eintrag abgelehnt. Abbruch und 40-ms-Frist beenden das Warten mit getrenntem Code, vier Bytes bleiben belegt. Nach Freigabe genau eine Emission, null Bytes, fünf Bytes auch bei leerer Queue verweigert. Zwei Ablehnungen gezählt. Kein persistenter Journalbeleg.
- **S8-LOG und S8-PHASE · S4 A05-P004 und S3 A05-P006.** worker-deadline.test.mts verlangt UTF-8-Kontinuität und explizite Quarantäne. Geteiltes Eurozeichen bleibt trotz anderem Kanal intakt, vier Bytes insgesamt angenommen, fünftes verweigert, unvollständiges Zeichen bei finish verworfen. Erfolgreicher Hook liefert 1. Nicht kooperierender Hook bleibt nach Timeout und Drain ungeklärt. Auch nach seiner Freigabe startet kein weiterer Hook. Keine Linux-Prozessbereinigung oder Abrechnung getestet.
- **S8-RESPONSE · S5 A16-P004.** runtime-dispatch/tests/live-function.test.ts verlangt Erkennung einer inneren Ablehnung. Kindschlüssel x aus positiver Antwort gelesen, äusseres ok mit innerem forbidden löst den passenden Fehler aus. Keine Bestätigung der Tokenbudgets.

Die drei Zusatzpfade BUDGET, LOG/PHASE und RESPONSE sind eigenständige Proben kritischer Entscheidungen. Sie verändern keine anders zugeschnittene PASS-Wertung.

## Wiederholung

Die folgenden Dateien aus D in ein neues leeres Verzeichnis mit jeweils ihrem Dateinamen kopieren und mit `git hash-object --no-filters` gegen das Inventar prüfen.

- `skills/nova/core/state/json-value.ts`
- `skills/nova/core/execution/graph-repair-budget.ts`
- `skills/worker/core/worker/log-decoder.ts`
- `skills/worker/core/worker/phase-deadline.ts`
- `skills/common/plugins/openclaw-agent-events/src/ingress-queue.ts`
- `skills/common/plugins/runtime-dispatch/src/openclaw-response.ts`
- `skills/nova/core/execution/lease.ts`
- `skills/nova/core/effects/resource-acquisition.ts`

Als `check.mjs` im selben Ordner mit `node check.mjs` starten. Anzahl der Konflikte und Zeitmesswerte sind plattformabhängig.

```js
import assert from "node:assert/strict"
import {snapshotJson} from "./json-value.ts"
import {validateRepairBudgets} from "./graph-repair-budget.ts"
let src={nested:[{n:1}],missing:undefined},b=snapshotJson(src)
src.nested[0].n=2
assert.deepEqual(b,{nested:[{n:1}]})
assert.ok(Object.isFrozen(b)&&Object.isFrozen(b.nested)&&Object.isFrozen(b.nested[0]))
let loop={}; loop.self=loop
assert.throws(()=>snapshotJson(loop),/JOURNAL_VALUE_CIRCULAR/)
let accesses=0
for(const bad of [[,1],Infinity,{get value(){accesses++;return 1}}])assert.throws(()=>snapshotJson(bad),/JOURNAL_VALUE_NOT_JSON/)
assert.equal(accesses,0)
assert.deepEqual(snapshotJson([]),[])
console.log("S8-SNAPSHOT",b,accesses)
function run(maxAttempts=5,categories={work:2},maxTechnicalRetries=1){
 validateRepairBudgets(new Map([["a",{id:"a",execution:{maxAttempts,maxTechnicalRetries,repairBudget:{categories,maximumOrchestratorOrders:1}}}]]))
}
run()
assert.throws(()=>run(4),/GRAPH_REPAIR_ATTEMPT_CEILING_INVALID:a/)
assert.throws(()=>run(5,{}),/GRAPH_REPAIR_BUDGET_INVALID:a/)
assert.throws(()=>run(500,undefined,101),/GRAPH_TECHNICAL_RETRY_BUDGET_INVALID:a/)
run()
console.log("S8-BUDGET valid after 3 rejections")
import {WorkerLogDecoder} from './log-decoder.ts'
import {WorkerPhaseDeadline} from './phase-deadline.ts'
import {IngressQueue,ingressLimits} from './ingress-queue.ts'
import {assertOpenClawToolAccepted,openClawToolDetails} from './openclaw-response.ts'
let d=new WorkerLogDecoder(4),e=Buffer.from("€")
assert.equal(d.decode('std',e.subarray(0,1)),'')
assert.equal(d.decode('err','X'),'X')
assert.equal(d.decode('std',e.subarray(1)),'€')
d.finish()
assert.throws(()=>d.decode('std','X'),/WORKER_LOG_LIMIT/)
d=new WorkerLogDecoder(100)
d.decode('std',e.subarray(0,1))
assert.throws(()=>d.finish(),/WORKER_LOG_UTF8_INVALID/)
let phase=new WorkerPhaseDeadline(Date.now()+10000,40,Date.now),started=0
assert.equal(await phase.run('ok',async()=>1),1)
let hook=Promise.withResolvers()
await assert.rejects(phase.run('hang',async()=>hook.promise),/WORKER_PHASE_UNRESOLVED:hang/)
hook.resolve()
assert.equal(phase.unresolved,true)
await assert.rejects(phase.run('retry',async()=>started++),/WORKER_PHASE_UNRESOLVED:retry/)
assert.equal(started,0)
console.log("S8-LOG, S8-PHASE")
let hold=Promise.withResolvers(),seen=[]
let q=new IngressQueue(ingressLimits({maxQueueEvents:1,maxQueueBytes:4,drainTimeoutMs:40}),async value=>{seen.push(value);await hold.promise})
let c=new AbortController(),a=new AbortController()
await q.drain(c.signal)
q.enqueue('ab')
await Promise.resolve()
assert.throws(()=>q.enqueue('x'),/AGENT_EVENT_INGRESS_CAPACITY/)
let waiting=q.drain(a.signal)
a.abort()
await assert.rejects(waiting,/ADAPTER_CANCELLED/)
await assert.rejects(q.drain(c.signal),/AGENT_EVENT_DRAIN_TIMEOUT:pending=1/)
assert.equal(q.status().queuedBytes,4)
hold.resolve()
await q.drain(c.signal)
assert.throws(()=>q.enqueue('abc'),/AGENT_EVENT_INGRESS_CAPACITY/)
assert.deepEqual(seen,['ab'])
assert.equal(q.status().queuedBytes,0)
assert.equal(q.status().emitted,1)
assert.equal(q.status().rejected,2)
console.log("S8-QUEUE",q.status())
let accepted={output:{details:{status:'accepted',childSessionKey:'x'}}}
assertOpenClawToolAccepted(accepted,'sessions_spawn')
assert.equal(openClawToolDetails(accepted).childSessionKey,'x')
assert.throws(()=>assertOpenClawToolAccepted({ok:true,output:{isError:true,details:{status:'forbidden'}}},'sessions_spawn'),/OPENCLAW_SESSIONS_SPAWN_REJECTED:forbidden/)
console.log('S8-RESPONSE')
import {RevocableLease} from './lease.ts'
import {acquireResource} from './resource-acquisition.ts'
let lease=new RevocableLease({status:'active',expiresAt:new Date(5000).toISOString()})
lease.assertActive(new Date(4999))
assert.throws(()=>lease.assertActive(new Date(5000)),/PLUGIN_CONTEXT_EXPIRED/)
let revoked=lease.revoke('stop',new Date(4999))
assert.equal(revoked,lease.revoke('again',new Date(5001)))
assert.throws(()=>lease.assertActive(new Date(4999)),/PLUGIN_CONTEXT_REVOKED/)
console.log('S8-LEASE',revoked)
let calls=0,res={canonicalId:'x'},lock={status:'active'}
const busy={acquire(){calls++;throw new Error('RESOURCE_LOCKED:x')}}
const request=(locks,ttl,signal=c.signal)=>acquireResource(locks,res,'owner',ttl,signal)
let ac=new AbortController()
await assert.rejects(request(busy,500,a.signal),/EFFECT_RESOURCE_WAIT_CANCELLED/)
assert.equal(calls,0)
let p=request(busy,500,ac.signal)
ac.abort()
await assert.rejects(p,/EFFECT_RESOURCE_WAIT_CANCELLED/)
assert.equal(calls,1)
await assert.rejects(request({acquire(){throw new Error('RESOURCE_LOCK_OWNER_DENIED:x')}},200),/RESOURCE_LOCK_OWNER_DENIED/)
calls=0
assert.equal(await request({acquire(){if(calls===0)busy.acquire();return lock}},1000),lock)
for(let ttl of [5,90000]){
 calls=0
 let start=performance.now()
 await assert.rejects(request(busy,ttl),e=>e.message==='EFFECT_RESOURCE_WAIT_TIMEOUT'&&e.cause.message==='RESOURCE_LOCKED:x')
 let ms=performance.now()-start
 assert.ok(ms>=Math.min(ttl,30000))
 console.log('S8-WAIT',{ttl,calls,ms})
}
```

## S8-CORPUS · S4 A15-P006 K07

Nach AC15-6-DB und CHECKLIST K07 ist eine gebrochene Seitengrösse abzulehnen oder nachvollziehbar ganzzahlig zu begrenzen. Eine Erfolgserklärung bei Überschreitung ersetzt die Diagnose nicht. D `skills/prism/corpus/index.ts`, Blob `96340effa7a583d270237bc3a424af8ed9dd76bc`, als `index.ts` neben `corpus.mjs`. Der Import der für search ungenutzten Transaktion wird durch eine bei Aufruf abbrechende Funktion ersetzt. Die Datenbank liefert vier feste Zeilen. Unveränderte search-Funktion, kein SQL-, HTTP- oder Integrationstest.

`node corpus.mjs` ergab für 1, 1.5, 2 genau 1, 4, 2 Treffer, alle mit requiredMatched. 1.5 löst weder Abweisung noch wirksame Begrenzung aus. Ein leerer Vektor wird dagegen mit der erwarteten Diagnose abgewiesen. Der Lauf protokolliert die Abweichung trotz Exit 0. Die Bestandsprobe AC15-6-DB deckt zusätzlich den Datenbankpfad ab. Vorhandenes F01 erweitern, keinen neuen Produktfehler zählen.

```js
import assert from "node:assert/strict"
import {registerHooks} from 'node:module'
let hooks=registerHooks({resolve(name,ctx,next){
 if(name==='../storage/index.ts')return {url:'data:text/javascript,export function inTransaction(){throw Error("unused")}',shortCircuit:true}
 return next(name,ctx)
}})
let {search}=await import('./index.ts')
hooks.deregister()
let db={query:async()=>({rows:[1,2,3,4].map(id=>({id,normalized:{sourceFamily:'f'+id}}))})}
for(let limit of [1,1.5,2]){
 let rows=await search(db,'dashboard',limit,{embedding:[1,0],model:'test'})
 console.log("S8-CORPUS",limit,rows.length,rows.every(r=>r.explanation.requiredMatched))
 if(Number.isInteger(limit))assert.equal(rows.length,limit)
 else if(rows.length>Math.ceil(limit))console.log("S8-CORPUS: unbounded page, no error")
}
await assert.rejects(search(db,'dashboard',1,{embedding:[],model:'test'}),/query embedding is invalid/)
```

## PASS-Sichtung

Alle 215 Berichte nach expliziten K06–K11-Entscheidungen ausgewertet. Für jedes Paket dieselben PASS-Positionen wie in integrity.csv. Fachliche Sichtung der Begründungen, bei zusammengefassten S4-Urteilen zusätzlich der jeweiligen AC-Abschnitte. Vertiefungen an den unten genannten Fällen. Keine Behauptung, 480 Einzelversuche wiederholt oder alle externen Belegdateien unabhängig reproduziert zu haben.

| Strang | K06 | K07 | K08 | K09 | K10 | K11 | Summe |
|---|---:|---:|---:|---:|---:|---:|---:|
| S1 |11|10|18|6|16|15|76|
| S2 |33|16|36|8|22|24|139|
| S3 |20|12|28|3|14|12|89|
| S4 |21|16|31|15|23|17|123|
| S5 |5|8|11|4|20|5|53|
| Gesamt |90|62|124|36|95|73|480|

pass.csv enthält fünf vorrangige Änderungsvorschläge aus dieser Sichtung. Die übrigen 475 bleiben im jeweiligen engen Berichtsumfang ohne eigenen Änderungsantrag dieses Teilreviews. Zusätzliche Beanstandungen der Gesamtprüfung separat berücksichtigen.

- **K08** verlangt laut CHECKLIST eine nachgewiesene Ablehnung an der bewerteten Grenze. Die vier BLOCKED-Vorschläge betreffen ausschliesslich diese zusätzliche Aussage. Unveränderte Archivbytes und korrekte Zuordnung sind als statische Teilbelege gültig. Für die aktiven Installer fehlt die Gegenprobe. npm und Go nicht im lokalen PATH, kein lokaler Standard-npm-Cache. Direkter Abruf von npm 11.21.3 und Go 1.27.5 scheiterte an DNS für registry.npmjs.org und go.dev. Das GitHub-Lesen von D liefert keine verifizierten Paketarchive. Zur Wiederaufnahme die in pass.csv angegebenen Gegenproben mit vollständigen isolierten Caches ausführen. Ein fehlender Download allein wäre keine Ablehnung wegen Integrität.
- **Querverweise** verbessern die Beleglage. S1 A19-P008/P028/P030 K08 zeigen lokale Mengen- oder Originalprüfungen, die allein keinen Installerfehler nachweisen. S2 A19-P027 R27-A und A19-P009/P011 R-Lock-A zeigen für dieselben Modulpaare kubectl, rootlesskit und shfmt die native Verweigerung. Als verknüpfte Teilnachweise auf D bewahren.
- **Fachliche Wirkung** bei S1 A03-P001 K11 ist trotz knapper Erfolgsmeldung plausibel. D `contracts/pipeline-observability/v1/go/fixturecheck/main.go` prüft unter anderem Schema, Sequenz, ID und negative Decodierfälle vor dem Erfolg. S2 A04-P021 K11 hat eine gezielte Sollwertabweichung mit abweichender Assertion plus Positivlauf. Kein CI-Gesamtnachweis.
- **Begrenzte Reichweite** bei S1 A17-P014 K09. Nach Rekonstruktion aus dem Array bleibt das Budget erschöpft. Nur In-Memory-Entscheidung, keine Prozesspersistenz. S2 A20-P011 K06 belegt die Staffelung von Close, Shutdown und Pod-Frist und die Ablehnung eines Grenzwerts. Kein Nachweis abgeschlossener Arbeit bei Pod-Ende. S3 A15-P025 K09 misst Nichtstart und Ausgabelimit, der Timeout belegt kein vollständiges Prozessende. S5 A04-P025 K06 gilt laut AC-R3 nur für lokalen Einzelaufruf und Abbruch, keine Remote-Wiederholung. Solche Teilverträge sollten in der nächsten Runde auch in den maschinenlesbaren Registern einen eigenen Geltungsbereich erhalten.
