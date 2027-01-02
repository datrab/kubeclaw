# T05 · Wiederanlauf und Nachweis der Wirkung

Auftragsbasis f0c1c4f74045ee3a5eb5708f36b1b0ce6ff1f94a, leerer T05-Pfad, D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Keine Starts der Pipeline. Lokal L nur an Wegwerfkopien, K ohne freigegebenes Controller- oder Speicherlabor, B nur vorhandene Belege. Kontrolllauf, Störprobe und Rückprüfung getrennt vergeben. Die Hauptprüfung umfasst u.a. beide folgenden lokalen Dateipfade.

## E18 · Journal und Blobstore

D mit lokalen Workspace-Links aus package-lock.json. npm ci --offline scheiterte an zod. Nur ajv 8.20.0, ajv-formats 3.0.1 und vier transitive Abhängigkeiten über Lock-URLs geladen, vor Entpacken SHA512 gegen Lock geprüft. Node 24.24.0, timeout 15 node test05.mjs in D-Kopie, temporärer Bestand im finally entfernt. Für eine Wiederholung den folgenden Prüftreiber als test05.mjs in einer frischen D-Kopie mit aufgelösten Workspaces speichern.

- AC04-B erweitert bis zum Dateisystem. Frische Hülle und zweiter Aufruf ohne Neuanlage. [] (65 Byte) und das ungültige [,] (66 Byte) beide discarded=true, 0 Records, Datei weg. Beim zweiten Öffnen discarded=false, 0 Byte. Bei [{}{}] und [{}] bleibt die Datei mit BUSTER_LEGACY_RECORD_INVALID, bei [x] mit BUSTER_LEGACY_ENVELOPE_INVALID auch im zweiten Versuch erhalten. Entgegen dem versprochenen Veto ist eine fehlerhafte Hülle löschbar. Kein Beleg für den Verlust eines gültigen Datensatzes in dieser Probe.
- AC07-B vom Write bis zum unabhängigen Journal und erneuten Read. Kleine Kontrolle einmal bestätigt und 1 Byte zurückgelesen. In getrennter Wurzel bei 4096 Byte und zwei Slots dreimal DURABLE_BLOB_STORE_LIMIT_EXCEEDED für k, k, k2. Nach erneutem Öffnen 1, 1, 2 Records. Zahl 1 scheitert mit DURABLE_RECORD_STORE_FULL, 0 von 4 quittiert. Gleicher Schlüssel k mit 8192 Byte Limit als gesonderte Kapazitätskontrolle liefert lesbare 4098 Byte bei weiter zwei Records. Idempotenten Nachtrag erhalten. Vorab unzulässige Grösse darf den Folgeauftrag nicht blockieren.

~~~js
import fs from 'node:fs'
import {discardLegacyJournal} from './skills/buster/engine/test-gates/discard-legacy-journal.ts'
import {activate} from './skills/common/plugins/artifact-store/src/adapter.ts'
import {PORTABLE_JSON_ENCODING as encoding} from '@kubeclaw/plugin-sdk'
const root=fs.mkdtempSync('/tmp/t05-j-')
try{
for(const list of ['[]','[,]','[{}{}]','[{}]','[x]']){
const f=root+'/records/store.json'
fs.mkdirSync(root+'/records',{recursive:true})
fs.writeFileSync(f,'{"records":'+list+',"schemaVersion":"pipeline-durable-record-store.v1"}')
const run=()=>discardLegacyJournal(root,{maximumRecordBytes:4096,maximumBytes:8192,maximumRecords:2},'2027-01-01T00:00:00Z').catch(e=>e.message)
console.log(list,await run(),fs.existsSync(f),await run())
}
for(const [dir,keys] of [['control',['small']],['full',['k','k','k2','small','k']]]){
const artifactRoot=root+'/'+dir
for(const [i,idempotencyKey] of keys.entries()){
const a=activate({config:{artifactRoot,maximumRecords:2,maximumStoreBytes:i===4?8192:4096}})
await a.ready()
const invoke=(operation,capability,payload)=>a.invoke({signal:new AbortController().signal,fence:{assertCurrent(){}},request:{attempt:{runId:'t05',stageId:'s',attemptId:'a',attemptNumber:1},requestId:'t05',idempotencyKey,operation,capability,resource:{canonicalId:'data'},payload:{namespace:'ns',...payload}}})
try{
const {artifact}=await invoke('put_json','artifacts.write',{mediaType:'application/json',value:idempotencyKey==='small'?1:'x'.repeat(4096),checkpoint:true,encoding})
console.log(dir,idempotencyKey,(await invoke('get_json_bytes','artifacts.read',{reference:artifact,digest:artifact.digest})).sizeBytes)
}catch(e){console.log(dir,idempotencyKey,e.message)}
console.log(JSON.parse(fs.readFileSync(artifactRoot+'/records/store.json')).records.length)
await a.shutdown()
}
}
}finally{fs.rmSync(root,{recursive:true})}
~~~
## T05 · Kontrollproben und Messgrenzen

D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Alle Pfade relativ zu D. Git-Blobs mit git hash-object abgeglichen. Eigene lokale Testdaten, kein Clusterzugriff und keine externen Zustellungen.

### E18 · Kontroll- und Gegenlauf

Im Modus L war die isolierte Dateiprobe möglich. Node 24.24.0, Workspace-Links aus package-lock.json. Die unveränderte Suite mit timeout 30s node --test tests/verification/reliability/buster-run-retention.test.mts kam nach anfänglich fehlendem ajv bis zur fehlenden Browserabhängigkeit @axe-core/playwright, keine Testassertion erreicht. Daher Komponentenschnitt. Buster-Verzeichnis skills/buster/engine/test-gates, Nova-Verzeichnis skills/nova/core/test-gates. D-Store in einer eigenen temporären Datei mit sed -n '1,2p;6,33p;49,402p' remote-plan-service.ts > t05-store.ts extrahiert, ohne Runner- und Browserimporte. Storeklasse vollständig unverändert, Blob der Quelle 59168adf090e64f43ce5e52a96ff14af3c02d08b. Unveränderte run-retention.ts:64–161 (0d9f5809e24bcf81b4d035d23d9064fde76705d8), run-records.ts:17–33 (6c9276286b760fe391687cb88fbd70bb21f15e1d), remote-result-import.ts:105–111,155–163,220–261 (3856e24aa2626024c78c81528bdd54946ce6a341). Eigene Tests neben dem D-Test buster-run-retention.test.mts (06676b786540304b63297ceb9df94f84e89a6da8) mit dessen Fixture Z1–23 und Storeimport Z10 auf t05-store.ts. Lokale AJV-Version 8.20.0 mit ajv-formats 3.0.1 und transitiven Versionen gemäss Lockfile. Messungen mit synchroner Testuhr für die Fristen und echten Dateien. Direkter lokaler Transport, kein Server, Agent, Provider oder Modell. Fixture simuliert completed, kein durchgelaufener Testauftrag.

timeout 60s node --test tests/verification/reliability/t05l.mts · Exit 0, 2/2 Prüfassertionsgruppen, 13.880 s. E18-T05-L2 (retain_days=2) und E18-T05-L14 (Standard delete_after_delivery) getrennt. Erwartung aus docs/runtime/buster-run-retention.md:30–36 für unbestätigt jeweils 14 Tage. Je drei gleich alte done-Aufträge T05-L{2,14}{a,b,c}. Nur a vorab über NovaRemoteGateImporter.import mit FileNovaGateImportStore, direkter Resultatabruf über FileBusterPlanJobStore.result, ACK an acknowledge. c ist in protectedJobs. Jeweils bei +1 ms, Tag 2 und 14 je −1/0/+1 ms collectRetention mit neuer Storeinstanz über denselben Dateien. Unabhängig runtime- und jobs-Verzeichnis sowie header und Nova-Graph lesen.

- L2 hält a und b bis Tag 2 −1 ms, löscht beide exakt an Tag 2. L14 löscht a bei +1 ms und b exakt Tag 14. Bei b beidseits deletedAt gesetzt und keine Zustellzeit, beide Verzeichnisse weg. c durchgehend vorhanden. Je sieben Sammlungen, zwei Joblöschungen, null held. Schutz filtert vor held. Im Standard verschwindet a aus dem Header bei Tag 14 +1 ms.
- Je zum exakten Löschzeitpunkt von b nach Neuöffnung scheitert dessen Erstimport an BUSTER_REMOTE_DATA_EXPIRED (remote-plan-service.ts:385–387). a liefert beim Replay passed. Pro Profil zwei Resultataufrufe, zwei ACK-Aufrufe nur für a, genau ein gespeicherter Nova-Graph. Keine Behauptung realer Zustellung. L2 ist ein FINDING gegen die pauschalen 14 Tage. L14 bestätigt die Standardgrenze. Verlust vor Erstimport und Wiederholung nach belegtem Import getrennt bewerten.
- Frühere Vorproben mit Dateimarkern sowie C/R mit abweichenden transitiven Bibliotheken nicht als zusätzliche Wirkungen gezählt. C14 las nach Quittungsablauf bei Tag 14 +1 ms auf einem leeren Header und brach deshalb im Testgerüst ab. L vergleicht den Replay vor Ablauf, prüft das Verschwinden danach gesondert. Testdaten per t.after entfernt.

### Weitere Eintrittsgrenzen

E15 · K BLOCKED. skills/nova/plugins/demo-handoff/src/ready.ts:4–10 verlangt Übergabe vor Artefakt. adapter.ts:27–41,49–58 (2aad57f2f6256bdcd9bbded33bc8c870e07f208b) liest Intent und vergleicht Body. Nur Erstanlage darf senden. Bei bereits gespeichertem Intent ist /status vorgesehen, auch nach Abbruch vor POST. controller-client.ts:20–40 prüft Antwortbindung. cmd/buster-namespace-controller/demo-readiness.go:177–202,210–237,256–280 (07eaf36881de13d0ab38484b9c8df7595c3de714) prüft UID und Bereitschaft, patcht mit resourceVersion und liest erneut. Antwort enthält keine eigene Generation, die gespeicherte exposureGeneration ist am Objekt zu prüfen. Ohne Testcontroller und unabhängiges Lease-Protokoll keine Aussage über Patchzahl oder Wiederaufnahme.

E16 · K BLOCKED. charts/kubeclaw/templates/deployment.yaml:13–15 übernimmt replicaCount. Recreate allein begrenzt keine explizite Sollzahl. gitops/platform/bootstrap/registry-local.yaml:14–15 wählt gitops/platform/registry-local/resources.yaml:1–36 mit registry:2 ohne Datenvolume. Registry nach Ersatz über Manifest und Pull-Digest prüfen, alte Instanz bis zum Abgleich halten. Für PostgreSQL bzw. Redis wählen gitops/platform/bootstrap/{postgresql,redis}.yaml:15–21 die Charts 18.11.3 bzw. 28.1.0, gitops/platform/values/postgresql.yaml:16–18 1Gi und redis.yaml:12–14 2Gi. Je separat aus S0 auf leeres Ziel, SQL-Schlüssel und Prüfsummen bzw. Redis-Schlüssel, Inhalt und Restlaufzeit nach Neustart lesen, bei Abweichung alten Stand vor erneuter Schreibfreigabe wählen. Prism-Archiv charts/prism/files/prism-backup.sh:67–75,99–134,169 erzeugt und prüft temporäre Gruppe vor Umbenennung. Frische Datenbank und Objektkopie gegen S0 lesen, unvollständiges S1 isolieren und auf letzte vollständige Gruppe zurückgehen. Kein Testvolume, kein Restoreerfolg.

E19 · B BLOCKED. Repository-Bindung skills/nova/project/compiler.ts:70–71,162–166 setzt Mergeziel aus Eingabe. Zwei Ziele bleiben unbelegt. skills/buster/plugins/security-providers/src/headers.js:99–102 bindet Origin und ruft Capability, kein Nachweis des Empfängers. tests/verification/contracts/check-provider-semantics-remediation.mts:53–64 verlangt bei Ablehnung null Kontakt, kein erlaubter Einzelnachweis darin. tests/verification/e2e/nova-http-production-preflight.mts:139–160 prüft gewählte URL und Run. tests/verification/live/worker-trust-cluster-e2e.sh:36–57,77–83 trennt Proxylesen und direkte Ablehnung. Keiner dieser Testtexte ist ein zusammengehöriges Originalbelegpaar.

E20 · B BLOCKED für Zustellmatrix. skills/nova/core/telemetry/observer-delivery.ts:25–37 trennt Zustellschlüssel und Ausführungsversuch. skills/common/plugins/operator-messaging/src/adapter.ts:29–32,39–63,87–90 sperrt fehlendes Ziel und liest bei JSON mit receiptEndpoint vor POST den Zustand. receiver.ts:5–20 prüft ID und Digest. Generische 2xx-Antwort kann ohne messageId angenommen werden. Zustellung, Empfänger-ACK und Sichtbarkeit sind getrennt. Statischer FINDING-Pfad skills/nova/core/telemetry/observers.ts:85–90,100–106 schreibt failed, wertet leeren Fehlertext falsch aus und kann den Cursor fortschreiben. Keine Livequittung.

E21 · B BLOCKED für Rollen- und Tracevergleich. skills/common/plugins/openclaw-agent-observer/src/hook-normalizers.ts:75,141–153 kann Run-ID und zusätzliche Rohfelder übernehmen. index.ts:230–234 (f4a76971bb6b904045bf6f6c1ed05a694d1c5f27) unterdrückt Wiederholung per Schlüssel. Warnung mit Komponente und Sammelcode, ohne eigenes Run-, Attempt- oder Trace-Feld. Zwei gleiche Warnungen sind so nicht einzeln der Ursache zuzuordnen. Kein Rollenbeweis oder Nachweis tatsächlichen Datenabflusses.

### E18 · Q5-B01, R16 und R19

timeout 90s node --test tests/verification/reliability/t05q.mts · Exit 0, 4/4, 19.462 s. Derselbe D-Komponentenschnitt, getrennte temporäre Verzeichnisse.

- T05-Q16-control, -lost, -lost404. skills/nova/core/test-gates/dispatch-operation.ts:18–54 (049ee22f09bddbed82e000694616e8707807d317) mit FileNovaRemotePlanStore (remote-dispatch-store.ts:16–51, aa1d7b9470a6a541cfb5254cb37fbf563b568dcb), 15 s, Poll 2 ms, Cleanup 500 ms. Transportdouble meldet anfänglich 404. submit ruft den echten FileBusterPlanJobStore.accept auf (remote-plan-service.ts:139–156), persistiert bei accepted das Fixtureergebnis über running und complete und liest aus neuer Storeinstanz completed zurück. Erst danach bei lost und lost404 einmal retryable Fehler. Nur lost404 simuliert einmal 404 trotz weiterhin vorhandener Headerdatei. Je Statusaufrufe / Submitaufrufe / Zustandsübergänge zu running / Endheader ergaben sich 1/1/1/1, 2/1/1/1 und 2/2/1/1. Job-ID und requestDigest bei jedem Submit und im Endstatus completed geprüft. Doppeltes Submit ist beobachtet, doppelte Jobwirkung in dieser Probe widerlegt. Kein Nachweis realer HTTP- oder Worker-Einmaligkeit.
- T05-Q19 mit Artefakt aus Fixture Z48–51. Direkter Resultatabruf, synthetische Belegbytes, echter ACK nach Rücklesen des Graphen, erste Antwort danach verloren. Beleg im importierten blobs/sha256-Baum auf Bytegleichheit geprüft und umbenannt. Neuöffnung und Replay bricht mit DURABLE_BLOB_NOT_FOUND ab, weiterhin ein Resultataufruf, ein ACK, ein sichtbarer Graph. Originalbytes zurückbenannt, erneut geöffnet und Replay passed, zwei ACK-Aufrufe, ein Resultataufruf, ein Graph. readExecutionGraphs allein bestätigt daher keine aktuelle Vollständigkeit.
- T05-QB02U mit timeout 60s node --test tests/verification/reliability/t05fullu.mts, Exit 0, 1/1, 8.526 s. Fixture wie Q19 mit durchgehend maximumRecords=2. Nach dem ersten Graphnachweis den ersten ACK-Versuch im lokalen Transport vor Buster abbrechen. Zwei weitere Jobs nacheinander abschliessen, bestätigen und sammeln, bis beide Receiptplätze belegt sind. Ein Header verbleibt. Nach Wiederöffnung liefert Replay BUSTER_DELIVERY_RECEIPT_CAPACITY_EXCEEDED, Hauptjob ohne deliveredAt. Nova completed liefert weiterhin passed, ein Graph, ein Resultatabruf, zwei ACK-Versuche für den Hauptjob, keine wirksame Bestätigung. Speicherkapazitätsfehler im Store erkennbar, Die separate HTTP-Abbildung folgt in T05-F-14full. Vorprobe mit nur bei Wiederöffnung verkleinertem Limit nicht als eigene Wirkung gewertet.
### E18 · AC-Q5-R20 und Q6-D18 unter Prozess- und Antwortverlust

