# Phase 3 · Was der Neubau erhalten und nachweisen muss

Stand 02.01.2027 · [Gesamtprüfung](Schlusspruefung.md) · [Prüfauftrag](README.md)

**Die sechs Untersuchungen sind abgeschlossen.** Für eine Übernahme von Verträgen ist die Evidenz begrenzt. Ein erfolgreicher Lauf kann Pflichtarbeit auslassen, eine Wiederholung kann dieselbe fachliche Wirkung zweimal erzeugen und ein rekonstruierbares Release kann beim Rückweg auseinanderfallen. Für den Neubau braucht jede dieser Zusagen einen eigenen, vom ausführenden Prozess unabhängigen Nachweis. Keine Änderung an der Pipeline oder Freigabe einer Folgephase.

## Vom Paket zum Beleg

[740 Pakete](Abdeckung.csv) · [24 Gebiete](Gebiete.csv) · [Belegindex](Belege.csv) · [Originalobjekte](Quellen.csv)

| Bereich | direkte Pakete | Protokolle | Hauptbelege | PASS | FINDING | BLOCKED |
|---|---:|---:|---:|---:|---:|---:|
| [Q1 Auftrag](Q1/README.md) |65|71|69|25|42|2|
| [Q2 Ausführung](Q2/README.md) |106|107|100|8|88|4|
| [Q3 Module](Q3/README.md) |104|95|95|30|61|4|
| [Q4 Auslieferung](Q4/README.md) |194|76|76|23|48|5|
| [Q5 Zustand](Q5/README.md) |122|109|103|11|72|20|
| [Q6 Leser](Q6/README.md) |127|88|88|17|69|2|
| Vereinigung der Pakete und Summe der lokalen Hauptbelege |387|546|531|114|380|37|

353 Pakete ohne direkten Anker bleiben sichtbar. Davon entfallen 102 auf A21, 112 auf A22 und 83 auf A23. Ein Kontextbezug, ein Suchtreffer oder eine Abgrenzung belegt keinen erfolgreichen Lauf. Die sechs Detailregister je Paket enthalten Gründe und Richtung der Suche. Auch die 144 [einseitigen Q1-Spuren](Q1/einseitig.csv) und die 511 Pakete mit einseitigen Wortspuren in [Q5](Q5/Pakete.csv) bleiben für Phase 5 offen. Die Mengen überschneiden sich.

## Gemeinsame Ursachen und scheinbare Widersprüche

Die folgenden Zuordnungen bestimmen, wer welche Aussage belegt. Bestehende IDs bleiben erhalten. Die Zahl der Hauptbelege ist keine Zahl unabhängiger Produktfehler.

| Federführung und Belege | Gemeinsames Urteil | Trennende Gegenprobe und Erhaltungsziel |
|---|---|---|
| Q2 Profil · Q001, Q1-R30, Q2-G07/G26, Q4-G23, Q6-D19 | Der einzige P0 bleibt bestehen. Q6 bestätigt die korrekte Fehlerbeschreibung. Die Standardausnahme galt am 04.11.2026 und wurde am Folgetag abgelehnt. Ein Ladeabbruch liefert kein fachliches Testergebnis. | E10 mit beiden Tagen je Standard und HTTP. Gewählte Policy, Uhrzeit und tatsächlichen Werkzeugstart getrennt protokollieren. |
| Q1 Planung · Q004, Q1-G09, Q3 Erweiterungsprobe | Core kann unabhängige Arbeit abbilden. Der Projektcompiler koppelt Module über das vorherige Gate. Die Reihenfolge bereiter Einträge kann zudem vom Vergleichsverfahren abhängen. | E03/E28 mit zwei unabhängigen Modulen. Erst erzeugte Abhängigkeiten, dann Auswahl und Übernahme prüfen. Gezielte Entwertung und vorhandene Erweiterungsverträge erhalten. |
| Q2 Abnahme · Q2-G02/F06, Q003/Q005, Q6-R04/R23 | Drei Providerstarts mit null Tests, fehlenden api.mjs und ui.mjs und dennoch erfolgreichem Lauf. Ein zugestellter Forge-Bericht kann fachlich blockiert sein. Fehlende Coverage und ein belegter Produktfehler können dieselbe Reparatur auslösen. | E07–09 mit leerer Suite, altem Bericht, falschem Wert und gültigem Pflichtfall. Soll, Quellstand, Fallzahl und Ergebnis am Leser prüfen. Fehlende Ausführung darf keine automatische Produktreparatur begründen. |
| Q1 Ziel, Q2 Autorisierung, Q5 Wirkung · Q007/Q014, Q2-G14/F08, Q5-X04/R05/R06 | Der E2E-Treiber adressiert das letzte Modul, der Compiler kann ein finales Ziel offenlassen. Ein gültiger Reparaturpfad beweist keinen brauchbaren Reproducer. In der lokalen Fixture entstanden nach Antwortverlust zwei Git-Commits. Die Budgetzeile allein erkennt das nicht. | E06 mit Ursache im ersten Modul und Fehler am gemeinsamen Gate. Vor Wiederholung Ziel, Parent, externen Commit und Budget abgleichen. Nur eine fachliche Änderung akzeptieren. |
| Q5 Journal · Q5-R04/R08, Q1 Wiederaufnahme | Eingefrorene Eingaben erlauben Wiederaufnahme. Nach erfolgreichem Append und verlorener Antwort ergaben zwei Starts drei Enden und succeeded. Der Leser meldete RUN_EVIDENCE_ATTEMPT_INVALID. | E02 mit verlorener Antwort und Kontrolllauf. Genau ein Ende pro begonnenem Versuch sowie ein lesbares Journal verlangen. |
| Q4 Rollback · Q4-G08, S2-A21-P110-F01, S3-A21-P003-F01, S4-A21-P010-F01 | Ein gemeinsamer Stagingfehler. Der Plan berücksichtigt releases/runtime-code.json, die Auswahl für den Commit lässt die Datei aus. Rekonstruktion der Manifeste und bestätigte Auslieferung sind getrennte Aussagen. | E25 vor E24. Code-Receipt, Rollen und Auswahl im selben Rückkehrcommit prüfen. Erst ein zugeordneter Empfänger belegt die laufende Revision. |
| Q5 Aufbewahrung · Q5-B01–03, Q6/Proben.md, T05-A23-P051-F01 | Derselbe Datenverlust betrifft Import und Anleitung. Ohne ACK kann eine Konfiguration mit zwei Tagen bereits vor der Standardfrist von 14 Tagen greifen. | E18 vor und nach beiden Fristen mit fehlender, verlorener und gültiger Quittung. Unbestätigte Daten müssen wiederauffindbar bleiben. |
| Q6 Bedienung · Q6-C01/R01/D16, Q4-R13/R14 | Leerer Compile-Operand kann die Startroute wählen. Ein Prompt im Repository belegt keine Zustellung. Ein Abbruch kann Exit 0 liefern, der Cleanup-Pfad auch fremde PVCs erfassen. | E22/E31 mit synthetischen Eingaben und simuliertem Bestand. Kein unbeabsichtigter Start, keine fremde Auswahl. Aktiven Rolleninhalt separat belegen. |
| Q4 Job-Lebenszyklus · Q2-B12, Q4-R09/R12 | Nur M. Fehler vor bestätigter UID liegen vor der regulären Bereinigung. Die spätere Besitzprüfung ist erhaltenswert. Ressourcenwirkung und Abschluss unter Last bleiben offen. | E33 getrennt von E13 an D. Anlageantwort verlieren, vorhandenen Job zuordnen und Endzustand lesen. Keine automatische Übertragung auf D. |

