# Phase 5 · Was trägt beim Neubau?

**02.01.2027 · Die Gegenprüfung ist abgeschlossen.** Der neue Auftrag umfasst Software und Infrastruktur. Das Audit belegt Eigenschaften des bisherigen Systems. Die Beispiele für Infrastruktur sind Vorschläge zur späteren Prüfung. Weder die heutige Rollenverteilung noch eine gemeinsame Implementierung, ein bestimmtes Laufzeitmodell oder ein Anbieter sind gesetzt.

[Gesamtprüfung](Schlusspruefung.md) · [107 Entscheidungsverweise](Entscheidungsfragen.csv) · [128 Quellenpaare](Paarvergleich.csv) · [Gesamte Zuteilung](Zuteilung.csv)

## Drei Schlüsse für die gemeinsame Planung

1. **Zuerst klären, welche Wirkung die Pipeline schuldet.** Ein Auftrag kann bei einem geprüften Änderungsvorschlag enden oder bis zur bestätigten Wirkung in einer Zielumgebung reichen. Dazwischen liegen unterschiedliche Befugnisse, Kosten und Pflichten beim Wiederanlauf. Diese Grenze je Auftragsart explizit bestimmen.
2. **Gemeinsame Regeln sind gut begründbar. Wie viel Ausführung gemeinsam sein sollte, bleibt offen.** Für beide Bereiche müssen wir wissen, was beauftragt war, welche Version geprüft wurde, wer welche Änderung freigegeben hat und was tatsächlich geschehen ist. Ein Softwaretest, ein Infrastrukturplan und die Beobachtung eines laufenden Dienstes beantworten verschiedene Fragen. Ein gemeinsamer Status allein verliert diese Unterschiede.
3. **Den Nutzen zusätzlicher Rollen und Laufzeitgrenzen messen.** Ein zweiter Prüfer lohnt sich, wenn er einen unabhängigen Fehler erkennt. Ein eigener Prozess oder Job lohnt sich etwa bei anderen Rechten, Abhängigkeiten oder Ressourcenanforderungen. Für jede Grenze den Gewinn mit Startzeit, Warteschlange, Betriebsaufwand und Kosten vergleichen. Die bisherigen Daten belegen keinen Gesamtsieger.

## Was die Teams gemeinsam zeigen

| Beobachtung und Gegenbeispiel | Konsequenz für die Abnahme |
|---|---|
| [G1A](G1A/Erkenntnisse.md) und [G2A](G2A/Erkenntnisse.md) · Ein bekannter Merge ist wiederauffindbar. In E06-Kill entstanden bei einer Zusatzbuchung zwei Git-Stände. | Vor erneutem Schreiben die tatsächliche Wirkung lesen. Bei verlorener Antwort einmalige Wirkung, ungeklärten Ausgang und nachweislich ausgebliebene Wirkung unterscheiden. |
| [G1A](G1A/Erkenntnisse.md) und [G3](G3/Erkenntnisse.md) · Der Scheduler kann parallel arbeiten. Der erzeugte Graph bindet unabhängige Module aneinander. Forge und Buster können unterschiedliche Zielmengen erhalten. | Mit zwei unabhängigen Änderungen und einer gemeinsamen Folgeaufgabe prüfen, ob nur echte Abhängigkeiten warten. Gemeinsames Ziel und gebundenen Stand vor der Integration erneut lesen. |
| [G1B](G1B/Erkenntnisse.md) und [G1D](G1D/Erkenntnisse.md) · Drei positive Aufrufe bei null Tests waren möglich. Die Prüfung doppelter Pflichttitel erkennt dagegen einen echten Widerspruch. | Erwartete Fälle vorab bestimmen. Für jeden Pflichtfall eine tatsächlich ausgewertete Erwartung und eine wirksame Gegenprobe verlangen. Fehlende Tests, Infrastrukturabbruch und Produktfehler getrennt behandeln. |
| [G1C](G1C/Erkenntnisse.md) und [G1E](G1E/Erkenntnisse.md) · Die technische Run-ID führt zum Graphen. Ohne ursprüngliche Eingabe und Version fehlt der Anlass. Eine Zustellquittung ersetzt keine menschliche Zustimmung. | ClawDeck muss von der Entscheidung bis zum Auftrag zurückführen. Fehlende Ereignisse, wechselnde Lesestände und verspätete Bestätigungen unterscheiden, bevor daraus Verbesserungsvorschläge entstehen. |
| [G2B](G2B/Erkenntnisse.md) und [G3](G3/Erkenntnisse.md) · Positiver SQL-Smoke trotz fehlendem Objekt. Der lokale Rollback-Check erkannte dagegen den fehlenden Codebeleg vor dem Push. | Sicherungsbestand vor und nach Restore am Verbraucher lesen. Den freigegebenen Stand, die tatsächlich bediente Revision und die Datenverträglichkeit getrennt prüfen. |
| [G2C](G2C/Erkenntnisse.md) und [G2A](G2A/Erkenntnisse.md) · Auf M bleibt der Host-Pool trotz Playwright-Job beteiligt. Ein wartender Buster kann Kapazität seiner eigenen Tests belegen. | Browserlauf, Steuerung, Review und Implementierung getrennt vergleichen. Unter knapper Kapazität Wartedauer, Start, Verbrauch und vollständiges Ende messen. Ein Job pro Rolle ist eine zu prüfende Option. |

## Sieben Themen statt 107 Einzelentscheidungen

