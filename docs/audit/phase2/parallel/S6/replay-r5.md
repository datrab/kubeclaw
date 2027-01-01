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

## Teilprüfung A · T01 bis T04

63 bestätigte A22-Pakete, 31 ursprüngliche BLOCKED (11, 3, 10, 7). Vorschläge für neun PASS und drei FINDING, 19 offen. Originalzeilen und Belegcommits in den S6-Registern. Die Kennungen Pnnn beziehen sich hier auf A22-Pnnn. Alle R5-A-Proben betreffen D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`.

### Aufbau und Reproduktion

Isolierte Linux-Teilkopie aus den GitHub-Blobs von D, OIDs mit git hash-object abgeglichen. Zusätzliche Abhängigkeiten aus anderen isolierten D-Kopien nur bei Identität mit dem Sollinventar. Kein Live-Durchlauf, keine Änderungen am Produkt, kein Modellaufruf. Die einmaligen Testinstanzen der Core-Engine verwenden synthetische Definitionen und lokale Empfänger. Unveränderte Tests, sofern nicht ausdrücklich als gesonderte Probe bezeichnet.

Linux 6.18.64 x86_64, Node 24.24.0, npm 11.21.3, Python 3.12.16, Bash 5.2.37, tar 1.35, flock 2.41.5, git im PATH 2.56.1, /usr/bin/git 2.47.3. Offline aus vorhandenem npm-Cache mit --ignore-scripts und --no-audit. Nur benötigte Pakete, kein kompletter CI-Build. D-Versionen yaml 2.9.1, js-yaml 4.3.3, TypeScript 6.0.3, Ajv 8.20.0, ajv-formats 3.0.1, pngjs 7.0.0, js-tiktoken 1.0.21, tiktoken 1.0.22 und pg 8.23.1. Fehlende npm-Metadaten durch Installation der lokal gespeicherten Tarballs nach D-Lock aufgelöst. Workspace-Links gemäss package-lock.json auf die D-Pakete. Reader separat mit `npm ci --prefix scripts/docs-reader --offline --ignore-scripts --no-audit --no-fund`. Bei der Beschaffung weiterer Dateien meldete GitHub HTTP 403 (API-Limit). Fehlende Komponenten blieben als Grenzen erfasst.

Befehle ab Wurzel einer temporären Kopie mit leeren HOME und TMPDIR, ohne Produktionskonfiguration. Testgruppen mit Kindprozessen über folgenden Helfer run.py. Pro Gruppe 55 s lokale Schutzfrist, kein fachlicher Grenzwert. Die erfolgreiche Rückkehr der untersuchten Gruppen wurde auf verbleibende Prozesse geprüft. Die Dateiliste ist eine Momentaufnahme. Bei P140 lief eine separate API-Fixture im selben temporären Elternverzeichnis. Nach ihrem Ende blieb keine der beiden Fixtures zurück.

```python
import os,signal,subprocess,sys,time,pathlib
root=os.getcwd()
env={'PATH':os.getenv('PATH'),'HOME':root+'/home','TMPDIR':root+'/tmp','LC_ALL':'C.UTF-8','NODE_DISABLE_COMPILE_CACHE':'1'}
for k in ('HOME','TMPDIR'):os.makedirs(env[k],exist_ok=True)
with open(sys.argv[1],'w') as f:
 p=subprocess.Popen(['node','--test','--test-concurrency=1',*sys.argv[2:]],stdout=f,stderr=subprocess.STDOUT,start_new_session=True,env=env)
 try:
  print('exit',p.wait(timeout=55))
 finally:
  try:
   os.killpg(p.pid,0)
   print('remaining children')
   os.killpg(p.pid,signal.SIGKILL)
   p.wait(timeout=5)
  except ProcessLookupError:
   print('group empty')
