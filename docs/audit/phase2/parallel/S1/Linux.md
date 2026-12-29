# S1 · Linux-Nachprüfung der A03/A04-Restfragen

Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9, Auditbasis 7c07daa1c9af1c3225fdb651c5def62c90726156. Wegwerfkopie aus D.tgz, Linux amd64, UID 1000, Node 24.24.0, npm 11.21.3 und Go 1.27.5 über lokalen PATH. Frühere Windows-Ergebnisse bleiben historisch erhalten. Keine Freigabe des Produktivbetriebs.

## A03

- P001 AC31-G. Unter contracts/pipeline-observability/v1/go mit frischem GOMODCACHE: `go mod download && go mod verify && go run ./fixturecheck ../fixtures/producer-record.json ../fixtures/producer-closure.json`. Erwartet und erhalten „all modules verified“ und „ok“. Zweite Kopie des Modulpaars, erster Archivwert h1:u… zu h1:v… geändert, neuer leerer Cache, `go mod download` verwirft mit checksum mismatch, Exit 1. Die bislang fehlende Integritätsreaktion und der Import sind damit belegt.
- P005 AC35-C und P006 AC36-C. `go run` einer separaten main-Datei mit Import kubeclaw.dev/pipeline-observability/go. ValidateReplayRange mit Replay-v1, Producer x/b/t, Run r und 1..1, requestedAt 2016-12-31T23:59:{59,60,61}Z. Erwartete Sprachparität nicht erreicht. Nur 59 gültig, 60 und 61 invalid replay range. ValidateObservabilityCompleteness mit required und admitted jeweils ["a"], leeren Missing-Listen, Item m / missing-closure / a / absent und gleichem Producer. Wie in TS partial akzeptiert, complete abgelehnt. Beide vorhandenen Befunde bestätigt, kein beobachteter Live-Import.


Unabhängig ermittelter Baum der Ausgangskopie `git init -q && git add -f . && git write-tree` = ed0a3973006d3eae9af490a58d2c426bcb603e4b. Unter Linux fehlt die im TS-Bestandstest fest codierte Installation /usr/local/go/bin/go, das SDK liegt ausserhalb der D-Kopie.

Der eigene npm-ci-Lauf wurde extern mit Killed beendet. Verwendet wurde das verknüpfte node_modules der parallelen D-Kopie mit erfolgreichem `npm ci --ignore-scripts --no-audit --no-fund` (430 Pakete). Wegen hoher gemeinsamer Last gelten fehlende oder zeitlich abgebrochene Resultate als offen.

- P016/P017 Generator. `node scripts/generate-telemetry-contracts.mjs --check` mit gofmt 1.27.5 wie erwartet grün. 53 Ereignisse, 16 dauerhafte Schemas, 132 Manifestdateien.

Für AC33-E und AC35-E gelten die bereits unabhängig bestätigten TypeScript-Vergleiche im Nachtrag A03-tele.md. Beim Linux-Prüfschnitt war nach dem Generator noch kein vollständiges Resultat der aufeinanderfolgenden Prüfungen verfügbar. Für die Wiederholung im D-Workspace mit den beiden ursprünglichen Vertrags-tsconfigs und dem Test check-pipeline-observability-contracts.mts nur in der Testkopie die absolute Go-Adresse durch go im PATH ersetzen. Der separate Go-Fixturelauf oben beinhaltet keinen vollständigen TypeScript-Test. Für die Telemetrie zuerst den Originaltest und separat die beschriebene voraufgelöste Variante aus A03-tele.md bis zum Go-Roundtrip prüfen.

## A04

- P012 AC412-C `node scripts/build-plugin-sandbox.mjs` kompiliert den lokalen Launcher erfolgreich, Exit 0. Das ist kein Nachweis der nativen Durchsetzung.

- P003 AC43. Die unabhängige lokale CLI kann keine zwei Codex-Hostprofile mit unterschiedlichen Grants bereitstellen. Keine Produktionsabfrage. K08 offen.
- P012 AC412-C. `node tests/verification/contracts/check-plugin-system-v2-isolation-kernel.mjs` meldet wie vorgesehen blocked. /proc/<pid>/task/<pid>/children fehlt, kein delegierter cgroupRoot und keine Root-Identität zum Rechtewechsel. Der Test hat keine Gruppe angelegt. In eigens bereitgestellter Testumgebung mit den ausgewiesenen Voraussetzungen erneut prüfen. Keine Änderungen an Hostrechten. K06/K08/K09 bleiben bis zur jeweiligen nativen Bestätigung offen.

Prüfschnitt unter gemeinsamer Systemlast über 70. Für den Softwaresessiontest, P014 POSIX-Installation, P011 Scaffold-Veröffentlichung, P023 Prozessabschluss und P020 SDK-Build liegt noch kein bestätigter Abschluss der Linux-Serie vor. Für die Fortsetzung auf einem unbelasteten Linux-Host die in den Paketberichten bezeichneten Bestandstests ohne Windows-Importhook starten. Abweichungen von den bisherigen Prüfständen erst nach vollständigen Aufrufsergebnissen übernehmen. Spätere Ergebnisse getrennt ausweisen.
