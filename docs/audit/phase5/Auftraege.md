# Phase 5 · Was soll der Neubau anders machen und was muss erhalten bleiben?

**Das Ergebnis ist eine Entscheidungshilfe für Phase 6.** Erklärt anhand konkreter Erfahrungen, wann ein Ansatz funktioniert, wann er scheitert und woran wir eine bessere Lösung erkennen. Keine Reparaturliste für die alte Pipeline. Die endgültige Architektur bleibt offen.

[Prüfregeln](README.md) · [Zuteilung](Zuteilung.csv) · [Quellen](Pruefsoll.csv) · [Querschnitt](Querschnitt.csv) · [Entfall und Ersatz](Gegenproben.md)

## Neun parallele Aufträge

Die ersten beiden Mengenspalten trennen den ursprünglichen Quellindex vom Querschnitt. Die Spalte Wechsel ist eine Teilmenge des Querschnitts. Jede Zeile hat genau eine Federführung. Die Zahl der Zeilen ist weder eine Zahl unabhängiger Probleme noch ein Ziel für die Zahl der Tests.

| Team | Quellen | Querschnitt | Gesamt | Wechsel | Eigene Fälle |
|---|---:|---:|---:|---:|---|
| G1A | 220 | 77 | 297 | 8 | E01 E03 E04 E05 E06 |
| G1B | 152 | 89 | 241 | 5 | E07 E09 E10 |
| G1C | 247 | 67 | 314 | 6 | E20 E21 E23 |
| G1D | 269 | 58 | 327 | 2 | E08 |
| G1E | 259 | 85 | 344 | 2 | E30 E31 E32 |
| G2A | 288 | 88 | 376 | 9 | E02 E11 E12 E13 |
| G2B | 278 | 95 | 373 | 4 | E15 E16 E19 E24 E25 |
| G2C | 275 | 86 | 361 | 7 | E14 E18 E22 E33 E34 |
| G3 | 137 | 131 | 268 | 8 | E17 E26 E27 E28 E29 E35 E36 |
| Gesamt | 2’125 | 776 | 2’901 | 51 | E01–E36 |

### Befunde und Widersprüche

- **G1A · Orchestrierung und Reparatur, A01–A11.** Wann darf Nova fortsetzen, neu planen oder erneut ausführen? Verfolge eine Änderung von der Anforderung bis zum Git-Ergebnis. Vergleiche Parallelität im Scheduler mit den erzeugten Abhängigkeiten. Trenne fachliche Zustimmung, Versuch, Budget und tatsächliche Wirkung. Widerlege oder begrenze die Annahme, eine Budgetbuchung garantiere eine einzige Änderung.
- **G1B · Fachliche Abnahme, A12–A15.** Was beweist, dass die richtige Arbeit am richtigen Stand geprüft wurde? Vergleiche Echo, Buster, Lint und Prism. Trenne fachlichen Fehler, fehlenden Test, ungeklärte Anforderung und Infrastrukturabbruch. Prüfe Q001 einzeln. Formuliere den kleinsten überzeugenden Abnahmebeleg und eine Gegenprobe, bei der ein grüner Status täuschen würde.
- **G1C · Betrieb und Diagnose, A16–A21.** Welche Meldung oder Quittung braucht der Empfänger wirklich? Verfolge Auslieferung, Operatorzustellung und Diagnose vom Empfänger zurück. Unterscheide abgeleitete Ansichten von konkurrierender Datenpflege. Benenne unnötige Abhängigkeiten und Fälle, in denen getrennte Kontrolle unverzichtbar bleibt.
- **G1D · Vertrauen in Tests, A22.** Welche Prüfungen unterscheiden korrektes Verhalten tatsächlich von einem fehlerhaften Ergebnis? Vergleiche erfolgreiche Pflichtarbeit mit leerer Matrix, altem Bericht, Skip und Abbruch. Erkläre, welche Regressionstests wir erhalten, zusammenführen oder durch eine unabhängige Wirkungskontrolle ersetzen sollten. Jede Entfallsempfehlung braucht eine gleichwertige Abnahme.
- **G1E · ClawDeck und Agenten, A23–A24.** Welche Entscheidung lässt sich aus dem Repository und dem gespeicherten Lauf ohne Chatwissen rekonstruieren? Vom Ergebnis bis zur ursprünglichen Anforderung zurückgehen. Geänderte Eingaben, Wiederaufnahme und fehlende Ereignisse einbeziehen. Welche Informationen benötigen Mensch, Agent und ClawDeck jeweils zur nächsten sicheren Entscheidung? Veraltete Anleitung und fehlende Laufzeitfunktion trennen.

### Aussagekraft und offene Nachweise

G2 bearbeitet Nachweise, Ausschlüsse und nachträgliche PASS. Prüft, welche Lücken überhaupt Folgen für die künftige Lösung haben. Eine begründete offene Grenze ist ein zulässiges Ergebnis.

