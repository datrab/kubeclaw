# S8 · Belegintegrität und Register

**Alle 215 zugewiesenen Berichte sind am referenzierten Belegcommit lesbar und am jeweiligen Prüfstand inhaltsgleich.** Die Prüfergebnisse betreffen die Dokumentation. Sie belegen keine Produktfreigabe und keine persönliche Identität der früheren Prüfer.

## Prüfbasis

Audit 7c07daa1c9af1c3225fdb651c5def62c90726156, Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Für die ursprüngliche Aufteilung zusätzlich phase2/auftraege/S1.txt bis S5.txt auf 0c5d2ddde4bd783cf0aba57eba541213c237a7cd. Beschränkt auf A03–08 und A15–20.

- S1 d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a
- S2 e7b13662719dfd6237e6f4fdffc4e0bf082f8730
- S3 7a43560939e6c5a4e120ba54b2857d4cba663ab7
- S4 b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3
- S5 a60925608c11049b97b636cc97c02a02f09e7378

| Strang | Pakete | Pfade | Belegcommits | PASS | FINDING | BLOCKED | N/A | Befund-IDs |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| S1 | 44 | 235 | 24 | 231 | 136 | 135 | 26 | 60 |
| S2 | 46 | 266 | 24 | 354 | 146 | 40 | 12 | 66 |
| S3 | 43 | 225 | 16 | 258 | 180 | 69 | 9 | 64 |
| S4 | 42 | 254 | 3 | 322 | 117 | 25 | 40 | 65 |
| S5 | 40 | 257 | 13 | 232 | 152 | 86 | 10 | 72 |
| Summe | 215 | 1 237 | 80 | 1 397 | 731 | 355 | 97 | 327 |

[Einzelbelege](integrity.csv) mit Git-Blob je Bericht, Belegcommit, Reviewer und zwölf Originalurteilen in Reihenfolge K01–12. P steht für PASS, F für FINDING, B für BLOCKED und N für N/A. Leeres author_field bedeutet fehlendes Feld in packages[].review. secondary_or_shared_K nennt FINDING ohne direkte gleichpaketige K-Zuordnung in findings.csv. Spalten mit mehreren Werten trennen diese durch Leerzeichen.

## Reproduktion und Reichweite

1. AC-S8-I1 · Aus packages.csv der Basis die zwölf Gebiete filtern, mit den fünf Auftragslisten und den fünf lokalen status.json, packages.csv und inventory.csv verbinden. Soll je ID und Pfad genau ein Besitzer. Ist 215 eindeutige Pakete, 149 790 Textzeilen und 7 096 962 Bytes laut Paketdaten. Keine Abweichung bei Gebietszuordnung, Umfang, Prüfmodus, Vorgängern, Blöcken oder Katalog. Alle Pfade mit identischen ersten elf Inventarfeldern einschliesslich Modus, OID und Paket. Verbraucher, Abhängigkeit und Bericht je Pfad eingetragen. Jeder Pfad steht mit seiner vollständigen OID auf einer Berichtszeile.
2. AC-S8-I2 · Node 24.24.0, 3 896 Blattpfade des Basisinventars in Verzeichnisse gruppiert. Je Ebene sortiert nach Namen mit abschliessendem / für Ordner, Modus 40000 für Bäume, Modus und Name durch Leerzeichen getrennt, NUL und binäre OID angehängt. Git-Tree-Hash mit Bytezahl gebildet. Ergebnis ed0a3973006d3eae9af490a58d2c426bcb603e4b entspricht progress.json und phase2/delta.md. Dies prüft den vollständigen Inventarbaum gegen die hinterlegte D-Wurzel. Der GitHub-Commitabruf lieferte keine separate Tree-ID. Keine erneute Einzelabfrage aller Produktblobs.
3. AC-S8-I3 · GitHub Compare Basis → jeweilige Spitze und für jeden review.commit → Spitze. Alle fünf Stränge stammen von der Basis ab. Alle 80 Belege sind Vorfahren mit identischer Merge-Basis zum Beleg, ohne als zu gross gekennzeichneten Diff. Je Paket review.commit = evidence_commit, Bericht direkt dort gelesen, Pfad im jeweiligen Netto-Diff abwesend. Kein Nachweis über etwaige zwischenzeitliche, wieder zurückgenommene Edits. D in jedem Bericht und jedem Befund. S3 final_commit d00a5b27a8e0a77303720e606f6e1101974208e9 ebenfalls Vorfahr.
4. AC-S8-I4 · Je Beleg die drei CSV-Teilmengen für Paket, Inventar und Befunde feldweise gegen die Spitze vergleichen. **Ein korrigierter Registerstand** bei S3 A15-P026 F02. Ursprünglich versetzte Spalten ab status am Commit de674790e0633028d6ff40bc02f67e216e8b142e. Korrektur auf 5f3eb26da5dd1bd5754ec5b901b33e031badad35 entspricht der Spitze, 16 Felder mit REPRODUCED und K04/K05/K09. Genau dieser Nachtrag ist in status.json unter reassessment.reviews erneut gegengeprüft. Bericht unverändert. Bei Integration beide Commits erhalten.
5. AC-S8-I5 · Je Bericht K01 bis K12 genau einmal und geordnet, einschliesslich S4-Sammelzeilen und S5-Tabellen. 171 vorhandene criteria-Vektoren sowie 160 vorhandene blocked-Listen entsprechen den Berichten. S1 führt nur Summen, die sechs separaten Gebietszähler stimmen. Gesamtsumme S1 abzüglich des separat ausgewiesenen Folgeabschnitts entspricht den 44 Paketen. S2 verwendet bei 29 Paketen in beiden CSV CROSS_CHECKED, sonst steht dort REVIEWED. In allen fünf status.json jeweils CROSS_CHECKED. Kein VERIFIED als Berichtsurteil.
6. AC-S8-I6 · Alle 327 Befund-IDs eindeutig, alle explizit in check genannten K-Zellen sind FINDING. Alle 477 ausgeschriebenen Vorkommen von Sx-Axx-Pyyy-Fnn im Prüfumfang lösen auf. S4 A04-P002 F02 verweist korrekt auf A04-Linux.md AC42-G-Linux. 198 FINDING-Zellen sind über die gleichpaketige check-Spalte allein nicht auswertbar (42/82/6/40/28). Dazu zählen erkennbare Mehrfachwirkungen und Querverweise. Beispielsweise S2 A03-P004 F01 ist unter K11 registriert, aber auch K05 und K10 nennen F01. Elf Pakete mit FINDING ohne eigene neue ID verweisen jeweils auf vorhandene Befunde, darunter S1 A03-P017 auf S5-A03-P028-F03 und zehn A19-Pakete auf gemeinsame Versionsprüfungen. Zur Zusammenführung K-Zelle und Befund-ID als Mehrfachbeziehung exportieren.