## Entscheidungsgrenzen und nächste Prüfungen

[Entscheidungsabgleich](Entscheidungsabgleich.csv) verbindet jeden der 87 P0/P1-Befunde und jede der 32 priorisierten S6-Fragen mit allen sechs Sichten. Q-Spalten übernehmen die lokalen Bezüge und Einschränkungen in der Reihenfolge der Ursprungsregister. Kontext gibt keine fachliche Bestätigung. S6 bezeichnet Arbeitspriorität. Die 18 D2-Fragen sperren die Übernahme betroffener Ausführungs- und Identitätszusagen. [39 Vorgänge](Vorgaenge.csv) bleiben im Quellstatus.

Der [Plan](../phase4/Zuordnung.csv) nennt 12 der 87 Befunde und alle 32 S6-Fragen direkt. Für die übrigen 75 steht unter Zusatzvariante ein thematischer Anschlussvorschlag. Die konkrete Gegenprobe des Ursprungs bleibt erforderlich. Ein Quell- oder Inventarvergleich kann separat erfolgen. Bei abweichendem Vertrag oder Fehlerzeitpunkt einen eigenen Versuch abgrenzen. **Kein vorgeschlagener Anschluss zählt als ausgeführter Test.**

[37 blockierte Hauptbelege](Blockaden.csv) mit Anschluss und Nachweis getrennt verfolgen. Auch BLOCKED-Einzelkriterien in anderen Belegen bleiben offen. Zuerst E10, E08/E09, E02/E06 und E25 untersuchen. Für Laborfälle Voraussetzungen vorher klären. Die lokalen Versuchsnummern sind bereichsspezifisch, besonders Q4-E01 ist kein Verweis auf das zentrale E01. Details in [Q1](Q1/phase4.json), [Q2](Q2/Phase4.csv), [Q3](Q3/phase4.csv), [Q4](Q4/Folgepruefungen.csv), [Q5](Q5/Folgephasen.md) und [Q6](Q6/Folgen.csv).

Phase 5 erhält zusätzlich die indirekten Pakete, die Gegenpositionen oben und alle [137 Vorschläge](Q3/s7.csv). J27 betrifft nur die Pflicht alter Rezepte, L02 die unzugewiesene Hülle, L09 Selektor und Typanpassung getrennt, L14 die zweite Resolverkopie, L20 die Rückspeisung generierter Ausgabe und L27 den historischen PR13-Einstieg. Vor Entfall jeweils Verbraucher, Altstände, Ersatz und Rückweg belegen. L16 verlangt ein unabhängiges Sollurteil, L21 einen Nachweis pro Operation. Keine Löschentscheidung. Phase 6 soll gezielte Wiederaufnahme, unabhängige Ergebnisprüfung, modulare Registrierung, nachvollziehbare Rollenauswahl und überprüfbare Empfängerquittungen als Funktionen bewerten.