- **G2A · Wiederanlauf und Ausführung, A01–A15.** Welche Zusagen über Journale, Worker, Ressourcen und Prozessende gelten lokal? Welche brauchen einen beobachteten Empfänger? Verlorene Antwort, laufendes Kind und verspäteten Abschluss unterscheiden. Leitet ab, wann Wiederholung vertretbar ist und wann der Zustand erst geklärt werden muss.
- **G2B · Daten und Auslieferung, A16–A18 und A20–A21.** Genügen Sicherung, Auswahl, Commit und Ready-Meldung? Vergleiche Rücklesbarkeit, Besitzerwechsel, Schutz vor parallelen Schreibern, Rückweg und tatsächlich bediente Revision. Beurteile die drei Stagingbefunde gemeinsam, sofern sie dieselbe Ursache belegen. Trennt Wiederherstellung von Rollback.
- **G2C · Ausführungsumgebung und Verträge, A19 und A22–A24.** Vergleiche Host-Pool an D und Job-Pfad an M nur im jeweils belegten Umfang. Welche Risiken bleiben beim Wechsel bestehen? Prüfe Lease, Bestätigung, Aufbewahrung, effektive Rolle und Kontextgrenzen. Formuliere Abnahmekriterien für das künftige Ausführungsmodell. Kein zusätzlicher Ausbau des Host-Pools.

### Erhalt und Ersatz

- **G3 · Alle 137 Empfehlungen und die eigenen Fälle.** Welche fachlichen Fähigkeiten sind unabhängig von der heutigen Implementierung wertvoll? Prüfe auch positive Funktionen ohne Befund. Behandle die sechs bedingten REMOVE und zwei REWRITE gemäss Gegenproben.md, bei L09 beide Entscheidungen separat. Vergleiche optionale Prism-Integration, Modulgrenzen, Zielumfang, Restore, Editor, Retrieval und Preview. Unterscheide funktionsfähiges Experiment von nachgewiesener Integration. Leite für jede übernommene Funktion eine konkrete Abnahme und für jeden Verzicht die Verlustfolge ab. Keine Löschfreigabe.

## Ausführung für alle Teams

1. Nutze dt-labs-engineering aktiv. Lies diesen Auftrag, [Übergabe](../HANDOVER.md), [Prüfkatalog](../CHECKLIST.md), Phase-5-README sowie die [Ergebnisse von Phase 3](../phase3/Abschluss.md), [Phase 4](../phase4/Abschluss.md) und deren [Gesamtprüfung](../phase4/Schlusspruefung.md) vollständig. Die Auftragsrevision steht im Prompt. Feste Quellen sind Phase 3 ae7bd5a1652eb1decae30ee05b05d96deea5d07c und der vollständige Phase-4-Abschluss ce3a00108f8cb04bb8c577d4ba9398bc8f1f1f5e. Prüfe das Produkt an D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Nur E33 bewertet M 09a8fe8d2d75a5148c74cba195b39fff7728d0c5. Keine wandernden Branchspitzen als Produktbasis.
2. Arbeite selbst fachlich mit und starte drei echte Subagenten. Einer prüft die Verträge vom Einstieg, einer heutige Empfänger und positive Gegenbeispiele. Der dritte formuliert unabhängig eigene Erwartungen und prüft abschliessend den festgeschriebenen Fachcommit. Teile die eigene Arbeit eindeutig auf. Die Hauptsession koordiniert und schreibt auf GitHub. Niemand bestätigt das eigene Ersturteil abschliessend. Fehlende unabhängige QA offen ausweisen.
3. Filtere Zuteilung.csv nach deiner Session. Für jede Zeile ist das Paar aus quellgruppe und quellschluessel verbindlich. FALL, BELEG und ZUSATZ beziehen sich auf Typ und ID in Querschnitt.csv. Lies dort alle Varianten im zugehörigen Teamprotokoll über Session, Fall und Varianten-ID. Die übrigen Gruppen stammen aus Pruefsoll.csv. Für G1 gilt das Ursprungspaket in findings.csv, für G2 das Paket im Schlüssel. Fachliche Überschneidungen mit anderen Teams selbst anhand der festen Quellen prüfen. Kein Warten auf andere Sessions.
4. Beginne mit einer präzisen Frage und einer falsifizierbaren Erwartung aus dem Originalvertrag. Prüfe die aktive Auswahl an der passenden Revision. Vergleiche dann frühere Urteile. Priorisiere die eigenen Urteilswechsel, P0/P1, architekturentscheidenden Lücken und Entfallkandidaten. Prüfe die betroffenen Anschlüsse in beide Richtungen. Eine positive Teilprobe, ein grüner Prozess und ein vollständiger Endzustand haben unterschiedliche Reichweiten. Der vollständige F1-Lauf ist offen.
5. Nutze zunächst vorhandene Quellen und bereinigte Laufbelege. Führe nur bei entscheidungsrelevanten Lücken eine kleine, isolierte lokale Gegenprobe mit synthetischen Daten durch. Keine Live-Bedienung, keine produktiven Agentenstarts, keine externen Testaufrufe, keine Änderungen an Produkt, CI, Cluster, Ausnahmen, Tests oder Altregistern. Fehlende Laborbedingungen dokumentieren. Keine Reparaturen und keine Versuche, alle BLOCKED aufzulösen.
6. Bündele gemeinsame Ursachen nur bei identischem Vertrag, Empfänger und Wirkung. Unterschiedliche Kontexte dürfen zur gleichen Erkenntnis beitragen. Jedes P0/P1, jeder strittige Fall, jede bedingte Entfernung und jede architekturentscheidende Blockade erhält eine ausdrückliche Schlussfolgerung. Keine Hochrechnung aus Stichproben. Dokumentiere auch robuste Funktionen, unnötigen Aufwand und den konkreten Nutzen vorhandener Komplexität.

