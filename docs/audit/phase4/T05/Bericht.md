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
- T05-QB02U mit timeout 60s node --test tests/verification/reliability/t05fullu.mts, Exit 0, 1/1, 8.526 s. Fixture wie Q19 mit durchgehend maximumRecords=2. Nach dem ersten Graphnachweis den ersten ACK-Versuch im lokalen Transport vor Buster abbrechen. Zwei weitere Jobs nacheinander abschliessen, bestätigen und sammeln, bis beide Receiptplätze belegt sind. Ein Header verbleibt. Nach Wiederöffnung liefert Replay BUSTER_DELIVERY_RECEIPT_CAPACITY_EXCEEDED, Hauptjob ohne deliveredAt. Nova completed liefert weiterhin passed, ein Graph, ein Resultatabruf, zwei ACK-Versuche für den Hauptjob, keine wirksame Bestätigung. Speicherkapazitätsfehler im Store erkennbar, HTTP-Abbildung nicht getestet. Vorprobe mit nur bei Wiederöffnung verkleinertem Limit nicht als eigene Wirkung gewertet.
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

`timeout 90 node --test restore05.mts` in tests/verification/reliability. Für die Wiederholung Zeilen 1–23 von buster-run-retention.test.mts unverändert vor den folgenden Block setzen. Nach Quittierung und Sammlung von A vollständige ruhende Wurzeln auf leeres Ziel kopiert. Ein verbleibender Job B mit passendem Ergebnisdigest und lesbarer test.log, eine separate Quittung A. Der Altbestand mit zwei abgeschlossenen Records wird beim Normalstart abgewiesen. Der explizite Verwerfungspfad wurde direkt nach erster Umbenennung unterbrochen, vor Rückkehr des Schreibaufrufs. Journal noch vorhanden, eine Quittung. Neuer Aufruf verarbeitet zwei Records (7066 Byte), danach zwei Quittungen, kein Journal. Weiterer Aufruf ohne Wirkung. Dies ist eine Verwerfung, kein Import alter Ergebnisse. Bestehende Quittung und Datenablage getrennt zählen. Konflikt mit abweichendem Altdigest bleibt separat zu prüfen.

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
