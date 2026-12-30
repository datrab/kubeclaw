# S6 Runde 2 · Builds, Generatoren und Verträge

Diese acht lokalen Proben betreffen 24 offene Kriterien in 21 Paketen. Zwei PASS, zwei FINDING zum selben bekannten Befund und 20 BLOCKED. Alle Kriterien ohne ausdrücklichen Änderungsvorschlag bleiben BLOCKED. Die ergänzenden Messungen und Gegenbeispiele sind keine Image-, CI- oder Linux-Freigabe. Für jede Paket/K-Kombination gilt der Bericht am Belegcommit im Register unten. Die Kopfzeile jeder Gruppe ist zugleich die lokale AC-ID.

**Gemeinsame Voraussetzungen.** D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`, Windows x64, Node 24.24.0 statt NODE_BASE 26.15.0, TS 6.0.3 mit @types/node 25.9.5 statt 24.19.5, Ajv 8.20.0 und ajv-formats 3.0.1. D-Teilkopie aus node.md ergänzt, neue Dateien über Git-Blob-ID kontrolliert, auch 22 übernommene go.mod/go.sum-Dateien erneut verglichen. Kein Originalbaum verändert. Git-sh startet mit NtCreateDirectoryObject 0xC0000022 nicht. go, npm, docker und helm fehlen im Pfad. Erneuter direkter Abruf go.dev/dl via curl scheitert an DNS 6, npm-Registry via Node an ENOTFOUND. Die Einschränkung gilt für diesen Windows-Executor. Gesonderte Linux-Nachweise anderer Prüfer sind unabhängig zu lesen.

**Reproduktion.** Frische isolierte D-Kopie. Arbeitsverzeichnis Wurzel, TMP und TEMP auf temporären Ordner setzen. Für TS Workspace-Paketkopien wie in node.md, `T` steht für `node ../node_modules/typescript/lib/_tsc.js`, `N` für `node --import ./link.mjs` mit dem dort angegebenen Hook. Skripte im Anhang in die isolierte Wurzel schreiben. Keine laufende Pipeline nötig.

**Linux-Nachlauf.** Nova, kubeclaw, ausschliesslich isoliertes Unterverzeichnis mit leerer Prozessumgebung ausser expliziten Werkzeugpfaden, eigenem HOME, TMPDIR und eigenen Caches. Node 24.24.0, TypeScript 6.0.3, Ajv 8.20.0 und ajv-formats 3.0.1 aus schreibgeschützt genutztem Werkzeugbestand. Projekt-Workspaces per Symlink über die Paketnamen. Go 1.27.5 linux/amd64, GOMAXPROCS=1, GOTOOLCHAIN=local. Modulabruf deaktiviert ausser der regulären Beschaffung des im Go-Vertrag fixierten JSON-Moduls mit Summenprüfung. Die sortierte Liste der 414 sichtbaren Pfade mit neu berechneten Git-Blob-IDs (Pfad, Leerzeichen, OID, LF) ergab wie inventory.csv SHA256 e201a363c0a7c54545f7d9453a0d36c9e8b9f4f9f82f9fa7d900a0b91325e224. Die .gitignore des Observers separat e08e9320ab149ccaf29229da946b55a0321a1488. Geprüfte Auswahl siehe Anhang. Temporären Linux-Unterordner nach Pfadprüfung entfernt und Abwesenheit kontrolliert.

## R2-B01 · A03-P005/K09 A03-P006/K09

AC35-A und AC36-D. `N tests/verification/contracts/check-pipeline-observability-contracts.mts` erreicht nach den TS-Assertions den Go-Aufruf und stoppt bei spawnSync /usr/local/go/bin/go ENOENT. `node r2cost.mjs 100` sowie 1000, 3000 und 10000 in je einem frischen Prozess prüfen eine partielle Meldung. Alle IDs sind fehlend und haben je einen Beleg, danach verweist nur das letzte Item auf other. Der erste Fall soll gültig, der zweite ungültig sein. In allen acht Fällen bestätigt.

| IDs | Gültig ms | Abweichende Zuordnung ms | Maximaler Prozess-RSS KiB |
|---:|---:|---:|---:|
|100|33,91|0,61|84024|
|1000|38,58|8,21|83708|
|3000|99,11|71,35|84064|
|10000|934,20|943,40|92440|

Erste Prüfung je Prozess einschliesslich kalter Validierung, zweite im selben Prozess. Keine statistische Latenzaussage. Unter Linux zunächst fehlender Modulcache für github.com/cyberphone/json-canonicalization. Nach normalem Abruf durch Go besteht `node tests/verification/contracts/check-pipeline-observability-contracts.mts` unverändert, phase 5.7-B, definitions 7, crossLanguageFixture true. Go-Vergleich mit dem Maximum des Lastkorpus sowie vereinbartes Zielbudget fehlen.

## R2-B02 · A03-P016/K11 A03-P017/K05 A03-P017/K11

AC16-E und AC17-E. `node scripts/generate-telemetry-contracts.mjs --check` endet bei spawnSync gofmt ENOENT. `node contracts/telemetry/v1/tests/contracts.test.mjs` scheitert an MissingRefError für ../envelope.schema.json#/properties/agent_id im Payload agent.delivery.target.payload.v1. Die in node.md beschriebene TS-Variante s6.mjs bestätigt erneut 122 Kompilierungen, 4848 Vektoren und 4793 TS-Einträge. In separater Kopie analog der Originalgegenprobe in payloads/pipeline.started.schema.json nur properties.run_id durch `{"type":["string","null"]}` ersetzen. Der Generator verweigert die Kollision wie gefordert mit TELEMETRY_ENVELOPE_COLLISION:run_id.

AC-S6-Wire fortgesetzt. `node r2wire.mjs`, dann `T --strict --module NodeNext --noEmit --target ESNext r2wire.mts`. Je 16 Bundles, darunter alle drei P017-Schemas. Soll für den um ein optionales Feld erweiterten Typ bei fehlendem Feld, null, Text und Zahl jeweils Annahme, Annahme, Annahme und Ablehnung. Genau diese Folge bei allen neuen Schemas, TS-Annahme und erwartete Typfehler für alle 64 Fälle bestätigt. Alte Leser akzeptieren nur die fehlende Eigenschaft. Damit ist ein neuer Sender mit gesetztem Feld für diese geschlossenen Altschemas **nicht abwärtskompatibel**. Es handelt sich um die synthetische Erweiterung, keine bestehende Produktzusage für s6_note. goFields liefert überall S6Note als json.RawMessage mit omitempty. Dies ist nur die Windows-Teilprobe. Keine Änderung an Originalschemata.

**A03-P016/K11 und A03-P017/K11 → FINDING**, bekannter S5-A03-P028-F03. Auf Linux besteht der unveränderte Generator mit --check für 53 Ereignisse, 16 dauerhafte Schemas und 132 Manifestdateien. Der Originaltest scheitert vor Go reproduzierbar an derselben relativen Referenz. Ein isolierter Wechsel nur der Registrierungsschlüssel auf ../name scheitert umgekehrt an correlation_identity.schema.json. Eine Alias-Registrierung per {$ref:schema.$id} scheitert bei telemetry_envelope.v1. Zwei unabhängige Kontrollen erreichen den kompletten Lauf. In einer ersten Nachbardatei von contracts.test.mjs nur `ajv.compile(original)` durch `ajv.compile(resolveSchema(original, sources))` ersetzen. In einer zweiten vom Original ausgehend allein nach der vorhandenen addSchema-Schleife diese eine Zeile ergänzen.

```js
for (const [name,schema] of Object.entries(sources)) ajv.addSchema({...schema,$id:"../"+name});
```

Beide Dateien einzeln mit node starten. In beiden Fällen bestehen die TS-Prüfung, TestExactDecimalWire mit 12345678901234567890.123, TestExactNumericFields und TestSchemaValidRoundtrips mit 4848 Vektoren, einschliesslich der Gegenprobe und Manifestprüfung, 122 kompilierte Schemas. Die zweite Variante behält den Original-Compileraufruf bei. Damit ist die Übergabe im Standardleser reproduzierbar unterbrochen, während die nachgelagerten Sprachprüfungen mit erreichbaren Referenzen bestehen.

**A03-P017/K05 → PASS für lokale Erweiterbarkeit über extensions.** Die Manifestregel reject_except_extensions grenzt den Erweiterungspunkt ab. Für artifact_published, composed_prompt und evaluation_fact jeweils eine zusätzliche optionale Eigenschaft in der bestehenden extensions-Struktur über die D-Generatorfunktionen tsType und goFields ableiten. Keine zweite Felddefinition im TS-Sender oder Go-Leser erforderlich. Alten Go-Typen aus bundle_types.go und neuen Typen dieselben drei TS-Nachrichten je Schema geben. In 9/9 Fällen erhalten beide Go-Leser Abwesenheit, null und Text nach erneuter Serialisierung. Der alte Ajv-Leser akzeptiert alle vier Formen, der erweiterte Ajv-Leser und die neuen TS-Typen lehnen die Zahl ab. Die Fachregel liegt im veränderten Schema. Go bewahrt das Feld, validiert die zusätzliche Semantik nicht selbst. Keine Freigabe einer Schemaänderung.

**Beobachtung S6-B01**, keine zusätzliche Befundzählung. Als Feld auf oberster Ebene lehnt der geschlossene alte Ajv-Leser null und Text ab. Der alte Go-Leser akzeptiert die Dokumente, verliert aber das neue Feld in allen sechs Fällen. Neue Go-Typen erhalten alle neun vorgesehenen Varianten. Reproduktion für beide Varianten in der D-Kopie.

```sh
mkdir wire ext
cp contracts/telemetry/v1/bundle_types.go wire/
cp contracts/telemetry/v1/bundle_types.go ext/
node r2exchange.mjs
node r2wire.mts
(cd wire && GO111MODULE=off go test -v .)
node r2ext.mjs
node ext.mts
(cd ext && GO111MODULE=off go test -v .)
for f in ext r2wire; do
  sed -e '/^import /d' -e '/^fs.writeFileSync/d' "$f.mts" > "$f-check.mts"
  tsc --strict --module NodeNext --target ESNext --noEmit "$f-check.mts"
