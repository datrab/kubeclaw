# S8 R5 · Registerprüfung und Übergabebedingungen

AC-S8-R5-REG. Pins und D wie [Bilanz](R5-Bilanz.md). GitHub compare_commits von jedem der sieben Prüfcommits zum jeweiligen Abschlussstand der Übergabe. Je ein Folgecommit, nur status.json bzw. Schlussurteil. Für alle 21 A24-Berichte Textgleichheit an evidence_commit, review.commit und Lieferung direkt mit fetch_file bestätigt. 21 Belegverweise auf acht Gruppenstände (T01 einer, T02 drei, T03 drei, T04 einer). Je Paket benannter Reviewer und scope, je Team final_review. Frühere Läufe sind nur soweit reproduziert, wie in den Teilprüfungen beschrieben. Eigene Gegenproben und unabhängige Schlusskontrolle ergänzen die historischen Prüferangaben.

Python 3.12.16 csv.DictReader, status.json sowie die vier Teilregister je Team. Erste zehn Inventar- und acht Paketfelder gegen Zentrale, D-Baum, Statusauswahl, Berichtspfade, Bereiche und Urteile. P002 Z1–3000 und 3001–5974 ohne Lücke. P004 zwei Binärdateien in den 54 enthalten. Die 252 Urteile stimmen mit der dokumentierten K-Reihenfolge überein. Keine N/A, keine neuen P0/P1.

| Team | Pfade | Zeilen | Einheiten | IDs |
|---|---:|---:|---:|---:|
|T01|11|6781|5|7|
|T02|15|6529|8|10|
|T03|12|683|7|6|
|T04|16|1530|2|9|

## Fünf Korrekturen bestätigt

findings.csv vor Änderung an f5fa8ac18b980318d4815e17f649ef0a1da4c468, nach Änderung an 7e985bc01cec083a72ea4b47e3dd6c520ff55cf6 und am Übergabepin spaltenweise per ID verglichen. Die letzten beiden Tabellen stimmen überein. Genau sechs Zeilen geändert, ausschliesslich evidence. [R4-Anforderung](R4-Import.md) gegen die vier Originalberichte bestätigt.

- S2 A03-P007 Z16–17. K10 → P011-F01 wegen TS2591 vor Planprobe, K11 → P009-F01 wegen übersprungenem Pflichtknoten. Beide Bezüge aus P007-F01 entfernt.
- S2 A03-P008 Z16. K10 behält eigenes F01 und ergänzt P011-F01 für die Compilergrenze.
- T05 A23-P071 Z31. K04 → P023-F01 für Katalogauslassung. P071-F01 entfällt an dieser Stelle, eigenständige Verarbeitung ist begründet.
- S4 A17-P012 Z29–39. K11 behält F01 für den unklaren Zustand nach Versand und ergänzt F04 für die fehlschlagende Testübergabe. Keine doppelte externe Wirkung abgeleitet.

## Zuordnung aller A24-Beanstandungen

1 094 eindeutige Bestands-IDs. 32 neue verschiedene IDs mit D-Quelle, passendem Paket/Pfad, Gegenprobe, Wirkung, Ursache und Empfehlung. 22 P2 und 10 P3. Keine ID-Kollision. Rein rechnerisch 1 126 vor weiteren Entscheidungen. Kein Import. Aus allen FINDING-Zeilen die vollständigen IDs im Alt- und Neubestand nachgeschlagen. 93 Schlüssel, 96 Nennungen mit Mehrfachbezug P016/K10 (Verhaltensbeleg als Kontext), P020/K10 und K11. Die Tabelle ist ein Prüfprotokoll. NNN/Kxx@Z bezeichnet A24-PNNN.md und die einbasierte Zeile am Teampin. Abhilfe und erneute Abnahme stehen pro ID im jeweiligen Teilregister und in den verlinkten Teilprüfungen.

