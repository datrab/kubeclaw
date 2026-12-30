# S8 Runde 2 · Unabhängige Schlussprüfung

**Geprüfter Commit** `fe7df61a77de70de356fcb6543b6babdff0945c7`  
**Vorheriger Abschluss** `ba7f6e2972aaeea6eed6bd9d5abb22028da866b9`  
**Produktrevision** `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`

**Urteil** Die Lieferung ist als unabhängige Qualitätskontrolle der Auditberichte nachvollziehbar. Beide Bewertungsvorschläge sind begründet. Keine weitere korrekturbedürftige Abweichung in der Schlussprüfung. Keine technische Gesamtfreigabe.

## Vollständigkeit

Der GitHub-Vergleich umfasst 30 zusätzliche Commits und 24 geänderte oder neue Dateien ausschliesslich im S8-Verzeichnis. Alle 24 Dateien am Prüfcommit gelesen. Die bisherigen Inhalte der erweiterten Dateien sind erhalten.

| Umfang | Runde 2 | Gesamt |
|---|---:|---:|
| Pakete | 138 | 353 |
| Dateien | 670 | 1’907 |
| Kriterien | 1’656 | 4’236 |
| PASS | 985 | 2’382 |
| FINDING | 505 | 1’236 |
| BLOCKED | 113 | 468 |
| N/A | 53 | 150 |

Gezählt sind die ursprünglichen Urteile. Alle 138 neuen Berichte an den jeweiligen Belegcommits unabhängig gelesen. Alle 670 Pfade mit zugehöriger Inventar-OID in den Berichten gefunden. Die 39 Belegcommits, Reviewverweise und Bericht-Blobs stimmen mit den fixierten Statusständen und dem erweiterten Integritätsregister überein.

Alle 1’656 K-Werte stimmen mit den Originalberichten überein. Die vier Belegtabellen enthalten sämtliche 985 PASS und 53 N/A. Alle 113 BLOCKED aus 57 Paketen sind gesondert erfasst. Über Strang, Paket und Kriterium wurden Zuordnung, Originalurteil, Vorschlag und Berichtszeile kontrolliert. Keine fehlende oder zusätzliche Position. 373 FINDING-Zellen bleiben aus der lokalen check-Spalte allein nicht ableitbar.

## Fachliche Gegenprüfung

- **S1 A21-P008 K10, PASS → FINDING.** Der Test an `gitops-buster-scope.test.mjs:67` erwartet eine Ablehnung nach Entfernung einer in der aktiven Nova-Auswahl bereits fehlenden Quelle. Die Wiederholung bestätigt identische Eingaben und die Annahme durch den Leser. Die tatsächlich geänderte Herkunft beider Rollen wird abgelehnt. Der Inventarvergleich bleibt verwertbar.
- **S1 A21-P016 K06, BLOCKED → FINDING.** Der isolierte Git-Index enthält nach dem Workflow-Staging weiterhin `fd3bc48d` statt `19e9d001`. Mit der neunten Datei entspricht der Index dem Ziel. Die historische Erzeugungsregel unter K02 und der tatsächliche Betriebswiederanlauf bleiben offen.
- Die sechs lokalen P1 und die zentralen Q004/Q014 sind im Abschluss nachvollziehbar eingeordnet. Drei lokale P1 betreffen die gemeinsame Rückkehrgrenze. Die übrigen betreffen Ergebnisidentität im Preflight, den SDK-Compilerimport und die namespaceweite PVC-Auswahl. Die beiden letzten Aussagen sind durch eigenen Quellabgleich und die referenzierten Laufbelege gestützt.
- Der Methodenvergleich berücksichtigt die unterschiedlichen Zuständigkeiten und die 102 gleichartigen Bundles. Die Abgrenzung zwischen deklarierter Konfiguration, lokaler Wirkung und laufendem Betrieb ist wesentlich. Das gilt besonders für K09 und die 39 Ausschlüsse bei inaktiven Releaseverzeichnissen.

## Eigene technische Wiederholungen

Windows, Node 24.24.0, isolierte Teilkopie. Die Prüfprogramme wurden mit den gesicherten Skripten und Codeblöcken abgeglichen.