print('files',[p.name for p in pathlib.Path('tmp').iterdir() if p.name!='node-compile-cache'])
```

### R5-A01 · P015/K06 · S6-R5-A01 · FINDING

Soll gemäss dem letzten Lease-Test L143–173 sind zwei kontrollierte Delete-Versuche. Bei abgebrochener Vorbereitung bleibt der ursprüngliche Prepare-Fehler, beim expliziten Release der Delete-Fehler erhalten.

```sh
node --test --test-concurrency=1 scripts/tests/buster-{authored-unknown-field,lease-receiver}.test.mjs
python3 run.py solo.log --test-name-pattern='actual failed-prepare' scripts/tests/buster-lease-receiver.test.mjs
```

Mit beiden Receivern, deploy.sh, Chart, versions.json, Ops-Pins, allen 15 nicht testbezogenen Controller-Go-Dateien und echtem kubernetes-fixture-runtime.ts erreichten 14 von 19 Fällen das Soll. Die simulierten Bash-Fälle für Apply-Fehler und Polling bestanden. Die zwei bekannten Fehler T01-A22-P015-F01/F02 und zwei Vertragsabweichungen (unter anderem endpointSelector) betreffen andere Kriterien. Der einzelne VM-Fall scheitert im Gesamtlauf und isoliert vor dem ersten Stub-Aufruf an `SyntaxError: Private field '#preparing' must be declared in an enclosing class`. Die aus dem Original herausgelöste Methode #release benutzt L1006 das in der echten Klasse L484 deklarierte Feld. Die synthetische Klasse enthält es nicht. Der Befund betrifft das Abnahmeverfahren. Keine Aussage über die Freigabe einer echten Lease. Empfehlung für den Besitzer des Fixture-Runtimes ist, die beobachtbare Fehleridentität und Aufrufzahl an der echten Klasse mit begrenztem Testadapter zu prüfen. So entfällt die Kopie privater Klassendetails.

### R5-A02 · P010/K03, K06, K08, K11 · AC10-A/C

```sh
python3 run.py sec.log --test-name-pattern='reader links permit|JSON Secret field transfer|serialized Secret transfer' scripts/tests/{api-reference-reader-language,api-product-json-patch}.test.mjs
python3 run.py read.log scripts/tests/api-reference-reader-language.test.mjs
python3 run.py product.log scripts/tests/api-{product*,receiver*}.mjs
```

Im letzten Befehl für D nur api-product-json-patch, api-product-runtime-defaults, api-product-strategic-patch und api-receiver-coverage wählen. **K08 PASS.** Fünf von fünf gezielten Fällen. Gültige Leserpfade blieben erhalten, unzulässige Pfade wurden abgewiesen, das Label wurde maskiert. Die symbolische Umschreibung der JSON-Fixture enthielt kein value. Ein erfundener Wert und veränderte Transformationen wurden abgewiesen. Keine Prüfung realer Inhalte oder Laufzeitberechtigungen.

**K11 FINDING · S6-R5-A02.** Der Reader-Test erreicht 4/5. Sieben gerenderte PV-Links lösen richtig auf. In L21–27 schreibt die Fixture nach docs/map.json. Der echte Leser in scripts/check-site-reader-boundary.mjs L394ff liest docs/site und separat die Statusdatei. Die erste Negativprobe liefert 0 statt 1. Die folgende kontrollierte Wiederholung verwendet den unveränderten Leser und die Command-Registrierung der Fixture.

```js
import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
import os from 'node:os'
import path from 'node:path'
const root=fs.mkdtempSync(path.join(os.tmpdir(),'reader-probe-'))
try {
 for(const d of ['scripts','docs/site','docs/status']) fs.mkdirSync(path.join(root,d),{recursive:true})
 fs.copyFileSync('scripts/check-site-reader-boundary.mjs',root+'/scripts/check-site-reader-boundary.mjs')
 fs.writeFileSync(root+'/package.json',JSON.stringify({scripts:{'docs:ap09:platform-inventory:check':'node scripts/inventory.mjs'}}))
 fs.writeFileSync(root+'/docs/status/open-issues.json','{}')
 for(const d of ['docs','docs/site']) {
  const map=root+'/'+d+'/map.json'
  for(const [i,t] of ['npm run docs:ap09:platform-inventory:check','npm run docs:ap09:missing','AP09.7 implementation notes','npm run docs:ap09:platform-inventory:check draft'].entries()){
   fs.writeFileSync(map,JSON.stringify({checks:[t]}))
   const r=spawnSync(process.execPath,[root+'/scripts/check-site-reader-boundary.mjs'],{encoding:'utf8',timeout:5000})
   console.log(d,i,r.status,/work-package label/.test(r.stderr))
   assert.equal(r.status,d==='docs'||!i||i===3?0:1)
  }
  fs.unlinkSync(map)
 }
}finally{fs.rmSync(root,{recursive:true})}
```

Als reader-probe.mjs mit `node reader-probe.mjs` ausführen. Die letzten Assertions halten das gemessene Ist fest. Fachlich erwartet die Originalfixture 0/1/1/1. Beobachtet 0/0/0/0 am Originalpfad und 0/1/1/0 unter docs/site. Der erste Lauf mit Soll für die letzte Site-Variante brach an 0 statt 1 ab. Bei JSON reicht die Maskierung des gültigen Namens in technicalProse L166–200 auch für den Zusatz draft. Dieser Fall muss beim Korrigieren der Übergabe erhalten bleiben. Das Kind meldet fälschlich Erfolg, der umgebende Test bemerkt den Widerspruch. T05-A22-P008 AC008-E betraf die fehlende Registrierung im D-Hauptmanifest vor dem Reader. Hier ist der Befehl in der Testwurzel ausdrücklich registriert. Keine Aussage zu einem echten CI-Lauf.

**K06 BLOCKED.** Für eine eigene Gegenprobe nur das erste Reader-Kind beim Einstieg beenden. Als childstop.mjs in der temporären Kopie verwenden.

```js
import cp from 'node:child_process'
import {syncBuiltinESMExports} from 'node:module'
const orig=cp.spawnSync
cp.spawnSync=function(command,args,opt){
  if(command===process.execPath&&args[0].endsWith('/scripts/check-site-reader-boundary.mjs')){
    const r=orig(command,['--import','data:text/javascript,process.kill(process.pid%2C%22SIGTERM%22)',...args],opt)
    console.error('reader',r.signal,r.status)
    return r
  }
  return orig(command,args,opt)
}
syncBuiltinESMExports()
```

```sh
node --import ./childstop.mjs --test --test-name-pattern='reader boundary accepts' scripts/tests/api-reference-reader-language.test.mjs
python3 run.py retry.log --test-name-pattern='reader boundary accepts' scripts/tests/api-reference-reader-language.test.mjs
```

Signal SIGTERM, Status null, umgebender Test rot. Keine reader-command-boundary-Fixture zurückgeblieben. Frischer Start ohne Eingriff erreicht wieder den oben belegten Fehler L27. Keine abgeschlossene Wiederholung nach Abbruch mitten im Publizieren.

**K03 BLOCKED.** Mit beiden Paketauflösungen wurden 28/32 Fälle der vier Produkt- und Empfängerdateien bestätigt. Die übrigen benötigen die vollständige Chart-Autorität samt Helm. Keine lokale Helm-Installation. Die folgenden Einzelproben ergänzen die neun Einstiegspunkte. Die normale PV-Selektion besteht. Native und YAML brechen vor Registrierung wegen der geforderten npm-Identität /usr/local/lib/node_modules/npm/bin/npm-cli.js ab. Die Parserprobe fordert einen registrierten kanonischen Reader-Root. Keine künstliche Pfadfreigabe. Empfehlung ist die Trennung von maschinengebundener Herkunftsprüfung und lokal wiederholbaren Renderer-Verträgen.

```sh
for t in native parser yaml-input plain ;do
 case "$t" in
 native) n='four actual callers';;
 parser) n='exact renderer anchored';;
 yaml-input) n='one explicit-preparation';;
 plain) n='the exact PV receiver';;
 esac
 f=scripts/tests/api-output-publication-$t-custody.test.mjs
 test "$t" != plain || f=scripts/tests/api-output-publication.test.mjs
 python3 run.py p10-$t --test-name-pattern="$n" "$f"

