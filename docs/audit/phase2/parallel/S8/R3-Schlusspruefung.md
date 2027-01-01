# S8 Runde 3 · Unabhängige Schlussprüfung

**Geprüfter Commit** `18e50428937a3a9bd935d00665eeaabf44bf3b27`  
**Ausgang** `3f80da81e5ca3ce3a7839e213479c75d0d1fa7b7`  
**Produkt D** `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`

**Urteil CROSS_CHECKED für die S8-Lieferung.** Beide in der Gruppenprüfung beanstandeten Punkte sind behoben. Die Zuordnung indirekter FINDING-Zellen ist vereinheitlicht und die Aussage über Kopien und Wiederanlauf in P054 präzisiert. Keine weitere korrekturbedürftige Abweichung festgestellt. Keine technische Gesamtfreigabe.

## Geprüfter Bestand

Der GitHub-Vergleich umfasst zwölf zusätzliche Commits und neun geänderte oder neue Dateien, ausschliesslich unter S8. Alle neun Lieferdateien wurden geprüft. Wegen des GitHub-API-Limits erfolgte der Abgleich über die übermittelten lokalen Fassungen, die abrufbaren Originaldateien an den Einzelcommits und die vollständigen betreffenden Änderungen in den Commit-Patches. Insbesondere stimmen beide grossen Register R3-Kriterien und R3-NA vollständig mit GitHub an ihren jeweiligen Belegcommits überein.

- Aus allen 586 Originalberichten die 7’032 Kriterien unabhängig extrahiert. 3’942 PASS, 2’231 FINDING, 606 BLOCKED, 253 N/A. Neun zentrale Berichte separat von den 577 parallelen Paketen gezählt. Alle 577 Gegenprüfungsbindungen stimmen.
- Alle 224 neuen Berichte an 110 Belegcommits und an den fixierten Spitzen verglichen. Identische Bericht-Blobs. 1’421 Pfade und zugehörige Inventar-OIDs in den Berichten gefunden. Alle 2’688 neuen Urteile samt Text, Zeile, Belegcommit und Vorschlag abgeglichen. Die Teilberichte A, B und C decken 67, 79 und 78 Pakete ab.
- Die 422 lokalen Befunde enthalten 45 P1, 321 P2 und 56 P3. 299 FINDING-Zellen sind aus der gleichpaketigen check-Spalte allein nicht ableitbar. Alle 20 nichtleeren issue_id-Einträge haben einen lokalen Bezug. DELIVERY-E2E-001 ist ein offener Vorgang in zehn Teilregistern.
- Alle 253 N/A-Schlüssel, Originalzeilen, Pins, Pflichtfelder und Entscheidungen geprüft. K02/K04/K06/K07/K08/K09/K12 ergeben 6/1/68/10/45/109/14. 234 bleiben im abgegrenzten Umfang bestehen, 17 werden zur Nachprüfung als BLOCKED und zwei als FINDING vorgeschlagen. Die 19 enthalten fünf ältere Vorschläge. Zusammen mit P022 K11 und den übrigen Altvorschlägen sind es 30 eindeutige Änderungen, darunter 15 neue. Die alten Vorschläge bleiben erhalten.

## Eigene technische Wiederholungen

Linux, Node 24.24.0, isolierte temporäre Teilkopie. Verwendete Produktdateien an D gegen das Inventar geprüft. Keine Live-Ausführung. Eigene temporäre Daten entfernt.

1. **A09-P010.** Originaler Paketgrenztest über drei Quelldateien mit 10’010 Bytes erfolgreich. Die rekursive Erfassung und vollständige Dateilektüre bleiben aufwandsabhängig. Das Ergebnis belegt keine Speicher- oder Abbruchgrenze des aufrufenden Runners.
2. **A22-P022.** Beide unveränderten Tests mit den Originalhelfern, dem an D gebundenen deploy.sh und js-yaml 4.3.3 ergeben sieben Erfolge ohne Skip. K11 ist für diesen Übergang tragfähig. Bei SIGTERM der eigenen Prozessgruppe unmittelbar nach Anlage von values.yaml blieb eine Datei im isolierten TMPDIR zurück, auch ohne Verzögerungsdoppel. K09 FINDING bestätigt.
3. **P037, P043 und P077.** Bei den isolierten Originalaufrufen von Helm und tar mit verzögerten Prozessdoppeln kamen lokale 100-ms-Timer erst nach 265 bzw. 256 ms zum Zug. Die Original-Stage mit verzögertem Git-Doppel beendete ihren synchronen Aufruf nach 5’207 ms vor dem 5’000-ms-Timer. Das belegt die Grenze lokaler Timer. Die Wirksamkeit einer externen Prozessfrist bleibt offen. Bei direkter Wiederholung nach verlorener Quittung entstanden zwei echte lokale Git-Commits mit verschiedenen Versionen unter demselben Evidence-Schlüssel. Keine Behauptung über die tatsächliche Wiederzustellung durch Core.
4. **P091 und P094.** Die Visual-Baseline akzeptierte 0/0 und 1/1, verweigerte 1/0. Die isolierten Originalassertionen akzeptierten bei fehlender Ausgabedatei sowohl Exit 1 als auch einen echten Timeout mit Status null. Exit 0 wurde abgewiesen.
5. **P106, P107 und P128.** Fünf Capture-Bestandstests bestanden. Geteiltes UTF-8 ergab sechs statt zwei Bytes. Die isolierte Originalfunktion akzeptierte widersprüchliche Checks mit leerer Fehlerliste, ohne explizite Fehlerliste wurde derselbe negative Check abgelehnt. Der SHA-256 des Original-Loaders weicht vom eingetragenen Pin ab.

## Grenzen

Die Schlussprüfung kontrollierte alle Registerpositionen und vertiefte fachliche Aussagen risikoorientiert. Sie wiederholte weder sämtliche früheren Einzelversuche und P1-Läufe noch alle historischen Builds, Archivextraktionen oder die vollständigen Runner- und Prozessketten. Keine Messung realer Lastgrenzen, externer Freigaben, Produktionswirkung oder produktiver Wiederaufnahme. Die persönliche Unabhängigkeit früherer Prüfer folgt nicht aus einer Rollenbezeichnung.

**Abschluss für diese Runde bestätigt.** Originalurteile, vorgeschlagene Änderungen und verbleibende Nachweise bei der späteren Konsolidierung getrennt halten.

Prüfer · review3