Lokale D-Probe mit Node 24.24.0 und flock. D-Workspace-Links und 83 über die Lockdatei abgeglichene externe Abhängigkeiten (integrity), keine Änderung an Produktmodulen. Der erste Einstieg in den Bestandstest scheiterte beim Laden von Ajv, js-yaml, ws und anschliessend @axe-core/playwright. Ein zweiter Vollbaum scheiterte am freien Speicher. Die ausgewertete Probe nutzt den ersten vollständigen Produktbaum mit gezielter Installation. Der vorherige Ausschnitt des Stores ist kein Freigabebeleg.

Aus tests/verification/reliability/buster-run-retention.test.mts:1–23 Fixture mit abgeschlossenem synthetischem Auftrag und separatem Wurzelverzeichnis je Versuch. Dessen Ergebnis im B-Lauf ergänzt um einen echten Blob test.log mit SHA-256 und 18 Byte (synthetic evidence). Ab dem gespeicherten Zustand unveränderte FileBusterPlanJobStore, BusterRemotePlanService, Loopback-HTTP-Server, HttpRemotePlanTransport, NovaRemoteGateImporter und FileNovaGateImportStore. Zeitbasis 2026-11-10 UTC, 2 = retain_days 2, 14 = Standard. Vor Frist −1 ms null fällige Jobs. Bei Neustart Server schliessen, dieselben Wurzeln erneut öffnen, Receipt, beide Verzeichnisse und readExecutionGraphs vor Wiederholung lesen. Pro Test genau ein synthetischer Abschluss, keine gestarteten Provider, Modelle oder externen Ziele. Keine Aussage zu Deployment, Pod-Neustart, SPIFFE oder verspäteter externer Wirkung. Test-Roots nachher entfernt. Befehle im Verzeichnis tests/verification/reliability der Wegwerfkopie.

- `timeout 90s node --test t05-final.mts` (6 Proben, 20,46 s). T05-S-2unconfirmed und T05-S-14unconfirmed ohne Blobreferenz unterbrechen fs.promises.rm durch T05_STOP am ersten Aufruf nach lesbarer purgeRequestedAt. Job und Runtime vor Wiederaufnahme beide vorhanden, deliveredAt und deletedAt null. Je eine Löschung bei +1 ms. Nova erhält NOVA_REMOTE_RESULT_HTTP_410, null Graphen und ACKs. Folge-Sweep +2 ms null Löschungen. Ergänzend separater Prozessabbruch am gleichen Punkt im isolierten Sweep (`timeout 15s node probe.mts`, Kind Exit 62 nach Receipt, vor rm). Beide Fristen zeigen S1 vor Wiederaufnahme und ENOENT danach. Im Prozessversuch nur Header und Marker, keine Importaussage.
- `timeout 90s node --test t05-blob.mts` (6 Proben, 29,54 s). T05-B-2first und T05-B-14first gelangen zweimal zu passed, je ein Ergebnis-GET und Beleg-GET, zwei bestätigte ACK-POSTs und ein Graph. T05-B-2pre und T05-B-14pre trennen am Ergebnis-GET vor writeHead(200) bei noch fehlender Quittung den Socket. NOVA_REMOTE_RESULT_NETWORK_ERROR, anschliessend beide Wurzeln an der Frist gelöscht, nach Öffnen bei +1 ms NOVA_REMOTE_RESULT_HTTP_410. Je zwei Ergebnis-GETs, kein Blobabruf, kein POST, kein Graph. Fehlende Bytes werden erkannt. Tag 2 widerspricht der dokumentierten Frist für unbestätigte Daten in docs/runtime/buster-run-retention.md:30–36. Tag 14 ist dokumentiert und bleibt ein Verlustrisiko.
- T05-B-2drop und T05-B-14drop trennen erst nach dauerhaftem ACK beim Schreiben der 200-Antwort auf /delivered. Vor Verbindungsabbruch ist der gespeicherte deliveredAt-Wert geprüft. NOVA_REMOTE_DELIVERY_NETWORK_ERROR trotz gespeicherter Wirkung. Tag 2 löscht erst bei Fälligkeit, Standard sofort bei Bestätigung. Nach Öffnen je passed, ein Graph, ein Ergebnis-GET, ein Blob-GET, zwei POSTs insgesamt mit unverändertem deliveredAt. Kein zweiter Import. Q5-R20 damit lokal über echte Quittung geprüft. Der Bestandstest mit Fehler vor Aufruf von acknowledge allein hätte diese Aussage nicht getragen.

Quellen unter skills/buster/engine/test-gates/ sind remote-plan-service.ts:209–220,385–398,642–666, run-retention.ts:64–158, remote-plan-http.ts:140–161,180–189 und remote-plan-compaction.ts (readJobArtifact). Unter skills/nova/core/test-gates/ sind es remote-dispatch.ts:178–218 und remote-result-import.ts:222–261. Beim Fehler Auftrag und Versuch über denselben jobId und beide Digests zum Receipt und importierten Graph zurückverfolgen. Der HTTP-Code allein unterscheidet den lokal gesicherten Import nicht von einer fehlenden Übernahme.

**Rückprobe Q5-R20 vor und nach Löschung.** `timeout 90s node --test t05-replay.mts`, 21,49 s. T05-R-2drop bestätigt den verlorenen ACK-Rückweg separat vor Ablauf. Nach dem Wiederöffnen beide Verzeichnisse vorhanden, ACK dauerhaft, deletedAt null, ein Graph. Wiederholung vor Frist passed. Beim Erreichen der Frist mit gesetztem Schutz keine Löschung, ohne Schutz genau eine. Nach zweitem Öffnen wieder passed. Insgesamt drei ACK-POSTs, je ein GET für Ergebnis und Blob, derselbe deliveredAt und weiterhin ein Graph. Nächster Sweep null. Die Schutzmenge wird direkt im Store gesetzt. Ein tatsächlich arbeitender Pod ist damit nicht überprüft.

**Abbruch zwischen den Verzeichnissen.** Zwei weitere Proben des obigen Befehls scheiterten an meiner Prognose HTTP 500. T05-R-2mid und T05-R-14mid lassen das erste rm zu und brechen unmittelbar vor dem zweiten ab. Nach Öffnen ist nur das Jobverzeichnis vorhanden. Der Import vor erneutem Sweep liefert NOVA_REMOTE_EVIDENCE_HTTP_400. Das Original bildet den fehlenden Dateipfad aus remote-plan-compaction.ts:138 ff. über remote-plan-http.ts:180–189 auf den generischen Clientfehler ab. Der Befund erschwert die Unterscheidung zwischen fehlerhafter Anfrage und unterbrochener Sammlung. Keine Bestätigung eines erfolgreichen Imports. Die beiden fehlgeschlagenen Erwartungen bleiben erhalten.

Getrennter Ablauf `timeout 90s node --test t05-recover.mts`. T05-W-2mid und T05-W-14mid öffnen nach demselben Abbruch, lesen beide Pfade, null Graphen und Receipt ohne ACK oder deletedAt. Erst die Sammlung wiederaufnehmen, dann importieren. Je eine abgeschlossene Löschung bei +1 ms, NOVA_REMOTE_RESULT_HTTP_410, je ein Ergebnis-GET, keine Blob-GETs, keine POSTs und null Graphen. Erneute Sammlung +2 ms ohne weitere Löschung. Der Neubau sollte einen unterbrochenen Löschvorgang unter derselben fachlichen Identität als Ursache ausweisen und unbestätigte Daten gegen Fristablauf schützen.

**AC-Q5-A12-P010-B02 · Zwei unabhängige Kapazitätsgrenzen.** `timeout 90s node --test t05-capacity.mts` (20,11 s) beschränkt bei T05-C-2drop die Nova-Importablage auf einen Datensatz. Am ersten Tag geht nach Speicherung die ACK-Antwort verloren. Nach Öffnen ist completed bereits passed. Wiederholung ergibt passed, ein Graph, zwei ACK-POSTs, je ein Ergebnis- und Beleg-GET. Der zweite Auftrag scheitert nach dem Abruf an DURABLE_RECORD_STORE_FULL (skills/common/plugin-runtime/foundation/observability/durable-records.ts:93–107), sein Buster-Job bleibt erhalten, kein zweites Receipt.

`timeout 90s node --test t05-full.mts` (11,00 s) belegt in T05-F-14full am ersten Tag beide Buster-Quittungsplätze durch zwei vorab bestätigte Hilfsjobs bei bereits angenommenem Prüfjob. Beide Hilfsjobs gelöscht, ihre Receipts erhalten. Nach Import und auch nach erneutem Öffnen NOVA_REMOTE_DELIVERY_HTTP_400, dabei ein Nova-Graph und completed passed. Zwei POSTs, nur je ein Ergebnis- und Beleg-GET. Die beiden Belege bleiben, kein Receipt für den Prüfjob, beide Verzeichnisse vorhanden. Gesonderte direkte ACK-Gegenprobe zeigt BUSTER_DELIVERY_RECEIPT_CAPACITY_EXCEEDED (run-retention.ts:77). HTTP 400 verliert die konkrete Ursache. Die verifizierte Übernahme muss unabhängig von offenem ACK und dessen temporärer Speicherblockade erkennbar bleiben.

**Bestandstests.** Nach Installation im Wurzelverzeichnis von D `timeout 90s node --test tests/verification/reliability/buster-run-retention.test.mts` 11/11 bestanden in 32,52 s. `timeout 90s node tests/verification/contracts/check-pipeline-remote-result-import.mts` meldete sieben Entscheidungen und verified-before-import. Eine frühere Ausführung mit 12 s Fenster war nicht auswertbar. Die HTTP-Proben nutzen Loopback und eine synthetische Testidentität.

## E15 · Wann die Reservierung den Wiederanlauf blockiert

Go 1.24.6 (go.mod 1.22, Systemprogramm go war kein Go-Compiler, Archiv gegen go.dev-Prüfsumme verifiziert). In D-Wegwerfkopie mit GOMAXPROCS=3 GOPROXY=off zuerst `go test ./cmd/buster-namespace-controller -run 'Exposure|OpsMCP|Takeover' -v` sieben Haupttests erfolgreich. Besitzerwechsel, veralteter Schreiber und gebundene Ops-Rollen als Gegenkontrollen. Dann `timeout 150 ./go/bin/go test ./cmd/buster-namespace-controller -run '^TestT05$' -v` mit zusätzlicher Datei t05_test.go im Paket. Die Testausgabe meldet fünf beendete Teilproben. Fachlich massgeblich sind der simulierte Empfänger und der wieder gelesene Status. UID lease-uid und Generation 7 bleiben gleich. Ready wird im Erfolgszweig als synthetischer Abschlusspatch gesetzt, kein TLS- oder Diensttest.

| T05 | Runden | Ingress-POST | Objekte | Letzter Stand |
|---|---:|---:|---:|---|
| ok | 1 | 1 | 1 | v3 Ready |
| beforePatch | 2 | 1 | 1 | Nach 503 ohne Reservierung v1, dann v3 Ready |
| afterPatch | 3 | 0 | 0 | v2 Reconciling |
| noWrite | 3 | 1 | 0 | v2 Reconciling |
| afterWrite | 3 | 1 | 1 | v2 Reconciling |

In den letzten drei Fällen zweimal DEMO_READY_EXPOSURE_OPERATION_UNRESOLVED nach frischem GET. Persistierter Claim ohne lokalen Schlüssel stoppt weitere Mutationen. Das schützt vor einem blinden zweiten POST, löst die Ungewissheit aber auch bei vorhandenem Objekt nicht auf. AC16-B sah zusätzlich Failed beim übergeordneten Reconcile. Hier wurde nur die Reservierung bis zum Ingress geprüft. Im K-Labor zuerst UID, Generation, Besitzer, Route und Wirkungszähler lesen, dann passenden Abschluss oder nachweislich fehlende Wirkung zulassen. Fehlendes Testergebnis für den Nova-Intent vor Versand, TLS, Ablaufzeit und Push bleibt separat offen.

~~~go
package main

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)
func TestT05(t *testing.T){
 for _,mode:=range []string{"ok","beforePatch","afterPatch","noWrite","afterWrite"}{
 t.Run(mode,func(t *testing.T){
	ctrl := testController(t)
	item := &lease{Metadata: metadata{Name: "lease", UID: "lease-uid", Generation: 7,
		Annotations: map[string]string{exposureOwnerAnnotation: "attempt-owner"}}, Spec: map[string]interface{}{
		"purpose": "final-preview", "namespaceName": "test-one", "serviceName": "web", "servicePort": 80,
		"exposure": map[string]interface{}{"provider": "tailscale-ingress", "serviceName": "web", "servicePort": 80, "hostname": "preview", "path": "/new"},
	}}
 var ingress map[string]interface{}
 posts,patch:=0,0
 server:=httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter,r *http.Request){
 if r.Method=="PATCH" && r.URL.Path==ctrl.statusPath("lease"){
 patch++
 if patch==1 && strings.HasSuffix(mode,"Patch"){
 if mode=="afterPatch"{serveVersionedLease(t,ctrl,item,httptest.NewRecorder(),r)}
 w.WriteHeader(503);return
 }}
 if serveVersionedLease(t,ctrl,item,w,r){return}
 if r.Method=="GET"{ if ingress==nil{w.WriteHeader(404)}else{json.NewEncoder(w).Encode(ingress)};return }
 if r.Method!="POST"{t.Errorf("unexpected %s",r.Method);w.WriteHeader(500);return}
 posts++
 if mode=="noWrite"{w.WriteHeader(503);return}
 json.NewDecoder(r.Body).Decode(&ingress)
 objectValue(ingress["metadata"])["resourceVersion"]="4"
 if mode=="afterWrite"{w.WriteHeader(503);return}
 json.NewEncoder(w).Encode(ingress)
 }))
 defer server.Close()
 ctrl.apiURL,ctrl.httpClient=server.URL,server.Client()
 ctx:=context.Background()
 for n:=1;n<=3;n++{
 var l lease
 if e:=ctrl.kube(ctx,"GET",ctrl.leasePath("lease"),nil,"application/json",&l);e!=nil{t.Fatal(e)}
 exp,e:=previewExposureSpec(&l,"test-one");if e!=nil{t.Fatal(e)}
 e=ctrl.ensureOwnedExposure(ctx,&l,"test-one",exp,nil)
 if e==nil{e=ctrl.patchLeaseStatus(ctx,&l,map[string]interface{}{"exposurePhase":"Ready"})}
 t.Log(n,posts,ingress!=nil,item.Metadata.ResourceVersion,item.Status["exposurePhase"],e)
 if e==nil{break}
 }
 })
 }
}
~~~

**AC-Q5-A12-P010-B02 · Zwei unabhängige Kapazitätsgrenzen.** `timeout 90s node --test t05-capacity.mts` (20,11 s) beschränkt bei T05-C-2drop die Nova-Importablage auf einen Datensatz. Am ersten Tag geht nach Speicherung die ACK-Antwort verloren. Nach Öffnen ist completed bereits passed. Wiederholung ergibt passed, ein Graph, zwei ACK-POSTs, je ein Ergebnis- und Beleg-GET. Der zweite Auftrag scheitert nach dem Abruf an DURABLE_RECORD_STORE_FULL (skills/common/plugin-runtime/foundation/observability/durable-records.ts:93–107), sein Buster-Job bleibt erhalten, kein zweites Receipt.