done
```

### R5-A03 · P011/K09, K11 und P035/K06 · A22-P011-AC und AC35-A/C

```sh
python3 run.py ref.log --test-name-pattern='fresh shell receipts|selected native tee|discovery cache rechecks|native Python systemd repair|native Go actual' scripts/tests/api-reference.test.mjs
python3 run.py go.log scripts/tests/go-cache-authority.test.mjs
```

**P011/K11 FINDING · S6-R5-A03.** Erwartet fünf intakte Baselines mit anschliessender Mutationsprüfung. L753 und 840 bestanden. In L1029 und 1338 fehlt der künstlichen Testwurzel das vom echten discoverScriptApiOutputs in docs-api-output-discovery.mjs L5840 gelesene oberste package.json. L1032 und 1341 erreichen ENOENT statt doesNotThrow. Der Fixture-Helfer L204–216 schreibt lediglich die übergebenen Dateien. Das im ersten Fall explizit angelegte Manifest unter node_modules ist kein Projektmanifest. In L1471 fehlt in der Fixture zudem der Go-Helfer. Der Befund betrifft die fehlende Übergabe an den Leser vor der Selektion. Ein gemeinsamer Fixture-Erzeuger sollte die unveränderte positive Baseline vor jeder Mutation prüfen.

**P011/K09 und P035/K06 bleiben offen.** Die fünf ausgewählten Fälle dauerten zusammen 5,25 s im Testlauf. Kein Vollkostenwert, keine hinterbliebene api-discovery-mutation-Fixture. Die beiden Go-Cache-Tests starten jetzt und scheitern in beiden künstlichen Wurzeln vor der Cacheprüfung an scripts/docs-api-go-output-role-adapter.go, obwohl die Datei in der äusseren D-Kopie vorhanden ist. Bereits durch T03 AC35-C unter K03/K11 beschrieben. Kein weiterer eigenständiger Defekt. /usr/bin/go akzeptiert hier kein go version, vorbereitete Go-Parser fehlen ebenfalls.

### R5-A04 · P017/K10 · PASS

`node --test scripts/tests/clusterspiffeid-selected-receiver.test.mjs` mit Originalarchiv e561d54dd2247552937f90c11e62a828ffcd85456a1b43162691500223bcac07.tgz. Soll und Ist 7/7 einschliesslich beider zuvor fehlenden Archivfälle. Archivdigest, v1alpha1, Status, leere Liste, Pflichtfelder key und operator im leeren Element, gültige Expression und Ablehnung zusätzlicher Selektoren geprüft. Als versionierte Schema-Gegenprobe behalten. Kein Nachweis einer Clusterregistrierung.

### R5-A05 · P033/K06 und K11 · PASS

`node --test scripts/tests/exposure-predecessor-role.test.mjs` nach Auflösung des D-SDK über den Workspace-Link. 8/8. K11 Original non-api, alle sechs Änderungen liefern unknown. K06 warme Instanz vor, während und nach Austausch der ursprünglichen Konstruktion liefert non-api, unknown und erneut die Originalbasis Source-owned-bounded-guarded-exposure-predecessor-string-array-codec. Den Test mit erneuter Rückkehr zur Ausgangsquelle behalten. Keine pauschale Cachegarantie über diesen Zweig hinaus.
### R5-A06 · P078/K06 und K08 · AC78-A · PASS

`python3 run.py cache.log tests/verification/reliability/review-cache-native-profile.test.mjs` mit registriertem test.review-cache und dem D-Artifact-Store. K06 1/1 mit drei Versuchen, SIGKILL nach Checkpoint 1 und 2, Erfolg im dritten Versuch unter en_US, tr_TR, sv_SE. Genau eine Seed-Auswertung, zwei Cachetreffer, zwei Referenzen mit identischem Digest `sha256:e64985630cf3fa44a2d2012de6710d53a9838395f3d37adf194b60a04877e1b7`, ursprüngliche Produzenten, identischer Snapshot und erhaltene Journalpräfixe. Das Modellresultat ist eine gültige vorab festgelegte Fixture. Keine Modellanfrage.

K08 ergänzt die positive Speicherung in kubeclaw.review um einen fremden Schreibbereich. Originaldefinition im isolierten Zusatztest ohne die zwei absichtlichen Selbstabbrüche, genau ein Versuch. Der Test greift nur auf Status und Struktur des synthetischen Testauftrags zu.

```sh
f=tests/verification/reliability
sed "/^if(process.argv/,$ d" "$f/review-cache-native-profile.test.mjs" > "$f/r5-reject.mjs"
cat >> "$f/r5-reject.mjs" <<'EOF'
const root=fs.mkdtempSync(path.join(os.tmpdir(),'r5bad-'))
try {
 const p=configuration(root)
 p.grants['test.review-cache:cache']['artifacts.write'].allowedNamespaces=['kubeclaw.synthetic']
 definition.stages[0].config.crashAttempts=[]
 definition.stages[0].config.rewriteAttempts=[]
 definition.stages[0].execution.maxAttempts=1
 const r=await runPipelineV2(p,definition,runId)
 console.log(r.status,JSON.stringify([...r.stages]).slice(0,630))
 const events=fs.readFileSync(path.join(runRoot(p.storageRoot,runId),'events.jsonl'),'utf8').trim().split('\n').map(l=>JSON.parse(l).entry)
 console.log(events.map(e=>e.type), JSON.stringify(events).match(/[A-Z_]{5,}/g)?.slice(-12))
 console.log(fs.readdirSync(path.join(root,'artifacts'),{recursive:true}).slice(-8))
 assert.notEqual(r.status,'succeeded')
 assert.equal(events.filter(e=>e.type==='artifact.created').length,0)
} finally {fs.rmSync(root,{recursive:true,force:true})}
EOF
python3 run.py p78bad "$f/r5-reject.mjs"
head -c 1550 p78bad
```

Erwartet und beobachtet blocked beim ersten Versuch mit CAPABILITY_RESOURCE_DENIED, stage.blocked und run.blocked, ohne artifact.created. Speicher enthält nur records und dessen .write-lock. Die Meldung im Protokoll und der Speicherzustand wurden zusätzlich zur Assertion gelesen. Dies belegt die Schreibgrenze innerhalb des installierten Testadapters, keine allgemeine Mandantenisolation. Die registrierte Stage ist ein geeigneter Regressionstest für Wiederholung ohne neuen Modellaufruf. Die Herkunft und fachliche Qualität des Seeds bleiben getrennte Fragen.

### R5-A07 · P131/K10 · AC131-3 · PASS

`python3 run.py prism.log tests/verification/integration/prism-baseline-archive.test.mts`. Fünf von fünf bestanden, 26 Locale-Kinder. Die 4 × 4 v2-Importe über en-US, da-DK, tr-TR und sv-SE liefern dieselben 5455 Archivbytes laut CAS-Identität `sha256:4b4fb74d9d5b2f9a3b0dcc13662e3be7a6b484d9c1668c79c6942e17a3c5633a` und demselben Bundle-Digest. Der historische, per Pin geprüfte Serializer erzeugt für beide v1-Produzenten die erwarteten Bytes. Lokaler Import erfolgreich, beide Querimporte PRISM_ARCHIVE_BUNDLE_DIGEST_MISMATCH ohne Änderung des CAS. Struktur-, Mitglieds- und semantische Negativfälle ebenfalls erfolgreich. v2 als reproduzierbaren Vertrag prüfen, v1 nur bei konkretem Importbedarf erhalten. Keine Aussage über Browserdarstellung oder DB-Freigabe.

### R5-A08 · P140/K06, P148/K06 und Teilbelege P138/K06,K09

```sh
r=tests/verification/reliability
python3 run.py state.log --test-name-pattern='SIGKILL owner' "$r/state-ownership.test.mjs"
python3 run.py op.log --test-name-pattern='actual separate-process' "$r/operator-request-projection.test.mjs"
python3 run.py locks.log "$r/effect-lock-lifetime.test.mts"
python3 run.py git.log "$r/forge-lock-wait.test.mts"
python3 run.py recovery.log "$r/external-effect-recovery.test.mts"
python3 run.py branch.log --test-name-pattern='generation is deterministic' "$r/forge-workspace.test.mts"
```

**P148 AC04 und P140 AC03 PASS.** Der Besitzertest bestand in 7,52 s. Die lebende Sperre wies den konkurrierenden Zugriff ab. Nach SIGKILL des Besitzers beendeten sich zwölf Schreiber mit je 50 Einträgen und Exit 0. Das reimportierte Journal ergab 600 eindeutige PID/Index-Paare und keinen kritischen Marker. Der zweite Test bestand in 22,50 s. Der gehaltene Run verhinderte die Projektion, die Zustellsperre verzögerte sie, der Tod des Wait-Besitzers gab sie frei. Nach erneuter Zustellsperre lieferten die späten complete- und fail-Produzenten dieselbe bestätigte Quittung. Unveränderte Speicherbytes und ein einziger POST am lokalen Testempfänger. Beide Prozessgruppen waren danach leer. Die Tests gelten für lokales flock, den installierten Operator-Adapter und eine kontrollierte Loopback-Gegenstelle. Sie belegen keine verteilte Sperre. Die fehlenden Eigenfristen der IPC-Helfer laut T04-A22-P148-F02 bleiben relevant.

**P138 A22-P138-AC BLOCKED.** Vier Originalfälle für Ressourcenausgabe und Quittungswiederholung bestanden. Vier Git-Fälle mit Freigabe, Abbruch, Timeout sowie Konflikt mit genau zwei angenommenen Merge-Versuchen, einem Erfolg, einem Fehler und erhaltenem Konfliktindex bestanden. Drei echte lokale Mutationstests erreichten je genau eine Zeile und eine Wirkung. SIGKILL vor der Quittung ergab RECOVERY_EFFECT_OUTCOME_UNRESOLVED, nach Quittung RECOVERY_EXTERNAL_CONTINUATION_REQUIRED. Verlorene Antwort ergab blocked nach einem Versuch trotz Budget drei und beim Wiederöffnen RECOVERY_RUN_TERMINAL. Der zusätzliche Test zur deterministischen Workspace-Generation bestand. Somit zwölf bestandene Einzeltests. Der erste gemeinsame Lauf der Sperrtests scheiterte nach vier Erfolgen an fehlendem platform.schema.json, die externe Recovery zunächst am fehlenden tiktoken. Beides mit D-Dateien bzw. dem gepinnten Paket aufgelöst. Nicht enthalten sind der vollständige Forge-Workspace mit Reparatur, die historische CLI-Archivwiederholung und das Ressourcenprofil aller vier Core-Shards. Dafür fehlen vollständige Rollen-/Archivkopie und delegierte cgroup v2. Keine Hochrechnung aus den Teilzeiten.

### R5-A09 · P107/K10 · AC107 · BLOCKED

`python3 run.py e2e.log tests/verification/e2e/{check-real-e2e-capabilities,durable-evidence}.test.mjs`. Fünf von fünf. Korrekte Tailscale-Selektoren, unveränderte Fehlerliste, deklarierter Modellpfad und abgelehntes abweichendes Modell. Originaladapter mit zwei synthetischen Runs. Genau ein aktueller Bericht vor Mutation, DURABLE_BLOB_INTEGRITY_FAILED beim Lesen beschädigter Bytes. Keine Modellanfrage. Das widerlegt die frühere reine Installationshürde für diese Teilprüfungen. Kein vollständiger D-Git-Checkout mit gebauter Rollenaktivierung für check-v2-production-contracts.mts. Bis die Aktivierungszahlen von Definition, Laufzeit und Dry-Run übereinstimmen, bleibt die Integrationsfreigabe offen. Auch der isolierte Test der übernommenen Fehlerliste löst T01-A22-P107-F01 nicht.

### R5-A10 · P085/K08, P129/K09, P140/K08 und P147/K08 · BLOCKED

- P085 AC-085-3 und P129 AC-129-1/2. Der originale Sandbox-Build mit GCC 14.2.0 gelang. Der komplette Buster-Barrel war in der Teilkopie nicht auflösbar. Deshalb nur die normale Start- und Ressourcenprobe direkt am unveränderten Invoker. Die gezeigte Variante ergänzt vor der ersten Assertion die Diagnose. Schon der erste Literalaufruf liefert Exit 70 anstelle von 0, stderr `open task children: No such file or directory`. sandbox.c L362–367 kann die procfs-Kindliste hier nicht öffnen. Keine Bestätigung der späteren Ablehnungs- oder Zeitfälle. Für P129 zusätzliche Hürde des fehlenden Go-Toolchains und des unvollständigen Provideraufbaus.
- P140 AC04 mit `python3 run.py cli.log tests/verification/reliability/prism-native-startup.test.mts`. Der Nutzer der temporären Dateien ist kein root. Trotz verfügbarer Maschinenidentität erreicht der Test die erwartete abweichende Boot-ID nicht. 0/2, WORKER_NATIVE_RUNTIME_IDENTITY_NOT_TRUSTED und im echten CLI-Kind WORKER_NATIVE_POOL_POLICY_NOT_TRUSTED. Die frühere Verweigerung ist kein Beleg für die nachgelagerte Grenze.
- P147 AC A/B. Kein /sys/fs/cgroup im isolierten Linux-Runner. Auch ein gebauter Launcher und ein lokaler Kindprozess beweisen keine wirksame delegierte Scope-Grenze. Keine Änderung der Hostrechte.

```sh
node scripts/build-plugin-sandbox.mjs
sed -n '1,4p;5s|@kubeclaw/buster-engine|./skills/buster/engine/test-gates/direct-command-runtime.ts|p;6,39p;87,99p' tests/verification/contracts/check-pipeline-direct-command-provider.mts > p85.mts
sed -i '26i\  console.log(result.exitCode, result.errorCode, result.stderr)' p85.mts
python3 run.py p85.log p85.mts
```

### R5-A11 · Voraussetzungen ohne neue Laufbestätigung

Ergänzende lokale Verfügbarkeitsprüfung mit `command -v docker psql helm etcd kube-apiserver kubectl buildctl gpgv`. Kein Treffer. Die folgenden Grenzen beziehen sich auf die in den Originalberichten dokumentierten Versuche. Kein neuer Lauf dieser Integrationen.

- P004/K08 AC-004-D. Rollensyntax und abgewiesene Fehlrolle erhalten. Erst der tatsächliche Image-Start und Abbau in einer entbehrlichen Umgebung qualifizieren den Image-Check.
- P021/K08 AC-021-A/B. Ohne vertrauenswürdiges Ledger und die fünf primären Quellen bleiben 2 PASS, 1 SKIP trotz Exit 0 eine Teilprüfung. Ein synthetisches Herkunftsledger würde die offene Frage nicht beantworten.
- P053/K08 C. Unveränderte Pin-Abweichung blockiert vor der Alias- und Ressourcenprüfung. Abgleich mit freigegebenem Builder-Plan nur bei Wiederverwendung des historischen Kopierpfads.
- P071/K06,K08 B/D. Die Bytes der LiteLLM-Fixture sind kein Abnahmebeleg für Restore und Testrollen auf zwei separaten PG-18.6-Instanzen. Ohne psql und gpgv keine neue Ausführung.
- P084/K06 C/D und P086/K08 AC86-C. Git-Reproduktion und lokale Adaptertests getrennt erhalten. BuildKit samt Registry und Freigabeprotokolle der realen Namespace-Zuordnung bleiben erforderlich.
- P130/K09 AC-130-1/2. Ohne envtest-Komponenten und Distribution 3.0.0 ist kein belastbarer Abgleich des Stopverhaltens mit den dokumentierten Fristen möglich.

Alle Entscheidungsbezüge sind D1–D6 zuordenbar. Der eigentliche Abnahmefehler tritt hier schon zwischen Eingabe, Testfixture und Auswertung auf. Für diesen Anteil ergibt sich keine weitere Grundsatzentscheidung.

## Teil B · T05 bis T07

Alle 37 offenen Originalfragen dieser drei Teams betreffen A22 an D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`. Die Fundstellen mit Bericht, Commit und Kriterium stehen in den S6-Registern. Nur technische Vorschläge. Eine erfolgreich ausgeführte Regression qualifiziert jeweils die genannte Eigenschaft.

