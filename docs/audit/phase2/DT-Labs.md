# S1 · DT Labs · Nachprüfung auf D

Produktrevision ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Die Belege unter 80b0ea824bd1ba4793614891dccfeffa93bf1183 dokumentieren den alten Prüfschnitt. Massgeblich sind die neu geprüften Paketberichte, dieser Nachtrag und die zugehörigen Urteile in status.json. Die Dateien Linux.md, Pruefnachtrag.md und A15-Nachtrag.md bleiben historische Teilnachweise.

## Bewertungsmassstab

Die 27 Pakete behalten ihre Zuordnung und OIDs. Jede K-Zeile bewertet nur die dort konkret bezeichnete Eigenschaft. Ein vollständiger Abgleich von Erzeugern, wirksamen Eingaben und Lesern kann Strukturfragen entscheiden. Für Laufzeitbehauptungen sind beobachtete Wirkung und passende Gegenprobe nötig. Ein vorhandener Schalter beweist weder Durchsetzung noch angemessene Kosten. Bei fehlender belastbarer Messung bleibt die Aussage offen. Ein FINDING kann mehrere Kriterien betreffen. Die Zahl der Befunde ergibt sich ausschliesslich aus den eindeutigen IDs im Register.

Die Architekturvorschläge beschreiben Alternativen für spätere Entscheidungen. KEEP gilt nur für die begründete Funktion und den geprüften Umfang. Keine Betriebsfreigabe und kein Entscheid, das heutige Deployment in jedem Job zu reproduzieren.

## Zusätzliche Linux-Ergebnisse

* A03-P005 AC35-A. Node 24.24.0 und Go 1.27.5. In einer getrennten Kopie tests/verification/contracts/check-pipeline-observability-contracts.mts im gleichen Verzeichnis als local.mts mit genau einer Änderung ausführen. Für die Go-Binary den Namen go im PATH statt /usr/local/go/bin/go einsetzen. node tests/verification/contracts/local.mts mit frischem Modul- und Buildcache meldete ok=true, phase 5.7-B, definitions 7 und crossLanguageFixture=true. Der unveränderte Befehl bleibt pfadabhängig. Dieser Befund betrifft Pipeline-Observability.
* A03-P016 und P017. Beim separaten Telemetrietest blockiert weiterhin die Auflösung relativer Referenzen. In der Testkopie für Ajv die im Test voraufgelösten Schemas verwenden und den TypeScript-Compiler-Schritt für diese Teilprobe auslassen. Für den kombinierten Lauf ist kein erfolgreicher Abschluss belegt. Im erzeugten Verzeichnis mit vectors.json und roundtrip_test.go beide generierten Go-Dateien per cmp gegen contracts/telemetry/v1 vergleichen. GOMAXPROCS=1 GO111MODULE=off GOMEMLIMIT=200MiB go test -p 1 -v . bestätigte TestExactDecimalWire, TestExactNumericFields und TestSchemaValidRoundtrips mit 4848/4848 Vektoren. Die isolierte Verarbeitung schliesst die Lücke des Originalaufrufs nicht. K11 bleibt jeweils BLOCKED.
* A15-P017 und P030. Die erfolgreichen Transaktions- und Readiness-Läufe mit echten temporären Datenbanken ersetzen die offenen Zwischenstände aus dem ersten Durchlauf. Sie belegen weder ein vollständiges Restore noch die Migration mit der vorgeschriebenen pgvector-Version. Die 13 positiven Backupfälle prüfen den Sicherungspfad. Der frühere Teilstand aus A15-Nachtrag.md AC17-E ist überholt. Für die offene Wiederherstellung gilt AC17-E.
