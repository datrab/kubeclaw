# T05 · Unabhängige Schlussprüfung

02.01.2027 · Branch `audit/p4-t05` · [Fachcommit c6caa92d](https://github.com/datrab/kubeclaw/commit/c6caa92de33e521e0356ca144ddea61d6fe77447) · [Bericht](Bericht.md) · [Abgleich](Abgleich.csv) · [Laufprotokoll](Laufprotokoll.csv)

**Auftragsbasis** f0c1c4f74045ee3a5eb5708f36b1b0ce6ff1f94a. Ausschliesslich Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Drei getrennte Prüfrollen für Kontrolllauf, Störung und Rückprüfung. Die Hauptprüfung hat zusätzlich Journal, Rücklesung, Schreibsperre, Controller, Renderings und beide Register bearbeitet. Ausschliesslich die Hauptsession schrieb in den T05-Pfad.

| Umfang | Soll | Ist | FINDING | BLOCKED | PASS |
|---|---:|---:|---:|---:|---:|
| Fälle | 6 | 6 | 6 | 0 | 0 |
| Übergaben | 65 | 65 | 44 | 19 | 2 |
| Zusatzaufträge | 35 | 35 | 19 | 16 | 0 |
| Prüfgrenzen | variabel | 208 | 76 | 83 | 49 |

Die 106 Zuordnungen sind eindeutig. 60 lokale Teilproben, zwei fehlgeschlagene Testprognosen, 63 Quellenabgleiche und 83 blockierte Teilurteile. Diese Zahlen sind keine Anzahl unabhängiger Fehler oder vollständiger Läufe. In jeder Fallzeile überwiegt mindestens ein FINDING. Blockierte Anteile bleiben einzeln erhalten.

| Fall | FINDING | BLOCKED | PASS |
|---|---:|---:|---:|
| E15 | 7 | 8 | 4 |
| E16 | 17 | 21 | 10 |
| E18 | 25 | 2 | 33 |
| E19 | 4 | 9 | 0 |
| E20 | 7 | 15 | 0 |
| E21 | 16 | 28 | 2 |

## Prüfmethode und Abweichungen

1. Zuordnung, Uebergaben und Varianten auf T05 gefiltert und je Typ Schlüssel, Fall und vollständige Variantenmenge verglichen. Kopf der Vorlage bytegleich, 42 befüllte Felder pro Zeile. Alle Verweise innerhalb des Falls, keine verwaisten Varianten. Je Bezug FINDING vor BLOCKED vor PASS nachgerechnet. Kein N/A.
2. Quellen und Abnahme über Bereich und ID zugeordnet. Pfade, Zeilengrenzen und Blob-IDs gegen D kontrolliert. Git-Abstammung von der Auftragsbasis, geänderte Pfade, gespeicherte Blobs und Leerraumprüfung kontrolliert. Der Fachstand enthält genau die drei verlinkten Dateien. Die Schlusslieferung ergänzt nur dieses Urteil.
3. Unabhängige Gegenprobe ohne Ausgangsbefund Q2-B42 mit unverändertem Bestandstest und zusätzlichem späterem Schreiber. Nach sync und close zweimalige Bereinigung, der unabhängige Leser fand die vollständigen Belegbytes. Ende eines noch laufenden Workers vor Cleanup bleibt offen. Fachliche Rückprüfung ausserdem für den Claim nach 503, vier Wiederherstellungswege, fehlende Antwortbindung, gespeicherten ACK-Typ und instanzweite Warnunterdrückung.
4. Abweichung zur Prognose bei T05-R-2mid und T05-R-14mid. Erwartet war HTTP 500, tatsächlich kam HTTP 400. Beide Tests bleiben als fehlgeschlagen erfasst. Der getrennte Ablauf mit wiederaufgenommener Sammlung ergab anschliessend 410. Keine Anpassung der Originalassertionen. Die Nachprüfung nach d9f23e25 ergänzt zwei Tagesreihen und einen Quittungskonflikt. Die Zahl der Sollschlüssel blieb gleich.

## Verbleibende Grenzen

Von elf anfangs offenen Belegen ist Q5-R20 für die lokale HTTP-Grenze positiv belegt. Antwortverlust nach nachgewiesener Speicherung, erneutes Lesen vor und nach Löschung, nur ein Graph. Ein unterbrochener Erstimport ohne ACK bleibt davon getrennt. Q5-R03 ist wegen der lokalen Überlappung ein FINDING mit offenem Mehrhostnachweis. Q5-D01/D02, M01/M02, E11/E25, E24/E26 und O07 bleiben blockiert. Auch die 14 S6-Fragen benötigen die jeweiligen Nachweise am Ziel. Kein Schluss auf externe Einmaligkeit, Produktionsbetrieb oder endgültige Architektur.

## Urteil

**Unabhängige Prüfung der Auditlieferung bestanden.** Die Rückprüfung hat nach dem ersten Fachstand auch c6caa92d mit allen drei GitHub-Blobs, den 208 Varianten und sämtlichen Zuordnungen kontrolliert. Die Ergänzung cross05 stimmt mit der Originalausgabe überein. An Tag 1/2/13/14 wurden unter retain_days=2 genau 0/1/0/0 und im Standard 0/0/0/1 Löschungen gezählt. In docs/runtime/buster-run-retention.md beschreiben Zeilen 30–35 die Modi, Zeile 36 enthält die massgebliche Aussage über unbestätigte Daten. Beim Digestkonflikt blieb das Journal erhalten. Nach Wiederherstellung der Originalquittung zwei Receipts und leeres Replay. Alle sechs betroffenen Verweise einschliesslich E18 erneut geprüft. Keine offene Übertragungsabweichung. Keine Betriebsfreigabe.