### Aufbau und Grenzen

Linux x86_64 6.18.64, Node 24.24.0, npm 11.21.3, Bash 5.2.37, Git 2.56.1, flock 2.41.5, GCC 14.2.0. Wegwerfkopie aus den benötigten D-Dateien mit Git-Blobabgleich, npm-Cache offline, eigene Verzeichnisse HOME und TMPDIR, lokale Kindprozesse, Git-Testrepos und Loopback. Keine externe Modellanfrage. Erste Teilkopien mit fehlenden Schema- und Importdateien ergaben ENOENT. Die Proben unten verwenden nachgeladene Originale. Neues lokales Linux anstelle von Nova oder früherem Windows. Installierte Direktversionen js-yaml 4.3.3, yaml 2.9.1, TypeScript 6.0.3, Ajv 8.20.0 und ajv-formats 3.0.1. In der ersten kleinen npm-Kopie unterschieden sich zwei transitive Zuordnungen zu fast-deep-equal und json-schema-traverse vom Lockvergleich am Root. B02 bis B04 und B07 begannen mit dieser Kopie. js-yaml und argparse stimmten schon dort. Für die grösseren Proben 88 per Lock aufgelöste Pakete mit npm ci --offline --legacy-peer-deps --ignore-scripts und Workspace-Links auf D, zusätzlich Node-Typen 24.19.5 für B08. Kein vollständiger CI-Workspace. Die vollständige Reproduktion nutzt in einem frischen D-Export mit vollständigem Cache npm ci --ignore-scripts --include=dev und node scripts/build-plugin-sandbox.mjs. Für die folgenden Befehle gelten Bash, ein eigener Arbeitsordner, R=tests/verification/reliability, C=tests/verification/contracts und NODE_ENV=test bei den grossen Registry- und Providerproben. Fristen des äusseren Testschutzes sind keine fachlichen Leistungsziele.