1. **Projektgraph und Replay.** 14 Stufen, erwartete Abhängigkeiten, neun gezielte Ablehnungen sowie Weitergabe der beiden widersprüchlichen Anforderungen reproduziert. Die vier Projektstufen liefern unmittelbar und nach Replay acht Ausnahmen. Die vier entsprechenden HTTP-Stufen erreichen jeweils `blocked`. Der erste eigene Aufruf des Graphvergleichs scheiterte an einer fehlenden E2E-Datei in der Teilkopie. Nach Übernahme der vorgesehenen E2E-Eingaben vollständig wiederholt.
2. **CI.** Fehlender Pflichtjob und leere Ergebnismenge ergeben jeweils Exit 0. Fehler, Abbruch und expliziter Skip des Pflichtjobs ergeben Exit 1. Fehlendes npm erzeugt vier Ergebnisse mit Status null. Die Shards umfassen 32/32/32/33/4/5 Einträge. Eine ausschliesslich übersprungene Testdatei erzeugt einen akzeptierten Erfolgswert. Eine leere Datei endet erfolgreich ohne verwertbaren Messwert.
3. **Rollback.** Drei echte temporäre Git-Indizes gegen die dokumentierten Zielstände aufgebaut. Jeweils sieben geänderte Pfade und eine zurückgebliebene Codeauswahl. Nach zusätzlichem Staging acht Änderungen und keine Abweichung unter den neun Planpfaden.
4. **Preflight.** Zehn Kontrollfälle in zwei Modi wiederholt. Fremder Abschluss und falsche Antwort werden in beiden Modi als Erfolg akzeptiert. Leere Menge und gemeldeter Fehler liefern die beschriebenen Diagnosen.
5. **Release-Inventare.** Alle 102 Original-Receipts aus D abgerufen und ihre OIDs geprüft. Alle 306 Gruppenzahlen stimmen mit den Originalberichten und dem S8-Register überein. Die Wiederholung von `receipts.mjs` erreichte alle 102 Ergebnisse und bestätigte die 1’530 vorgesehenen Ablehnungen an rekonstruierten Dokumenten.
6. **Massenartefakte.** Die 210 unterschiedlichen YAML-Blobs aller 306 Rollen direkt von D abgerufen und die gesicherte Analysefunktion aus `R2-Massen.mjs` erneut ausgeführt. Alle 2’190’303 Zeilen, 9’388 Ressourcen, 1’326 Image-Einträge, 2’190 Secret-Namen und 3’366 Schlüsselnennungen stimmen mit dem Register überein. Die fünf Mutationen in P008 lieferten die erwarteten Abweichungen für leere Ausgabe, Identität, Image, Referenz und Eigentümer.
7. **A21-P109.** Den vollständigen Snapshot unabhängig geparst und alle elf Abschnitte überprüft. 269 Felder, 6’474 Kanten, 1’188 benutzte Ziele. Die 75 ungenauen Kontexte betreffen 227 Referenzen aus 34 Feldern. Mit den 15 Wertequellen und den zugeordneten Versionsquellen liefert die gesicherte Snapshot-Funktion exakt `R2-P109.json`, einschliesslich fünf abweichender Werte, zwei fehlender Felder und neun abweichender Versionsbezüge.

## Tatsächliche Arbeitsteilung

- **integrity2** prüfte Sollmengen, Register, Beleggeschichte, Querverweise, 261 zusätzliche Produkt-OIDs und die elf Abschnitte von P109.
- **technical2** bewertete 286 PASS aus K06–K11 und erstellte die technischen Proben zu Graph, Replay, CI und Receipt-Leser.
- **Hauptprüfung** bewertete die weiteren 699 PASS, 53 N/A und 113 BLOCKED. Sie prüfte die übrigen 409 Produktdateien, die P1-Zusammenhänge, Git-Index, Preflight, generierte Quellen und Engineering-Vergleich.
- **review2** ermittelte die Sollzahlen unabhängig, prüfte die gesamte neue Lieferung am genannten Commit, wiederholte die oben ausgewiesenen Versuche und beurteilte beide Änderungsvorschläge.

## Verbleibende Grenzen

Die Schlussprüfung kontrollierte sämtliche Registerpositionen und vertiefte die fachlichen Einzelbegründungen risikoorientiert. Sie wiederholte nicht jeden ursprünglich berichteten Lauf. Insbesondere bleiben vollständige historische Helm-Neubauten, erneute Archivextraktion und reguläre Generierung von P109, vollständige SDK-Neuinstallation, reale PVC-Bereinigung, produktiver Rollback, reale GitHub-Freigaben, Argo-Synchronisation und Lastverhalten ausserhalb der eigenen Wiederholung.

Die Massenanalyse verwendet den auf D zugeschnittenen Leser. Die Analysefunktionen wurden wiederholt, der eigenständige Node-Gesamteinstieg mit zusätzlichem SHA-256-Vergleich wurde nicht vollständig ausgeführt. Die vollständige Historie aller Registerversionen und die persönliche Identität früherer Prüfer wurden in der Schlussrunde nicht erneut rekonstruiert.

**S8 Runde 2 fachlich gegengeprüft.** Die ursprünglichen Bewertungen bleiben erhalten. Für die spätere Konsolidierung sind die beiden Änderungsvorschläge, die offenen Betriebsnachweise und die indirekten Befundzuordnungen getrennt weiterzuführen.