| ID | Gegenstand laut Quelle | Beleg |
|---|---|---|
|Q013|Datei mit einem Byte|009/K12@30|
|T01-A24-P001-F01|Veralteter Cloud-Einstieg|001/K04@36, 001/K05@37, 001/K12@44, 003/K04@30, 003/K05@31|
|T01-A24-P001-F02|Restore ohne Vorprüfung der Basis|001/K06@38, 001/K07@39, 001/K08@40, 001/K11@43|
|T01-A24-P002-F01|Gemischte Vollständigkeitsangabe|002/K02@28, 002/K04@30, 002/K05@31, 002/K12@38|
|T01-A24-P003-F01|Abschaltbare Integritätsprüfung|003/K08@34|
|T01-A24-P003-F02|Vollständigkeit der Pflichtlisten ungeprüft|002/K06@32, 003/K06@32, 003/K11@37|
|T01-A24-P003-F03|Fehlende Diagnose von Prüfumfang und Differenz|002/K07@33, 003/K07@33, 003/K12@38|
|T01-A24-P004-F01|Binärtransfer ohne Ausmusterung|004/K04@31, 004/K09@36|
|T02-A24-P012-F01|IDs kollidieren nach Reload|012/K02@19, 012/K06@23|
|T02-A24-P012-F02|Verschieben ohne Ziel ändert fremdes Element|012/K05@22, 012/K10@27, 012/K11@28|
|T02-A24-P012-F03|Lokale Daten ohne Fehlerbehandlung übernommen|012/K07@24, 012/K08@25|
|T02-A24-P013-F01|Klickfolge verdeckt fehlende Änderungen|013/K02@20, 013/K06@24, 013/K07@25, 013/K10@28|
|T02-A24-P013-F02|Scrolltest belegt keine Touchbewegung|013/K04@22, 013/K05@23, 013/K11@29|
|T02-A24-P017-F01|TSX-Tests laufen ohne Typprüfung|017/K05@24, 017/K11@30|
|T02-A24-P018-F01|Move verliert Teilbaum, Insert akzeptiert ungültige Topologie|018/K02@44, 018/K04@46, 018/K06@48, 018/K07@49, 018/K11@53|
|T02-A24-P018-F02|Projektion teilt verschachtelte Props|018/K08@50|
|T02-A24-P018-F03|Kopie durchsucht Baum je neuer ID|018/K09@51|
|T02-A24-P019-F01|Identitäts- und Speicherregression trotz grüner Tests|019/K04@22, 019/K06@24, 019/K10@28, 019/K12@30|
|T03-A24-P010-F01|Spike-Anleitung endet bei einem Einzelinstall|010/K07@31, 010/K09@33, 010/K12@36|
|T03-A24-P014-F01|Nativer Recall 0,60 und unzureichende Relevanzmessung|014/K07@43, 014/K10@46|
|T03-A24-P014-F02|Lokaler Erfolg ohne Recall und Mindestkorpus|014/K04@40, 014/K05@41, 014/K11@47|
|T03-A24-P014-F03|Nur 300 ms als ausführbare p95-Grenze|014/K09@45|
|T03-A24-P015-F01|Preview-Demo verarbeitet Nachrichten asymmetrisch und lässt Reset wirkungslos|015/K04@26, 015/K05@27, 015/K06@28, 015/K07@29, 015/K08@30, 015/K09@31, 015/K11@33, 015/K12@34, 016/K10@28|
|T03-A24-P016-F01|Grüne Preview-Tests decken zugesagte Ablehnungen nur teilweise ab|016/K05@23, 016/K06@24, 016/K07@25, 016/K08@26, 016/K10@28, 016/K11@29, 016/K12@30|
|T04-A23-P080-F02|Unbedingter Abbruch bei fehlendem Spike-Browser 1228 überholt|005/K12@36, 011/K12@30, 013/K12@30|
|T04-A24-P020-F01|v2-Ablehnung als Erfolg gemeldet|020/K02@61, 020/K07@66, 020/K11@70|
|T04-A24-P020-F02|Widersprüchliche und unvollständige Übergabe der v2-Belege|020/K04@63, 020/K11@70, 020/K12@71|
|T04-A24-P020-F03|Drei Negativfälle testen lediglich Parität|020/K05@64, 020/K10@69|
|T04-A24-P020-F04|Kindprozesse ohne Zeitgrenze|020/K09@68|
|T04-A24-P020-F05|History vergleicht nur zwei Leser|020/K10@69|
|T04-A24-P021-F01|Modus und erwartete Version nicht gebunden|021/K02@48, 021/K10@56, 021/K12@58|
|T04-A24-P021-F02|Portable Summary-Fixture erhält Legacy-Policy|021/K03@49, 021/K04@50, 021/K11@57|
|T04-A24-P021-F03|Vollständige Laufdaten als Standarddiagnose|021/K07@53|
|T04-A24-P021-F04|Synchrone Teilfristen übersteigen Elternlimit|021/K09@55|

## Vor zentraler Übernahme

- [T01 und T04](R5-T01-T04-S6.md). Sieben FINDING fehlen bei rein gleichpaketigem check-Abgleich. P002/K06,K07 auf P003-F02,F03, P003/K04,K05 auf P001-F01 und P005,P011,P013 je K12 auf T04-A23-P080-F02 beziehen. Q013 an P009 um den Paketnachweis ergänzen. Keine weiteren IDs für diese Bezüge.
- [T02](R5-T02.md). A24-P018/K06,K11 hat eine weitere reproduzierte Ursache AC-S8-R5-P018-REPLACE. Als eigenständigen Befund bewerten und P019 um den Rundlauf mit gelöschter Eigenschaft erweitern. Kein Teil der 32 gelieferten IDs. Befund und Testlücke unterscheiden. Der Verlust eines Teilbaums bei move und das Fortbestehen einer weggelassenen Eigenschaft verlangen unterschiedliche Korrekturen.
- [T03](R5-T03.md). PRISM-SPIKE-BROWSER-PATH-001 für P011 und P015 einmal führen. Lokale Browseranforderung an D erfüllt. Abweichende Dokumentation A23-P080 bleibt. DELIVERY-E2E-001 bleibt einmal offen. P014 serverseitig rot, P015/016, P012/013 und P018/019 jeweils Implementierung und Testwirkung getrennt erhalten.
- Weiterhin [R4-Abgrenzungen](R4-Import.md) anwenden. A22-P117/P119 gemeinsame nginx-Selektorursache. A23-P089/K09 (tar und helm) und P091/K09 (Git) brauchen eigene Fristbezüge neben Q021. A20-P034/K12 als Abweichung im deaktivierten Text behandeln. Diese Punkte werden von den fünf Korrekturen nicht erledigt. Keine neuen K-Zellen. Die URL- und Deklarationsprüfungen A23-P129/K11 und P126/K11 bleiben trotz nachgewiesener Abbrüche unvollständig.