### R5-B01 · P008/K09 · S6-R5-B01 · AC008-C · Vorschlag FINDING

Im Cutover-Modus startet scripts/check-suite-migration-workflow.mjs L217–253 den deduplizierten Nachweis synchron über spawnSync ohne timeout oder Abbruchpfad. Soll ist ein begrenzter, als Fehler erkennbarer Abschluss auch bei dauerhaft fehlender Antwort. Für das synthetische Testinventar genügt ein Eintrag mit drei Verweisen auf dieselbe Datei. Keine produktive Migration und keine Aussage zur fehlenden Gesamtstatusdatei. Nur in einer isolierten Testkopie ohne bestehende Statusdatei ausführen.

```bash
mkdir -p docs/architecture
echo '{"suites":[{"id":"fixture","cutover":"complete","cutoverInventory":"inventory.json"}]}' > docs/architecture/pipeline-test-gate-suite-migration-status.json
echo '{"suite":"fixture","legacyFilesToDelete":["removed.mjs"],"replacementFilesRequired":["proof.mjs"],"verification":{"solePathTests":["proof.mjs"],"absenceTests":["proof.mjs"],"dualAuthorityTests":["proof.mjs"]}}' >inventory.json
cat >proof.mjs <<'EOF'
import fs from 'node:fs'
fs.appendFileSync('marker',process.pid+' start\n')
if(process.env.MS==='4000')setInterval(()=>{},200)
else setTimeout(()=>{fs.appendFileSync('marker','end\n');process.exit(Number(process.env.EXIT))},Number(process.env.MS))
EOF
for pair in '0 10' '7 10' '0 4000';do
  set -- $pair; :>marker
  rc=0; EXIT=$1 MS=$2 timeout -k 1 1.5 node scripts/check-suite-migration-workflow.mjs cutover fixture || rc=$?
  printf '%s: ' "$rc"; cat marker; pid=$(awk 'NR==1{print $1}' marker); if [ -n "$pid" ]; then ps -p "$pid" -o pid=,state= || true;fi
done
```

Der Marker enthält bei Erfolg und Fehler genau einen Start und ein Ende. Kindstatus 0 ergibt passed und Status 0. Kindstatus 7 ergibt cutover proof failed und Status 1. Das dauerhaft wartende eigene Kind erzeugt nur den Start. Erst GNU timeout beendet die Gruppe, Status 124 ohne abschliessende Meldung des Prüfers. ps findet danach keines der drei Testkinder. Vorprobe mit 4 s Verzögerung statt Intervall ergab ebenfalls 124. Die 1,5 s sind ausschliesslich die äussere Schutzfrist. Die fehlende interne Begrenzung ist am Quellpfad belegt. Bei Übernahme Nachweise mit expliziter Frist, betroffener Suite, Abbruchgrund und bestätigtem Prozessende führen.

### R5-B02 · P022/K11 · AC022-B/C · Vorschlag PASS für die Werkzeugkette

`node --test scripts/tests/deploy-bundle-{override-values,values-field}.test.mjs` mit beiden unveränderten Dateien und deploy.sh aus D. Sieben von sieben Originalfällen ohne Skip. Die extrahierte Shellfunktion erzeugt je genau ein Dokument, Sonderzeichen bleiben erhalten, fehlende Pflichtwerte erzeugen keinen Teilausdruck und der Leser prüft Priorität sowie ungültiges YAML. Die folgende Mutation erfolgt in einer zweiten Wegwerfkopie.

```bash
mkdir -p mut/scripts/tests
cp scripts/tests/deploy-bundle-*.test.mjs mut/scripts/tests/
cp scripts/bundle-{override-values,values-field}.mjs mut/scripts/
sed '/^append_code_bundle_override_file()/,/^}/ {s/archive_url="\$2"/archive_url="$3"/;s/expected_commit="\$3"/expected_commit="$2"/;}' scripts/deploy.sh >mut/scripts/deploy.sh
node --test mut/scripts/tests/deploy-bundle-*.test.mjs
for root in . mut; do
  REPO_DIR=$PWD/$root
  source <(sed -n '/^append_code_bundle_override_file()/,/^}/p' "$REPO_DIR/scripts/deploy.sh")
  output="$REPO_DIR/values-r5.yaml"; :> "$output"
  append_code_bundle_override_file "$output" url revision v2 test key
  node -e "let c=require('js-yaml').load(require('node:fs').readFileSync(process.argv[1],'utf8')).codeBundle;console.log(c.archiveUrl,c.expectedCommit)" "$output"
done
```

Erneut sieben von sieben trotz vertauschter Werte. Die unabhängige Kontrolle mit verschiedenen Eingaben zeigt im Original url revision, in der Mutation revision url. Damit bleibt T05-A22-P022-F01 bestehen. Keine Helm- oder Deploymentzusage.

### R5-B03 · P066/K06 · AC066-3 · Vorschlag PASS

```bash
node --test --test-concurrency=1 --test-name-pattern='real writer SIGKILL|supervisor holds' "$R"/worker-{observation-durability,output-spool,ownership-store}.test.mts
```

Drei von drei mit realem SIGKILL. Nach Wiederöffnung bleiben die quittierten Messwerte unverändert, widersprechende Versiegelung scheitert. Ausgabe bleibt bytegleich in beiden Kanälen. Der zweite Supervisor erhält nach dem Kill die Sperre und liest die bestehende Reservierung. Vorlauf ohne Filter 16/18, im übrigen Teil der Dateien fehlen cgroup.events und eine vertrauenswürdige Hostidentität (WORKER_NATIVE_NODE_IDENTITY_NOT_TRUSTED). Kein Beleg für volle Kernelmessung oder Stromausfall. Die 100-ms-Wartephase garantiert keinen bereits begonnenen Sperrversuch.

### R5-B04 · P149/K06 und K11 · AC149-C · Vorschlag PASS

`node --test "$R/effect-identity-version.test.mts"` bestand beide Tests. 30 Worker für drei Locales × zwei Adapter × fünf Modi, dazu zwei Sonderfälle und acht Writer/Reader-Prozesse. completed bleibt unverändert, accepted stoppt mit EFFECT_RECOVERY_RECEIPT_UNAVAILABLE, falsche Identität scheitert vor Ausgabe. Die zusätzliche Zählprobe legt einen transparenten Zähler um die echte invoke-Methode, getrennt von der HTTP-Zählung. Nur die temporäre Schwesterdatei ist instrumentiert.