done
```

Die Typprüfung umfasst die erzeugten Typzuweisungen samt @ts-expect-error und spart nur den Dateischreiber aus. Beide Go-Läufe und beide Typprüfungen erfolgreich.

## R2-B03 · A04-P007/K09 A04-P018/K09

AC18-A/B und A04-P007 D. `node --test skills/common/plugin-runtime/sdk/tests/values.test.ts` besteht 1/1. `N tests/verification/contracts/check-pipeline-test-provider-registry.mts` registriert wie erwartet ein Paket und zwei Provider. In einer frischen Kopie ohne dist die fünf Auswahlwurzeln der plugin-runtime/tsconfig.json verwenden. `T --noEmit --noCheck -p skills/common/plugin-runtime/tsconfig.json` ohne Syntaxabbruch. `T --noEmit -p skills/common/plugin-runtime/tsconfig.json --diagnostics` zweimal nach Nachladen der Workspace-Pakete. 589 Dateien, je 18 Diagnosen, 3,42 und 3,57 s, Compilerangabe 344776K und 343220K. Unter anderem TS2307 für @axe-core/playwright, lighthouse und ws, TS7016 für test-secrets.js. Ausserdem gab es vor Abschluss der Workspace-Bereitstellung drei Läufe mit 53 und zwei mit 22 bzw. zwei mit 18 Diagnosen. Diese Vorläufe sind keine Messreihe im identischen Profil.

`T -p skills/common/plugin-runtime/sdk/tsconfig.build.json --extendedDiagnostics --outDir test0` liefert 21 Diagnosen, 0,81 s, 131648K. Wiederholung mit `--types node` und Ziel test1 bzw. test2 fehlerfrei in 1,09 und 1,38 s mit 138111K bzw. 136042K. Die 14 Deklarationen je Lauf per Buffer.equals byteidentisch, auch im fehlgeschlagenen Standardprofil. Ausgegebene Dateien genügen damit nicht zur Erfolgskontrolle. Kein Ersatz des Standardprofils, siehe bereits AC420-C. Abhängigkeiten vollständig unter Lock installieren, gesamten doppelten Root-Aufruf mit Zeit- und Speicherbudget messen. Compilerangaben sind keine Prozess-RSS-Werte. Linux bestätigt Registry mit einem Paket und zwei Providern sowie SDK-Werte 1/1. Der SDK-Standardbuild unter Linux ohne Node-Typen liefert TS2591, 166 Dateien, 100965K, 1,24 s, 14 Deklarationen trotz Exit 2.

## R2-B04 · A19-P020/K07 A19-P020/K11

AC20-B/C. In skills/common/plugins/openclaw-agent-observer zuerst `node scripts/sync-contract.mjs`, dann je `node tests/<Datei>` für live-function.test.ts, remediation.test.ts, config.test.mjs und package-boundary.test.mjs. Alle erfolgreich, darunter 6/6 Remediation-Fälle, Grenztest nach Ergänzung von openclaw.plugin.json. In clean-build.test.mjs scheitert der ausführbare Pfad node_modules/typescript/bin/tsc mit spawnSync ENOENT. In der isolierten Kopie nur den Compilerpfad in diesem Test auf ../node_modules/typescript/lib/_tsc.js relativ zur Wurzel umstellen. Die Clean-Build-Suite einschliesslich abgelöstem Vertragsverzeichnis und Entfernen veralteter Ausgabe besteht.

`node scripts/build.mjs --tsc <absoluter Pfad zu _tsc.js>` im Plugin, danach im Root `node r2dist.mjs`. Kein ioredis installiert. Soll Paket und Wirkung der fehlenden Abhängigkeit erkennbar, keine Verbindung. Direkter Loader wirft MissingDependencyError, Code MISSING_DEPENDENCY, dependency ioredis, Ursache MODULE_NOT_FOUND. Echter kompilierter Observer im deaktivierten Zustand ohne Warnung und mit Zähler 0. Aktiviert meldet er keinen Verbindungsaufbau, droppedInvalidConfig=1, lastError „Missing required dependency: ioredis“. Die Warnung trägt REDIS_WRITER_FAILURE, error_class null, keine spezifische Fehlerklasse oder Abhilfemassnahme. Die TS-Quelle ergab dieselbe Warnung. Die ursprüngliche Klasse geht an der Writer-Grenze verloren. Keine Redis-Verbindung oder Zugangsdaten verwendet.

`node r2resolution.mjs` mit zwei CommonJS-Konstruktoren anstelle einer Redis-Bibliothek. Soll und Ist erst GlobalFixture über NODE_PATH, mit lokaler Kopie LocalFixture. Testvorlauf mit versehentlicher ESM-Auslegung des globalen CommonJS-Fixtures korrigiert. Linux bestätigt config, live-function und package-boundary. Der unveränderte clean-build stoppt dort bei ENOENT node_modules/@types/node. Beide fertigen Images mit tatsächlichem Anbieter 6.1.1 und kontrolliert fehlendem Modul bleiben für den finalen Nachweis nötig.

## R2-B05 · A19-P033/K05

AC33-E. Isolierte Kopie von Verpackungsregistern, D-Paket- und Pluginmanifesten sowie Skripten. `node plugin.mjs` und danach im selben Verzeichnis `node r2plugin.mjs`. Ausgangszustand 48 Plugins in drei Rollen. Eigentümer ohne Rolle wie erwartet zurückgewiesen. Passende Rolle bestätigt 49. Beide vollständigen Bundle-Aufrufe stoppen jeweils mit „plugin isolation launcher is not built“. Die ergänzende **Teilprobe** extrahiert aus D die Auswahl- und Kopierschleife für genau den neuen Eintrag. Nova erhält zwei byteidentische Dateien unter skills/plugins/s6-example mit Quell-Digest c30392b889d2ada2f81311d9f7cfdc734395a6a9581261b78a7a1335746a40da. Buster erhält keine. Ausgangsmanifeste wieder bytegleich, 48 Plugins. Nur Dateiauswahl, keine vollständige Assembly, Aktivierung oder Ausführung. Mit vorhandenem Linux-Launcher und echten Workspace-Links komplette Rollenarchive nach AC33-D/E vergleichen.

## R2-B06 · A19-P001/K07

AC01-A. `node --test tests/verification/deployment/runtime-tool-locks.test.mjs` besteht 1/1 mit acht Driftfällen. `node r2lock.mjs` ändert einzeln nur einen Zeilenumbruch in go.sum, go.mod und common.txt. Soll Änderungen ablehnen, betroffene Quelle und Rückkehrweg benennen. Vor und nach Wiederherstellung sieben Inputs und fünf Locks bestätigt. Dreimal identisch „RUNTIME_TOOL_LOCK_DRIFT: run npm run versions:sync and review the resolved lock changes“. Keine Dateiangabe. Die Ausgabe der CI um diesen isolierten Fehler ist hier nicht geprüft. Keine manuelle Korrektur der Originaldateien.

## R2-B07 · A18-P011/K03 A18-P011/K07

AC11-B. `node --test ops/pod/test/kubectl-versions.test.mjs` 1/3. Originaler Renovate-Test bestätigt genau die acht an den gewählten Patch v1.34.13 gebundenen Module in Ops. Soll im Original die echte Modulauswahl für gültige, abweichende und ersetzte Versionen unterscheiden. Erster Fall spawnSync sh ENOENT, zweiter spawnSync go ENOENT. Die acht Deklarationen in ops/pod/kubectl-build/go.mod tragen v0.34.13, unabhängig vom Runtime-Kubectl v0.35.12. Keine Schlussfolgerung über MVS. Linux ergibt ebenfalls 1/3. Die übrigen beiden Fälle sowie `go list -mod=readonly -m all` enden an „module lookup disabled by GOPROXY=off“. D-Auswahl mit vollständigem Modulcache wiederholen.

**A18-P011/K07 → PASS für Diagnose.** Die originale verify-version.sh liest den echten Go-Graphen eines separaten lokalen Minimalmoduls. Für die acht ersetzten Release-Module v0.34.13 sowie abweichendes kubectl v0.34.14 jeweils Exit 1 und konkrete Zuordnung, z.B. „kubectl source/version mismatch: k8s.io/kubectl v0.34.14 replaced; expected v0.34.13“. Beide Proben zweimal durchgeführt, jeweils vollständige Ausgabe per cmp gleich. Entfernen der Anforderung für metrics liefert „kubectl release module graph is incomplete“, not-valid ergibt „Invalid kubectl version: not-valid“. Reproduktion im frischen Fixture-Verzeichnis mit Kopie des unveränderten Skripts.

```sh
go mod init s6.test/kubectl
for m in api apimachinery cli-runtime client-go component-base component-helpers kubectl metrics; do
  mkdir "$m"
  (cd "$m" && go mod init "k8s.io/$m")
  go mod edit -require=k8s.io/$m@v0.34.13 -replace=k8s.io/$m=./$m
