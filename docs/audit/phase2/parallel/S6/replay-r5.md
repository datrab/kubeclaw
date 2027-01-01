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