```bash
R=tests/verification/reliability
sed -e "s/const adapter=kind==='dispatch'?runtime:artifact;/let invoked=0; const adapter=new Proxy(kind==='dispatch'?runtime:artifact,{get(obj,key){if(key==='invoke')return (...a)=>{invoked++;return obj.invoke(...a)};return obj[key]}});/" -e "s/return {locale:Intl/console.log(kind,mode,invoked,calls);return {locale:Intl/" "$R/effect-identity-version.test.mts" >"$R/b149.mts"
for k in artifact dispatch;do for m in requested accepted completed;do
  d=$(mktemp -d)
  LANG=sv_SE.UTF-8 LC_ALL=sv_SE.UTF-8 node "$R/b149.mts" --worker "$m" "$k" "$d" || exit 1
done;done
```

Soll und Ist je Artefakt und Dispatch genau ein invoke bei requested, keines bei accepted oder completed. HTTP-Kontakte beim Artefakt stets null, bei Dispatch 1/0/0. Das lokalisierte Altpräfix wird nicht neu erzeugt. Die historische Herkunft aus einem nicht verfügbaren Commit bleibt unbestätigt.

### R5-B05 · P092/K06 und K08 · AC092-E/F

`node "$C/check-plugin-system-v2-checkpoint-recovery.mjs"` mit D-CLI in einer Teilkopie der Plugins. K06 PASS. Der Test beendet den eigenen Schreiber mit SIGKILL nach dem Checkpoint, beobachtet noch keinen terminalen Lauf, führt den CLI-Recover aus und verlangt genau ein artifact.created bei Versuchen [1,2], run.resumed und run.succeeded. Auch der abhängige Verbraucher erhielt das Artefakt. Das Kind liess ein eigenes kubeclaw-v2-checkpoint-recovery-Verzeichnis im temporären Ordner zurück, wie T05-A22-P092-F03 beschreibt. K08 bleibt offen. Der Lauf bestätigt weder alle fünf Plugin-Programme noch die fehlende Phase-5-Zuordnung und delegierte Kontrollgruppe.

### R5-B06 · P067/K06 · AC67-C · Vorschlag PASS

`node --test "$R/adapter-dependency-locale.test.mjs"` ungekürzt. Drei von drei. Echter SIGKILL mit lokalem Empfang vor dem Neustart, en_US nach sv_SE. Je ein Aufruf und ein Schlüssel bei current und legacy-resume, jeweils zwei bei historical-countercheck. Der originale HTTP-Body und das Journalpräfix bleiben erhalten. Die zweifache historische Zustellung ist eine absichtliche Gegenkontrolle. Geprüft wurde das historische Overlay auf D, kein vollständiger Altcheckout.

### R5-B07 · P081/K06 · AC-081-B · Vorschlag PASS

`node --test --test-name-pattern=SIGKILL tests/skills/nova/project_setup/scaffold-publication.test.mjs` ergab 1/1. Das Original nutzt einen 24-MiB-Pfad zur kontrollierten Unterbrechung der Materialisierung. Nach Dateisignal und SIGKILL blieb der Pointer identisch, die Ausführung scheiterte mit TEST_PLAN_PIPELINE_INVALID, der Leser sah Published first. Erst explizites Apply publizierte Second generation und die wieder lesbare Projektkennung demo. Nur lokales Dateisystem und dieses eine Unterbrechungsfenster.

### R5-B08 · P089/K06, P090/K06, P091/K06,K08, P096/K08,K11 · AC89-C, AC090-D, AC091-4, AC096-B/C/D

```bash
node scripts/build-plugin-sandbox.mjs
cat >watch.mjs <<'EOF'
import cp from 'node:child_process'
import {syncBuiltinESMExports} from 'node:module'
const orig=cp.spawn
cp.spawn=function(...args){
 const c=orig.apply(this,args)
 if(String(args[0]).endsWith('plugin-sandbox')){
   c.stderr?.once('data',d=>console.log("DIAG",String(d).split('\n')[0].slice(0,200)))
   c.once('close',(code,sig)=>console.log('EXIT',code,sig))
 }
 return c
}
syncBuiltinESMExports()
EOF
for probe in report-adapter-runtime size-budget-production remote-real-provider;do
  node --import ./watch.mjs "$C/check-pipeline-$probe.mts"
done
for probe in test-provider-registry test-suite-resolver;do
  node "$C/check-pipeline-$probe.mts"
done
for p in attempt-executor local-runtime;do
  node_modules/.bin/tsc --noEmit -p "$C/tsconfig.worker-$p.json"
done
node "$C/check-project-compiler.mts"
```

- Der Original-Launcher scheitert für die drei beobachteten Übergänge beim Öffnen von /proc/&lt;pid&gt;/task/&lt;pid&gt;/children (skills/common/plugin-runtime/foundation/isolation/sandbox.c L361–367), open task children: No such file or directory und Exit 70. Bei Reportadapter und Size-Budget auch ohne Beobachter EPIPE. Der Remote-Provider speichert completed, fachlich execution_error und blocked, null gezählte Testfälle. Der reine Abschluss ist keine Abnahme. P090 bleibt wegen fehlendem positiven Start, Store-Neustart und erneuter Abholung offen. P094/K08 nur Kontext zum Launcher, keine Wiederholung seiner Negativfälle.
- P089/K06 FINDING aufgrund desselben Originalfalls wie [R4-B7](replay-r4.md), A12-P007/K09. AC89-C verlangt ausdrücklich L185 in check-pipeline-report-adapter-runtime.mts. Buster meldete bei bestätigtem Prozessende CANCELLED mit Ursache TIMEOUT statt des geforderten TIMEOUT, auch bei 150 ms. Hier trat EPIPE bereits früher auf. Keine neue Ursache gezählt. Der separate Neustartmarker und vollständige Bereinigung bleiben nachzuweisen.
- P091 ergab in der Registry ein Paket mit zwei Providern und im Resolver zehn Knoten und zwei Links. Diese Vorstufen belegen weder gespeicherten Report noch isolierte Rechte. Der Browserstarter fand /usr/lib/chromium/chromium nicht. Kein Lauf der Endlosschleifen- und Ressourcenfälle auf ungeeignetem Host. P116/K09 bleibt zudem ohne historischen Browserpin offen.
- P096 beide tsc-Aufrufe mit allen angegebenen Includes Status 0 ohne Diagnose. Der tatsächliche Remote-Übergang blieb blockiert. check-project-compiler.mts erreichte in der Teilkopie vor dem Grant-Entzug PIPELINE_STAGE_OWNER_MISSING für kubeclaw.validate.source-preflight. Kein Fehlerurteil über die vollständige Installation. Den bestehenden Negativfall nur bei fachlich expliziter Ablehnung akzeptieren.

### R5-B09 · P136/K06 und P141/K06 · AC-136-D und AC-141-D

```bash
node --test --test-concurrency=1 "$R"/blob-read-boundary.test.mjs "$R"/{buster-fixture-control,buster-fixture-journal,buster-job-compaction,decisions-and-snapshots}.test.mts
node --test "$R"/record-fenced-read-independent.test.mjs
```

