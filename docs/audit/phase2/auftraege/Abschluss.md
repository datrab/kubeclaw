# Abschluss Phase 2 · vorbereiteter Folgeauftrag

Entwurf, kein Startsignal. Erst nach ausdrücklicher Beauftragung des jeweiligen Abschnitts arbeiten. Keine laufenden Stränge verändern. Grundlage sind [A24](A24.md), die dortigen Arbeits- und Nachweisregeln, [CHECKLIST](../../CHECKLIST.md), [HANDOVER](../../HANDOVER.md) und [2.23.1](../2.23.1.md). D bleibt ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Keine Live-Starts, keine Nova-Ausführungen, keine Produktänderungen. Die frühere Pause in HANDOVER wird für T01–T04 jeweils durch den Startauftrag gemäss A24 aufgehoben. Die Ergebnisse sind bis zum Abgleich offen.

## 1 · Zentrale Prüfung der sieben Lieferungen

Alle sieben Branchspitzen, main und die Zentrale auf vollständige SHAs auflösen und in der bestehenden Übergabe festhalten. Je Team den geprüften Commit vom Statuscommit unterscheiden. Nachträgliche Änderungen an Belegen oder Registern erneut prüfen lassen. Nur bestätigte Pakete zählen. Bei Lücken konkrete Rückgabe an den Besitzer, andere unabhängige Prüfungen fortsetzen.

| Quelle | Pakete | Pfade | Textzeilen | Einheiten | K-Zellen |
|---|---:|---:|---:|---:|---:|
| audit/p2-a24-t01 | 4 | 11 | 6781 | 5 | 48 |
| audit/p2-a24-t02 | 8 | 15 | 6529 | 8 | 96 |
| audit/p2-a24-t03 | 7 | 12 | 683 | 7 | 84 |
| audit/p2-a24-t04 | 2 | 16 | 1530 | 2 | 24 |
| A24 | 21 | 54 | 15523 | 22 | 252 |

Soll aus packages.csv und inventory.csv neu ableiten. Je Paket Pfad, Modus, OID, Bereiche, K01–K12, AC-Nachweise, Status und Belegcommit abgleichen. A24-P002 umfasst zwei Abschnitte einer Datei. Bei P004 beide Archive anhand ihrer Bytes und Herkunft prüfen. Für PRISM-SPIKE-BROWSER-PATH-001 die beiden Befunde aus T02/P011 und T03/P015 anhand der jeweiligen Lockfiles und tatsächlichen Browserläufe zusammenführen. Ein Vorgang. Ein verschwundener fester Browserpfad allein belegt keinen erfolgreichen Start.

S6 R6 gegen die 35 Ausgangsschlüssel prüfen. Bei S7 R4 alle 133 zusätzlichen Pakete und die bisherigen 85 Empfehlungen nachverfolgen. S8 R4 gegen 30 frühere Vorschläge, 21 zusätzliche Nachweisfragen, vier A23-N/A, sechs technische Umwertungen und 1094 zentrale IDs vor A24 prüfen. Konflikte einzeln am Original klären. Die 541 waren eine Projektion. Keine blosse Addition der Rundensummen.

## 2 · Drei parallele Nachträge nach bestätigter Übergabe

Je Strang den zuletzt bestätigten eigenen Branch audit/p2-7c07daa1-sN und Bereich docs/audit/phase2/parallel/SN/ fortführen. Die in Schritt 1 festgeschriebenen Pins verwenden. Jeweils die drei echten Subagenten und den selbst fachlich arbeitenden Hauptagenten nach A24 einsetzen. Nur der Hauptagent schreibt. Teilprüfer A übernimmt T01 und T04, B T02, Hauptagent T03 und Gesamtbilanz. Der dritte Subagent prüft ausschliesslich unabhängig. Belege vor Gegenprüfung sichern. Nach Änderungen erneut prüfen. Keine gemeinsame Datei parallel bearbeiten. Bei abweichendem Vorbestand zuerst die Differenz erklären. Nach dem eigenen Abschluss anhalten.

### S6 Runde 7

A23 und A24 ergänzen, da R6 auf frühere P1 beschränkt war. 154 Pakete, 1848 Originalurteile. A23-P126/K11 und P129/K11 anhand von S8 und 2.23.1 abgleichen. Alle neuen A24-BLOCKED individuell einordnen. Hauptagent integriert zusätzlich die bestätigten S8-Nachweisfragen, priorisiert nach Architekturwirkung und ordnet sie vorhandenen Testumgebungen zu. Keine mehrfachen Wiederholungen unveränderter Nachweise. Für relevante offene Fragen konkrete Abnahme, Voraussetzung und Auswirkung auf Wiederverwendung oder Neubau nennen. A01-P001/K08 separat halten.

### S7 Runde 5

A24 um 21 Pakete ergänzen, damit 731 parallele Pakete abgedeckt sind. Pro Fähigkeit belegte Verbraucher, erhaltenswertes Verhalten, Test, Abhängigkeit und Risiko eines Funktionsverlusts benennen. KEEP, IMPROVE, REFACTOR, REWRITE, REMOVE und VERIFY nach gleichem Massstab begründen. Historische Übergaben, Experimente und Regressionstests getrennt betrachten. Keine verbindliche Architekturentscheidung.

### S8 Runde 5

Alle 252 neuen Urteile und die 54 Pfade unabhängig gegen D prüfen. Jede neue N/A-Einstufung und jede Priorität P0/P1 einzeln nachprüfen. Neue IDs gegen das vorhandene Register prüfen. Prüfe zusätzlich die abgeschlossenen R6-Ergebnisse von S6 und die A23-Erweiterung von S7. Keine Prüfung sich ändernder Branchspitzen. Die parallel entstehenden R7/R5-Ergebnisse von S6/S7 werden erst zentral gegengeprüft.

## 3 · Zentrale Konsolidierung

Erst nach separatem Auftrag. Alle Nachträge und ihre Schlussurteile an festen Commits prüfen. Keinen Branch blind zusammenführen. A01–A02 zentral 9 Pakete, S1–S5 nur A03–A21 mit 420, A22 mit 157, A23 mit 133, A24 mit 21. T-Nummern wiederholen sich. Berichte über Gebiet, Paket und Commit identifizieren. Platzhalter ausschliessen. Bereits importierte Befunde nach ID abgleichen. DELIVERY-E2E-001 und PRISM-SPIKE-BROWSER-PATH-001 jeweils einmal führen. Original und angenommenes Urteil mit Begründung und Beleg verknüpfen.

Vor Freigabe müssen 740 eindeutige Pakete, 3896 Pfade, 1068 Prüfeinheiten und 8880 eindeutige K-Zellen nachgewiesen sein. Keine unbegründeten Ausschlüsse, unaufgelösten Widersprüche oder verwaisten Verweise. Technische Restfragen mit Entscheidungsauswirkung offen ausweisen. Register, Zähler, README-Prüfung und Übergabe gemeinsam validieren. main-Delta separat prüfen. Unabhängige Schlussprüfung am konsolidierten Commit. REVIEWED, CROSS_CHECKED und VERIFIED unterscheiden. Keine Betriebsfreigabe. Phase 3 erst nach zentralem Abschluss und eigenem Auftrag.
