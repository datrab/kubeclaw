# S6 · Runde 5 · Technische Nachweise A22

Stand D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`. Quellen und jeweiliger Berichtscommit in pins.json und results.csv. Alle Befehle in isolierten Teilkopien mit unveränderten D-Dateien. Keine Live-Ausführung. Bei den Versuchen C auf Linux 6.18.64, Node 24.24.0, npm 11.21.3 und Git 2.56.1 nur synthetische Eingaben, eigene Prozesse, eigenes HOME und TMPDIR. Namen, Zeiten und PID sind laufabhängig.

## R5-C1 · A22-P051 K06/K07/K08/K11 · AC-051-2

Ziel ist die Unterscheidung zwischen gescheitertem Statuslesen, kontrolliertem Abbruch und tatsächlich bestätigtem Abschluss. Eigentümer des Versuchs ist scripts/supervise-repository-review.mjs, Leser scripts/repository-review-status.mjs. State und Heartbeat liegen in scripts/lib. Der npm-Aufruf test:review-operations und die separate Adoption-Auswahl in remediation-native sind die Verbraucher. Nur die ausgewählten lokalen Fixtures liefen.

**Reproduktion.** Aus D die angegebenen Tests, scripts/tests/fixtures/review-supervisor.mjs, Supervisor, Status, scripts/lib/repository-review-*, FileMutex und transitive Importe verwenden. Für den endlichen Preflight zusätzlich skills/nova/pipeline.ts, project, core, die Vertrags-Workspaces, plugin-runtime samt Schema, die Plugin-Verzeichnisse artifact-store, repository-adapter und preflight-contract. Übrige nicht benötigte Plugins aus der Testauswahl lassen, leeres skills/buster/plugins anlegen. Unter node_modules/@kubeclaw die lokalen Workspaces gemäss package.json verlinken. Kein vollständiges npm ci. Fehlender Link für delivery-manifest-contract verursachte zuerst ERR_MODULE_NOT_FOUND vor der Sollprüfung. Dann D-Vertrag contracts/delivery-manifest/v3 verlinkt. Aus dem Offlinebestand in separatem Präfix TypeScript 6.0.3, Ajv 8.20.0, ajv-formats 3.0.1, yaml 2.9.1, js-yaml 4.3.3, js-tiktoken 1.0.21 und base64-js 1.5.1. Kein externes Gateway, kein CI- oder Produktauftrag.

```bash
node --test --test-concurrency=1 scripts/tests/repository-review-supervisor-{state,status}.test.mjs scripts/tests/integration/repository-review-supervisor-adoption.mjs scripts/tests/repository-review-supervisor-io.test.mjs tests/verification/reliability/worker-control-channel.test.mts
cat >observe.mjs <<'EOF'
import fs from 'node:fs'
const timer=globalThis.setTimeout
globalThis.setTimeout=function(fn,ms,...a){
 if(ms===5000 && new Error().stack.includes('at waitForRecovery'))fs.appendFileSync(process.env.MARK,'wait '+process.pid+' '+Date.now()+'\n')
 return timer(fn,ms,...a)
}
if(process.argv[1]?.endsWith('/supervise-repository-review.mjs')) process.on('exit',code=>fs.appendFileSync(process.env.MARK,'exit '+process.pid+' '+Date.now()+' '+code+'\n'))
import path from 'node:path'
import {createHash} from 'node:crypto'
const read=fs.readFileSync
fs.readFileSync=function(file,...args){
 const data=read.call(this,file,...args)
 if(String(file).endsWith('/records/store.json')&&String(file).includes('supervisor-native-')&&process.argv[1]?.endsWith('supervisor-start.mjs')){
 const r=JSON.parse(data).records[0].payload,root=path.dirname(path.dirname(file))
 for(const f of fs.readdirSync(root,{recursive:true})){
 const p=path.join(root,f);if(!fs.statSync(p).isFile())continue
 const b=read(p)
 if('sha256:'+createHash('sha256').update(b).digest('hex')===r.digest)fs.appendFileSync(process.env.MARK,JSON.stringify([r.producer.runId,r.producer.stageId,r.producer.attemptNumber,b.length===r.sizeBytes,JSON.parse(b)])+'\n')
 }}
 return data
}
EOF
# Stop-Beobachter nur bis vor import path, zweiter Lauf mit vollständigem Beobachter
sed '/^import path/,$d' observe.mjs >timer.mjs
MARK="$PWD/mark" NODE_OPTIONS="--import=$PWD/timer.mjs" node --test --test-concurrency=1 scripts/tests/integration/repository-review-supervisor-start.mjs scripts/tests/integration/repository-review-supervisor-stop.test.mjs
MARK="$PWD/record" NODE_OPTIONS="--import=$PWD/observe.mjs" node --test scripts/tests/integration/repository-review-supervisor-start.mjs
```

- **K07 PASS.** 19 Supervisor- und sechs Kanaltests bestanden in 5774 ms. Erster Lauf ohne vollständigen Core im Kind, danach getrennte Startprüfung. Zwei erzwungene Pfadkonflikte im lokalen HTTP-Handler führen zu EISDIR, beobachtetem Kindende und attempt-1-exit.json. Mit zusätzlichem Diagnosekonflikt bleiben EEXIST, REVIEW_SUPERVISOR_DIAGNOSTIC_FAILED und der ursprüngliche Dateiinhalt erhalten. Fehlender Status, später lesbarer Erfolg, Artefaktfehler trotz terminalem Journal sowie failed, blocked und cancelled werden separat geprüft.
- **K08 PASS.** Eigene Testprozesse stellen zwei Besitzer dar. Lebender Besitzer verhindert die Übernahme, Lease bleibt erhalten und kein neuer Log entsteht. Bei unlesbarem Status nach Adoption lebt das Testkind bis zum eigenen Testabbau weiter, Supervisor-Lease entfernt. Kein fremder Betriebsprozess beteiligt.
- **K06 PASS.** Konkurrenz um realen Lock, Freigabe des alten Besitzers nach Nachfolger, kaputte Lease, widersprüchlicher Heartbeat und fehlendes npm geprüft. Im folgenden Dreierlauf 3/3 bestanden. Die Aufzeichnung zeigt den tatsächlichen Eintritt in waitForRecovery vor dem Ende. SIGTERM nach 1070 ms und SIGINT nach 1106 ms jeweils als Abstand vom Setzen des 5000-ms-Timers bis Exit 130 gemessen. Jeweils nur attempt-1-exit.json, keine Recovery, kein Erfolgstext und keine Lease. Die Originalpause allein beweist den Wartezustand nicht.
- **K11 PASS für die konkrete Übergabe.** Ohne Plattform Exit 1 und REVIEW_SUPERVISOR_STATUS_FAILED. Mit lokaler FORGE.md für supervisor und einer einzigen endlichen Stufe sehen wir run.created, run.started, stage.started, attempt.created, attempt.dispatched, zweimal requested/accepted/completed für git.repository.read und artifacts.write, attempt.completed, artifact.created, stage.succeeded, run.succeeded. Ein Artefakt, Diagnose start mit Exit 0 und ohne Signal. Metadaten allein enthielten keinen Berichtstext. Der zusätzliche Lesevergleich in einem frischen Test bestätigt genau den erwarteten Inhalt über Digest und Länge.

```json
["supervisor-native-start","original-preflight",1,true,{"failures":[],"moduleId":"supervisor","passed":true}]
```

Den Inhaltsvergleich und den Wartepunkt in den Testvertrag übernehmen. Der Preflight prüft Deklarationen, keine Implementierung der genannten Datei. Keine allgemeine Aussage über die vollständige Pluginlandschaft.

## R5-C2 · A22-P009 K08 · AC009-A

D scripts/tests/api-output-custody.test.mjs L758–779 über scripts/docs-memory-inputs.mjs. Testdatei, statische Importkette, scripts/docs-api-authority-lock.json samt sha256 und dort benanntes komprimiertes D-Schema. Zuerst fehlte markdown-it, dann der Lock. markdown-it 15.0.3 aus dem Offlinebestand am Reader verlinkt, unveränderte Lockdateien und komprimierte Quelle nachgeladen. Kein Refresh.

```sh
node --test --test-name-pattern='controlled Secret file input' scripts/tests/api-output-custody.test.mjs
PATH=/usr/bin:$PATH node --test --test-name-pattern='controlled Secret file input' scripts/tests/api-output-custody.test.mjs
```

Erster Lauf mit Python 3.12.16 scheitert vor der Assertion an fehlendem fcntl.F_ADD_SEALS. Debian Python 3.13.5 besitzt die Konstante. **PASS K08** mit 1/1 Originalfall. Die öffentlichen Testbytes bleiben unverändert, vollständige Versiegelung und anonymer Deskriptor bestätigt, Schreibversuch liefert EPERM, falsches Präfix ARGUMENT_INVALID, Verzeichnis vorher/nachher gleich. Kein Nachweis einer aktiven produktiven Verwendung. Vor Übernahme die benötigten Fähigkeiten des Interpreters ausdrücklich abfragen.

## R5-C3 · A22-P150 K06, P142 K06 · AC-Prefix, AC-Archiv und AC142-A/C

Wie C1, Workspace-Links, ts-Quellen der Review-Caches und Original-Fixtures aus tests/fixtures/{review-cache-stage,repair-budget}, tests/verification/reliability/fixtures/{legacy-review-cache,legacy-source-producer,legacy-transport-profile}. Aus common/plugins nur artifact-store ausgewählt. Die erforderliche unveränderte Importkette scheiterte zunächst an js-tiktoken und dem fehlenden Vertrag unter skills/common/plugin-runtime/contracts/plugin-system/v2. D-Schema und Offline-Tarballs js-tiktoken 1.0.21 mit base64-js 1.5.1 ergänzt. Die Erstprobe mit je einem Fall ist nicht mitgezählt.

```sh
node --test --test-concurrency=1 tests/verification/reliability/repair-budget-recovery.test.mjs tests/verification/reliability/repair-budget.test.mjs tests/verification/reliability/review-cache-legacy-prefix.test.mjs
```

36/36 in 180590 ms, keine Auslassung. Davon **24/24 PASS für P150 K06**. Die Matrix aus vier Versionen, read und write sowie requested, accepted und completed verlangt im ersten Kind exakt SIGKILL mit dem jeweiligen Marker. Ein Watchdog-Abschuss würde den Test scheitern lassen. Nach neuer Instanz identische Anfrage und erhaltener Journalpräfix. Accepted ohne Quittung ergibt EFFECT_RECOVERY_RECEIPT_UNAVAILABLE ohne Änderung, completed behält die Bytes. Abweichende Locale bei den alten abgeschlossenen Lesevorgängen wird abgelehnt. So lassen sich Zugehörigkeit und ungewisser Ausgang ohne erneute Generierung prüfen. Das ist ein Test der Cache- und Journalgrenze, keine komplette Stage-Wiederholung.

P142 liefert drei Recovery- und neun Budgetfälle mit echter temporärer Git-Fixture. Die administrativen Präfixe, die doppelte Faltung der zwölf Zwischenstände und der Neustart vor und nach Signalprojektion belegen einmalige Belastung in diesen Fällen. Kategoriegrenzen und zusätzliche Orchestrator-Order separat testen. Die historischen Produzenten und unabhängigen Leser sowie der komplette Reportpfad gehören nicht zur 36er-Summe. Ergänzung siehe C8.

## R5-C4 · A22-P009 K06 · AC009-A/B

```sh
node --test --test-concurrency=1 --test-name-pattern='the exact 27|actual sealed mode|all selected Service' scripts/tests/api-output-module-input-successor.test.mjs scripts/tests/api-output-event-contract-documentation-custody.test.mjs
git hash-object scripts/check-platform-specialist-guides.mjs skills/common/plugins/openclaw-agent-observer/src/observer-support.ts
sha256sum scripts/check-platform-specialist-guides.mjs skills/common/plugins/openclaw-agent-observer/src/observer-support.ts
```

Der Modulnachweis lädt aus dem vorhandenen D-Eingaberegister die 27 im Test genannten Rezepte und kopiert die 97 durch source, authorityInputs und modulePaths benannten Pfade. Er scheitert beim unveränderten Baseline-Check vor dem Löschtest. Für den ersten Aufrufer Git ed6eefad0e312a8b76076a04612fc9f88966b035, SHA-256 beginnt mit 13399c19e9c3 statt 553f538c62bc. Beim Eventtest scheitert der Import am Observer, Git dc1f9aef299b4176247a83d30557b1b5e2c2234a, SHA-256 beginnt mit 90b398cac63b statt 67444a5a791b. Keine Anpassung der Erwartungen. Beides sind konkrete Hürden des bestehenden Nachweiswegs zu Q021.

Zusatzprobe mit dem unveränderten Programmkörper von scripts/docs-event-contracts.mjs ab L10. Nur Discovery, Bindung und Renderer durch synthetische Daten ersetzt, echter Dateibaum je Versuchskette. Der zweite Schreibversuch scheitert kontrolliert vor der Seitenänderung.

```sh
node --input-type=module <<'JS'
import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import {replaceEventReference} from './scripts/lib/docs-event-reference.mjs'
const program=fs.readFileSync('scripts/docs-event-contracts.mjs','utf8').split('\n').slice(9).join('\n')
const root=fs.mkdtempSync(process.env.TMPDIR+'/evt-'), inventory='docs/generated/inventory/event-contracts.json',page='docs/reference/events.md'
const read=f=>fs.readFileSync(path.join(root,f),'utf8'), put=(f,b)=>{fs.mkdirSync(path.dirname(path.join(root,f)),{recursive:true});fs.writeFileSync(path.join(root,f),b)}
try{
 put('docs/config/event-reference-bindings.json',JSON.stringify({qualifiedSourceVectorSha256:'a'}))
 put(page,'First\n\nBody\n');put(inventory,'old')
 const before=read(page)
 for(const [args,fail] of [[[],true],[['--check'],false],[[],false],[['--check'],false],[[],false]]){
 let writes=0,stdout='',stderr=''
 const state={exitCode:0,stdout:{write:x=>stdout+=x},stderr:{write:x=>stderr+=x}}
 vm.runInNewContext(program,{args,root,path,process:state,fs:{...fs,writeFileSync(f,b){if(++writes===2&&fail)throw Error('SECOND');fs.writeFileSync(f,b)}},collectEventSourceVector:()=>({sourceSetSha256:'a',sources:[]}),collectBoundEventReference:()=>({families:[]}),renderEventReference:()=>'<!-- BEGIN GENERATED EVENT CONTRACT REFERENCE -->\nNew\n<!-- END GENERATED EVENT CONTRACT REFERENCE -->\n',replaceEventReference})
 console.log(state.exitCode,writes,!!stdout,read(page)===before,read(inventory)==='old',stderr.trim())
 }
}finally{fs.rmSync(root,{recursive:true})}
JS
```

Ist als Exit, Schreibversuche, Erfolgstext vorhanden, Seite alt, Inventar alt und Fehler

```text
1 2 false true false SECOND
1 0 false true false DOC_DRIFT_EVENT_CONTRACT:docs/reference/events.md
0 2 true false false
0 0 true false false
0 2 true false false
```

Ein halber Stand bleibt sichtbar, der Check lehnt ihn ab und meldet das richtige Ziel. Neuer Lauf repariert die Seite, der folgende Check schreibt nichts. Der Generator schreibt auch bei wiederholtem Aufruf zweimal. Die Testidee erhalten, die Freigabe an den Vergleich aller Ausgaben binden. K06 bleibt für den vollständigen Eingang und den Wiederzugriff im Modulverfahren offen.

## R5-C5 · A22-P055 K11 · AC-Text und AC-Render

```sh
node --test --test-name-pattern='all selected Service' scripts/tests/service-product-receiver.test.mjs
node --input-type=module <<'JS'
import {receiverContracts as r} from './scripts/docs-kubernetes-core-receiver-contracts.mjs'
import fs from 'node:fs'
const services=r.filter(x=>x.kind==='Service'),check=xs=>xs.filter(x=>!x.readerReferences.some(y=>y.target==='service-routing.md'&&fs.statSync('docs/reference/'+y.target).size>0)).length
console.log(services.length,check(services),check([{...services[0],readerReferences:[]},...services.slice(1)]))
JS
```

Setup wie C2 inklusive komprimiertem D-Schema und docs/reference/service-routing.md. Der zweite Originalfall lief in der gemeinsamen Namensauswahl von C4 mit zusätzlichem Pfad scripts/tests/service-product-receiver.test.mjs. Einzelergebnis grün trotz der zwei anderen roten Tests. Die Zusatzprobe lieferte 92, 0, 1. Alle 92 dynamisch geladenen Service-Einträge führen zum nicht leeren D-Ziel. Das Entfernen der Referenzen in einer einzelnen In-Memory-Kopie hinterlässt genau eine Lücke. **PASS für die Registerübergabe K11** zusammen mit den drei dokumentierten Originalrenderings K02. Kein erneuter Lauf des ersten Helm-Falls und keine Aussage zu publiziertem HTTP-Inhalt, einem Controller oder Vernetzung. Den Vergleich pro Record beibehalten, pauschale Textsuche im gesamten Modul durch konkrete Feldprüfungen ergänzen.

## R5-C6 · A22-P145 K09 · AC-145-3 · S6-R5-C01

Ressourcenfreigabe des Testverfahrens selbst. Linux und Versionen wie C1, zusätzlich tiktoken 1.0.22, D-Snapshots und Plugins runtime-dispatch, network-http, secret-resolver, architecture-validator mit ihren Abhängigkeiten. Alle Endpunkte der Profile lokal simuliert.

```sh
node --test --test-concurrency=1 tests/verification/reliability/runtime-dispatch-profile.test.mjs tests/verification/reliability/runtime-dispatch-profile-independent.test.mjs tests/verification/reliability/runtime-dispatch-native-profile.test.mjs
```

Erstlauf 23/25 in 146932 ms. Die 21 Fälle des nativen Profils mit Loopback, 4 Versionen und 12 tatsächlichen SIGKILL-Grenzen bestanden. V2 lieferte unterschiedliche Locale-Schlüssel, V3 und V4 stabile. Zwei andere Fälle scheiterten wegen fehlender Dateien in der Teilkopie. Nach Ergänzung von fixtures/legacy-source-snapshots/ascii/definition.json und fixtures/legacy-effects/dispatch.jsonl bestanden die beiden kürzeren Dateien zusammen mit 4/4 in 2589 ms. Keine Summierung der Doppelversuche. Die native Prüfung hält Modell und Gateway durch lokale Antworten aus der Wiederholung heraus. Das misst keine Produktionskapazität.

**FINDING für die Bereinigung.** runtime-dispatch-profile-independent.test.mjs L21–22 erzeugt ein Verzeichnis, bevor die gespeicherte Eingabe gelesen wird. Das finally L88–91 greift erst später. Kontrollversuch in einem neuen Arbeitsbereich neben der Teilkopie, eigener TMPDIR und bei jedem Durchgang ein frischer Node-Prozess. Die Originaleingabe hat Git-OID b7429a1c4314f925cc45c7d661978359e52fceaa.

```sh
t=tests/verification/reliability
f=$t/fixtures/legacy-effects/dispatch.jsonl
mkdir -p ../missing/$t ../missing/tmp
cp "$t/runtime-dispatch-profile-independent.test.mjs" ../missing/$t/
for n in skills contracts node_modules;do ln -s "$PWD/$n" ../missing/;done
for mode in absent1 absent2 complete;do
 if [ "$mode" = complete ];then mkdir -p ../missing/"$(dirname "$f")";cp "$f" ../missing/"$f";fi
 TMPDIR="$PWD/../missing/tmp" timeout -k 2 15 node --test ../missing/"$t"/runtime-dispatch-profile-independent.test.mjs >../"$mode" 2>&1
 echo "$mode $?";grep -m1 -E 'Error:|✔' ../"$mode"
 find ../missing/tmp -name 'sdk-profile-independent-*'|wc -l
