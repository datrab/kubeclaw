# T02 · Unabhängige Schlussprüfung

**Audit bestanden mit offenen Teilnachweisen.** E06 und E07 ergeben jeweils FINDING. Keine Betriebsfreigabe, Architekturentscheidung oder Änderung an der Pipeline. Geprüft am 02.01.2027 auf audit/p4-t02.

- Auftrag und Branchbasis f0c1c4f74045ee3a5eb5708f36b1b0ce6ff1f94a
- Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9
- [Fachcommit](https://github.com/datrab/kubeclaw/commit/0ac03518c4fd3c5137df23de489bb653e4e410e6) mit [Bericht](Bericht.md), [Abgleich](Abgleich.csv) und [Laufprotokoll](Laufprotokoll.csv)

## Abgleich

| Umfang | Soll | Ist | PASS | FINDING | BLOCKED |
|---|---:|---:|---:|---:|---:|
| Fälle | 2 | 2 | 0 | 2 | 0 |
| Belege E06 | 16 | 16 | 3 | 10 | 3 |
| Belege E07 | 36 | 36 | 8 | 26 | 2 |
| Zusätze E06 | 9 | 9 | 0 | 9 | 0 |
| Zusätze E07 | 4 | 4 | 0 | 4 | 0 |
| Protokoll E06 | variabel | 46 | 24 | 15 | 7 |
| Protokoll E07 | variabel | 67 | 33 | 27 | 7 |

Drei getrennte Prüfaufträge für Einstieg, Störung und Rückprüfung. Die Hauptsession prüfte zusätzlich die Kette vom Originaljournal über Freigabe und Wiederaufnahme bis Git sowie die Review-Ablage bis zum Summary-Leser. Die dritte Prüfinstanz verfolgte vom Empfänger aus auch die positive Verifierfunktion ohne Ausgangsbefund und wiederholte T02Q6 und T02Q7 unabhängig. Bei geänderter Abhängigkeit wurde das Geschwistermodul entwertet, bei unveränderter Unabhängigkeit blieben seine Fakten erhalten. Ein zweiter Besitzer wurde abgewiesen. Die semantische Bestätigung hielt bei identischer Übergabe, bei geänderter Anforderung oder anderem HEAD wurde keine alte Bestätigung übernommen. Das abweichende Ergebnis der Rohantwort in T02K7 betrifft eine andere Grenze.

Die unabhängige Prüfung zu 1e1c1e00b878922b9d297ee8b689f66ce6cbeb61 verglich alle drei GitHub-Blobs und die Mengen mit den T02-Filtern aus Zuordnung, Uebergaben und Varianten. Die Nachprüfung am Fachcommit betrifft die direkten Messstellen in sieben Zeilen. E06-Delay verweist auf lease.ts:19–25, die zeitliche Einordnung auf stage-executor.ts:44,121–135. E06-Diamond und Busy verwenden remediation.ts:15–58. Die vier E07-Verify-Varianten beginnen am Antwortparser Zeile 114. Nur neun Quellfelder wurden präzisiert. Ergebnisse, Zuordnungen und übrige Felder blieben gleich. Bei der Eigenkontrolle wurden acht statt zunächst neun direkte T02K7-Auswertungen nachgezählt und im Fachbericht korrekt als drei angenommen und fünf abgelehnt ausgewiesen.

Für die Wiederholung beide CSV-Dateien mit CSV-Parser lesen. Kopf der Vorlage mit den 42 Spalten vergleichen. Alle 67 Sollschlüssel genau einmal, jedes Variantenwort innerhalb seines Falls auflösen und die Vereinigung je Fall mit dem Protokoll vergleichen. Je Schlüssel gilt FINDING vor BLOCKED vor PASS. Blockierte Varianten müssen zusätzlich in der Spalte grenze stehen. 113 eindeutige Varianten, keine verwaiste ID, keine leeren Felder. Für die 226 Anker in 64 Dateien Pfad und Zeilenbereich an D auflösen und Git-Blob-ID über die Originalbytes vergleichen. Die 624 historischen K-Werte der 52 Belege umfassen 401 PASS, 186 FINDING, 15 BLOCKED und 22 N/A. Keine Umwertung zentraler Register.

## Verbleibende Grenzen

- **E06** · SyncMixed, MultiJob, FinalChain, IssuerJournal, EvidenceRetry, KFnext und SrcResume. Q1-G11 bleibt für konkurrierende Jobs offen. Die direkte Ablehnung eines alten Ledgers und die Prüfung von Aussteller und Digest im Journal decken nicht die kombinierte D1-Abnahme ab. Der zweifache Git-Effekt ist bei Prozessverlust und Verzögerung in der Repair-Fixture mit echter Engine belegt. Ein erneuter identischer Merge im Adapter erzeugte keinen zweiten Mergecommit.
- **E07** · SrcResume, PreAck, Tokens, Lease, Cleanup, SliceCost und Delivery. Q5-F02 ist lokal für den Abbruch zwischen Bundle und Bericht bei festem Schlüssel nachgewiesen. Eine persistierte echte Modellantwort mit nachgewiesener Wiederzustellung und unveränderten Kosten bleibt offen. Der alte Bericht darf weder als inhaltlicher Beweis noch als Freigabe für eine geänderte Spezifikation dienen.
- **Übergabe** · Fünf aggregiert blockierte Belege Q1-G11, Q1-R08, Q6-R05, Q1-A05 und Q2-F07. Weitere gemischte Urteile enthalten blockierte Teilvarianten. Die 14 Zeilen sind weder 14 zusätzliche Fälle noch eine vollständige Live-Abnahme. Für L14 fehlt die Ersatz- und Rückkehrprobe beider Verbraucher. Keine Entfernung.

Nur die T02-Auditpfade sind Bestandteil dieser Lieferung. Der Schlusscommit ergänzt allein dieses Urteil.
