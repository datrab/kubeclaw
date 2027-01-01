# Phase 3 · Querschnittsprüfung

**Phase 3 zentral abgeschlossen · 02.01.2027.** [Auswertung](Abschluss.md) und [unabhängige Gesamtprüfung](Schlusspruefung.md). 740 Pakete, 531 lokale Hauptbelege, 37 blockiert. Phase 4 und 5 bleiben Vorbereitung.

**Ursprünglicher Prüfauftrag.** Voraussetzung sind der unabhängig bestätigte [Abschluss von Phase 2](../phase2/auftraege/Abschluss.md) und ein eigener Auftrag. Diese Methodik ändert keine Urteile. Vorbereitet am Auditstand 7675b81b7b8833e2071e52e0587f33d8b6940b18.

## Prüfziel

Welche fachliche Zusage gilt über mehrere Komponenten hinweg, wer entscheidet darüber und woran erkennt der Empfänger, dass sie erfüllt wurde? Untersuche auch funktionierende Übergaben und Funktionen, die bei einem Neubau verloren gehen könnten. Halte heutiges Verhalten, gewünschtes Verhalten, beobachtete Wirkung und Empfehlung getrennt.

## Start und Abdeckung

1. Im bestehenden [HANDOVER](../HANDOVER.md) den freigegebenen Phase-2-Commit, den Produktstand D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`, den separat beobachteten main-Stand und die akzeptierten Nachträge festhalten. Stimmen [Fortschritt](../progress.json), Inventar und Abschlussurteil nicht überein, zuerst die Differenz klären. Erwartet werden 740 Pakete, 3’896 Pfade, 1’068 Einheiten und 8’880 Originalurteile. Offene Nachweise behalten ihren Status.
2. Aus [Paketberichten](../packages.csv), [Inventar](../inventory.csv), S6–S8 und [Vorgängen](../issue-links.csv) die Übergaben ableiten. Die [Architektur](../phase1/10.md), [Datenflüsse](../phase1/8.md), [Plugins](../phase1/plugins.csv), [Befehle](../phase1/commands.csv) und [Releases](../phase1/releases.csv) aus Phase 1 stammen teilweise von früheren Revisionen. Jeden verwendeten Anker an D prüfen. [Delta](../phase2/delta.md) berücksichtigen.
3. Zwei Sichten unabhängig erstellen. Vom Einstieg alle Aufrufer, Registrierungen, Schreiber und Outputs verfolgen. Von den Lesern, verlangten Feldern, Zustandswechseln und dokumentierten Wirkungen rückwärts bis zur Quelle gehen. Die Vereinigungsmenge ist das Prüfsoll. Einseitige Treffer als offene Frage führen. Auch dynamische Auswahl, generierte Dateien, optionale Plugins, frühere Datenstände und externe Verbraucher berücksichtigen.
4. Eine Übergabe durch Quelle, Operation, Vertrag samt Version, Empfänger und beobachtbare Wirkung identifizieren. Gleiche Wirkung bei verschiedenem Vertrag getrennt prüfen. Jede Übergabe hat genau einen federführenden Prüfbereich. Andere Bereiche verweisen auf denselben Beleg. Für jedes Paket mindestens einen Bezug oder einen begründeten Ausschluss im Abgleich ausweisen. Keine neue Einzelprüfung aller Dateien. Neu entdeckte Übergaben ins Soll aufnehmen und ihre Herkunft festhalten.

## Arbeitsaufteilung

Die Gebiete sind Suchanfänge. Tatsächliche Aufrufketten entscheiden über den Umfang. Die sechs Bereiche können nach Festlegung der Zuständigkeiten unabhängig arbeiten. Keine Vorgabe zur Zahl der Chats.

| Bereich | Einstieg | Prüfentscheidung und Gegenprobe |
|---|---|---|
| Q1 Auftrag und Graph | A03, A06–A09, A16 | Wer besitzt Spezifikation, Graph, Versuch und Freigabe? Prüfe, welche Ergebnisse nach einer Änderung bei needs_nova noch gelten. Vergleiche unveränderten und geänderten Auftrag. |
| Q2 Implementierung und Abnahme | A10–A14, A22 | Verfolge ein Kriterium über Forge, Echo und Buster bis zum Gate. Trenne Produktfehler, Testfehler, fehlende Abdeckung, übersprungene Prüfung und Infrastrukturfehler. Prüfe, was ohne erneute Modellentscheidung wiederholbar ist. |
| Q3 Module und Altlasten | A02–A05, A15, A24 | Verfolge ein Feature von der Registrierung bis zum Verbraucher. Was muss ausserhalb des Moduls geändert werden? Vergleiche Alt- und Neupfad bei identischen Eingaben und prüfe das Verhalten ohne optionalen Beitrag. |
| Q4 Konfiguration und Auslieferung | A01, A19–A21 | Verfolge eine Versionsvorgabe über Lockfile, Build, Image, Chart und Overlay bis zum effektiven Leser. Vergleiche Nova und Buster. Trenne beabsichtigte Abweichung, generierte Kopie und konkurrierende Pflege. Gleiche Freigabe, Digest und Auslieferungsbeleg ab. |
| Q5 Zustand und Diagnose | A05, A07–A08, A15–A18 | Wer darf schreiben, wer bestätigt, wer entscheidet nach Antwortverlust? Verfolge Journal, Ereignis, Quittung, Logs und Trace über Run und Versuch. Prüfe, ob Erfolg ohne Wirkung oder eine zweite Wirkung möglich bleibt. |
| Q6 Dokumentation und Agentenkontext | A01–A02, A10–A16, A22–A24 | Vergleiche aktive Prompts, Rollen, CLI, Beispiele und Runbooks mit tatsächlichen Optionen, Defaults und Diagnosen. Verfolge auch aktive Funktionen ohne Anleitung. Prüfe, ob ein neuer Agent ohne Chatverlauf die korrekte Entscheidung treffen kann. |

Querschnittlich gelten [K01–K12](../CHECKLIST.md). Prüfe je Grenze Verantwortlichkeit, minimale Rechte, Fehlerzuordnung, Datenhaltung, Ressourcen und Wiederanlauf soweit anwendbar. Ein fehlender Laufnachweis belegt keine erfolgreiche Ausführung. Isolierte lokale Gegenproben an D sind zulässig. Keine Live-Eingriffe, keine Änderungen an Produkt oder Teamständen. Durchgängige Wiederanlaufversuche für Phase 4 spezifizieren.

## Entscheidungshilfen

- **Doppelpflege** liegt nahe, wenn dieselbe fachliche Entscheidung an zwei Stellen unabhängig geändert werden muss. Prüfe mit widersprechenden Eingaben, welche Quelle gewinnt. Eine deterministisch abgeleitete Projektion oder eine unabhängige Prüfung an einer Vertrauensgrenze kann gerechtfertigt sein.
- **Unvollständige Migration** anhand alter Schreiber, aktiver Leser, persistierter Altstände, Rollback-Pfade und geplanter Entfernung prüfen. Bei unklarer externer Nutzung bleibt die Entfernungsentscheidung offen. Kein REMOVE allein aufgrund fehlender Imports.
- **Wiederverwendung** über Funktion, öffentliche Eingaben, beobachtbare Wirkung, unverzichtbare Abhängigkeiten und einen unabhängigen Abnahmetest begründen. KEEP, IMPROVE, REFACTOR, REWRITE, REMOVE und VERIFY sind Vorschläge für Phase 6. Auch bei REWRITE die fachliche Zusage erhalten.
- **Befundzuordnung** anhand Ursache, betroffenem Vertrag und Wirkung prüfen. Vorhandene [Befund-ID](../findings.csv) referenzieren. Mehrere Symptome dürfen dieselbe Ursache haben. Widersprechende Aussagen mit beiden Belegen erhalten und die entscheidende Gegenprobe benennen. S6-Arbeitspriorität und Fehlerschwere getrennt halten.

## Minimaler Nachweis je Übergabe

Im zuständigen Bereichsbericht unter docs/audit/phase3/ festhalten. Gemeinsame Angaben zu Revision und Werkzeugen einmal pro Bericht nennen. Keine zweite Befunddatenbank aufbauen.

| Feld | Inhalt |
|---|---|
| Bezug | Federführung, Paket-IDs beider Seiten, bestehende Befund- und Vorgangs-IDs, AC-ID |
| Vertrag | Auslöser, massgebliche Quelle und Priorität, Version, Eingabe, Empfänger, erwartete Wirkung |
| Ist | Einstieg, aktive Auswahl, konkrete Zeilen und OIDs beider Seiten, beobachtete Wirkung und Grenzen |
| Gegenprobe | Reproduzierbarer Befehl oder begründeter statischer Vergleich, Soll und Ist bei Erfolg und relevantem Fehler |
| Urteil | PASS, FINDING, BLOCKED oder begründetes N/A gemäss Prüfkatalog. Separat Empfehlung und Risiko eines Funktionsverlusts |
| Übergabe | Offene Entscheidung, fehlende Voraussetzung, nächster Test und eindeutiges Erfolgskriterium |

**Beispiel für einen Prüfauftrag, kein Befund.** Bei einer nachweislich unveränderten Testsuite und geänderter Implementierung die gebundene Spezifikationsversion, Suite, Eingabe und Ergebnisreferenz verfolgen. Als Gegenprobe die Spezifikation ändern, den früheren Ergebnisbeleg beibehalten und am Gate die Gültigkeitsentscheidung prüfen. Eine bestätigte Prozessausführung allein belegt keine fachliche Abnahme. Für Phase 4 festhalten, welche Wirkung und Diagnose den Fall entscheiden würden.

## Abschluss und Übergabe

- Für alle 24 Gebiete die Paketabdeckung aus der Vereinigungsmenge neu berechnen. Fehlende Pakete, nicht zugeordnete Übergaben, doppelte Federführung, unaufgelöste Referenzen und unbegründete Ausschlüsse einzeln ausgeben. Ein leerer Prüfbestand ist kein Erfolg.
- Alle P0/P1-Befunde, architekturentscheidenden Blockaden, Freigabeentscheidungen und Entfernungsvorschläge gegen die betroffenen Übergaben abgleichen. Je offenem Punkt ausweisen, welche Schlussfolgerung unzulässig bleibt. Einen zusätzlichen Gegenstand ohne Ausgangsbefund je Bereich unabhängig rückwärts verfolgen, sofern vorhanden.
- Belege an festen Commits unabhängig gegenprüfen. Nach Änderungen nur betroffene Belege und ihre Verbraucher erneut prüfen. Abweichungen zwischen D und main getrennt festhalten. Erst nach rechnerischem und fachlichem Abgleich den zentralen Stand aktualisieren.
- Phase 4 erhält priorisierte End-to-End-Fälle mit Vorbedingung, Fehlerzeitpunkt, erwarteter Wirkung, Wiederanlauf und beobachtbarem Endzustand. Phase 5 erhält strittige Befunde, Ausschlüsse und Löschkandidaten. Phase 6 erhält erhaltenswerte Funktionen und Entscheidungsoptionen. Keine automatische Freigabe einer Folgephase.
