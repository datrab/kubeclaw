# S4 · DT-Labs Engineering · Neubewertung R2

Bewertet sind alle 288 Kriterien der 24 bereits bearbeiteten Pakete am Produktstand D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Vergleichsbasis ist e202fe9cf6c8dbaba57dcd86c2b4328703c0179c einschliesslich des damals noch vorläufigen Berichts A06-P002. Die 123 übrigen Pakete hatten kein Urteil. Keine technische Gesamtfreigabe.

| Urteil | bisher | R2 |
|---|---:|---:|
| PASS | 220 | 191 |
| FINDING | 32 | 45 |
| BLOCKED | 11 | 24 |
| N/A | 25 | 28 |

PASS gilt für die ausdrücklich belegte Aussage. Für Strukturfragen zählen überprüfte Mengen, aufgelöste Importe und konkrete Verbraucherketten. Für Verhalten zählt der beobachtete Ausgang einschliesslich relevanter Gegenproben. Eine obere Konfigurationsgrenze belegt keine Laufzeitgarantie. BLOCKED kennzeichnet eine noch benötigte Prüfung. N/A setzt eine fehlende Zuständigkeit für das Kriterium voraus. FINDING zählt betroffene Kriterien, die 20 lokalen Registereinträge und die Verweise auf fremde Befunde werden getrennt geführt.

Die K-Zeilen und die Nachweise der Paketberichte sind massgeblich. Frühere Versuche und die separaten Nachträge A04-Linux.md und Nachlauf.md bleiben als Verlauf lesbar. Insbesondere sind die dort offenen Go-Builds durch die seriellen Wiederholungen in A19 präzisiert. Architekturvorschläge beschreiben mögliche Änderungen. Kein Job- oder Imagebetrieb wurde damit freigegeben.

| Paket | Geänderte Urteile |
|---|---|
| A03-P020 | K08 PASS → N/A, K10 PASS → FINDING |
| A03-P021 | K07 N/A → PASS, K10 PASS → FINDING |
| A03-P022 | K08 PASS → N/A, K10 PASS → FINDING |
| A03-P023 | K08 PASS → N/A, K10 PASS → FINDING |
| A04-P002 | K02 PASS → FINDING, K05 PASS → FINDING, K07 PASS → FINDING, K10 BLOCKED → FINDING, K12 PASS → FINDING |
| A04-P004 | K08 PASS → BLOCKED, K11 PASS → BLOCKED |
| A04-P008 | K05 PASS → FINDING |
| A04-P013 | K08 BLOCKED → PASS |
| A04-P022 | K04 PASS → FINDING, K08 PASS → N/A |
| A05-P004 | K06 BLOCKED → PASS, K09 PASS → BLOCKED |
| A06-P002 | K05 PASS → FINDING |
| A15-P001 | K04 PASS → BLOCKED, K06 PASS → BLOCKED, K07 PASS → BLOCKED, K12 PASS → BLOCKED |
| A15-P003 | K04 PASS → BLOCKED, K11 PASS → BLOCKED, K12 PASS → BLOCKED |
| A15-P004 | K05 PASS → BLOCKED, K09 PASS → BLOCKED, K10 BLOCKED → PASS |
| A15-P005 | Alle zwölf Urteile im ausgewiesenen Umfang bestätigt |
| A15-P006 | K04 PASS → BLOCKED, K10 BLOCKED → PASS, K12 PASS → BLOCKED |
| A15-P029 | K06 BLOCKED → PASS, K07 PASS → BLOCKED |
| A19-P002 | Alle zwölf Urteile im ausgewiesenen Umfang bestätigt |
| A19-P003 | Alle zwölf Urteile im ausgewiesenen Umfang bestätigt |
| A19-P004 | Alle zwölf Urteile im ausgewiesenen Umfang bestätigt |
| A19-P010 | Alle zwölf Urteile im ausgewiesenen Umfang bestätigt |
| A19-P016 | Alle zwölf Urteile im ausgewiesenen Umfang bestätigt |
| A19-P023 | K07 PASS → FINDING, K08 PASS → BLOCKED, K09 PASS → BLOCKED, K11 PASS → BLOCKED |
| A19-P026 | K11 PASS → BLOCKED |

## Empfehlungen für die nächste Entscheidung

1. Die vorhandenen Vertragstests vor einer Job-Migration lauffähig machen. Die zusätzlichen Schema-Aliasse im Gegenlauf und das kompatible YAML-Paket sind Diagnosehilfen. Erst der saubere Lauf mit den tatsächlich vorgesehenen Abhängigkeiten wäre ein Freigabebeleg.
2. Prozessende, bestätigte Ausgabe und fachlichen Abschluss getrennt behandeln. Der abgeschnittene CLI-Export, der verlorene Fehlercode beim Schliessen und das ACK in der Outbox haben unterschiedliche Ursachen. Jeder Übergang braucht seine eigene Negativprobe.
3. Bei der Job-Umstellung dauerhaft gespeicherte Identität und überprüfbare Quittungen zuerst absichern. Eine Wiederholung nach Prozessabbruch auf demselben Dateisystem deckt keinen Verlust des Pods mitsamt flüchtigem Speicher ab. Die Prüfung mit neuem Pod und ursprünglicher Identität bleibt vor einem Wechsel erforderlich.