## Nacharbeit und offene Aussagen

- **Lokale Rückverweise** · Die 23 Vorgänge mit einschlägigem first_area aus dem Basisregister sind in der Vereinigung vertreten. 91 lokale Zeilen stimmen in first_area und source_status mit der Basis überein und enthalten remaining_check. Bei fünf findings.csv-Zuordnungen fehlt die Zeile im jeweils eigenen issue-links.csv. S3 A19-P018 F01 (IFR-21-001), A15-P020 F01 (IFR-26-001), A06-P003 F01 (NOVA-PLATFORM-TIMEOUT-RANGE-001), S5 A17-P004 F01 (PCR-OBS-002) und A17-P009 F02 (DELIVERY-OBS-001). Lokale Register sind Teilmengen. Beim Zusammenführen alle fünf Bezüge in beide Richtungen erhalten. Kein Nachweis eines verlorenen zentralen Vorgangs.
- **Unabhängigkeit** · Prüferbezeichnung, Scope, Entscheidung und Restverweis liegen für 215 Pakete vor. Nur 25 Einträge nennen Autor und Prüfer getrennt im Reviewobjekt (S1 acht, S2 siebzehn), dort unterschiedliche Rollen. 190 lassen diesen direkten Vergleich offen. S4 nutzt drei unterschiedliche Scope-Texte für 42 Pakete. Gruppenprotokolle etwa unter review_summary immer mitlesen. Künftig je Paket Autor, Prüfer und tatsächlich wiederholte AC-IDs mit Abweichungen und ausgelassenen Fällen binden. Aus fehlender Rollenangabe folgt kein Beweis einer Selbstprüfung.
- **Offene Nachweise** · 355 BLOCKED in 145 Paketen. Bei acht betroffenen Paketen in S1 und 30 in S2 fehlt die separate blocked-Liste. Paketverweise auf den Bericht ersetzen keine automatisch auswertbare Restliste. Beim Export K-Werte direkt aus Berichten ableiten und je Blockade Ursache, Konsequenz, versuchte Alternative, fehlende Voraussetzung und konkreten Wiederholungsschritt erhalten. Beispiele für bewusst begrenzte Nachweise sind S3 A15-P026 (Dateifehler im PGlite-Lauf) und S5 A20-P034 (kein Last- oder Rotationsnachweis). Ein bestandener Registervergleich bestätigt weder die Annahmen der Berichte noch die Wirkung am laufenden System.
