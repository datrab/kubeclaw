# T01 · Unabhängige Schlussprüfung

Geprüfter [Fachcommit](https://github.com/datrab/kubeclaw/commit/5ab9ee4c4c545399da6b838077f4017652715658) auf audit/p4-t01. Basis f0c1c4f74045ee3a5eb5708f36b1b0ce6ff1f94a, D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Stand 02.01.2027.

| Gegenstand | Soll | Ist | PASS | FINDING | BLOCKED |
|---|---:|---:|---:|---:|---:|
| Fälle | 5 | 5 | 0 | 5 | 0 |
| Beleg-IDs | 66 | 66 | 17 | 42 | 7 |
| Zusatzschlüssel | 17 | 17 | 0 | 12 | 5 |
| Protokollzeilen | je Variante und Grenze | 179 | 91 | 65 | 23 |

Die 88 Schlüssel sind unabhängig von der Anzahl Beobachtungen. Jeder Fall hat mindestens einen Befund. Es gilt FINDING vor BLOCKED vor PASS. Blockierte Anteile bleiben im [Abgleich](Abgleich.csv) und [Laufprotokoll](Laufprotokoll.csv) sichtbar. Die 792 übernommenen historischen Einzelkriterien enthalten 545 PASS, 205 FINDING, 22 BLOCKED und 20 N/A. Keine Fortschreibung der zentralen Urteile.

## Gegenprüfung und Abweichungen

**Die unabhängige Prüfung der Auditlieferung ist bestanden.** Alle fünf Fachdateien und sechs Sollquellen stimmen mit der geprüften Fassung überein. Je Fall 16, 74, 34, 25 und 30 Varianten in der Reihenfolge E01 bis E05. Alle 335 Ankerangaben sowie die AC- und Variantenverweise wurden kontrolliert. Keine Mengen-, Verweis- oder Vorrangabweichung. Die Vorprüfung präzisierte den Versionspin und die separate Grenze B17. Nach Fixierung wurden in den Rohdaten F01 und F02 ein Start und ein Ende bzw. zwei Starts und drei Enden nachgezählt. Zur ersten ID in F02 gehören passed und retry. Die Wiederholung R01–11 und R23 mit Node 26.15.0 bestätigte die Journalstände und den Konflikt R10.

Die Hauptsession hat nach Abschluss die 3’896 Produktblobs in der lokalen D-Kopie erneut per Git-Objekt-ID kontrolliert. Der GitHub-Vergleich gegen die Basis enthält fünf neue Dateien und keine Änderung ausserhalb von docs/audit/phase4/T01. Dieser Schluss fügt ausschliesslich Schluss.md hinzu.

Der unabhängige Prüfer verfolgte vom Empfänger aus auch eine positive Funktion ohne vorausgesetzten Fehler. Bei R23 führte das erneute Anbieten über zwei Journalinstanzen zu genau einem Adapteraufruf. Der separate direkte Schreibversuch in R10 meldete bei 65’537 Bytes einen Konflikt trotz inhaltlich gleicher Quittung. Diese beiden Aussagen betreffen unterschiedliche Operationen.

Zusatzkontrolle Q1-R14 auf D im Repository-Root mit Node 24.24.0 und `TMPDIR=/tmp/t01/qa/tmp timeout 90s node --test --test-name-pattern='administrative journal and repair projection crash prefixes' tests/verification/reliability/admin-repair.test.mjs`. Ein Test bestanden, fünf Präfixe. Ab stage.waiting sind Review, Approval und Geschwister pending ohne alte Fakten oder Guidance. Danach je zwei verbrauchte Versuche und eine Reparaturprojektion. Der reguläre Wiederaufbau widerlegt die gesondert synthetisierte verspätete Projektion G1/G2 nicht. Die Probe prüft keine externe Hostauthentifizierung. Sie gehört zur Abschlusskontrolle und wird nicht zusätzlich als Fachvariante gezählt.

## Verbleibende Grenzen

- E01 bleibt vor dem vollständigen Lauf mit A1/A2 stehen. R12 ist eine Ablehnungsprobe.
- E02 hat für Q5-E30 die lokale Wiederherstellung bestätigt. Das gespeicherte Ergebnis war ein Ausführungsfehler. P3/P4 zeigen separat einen unerwartet verbliebenen Buster-Datensatz. B17 bleibt begrenzt. Q5-R02 braucht den unabhängigen Startschutz bei verkürztem Journal. Git-Schreiber, Manifest und Forge-Subject benötigen Anschlussbelege.
- E03/E04 benötigen reale Workerintervalle samt Budget, Zusammenführung nach Entwertung, den Cachevergleich und einen geänderten laufenden Auftrag mit aktuellen Freigaben.
- E05 bleibt auf der gepinnten Runtime vor dem Dispatch blockiert. Q5-R12 braucht einen echten entzogenen Hostaussteller. Der transaktionale Prism-Wiederanlauf und die Unterbrechung der registrierten Zustellung sind offen.

Die [fachliche Auswertung](Bericht.md) trennt diese Grenzen von den lokalen Nachweisen. Keine Produktänderung, Architekturentscheidung oder Freigabe für Betrieb und Umbau.
