# Unabhängige Gesamtabschlussprüfung · Phase 3

**BESTANDEN im Umfang der Querschnittsprüfung am 02.01.2027.** Der [Konsolidierungsstand](https://github.com/datrab/kubeclaw/commit/8ecb3ae2c002f78396f033d8b6f92aedc05ddc50) ist als Auditgrundlage verwendbar. Die Prüfung umfasst Belegqualität, Übertragung und Entscheidungsgrenzen. Keine erneute Ausführung aller Originalversuche, keine Live-Prüfung oder Betriebsfreigabe. [Fachliche Auswertung](Abschluss.md).

## Feste Quellen

Zentraler Vorgänger f31ce3b38b6b978589d6b5a84499d02ef2ed847b, gemeinsame Auftragsbasis 226fa30102ef3cfbda5de83f013ca83aad1663d9. D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. M 09a8fe8d2d75a5148c74cba195b39fff7728d0c5 mit 39 abweichenden Pfaden.

| Urteil | Geprüfter Fachcommit | Übernommene Lieferung | Zusätzliche Rückprobe ohne Ausgangsbefund |
|---|---|---|---|
| [Q1](Q1/Schlussurteil.md) | fed6bd80eff4ff1992579736e1f1cfdadf25cf5c | b064f674201c2e78eaef40a299986cb0b18263ef | AC-Q1-QA-A08-P002-BUDGET |
| [Q2](Q2/Schluss.md) | abdf7493fb14d2003200cc0abc7ff310ab39e1f2 | 7e335469b2dc47e984a04b19fc26a005051b5562 | B42 |
| [Q3](Q3/qa/Schlussurteil.md) | 9afa807430e0ece2a868408057935ac1fdb17d7b | e619f8e78f6a229eaa1c2d0aa35af09295f670cb | AC53-A/C · A05-P003 |
| [Q4](Q4/Schlusspruefung.md) | 3fbe529d396225aa8beae9c324ee20e2665e6ad0 | 946ef310c7cce685259df6c5f59ec6eca6f1fefc | AC-Q4-QA-019 · A19-P014 |
| [Q5](Q5/qa/Schlussurteil.md) | ad45328e8aad93222bae75368e8f1c6246374f81 | f058035b7ea511f8fb09e086fbd6523efad94036 | AC-Q5-QA-A15-P005 |
| [Q6](Q6/Schluss.md) | 726cdb8ca2d5628623c2a1fdf9b93be4eaf601b3 | 327ae371d6722b0cd8b95ec1f8a5b6b62b4168fc | AC-Q6-QA-A23-P038 |

Jede Lieferung ergänzt zum geprüften Stand das Schlussurteil, Q6 zusätzlich Status.md. Alle 154 Originalobjekte stimmen mit den [Blob-IDs](Quellen.csv) überein. Git-Baum gegen den Vorgänger und die erwarteten 161 Ergänzungen geprüft. Keine Abweichung. Das D-Inventar entspricht für alle 3’896 Pfade dem Produktbaum. 2’114 extrahierte Pfad- und Objektangaben mit 828 verschiedenen Paaren gegen die Produktbäume geprüft. Q1 evidence, Q2 einschliesslich Buster-K-Zusätzen, Q3 anchors, Q4 beide Endpunkte, Q5 strukturierte Pfadangaben und Q6 Quellen. Objektgleichheit bestätigt den Quellstand, nicht die fachliche Wirkung.

## Nachrechnung

Die sechs lokalen Prüfprogramme liefen ohne Fehler. Eine getrennte Gegenprüfung hat die Lieferungen unabhängig vom Zusammenführungsskript ausgewertet und danach die zentralen Tabellen gegen die Originale geprüft. Keine offenen Übertragungsfehler.

1. Jeweils die Spalte package in [Q1](Q1/pakete.csv), [Q2](Q2/Pakete.csv), [Q3](Q3/coverage.csv), [Q4](Q4/Pakete.csv), [Q5](Q5/Pakete.csv) und [Q6](Q6/Pakete.csv) mit id in [packages.csv](../packages.csv) vergleichen. 4’440 eindeutige Bereich-Paket-Paare. Keine fehlenden oder zusätzlichen Paket-IDs. Keine unbegründete Gesamtausnahme. Für direkte Anker zählen Q1 Beleg, Q2 Anker, Q3 ENDPOINT, Q4 Endpunkt/Matrix, Q5 und Q6 direct. Die Häufigkeiten für null bis sechs direkte Bereiche sind 353, 205, 89, 53, 27, 10 und 3. Alle 24 Gebiete haben direkte Bezüge.
2. [Belege](Belege.csv) nach ID auflösen. Je Protokoll genau eine Bereichsleitung. AC62-C kommt in Q1-A01 und Q6-C03 vor. Nur zusammen mit dem Bereich eindeutig. Alle Hauptbelege erreichen einen Paketanker oder im Fall Q4-R09 zwei neue M-Endpunkte über [Main.csv](Q4/Main.csv). Keine verwaiste Haupt-ID. Gemeinsame Ursachen sind im Abschluss zusammengeführt. Eine globale Eindeutigkeit aller Wirkungen lässt sich aus lokalen IDs allein nicht ableiten.
3. Q1-R10/R11 ergänzen G13. Q2 hat sieben Verweise gemäss [Index](Q2/Index.csv). Q5-R13 → W01, R16 → B01, R19 → B02, R20 → B02 und B03, R21 → B06, E18 → R18. Zum Zählen ID gleich Hauptbeleg filtern. Die zwei blockierten Teilproben **Q5-R13** (E11, Worker nach Spool-Flush) und **Q5-R20** (E18, verlorene ACK-Antwort) zusätzlich offen halten. Die beiden Haupturteile zu R20 bleiben FINDING. E16 braucht getrennte Wiederherstellungsproben für Datenbanken, Registry und Archiv. E22 benötigt eigene Rollen- und Identitätsnachweise.
4. Über 546 Protokolle ergeben sich 116 PASS, 391 FINDING und 39 BLOCKED. Über 6’552 K-Werte sind es 4’066 PASS, 1’855 FINDING, 312 BLOCKED und 319 N/A. Auf Hauptbelege beschränkt ergeben sich 6’372 K-Werte mit 3’964 PASS, 1’793 FINDING, 302 BLOCKED und 313 N/A. D hat 522 Hauptbelege mit 108 PASS, 379 FINDING und 35 BLOCKED. M hat neun mit sechs PASS, einem FINDING und zwei BLOCKED. Die 8’880 Phase-2-Urteile bleiben getrennt.
5. [Entscheidungsabgleich](Entscheidungsabgleich.csv) gegen findings.csv und phase2/Restfragen.csv. 6 × 119 Bezüge ohne fehlenden Schlüssel. Je Bereich die Zeilen mit derselben ID nachschlagen in [Q1](Q1/grenzen.csv), [Q2](Q2/Grenzen.csv), [Q3 Befunde](Q3/priority.csv), [Q3 Fragen](Q3/gates.csv), [Q4](Q4/Entscheidungsgrenzen.csv), [Q5 Befunde](Q5/Prioritaet.csv), [Q5 Fragen](Q5/S6.csv) und [Q6](Q6/Grenzen.csv). Alle 39 Vorgänge und 137 Empfehlungen mit ihrem Status bzw. Vorschlag erhalten.

## Nachprüfung der sieben indirekten Pakete mit hoher Priorität

Fünf P1-Befunde und fünf priorisierte Restfragen haben nur indirekte Paketbezüge. Die sieben Ursprungsberichte wurden gesondert abgeglichen. Der spätere Stand in Kriterien.csv und Restfragen.csv hat Vorrang vor früheren Einzelurteilen.

| Paket | Nachweisgrenze und nächster Vergleich |
|---|---|
| [A10-P002](../phase2/A10-P002.md) | F03 betrifft den Fehler im Callback an der Bytegrenze. Lokale Pfadauswahl deckt ihn nicht ab. E11 um kontrolliertes Prozessende ergänzen. |
| [A21-P010](../phase2/A21-P010.md) | F01 gehört zum Stagingfehler Q4-G08. Die Besitzerprüfung des Archivs kann ihn nicht widerlegen. E25 muss den Commit lesen. |
| [A22-P069](../phase2/A22-P069.md) | K08 war im Bericht auf das README beschränkt. Am externen Leser in E30 fehlendes Manifest, falschen Commit und falschen Hash unterscheiden. |
| [A22-P085](../phase2/A22-P085.md) | F01 stoppt vor der Providerprüfung. E31 um versionierte Eingaben ergänzen. K08 in E12 separat mit zulässigem Start und belegter Verweigerung prüfen. |
| [A22-P086](../phase2/A22-P086.md) | F04 und K08 in E14 trennen. Fehler beim Nachschlagen beweist keinen Abbau. Besitz und bestätigte Abwesenheit separat belegen. |
| [A22-P093](../phase2/A22-P093.md) | F01 vergleicht veraltete Sollgrössen mit dem aktuellen Inventar. E24 vor Freigabe um den Zählvergleich ergänzen. K08 in E13 verlangt getrennte Identitäten und null Restprozesse. |
| [A22-P147](../phase2/A22-P147.md) | K08 bleibt bei lokaler Ablehnung offen. E12 braucht eine zulässige Zuordnung und einen belegbar leeren Endzustand. Ein erfolgreicher Prozess mit nur übersprungenen Fällen genügt nicht. |

Die verbleibenden Nachweise betreffen die geprüften Verträge. Sie sind keine Freigabe, die bestehende Pipeline zu ändern oder eine Architektur festzulegen.