P136 PASS. 31/31 laut Node einschliesslich Eltern- und Untertests ohne Skip. Der Originaleintrag scripts/compact-buster-job.mjs war vor dem CLI-Untertest nachgeladen. Getrennte Ergebnisse für FIFO, konkurrierende Ersetzung, Ready vor Kill, accepted/teardown ohne Identitätswechsel, Commit vor/nach Prozessende, unveränderte HTTP-Quittung, null weitere freigegebene Bytes und vollständigen Snapshot nach SIGKILL. P141 im früheren Sammellauf beide Sperrtests grün, darunter SIGKILL des Halters mit anschliessender Sperrfreigabe ohne partielles Schreiben. Die Fehler der damaligen anderen Dateien wegen fehlender Schemas wurden bei P136 behoben. Weder redis-server noch Docker im lokalen Pfad, keine RDB/AOF-Migration. K06 von P141 bleibt offen.

### R5-B10 · P077/K06 und K11 · S6-R5-B02 · AC077-C und Bezug zu P142/K06

`node --test --test-concurrency=1 "$R"/repair-budget*.test.mjs "$R"/repair-identity-historical-producer.test.mjs` bestand 13/13 ohne Skip. Bei administrativer Entscheidung ein Ledger-Eintrag, 12 geprüfte Präfixe der Completion- und Reparaturfolge, beim Signal vor und nach Projektion insgesamt drei Einträge mit nur einer Autorisierung. Der Kategorienlauf prüft zwei Aufträge pro Kategorie mit je einer Referenz und unveränderte Wiedergabe. Die historische Gegenkontrolle reproduziert die Locale-Ablehnung. Diese Teilmenge trägt keine pauschale Aussage über weitere P142-Dateien.

Unabhängige Kontrolle direkt an der zusätzlichen Grenze zwischen Git und Artefakt. Die Reparatur-Fixture in tests/fixtures/repair-budget/plugin/stage.mjs L14–21 ändert die Datei und erzeugt einen Commit vor put_json. Für die Garantie einer einmaligen Quelländerung müsste der Neustart den bereits erfolgten Commit erkennen oder den Auftrag als ungewiss stoppen. Der Beobachter reicht Git unverändert durch und beendet nur den eigenen Writer nach erfolgreichem Commit. Keine Unterbrechung einer echten Pipeline.

```bash
cat >b077.mjs <<'EOF'
import fs from 'node:fs'
import cp from 'node:child_process'
import {syncBuiltinESMExports} from 'node:module'
import {budgetFixture} from './tests/verification/reliability/repair-budget-fixture.mjs'
import {runPipelineV2,recoverPipelineV2} from './skills/nova/core/execution/engine.ts'
import {runRoot} from './skills/nova/core/execution/run-root.ts'
const base=process.argv[2],id='run:r5-abort'
if(process.argv[3]==='child'){
 const {platform,definition}=JSON.parse(fs.readFileSync(base+'/input'))
 const orig=cp.execFileSync
 cp.execFileSync=function(file,args,...tail){
   const out=orig(file,args,...tail)
   if(file==='git'&&args.includes('commit')&&args.at(-1)==='Source 2') process.kill(process.pid,'SIGKILL')
   return out
 }
 syncBuiltinESMExports()
 await runPipelineV2(platform,definition,id)
}else{
 const f=budgetFixture(base,{lint:[1]})
 fs.writeFileSync(base+'/input',JSON.stringify(f))
 const result=cp.spawnSync(process.execPath,['b077.mjs',base,'child'],{timeout:12000})
 console.log(result.status,result.signal,result.error?.code,result.stderr.toString().slice(0,200))
 if(result.signal!=='SIGKILL'||result.error) throw Error('crash not observed')
 const version=()=>fs.readFileSync(f.repository+'/version.txt','utf8').trim()
 const before=version()
 for(let n=0;n<2;n++){
  try{const r=await recoverPipelineV2(f.platform,f.definition,id)
  console.log(before,version(),r.status,r.stages.get('source').repairLedger?.length,r.stages.get('source').attemptsUsed,r.stages.get('source').status)}catch(e){console.log(e.message,before,version())}
 }
 console.log(cp.execFileSync('git',['-C',f.repository,'log','--format=%s'],{encoding:'utf8'}))
}
EOF
cat >proof077.mjs <<'EOF'
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {budgetFixture} from './tests/verification/reliability/repair-budget-fixture.mjs'
import {runPipelineV2} from './skills/nova/core/execution/engine.ts'
const base=process.argv[2]
if(process.argv[3]==='control'){
 const f=budgetFixture(base,{lint:[1]})
 const r=await runPipelineV2(f.platform,f.definition,'run:r5-abort')
 console.log(r.status,r.stages.get('source').repairLedger.length,r.stages.get('source').attemptsUsed)
}
const commits=execFileSync('git',['-C',base+'/repository','log','--format=%H'],{encoding:'utf8'}).trim().split('\n').reverse()
const a=base+'/artifacts/'
const rec=JSON.parse(fs.readFileSync(a+'records/store.json')).records
for(const {payload:p} of rec){
 const h=p.digest.slice(7),b=fs.readFileSync(a+'blobs/sha256/'+h.slice(0,2)+'/'+h.slice(2))
 const v=JSON.parse(b)
 if(b.length!==p.sizeBytes||createHash('sha256').update(b).digest('hex')!==h||v.revision!==commits[v.version])throw Error('wrong blob')
 console.log(p.artifactId,v.version)
}
EOF
d=$(mktemp -d)
timeout -k 2 24 node proof077.mjs "$d" control
for repeat in 1 2;do
  d=$(mktemp -d)
  timeout -k 2 24 node b077.mjs "$d" && node proof077.mjs "$d"
done
```

| Messung | Ohne Abbruch | Beide unterbrochenen Versuche |
|---|---|---|
| Source-Versionen nach Initial | 1, 2 | 1, 2, 3 |
| Versionsdatei vor und nach Recovery | kein Crash | 2 → 3 |
| Ledger / Source-Versuche | 1 / 2 | 1 / 3 |
| Gespeicherte Source-Belege | 1, 2 | 1, 3 |
| Ergebnis | succeeded | succeeded, weiterer Recover abgelehnt mit RECOVERY_RUN_TERMINAL |

**K06 FINDING.** Eine Abbuchung führt bei Absturz zu einer zweiten Git-Änderung für dieselbe fachliche Reparatur. Es gibt keinen Beleg der Version 2 im unterbrochenen Lauf. Der Effekt ist für diese Fixture belegt. Keine Verallgemeinerung auf alle Produktadapter oder Behauptung einer doppelten Ledgerbuchung. Bei Übernahme zuerst Repositoryzustand und Versuchs-ID abgleichen. **K11 PASS für die Persistenz und Neubuchungsprüfung.** Alle sechs jeweils tatsächlich gespeicherten Referenzen pro Lauf waren nach Prozessende im Originalstore mit richtiger Länge, SHA-256 und Revision des jeweiligen Commits lesbar. Keine zusätzliche Abbuchung. Das bestätigt keine atomare Kopplung von Git und Store.

### R5-B11 · P143/K06 · AC-143-E · Vorschlag PASS

`node --test --test-concurrency=1 "$R"/review-cache-{legacy-prefix,native-profile}.test.mjs`. Vorprobe mit zwei exakt passenden Namen 2/2. Ungefiltert 25/25, null Skips. Vier Versionen × Lesen und Schreiben × requested, accepted und completed mit abruptem Ende. Die ursprünglichen Präfixe bleiben unverändert, accepted ohne Quittung ergibt EFFECT_RECOVERY_RECEIPT_UNAVAILABLE. Der v4-Executor meldet nativeModel=false, drei Versuche, eine Erzeugung und zwei erhaltene Referenzen bei en/tr/sv. Das ist eine deterministische Regression ohne Modellaufruf. P143/K03 bleibt getrennt offen, weil die aktuelle Lesbarkeit der archivierten Bytes die historische Baumzuordnung nicht nachweist.