done
```

Soll nach jedem Prozess null zusätzliche Testverzeichnisse. Ist zweimal ENOENT und Exit 1, kumulativ ein und zwei übrig gebliebene Verzeichnisse. Nach Wiederherstellung derselben Eingabe Exit 0 und weiter zwei. Die fehlende Eingabe ist simuliert. Der Fehler liegt in der Lebensdauer der temporären Ablage und besteht unabhängig von einem vereinbarten Lastbudget. Erst Datei lesen oder ab Anlegen die Bereinigung absichern. Keine Aussage über Ressourcenfreigabe des Produktdienstes.

## R5-C7 · A22-P065 K06, P146 K09 · AC-Prozess und AC-146-1/3

```sh
node --test --test-concurrency=1 tests/verification/reliability/worker-control-channel.test.mts tests/verification/reliability/native-process-cancellation.test.mts tests/verification/reliability/worker-native-journal.test.mts tests/verification/reliability/worker-deadline.test.mts tests/verification/reliability/worker-native-contract.test.mts
# Nach Verlinkung skills/worker/core als @kubeclaw/worker-core
node --test --test-concurrency=1 tests/verification/reliability/worker-native-contract.test.mts tests/verification/reliability/worker-native-journal.test.mts
```

19 bestanden in 5871 ms, zwei Dateien vor Auflösung des Workspace-Links gescheitert. Im Anschluss 8/9 in 8792 ms. Beide SIGKILL-Autoren für accepted und sealed sowie Bestandsquittung, Reservierung, Archiv und belegte Konkurrenz bestanden. Die Fälle für kooperativen und unkooperativen Abbruch, Fristüberschreitung und spätes Schreiben unterscheiden echte Bereinigung von ungeklärtem Ende. Der Ressourcentest scheitert konkret an ENOENT für /sys/fs/cgroup/cgroup.events. Eine Attrappe würde die Kernelbeobachtung ersetzen. Die Kanalprüfung L35–43 verwirft jeweils empfangene Nachrichten. Auch ihr grünes Ergebnis widerlegt T09-A22-P146-F01 nicht. Vor Übernahme zusätzlich die Zahl bereits akzeptierter Phasen prüfen. P065 braucht die Test-DB und Dispatch mit derselben Identität, P146 die reale Prozessabrechnung und das Zielprofil.

## R5-C8 · A22-P142 K06, P077 K06 und A22-P135 · AC142-C und B10

Zusätzlich in einer zweiten Teilkopie mit relativen Workspace-Links im kopierten node_modules/@kubeclaw, damit der historische Produzent seine eigene SDK-Kopie auflöst.

```sh
node --test --test-concurrency=1 tests/verification/reliability/repair-identity-*.test.mjs tests/verification/reliability/repair-evidence.test.mts tests/verification/reliability/report-evidence.test.mts
```

42 positive Test- und Untertestzeilen, darunter administrative Ablehnungen, unveränderter historischer Produzent, Digest-Mutationen und aktuelle bzw. alte Locale-Wiederaufnahme. Die Report-Fixture erreichte die benötigten Plugins im Teilbaum nicht. Der Aufruf meldete einen Fehler und blieb danach aktiv. Eigene Sitzung mit Interrupt beendet, Exit 130. Dies war kein erfolgreicher Gesamtlauf.

Getrennte Wiederholung von R5-B10 im eigenen temporären Git-Baum mit `node b077.mjs "$PWD/control-r5"` nach mkdir control-r5. SIGKILL nach Source 2, Version 2 vor und 3 nach Wiederaufnahme, succeeded, Ledgerlänge 1 und drei Source-Versuche. Zweiter Recovery-Versuch korrekt als RECOVERY_RUN_TERMINAL abgewiesen. Die Abbuchung im Ledger und die tatsächlich eingetretenen Git-Änderungen sind zwei verschiedene Grössen. Nur eine Ursache bei P077 zählen.

**Begleitbefund S6-R5-C02 ausserhalb der ursprünglichen Blockaden.** A22-P135 K09 hat bereits einen Befund zur Doppelregistrierung. Hier zusätzliche Ursache in tests/verification/reliability/approval-source-fixture.mjs (Git 244687c74cd9cb65b171c80811d52c675d6ce856) L20–44. project-source-fixture.mjs erhält den Handle erst nach erfolgreicher Initialisierung. Im Fehlerfall vor Rückgabe kann der Aufrufer den lokalen HTTP-Server nicht schliessen. Gleicher Eingabefehler einmal vor und zweimal nach listen, nur synthetische Verzeichnisse und eigener Testprozess.

```sh
cat >lifecycle.mjs <<'EOF'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {sourceApprovalFixture} from './tests/verification/reliability/approval-source-fixture.mjs'
const root=fs.mkdtempSync(path.join(os.tmpdir(),'s6-check-'))
const count=()=>process.getActiveResourcesInfo().filter(v=>v==='TCPServerWrap').length
try{
 fs.mkdirSync(path.join(root,process.argv[2]))
 const f=await sourceApprovalFixture(root);await f.close()
}catch(e){console.log(e.code,count());setTimeout(()=>console.log('later',count()),100)}
finally{fs.rmSync(root,{recursive:true})}
EOF
for x in repository installed installed;do timeout -k 1s 2s node lifecycle.mjs "$x";echo rc=$?;done
```

Vor listen EEXIST und 0 aktive TCPServerWrap sofort und nach 100 ms, Exit 0 des Beobachters mit abgefangenem Fehler. Bei Konflikt an installed zweimal EEXIST mit je 1 aktivem Server sofort und nach 100 ms, beide durch äussere Frist beendet (124). Die zwei Sekunden begrenzen nur den Versuch. Kein SLA. Fehlerausgang der Fixture selbst aufräumen und Testzustand wiederherstellen, auch wenn noch kein Handle zurückgegeben werden konnte. Keine Umwertung des Originalurteils.