Die Kategorien sind eine redaktionelle Gruppierung. Der [Index](Entscheidungsfragen.csv) erhält die Begründung, die Team-ID und den Weg zur jeweiligen Prüfung. Die sieben Themen sind weder Architekturvorgaben noch sieben pauschale Blockaden.

| Thema | Verweise | Entscheidende Frage | Wann ein zusätzlicher Nachweis nötig wird |
|---|---:|---|---|
| W1 · Auftrag und Freigabe | 3 | Welche Änderung entwertet Tests, Freigabe oder Integrationsstand? | Wenn frühere Ergebnisse weitergelten sollen, eine einzelne Eingabe nach Freigabe ändern und die Weiterverwendung am Leser beobachten. |
| W2 · Wiederholung und Besitz | 12 | Welche Wirkung darf automatisch wiederholt werden? | Nur bei automatischem Zweitversand oder gemeinsamem Schreibziel muss die alte Wirkung wiederauffindbar und der frühere Besitzer am Ziel ausgeschlossen sein. |
| W3 · Ausführung und Kapazität | 18 | Welche Arbeit braucht einen eigenen Job, welche kann im selben Prozess bleiben? | Bei gemeinsamer Nutzung oder Auslagerung Auftragsbindung, vollständiges Ende und Kosten unter Konkurrenz vergleichen. |
| W4 · Speicherung und Auslieferung | 15 | Was muss dauerhaft rekonstruierbar sein, was darf neu erzeugt werden? | Bei flüchtiger Ablage Wiederaufbau aus einer unabhängigen Quelle belegen. Bei Übernahme alter Releases deren wirksame Auswahl prüfen. |
| W5 · Befugnisse und Empfänger | 28 | Wer darf vorschlagen, entscheiden, schreiben und die Wirkung bestätigen? | Vor Delegation eine tatsächlich erlaubte und eine wirksam verweigerte Operation am selben Empfänger vergleichen. Ein Startfehler reicht nicht. |
| W6 · Altbestand und Ersatz | 23 | Welche alten Aufträge, Daten, Schnittstellen und externen Leser müssen weiter funktionieren? | Nur bei Übernahme oder Abschaltung alter Wege sind Bestandszählung, Parität und Rückweg entscheidend. L09 umfasst zwei getrennte Fragen. |
| W7 · Optionale Produktfunktionen | 8 | Gehören Design, Präferenzen, Editor und erweiterte Suche zum ersten Produktumfang? | Erst bei zugesagter Funktion fachliche Zeitregel, Nutzerpfad und Qualitätsziel festlegen. Ein isoliertes Experiment belegt keine Integration. |

## Zwei Vergleichsaufträge für die spätere Diskussion

Entscheidungsgrundlage, kein Ausführungsauftrag. Beide Beispiele betreffen denselben Dienst. So lässt sich prüfen, ob eine gemeinsame Pipeline auch bei einer kombinierten Änderung hilft.

| Schritt | Software | Infrastruktur |
|---|---|---|
| Auftrag | Einen API-Endpunkt ergänzen. Bestehende Clients müssen weiter funktionieren. | Für den Dienst eine zweite Instanz bereitstellen und die Verteilung prüfen. Bestehender Datenbestand bleibt erhalten. |
| Prüfen | Gebundenen Quellstand bauen, Pflichtfälle und Negativfall ausführen. | Ist-Zustand lesen, Änderungsplan und unerwartete Nebenwirkungen prüfen. Änderungen seit Planerstellung erkennen. |
| Freigeben | Exaktes Artefakt und Ziel auswählen. | Plan und Ziel freigeben. Bei abweichendem Ausgangszustand neu entscheiden. |
| Antwortverlust | Nach Veröffentlichung die bediente Revision und API-Antwort abfragen. | Nach Annahme der Änderung Bestand und tatsächlich erreichbare Instanzen abgleichen. Eine dritte Instanz darf nicht durch blindes Wiederholen entstehen. |
| Rückweg | Vorversion nur bei kompatiblen Daten und Schnittstellen verwenden. | Bei reversibler Änderung vorherigen Umfang wiederherstellen. Bei Datenverlustgefahr anhalten und einen gesonderten Wiederherstellungsweg festlegen. |

**Die trennende Gegenprobe** ist ein gemeinsamer Auftrag, bei dem die neue Software erst nach der Infrastrukturänderung starten darf. Die Infrastruktur ist bereit, der Softwaretest scheitert. Welcher Teil bleibt bestehen, wer trägt die laufenden Kosten, wer entscheidet über den Rückweg und was zeigt ClawDeck an? An dieser Frage lassen sich ein gemeinsamer Ablauf, spezialisierte Ausführungswege und zwei gekoppelte Pipelines fair vergleichen.

**Messgrundlage für spätere Alternativen.** Gleiche Eingaben und Abnahmekriterien bei einem kleinen Auftrag, parallelen unabhängigen Aufträgen und einem Abbruch. Je tatsächlich abgenommenem Auftrag Durchlauf- und Wartezeit, CPU-Sekunden, Speichermaximum, Leerlaufkosten, Modellaufrufe und Kosten, externe Wirkungen und manuelle Eingriffe erfassen. Zusätzlich messen, wie viele Stellen eine neue Auftragsart oder ein anderer Infrastrukturprovider berührt. Ein fehlender Nachweis ist kein Kostenvorteil. Erst nach Festlegung dieser Ziele aktuelle Werkzeuge und Versionen recherchieren.