`timeout 90s node --test t05-full.mts` (11,00 s) belegt in T05-F-14full am ersten Tag beide Buster-Quittungsplätze durch zwei vorab bestätigte Hilfsjobs bei bereits angenommenem Prüfjob. Beide Hilfsjobs gelöscht, ihre Receipts erhalten. Nach Import und auch nach erneutem Öffnen NOVA_REMOTE_DELIVERY_HTTP_400, dabei ein Nova-Graph und completed passed. Zwei POSTs, nur je ein Ergebnis- und Beleg-GET. Die beiden Belege bleiben, kein Receipt für den Prüfjob, beide Verzeichnisse vorhanden. Gesonderte direkte ACK-Gegenprobe zeigt BUSTER_DELIVERY_RECEIPT_CAPACITY_EXCEEDED (run-retention.ts:77). HTTP 400 verliert die konkrete Ursache. Die verifizierte Übernahme muss unabhängig von offenem ACK und dessen temporärer Speicherblockade erkennbar bleiben.

**Bestandstests.** Nach Installation im Wurzelverzeichnis von D `timeout 90s node --test tests/verification/reliability/buster-run-retention.test.mts` 11/11 bestanden in 32,52 s. `timeout 90s node tests/verification/contracts/check-pipeline-remote-result-import.mts` meldete sieben Entscheidungen und verified-before-import. Eine frühere Ausführung mit 12 s Fenster war nicht auswertbar. Die HTTP-Proben nutzen Loopback und eine synthetische Testidentität.

## E16 · Schreibbesitz und Sicherungsgrenzen

Helm v3.19.0+g3d8990f mit verifizierter Prüfsumme, abweichend vom älteren Vergleich 3.22.2. Für r in nova, prism-agent, buster und n in 1, 2, 3 jeweils `timeout 12 helm template agent-$r charts/kubeclaw -n kubeclaw -f releases/values/$r.yaml -f tests/fixtures/helm/runtime-registry.yaml --set replicaCount=$n`. Deployment und claimName verglichen. Nova und Prism-Agent jeweils 1/2/3 bei unveränderten agent-nova-{config,workspace} bzw. agent-prism-{config,workspace}. Buster nur 1, für 2/3 genau ein Writer verlangt (buster-runtime-pvc.yaml:3). **Sieben Renderings und zwei Ablehnungen, keine Pods.** J06 benötigt eine durchsetzbare Grenze auch bei Abbruch. E15 ergänzend Buster ohne replicaCount-Override mit je einem leeren `--set-string busterNamespaceBroker.controller.opsMcpAccess.namespace=` bzw. `--set-string busterNamespaceBroker.controller.opsMcpAccess.releaseName=`. Beide einzeln am erwarteten required abgewiesen.

In der isolierten Kopie `timeout 40 node --test scripts/tests/recover-openclaw-audit-input.test.mjs tests/verification/deployment/registry-local-storage.test.mjs`, nach fehlendem yaml und Nachladen mit Lock-Prüfsumme 4+2 bestanden (3,36 s). Keine Zielübernahme. Für jeden folgenden Pfad gilt im K-Labor dieselbe Vorbedingung. S0 mit zwei bekannten Datensätzen samt Hash, S1 direkt nach dem ersten Teil abbrechen, konkurrierende Instanz und alten Besitzer nach Rückkehr beobachten. Nur S0 auf leeres Ziel restaurieren. Ohne belegte Isolation keinen Schreibverkehr freigeben.

| Bestand | Unabhängiger Leser | Rückweg und offener Nachweis |
|---|---|---|
| Registry | Manifest und Inhalt über Digest vor und nach Podersatz lesen. Bootstrap Z15 wählt registry:2 ohne Volume, die alternative Vorlage Z10/88 RWOP. | Vor Umschaltung alte Quelle unverändert sichern, Digest von dort wiederherstellen. GC und Serve dürfen nie parallel schreiben. Betriebsbestand unbekannt. |
| PostgreSQL | Getrennter SQL-Leser auf leerem Ziel zählt beide Schlüssel und vergleicht Inhalte sowie referenzierte Objekte. Versionspaar explizit prüfen, pg_attver im historischen 17.12→18.6-Versuch beachten. | .incomplete verwerfen erst nach Sicherung der Diagnose. Zur alten gesperrten Quelle oder letzten geprüften Gruppe zurück, überzählige und fehlende Objekte sperren die Umschaltung. |
| Redis | Nach AOF-Neustart ohne RDB Schlüssel, Werte, Restlaufzeit und offene Zustellung per Stream-ID vergleichen. | Altes RDB unverändert behalten, nach Abbruch frisches Verzeichnis, Digest kontrollieren, keine parallele Publikation. |
| OpenClaw-Archiv | Originalhash und SQLite diagnostic_events vor und nach gebundenem Doctor vergleichen. Lokaler Test bestätigt Sicherung und unveränderte SQLite vor Doctor. | .recovering und Altbestand getrennt sichern, Hash vor Rücktausch prüfen. Doctor 2026.12.17 und Rücklesen nach Abbruch offen. |
| Prism | SQL und Objektverzeichnis gemeinsam gegen unabhängige Referenzliste prüfen. Drei Tabellen allein reichen nicht. | Unvollständige Gruppe isolieren, zusammengehörige vorige Gruppe aktivieren. |

### Sperren und Grössenprüfung

`timeout 15 node loop05.mjs` im D-Wurzelverzeichnis. F17 exakte Grösse 836 Byte, ein Callback, ein Record. Bei 835 Byte OBSERVABILITY_REPLAY_INVALID:snapshot-size und null Aufrufe. Danach zwei Records lesbar. Die Assertion im ursprünglichen Callback kann selbst die erwartete Ablehnung erzeugen. Das Produkt schützt hier korrekt. Den separaten Zähler erhalten.

AC1 nutzt echte PipelineLoop und withRunMutationLock mit zwei synthetischen Executoren. Zweiter Eintritt zunächst PIPELINE_RUN_MUTATION_LOCKED. Nach beiden stage.started wirft a, dann erhält der nächste Besitzer die Sperre und schreibt 2. Der freigegebene alte Schreiber hängt b noch an, neuer Leser sieht 2b. Keine stage.succeeded oder run-Ende. Damit ist das Zeitfenster lokal belegt. Ein tatsächlicher Adapter kann beim Herunterfahren anders warten. Kein beobachteter Schaden an Betriebsdaten.

~~~js
import fs from 'node:fs'
import {PipelineLoop} from './skills/nova/core/execution/pipeline-loop.ts'
import {withRunMutationLock as lock} from './skills/nova/core/execution/run-mutation.ts'
import {FileDurableRecordStore as Store} from '@kubeclaw/plugin-foundation/observability/durable-records'
const root=fs.mkdtempSync('/tmp/t05-l-')
try{
const records=maximumBytes=>new Store(root,{maximumRecords:10,maximumRecordBytes:4096,maximumBytes})
const r=records(65536)
await r.append('contract','one',{retained:'x'.repeat(512)})
const size=fs.statSync(root+'/records/store.json').size
for(const n of [size,size-1]){
let calls=0
console.log(n,await records(n).withRecords('contract',async x=>{calls++;return x.length}).catch(e=>e.message),calls)
}
await r.append('contract','two',{retained:'new original write'})
console.log('end', (await r.read('contract')).length)
const stages=()=>['a','b'].map(id=>({id,config:{},execution:{maxAttempts:1}}))
const wait=Promise.withResolvers(),end=Promise.withResolvers(),key=root+'/run'
const loop=new PipelineLoop({graph:{stages,ready:stages,activation:()=>null},options:{},maxConcurrency:2,overrides:new Set(),append:(t,x)=>console.log(t,x.stageId),flush:async()=>{},executor:{async execute(id,x){
if(x.stageId==='a')throw Error('T05-stop')
await wait.promise;fs.appendFileSync(key,'b');end.resolve()
}}})
await lock(key,async()=>{await lock(key,async()=>{}).catch(e=>console.log(e.message.split(':')[0]));return loop.run({runId:'t05'})}).catch(e=>console.log(e.message))
await lock(key,async()=>{console.log('second');fs.writeFileSync(key,'2');wait.resolve();await end.promise;console.log(fs.readFileSync(key,'utf8'))})
}finally{fs.rmSync(root,{recursive:true})}
~~~

`timeout 15 node lock05.mjs`. Bei TTL 0 lassen Erwerb und Erneuerung im Speicher Token 1 zu, der Dateipfad verweigert beides. Bei 30 ms und 80 ms Pause verwerfen beide den alten Besitzer bei assertCurrent. Speicher lässt direkt B mit Token 2 zu, Datei meldet RESOURCE_LOCKED bis zur Freigabe durch A, danach Token 2. Kein Empfängernachweis über zwei Hosts.

~~~js
import {MemoryResourceLockManager as M} from './skills/nova/core/effects/memory-locks.ts'
import {FileResourceLockManager as F} from './skills/nova/core/effects/locks.ts'
import fs from 'node:fs'
const root=fs.mkdtempSync('/tmp/t05-lock-')
try{
for(const C of [M,F]) for(const op of ['acquire','renew','move']){
const m=new C(root+'/'+op),r={type:'pipeline.run',canonicalId:'t05'}
try{
let a=m.acquire(r,'A',op==='acquire'?0:op==='move'?30:30000)
if(op==='renew')a=m.renew(a.lockId,'A',0)
console.log(C.name,op,a.fencingToken)
if(op==='move'){await new Promise(r=>setTimeout(r,80));try{m.assertCurrent(a.lockId,'A')}catch(e){console.log(e.message.split(':')[0])}
try{console.log('B',m.acquire(r,'B',30000).fencingToken)}catch(e){console.log(e.message.split(':')[0]);m.release(a.lockId,'A');console.log('B2',m.acquire(r,'B',30000).fencingToken)}}
}catch(e){console.log(C.name,op,e.message.split(':')[0])}
}
}finally{fs.rmSync(root,{recursive:true})}
~~~

### E18 · Rücklesen und Journalwechsel

`timeout 90 node --test restore05.mts` in tests/verification/reliability. Für die Wiederholung Zeilen 1–23 von buster-run-retention.test.mts unverändert vor den folgenden Block setzen. Nach Quittierung und Sammlung von A vollständige ruhende Wurzeln auf leeres Ziel kopiert. Ein verbleibender Job B mit passendem Ergebnisdigest und lesbarer test.log, eine separate Quittung A. Der Altbestand mit zwei abgeschlossenen Records wird beim Normalstart abgewiesen. Der explizite Verwerfungspfad wurde direkt nach erster Umbenennung unterbrochen, vor Rückkehr des Schreibaufrufs. Journal noch vorhanden, eine Quittung. Neuer Aufruf verarbeitet zwei Records (7066 Byte), danach zwei Quittungen, kein Journal. Weiterer Aufruf ohne Wirkung. Dies ist eine Verwerfung, kein Import alter Ergebnisse. Bestehende Quittung und Datenablage getrennt zählen. Konflikt mit abweichendem Altdigest siehe Zusatzkontrolle cross05.

~~~ts
import {FileDurableRecordStore} from '@kubeclaw/plugin-foundation/observability/durable-records'
import {discardLegacyJournal} from '../../../skills/buster/engine/test-gates/discard-legacy-journal.ts'
import fsp from 'node:fs/promises'
test('T05-restore',async t=>{
const f=fixture(t),a=await f.done('t05A'),b=await f.done('t05B')
const old=f.root+'/old',legacy=new FileDurableRecordStore(old,f.options.recordLimits)
for(const {job} of [a,b])await legacy.append('buster-plan-jobs',job.idempotencyKey,(await f.store.get(job.jobId)).payload)
const file=old+'/records/store.json'
console.log('old',JSON.parse(fs.readFileSync(file,'utf8')).records.length)
assert.throws(()=>new FileBusterPlanJobStore(old,f.options),/LEGACY_JOURNAL_PRESENT/)
await f.store.acknowledge(a.job.jobId,{requestDigest:a.job.requestDigest,resultDigest:a.output.result.resultDigest},now)
await f.store.collectRetention(after(1),f.runtime,new Set())
for(const dir of ['state','runtime'])fs.cpSync(f.root+'/'+dir,f.root+'/restored/'+dir,{recursive:true})
const r=new FileBusterPlanJobStore(f.root+'/restored/state',f.options)
console.log('restored',(await r.headers()).length,(await r.header(a.job.jobId)).deliveredAt, (await r.get(b.job.jobId)).payload.status.result.resultDigest===b.output.result.resultDigest,fs.readFileSync(runDirectory(f.root+'/restored/runtime',b.job.jobId)+'/test.log','utf8'))
const orig=fsp.rename
try{fsp.rename=async(x,y)=>{await orig(x,y);if(String(y).includes('/receipts/'))throw Error('T05-cut')}
await assert.rejects(discardLegacyJournal(old,f.options.recordLimits,now),/T05-cut/)}finally{fsp.rename=orig}
console.log('cut',fs.existsSync(file),fs.readdirSync(old+'/receipts').length)
console.log(await discardLegacyJournal(old,f.options.recordLimits,now),fs.existsSync(file),fs.readdirSync(old+'/receipts').length)
console.log(await discardLegacyJournal(old,f.options.recordLimits,now))
})
~~~
### Unabhängige Rückprüfung an D

