# T06 · Unabhängige Abschlussprüfung

02.01.2027 · audit/p4-t06 · [Fachcommit e930ac2d](https://github.com/datrab/kubeclaw/commit/e930ac2d1fe7be07a9e4fd37a487753e4def4c7a)

[Bericht](Bericht.md) · [Laufprotokoll](Laufprotokoll.csv) · [Abgleich](Abgleich.csv)

## Prüfumfang

Basis f0c1c4f74045ee3a5eb5708f36b1b0ce6ff1f94a, D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Keine Übertragung von M. Vor dem ersten Schreiben stand der vorbereitete Branch exakt auf der Auftragsbasis. Der Vergleich zum Fachcommit umfasst allein die drei Fachdateien unter docs/audit/phase4/T06. Keine Änderung der Prüfregeln oder des Produkts.

| Fall | Belege Soll/Ist | Zusatz Soll/Ist | Varianten | PASS | FINDING | BLOCKED | Gesamt |
|---|---:|---:|---:|---:|---:|---:|---|
| E25 | 3/3 | 4/4 | 12 | 3 | 7 | 2 | FINDING |
| E23 | 18/18 | 3/3 | 25 | 5 | 16 | 4 | FINDING |
| E24 | 36/36 | 9/9 | 53 | 8 | 33 | 12 | FINDING |
| Gesamt | 57/57 | 16/16 | 90 | 16 | 56 | 18 | 3/3 Fälle |

Alle 76 Abgleichzeilen gegen die auf T06 gefilterten Schlüssel aus Zuordnung, Uebergaben und Varianten geprüft. Jedes Tripel aus Typ, Schlüssel und Fall genau einmal. Für jedes Urteil die referenzierten Zeilen auflösen und FINDING vor BLOCKED vor PASS zählen. 39/5/13 bei den Belegen und 12/4/0 bei den Zusatzaufträgen in dieser Reihenfolge. Keine weitere Befundzählung aus den drei Staging-IDs. Keine Fallvariante ohne Verweis. Die Anzahl Varianten ist keine Zahl ausgeführter Jobs.

Kopf der Vorlage unverändert, 42 Felder. D-Objekte für 121 verschiedene im Protokoll adressierte Pfade samt Kontext gegen inventory.csv nachgerechnet und Zeilenbereiche geprüft. Die 112 im Bericht bezeichneten Pfade betreffen die erste Quellenauswahl. Belegindex und Originale nach AC und Quelle verglichen, Q5 an Abnahme.csv. Die 684 K-Ausgangsurteile enthalten 436 PASS, 176 FINDING, 34 BLOCKED und 38 N/A. Keine Umbuchung. Die 34 offenen Kriterien überschneiden sich mit den offenen Versuchsgrenzen.

## Gegenprüfung und Abweichungen

Drei getrennte Prüfrollen. Einstieg und Kontrolllauf, Störung und Wiederanlauf sowie unabhängige Rückprüfung vom Leser. Die Hauptsession führte den Originalplan einschliesslich Helm aus und kontrollierte den nach Abbruch erneut geöffneten Index sowie den lokalen Folgecommit. Der Leser stoppt den Mischstand. Eine fehlende Zieldatei und ein abweichendes Chart stoppen die Planung schon früher. Die Gegenprobe für den Erhalt funktionierender Eigenschaften bestätigt die bytegleiche Übernahme des älteren Prism-Pfads. Die separate Slotprüfung verwirft mit unabhängiger Referenz neun von neun Vertauschungen, der Selbstvergleich keine.

Der erste Fachstand efc5d240039b9114c28eb8be87976002cc449474 wurde unabhängig gegengeprüft. Danach wurden die Teilverträge der Zusatzvarianten, Empfängeranker und Angaben zu lokalen Versuchen präzisiert. Abgleich und Urteile blieben unverändert.

## Offene Nachweise

- E23 · Q2-B23, Q5-B07 und A13-P004/K06. Speicherung lokal bestätigt, produktseitiger Wiederanlauf nach Antwortverlust offen. Q4/E08 behält die Grenze vollständiger reproduzierbarer Rollenarchive.
- E24 · Q4-B04, Q4-G46 und Q5-C01. Laufzeit pro Digest, Pflicht bei reiner Prüferänderung und eindeutige Demoquittung fehlen. A21-P002/K08 und A01-P001/K08 benötigen jeweils passende Berechtigungsbelege. Q4/E01 und DELIVERY-E2E-001 bleiben ohne korrelierte Freigabe, Annahme, Argo-Revision, Pod-Identität und externe Funktionsantwort offen. Auch Q4/E10, Q4/E11 und Q1/AC-Q1-P4-10 behalten blockierte Teilurteile.
- E25 · Keine angewandte Zielrevision, kein autorisierter Restore mit allen DB-Objekten und Erhaltung fremder Volumes. Die lokale Rücknahmeprüfung endet vor Publikation.

## Urteil

**Audit im beauftragten Umfang bestanden.** Die unabhängige Wiederholungsprüfung an e930ac2d1fe7be07a9e4fd37a487753e4def4c7a hat alle drei GitHub-Dateien bytegleich bestätigt, die 15 Empfängerverweise der fünf diesbezüglich geänderten Zeilen erneut geprüft und die Gegenprobe mit sechs Manifestdigests, bytegleichem Prism-Pfad und neun korrekt akzeptierten Originalgruppen wiederholt. Keine offene Übertragungsabweichung. Alle 53 E24-Zeilen sind Belegvergleiche. Alle drei Fälle behalten FINDING. Keine Betriebsfreigabe und keine Freigabe zur Übernahme der blockierten Verträge.
