# Phase 4 · Was die Pipeline tatsächlich leistet

**Audit abgeschlossen · 02.01.2027.** [Ergebnisse](Abschluss.md) · [Gesamtprüfung](Schlusspruefung.md) · [Fallbilanz](Fallbilanz.csv) · [Offene Proben](OffeneProben.csv). Die folgenden Planunterlagen halten das ursprüngliche Soll fest.

[Session-Aufträge T01–T09](Auftraege.md) · [Belegzuordnung](Uebergaben.csv) · [Zusatzprüfungen](Varianten.csv). Wir prüfen die bestehende Pipeline als Grundlage für den Neubau. Keine Reparaturen.

[36 Prüffälle](Szenarien.md) · [Zuordnung zu Q1–Q6 und offenen Nachweisen](Zuordnung.csv) · [Leere Ergebnisvorlage](Laufprotokoll.csv)

## Ursprüngliche Priorisierung

1. **E01 und E02** bilden den kleinsten vollständigen Ablauf und seine wichtigste Gegenprobe. Kann Nova ein bereits gespeichertes Ergebnis nach verlorener Bestätigung erkennen, ohne Forge, Echo oder Buster unnötig neu zu starten?
2. **E08, E10, E06 und E18** prüfen falschen Erfolg, die abgelaufene Lint-Ausnahme, doppelte Schreibwirkung und Verlust vor Übernahme. Ein blockierter Gesamtlauf hindert unabhängige Teilproben nicht. Sie bleiben als Teilproben ausgewiesen.
3. **E03–E05, E07, E09, E11–E17, E19–E25, E27 und E34** vertiefen Graph, Abnahme, Zuständigkeit, Auslieferung und Recovery.
4. **E26, E28–E33 und E35–E36** prüfen weitere Fähigkeiten und Grenzen der Wiederverwendung. E33 ist der einzige Vergleich mit dem späteren main-Stand. E29, E35 und E36 betreffen Experimente. Ein funktionierendes Experiment belegt keine Integration in Studio oder in die Pipeline.

Die Reihenfolge ist ein Vorschlag für die Prüfung. Sie ändert keine Befundpriorität und trifft keine Entscheidung über spätere Komponenten. E01 und E02 sind der erste Vergleichsmassstab für den Neubau. E28 prüft, ob die Zusagen auch für eine zweite fachliche Komponente tragen.

## Stand und Geltung