- **E18 · Q2-B42 ohne Ausgangsbefund.** Node v24.24.0, `timeout 10 node --test skills/buster/engine/test-gates/tests/terminal-workspace.test.ts` (Blob b26039a9d3d75ae096d8132041efc9ca1b4bb76c, Z. 6–17) in separater D-Kopie, 1/1 PASS. Nach zwei Aufrufen drei Eingaben weg, alle sechs Nachweise bytegleich. Zweite isolierte Teilprobe `timeout 10 node b42.mjs` schreibt bei noch lesbarem repository.tar.gz mit Inhalt in zuerst T05, dann -done in workspace/evidence/late. Nach sync und close zweimal cleanupTerminalWorkspace aufgerufen. Neuer Leser sah T05-done und ENOENT für die Eingabe, beide temporären Wurzeln entfernt. terminal-workspace.ts:4–25 (60d55b5eb2259264313a92b1986d1beb86012dfd). PASS nur für die Funktion. remote-plan-service.ts:875–885 (59168adf090e64f43ce5e52a96ff14af3c02d08b) leitet Ruhe aus Abschlusszuständen und fehlenden Cleanup-Fehlern ab. Reales Ende aller Schreiber bleibt unbewiesen.
- **E18 · Q5-R20.** Von gelöschten Daten zurück zum Receipt. In skills/buster/engine/test-gates/ liefert run-records.ts:89–94 bei fehlender Datei null. remote-plan-service.ts:210–211,665 verwendet den Receipt-Header und ignoriert dieses null. run-retention.ts:64–74 gibt bei passenden Digests auch den alten Receipt mit deliveredAt=null unverändert zurück. Selbst ein ACK-Objekt beweist daher keinen nachgeholten Import. Beim ersten Import verlangt skills/nova/core/test-gates/remote-result-import.ts:228–260 zuerst die Ergebnisdaten, andernfalls greifen Transportfehler bzw. NOVA_REMOTE_RESULT_MISSING. Bei vorhandenem lokalen Abschluss ist der Wiederholungsweg getrennt. Statische Grenze, kein nachgewiesener Netzverlust.
- **E15.** Die Readiness scheitert mit DEMO_READY_EXPOSURE_OPERATION_UNRESOLVED an offenem Claim (cmd/buster-namespace-controller/demo-readiness.go:233–234). Rückweg über demo-readiness-lifecycle.go:94–100,164–185 zum Status-Patch und dessen GET, vor POST oder PATCH in exposure-generation.go:34–65. Dies begrenzt falsche Freigaben. Der Claim allein unterscheidet einen fehlenden Ingress von einer verlorenen Schreibantwort nicht. Für beide Varianten fehlen gekoppelte Laborzähler.
- **E16.** scripts/postgresql-recovery.sh:105–156 verifiziert Prüfsummen, anderen Zielserver und leere DB. Das Abschlusssignal verlangt explizit Applikationsabnahme. latest vergleicht Namen unter backup-*, die .incomplete-Stufe bleibt ausserhalb. scripts/render-registry-local.mjs:22–68 prüft Mount und RWOP vor Moduswechsel, der Registry-Leser muss weiter denselben Digest öffnen können. scripts/redis-prepare-migration.sh:90–108 belegt im Code den AOF-Neustart ohne RDB im Ziel und meldet cutover=not-performed. Ein Empfänger muss zusätzlich offene Zustellungen lesen. scripts/recover-openclaw-audit-input.mjs:42–80 liest SQLite nur lesend und sichert das Original. Erst Doctor und erneute SQLite-Lektüre belegen tatsächlich migrierte Einträge. Vier getrennte Rückwege und Endleser erforderlich.
- **E19.** charts/kubeclaw/files/ops-mcp/client.mjs:21–25 selektiert nur bei SSE die ID 1. Im JSON-Zweig kann ein Ergebnis ohne ID übernommen und bei fehlendem Ergebnis undefined aufgelöst werden. Unabhängig davon trennt skills/buster/engine/test-gates/remote-plan-http.ts:16–29,114–126 die Authentisierungswege, verweigert bei negativer Prüfung vor Übergabe. Das ersetzt keine der fünf Autorisierungsmessungen am Ziel.
- **E20.** In skills/nova/core/telemetry/observers.ts:28,86–106 kann ein leerer Fehlertext vom failed-Versuch zum Cursor führen. observer-delivery.ts:26–37 trennt stabile Delivery von ausführungsbezogenem Schlüssel beim Operator-Provider. In skills/common/plugin-runtime/foundation/observability/durable-delivery.ts:400–424 wird der Producer-Typ einer eingehenden Quittung geprüft. Davon getrennt verwirft compact:430–436 lokal gespeicherte wahrheitswertige acknowledged-Felder auch bei falschem Datentyp. Kein Beleg einer tatsächlichen Operatorzustellung.
- **E21.** In skills/common/plugins/openclaw-agent-observer/src/index.ts:80–94,230–234 und redis-writer.ts:221–223,281–285 endet die Rückverfolgung an einer Warnung pro Schlüssel je Instanz. Konfiguration, Hook und Redis-Art liefern keine Lauf- oder Versuchsidentität im strukturierten Warnobjekt. Für die spätere Ursache sind zusätzliche korrelierte Eingangsbelege erforderlich. Markerfreiheit, spätes Ereignis und Zugriff nach Rollenentzug bleiben ohne Belegpaar offen.

## E19 bis E21 · Grenze vorhandener Belege

Für diese drei Fälle gilt B. Sämtliche nachfolgenden Zahlen aus Vorprüfungen beschreiben deren Testdaten. Kein Provider, Zielrepository, Gateway oder Diagnoseziel wurde angesprochen. Bei fehlender Empfängerseite bleibt der anschliessende Versuch blockiert. Die Z-Nummern folgen hier der T05-Reihenfolge der Varianten.

**E19.** AC2005-R aus A20-P005 vergleicht JSON und SSE bei Antwort-ID 1 bzw. 2 sowie fehlendem Ergebnis. Für eine gänzlich fehlende ID liegt nur die Codegegenprobe vor. Bei JSON entfällt der ID-Vergleich, bei SSE wird ID 1 gesucht. Beide können bei passender ID ohne result auf undefined enden. Der Timer meldet nach 130 s ungeklärte externe Wirkung. Das ist keine Quittung. Z20–24 verlangen getrennt Repo-Mutation, Brokerfreigabe, lokalen Kontakt, autorisierten Start und Clusterentscheidung. Ein vorbereiteter Auftrag mit korrekter URL kann an jeder dieser Grenzen noch scheitern. Nach Ablehnung denselben Auftrag lesen und den Empfängerzähler vor Wiederholung vergleichen.

**E20.** AC17-14-C erfasst drei Checkpoints, die Q5-E02-Probe zwei bei zehn fehlgeschlagenen Versuchen. Verschiedene Fixtures mit derselben Verzweigung in observers.ts:87. Das Journal enthält failed, der leere Text lässt den Cursor trotzdem vorlaufen. Für AC13-O bleibt bei Boolean false ein Eintrag mit leerem Cursor. Mit Text "false" nach Wiederöffnung null pending und ein entfernter Eintrag. Der alte Plattformversuch nutzte ersetzte Sperren und Verzeichnissynchronisation. Das Filterprädikat im D-Code bestätigt die Ursache. Ablehnung eines fremden Producer-Typs am Eingang bleibt erhaltenswert. Für JSON, Discord und Transport-Publisher jeweils Request, Übernahme, Rückantwort und sichtbare Nachricht getrennt lesen. Ein 202, eine Zustell-ID und eine dauerhafte Empfangsquittung haben verschiedene Aussagekraft. Q3/3 und Q5/2 bleiben für die tatsächlichen Empfänger offen. Zwei Senken, je Run einen eigenen Cursor, zwei Pflichtmeldungen und die 20 bekannten Abschlüsse mit Generation und Digest vergleichen. Fehlende Einträge einzeln ausweisen.

**E21.** Rückwärts vom Endstatus zuerst den passenden Attempt und seine Frist, dann das Ergebnis samt Digest, Observer-Versuch, dauerhaften Cursor und Empfang suchen. Bei fehlender Run-ID ist die Zuordnung unbekannt. S6-L01 wird durch den Schlüssel aus Fehlerklasse und Ereignisart gestützt. Eine gemeinsame Warnung für zwei Runs reicht nicht zur Ursachenzuordnung. Die D-Konfiguration verbindet CRI, Alloy, Loki und die Datenquelle, belegt aber weder einen vollständigen Trace noch die Leserechte. Q4/E09 zusätzlich zwei Runner vor und nach Frist mit unveränderter ID vergleichen. Aus E19 keine Messung übertragen. Q5/6 verlangt einen weiteren Versuch mit Entzug, Rotation, unterbrochener Sammlung und fehlendem Modellfeld. Je Testlauf zwei Versuche, zuerst verspätetes und dann doppeltes Ereignis. Genau eine Wirkung, beide Versuche sichtbar, privater Marker nur beim berechtigten Leser. Bei Verlust sichere Referenz, Komponente, Operation, Fehlercode, beobachtete Ursache oder unbekannt, Auswirkung und nächsten Abgleich nennen. Keine privaten Rohdaten protokollieren.

## Übergabe und Zählweise

65 Zuordnungen gegen Belege.csv, Original-JSON, D-Blob und AC sowie alle zwölf bisherigen K-Urteile geprüft. Die 159 unterschiedlichen D-Dateien der direkten Originalverweise wurden gegen inventory.csv gehasht. Die K-Felder im Belegverweis geben den historischen Stand wieder. Weiter offene Einzelkriterien bleiben am zugehörigen AC erhalten. Die drei zusätzlichen Q5-R-Verweise R16, R19 und R20 werden über ihre Haupt-IDs mit Abnahme.csv verbunden. Keine Umwertung zentraler Register. 11 offene Ausgangszeilen, davon R20 lokal für die tatsächlich unterbrochene HTTP-Antwort beantwortet. D01, D02, M01, M02, R03, E11, E25, E24, E26 und O07 benötigen weitere Nachweise.

Laufprotokoll und Abgleich unterscheiden einzelne Prüfgrenzen von unabhängigen Wirkungen. D-Zeilen vergleichen Quellen, Offen-Zeilen begrenzen die Aussage, Z-Zeilen ordnen Originalaufträge zu. Fünf Controller-Serien, neun Rollenrenderings und zwei Ablehnungen unvollständiger Ops-Paare sind getrennt. Keine Modellaufrufe und keine gestarteten Pipeline-Jobs. Einzige synthetische Loop-Probe mit zwei Stufen ohne terminalen Eintrag. Versuche zählen die jeweiligen Operationen, einschliesslich Wiederöffnung. Die lokalen Laufkennungen dienen der Zuordnung, sie ersetzen keine Produkt-Trace-ID. Bei gleicher Kennung nicht aufsummieren. Fristangaben in Befehlen sind Testlimits. Zeiten im Bericht sind gemessene Einzelwerte und überlappen bei paralleler Ausführung. Keine Hochrechnung auf Betriebskosten.

**Phase 5** sollte die generische 400-Diagnose gegen Speicherknappheit und unterbrochenen Abbau prüfen, die beiden Aufbewahrungsmodi gegen das verbindliche Soll entscheiden und die fehlenden Gegenpaare aus K und B einfordern. Für Q3/4 getrennt die native Fixture vor Abschlussquittung mit gesichertem Besitzer prüfen. native-fixture-lifetime.ts:42 bricht bei offenem Teardown ab, der Executor muss Prozessende und Journal vor seal zusammenführen. Der folgende zusätzliche Resolverlauf verwendet nur das alte Journal. `timeout 15 node legacy05.mjs` zeigte bei fehlender Datei zweimal LEGACY_UNVERIFIED, bei gültiger ID nur für die passende ID den Altpfad. Eine beschädigte Zeile wählt für beide IDs ein leeres v2. Der Auto-Modus könnte dort start wählen. Kein Start ausgeführt.

~~~js
import fs from 'node:fs'
import {repositoryReviewRunRoot as resolve} from './scripts/lib/repository-review-run-root.mjs'
const root=fs.mkdtempSync('/tmp/t05-old-'),d=root+'/runs/t05_a'
try{
fs.mkdirSync(d,{recursive:true})
for(const x of [undefined,'t05:a','t05_a','{']){
if(x)fs.writeFileSync(d+'/events.jsonl',x==='{'?x:JSON.stringify({identity:{runId:x}}))
for(const id of ['t05:a','t05_a'])try{const p=resolve(root,id);console.log(x,id,p===d,fs.existsSync(p+'/events.jsonl'))}catch(e){console.log(e.message)}
}
}finally{fs.rmSync(root,{recursive:true})}
~~~

**Phase 6** sollte das Ergebnis und seine Zustellbestätigung getrennt speichern, Konflikte vor einem erneuten Schreibversuch auflösen und aktive Schreiber bis zum letzten Effekt verfolgen. Vor Übernahme je Vertrag die funktionierenden Negativfälle, die Wiederholung ohne zweiten Import, den Schutz aktiver Arbeit und das explizite Melden unvollständiger Diagnose erhalten. J06, J09, J23 und J24 bleiben Vorschläge. Zuerst dieselben Abnahmen am zuständigen Modul prüfen. Weitere Dienste oder Speicher erst bei nachgewiesenem Isolationsbedarf entscheiden. Kein Entfall und keine Änderung des Bestands.

### E18 · Zusatzkontrolle cross05

`timeout 90 node --test cross05.mts` im Verzeichnis tests/verification/reliability. Drei Tests in 6,25 s. Die erste Probe wiederholt den getrennten lokalen Restore mit zusätzlichem Konflikt nach der ersten Quittung. Vor der Wiederaufnahme nur den Requestdigest in beiden Feldern der gespeicherten Testquittung austauschen. BUSTER_DELIVERY_CONFLICT hält das Journal zurück. Erst die Wiederherstellung der Originalquittung lässt den Abschluss zu. Dies schützt vor einer widersprüchlichen Zuordnung. Es schützt nicht vor der leeren fehlerhaften Liste.

Die zwei weiteren Proben verwenden je einen neuen unbestätigten Auftrag. An Tag 1, 2, 13 und 14 jeweils den Store erneut öffnen. Löschungen bei zwei Tagen 0/1/0/0, im Standard 0/0/0/1. Beide Quittungen zeigen nach der Löschung deliveredAt null. Damit ist auch die ursprüngliche Gegenprobe AC-T05-051 an den ganzen Tagen mit vollständigem D-Store erfasst. Der Anhang enthält den Treiber ab Zeile 24. Wie für restore05 die Zeilen 1–23 des Bestandstests voranstellen.

## Reproduktionsanhang

Nur für die isolierte D-Kopie. Die folgenden zusätzlichen Beobachter als Dateien unter tests/verification/reliability ablegen, b42.mjs im Wurzelverzeichnis. Für t05l, t05q und t05fullu die oben dokumentierte Store-Extraktion verwenden. Die Loopback-Tests verwenden ausschliesslich synthetische Daten. t05-replay enthält die zwei bewusst im ursprünglichen Zustand belassenen fehlgeschlagenen Erwartungen.

### b42.mjs

~~~ts
import fs from 'node:fs/promises'
import assert from 'node:assert/strict'
import {cleanupTerminalWorkspace as clean} from './skills/buster/engine/test-gates/terminal-workspace.ts'
const root=await fs.mkdtemp('./q05-')
try{
await fs.mkdir(root+'/workspace/evidence',{recursive:true})
const fd=await fs.open(root+'/workspace/evidence/late','w')
await fs.writeFile(root+'/repository.tar.gz','in')
await fd.write('T05')
assert.equal(await fs.readFile(root+'/repository.tar.gz','utf8'),'in')
await fd.write('-done');await fd.sync();await fd.close()
await clean(root);await clean(root)
assert.equal(await fs.readFile(root+'/workspace/evidence/late','utf8'),'T05-done')
await assert.rejects(fs.stat(root+'/repository.tar.gz'),{code:'ENOENT'})
console.log('readback T05-done, input gone')
}finally{await fs.rm(root,{recursive:true,force:true})}

~~~

### t05l.mts

~~~ts
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import {createRemotePlanJob} from '../../../skills/nova/core/test-gates/remote-dispatch.ts';
import {attestSourceSnapshot} from '@kubeclaw/pipeline-test-gate-contract';
import {plan,completed} from '../../fixtures/test-gate/remote-plan.mts';
import {FileBusterPlanJobStore} from '../../../skills/buster/engine/test-gates/t05-store.ts';
import {runDirectory} from '../../../skills/buster/engine/test-gates/run-records.ts';
import {retentionPolicy} from '../../../skills/buster/engine/test-gates/run-retention.ts';
const now='2026-11-10T00:00:00.000Z';const after=(days:number)=>new Date(Date.parse(now)+days*86400000).toISOString();
function fixture(t:test.TestContext,retention?:{mode:'retain_days';days:number},archiveBytes=22){
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'buster-run-retention-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const keys=crypto.generateKeyPairSync('ed25519'),archive=crypto.randomBytes(archiveBytes);const definition=plan('blocking',null);
 const snapshot=attestSourceSnapshot({schemaVersion:'source-snapshot.v1',sourceType:'git-commit',pipelineStageId:'stage:test',repositoryId:'repository:test',revision:'git:'+'a'.repeat(40),tree:'git:'+'b'.repeat(40),archiveContentDigest:'sha256:'+crypto.createHash('sha256').update(archive).digest('hex'),archiveSizeBytes:archive.length,creatorAuthority:'nova:test'},keys.privateKey.export({type:'pkcs8',format:'pem'}));
 const make=(id:string)=>createRemotePlanJob({idempotencyKey:id,pipelineStageId:'stage:test',plan:definition,sourceSnapshot:snapshot,repositoryArchive:archive,grants:new Map(),maximumConcurrency:1,submittedAt:now});
 const options={recordLimits:{maximumRecords:100,maximumBytes:16777216,maximumRecordBytes:1048576},maximumArchiveBytes:1048576,maximumResultBytes:1048576,maximumResultStoreBytes:16777216,trustedSourceAuthority:'nova:test',sourceAttestationPublicKey:keys.publicKey.export({type:'spki',format:'pem'}),...(retention?{retention}:{})};
 const store=new FileBusterPlanJobStore(root+'/state',options),runtime=root+'/runtime';
 const done=async(id:string)=>{const job=make(id);await store.accept(job,now);await store.transition(job.jobId,['accepted'],'running',now);const output=completed(job,{outcome:'passed'});await store.complete(job.jobId,output.result,now);fs.mkdirSync(runDirectory(runtime,job.jobId),{recursive:true});fs.writeFileSync(path.join(runDirectory(runtime,job.jobId),'test.log'),'synthetic evidence');return {job,output};};
 return {root,store,runtime,make,done,options};
}
import {FileNovaGateImportStore,NovaRemoteGateImporter} from '../../../skills/nova/core/test-gates/remote-result-import.ts';
for(const days of [2,14])test('E18-T05-L'+days,async t=>{
const f=fixture(t,days===2?{mode:'retain_days',days}:undefined);
const ids=[];for(const k of 'abc')ids.push((await f.done('T05-L'+days+k)).job);
let clock=now,reads=0,acks=0;
const open=()=>new FileBusterPlanJobStore(f.root+'/state',f.options), openN=()=>new FileNovaGateImportStore(f.root+'/nova',{recordLimits:f.options.recordLimits,maximumEvidenceStoreBytes:1048576});
const transport={async result(...args){reads++;return JSON.parse((await open().result(...args)).toString())},async evidence(){throw Error('unexpected')},async acknowledge(jobId,requestDigest,resultDigest){acks++;return open().acknowledge(jobId,{requestDigest,resultDigest},clock)}};
const imp=async j=>new NovaRemoteGateImporter({store:openN(),results:transport,evidence:transport,maximumEvidenceBytes:1048576,maximumResultBytes:1048576}).import(j,(await open().header(j.jobId)).status)
assert.equal((await imp(ids[0])).state,'passed')
const D=86400000
for(const x of [1,2*D-1,2*D,2*D+1,14*D-1,14*D,14*D+1]){
clock=new Date(Date.parse(now)+x).toISOString()
const q=await open().collectRetention(clock,f.runtime,new Set([ids[2].jobId]))
const states=[]
for(const {jobId:id} of ids){const h=await open().header(id); const statestring=[fs.existsSync(runDirectory(f.runtime,id)),fs.existsSync(runDirectory(f.root+'/state/jobs',id)),!!h?.deliveredAt,!!h?.deletedAt].map(Number).join('');states.push(statestring)}
console.log(days,x,q.deleted.length,q.held.length,states)
if(x===days*D){await assert.rejects(imp(ids[1]),/BUSTER_REMOTE_DATA_EXPIRED/);assert.equal((await imp(ids[0])).state,"passed")}
}
console.log('end',days,reads,acks,(await openN().readExecutionGraphs()).length)
})