### R5-B12 · P134/K06,K08 · AC134-D · Teilbeleg

`timeout -k 2 180 node --test --test-concurrency=1 "$R"/adapter-*.test.m* "$R"/admin-repair.test.mjs` mit neun Dateien. 26 bestandene Einträge, neun Fehler und ein abgebrochener Eintrag laut Node. Der externe Schutz beendete die Gruppe mit 124. Echte Loopback-Proben zeigen unter anderem ein unverändertes Journal nach ungewisser Zustellung, keine Wiederzustellung nach HTTP-Fehler und genau eine Wirkung konkurrierender Autoren. Sieben Cleanup-Fälle scheitern in der Teilkopie am fehlenden Provider kubeclaw.pipeline-review:evidence. Zwei Admin-Fälle scheitern am fehlenden tests/fixtures/admin-repair/source-plugin nach lokalem Serverstart. Nachlieferung via GitHub wegen API-Ratenlimit 403 nicht vollständig möglich. Keine automatische Wiederholung mit Parallelität zwei, solange die Quellen fehlen. Beide Bewertungen bleiben offen. Verbesserung für den Testaufbau wäre eine Bereinigung bereits beim Fehlschlag des Fixture-Aufbaus. Kein Befund über das vollständige D-System.


## R5-C9 · Ausführbarkeit und Teilbelege

A22-P005 K08, AC-005-1/5. Mit TypeScript 6.0.3 führt `node scripts/check-capability-vocabulary-drift-mutations.mjs` zum echten ENOENT L11 für docs/blueprint/AP09-acceptance-fixtures.json. Auch das Sollinventar an D enthält diese Datei nicht. Der AC-005-5-Tabellenvergleich bleibt gültig. Vor einer Reaktivierung eine gültige Baseline samt Besitzer benennen, die fehlende Matrix nicht aus dem zu testenden Code nachbauen.

A22-P049 K10, AC02 und AC-A22-P049-04. Die fehlenden Eingaben docker/buster-runtime-entrypoint.sh und charts/kubeclaw/templates/deployment.yaml der Teilkopie aus D ergänzt. Breitere Auswahl mit Filter annotation je 20 Tests, neun bestanden, zehn gescheitert und einer ausgelassen. Unter anderem fehlt der Teilkopie ops/pod/bootstrap.py. Nur zur Trennung der Interpreterfrage zusätzlich die drei zuständigen Fälle unter beiden vorhandenen Versionen ausgeführt.

```sh
for p in "$(dirname "$(command -v python3)")" /usr/bin;do PATH=$p:$PATH timeout -k 2 45 node --test --test-name-pattern='^native Python annotation capability|^native eager/lazy annotations|^native Python 3.14 lazy' scripts/tests/python-environment-discovery.test.mjs;done
```

3.12.16 und 3.13.5 jeweils zwei bestanden und einer explizit übersprungen. ANNOTATION_DEFINITION_REAL wurde gelesen. annotationlib in beiden Fällen false. Exit 0 reicht für die Abnahme der Lazy-Semantik nicht. Erst mit echtem 3.14-Interpreter die zweite Auswahl prüfen.

**Gemeinsame Voraussetzungen aus C1–C9.** A22-P009 K09, P042 K03, P100 K09, P007/P013/P023/P031 K09 und P093 K08. `command -v go helm docker psql`, `go version`, `bash --version`, `uv python list --only-installed` und `npm cache ls` im lokalen Linux. /usr/bin/go gibt „Go: Unknown option: version“ aus, kein bestätigter Go-Compiler. Helm, Docker und psql fehlen in PATH, Bash 5.2.37 vorhanden. Keine passenden lokalen Helm-Archive für die genannten Profile bestätigt. Kein Schluss auf Laufzeit, Berechtigung oder die Abwesenheit eines Tools auf anderen Hosts. Die lokale API-Discovery in C4 scheitert noch vor der vollständigen Graphbildung. Das verhindert auch eine belastbare Messung der produktgleichen Inventarkopien in P023. Kein Feldtest von Containerd, keine Aktivierung einer Plattform. Bei P093 und P094 kam der Launcher-Build mit cc 14.2.0 zustande. Der Pfad /proc/<eigene PID>/task/<eigene PID>/children ist lokal nicht vorhanden, siehe auch B08. Damit ist eine isolierte Linux-Kopie noch keine Kernelabnahme.

**Kontrollbelege zur Abnahmehoheit.** Unabhängige Prüfung zu T01-A22-P107-F01 und T08-A22-P094-F02 unter Node 24.24.0, kein erneuter Modellaufruf. P107 L170–216 je zweimal mit derselben serialisierten Antwort, P094 L194 mit eigenen Kindern. Originalbefunde bleiben von den 99 Schlüsseln getrennt.

```sh
# In einer neuen Kopie ohne test.json
node --input-type=module <<'JS'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
const text = path=>fs.readFileSync('tests/verification/'+path,'utf8').split('\n')
const src=text('e2e/check-real-e2e-capabilities.mjs').slice(169,216).join('\n')
const {readReusedCapabilityProbeResult:read}=await import('data:text/javascript;base64,'+Buffer.from(src).toString('base64'))
const good={ok:true,checks:[{ok:true}]},bad={ok:true,checks:[{ok:false}]}
for(const v of [good,bad,{...bad,failures:[]},{ok:true,checks:[]},{...good,mode:'fast'},{ok:false,checks:[{ok:true}],failures:[]}]) {
const a=()=>read({REAL_E2E_MODE:'full',REAL_E2E_CAPABILITY_PROBE_RESULT_JSON:JSON.stringify(v)})
assert.deepEqual(a(),a());console.log(JSON.stringify(v),a().ok)
}
const raw=text('contracts/check-project-compiler.mts')[193]
const probe=new Function("assert","fs","rejected","output",raw.slice(raw.indexOf("assert.notEqual")))
for(const [stmt,marker] of [['process.exit(1)',false],['process.exit(0)',false],['setTimeout(()=>{},3000)',false],['process.exit(1)',true]]){
if(marker) fs.writeFileSync("test.json","{}")
const r=spawnSync(process.execPath,['-e',stmt],{timeout:250,killSignal:'SIGTERM'})
let pass=true
try{probe(assert,fs,r,"test.json")}catch(e){if(e.code!=='ERR_ASSERTION')throw e;pass=false}
console.log(r.status,r.signal,r.error?.code,marker,pass)
fs.rmSync("test.json",{force:true})
}
JS
```

P107 nimmt bei ok=true einen negativen Einzelcheck zusammen mit leerem failures an, auch eine leere Checkliste. Ohne failures wird der negative Check abgelehnt. P094 akzeptiert neben Exit 1 ohne Datei auch ETIMEDOUT mit status null ohne Datei. Exit 0 oder Exit 1 mit bestehender Datei werden verworfen. Die Gegenbeispiele sind reproduzierbare Regressionseingaben. Ein fachlich erwarteter Negativfall braucht den erwarteten Fehler und eine vollständig ausgeführte Prüfung.
