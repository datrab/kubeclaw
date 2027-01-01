# S8 Runde 5 · Abdeckung und Änderungsrechnung

AC-S8-R5-COUNT · Ausgang 8f16505426be521eb5fa94f9da2a1a77c0634be0. Auftrag 7675b81b7b8833e2071e52e0587f33d8b6940b18, [Übergabe und vollständige Quellpins](https://github.com/datrab/kubeclaw/blob/a24a6902f498ff9bfe798a00855d035c4ad8a8ed/docs/audit/HANDOVER.md). D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9, Baum ed0a3973006d3eae9af490a58d2c426bcb603e4b. Keine Integration. Original bezeichnet A01/A02 nach 2.2.1 und die abschliessenden Erstberichte der Parallelteams.

GitHub fetch_file, Python 3.12.16 csv.DictReader, json, re und Counter. Unter docs/audit inventory.csv nach path, packages.csv nach id eindeutig indizieren. Für jeden Pfad Typ, Modus und OID gegen git ls-tree -r HEAD der lokalen Rekonstruktion mit obiger Baum-ID. Je Paket Anzahl, Zeilen (binär 0), Bytes mit Inventar summieren und Soll vergleichen. 740 Pakete, 3 896 Pfade, Summe blocks 1 068. Alle 740 Originalberichte direkt gelesen. Jeweils K01–K12 mit folgendem Urteil extrahiert (auch Tabellen und kompakte Ketten), nach (Paket,K) zählen. Keine Differenz zu vorhandenen criteria-Arrays. Bei S1 ist der Bericht unverzichtbar. Je Pfad OID und Pfad im Bericht gesucht. A23-P012 Z3–10 schreibt docs/extend nur einmal vor vier Dateinamen. Alle vier OIDs passen. Für den strikten README-Test beim Import Pfade im Importtext ausschreiben oder den gemeinsamen Präfix auflösen, Original erhalten.

| Auswahl | Pakete | PASS | FINDING | BLOCKED | N/A |
|---|---:|---:|---:|---:|---:|
|Zentrale phase2/A01 und A02|9|74|31|1|2|
|S1–5 A03–21|420|2753|1611|506|170|
|A22 T01–10|157|1115|589|99|81|
|A23 T01–10|133|896|694|2|4|
|A24 T01–04|21|158|93|1|0|
|Original|740|4996|3018|609|257|
|mit S6 R6|740|5063|3038|522|257|
|zusätzlich S8 R4|740|5054|3045|543|238|
|zusätzlich 2.23.1|740|5058|3047|537|238|
|zusätzlich AC-Z-A24-011|740|5059|3047|536|238|

Nur 731 eindeutige CROSS_CHECKED aus den 29 status.json mit evidence_commit und unabhängigem review.commit/result. Keine Platzhalter. Alle 8 880 Schlüssel einmal. S6 results.csv 4e717531bbf2f88e8560b75c6e3d901874f074ba deckt exakt die 605 ursprünglichen Blockaden A03–22 ab. 518 unverändert lassen. Alle 30 Originalwerte aus [Abweichungen](Abweichungen.csv) stimmen. A21-P016/K06 und A22-P022/K11 je einmal, beide Quellen stimmen überein. Danach A22-P134/K06,K08, P138/K06, P142/K06 auf PASS, A23-P126/K11 und P129/K11 auf FINDING. Zuletzt A24-P011/K11 auf PASS. Kein S6 R7 oder S7 R5.

122 abweichende Schlüssel. BLOCKED → 72 PASS und 22 FINDING. PASS → 5 FINDING und 4 BLOCKED. N/A → 17 BLOCKED und 2 FINDING. Kontrolle 609 − 94 + 21 = 536, davon 514 A03–22 aus S6 nach den vier zentralen PASS, 21 [zusätzliche Nachweisfragen](R4-Testbedarf.md) und A01-P001/K08. Kein automatischer Statuswechsel. Diese Projektion enthält ausschliesslich die angegebenen früheren Vorschläge samt Mobile, keine weiteren R5-Einwände.