~~~

### t05q.mts

~~~ts
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import {createRemotePlanJob} from '../../../skills/nova/core/test-gates/remote-dispatch.ts';
import {attestSourceSnapshot} from '@kubeclaw/pipeline-test-gate-contract';
import {plan,completed} from '../../fixtures/test-gate/remote-plan.mts';
import {FileBusterPlanJobStore} from '../../../skills/buster/engine/test-gates/t05-store.ts';
import {runDirectory} from '../../../skills/buster/engine/test-gates/run-records.ts';
import {retentionPolicy} from '../../../skills/buster/engine/test-gates/run-retention.ts';
const now='2026-11-10T00:00:00.000Z';const after=(days:number)=>new Date(Date.parse(now)+days*86400000).toISOString();
function fixture(t:test.TestContext,retention?:{mode:'retain_days';days:number},archiveBytes=22){
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'buster-run-retention-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const keys=crypto.generateKeyPairSync('ed25519'),archive=crypto.randomBytes(archiveBytes);const definition=plan('blocking',null);
 const snapshot=attestSourceSnapshot({schemaVersion:'source-snapshot.v1',sourceType:'git-commit',pipelineStageId:'stage:test',repositoryId:'repository:test',revision:'git:'+'a'.repeat(40),tree:'git:'+'b'.repeat(40),archiveContentDigest:'sha256:'+crypto.createHash('sha256').update(archive).digest('hex'),archiveSizeBytes:archive.length,creatorAuthority:'nova:test'},keys.privateKey.export({type:'pkcs8',format:'pem'}));
 const make=(id:string)=>createRemotePlanJob({idempotencyKey:id,pipelineStageId:'stage:test',plan:definition,sourceSnapshot:snapshot,repositoryArchive:archive,grants:new Map(),maximumConcurrency:1,submittedAt:now});
 const options={recordLimits:{maximumRecords:100,maximumBytes:16777216,maximumRecordBytes:1048576},maximumArchiveBytes:1048576,maximumResultBytes:1048576,maximumResultStoreBytes:16777216,trustedSourceAuthority:'nova:test',sourceAttestationPublicKey:keys.publicKey.export({type:'spki',format:'pem'}),...(retention?{retention}:{})};
 const store=new FileBusterPlanJobStore(root+'/state',options),runtime=root+'/runtime';
 const done=async(id:string)=>{const job=make(id);await store.accept(job,now);await store.transition(job.jobId,['accepted'],'running',now);const output=completed(job,{outcome:'passed'});await store.complete(job.jobId,output.result,now);fs.mkdirSync(runDirectory(runtime,job.jobId),{recursive:true});fs.writeFileSync(path.join(runDirectory(runtime,job.jobId),'test.log'),'synthetic evidence');return {job,output};};
 return {root,store,runtime,make,done,options};
}
import {FileNovaRemotePlanStore} from '../../../skills/nova/core/test-gates/remote-dispatch-store.ts';
import {dispatchOperation} from '../../../skills/nova/core/test-gates/dispatch-operation.ts';
import {RemotePlanTransportError} from '../../../skills/nova/core/test-gates/transport-error.ts';
for(const mode of ['control','lost','lost404'])test('T05-Q16-'+mode,async t=>{
const f=fixture(t),job=f.make('T05-Q16-'+mode),open=()=>new FileBusterPlanJobStore(f.root+'/state',f.options)
const store=new FileNovaRemotePlanStore(f.root+'/dispatch',{...f.options,maximumArchiveStoreBytes:1048576})
let reads=0,posts=0,effects=0
const transport={async status(id){reads++;const h=await open().header(id);if(!h||mode==='lost404'&&reads===2)throw new RemotePlanTransportError('NOVA_REMOTE_PLAN_HTTP_404:absent',false);return h.status},
async submit(j){posts++;assert.equal(j.jobId,job.jobId);assert.equal(j.requestDigest,job.requestDigest);const r=await open().accept(j,now)
if(r.state==='accepted'){effects++;await open().transition(j.jobId,['accepted'],'running',now);await open().complete(j.jobId,completed(j,{outcome:'passed'}).result,now)}
const stored=await open().header(j.jobId)
assert.equal(stored.status.state,'completed');if(posts===1&&mode!=='control')throw new RemotePlanTransportError('lost',true)
return stored.status}}
const response=await dispatchOperation({store,transport,pollMilliseconds:2,cleanupMilliseconds:500},job,{timeoutMs:15000})
assert.equal(response.jobId,job.jobId);assert.equal(response.requestDigest,job.requestDigest)
console.log(mode,reads,posts,effects,response.state,(await open().headers()).length)
})
test('T05-Q19',async t=>{
 const {FileNovaGateImportStore,NovaRemoteGateImporter}=await import('../../../skills/nova/core/test-gates/remote-result-import.ts');
 const f=fixture(t),job=f.make('T05-Q19');const body=Buffer.from('actual synthetic test evidence'),digest='sha256:'+crypto.createHash('sha256').update(body).digest('hex');
 const artifact={type:'log' as const,artifactId:'artifact:test',contentDigest:digest,sizeBytes:body.length,mediaType:'text/plain',storageUrl:'file:///synthetic.log'};
 const output=completed(job,{outcome:'passed',artifact});await f.store.accept(job,now);await f.store.transition(job.jobId,['accepted'],'running',now);const status=await f.store.complete(job.jobId,output.result,now);
const root=f.root+'/nova',open=()=>new FileNovaGateImportStore(root,{recordLimits:f.options.recordLimits,maximumEvidenceStoreBytes:1048576});let acks=0,reads=0;
const transport={async result(){reads++;return JSON.parse((await f.store.result(job.jobId,status.result.contentDigest,1048576)).toString())},async evidence(){return body},async acknowledge(){acks++;assert.equal((await open().readExecutionGraphs()).length,1);await f.store.acknowledge(job.jobId,{requestDigest:job.requestDigest,resultDigest:status.result.resultDigest},now);if(acks===1)throw Error('lost')}}
const replay=()=>new NovaRemoteGateImporter({store:open(),evidence:transport,results:transport,maximumEvidenceBytes:1048576,maximumResultBytes:1048576}).import(job,status)
await assert.rejects(replay(),/lost/);const h=digest.slice(7),file=path.join(root,'blobs','sha256',h.slice(0,2),h.slice(2))
assert.deepEqual(fs.readFileSync(file),body);fs.renameSync(file,file+'.held')
try{await replay();assert.fail()}catch(e){console.log('missing',e.code,e.message.split(':')[0],acks,reads,(await open().readExecutionGraphs()).length);assert.equal(acks,1)}
fs.renameSync(file+'.held',file);console.log('restored',(await replay()).state,acks,reads,(await open().readExecutionGraphs()).length)
})

~~~

### t05fullu.mts

~~~ts
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import {createRemotePlanJob} from '../../../skills/nova/core/test-gates/remote-dispatch.ts';
import {attestSourceSnapshot} from '@kubeclaw/pipeline-test-gate-contract';
import {plan,completed} from '../../fixtures/test-gate/remote-plan.mts';
import {FileBusterPlanJobStore} from '../../../skills/buster/engine/test-gates/t05-store.ts';
import {runDirectory} from '../../../skills/buster/engine/test-gates/run-records.ts';
import {retentionPolicy} from '../../../skills/buster/engine/test-gates/run-retention.ts';
const now='2026-11-10T00:00:00.000Z';const after=(days:number)=>new Date(Date.parse(now)+days*86400000).toISOString();
function fixture(t:test.TestContext,retention?:{mode:'retain_days';days:number},archiveBytes=22){
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'buster-run-retention-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const keys=crypto.generateKeyPairSync('ed25519'),archive=crypto.randomBytes(archiveBytes);const definition=plan('blocking',null);
 const snapshot=attestSourceSnapshot({schemaVersion:'source-snapshot.v1',sourceType:'git-commit',pipelineStageId:'stage:test',repositoryId:'repository:test',revision:'git:'+'a'.repeat(40),tree:'git:'+'b'.repeat(40),archiveContentDigest:'sha256:'+crypto.createHash('sha256').update(archive).digest('hex'),archiveSizeBytes:archive.length,creatorAuthority:'nova:test'},keys.privateKey.export({type:'pkcs8',format:'pem'}));
 const make=(id:string)=>createRemotePlanJob({idempotencyKey:id,pipelineStageId:'stage:test',plan:definition,sourceSnapshot:snapshot,repositoryArchive:archive,grants:new Map(),maximumConcurrency:1,submittedAt:now});
 const options={recordLimits:{maximumRecords:2,maximumBytes:16777216,maximumRecordBytes:1048576},maximumArchiveBytes:1048576,maximumResultBytes:1048576,maximumResultStoreBytes:16777216,trustedSourceAuthority:'nova:test',sourceAttestationPublicKey:keys.publicKey.export({type:'spki',format:'pem'}),...(retention?{retention}:{})};
 const store=new FileBusterPlanJobStore(root+'/state',options),runtime=root+'/runtime';
 const done=async(id:string)=>{const job=make(id);await store.accept(job,now);await store.transition(job.jobId,['accepted'],'running',now);const output=completed(job,{outcome:'passed'});await store.complete(job.jobId,output.result,now);fs.mkdirSync(runDirectory(runtime,job.jobId),{recursive:true});fs.writeFileSync(path.join(runDirectory(runtime,job.jobId),'test.log'),'synthetic evidence');return {job,output};};
 return {root,store,runtime,make,done,options};
}
test('T05-QB02U',async t=>{
 const {FileNovaGateImportStore,NovaRemoteGateImporter}=await import('../../../skills/nova/core/test-gates/remote-result-import.ts');
 const f=fixture(t),job=f.make('T05-QB02U');const body=Buffer.from('actual synthetic test evidence'),digest='sha256:'+crypto.createHash('sha256').update(body).digest('hex');
 const artifact={type:'log' as const,artifactId:'artifact:test',contentDigest:digest,sizeBytes:body.length,mediaType:'text/plain',storageUrl:'file:///synthetic.log'};
 const output=completed(job,{outcome:'passed',artifact});await f.store.accept(job,now);await f.store.transition(job.jobId,['accepted'],'running',now);const status=await f.store.complete(job.jobId,output.result,now);
const root=f.root+'/nova',open=()=>new FileNovaGateImportStore(root,{recordLimits:f.options.recordLimits,maximumEvidenceStoreBytes:1048576});let acks=0,reads=0;
const opts={...f.options,recordLimits:{...f.options.recordLimits,maximumRecords:2}}
const reopen=()=>new FileBusterPlanJobStore(f.root+'/state',opts)
const transport={async result(){reads++;return JSON.parse((await f.store.result(job.jobId,status.result.contentDigest,1048576)).toString())},async evidence(){return body},async acknowledge(){acks++;assert.equal((await open().readExecutionGraphs()).length,1);if(acks===1)throw Error('lost-before-ACK');await reopen().acknowledge(job.jobId,{requestDigest:job.requestDigest,resultDigest:status.result.resultDigest},now)}}
const replay=()=>new NovaRemoteGateImporter({store:open(),evidence:transport,results:transport,maximumEvidenceBytes:1048576,maximumResultBytes:1048576}).import(job,status)
await assert.rejects(replay(),/lost-before-ACK/)
for(const index of [1,2]){
const sibling=await f.done('T05-QB02U-sibling'+index)
await f.store.acknowledge(sibling.job.jobId,{requestDigest:sibling.job.requestDigest,resultDigest:sibling.output.result.resultDigest},now)
await f.store.collectRetention(now,f.runtime,new Set())
}
assert.equal((await reopen().headers()).length,1)
await assert.rejects(replay(),/BUSTER_DELIVERY_RECEIPT_CAPACITY_EXCEEDED/)
console.log('full',acks,reads,(await open().readExecutionGraphs()).length,(await open().completed(job,status)).state,!!(await reopen().header(job.jobId)).deliveredAt)
})

~~~

### t05-blob.mts

