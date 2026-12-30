# S8 · Unabhängige Schlussprüfung

**Geprüfter Commit** `f840414aebee2107506cfc8dc416027197af09bd`  
**Vorprüfung** `f4d573ac19d5adac3c65bf0d8848380be808b98e`  
**Urteil** Die S8-Lieferung ist als unabhängige Qualitätskontrolle der Auditberichte nachvollziehbar. Die Beanstandung der Vorprüfung zur fehlenden individuellen Begründung ist auf Dokumentationsebene behoben. Die technischen Aussagen gelten innerhalb der ausgewiesenen Nachweisgrenzen. Keine technische Gesamtfreigabe.

## Vollständigkeit und Integrität

- Der GitHub-Vergleich zur Basis `7c07daa1c9af1c3225fdb651c5def62c90726156` ergibt 26 zusätzliche Commits und 23 neue Dateien ausschliesslich unter `docs/audit/phase2/parallel/S8/`. Alle 23 Dateien am Prüfcommit abgerufen.
- Seit der Vorprüfung kamen vier Belegtabellen hinzu. `README.md` und `Proben.md` wurden ergänzt. Die übrigen 17 Dateien sind inhaltsgleich, darunter die fünf Strangregister, `integrity.csv`, `Abweichungen.csv`, die fünf ausführbaren Prüfprogramme und `pass.md`.
- Die Vorprüfung ermittelte aus den fünf fixierten Statusständen und dem Basisinventar 215 eindeutige CROSS_CHECKED-Pakete in zwölf Gebieten. Alle 1’237 Pfade mit Inventar-OID in der jeweiligen Berichtszeile gefunden. Alle 215 Berichte direkt am Belegcommit gelesen und ihre Blob-IDs mit `integrity.csv` abgeglichen. Die Beleg- und Reviewcommits stimmen mit den Statusständen überein.
- Alle 2’580 ursprünglichen K-Werte mit den Berichten abgeglichen. S5 A08-P002 wiederholt K09 BLOCKED im Fliesstext, ohne eine weitere Wertung einzuführen. Die 171 vorhandenen Statusvektoren stimmen. Originalbestand 1’397 PASS, 97 N/A, 731 FINDING und 355 BLOCKED.

## Nachprüfung der Einzelbewertungen

Die vier neuen Tabellen enthalten 584 PASS für K01–03, 333 PASS für K04/K05/K12, 480 PASS für K06–11 und 97 N/A. Über Strang, Paket und Kriterium sind alle 1’494 Positionen genau einmal mit den Strangregistern verbunden. Kein fehlender Schlüssel, keine zusätzliche Position, kein abweichender Bewertungsvorschlag. Alle Abwägungen sind ausgefüllt und textlich individuell.

Alle Belegzeilen sind in den vorgeprüften Originalberichten vorhanden. 68 Verweise aus S4 führen gegenüber der Urteilszeile zu einer gesonderten Nachweiszeile. Das ist bei den gebündelten Bewertungen sachgerecht. Beispielsweise zeigt A07-P004 AC74-F die Ablehnung fremder Sperroperationen und daneben die gesonderte Lücke bei Verlängerung nach Ablauf. A18-P021 AC1821-L belegt über neue Verbindungen den Erhalt des alten Zertifikatpaars beim halben Austausch und die Übernahme des neuen beim vollständigen Austausch.

Die fachliche Nachprüfung vertiefte alle 13 Änderungsvorschläge sowie Stichproben der übrigen Abwägungen. Die vier A19-Zuordnungen zu S2 P027, P009, P011 und P012 sind durch die Partnerberichte gestützt. Die vorhandenen Versions- und Summenprüfungen bleiben verwertbar. Der vollständige aktuelle Regenerations- und Scanablauf ist weiter offen.

Die 13 Änderungen betreffen acht PASS und fünf N/A in zehn Paketen. Die fünf Vorschläge aus `pass.csv` sind enthalten. Die vier Prism-Zellen beruhen auf demselben lokalen Effekt. Die vier K08- und vier K12-BLOCKED-Vorschläge kennzeichnen fehlende Nachweise. Daraus folgen keine acht bestätigten Produktfehler.

## Technische Gegenprüfung

Die folgenden Ergebnisse stammen aus meiner unabhängigen Wiederholung am Vorprüfcommit unter Windows mit Node 24.24.0 in einer isolierten D-Teilkopie. Alle fünf Skripte sowie die beiden in `pass.md` enthaltenen Programme sind gegenüber dem jetzigen Prüfcommit unverändert. Wegen Ausfalls der lokalen Ausführungsumgebung erfolgte in der zweiten Runde kein zusätzlicher Lauf.

- `probes`, `effects` und `recovery` lieferten die beschriebenen Ergebnisse. Beim unterbrochenen Versuch genau ein `seal`, danach nur Lesen. Die Fehlerfälle führten nach Freigabe zur Sperrung weiterer Aufnahmen. Journal und Owner waren Testdoubles.
- `boundaries` und `controls` reproduzierten die gemeinsame Viewport-Referenz. Nach Veränderung auf 17 lieferte der nächste Aufruf mit frischen Eingaben 17 statt 390. Die Kopienkontrolle blieb bei 390. Beide erwarteten Prozessfehler sind damit fachlich erklärt. Eine entsprechende Mutation durch einen aktiven Produktionsverbraucher bleibt offen.
- `corpus` ergab bei 1, 1.5 und 2 jeweils 1, 4 und 2 Treffer mit positiver Erklärung. Die Erweiterung des bestehenden F01 um K07 ist plausibel. Die verbindliche Behandlung gebrochener Werte ist noch festzulegen.
- `check` bestätigte Snapshot, Budget, Logdecoder, Deadline, Queue, Antwortprüfung, Lease und Warteentscheidung. Nach Freigabe der Queue eine Emission, zwei Ablehnungen und null belegte Bytes. Die Warteprobe ergab bei 5 ms einen Aufruf in 16,31 ms und bei 90’000 ms 1’897 Aufrufe in 30’008,01 ms. Die Aufrufzahl ist laufzeitabhängig.

## Verbleibende Grenzen

19 unbeanstandete PASS-Teilproben decken alle fünf Stränge und zwölf Gebiete ab. 1’370 weitere PASS sind durch Berichtsprüfung und individuelle Abwägung erfasst, ohne separate technische Bestätigung durch S8. 92 unveränderte N/A gelten für die jeweilige Verantwortung. Die textliche Individualität allein beweist keine fachliche Richtigkeit. Die inhaltliche Schlusskontrolle der unbeanstandeten Einzelabwägungen war eine Stichprobe.

Installerablehnung, vollständige Regeneration, Live-Betrieb, reale Crash-Persistenz und Last wurden von mir nicht erneut ausgeführt. Die historische Prüfung aller Registerversionen, der vollständige Git-Baumaufbau und die Identität früherer Prüfer wurden in der Schlussprüfung nicht nochmals unabhängig rekonstruiert. Die fehlenden Autorenangaben, indirekten Befundzuordnungen und lokalen Vorgangsrückverweise bleiben bei der Konsolidierung zu berücksichtigen.