done
go list -mod=readonly -m all
for p in 13 14; do
  go mod edit -require=k8s.io/kubectl@v0.34.$p
  for n in 1 2; do
    sh verify-version.sh v1.34.13 >"case$p-$n" 2>&1 && exit 2
    test "$?" = 1
    grep -F "kubectl source/version mismatch: k8s.io/kubectl v0.34.$p replaced; expected v0.34.13" "case$p-$n"
  done
  cmp "case$p-1" "case$p-2"
done
```

Zusatzkontrolle ohne Ersetzungsmarker. In einer Testkopie nur die originale letzte printf/awk-Pipeline mit version=v1.34.13 und modules aus den acht Pfad-/Versionsspalten der D-go.mod ausführen. Stimmiger Satz Exit 0, isolierte Änderung einzig von kubectl auf v0.34.14 Exit 1 mit richtigem Modul, Ist und Soll. Die positive Kontrollprobe gilt für den Vergleicher, nicht für die vollständige D-Modulauflösung.

## R2-B08 · A19-P006/K11 A19-P007/K11 A19-P008/K11 A19-P013/K11 A19-P023/K11 A19-P024/K11 A19-P025/K11 A19-P028/K11 A19-P029/K11 A19-P031/K11 A19-P032/K11

AC03 und AC008-B/028-B/031-B. `node r2pins.mjs` verbindet beide Dockerfile-Aufrufe, die Verzweigungen in build.sh, versions.json, versions.env, Zielmodul, Modul- und Summenpaar und die COPY-Zeilen. Soll für alle gelisteten Werkzeuge je ein konsistenter Weg. Bestätigt für sechs Nova- und sechs Buster-Ziele, über beide zehn verschiedene Programme aus neun Go-Verzeichnissen. Unter anderem teilen buildctl und buildkitd den BuildKit-Lock. Je Weg wurden ein geänderter Versionswert, ein fehlender Summeneintrag und eine andere COPY-Quelle durch die unabhängige Prüfung abgelehnt, 36/36. Nur deklarierte Eingaben und Zielpfade. Die negativen Kontrollen testen den Vergleich, nicht den nativen Builder. Go-Download, Modulbytes, gelinkte Versionsausgabe und tatsächliche Image-Dateien bleiben offen. In wegwerfbarem Linux-Build mit passendem Modulcache jedes Binary über `go version -m`, eigenen Versionsaufruf und Kopierziel im Image abgleichen.

## Belegregister

| Paket | Originalbeleg | Commit |
|---|---|---|
| A03-P005 | [S1/A03-P005.md](https://github.com/datrab/kubeclaw/blob/35172db571da0169b6f9589049a714d4d71be6e7/docs/audit/phase2/parallel/S1/A03-P005.md) | `35172db571da0169b6f9589049a714d4d71be6e7` |
| A03-P006 | [S1/A03-P006.md](https://github.com/datrab/kubeclaw/blob/35172db571da0169b6f9589049a714d4d71be6e7/docs/audit/phase2/parallel/S1/A03-P006.md) | `35172db571da0169b6f9589049a714d4d71be6e7` |
| A03-P016 | [S1/A03-P016.md](https://github.com/datrab/kubeclaw/blob/35172db571da0169b6f9589049a714d4d71be6e7/docs/audit/phase2/parallel/S1/A03-P016.md) | `35172db571da0169b6f9589049a714d4d71be6e7` |
| A03-P017 | [S1/A03-P017.md](https://github.com/datrab/kubeclaw/blob/35172db571da0169b6f9589049a714d4d71be6e7/docs/audit/phase2/parallel/S1/A03-P017.md) | `35172db571da0169b6f9589049a714d4d71be6e7` |
| A04-P007 | [S5/A04-P007.md](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A04-P007.md) | `adf179fba4245c7abbdf6a96b0bd27f67a91c151` |
| A04-P018 | [S2/A04-P018.md](https://github.com/datrab/kubeclaw/blob/a8183abe03b0c1960d52b9fdff37e34b585cf47a/docs/audit/phase2/parallel/S2/A04-P018.md) | `a8183abe03b0c1960d52b9fdff37e34b585cf47a` |
| A19-P020 | [S3/A19-P020.md](https://github.com/datrab/kubeclaw/blob/5f3eb26da5dd1bd5754ec5b901b33e031badad35/docs/audit/phase2/parallel/S3/A19-P020.md) | `5f3eb26da5dd1bd5754ec5b901b33e031badad35` |
| A19-P033 | [S1/A19-P033.md](https://github.com/datrab/kubeclaw/blob/50e941e8eeaf5f4dd11cf14567d017c726d4c143/docs/audit/phase2/parallel/S1/A19-P033.md) | `50e941e8eeaf5f4dd11cf14567d017c726d4c143` |
| A19-P001 | [S3/A19-P001.md](https://github.com/datrab/kubeclaw/blob/5f3eb26da5dd1bd5754ec5b901b33e031badad35/docs/audit/phase2/parallel/S3/A19-P001.md) | `5f3eb26da5dd1bd5754ec5b901b33e031badad35` |
| A18-P011 | [S1/A18-P011.md](https://github.com/datrab/kubeclaw/blob/07dbeacd26c47aa694b10684de6d9f26e56a90ed/docs/audit/phase2/parallel/S1/A18-P011.md) | `07dbeacd26c47aa694b10684de6d9f26e56a90ed` |
| A19-P006 | [S5/A19-P006.md](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A19-P006.md) | `adf179fba4245c7abbdf6a96b0bd27f67a91c151` |
| A19-P007 | [S5/A19-P007.md](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A19-P007.md) | `adf179fba4245c7abbdf6a96b0bd27f67a91c151` |
| A19-P008 | [S1/A19-P008.md](https://github.com/datrab/kubeclaw/blob/20d6b7b22a27640b8e0c515f8608b91e604feb96/docs/audit/phase2/parallel/S1/A19-P008.md) | `20d6b7b22a27640b8e0c515f8608b91e604feb96` |
| A19-P013 | [S3/A19-P013.md](https://github.com/datrab/kubeclaw/blob/5f3eb26da5dd1bd5754ec5b901b33e031badad35/docs/audit/phase2/parallel/S3/A19-P013.md) | `5f3eb26da5dd1bd5754ec5b901b33e031badad35` |
| A19-P023 | [S4/A19-P023.md](https://github.com/datrab/kubeclaw/blob/fd41a95da7396b5ec6f923662c8327e3c918822f/docs/audit/phase2/parallel/S4/A19-P023.md) | `fd41a95da7396b5ec6f923662c8327e3c918822f` |
| A19-P024 | [S5/A19-P024.md](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A19-P024.md) | `adf179fba4245c7abbdf6a96b0bd27f67a91c151` |
| A19-P025 | [S3/A19-P025.md](https://github.com/datrab/kubeclaw/blob/5f3eb26da5dd1bd5754ec5b901b33e031badad35/docs/audit/phase2/parallel/S3/A19-P025.md) | `5f3eb26da5dd1bd5754ec5b901b33e031badad35` |
| A19-P028 | [S1/A19-P028.md](https://github.com/datrab/kubeclaw/blob/20d6b7b22a27640b8e0c515f8608b91e604feb96/docs/audit/phase2/parallel/S1/A19-P028.md) | `20d6b7b22a27640b8e0c515f8608b91e604feb96` |
| A19-P029 | [S5/A19-P029.md](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A19-P029.md) | `adf179fba4245c7abbdf6a96b0bd27f67a91c151` |
| A19-P031 | [S1/A19-P031.md](https://github.com/datrab/kubeclaw/blob/20d6b7b22a27640b8e0c515f8608b91e604feb96/docs/audit/phase2/parallel/S1/A19-P031.md) | `20d6b7b22a27640b8e0c515f8608b91e604feb96` |
| A19-P032 | [S5/A19-P032.md](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A19-P032.md) | `adf179fba4245c7abbdf6a96b0bd27f67a91c151` |

### Linux-Auswahl aus D

`contracts/telemetry/v1/`, `contracts/pipeline-observability/v1/`, `contracts/pipeline-test-gate/v1/`, `contracts/pipeline-worker-core/v1/`, `ops/pod/kubectl-build/`, `scripts/generate-telemetry-contracts.mjs`, `scripts/lib/telemetry-type-generation.mjs`, `tests/verification/contracts/check-pipeline-observability-contracts.mts`, `tests/verification/contracts/check-pipeline-test-provider-registry.mts`, `ops/pod/test/kubectl-versions.test.mjs`, `versions.json`, `renovate.json`, `skills/common/plugin-runtime/`, `skills/nova/core/`, `tsconfig.base.json`, `package.json`, `contracts/agent-observability/v1/`, `skills/common/plugins/openclaw-agent-observer/`

## Fixture-Skripte

### r2cost.mjs

```js
import {checkPipelineObservabilityContract as check} from './contracts/pipeline-observability/v1/src/index.ts'
import fs from 'node:fs'
const {producer}=JSON.parse(fs.readFileSync('contracts/pipeline-observability/v1/fixtures/producer-record.json'))
const ids=Array.from({length:+process.argv[2]},(_,i)=>'a'+i)
const v={schemaVersion:'observability-completeness.v1',pipelineRunId:'run:1',state:'partial',requiredClosureIds:ids,admittedClosureIds:[],missingClosureIds:ids,missingRanges:[],unresolvedItems:ids.map(id=>({itemId:id,kind:'missing-closure',producer,subjectId:id,reasonCode:'absent'})),evaluatedAt:'2026-08-09T12:03:00Z'}
for(const id of [ids.at(-1),'other']){v.unresolvedItems.at(-1).subjectId=id;const t=performance.now(),r=check('observabilityCompleteness',v);console.log(ids.length,id,r.ok,performance.now()-t,process.resourceUsage().maxRSS)}
```

### r2wire.mjs

```js
import fs from 'node:fs'
import Ajv from 'ajv/dist/2020.js'
import addFormats from 'ajv-formats'
import {resolveSchema,tsType,goFields} from './scripts/lib/telemetry-type-generation.mjs'
const root='contracts/telemetry/v1/', read=f=>JSON.parse(fs.readFileSync(root+f))
const src=fs.readFileSync(root+'tests/contracts.test.mjs','utf8')
const sample=Function(src.slice(src.indexOf('const normalize'),src.indexOf('function variants'))+';return sample')()
const refs=Object.fromEntries(['correlation_identity.schema.json','envelope.schema.json'].map(k=>[k,read(k)]))
const compile=x=>addFormats(new Ajv({strict:false})).compile(x)
let out='',rows=[]
for(const [i,file] of fs.readdirSync(root+'bundle').entries()){
 const old=resolveSchema(read('bundle/'+file),refs),v=sample(old),fresh=structuredClone(old)
 fresh.properties.s6_note={type:['string','null']}
 const a=compile(old),b=compile(fresh)
 const vals=[v,{...v,s6_note:null},{...v,s6_note:'ok'},{...v,s6_note:4}]
 const field=goFields(fresh).at(-1)
 rows.push([file,vals.map(x=>+a(x)).join(''),vals.map(x=>+b(x)).join(''),field])
 out+='type S'+i+' = '+tsType(fresh)+'\n'
 vals.forEach((x,j)=>out+=(j===3?'// @ts-expect-error\n':'')+'const v'+i+'_'+j+': S'+i+' = '+JSON.stringify(x)+'\n')
}
console.log(rows);fs.writeFileSync('r2wire.mts',out)
```

### r2exchange.mjs

```js
import fs from 'node:fs'
import Ajv from 'ajv/dist/2020.js'
import addFormats from 'ajv-formats'
import {resolveSchema,tsType,goFields} from './scripts/lib/telemetry-type-generation.mjs'
const root='contracts/telemetry/v1/', read=f=>JSON.parse(fs.readFileSync(root+f))
const src=fs.readFileSync(root+'tests/contracts.test.mjs','utf8')
const sample=Function(src.slice(src.indexOf('const normalize'),src.indexOf('function variants'))+';return sample')()
const refs=Object.fromEntries(['correlation_identity.schema.json','envelope.schema.json'].map(k=>[k,read(k)]))
const compile=x=>addFormats(new Ajv({strict:false})).compile(x)
let out='',rows=[];let go='package telemetryv1\nimport("testing";"encoding/json";"os")\nfunc TestRound(t *testing.T){\n';const defs=[]
for(const [i,file] of ['artifact_published.v1.schema.json','composed_prompt.v1.schema.json','evaluation_fact.v1.schema.json'].entries()){
 const old=resolveSchema(read('bundle/'+file),refs),v=sample(old),fresh=structuredClone(old)
 fresh.properties.s6_note={type:['string','null']}
 const a=compile(old),b=compile(fresh)
 const vals=[v,{...v,s6_note:null},{...v,s6_note:'ok'},{...v,s6_note:4}]
 const field=goFields(fresh).at(-1)
 const k=['ArtifactPublishedV1','ComposedPromptV1','EvaluationFactV1'][i]
 defs.push('type New'+i+' struct { '+goFields(fresh).join('; ')+' }')
 for(let j=0;j<3;j++){
 out+='require("node:fs").writeFileSync("wire/'+i+'-'+j+'.json",JSON.stringify(v'+i+'_'+j+'))\n'
 go+='{ b,e:=os.ReadFile("'+i+'-'+j+'.json");if e!=nil{t.Fatal(e)};var x New'+i+';var y '+k+';if json.Unmarshal(b,&x)!=nil||json.Unmarshal(b,&y)!=nil{t.Fatal("decode")};u,_:=json.Marshal(x);v,_:=json.Marshal(y);var a,c map[string]json.RawMessage;json.Unmarshal(u,&a);json.Unmarshal(v,&c);if string(a["s6_note"])!='+JSON.stringify(['','null','"ok"'][j])+'||c["s6_note"]!=nil{t.Fatal("extension")}; t.Log("'+i+'-'+j+'",string(a["s6_note"]),string(c["s6_note"])) }\n'
 }
 rows.push([file,vals.map(x=>+a(x)).join(''),vals.map(x=>+b(x)).join(''),field])
 out+='type S'+i+' = '+tsType(fresh)+'\n'
 vals.forEach((x,j)=>out+=(j===3?'// @ts-expect-error\n':'')+'const v'+i+'_'+j+': S'+i+' = '+JSON.stringify(x)+'\n')
}
fs.writeFileSync('wire/round_test.go',go+'}\n'+defs.join('\n'))
const lines=out.trim().split('\n')
fs.writeFileSync('r2wire.mts','import fs from "node:fs"\n'+lines.filter(l=>!l.startsWith('require')).join('\n')+'\n'+lines.filter(l=>l.startsWith('require')).join('\n').replaceAll('require("node:fs")','fs'))
console.log(rows)
```

### r2ext.mjs

```js
import fs from 'node:fs'
import Ajv from 'ajv/dist/2020.js'
import addFormats from 'ajv-formats'
import {resolveSchema,tsType,goFields} from './scripts/lib/telemetry-type-generation.mjs'
const root='contracts/telemetry/v1/', read=f=>JSON.parse(fs.readFileSync(root+f))
const src=fs.readFileSync(root+'tests/contracts.test.mjs','utf8')
const sample=Function(src.slice(src.indexOf('const normalize'),src.indexOf('function variants'))+';return sample')()
const refs=Object.fromEntries(['correlation_identity.schema.json','envelope.schema.json'].map(k=>[k,read(k)]))
const compile=x=>addFormats(new Ajv({strict:false})).compile(x)
let out='',rows=[];let go='package telemetryv1\nimport("testing";"encoding/json";"os")\nfunc TestRound(t *testing.T){\n';const defs=[]
for(const [i,file] of ['artifact_published.v1.schema.json','composed_prompt.v1.schema.json','evaluation_fact.v1.schema.json'].entries()){
 const old=resolveSchema(read('bundle/'+file),refs),v=sample(old),fresh=structuredClone(old)
 fresh.properties.extensions.properties={s6_note:{type:['string','null']}}
 const a=compile(old),b=compile(fresh)
 const vals=[v,{...v,extensions:{s6_note:null}},{...v,extensions:{s6_note:'ok'}},{...v,extensions:{s6_note:4}}]
 const field=goFields(fresh)[0]
 const k=['ArtifactPublishedV1','ComposedPromptV1','EvaluationFactV1'][i]
 defs.push('type New'+i+' struct { '+goFields(fresh).join('; ')+' }')
 for(let j=0;j<3;j++){
 out+='require("node:fs").writeFileSync("ext/'+i+'-'+j+'.json",JSON.stringify(v'+i+'_'+j+'))\n'
 go+='{ b,e:=os.ReadFile("'+i+'-'+j+'.json");if e!=nil{t.Fatal(e)};var x New'+i+';var y '+k+';if json.Unmarshal(b,&x)!=nil||json.Unmarshal(b,&y)!=nil{t.Fatal("decode")};u,_:=json.Marshal(x);v,_:=json.Marshal(y);var a,c map[string]json.RawMessage;json.Unmarshal(u,&a);json.Unmarshal(v,&c);if string(a["extensions"])!='+JSON.stringify(['','{"s6_note":null}','{"s6_note":"ok"}'][j])+'||string(c["extensions"])!=string(a["extensions"]){t.Fatal("extension")}; t.Log("'+i+'-'+j+'",string(a["extensions"]),string(c["extensions"])) }\n'
 }
 rows.push([file,vals.map(x=>+a(x)).join(''),vals.map(x=>+b(x)).join(''),field])
 out+='type S'+i+' = '+tsType(fresh)+'\n'
 vals.forEach((x,j)=>out+=(j===3?'// @ts-expect-error\n':'')+'const v'+i+'_'+j+': S'+i+' = '+JSON.stringify(x)+'\n')
}
fs.writeFileSync('ext/round_test.go',go+'}\n'+defs.join('\n'))
const lines=out.trim().split('\n')
fs.writeFileSync('ext.mts','import fs from "node:fs"\n'+lines.filter(l=>!l.startsWith('require')).join('\n')+'\n'+lines.filter(l=>l.startsWith('require')).join('\n').replaceAll('require("node:fs")','fs'))
console.log(rows)
```

### r2dist.mjs

```js
import {createOpenClawAgentObserver} from './skills/common/plugins/openclaw-agent-observer/dist/index.js'
import {loadRedisCtor} from './skills/common/plugins/openclaw-agent-observer/dist/redis-transport.js'
import fs from 'node:fs'
const cfg=Function('return '+fs.readFileSync('skills/common/plugins/openclaw-agent-observer/tests/live-function.test.ts','utf8').split('const baseConfig = ')[1].split(';')[0])()
try{loadRedisCtor();throw Error('unexpected provider')}catch(e){console.log(e.name,e.code,e.dependency,e.cause?.code);if(e.code!=='MISSING_DEPENDENCY')throw e}
for(const enabled of [false,true]){
 const logs=[]
 const o=createOpenClawAgentObserver({env:{},initialConfig:{...cfg,enabled},diagnosticSubscriberFactory:()=>()=>{},logger:{warn:x=>logs.push(JSON.parse(x)),error:()=>{},info:()=>{},debug:()=>{}}})
 o.start();console.log(enabled,o.getStats().droppedInvalidConfig,o.getStats().lastError,o.getStatus().redis.connected,logs)
 await o.stop()
}
```

### r2resolution.mjs

```js
import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
import path from 'node:path'
import assert from 'node:assert/strict'
const d=fs.mkdtempSync('obs-')
fs.cpSync('skills/common/plugins/openclaw-agent-observer/dist',d+'/dist',{recursive:true})
fs.writeFileSync(d+'/package.json','{"type":"module"}')
fs.writeFileSync(d+'/check.mjs',"import {loadRedisCtor} from './dist/redis-transport.js';console.log(loadRedisCtor().name)")
for(const [root,name] of [['global','GlobalFixture'],['node_modules','LocalFixture']]){
 const sub=d+'/'+root+'/ioredis'
 fs.mkdirSync(sub,{recursive:true})
 fs.writeFileSync(sub+'/package.json','{"type":"commonjs"}');fs.writeFileSync(sub+'/index.js','module.exports=class '+name+' {}')
 const r=spawnSync(process.execPath,[d+'/check.mjs'],{encoding:'utf8',env:{...process.env,NODE_PATH:path.resolve(d+'/global')}})
 console.log(r.stdout);assert.equal(r.stdout.trim(),name)
}
```

### plugin.mjs

```js
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
const read=f=>fs.readFileSync(f,'utf8'),role='packaging/runtime/roles/nova.json',own='packaging/runtime/package-ownership.json',dir='skills/common/plugins/s6-example'
const check=(expected=true)=>{
 const r=spawnSync(process.execPath,['scripts/check-runtime-role-manifests.mjs'],{encoding:'utf8'})
 if(expected){assert.equal(r.status,0,r.stderr);console.log(r.stdout.trim())}
 else{assert.notEqual(r.status,0);assert.match(r.stderr,/role manifests disagree.*s6-example/);console.log('mismatch rejected')}
}
check()
assert.ok(!fs.existsSync(dir))
const original=read(own),before=read(role),id='kubeclaw.s6-example'
fs.mkdirSync(dir)
try{
 const manifest={id,apiVersion:'pipeline-plugin-v2',packageVersion:'1.0.0',stages:[],observers:[{id:'sample',module:'observer.mjs',export:'observe',subscriptions:['run.created'],requiredCapabilities:[]}],adapters:[]}
 fs.writeFileSync(dir+'/plugin.json',JSON.stringify(manifest))
 fs.writeFileSync(dir+'/observer.mjs','export function observe(){return 42}')
 const o=JSON.parse(original);o.sharedPlugins['s6-example']=['nova'];fs.writeFileSync(own,JSON.stringify(o));check(false)
 const m=JSON.parse(before);m.plugins.push(id);fs.writeFileSync(role,JSON.stringify(m));check()
 for(let name of ['nova','buster']){
 const r=spawnSync(process.execPath,['scripts/build-runtime-role-bundle.mjs',name,'out-'+name,'ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9','v2','2026-12-30T00:00:00Z'],{encoding:'utf8'})
 assert.match(r.stderr,/plugin isolation launcher is not built/);console.log(name,'launcher missing')
 }
}finally{
 fs.writeFileSync(role,before);fs.writeFileSync(own,original)
 fs.unlinkSync(dir+'/observer.mjs');fs.unlinkSync(dir+'/plugin.json');fs.rmdirSync(dir)
}
check();assert.equal(read(own),original);assert.equal(read(role),before)
```

### r2plugin.mjs

```js
import fs from 'node:fs'
let s=fs.readFileSync('scripts/build-runtime-role-bundle.mjs','utf8')
s=s.slice(0,s.indexOf('const isolationLauncher'))+s.slice(s.indexOf('function selectedFiles'),s.indexOf('for (const packageId'))+s.slice(s.indexOf('const pluginRecords'),s.indexOf('const extensionSources'))
s=s.replace('const files = selectedFiles(sourceRoot);',"if(pluginId!=='kubeclaw.s6-example')continue;const files = selectedFiles(sourceRoot);")
s+='\nconsole.log(JSON.stringify(pluginRecords))'
fs.writeFileSync('scripts/partial.mjs',s)
let driver=fs.readFileSync('plugin.mjs','utf8').replace("assert.match(r.stderr,/plugin isolation launcher is not built/);console.log(name,'launcher missing')",`assert.match(r.stderr,/plugin isolation launcher is not built/)
const sub=spawnSync(process.execPath,['scripts/partial.mjs',name,'partial-'+name,'ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9','v2','2026-12-30T00:00:00Z'],{encoding:'utf8'})
assert.equal(sub.status,0,sub.stderr);console.log(name,sub.stdout.trim())
for(let file of ['observer.mjs','plugin.json']){
 const target='partial-'+name+'/skills/plugins/s6-example/'+file
 if(name==='nova')assert.deepEqual(fs.readFileSync(target),fs.readFileSync(dir+'/'+file))
 else assert(!fs.existsSync(target))
}`)
fs.writeFileSync('select.mjs',driver)
await import('./select.mjs')
```

### r2lock.mjs

```js
import {checkRuntimeToolLocks as check} from './scripts/runtime-tool-locks.mjs'
import assert from 'node:assert/strict'
import fs from 'node:fs'
for (const name of ['go-tools/go.sum','go-tools/go.mod','python-tools/common.txt']){
 const d=fs.mkdtempSync('lock-fixture-');for(const f of ['go-tools','python-tools','runtime-tool-locks.json'])fs.cpSync('docker/'+f,d+'/docker/'+f,{recursive:true})
 const f=d+'/docker/'+name,old=fs.readFileSync(f);console.log(name,check(d))
 fs.appendFileSync(f,'\n')
 try{check(d);assert.fail('undetected')}catch(e){assert.match(e.message,/RUNTIME_TOOL_LOCK_DRIFT/);console.log(e.message,e.message.includes(name))}
 fs.writeFileSync(f,old);console.log(check(d))
}
```

### r2pins.mjs

```js
import fs from 'node:fs'
import assert from 'node:assert/strict'
const read=x=>fs.readFileSync(x,'utf8'),v=JSON.parse(read('versions.json')),base='docker/runtime-binaries/'
const env=Object.fromEntries(read(base+'versions.env').split(/\r?\n/).filter(x=>x.includes('=')).map(x=>x.split('=')))
const build=read(base+'build.sh')
let count=0
for(const role of ['nova','buster-runtime']){
 const docker=read('docker/Dockerfile.'+role)
 for(const target of docker.match(/sh \/src\/build.sh ([^\n\r]+)/)[1].split(' ')){
 const branch=build.split('case "$binary" in')[1].split(';;').find(group=>group.trim().split(')')[0].split('|').includes(target))
 const lock=branch.match(/lock_directory=(\w+)/)?.[1]??target
 const [,mod,key]=branch.match(/module=([^;]+); expected=".*?\$\{(\w+)/)
 assert.equal(env[key],v.buildArgs[key])
 const pin=target==='kubectl'?'v0.'+env[key].slice(2):'v'+env[key]
 const decl=read(base+lock+'/go.mod'),sums=read(base+lock+'/go.sum')
 function verify(expected,hashes,recipe){
 assert(decl.split(/\r?\n/).some(l=>l.trim().replace(/^require /,'').split(/\s+/).slice(0,2).join(' ')===mod+' '+expected))
 for(const suffix of ['','/go.mod'])assert(hashes.includes(mod+' '+expected+suffix+' h1:'))
 assert(recipe.includes('COPY --from=runtime-binaries /out/'+target+' /usr/local/bin/'+target))
 }
 verify(pin,sums,docker)
 assert.throws(()=>verify(pin+'.0',sums,docker))
 assert.throws(()=>verify(pin,sums.replace(mod+' '+pin+' h1:',''),docker))
 assert.throws(()=>verify(pin,sums,docker.replace('/out/'+target+' ','/out/missing ')))
 console.log(role,target,lock,mod,pin);count++
 }
}
assert.equal(count,12)
```