- [Freigegebener Auditstand](https://github.com/datrab/kubeclaw/tree/ae7bd5a1652eb1decae30ee05b05d96deea5d07c/docs/audit) mit [Prüfkatalog](../CHECKLIST.md), [Abschluss](../phase2/Schlusspruefung.md) und [Übergabe](../HANDOVER.md). Die Fallkarten verlinken die Paketberichte. [Inventar](../inventory.csv) und [aktuelle K-Urteile](../phase2/Kriterien.csv) gehören dazu. Originalberichte bleiben historisch.
- [Produkt D](https://github.com/datrab/kubeclaw/tree/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9) ist die feste Referenz. [Separater Vergleich](../phase2/main-delta.csv) mit [main 09a8fe8d](https://github.com/datrab/kubeclaw/tree/09a8fe8d2d75a5148c74cba195b39fff7728d0c5). Keine rückwirkende Übertragung des Job-Pfads auf D. Die Ausführungsform der Agenten bleibt eine eigene Entscheidung.
- [Phase 3](../phase3/Schlusspruefung.md) ist an ae7bd5a1652eb1decae30ee05b05d96deea5d07c abgeschlossen. 531 Hauptbelege und 15 ergänzende Sichtweisen sind einzeln zugeordnet. Die Session-Spalte regelt die Zuständigkeit.
- [32 P1-Nachweise](../phase2/Restfragen.csv) sind mit ihren Schlüsseln zugeordnet. Für jeden einzelnen gelten weiterhin seine Voraussetzung, Abnahme, Auswirkung und Grenze. Mehrere Schlüssel im selben Fall brauchen getrennte Teilurteile. A01-P001/K08 bleibt zusätzlich separat. Die übrigen 497 S6-Fragen sind damit weder abgearbeitet noch ausgeschlossen. Die Arbeitspriorität P1 ist unabhängig von der Schwere eines Befunds.
- Alle 87 P0/P1-Befunde, 33 S6-Fragen, sechs bedingten REMOVE, zwei REWRITE und 61 Folgeversuche mit zwei getrennten D/M-Paaren sowie drei Zusatzkontrollen für E27, E29 und E36 ergeben 194 Zusatzaufträge. Die Fallkarten bleiben die Grundkontrollen. Die Zuordnung enthält die vollständigen Verweise.

## Prüfregeln

Der Plan startet keine Läufe. Spätere Ausführung gesondert koordinieren. Keine produktiven Systeme, echten Benutzeraufträge oder Live-Deployments. Keine Änderungen an Produktcode, Prüfregeln, Workflow, Sperren, Fristen, Modellzugängen oder bestehenden Testassertionen, um ein Ergebnis zu ermöglichen. Zulässig sind nach Beauftragung Wegwerfkopien, synthetische Eingaben, kontrollierte Uhren und externe Beobachter. Originalzustand und Versuchsvariation immer getrennt halten.

| Modus | Benötigte Umgebung | Reichweite |
|---|---|---|
| L | Isolierte lokale Kopie mit passenden Lockfiles und verfügbaren Testdiensten | Nur tatsächlich durchlaufene Grenzen. Ein Double belegt weder reale Zustellung noch Modellqualität. |
| H | Getrennter Testhost mit sichtbaren Kindprozessen und delegierter Ressourcengruppe | Nachweis von Start, Besitz, Budget und Ende am beobachteten Host. |
| K | Separates Labor mit Testidentitäten, Testvolumes und passenden Controllern | Nur die konkrete Konfiguration und die dort beobachtete Wirkung. |
| B | Freigegebene, bereinigte Belegpaare derselben Revision | Keine neuen externen Aufrufe. Ohne beide Seiten bleibt die betreffende Aussage offen. |
| V | Gesonderter Vergleich des späteren Quellstands | Statischer Befund oder separat belegter Laborlauf. Kein D-Urteil. |

### F1 · Gemeinsame fachliche Eingabe

Ein temporäres Projekt mit lokalem Testrepository. Einen frischen Ausgangscommit, Spezifikationsversion S1 und die erwarteten Antworten vorab festhalten. Die folgenden Werte sind Testdaten. Die konkrete Abbildung auf den vorhandenen Projektvertrag muss an der jeweiligen Revision bestätigt werden.

| Modul | Auftrag | Unabhängige Kontrolle |
|---|---|---|
| A | Liefere für die Zahl 2 das Doppelte 4. Lehne den Text x mit einer fachlichen Eingabemeldung ab. | Zwei Pflichtfälle A1 und A2. Erwartungswerte stehen vor der Implementierung fest. |
| B | Wandle den Text ab in AB um. | B1 liest exakt AB. B ist von A unabhängig. |
| C | Kombiniere Ergebnis A1 und B1 zu 4-AB. | C1 liest den kombinierten Wert. Start erst nach zwei gültigen Vorgängern. |

In S2 akzeptiert B ausschliesslich den Eingabetext cd und liefert CD. Damit ändert sich C1 auf 4-CD. Eine zweite, unabhängige Variante ändert die gemeinsame Eingabeversion. Bei jeder Variante nur eine Ursache ändern. Erfolg und Fehler mit getrennten Lauf-IDs aufnehmen. Beim Wiederanlauf dieselbe fachliche Identität und den gespeicherten Zustand erhalten. Einen neuen Versuch nur nach der tatsächlich geltenden Regel zählen.

F1 ist kein neu zu implementierendes Feature für den Bestand. Bestehende Testprojekte, aufgezeichnete Antworten und vorhandene Adapter verwenden. Bei abweichendem Format die semantische Zuordnung protokollieren. Lässt sich eine Grenze damit nicht erreichen, den Originalversuch dort beenden. Weder produktive Agenten starten noch einen Ersatzpfad als bestandene Ende-zu-Ende-Prüfung darstellen.

### Ablauf und Entscheidungsregel je Variante

1. **Vorher** den tatsächlichen Einstieg und Leser an der festen Revision mit Pfad, Zeilen, Blob-ID und Vertrag bestimmen. Eine unabhängige Erwartung aus Spezifikation, Abnahmekriterium oder dokumentierter Entscheidung festhalten. Eine neue Anforderung ist kein rückwirkender Fehler des Bestands.
2. **Kontrolle** mit unverändertem Bestand laufen lassen oder beide Originalbelege lesen. Werkzeugversionen, reale Befehle, Zeitgrenze, Zustände, erwartete Wirkung und deren unabhängige Messstelle dokumentieren. Keine erfundenen CLI-Aufrufe.
3. **Störung** am benannten, beobachteten Zeitpunkt auslösen. Eine Bestätigung erst zurückhalten, nachdem die Empfängerseite die Speicherung belegt. Bei nicht erreichbarem Zeitpunkt die Variante als BLOCKED führen. Die vorgeschaltete Abweichung kann gleichzeitig ein FINDING sein.
4. **Wiederaufnahme** zuerst ohne neue Mutation den tatsächlichen Stand lesen. Zahl geplanter, gestarteter und beendeter Stufen sowie Versuche, Modellaufrufe und dauerhafte Wirkungen getrennt ausweisen. Keine unkontrollierten Wiederholungen. Vorab ein Beobachtungsfenster aus Vertrag und Testumgebung festlegen. Fehlt der Nachweis über verspätete Wirkungen, keine Einmaligkeitsgarantie ableiten.
5. **Nachher** den Endzustand aus dem tatsächlichen Leser oder einem unabhängigen Messpunkt bestätigen. Aufräumen und Restobjekte getrennt erfassen. Diagnose mit Komponente, Operation, sicherem Objektbezug, Fehlercode, Ursache oder unbekannter Ursache, Auswirkung und nächster Prüfung festhalten. Keine Secrets, Rohprompts oder persönlichen Inhalte ablegen.
6. **Bewertung** je Variante und Vertrag PASS, FINDING, BLOCKED oder begründetes N/A vergeben. Laufstatus und fachliches Urteil getrennt bewahren. Eine erwartete Ablehnung kann PASS sein. Ein erfolgreicher Prozess mit falscher Wirkung kann FINDING sein. Für den Neubau separat das gewünschte Verhalten und eine wiederholbare Abnahme formulieren. Die Vorschläge der Fallkarten sind keine endgültigen Architekturentscheidungen.

## Übergabe

Eine Zeile der [Vorlage](Laufprotokoll.csv) je Variante und Prüfgrenze, verknüpft mit Befund oder Vorgang. Eine durchgängige Kette benötigt zusammengehörige Quell- und Empfängerbelege derselben Ausführung. Teilproben aus verschiedenen Läufen niemals zu einem Gesamterfolg addieren. Die Vorlage enthält absichtlich keine vorgetäuschten Ergebnisse. Die [Zuordnung](Zuordnung.csv) ist ein Index, kein weiteres Befundregister.

Phase 5 erhält strittige Auslegungen, Ausschlüsse und Ersatzevidenz zur Gegenprüfung. Phase 6 erhält zu erhaltende Eigenschaften, Verlustfolgen, offene Entscheidungen und Abnahmekriterien für den Neubau. Fehler am Bestand werden dokumentiert und als Regression mit fachlich begründetem Soll beschrieben. Kein Reparaturauftrag für die alte Pipeline.