## Was am Ende vorliegen muss

Schreibe auf dem vorbereiteten Branch audit/p5-g1a bis audit/p5-g3 passend zur kleingeschriebenen Team-ID. Ausschliesslich im eigenen Verzeichnis docs/audit/phase5/TEAM-ID/ mit grossgeschriebener ID arbeiten. Eigene Zwischenstände erhalten, regelmässig sichern und gegen GitHub prüfen. Keine Änderungen zentraler Register, kein Merge oder Force-Push.

- **Erkenntnisse.md** ist das Hauptprodukt. Beginne mit den drei wichtigsten Schlussfolgerungen. Bündele danach die übrigen Erkenntnisse nach fachlicher Zusage. Je Thema eine stabile ID, Belegstellen, Ursache, tatsächliche Wirkung, Gegenbeispiel und Geltungsgrenze angeben. Vergleiche den einfachsten tragfähigen Ansatz mit einer Alternative anhand gleicher Kriterien. Erkläre, was erhalten bleiben soll, was wir vermeiden sollten, für welchen Fall sich Mehrkomplexität lohnt und welche Beobachtung die Empfehlung ändern würde. Gib einen messbaren Abnahmetest für den Neubau an. Trenne Beobachtung, Schlussfolgerung und Vorschlag.
- **Zuordnung.csv** mit Kopf `quellgruppe,quellschluessel,pruefung_id,erkenntnis_id,entscheidungsbedarf,begruendung`. Genau eine Zeile je zugewiesenem Schlüssel. Gemeinsame Prüfungen per ID referenzieren. Mehrere IDs durch Leerzeichen trennen. Für entscheidungsbedarf genau einen Wert wählen. **VOR_ENTSCHEID** bedeutet, ein fehlender Beleg könnte die Wahl ändern. **ABNAHME** bedeutet, die Zusage ist am Neubau zu testen. **BESTAND** betrifft einen rein historischen Sonderfall ohne übertragbare Folge. **BELEGT** bedeutet, die konkrete Aussage reicht bereits als Entscheidungsgrundlage. Die Begründung nennt die betroffene Entscheidung. Keine automatische Übertragung auf die Produkturteile.
- **Gegenurteil.csv** mit dem unveränderten Kopf der [Vorlage](Gegenurteil.csv). Eine Zeile je eigener fachlicher Prüfung mit eindeutiger pruefung_id. Bei Gruppen eine repräsentative Quelle nennen und alle Mitglieder über Zuordnung.csv anbinden. Nur Belegt, Einzugrenzen, Widerlegt oder Offen gemäss README. Gegenbelege und verbleibende Unsicherheit sichtbar lassen. Fehlende Nachweise nur dann zur erneuten Prüfung empfehlen, wenn eine konkret benannte Option davon abhängt.
- **Schluss.md** nach unabhängiger Prüfung des Fachcommits. Mengen und Schlüssel beidseitig abgleichen, ungültige Verweise und leere Begründungen ausschliessen. Die stärkste Empfehlung durch einen anderen Messpunkt herausfordern, eine positive Funktion ohne Ausgangsbefund rückwärts prüfen und jeden relevanten Widerspruch auflösen oder begründet offenlassen. Korrekturen und Nachprüfung dokumentieren. Branch, Fachcommit, Schlusscommit, drei wichtigste Erkenntnisse und echte Entscheidungshindernisse in der Antwort melden.

Die spätere zentrale Gesamtprüfung führt die neun Lieferungen nach Ursache und Wirkung zusammen. Sie prüft besonders Doppelzählungen, gegensätzliche Empfehlungen und die 319 offenen Protokollzeilen. Nur Fragen, deren Antwort die Wahl tatsächlich beeinflusst, gelangen auf die Entscheidungsliste für Phase 6. Weder Live-Tests noch die Umsetzung einer Zielarchitektur sind Teil dieses Auftrags.

## Zuteilung nachrechnen

Im Repository-Stamm mit Python 3 ausführen.

```sh
python3 docs/audit/phase4/auswertung.py
python3 docs/audit/phase5/index.py | diff -u docs/audit/phase5/Pruefsoll.csv -
python3 docs/audit/phase5/aufteilung.py | diff -u docs/audit/phase5/Zuteilung.csv -
```