~~~ts
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import {createRemotePlanJob} from '../../../skills/nova/core/test-gates/remote-dispatch.ts';
import {attestSourceSnapshot} from '@kubeclaw/pipeline-test-gate-contract';
import {plan,completed} from '../../fixtures/test-gate/remote-plan.mts';
import {FileBusterPlanJobStore} from '../../../skills/buster/engine/test-gates/remote-plan-service.ts';
import {runDirectory} from '../../../skills/buster/engine/test-gates/run-records.ts';
import {retentionPolicy} from '../../../skills/buster/engine/test-gates/run-retention.ts';
const now='2026-11-10T00:00:00.000Z';const after=(days:number)=>new Date(Date.parse(now)+days*86400000).toISOString();
function fixture(t:test.TestContext,retention?:{mode:'retain_days';days:number},archiveBytes=22){
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'buster-run-retention-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const keys=crypto.generateKeyPairSync('ed25519'),archive=crypto.randomBytes(archiveBytes);const definition=plan('blocking',null);
 const snapshot=attestSourceSnapshot({schemaVersion:'source-snapshot.v1',sourceType:'git-commit',pipelineStageId:'stage:test',repositoryId:'repository:test',revision:'git:'+'a'.repeat(40),tree:'git:'+'b'.repeat(40),archiveContentDigest:'sha256:'+crypto.createHash('sha256').update(archive).digest('hex'),archiveSizeBytes:archive.length,creatorAuthority:'nova:test'},keys.privateKey.export({type:'pkcs8',format:'pem'}));
 const make=(id:string)=>createRemotePlanJob({idempotencyKey:id,pipelineStageId:'stage:test',plan:definition,sourceSnapshot:snapshot,repositoryArchive:archive,grants:new Map(),maximumConcurrency:1,submittedAt:now});
 const options={recordLimits:{maximumRecords:100,maximumBytes:16777216,maximumRecordBytes:1048576},maximumArchiveBytes:1048576,maximumResultBytes:1048576,maximumResultStoreBytes:16777216,trustedSourceAuthority:'nova:test',sourceAttestationPublicKey:keys.publicKey.export({type:'spki',format:'pem'}),...(retention?{retention}:{})};
 const store=new FileBusterPlanJobStore(root+'/state',options),runtime=root+'/runtime';
 const done=async(id:string)=>{const job=make(id);await store.accept(job,now);await store.transition(job.jobId,['accepted'],'running',now);const body=Buffer.from('synthetic evidence')
 const artifact={type:'log',artifactId:'artifact:test',contentDigest:'sha256:'+crypto.createHash('sha256').update(body).digest('hex'),sizeBytes:body.length,mediaType:'text/plain',storageUrl:'file://'+runDirectory(runtime,job.jobId)+'/test.log'}
 const output=completed(job,{outcome:'passed',artifact});await store.complete(job.jobId,output.result,now);fs.mkdirSync(runDirectory(runtime,job.jobId),{recursive:true});fs.writeFileSync(path.join(runDirectory(runtime,job.jobId),'test.log'),'synthetic evidence');return {job,output};};
 return {root,store,runtime,make,done,options};
}
import {BusterRemotePlanService} from '../../../skills/buster/engine/test-gates/remote-plan-service.ts'
import {createBusterRemotePlanHttpServer} from '../../../skills/buster/engine/test-gates/remote-plan-http.ts'
import {HttpRemotePlanTransport} from '../../../skills/nova/core/test-gates/remote-dispatch.ts'
import {FileNovaGateImportStore,NovaRemoteGateImporter} from '../../../skills/nova/core/test-gates/remote-result-import.ts'
import fsp from 'node:fs/promises'
for(const d of [2,14])for(const mode of ['pre','drop','first'])test('T05-B-'+d+mode, async t=>{
const f=fixture(t,d===2?{mode:'retain_days',days:d}:undefined),{job}=await f.done('T05-B-'+d+mode),id=job.jobId
const stamp=m=>new Date(Date.parse(now)+d*86400000+m).toISOString()
const jobdir=runDirectory(f.root+'/state/jobs',id),rt=runDirectory(f.runtime,id)
const file=runDirectory(f.root+'/state/receipts',id)+'.json', receipt=()=>fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):null
let store=f.store, clock=stamp(-1),posts=0,reads=0,blobs=0,drop=mode==='drop',lost=false,server,watch
const open=async()=>{
store=new FileBusterPlanJobStore(f.root+'/state',f.options)
let service=new BusterRemotePlanService({store,runtimeRoot:f.runtime,workerRevision:'a'.repeat(40),tarExecutable:'/usr/bin/tar',maximumExtractedBytes:1048576,allowedCapabilities:new Set(),now:()=>new Date(clock)})
const token='synthetic-local-test-token-00000000'
server=createBusterRemotePlanHttpServer({service,token,maximumRequestBytes:1048576,maximumResponseBytes:1048576,maximumResultBytes:1048576})
server.prependListener('request',(req,res)=>{
 if(req.url.includes('/evidence/'))blobs++
 if(req.url.includes('/results/')){
 reads++
 if(mode==='pre'&&!lost){res.writeHead=(status)=>{assert.equal(status,200);assert.equal(receipt(),null);lost=true;req.socket.destroy();return res};res.end=()=>res}
 }
 if(req.url.endsWith('/delivered')){
 posts++
 if(drop){res.writeHead=(status)=>{assert.equal(status,200);assert.equal(receipt().deliveredAt,clock);lost=true;drop=false;req.socket.destroy();return res};res.end=()=>res}
 }
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const tx=new HttpRemotePlanTransport({endpoint:'http://127.0.0.1:'+server.address().port,token,maximumResponseBytes:1048576,maximumResultBytes:1048576})
let imports=new FileNovaGateImportStore(f.root+'/nova-import',{recordLimits:f.options.recordLimits,maximumEvidenceStoreBytes:1048576})
return {imports,tx,importer:new NovaRemoteGateImporter({store:imports,evidence:tx,results:tx,maximumEvidenceBytes:1048576,maximumResultBytes:1048576})}
}
const close=async()=>{server.closeAllConnections();await new Promise(r=>server.close(r))}
t.after(close)
let a=await open()
const snap=async label=>console.log(d,mode,label,JSON.stringify({job:fs.existsSync(jobdir),runtime:fs.existsSync(rt),ack:receipt()?.deliveredAt,deleted:receipt()?.deletedAt,graphs:(await a.imports.readExecutionGraphs()).length,posts,reads,blobs,lost}))
const run=async()=>{try{return (await a.importer.import(job,await a.tx.status(id),AbortSignal.timeout(6000))).state}catch(e){return e.message}}
assert.equal((await store.collectRetention(clock,f.runtime,new Set())).deleted.length,0)
console.log('first',await run());if(mode!=='first')assert.ok(lost);await snap('first')
clock=stamp(0)
await store.collectRetention(clock,f.runtime,new Set())
await close();clock=stamp(1);a=await open()
await snap('reopened')
console.log('removed',(await store.collectRetention(clock,f.runtime,new Set())).deleted.length)
const resumed=await run(); console.log('resume',resumed); assert.equal(resumed,mode==='pre'?'NOVA_REMOTE_RESULT_HTTP_410':'passed');assert.equal(blobs,mode==='pre'?0:1);assert.equal(posts,mode==='pre'?0:2);assert.equal((await a.imports.readExecutionGraphs()).length,mode==='pre'?0:1);assert.equal(reads,mode==='pre'?2:1)
await snap('final')
console.log('again',(await store.collectRetention(stamp(2),f.runtime,new Set())).deleted.length)
})

~~~

### t05-replay.mts

~~~ts
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import {createRemotePlanJob} from '../../../skills/nova/core/test-gates/remote-dispatch.ts';
import {attestSourceSnapshot} from '@kubeclaw/pipeline-test-gate-contract';
import {plan,completed} from '../../fixtures/test-gate/remote-plan.mts';
import {FileBusterPlanJobStore} from '../../../skills/buster/engine/test-gates/remote-plan-service.ts';
import {runDirectory} from '../../../skills/buster/engine/test-gates/run-records.ts';
import {retentionPolicy} from '../../../skills/buster/engine/test-gates/run-retention.ts';
const now='2026-11-10T00:00:00.000Z';const after=(days:number)=>new Date(Date.parse(now)+days*86400000).toISOString();
function fixture(t:test.TestContext,retention?:{mode:'retain_days';days:number},archiveBytes=22){
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'buster-run-retention-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const keys=crypto.generateKeyPairSync('ed25519'),archive=crypto.randomBytes(archiveBytes);const definition=plan('blocking',null);
 const snapshot=attestSourceSnapshot({schemaVersion:'source-snapshot.v1',sourceType:'git-commit',pipelineStageId:'stage:test',repositoryId:'repository:test',revision:'git:'+'a'.repeat(40),tree:'git:'+'b'.repeat(40),archiveContentDigest:'sha256:'+crypto.createHash('sha256').update(archive).digest('hex'),archiveSizeBytes:archive.length,creatorAuthority:'nova:test'},keys.privateKey.export({type:'pkcs8',format:'pem'}));
 const make=(id:string)=>createRemotePlanJob({idempotencyKey:id,pipelineStageId:'stage:test',plan:definition,sourceSnapshot:snapshot,repositoryArchive:archive,grants:new Map(),maximumConcurrency:1,submittedAt:now});
 const options={recordLimits:{maximumRecords:100,maximumBytes:16777216,maximumRecordBytes:1048576},maximumArchiveBytes:1048576,maximumResultBytes:1048576,maximumResultStoreBytes:16777216,trustedSourceAuthority:'nova:test',sourceAttestationPublicKey:keys.publicKey.export({type:'spki',format:'pem'}),...(retention?{retention}:{})};
 const store=new FileBusterPlanJobStore(root+'/state',options),runtime=root+'/runtime';
 const done=async(id:string)=>{const job=make(id);await store.accept(job,now);await store.transition(job.jobId,['accepted'],'running',now);const body=Buffer.from('synthetic evidence')
 const artifact={type:'log',artifactId:'artifact:test',contentDigest:'sha256:'+crypto.createHash('sha256').update(body).digest('hex'),sizeBytes:body.length,mediaType:'text/plain',storageUrl:'file://'+runDirectory(runtime,job.jobId)+'/test.log'}
 const output=completed(job,{outcome:'passed',artifact});await store.complete(job.jobId,output.result,now);fs.mkdirSync(runDirectory(runtime,job.jobId),{recursive:true});fs.writeFileSync(path.join(runDirectory(runtime,job.jobId),'test.log'),'synthetic evidence');return {job,output};};
 return {root,store,runtime,make,done,options};
}
import {BusterRemotePlanService} from '../../../skills/buster/engine/test-gates/remote-plan-service.ts'
import {createBusterRemotePlanHttpServer} from '../../../skills/buster/engine/test-gates/remote-plan-http.ts'
import {HttpRemotePlanTransport} from '../../../skills/nova/core/test-gates/remote-dispatch.ts'
import {FileNovaGateImportStore,NovaRemoteGateImporter} from '../../../skills/nova/core/test-gates/remote-result-import.ts'
import fsp from 'node:fs/promises'
for(const [d,mode] of [[2,'drop'],[2,'mid'],[14,'mid']])test('T05-R-'+d+mode, async t=>{
const f=fixture(t,d===2?{mode:'retain_days',days:d}:undefined),{job}=await f.done('T05-R-'+d+mode),id=job.jobId
const stamp=m=>new Date(Date.parse(now)+d*86400000+m).toISOString()
const jobdir=runDirectory(f.root+'/state/jobs',id),rt=runDirectory(f.runtime,id)
const file=runDirectory(f.root+'/state/receipts',id)+'.json', receipt=()=>fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):null
let store=f.store, clock=stamp(-1),posts=0,reads=0,blobs=0,drop=mode==='drop',lost=false,server,watch
const open=async()=>{
store=new FileBusterPlanJobStore(f.root+'/state',f.options)
let service=new BusterRemotePlanService({store,runtimeRoot:f.runtime,workerRevision:'a'.repeat(40),tarExecutable:'/usr/bin/tar',maximumExtractedBytes:1048576,allowedCapabilities:new Set(),now:()=>new Date(clock)})
const token='synthetic-local-test-token-00000000'
server=createBusterRemotePlanHttpServer({service,token,maximumRequestBytes:1048576,maximumResponseBytes:1048576,maximumResultBytes:1048576})
server.prependListener('request',(req,res)=>{
 if(req.url.includes('/evidence/'))blobs++
 if(req.url.includes('/results/')){
 reads++
 if(mode==='pre'&&!lost){res.writeHead=(status)=>{assert.equal(status,200);assert.equal(receipt(),null);lost=true;req.socket.destroy();return res};res.end=()=>res}
 }
 if(req.url.endsWith('/delivered')){
 posts++
 if(drop){res.writeHead=(status)=>{assert.equal(status,200);assert.equal(receipt().deliveredAt,clock);lost=true;drop=false;req.socket.destroy();return res};res.end=()=>res}
 }
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const tx=new HttpRemotePlanTransport({endpoint:'http://127.0.0.1:'+server.address().port,token,maximumResponseBytes:1048576,maximumResultBytes:1048576})
let imports=new FileNovaGateImportStore(f.root+'/nova-import',{recordLimits:f.options.recordLimits,maximumEvidenceStoreBytes:1048576})
return {imports,tx,importer:new NovaRemoteGateImporter({store:imports,evidence:tx,results:tx,maximumEvidenceBytes:1048576,maximumResultBytes:1048576})}
}
const close=async()=>{server.closeAllConnections();await new Promise(r=>server.close(r))}
t.after(close)
let a=await open()
const snap=async label=>console.log(d,mode,label,JSON.stringify({job:fs.existsSync(jobdir),runtime:fs.existsSync(rt),ack:receipt()?.deliveredAt,deleted:receipt()?.deletedAt,graphs:(await a.imports.readExecutionGraphs()).length,posts,reads,blobs,lost}))
const run=async()=>{try{return (await a.importer.import(job,await a.tx.status(id),AbortSignal.timeout(6000))).state}catch(e){return e.message}}
assert.equal((await store.collectRetention(clock,f.runtime,new Set())).deleted.length,0)
if(mode==='drop'){
assert.equal(await run(),'NOVA_REMOTE_DELIVERY_NETWORK_ERROR')
await close();a=await open();await snap('first-reopen')
assert.equal(receipt().deletedAt,null);assert.equal((await a.imports.readExecutionGraphs()).length,1)
assert.equal(await run(),'passed');await snap('before-expiry')
assert.equal(receipt().deletedAt,null)
clock=stamp(0)
assert.equal((await store.collectRetention(clock,f.runtime,new Set([id]))).deleted.length,0)
await snap('protected')
assert.equal((await store.collectRetention(clock,f.runtime,new Set())).deleted.length,1)
}else{
clock=stamp(0)
const orig=fsp.rm
try{fsp.rm=async(file,opts)=>{if(file===rt)return orig(file,opts);assert.equal(file,jobdir);assert.equal(receipt().purgeRequestedAt,clock);assert.equal(fs.existsSync(rt),false);throw new Error('T05_MID')};await assert.rejects(store.collectRetention(clock,f.runtime,new Set()),/T05_MID/)}finally{fsp.rm=orig}
}
await close();clock=stamp(1);a=await open()
await snap('reopened')
if(mode==='mid'){
assert.equal(fs.existsSync(jobdir),true)
assert.equal(fs.existsSync(rt),false)
assert.equal(receipt().deletedAt,null)
assert.equal(await run(),'NOVA_REMOTE_EVIDENCE_HTTP_500')
await snap('mid-import')
assert.equal((await store.collectRetention(clock,f.runtime,new Set())).deleted.length,1)
}
const resumed=await run(); console.log('resume',resumed)
await snap('final')
assert.equal(resumed,mode==='mid'?'NOVA_REMOTE_RESULT_HTTP_410':'passed')
assert.equal(posts,mode==='mid'?0:3);assert.equal((await a.imports.readExecutionGraphs()).length,mode==='mid'?0:1);assert.equal(reads,mode==='mid'?2:1)
console.log('again',(await store.collectRetention(stamp(2),f.runtime,new Set())).deleted.length)
})

~~~

### t05-recover.mts

~~~ts
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import {createRemotePlanJob} from '../../../skills/nova/core/test-gates/remote-dispatch.ts';
import {attestSourceSnapshot} from '@kubeclaw/pipeline-test-gate-contract';
import {plan,completed} from '../../fixtures/test-gate/remote-plan.mts';
import {FileBusterPlanJobStore} from '../../../skills/buster/engine/test-gates/remote-plan-service.ts';
import {runDirectory} from '../../../skills/buster/engine/test-gates/run-records.ts';
import {retentionPolicy} from '../../../skills/buster/engine/test-gates/run-retention.ts';
const now='2026-11-10T00:00:00.000Z';const after=(days:number)=>new Date(Date.parse(now)+days*86400000).toISOString();
function fixture(t:test.TestContext,retention?:{mode:'retain_days';days:number},archiveBytes=22){
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'buster-run-retention-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const keys=crypto.generateKeyPairSync('ed25519'),archive=crypto.randomBytes(archiveBytes);const definition=plan('blocking',null);
 const snapshot=attestSourceSnapshot({schemaVersion:'source-snapshot.v1',sourceType:'git-commit',pipelineStageId:'stage:test',repositoryId:'repository:test',revision:'git:'+'a'.repeat(40),tree:'git:'+'b'.repeat(40),archiveContentDigest:'sha256:'+crypto.createHash('sha256').update(archive).digest('hex'),archiveSizeBytes:archive.length,creatorAuthority:'nova:test'},keys.privateKey.export({type:'pkcs8',format:'pem'}));
 const make=(id:string)=>createRemotePlanJob({idempotencyKey:id,pipelineStageId:'stage:test',plan:definition,sourceSnapshot:snapshot,repositoryArchive:archive,grants:new Map(),maximumConcurrency:1,submittedAt:now});
 const options={recordLimits:{maximumRecords:100,maximumBytes:16777216,maximumRecordBytes:1048576},maximumArchiveBytes:1048576,maximumResultBytes:1048576,maximumResultStoreBytes:16777216,trustedSourceAuthority:'nova:test',sourceAttestationPublicKey:keys.publicKey.export({type:'spki',format:'pem'}),...(retention?{retention}:{})};
 const store=new FileBusterPlanJobStore(root+'/state',options),runtime=root+'/runtime';
 const done=async(id:string)=>{const job=make(id);await store.accept(job,now);await store.transition(job.jobId,['accepted'],'running',now);const body=Buffer.from('synthetic evidence')
 const artifact={type:'log',artifactId:'artifact:test',contentDigest:'sha256:'+crypto.createHash('sha256').update(body).digest('hex'),sizeBytes:body.length,mediaType:'text/plain',storageUrl:'file://'+runDirectory(runtime,job.jobId)+'/test.log'}
 const output=completed(job,{outcome:'passed',artifact});await store.complete(job.jobId,output.result,now);fs.mkdirSync(runDirectory(runtime,job.jobId),{recursive:true});fs.writeFileSync(path.join(runDirectory(runtime,job.jobId),'test.log'),'synthetic evidence');return {job,output};};
 return {root,store,runtime,make,done,options};
}
import {BusterRemotePlanService} from '../../../skills/buster/engine/test-gates/remote-plan-service.ts'
import {createBusterRemotePlanHttpServer} from '../../../skills/buster/engine/test-gates/remote-plan-http.ts'
import {HttpRemotePlanTransport} from '../../../skills/nova/core/test-gates/remote-dispatch.ts'
import {FileNovaGateImportStore,NovaRemoteGateImporter} from '../../../skills/nova/core/test-gates/remote-result-import.ts'
import fsp from 'node:fs/promises'
for(const [d,mode] of [[2,'mid'],[14,'mid']])test('T05-W-'+d+mode, async t=>{
const f=fixture(t,d===2?{mode:'retain_days',days:d}:undefined),{job}=await f.done('T05-W-'+d+mode),id=job.jobId
const stamp=m=>new Date(Date.parse(now)+d*86400000+m).toISOString()
const jobdir=runDirectory(f.root+'/state/jobs',id),rt=runDirectory(f.runtime,id)
const file=runDirectory(f.root+'/state/receipts',id)+'.json', receipt=()=>fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):null
let store=f.store, clock=stamp(-1),posts=0,reads=0,blobs=0,drop=mode==='drop',lost=false,server,watch
const open=async()=>{
store=new FileBusterPlanJobStore(f.root+'/state',f.options)
let service=new BusterRemotePlanService({store,runtimeRoot:f.runtime,workerRevision:'a'.repeat(40),tarExecutable:'/usr/bin/tar',maximumExtractedBytes:1048576,allowedCapabilities:new Set(),now:()=>new Date(clock)})
const token='synthetic-local-test-token-00000000'
server=createBusterRemotePlanHttpServer({service,token,maximumRequestBytes:1048576,maximumResponseBytes:1048576,maximumResultBytes:1048576})
server.prependListener('request',(req,res)=>{
 if(req.url.includes('/evidence/'))blobs++
 if(req.url.includes('/results/')){
 reads++
 if(mode==='pre'&&!lost){res.writeHead=(status)=>{assert.equal(status,200);assert.equal(receipt(),null);lost=true;req.socket.destroy();return res};res.end=()=>res}
 }
 if(req.url.endsWith('/delivered')){
 posts++
 if(drop){res.writeHead=(status)=>{assert.equal(status,200);assert.equal(receipt().deliveredAt,clock);lost=true;drop=false;req.socket.destroy();return res};res.end=()=>res}
 }
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const tx=new HttpRemotePlanTransport({endpoint:'http://127.0.0.1:'+server.address().port,token,maximumResponseBytes:1048576,maximumResultBytes:1048576})
let imports=new FileNovaGateImportStore(f.root+'/nova-import',{recordLimits:f.options.recordLimits,maximumEvidenceStoreBytes:1048576})
return {imports,tx,importer:new NovaRemoteGateImporter({store:imports,evidence:tx,results:tx,maximumEvidenceBytes:1048576,maximumResultBytes:1048576})}
}
const close=async()=>{server.closeAllConnections();await new Promise(r=>server.close(r))}
t.after(close)
let a=await open()
const snap=async label=>console.log(d,mode,label,JSON.stringify({job:fs.existsSync(jobdir),runtime:fs.existsSync(rt),ack:receipt()?.deliveredAt,deleted:receipt()?.deletedAt,graphs:(await a.imports.readExecutionGraphs()).length,posts,reads,blobs,lost}))
const run=async()=>{try{return (await a.importer.import(job,await a.tx.status(id),AbortSignal.timeout(6000))).state}catch(e){return e.message}}
assert.equal((await store.collectRetention(clock,f.runtime,new Set())).deleted.length,0)
if(mode==='drop'){
assert.equal(await run(),'NOVA_REMOTE_DELIVERY_NETWORK_ERROR')
await close();a=await open();await snap('first-reopen')
assert.equal(receipt().deletedAt,null);assert.equal((await a.imports.readExecutionGraphs()).length,1)
assert.equal(await run(),'passed');await snap('before-expiry')
assert.equal(receipt().deletedAt,null)
clock=stamp(0)
assert.equal((await store.collectRetention(clock,f.runtime,new Set([id]))).deleted.length,0)
await snap('protected')
assert.equal((await store.collectRetention(clock,f.runtime,new Set())).deleted.length,1)
}else{
clock=stamp(0)
const orig=fsp.rm
try{fsp.rm=async(file,opts)=>{if(file===rt)return orig(file,opts);assert.equal(file,jobdir);assert.equal(receipt().purgeRequestedAt,clock);assert.equal(fs.existsSync(rt),false);throw new Error('T05_MID')};await assert.rejects(store.collectRetention(clock,f.runtime,new Set()),/T05_MID/)}finally{fsp.rm=orig}
}
await close();clock=stamp(1);a=await open()
await snap('reopened')
if(mode==='mid'){
assert.equal(fs.existsSync(jobdir),true)
assert.equal(fs.existsSync(rt),false)
assert.equal(receipt().deletedAt,null)
assert.equal(receipt().deliveredAt,null)
assert.equal((await a.imports.readExecutionGraphs()).length,0)
assert.equal((await store.collectRetention(clock,f.runtime,new Set())).deleted.length,1)
}
const result=await run(); console.log('after GC',result)
await snap('after')
assert.equal(result,'NOVA_REMOTE_RESULT_HTTP_410')
assert.equal(receipt().deliveredAt,null)
assert.equal(reads,1);assert.equal(blobs,0);assert.equal(posts,0)
assert.equal((await a.imports.readExecutionGraphs()).length,0)
assert.equal((await store.collectRetention(stamp(2),f.runtime,new Set())).deleted.length,0)
})

~~~

### t05-final.mts

~~~ts
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import {createRemotePlanJob} from '../../../skills/nova/core/test-gates/remote-dispatch.ts';
import {attestSourceSnapshot} from '@kubeclaw/pipeline-test-gate-contract';
import {plan,completed} from '../../fixtures/test-gate/remote-plan.mts';
import {FileBusterPlanJobStore} from '../../../skills/buster/engine/test-gates/remote-plan-service.ts';
import {runDirectory} from '../../../skills/buster/engine/test-gates/run-records.ts';
import {retentionPolicy} from '../../../skills/buster/engine/test-gates/run-retention.ts';
const now='2026-11-10T00:00:00.000Z';const after=(days:number)=>new Date(Date.parse(now)+days*86400000).toISOString();
function fixture(t:test.TestContext,retention?:{mode:'retain_days';days:number},archiveBytes=22){
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'buster-run-retention-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const keys=crypto.generateKeyPairSync('ed25519'),archive=crypto.randomBytes(archiveBytes);const definition=plan('blocking',null);
 const snapshot=attestSourceSnapshot({schemaVersion:'source-snapshot.v1',sourceType:'git-commit',pipelineStageId:'stage:test',repositoryId:'repository:test',revision:'git:'+'a'.repeat(40),tree:'git:'+'b'.repeat(40),archiveContentDigest:'sha256:'+crypto.createHash('sha256').update(archive).digest('hex'),archiveSizeBytes:archive.length,creatorAuthority:'nova:test'},keys.privateKey.export({type:'pkcs8',format:'pem'}));
 const make=(id:string)=>createRemotePlanJob({idempotencyKey:id,pipelineStageId:'stage:test',plan:definition,sourceSnapshot:snapshot,repositoryArchive:archive,grants:new Map(),maximumConcurrency:1,submittedAt:now});
 const options={recordLimits:{maximumRecords:100,maximumBytes:16777216,maximumRecordBytes:1048576},maximumArchiveBytes:1048576,maximumResultBytes:1048576,maximumResultStoreBytes:16777216,trustedSourceAuthority:'nova:test',sourceAttestationPublicKey:keys.publicKey.export({type:'spki',format:'pem'}),...(retention?{retention}:{})};
 const store=new FileBusterPlanJobStore(root+'/state',options),runtime=root+'/runtime';
 const done=async(id:string)=>{const job=make(id);await store.accept(job,now);await store.transition(job.jobId,['accepted'],'running',now);const output=completed(job,{outcome:'passed'});await store.complete(job.jobId,output.result,now);fs.mkdirSync(runDirectory(runtime,job.jobId),{recursive:true});fs.writeFileSync(path.join(runDirectory(runtime,job.jobId),'test.log'),'synthetic evidence');return {job,output};};
 return {root,store,runtime,make,done,options};
}
import {BusterRemotePlanService} from '../../../skills/buster/engine/test-gates/remote-plan-service.ts'
import {createBusterRemotePlanHttpServer} from '../../../skills/buster/engine/test-gates/remote-plan-http.ts'
import {HttpRemotePlanTransport} from '../../../skills/nova/core/test-gates/remote-dispatch.ts'
import {FileNovaGateImportStore,NovaRemoteGateImporter} from '../../../skills/nova/core/test-gates/remote-result-import.ts'
import fsp from 'node:fs/promises'
for(const d of [2,14])for(const mode of ['unconfirmed','drop','first'])test('T05-S-'+d+mode, async t=>{
const f=fixture(t,d===2?{mode:'retain_days',days:d}:undefined),{job}=await f.done('T05-S-'+d+mode),id=job.jobId
const stamp=m=>new Date(Date.parse(now)+d*86400000+m).toISOString()
const jobdir=runDirectory(f.root+'/state/jobs',id),rt=runDirectory(f.runtime,id)
const file=runDirectory(f.root+'/state/receipts',id)+'.json', receipt=()=>fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):null
let store=f.store, clock=stamp(-1),posts=0,reads=0,drop=mode==='drop',lost=false,server,watch
const open=async()=>{
store=new FileBusterPlanJobStore(f.root+'/state',f.options)
let service=new BusterRemotePlanService({store,runtimeRoot:f.runtime,workerRevision:'a'.repeat(40),tarExecutable:'/usr/bin/tar',maximumExtractedBytes:1048576,allowedCapabilities:new Set(),now:()=>new Date(clock)})
const token='synthetic-local-test-token-00000000'
server=createBusterRemotePlanHttpServer({service,token,maximumRequestBytes:1048576,maximumResponseBytes:1048576,maximumResultBytes:1048576})
server.prependListener('request',(req,res)=>{
 if(req.url.includes('/results/'))reads++
 if(req.url.endsWith('/delivered')){
 posts++
 if(drop){res.writeHead=(status)=>{assert.equal(status,200);assert.equal(receipt().deliveredAt,clock);lost=true;drop=false;req.socket.destroy();return res};res.end=()=>res}
 }
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const tx=new HttpRemotePlanTransport({endpoint:'http://127.0.0.1:'+server.address().port,token,maximumResponseBytes:1048576,maximumResultBytes:1048576})
let imports=new FileNovaGateImportStore(f.root+'/nova-import',{recordLimits:f.options.recordLimits,maximumEvidenceStoreBytes:1048576})
return {imports,tx,importer:new NovaRemoteGateImporter({store:imports,evidence:tx,results:tx,maximumEvidenceBytes:1048576,maximumResultBytes:1048576})}
}
const close=async()=>{server.closeAllConnections();await new Promise(r=>server.close(r))}
t.after(close)
let a=await open()
const snap=async label=>console.log(d,mode,label,JSON.stringify({job:fs.existsSync(jobdir),runtime:fs.existsSync(rt),ack:receipt()?.deliveredAt,deleted:receipt()?.deletedAt,graphs:(await a.imports.readExecutionGraphs()).length,posts,reads,lost}))
const run=async()=>{try{return (await a.importer.import(job,await a.tx.status(id),AbortSignal.timeout(6000))).state}catch(e){return e.message}}
assert.equal((await store.collectRetention(clock,f.runtime,new Set())).deleted.length,0)
if(mode!=='unconfirmed'){console.log('first',await run());if(mode==='drop')assert.ok(lost)}
clock=stamp(0)
if(mode==='unconfirmed'){
const orig=fsp.rm
try{fsp.rm=async file=>{assert.equal(file,rt);assert.equal(receipt().purgeRequestedAt,clock);throw new Error('T05_STOP')};await assert.rejects(store.collectRetention(clock,f.runtime,new Set()),/T05_STOP/)}finally{fsp.rm=orig}
}else await store.collectRetention(clock,f.runtime,new Set())
await close();clock=stamp(1);a=await open()
await snap('reopened')
console.log('removed',(await store.collectRetention(clock,f.runtime,new Set())).deleted.length)
console.log('resume',await run())
await snap('final')
console.log('again',(await store.collectRetention(stamp(2),f.runtime,new Set())).deleted.length)
})

~~~

### t05-capacity.mts

~~~ts
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import {createRemotePlanJob} from '../../../skills/nova/core/test-gates/remote-dispatch.ts';
import {attestSourceSnapshot} from '@kubeclaw/pipeline-test-gate-contract';
import {plan,completed} from '../../fixtures/test-gate/remote-plan.mts';
import {FileBusterPlanJobStore} from '../../../skills/buster/engine/test-gates/remote-plan-service.ts';
import {runDirectory} from '../../../skills/buster/engine/test-gates/run-records.ts';
import {retentionPolicy} from '../../../skills/buster/engine/test-gates/run-retention.ts';
const now='2026-11-10T00:00:00.000Z';const after=(days:number)=>new Date(Date.parse(now)+days*86400000).toISOString();
function fixture(t:test.TestContext,retention?:{mode:'retain_days';days:number},archiveBytes=22){
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'buster-run-retention-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const keys=crypto.generateKeyPairSync('ed25519'),archive=crypto.randomBytes(archiveBytes);const definition=plan('blocking',null);
 const snapshot=attestSourceSnapshot({schemaVersion:'source-snapshot.v1',sourceType:'git-commit',pipelineStageId:'stage:test',repositoryId:'repository:test',revision:'git:'+'a'.repeat(40),tree:'git:'+'b'.repeat(40),archiveContentDigest:'sha256:'+crypto.createHash('sha256').update(archive).digest('hex'),archiveSizeBytes:archive.length,creatorAuthority:'nova:test'},keys.privateKey.export({type:'pkcs8',format:'pem'}));
 const make=(id:string)=>createRemotePlanJob({idempotencyKey:id,pipelineStageId:'stage:test',plan:definition,sourceSnapshot:snapshot,repositoryArchive:archive,grants:new Map(),maximumConcurrency:1,submittedAt:now});
 const options={recordLimits:{maximumRecords:100,maximumBytes:16777216,maximumRecordBytes:1048576},maximumArchiveBytes:1048576,maximumResultBytes:1048576,maximumResultStoreBytes:16777216,trustedSourceAuthority:'nova:test',sourceAttestationPublicKey:keys.publicKey.export({type:'spki',format:'pem'}),...(retention?{retention}:{})};
 const store=new FileBusterPlanJobStore(root+'/state',options),runtime=root+'/runtime';
 const done=async(id:string)=>{const job=make(id);await store.accept(job,now);await store.transition(job.jobId,['accepted'],'running',now);const body=Buffer.from('synthetic evidence')
 const artifact={type:'log',artifactId:'artifact:test',contentDigest:'sha256:'+crypto.createHash('sha256').update(body).digest('hex'),sizeBytes:body.length,mediaType:'text/plain',storageUrl:'file://'+runDirectory(runtime,job.jobId)+'/test.log'}
 const output=completed(job,{outcome:'passed',artifact});await store.complete(job.jobId,output.result,now);fs.mkdirSync(runDirectory(runtime,job.jobId),{recursive:true});fs.writeFileSync(path.join(runDirectory(runtime,job.jobId),'test.log'),'synthetic evidence');return {job,output};};
 return {root,store,runtime,make,done,options};
}
import {BusterRemotePlanService} from '../../../skills/buster/engine/test-gates/remote-plan-service.ts'
import {createBusterRemotePlanHttpServer} from '../../../skills/buster/engine/test-gates/remote-plan-http.ts'
import {HttpRemotePlanTransport} from '../../../skills/nova/core/test-gates/remote-dispatch.ts'
import {FileNovaGateImportStore,NovaRemoteGateImporter} from '../../../skills/nova/core/test-gates/remote-result-import.ts'
import fsp from 'node:fs/promises'
for(const d of [2])for(const mode of ['drop'])test('T05-C-'+d+mode, async t=>{
const f=fixture(t,d===2?{mode:'retain_days',days:d}:undefined),{job}=await f.done('T05-C-'+d+mode),id=job.jobId
const stamp=m=>new Date(Date.parse(now)+d*86400000+m).toISOString()
const jobdir=runDirectory(f.root+'/state/jobs',id),rt=runDirectory(f.runtime,id)
const file=runDirectory(f.root+'/state/receipts',id)+'.json', receipt=()=>fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):null
let store=f.store, clock=stamp(-1),posts=0,reads=0,blobs=0,drop=mode==='drop',lost=false,server,watch
const open=async()=>{
store=new FileBusterPlanJobStore(f.root+'/state',f.options)
let service=new BusterRemotePlanService({store,runtimeRoot:f.runtime,workerRevision:'a'.repeat(40),tarExecutable:'/usr/bin/tar',maximumExtractedBytes:1048576,allowedCapabilities:new Set(),now:()=>new Date(clock)})
const token='synthetic-local-test-token-00000000'
server=createBusterRemotePlanHttpServer({service,token,maximumRequestBytes:1048576,maximumResponseBytes:1048576,maximumResultBytes:1048576})
server.prependListener('request',(req,res)=>{
 if(req.url.includes('/evidence/'))blobs++
 if(req.url.includes('/results/')){
 reads++
 if(mode==='pre'&&!lost){res.writeHead=(status)=>{assert.equal(status,200);assert.equal(receipt(),null);lost=true;req.socket.destroy();return res};res.end=()=>res}
 }
 if(req.url.endsWith('/delivered')){
 posts++
 if(drop){res.writeHead=(status)=>{assert.equal(status,200);assert.equal(receipt().deliveredAt,clock);lost=true;drop=false;req.socket.destroy();return res};res.end=()=>res}
 }
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const tx=new HttpRemotePlanTransport({endpoint:'http://127.0.0.1:'+server.address().port,token,maximumResponseBytes:1048576,maximumResultBytes:1048576})
let imports=new FileNovaGateImportStore(f.root+'/nova-import',{recordLimits:{...f.options.recordLimits,maximumRecords:1},maximumEvidenceStoreBytes:1048576})
return {imports,tx,importer:new NovaRemoteGateImporter({store:imports,evidence:tx,results:tx,maximumEvidenceBytes:1048576,maximumResultBytes:1048576})}
}
const close=async()=>{server.closeAllConnections();await new Promise(r=>server.close(r))}
t.after(close)
let a=await open()
const snap=async label=>console.log(d,mode,label,JSON.stringify({job:fs.existsSync(jobdir),runtime:fs.existsSync(rt),ack:receipt()?.deliveredAt,deleted:receipt()?.deletedAt,graphs:(await a.imports.readExecutionGraphs()).length,posts,reads,blobs,lost}))
const run=async()=>{try{return (await a.importer.import(job,await a.tx.status(id),AbortSignal.timeout(6000))).state}catch(e){return e.message}}
clock=after(1)
let second=await f.done('T05-C-second')
assert.equal(await run(),'NOVA_REMOTE_DELIVERY_NETWORK_ERROR')
await close();a=await open()
await snap('before')
console.log('read completed', (await a.imports.completed(job,await a.tx.status(id)))?.state)
assert.equal(await run(),'passed')
await snap('recovered')
const secondId=second.job.jobId
try{console.log('second',await a.importer.import(second.job,await a.tx.status(secondId),AbortSignal.timeout(6000)))}catch(e){console.log('second error',e.message)}
await snap('second')
console.log('second ACK',fs.existsSync(runDirectory(f.root+'/state/receipts',secondId)+'.json'))
console.log('second job',fs.existsSync(runDirectory(f.root+'/state/jobs',secondId)))
})

~~~

### t05-full.mts

~~~ts
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import {createRemotePlanJob} from '../../../skills/nova/core/test-gates/remote-dispatch.ts';
import {attestSourceSnapshot} from '@kubeclaw/pipeline-test-gate-contract';
import {plan,completed} from '../../fixtures/test-gate/remote-plan.mts';
import {FileBusterPlanJobStore} from '../../../skills/buster/engine/test-gates/remote-plan-service.ts';
import {runDirectory} from '../../../skills/buster/engine/test-gates/run-records.ts';
import {retentionPolicy} from '../../../skills/buster/engine/test-gates/run-retention.ts';
const now='2026-11-10T00:00:00.000Z';const after=(days:number)=>new Date(Date.parse(now)+days*86400000).toISOString();
function fixture(t:test.TestContext,retention?:{mode:'retain_days';days:number},archiveBytes=22){
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'buster-run-retention-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const keys=crypto.generateKeyPairSync('ed25519'),archive=crypto.randomBytes(archiveBytes);const definition=plan('blocking',null);
 const snapshot=attestSourceSnapshot({schemaVersion:'source-snapshot.v1',sourceType:'git-commit',pipelineStageId:'stage:test',repositoryId:'repository:test',revision:'git:'+'a'.repeat(40),tree:'git:'+'b'.repeat(40),archiveContentDigest:'sha256:'+crypto.createHash('sha256').update(archive).digest('hex'),archiveSizeBytes:archive.length,creatorAuthority:'nova:test'},keys.privateKey.export({type:'pkcs8',format:'pem'}));
 const make=(id:string)=>createRemotePlanJob({idempotencyKey:id,pipelineStageId:'stage:test',plan:definition,sourceSnapshot:snapshot,repositoryArchive:archive,grants:new Map(),maximumConcurrency:1,submittedAt:now});
 const options={recordLimits:{maximumRecords:2,maximumBytes:16777216,maximumRecordBytes:1048576},maximumArchiveBytes:1048576,maximumResultBytes:1048576,maximumResultStoreBytes:16777216,trustedSourceAuthority:'nova:test',sourceAttestationPublicKey:keys.publicKey.export({type:'spki',format:'pem'}),...(retention?{retention}:{})};
 const store=new FileBusterPlanJobStore(root+'/state',options),runtime=root+'/runtime';
 const done=async(id:string)=>{const job=make(id);await store.accept(job,now);await store.transition(job.jobId,['accepted'],'running',now);const body=Buffer.from('synthetic evidence')
 const artifact={type:'log',artifactId:'artifact:test',contentDigest:'sha256:'+crypto.createHash('sha256').update(body).digest('hex'),sizeBytes:body.length,mediaType:'text/plain',storageUrl:'file://'+runDirectory(runtime,job.jobId)+'/test.log'}
 const output=completed(job,{outcome:'passed',artifact});await store.complete(job.jobId,output.result,now);fs.mkdirSync(runDirectory(runtime,job.jobId),{recursive:true});fs.writeFileSync(path.join(runDirectory(runtime,job.jobId),'test.log'),'synthetic evidence');return {job,output};};
 return {root,store,runtime,make,done,options};
}
import {BusterRemotePlanService} from '../../../skills/buster/engine/test-gates/remote-plan-service.ts'
import {createBusterRemotePlanHttpServer} from '../../../skills/buster/engine/test-gates/remote-plan-http.ts'
import {HttpRemotePlanTransport} from '../../../skills/nova/core/test-gates/remote-dispatch.ts'
import {FileNovaGateImportStore,NovaRemoteGateImporter} from '../../../skills/nova/core/test-gates/remote-result-import.ts'
import fsp from 'node:fs/promises'
for(const d of [14])for(const mode of ['full'])test('T05-F-'+d+mode, async t=>{
const f=fixture(t,d===2?{mode:'retain_days',days:d}:undefined),{job}=await f.done('T05-F-'+d+mode),id=job.jobId
const stamp=m=>new Date(Date.parse(now)+d*86400000+m).toISOString()
const jobdir=runDirectory(f.root+'/state/jobs',id),rt=runDirectory(f.runtime,id)
const file=runDirectory(f.root+'/state/receipts',id)+'.json', receipt=()=>fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):null
let store=f.store, clock=stamp(-1),posts=0,reads=0,blobs=0,drop=mode==='drop',lost=false,server,watch
const open=async()=>{
store=new FileBusterPlanJobStore(f.root+'/state',f.options)
let service=new BusterRemotePlanService({store,runtimeRoot:f.runtime,workerRevision:'a'.repeat(40),tarExecutable:'/usr/bin/tar',maximumExtractedBytes:1048576,allowedCapabilities:new Set(),now:()=>new Date(clock)})
const token='synthetic-local-test-token-00000000'
server=createBusterRemotePlanHttpServer({service,token,maximumRequestBytes:1048576,maximumResponseBytes:1048576,maximumResultBytes:1048576})
server.prependListener('request',(req,res)=>{
 if(req.url.includes('/evidence/'))blobs++
 if(req.url.includes('/results/')){
 reads++
 if(mode==='pre'&&!lost){res.writeHead=(status)=>{assert.equal(status,200);assert.equal(receipt(),null);lost=true;req.socket.destroy();return res};res.end=()=>res}
 }
 if(req.url.endsWith('/delivered')){
 posts++
 if(drop){res.writeHead=(status)=>{assert.equal(status,200);assert.equal(receipt().deliveredAt,clock);lost=true;drop=false;req.socket.destroy();return res};res.end=()=>res}
 }
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
const tx=new HttpRemotePlanTransport({endpoint:'http://127.0.0.1:'+server.address().port,token,maximumResponseBytes:1048576,maximumResultBytes:1048576})
let imports=new FileNovaGateImportStore(f.root+'/nova-import',{recordLimits:f.options.recordLimits,maximumEvidenceStoreBytes:1048576})
return {imports,tx,importer:new NovaRemoteGateImporter({store:imports,evidence:tx,results:tx,maximumEvidenceBytes:1048576,maximumResultBytes:1048576})}
}
const close=async()=>{server.closeAllConnections();await new Promise(r=>server.close(r))}
t.after(close)
let a=await open()
const snap=async label=>console.log(d,mode,label,JSON.stringify({job:fs.existsSync(jobdir),runtime:fs.existsSync(rt),ack:receipt()?.deliveredAt,deleted:receipt()?.deletedAt,graphs:(await a.imports.readExecutionGraphs()).length,posts,reads,blobs,lost}))
const run=async()=>{try{return (await a.importer.import(job,await a.tx.status(id),AbortSignal.timeout(6000))).state}catch(e){return e.message}}
clock=after(1)
for(const name of ['T05-F-a','T05-F-b']){
const {job:j,output:o}=await f.done(name)
await store.acknowledge(j.jobId,{requestDigest:j.requestDigest,resultDigest:o.result.resultDigest},clock)
assert.equal((await store.collectRetention(clock,f.runtime,new Set())).deleted.length,1)
}
console.log('receipts',fs.readdirSync(f.root+'/state/receipts').length)
console.log('first',await run())
await close();a=await open()
await snap('before')
console.log('read completed', (await a.imports.completed(job,await a.tx.status(id)))?.state)
console.log('second',await run())
await snap('after')
console.log('receipts final',fs.readdirSync(f.root+'/state/receipts').length)
try{await store.acknowledge(id,{requestDigest:job.requestDigest,resultDigest:(await store.header(id)).status.result.resultDigest},clock)}catch(e){console.log('store cause',e.message)}
})

~~~

### cross05.mts

~~~ts
import {FileDurableRecordStore} from '@kubeclaw/plugin-foundation/observability/durable-records'
import {discardLegacyJournal} from '../../../skills/buster/engine/test-gates/discard-legacy-journal.ts'
import fsp from 'node:fs/promises'
test('T05-restore',async t=>{
const f=fixture(t),a=await f.done('t05A'),b=await f.done('t05B')
const old=f.root+'/old',legacy=new FileDurableRecordStore(old,f.options.recordLimits)
for(const {job} of [a,b])await legacy.append('buster-plan-jobs',job.idempotencyKey,(await f.store.get(job.jobId)).payload)
const file=old+'/records/store.json'
console.log('old',JSON.parse(fs.readFileSync(file,'utf8')).records.length)
assert.throws(()=>new FileBusterPlanJobStore(old,f.options),/LEGACY_JOURNAL_PRESENT/)
await f.store.acknowledge(a.job.jobId,{requestDigest:a.job.requestDigest,resultDigest:a.output.result.resultDigest},now)
await f.store.collectRetention(after(1),f.runtime,new Set())
for(const dir of ['state','runtime'])fs.cpSync(f.root+'/'+dir,f.root+'/restored/'+dir,{recursive:true})
const r=new FileBusterPlanJobStore(f.root+'/restored/state',f.options)
console.log('restored',(await r.headers()).length,(await r.header(a.job.jobId)).deliveredAt, (await r.get(b.job.jobId)).payload.status.result.resultDigest===b.output.result.resultDigest,fs.readFileSync(runDirectory(f.root+'/restored/runtime',b.job.jobId)+'/test.log','utf8'))
const orig=fsp.rename
try{fsp.rename=async(x,y)=>{await orig(x,y);if(String(y).includes('/receipts/'))throw Error('T05-cut')}
await assert.rejects(discardLegacyJournal(old,f.options.recordLimits,now),/T05-cut/)}finally{fsp.rename=orig}
console.log('cut',fs.existsSync(file),fs.readdirSync(old+'/receipts').length)
const receipt=old+'/receipts/'+fs.readdirSync(old+'/receipts')[0]
const bytes=fs.readFileSync(receipt)
const obj=JSON.parse(bytes)
obj.requestDigest=obj.status.requestDigest='sha256:'+'1'.repeat(64)
fs.writeFileSync(receipt,JSON.stringify(obj))
await assert.rejects(discardLegacyJournal(old,f.options.recordLimits,now),/BUSTER_DELIVERY_CONFLICT/)
assert.ok(fs.existsSync(file))
fs.writeFileSync(receipt,bytes)
console.log(await discardLegacyJournal(old,f.options.recordLimits,now),fs.existsSync(file),fs.readdirSync(old+'/receipts').length)
console.log(await discardLegacyJournal(old,f.options.recordLimits,now))
})

for (const day of [2,14])test('T05-day-'+day,async t=>{
const f=fixture(t,day===2?{mode:'retain_days',days:2}:undefined)
const {job}=await f.done('T05-day-'+day)
for(const n of [1,2,13,14]){
const st=new FileBusterPlanJobStore(f.root+'/state',f.options)
const sweep=await st.collectRetention(after(n),f.runtime,new Set())
const h=await st.header(job.jobId)
console.log(day,n,sweep.deleted.length,h?.deliveredAt,h?.deletedAt)
assert.equal(sweep.deleted.length,Number(n===day))
assert.ok(!h?.deliveredAt)
}
})
~~~
