# S6 · Runde 7 · Entscheidungsgrundlage für den Neubau

**731 parallele Pakete, 8772 ursprüngliche Kriterien. 529 technische Fragen bleiben offen, davon 32 P1.** Vorschläge am Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Die zentrale A01-P001/K08 kommt separat hinzu. Keine zentrale Buchung oder Betriebsfreigabe.

[Einzelentscheidungen](results.csv) · [Neue Nachweise](replay-r7.md) · [Originalblockaden](blocked.csv) · [Quellstände](pins.json) · [Prüfstatus](status.json)

**Neuer Nachweis zu S6-R5-B02.** Bei A22-P077/K09 erzeugt ein einziger verzögerter Git-Commit im lokalen Repair-Test zwei dauerhafte Fortschreibungen. Der zweite Versuch endet grün. Für D1 muss die Wiederaufnahme zunächst prüfen, ob der erste Versuch schon wirksam war. Eine abgelaufene Frist ist kein Nachweis einer ausgebliebenen Wirkung. K06 aus R5 und K09 aus R7 zählen als eine Ursache. K11 bestätigt nur die Lesbarkeit der gespeicherten Referenz. Als Regression die in AC-R7-077 beschriebene Einmalverzögerung erhalten. Keine Verallgemeinerung auf alle Runner.

## Bilanz der technischen Schlüssel

| Herkunft | Schlüssel | PASS | FINDING | BLOCKED |
|---|---:|---:|---:|---:|
| A03–A22 nach Runde 6 | 605 | 67 | 20 | 518 |
| Dieselben nach AC-R7-A22 | 605 | 71 | 20 | 514 |
| A23 Übergaben | 2 | 0 | 2 | 0 |
| A24 Browser | 1 | 1 | 0 | 0 |
| Zwischensumme der Originalblockaden | 608 | 72 | 22 | 514 |
| S8 zusätzliche Fragen | 21 | 5 | 1 | 15 |
| Eindeutige technische Schlüssel | 629 | 77 | 23 | 529 |

**AC-R7-A22.** [Zentrale Gegenprobe](https://github.com/datrab/kubeclaw/blob/a24a6902f498ff9bfe798a00855d035c4ad8a8ed/docs/audit/phase2/2.23.1.md) und [S8-Nachlauf](https://github.com/datrab/kubeclaw/blob/8f16505426be521eb5fa94f9da2a1a77c0634be0/docs/audit/phase2/parallel/S8/R4-A22.md) gemeinsam gewertet. Node 24.24.0, Sandbox gebaut, getrennte HOME und TMPDIR, node --test --test-concurrency=1 und 2 für die Inventarpfade. P134/K06 je 35/35 mit gleichen Empfängerzahlen und Reparaturzyklen. K08 gesondert sieben Cleanup-Fälle und beide Operatorentscheidungen. P138/K06 nur die fünf vereinbarten Dateien seriell 16/16, verlorene Antwort, Git-Konflikt und Wiederaufnahme bestätigt. P142/K06 acht Dateien je 64/64 mit einmaliger Buchung und Replay. Keine Addition der Wiederholungen. P138/K09 braucht weiter vier Shards mit Ressourcen- und Aufräumkontrolle. T08-A22-P142-F01 bleibt wirksam. P050/K06 lokale 4/4 reichen ohne zweimaligen Import mit dem Originalmodul aus OpenClaw 2026.12.17 nicht aus.

**Vollständiger Abgleich mit S8.** 30 Altvorschläge in Abweichungen.csv. A21-P016/K06 FINDING und A22-P022/K11 PASS deckungsgleich, kein zweiter Eintrag. Die sechs technischen Vorschläge aus 2.23.1 stehen bereits in den 608. Von den 21 zusätzlichen Fragen betrafen vier frühere PASS und 17 frühere N/A. Die vier Installationsprüfungen bestätigen ihre PASS. Aus den 17 werden ein lokales PASS, ein FINDING und 15 BLOCKED. Die weiteren sieben S8-Vorschläge sind keine technischen Blockaden und werden nur in der folgenden Projektion berücksichtigt. A15-P006/K07, A15-P013/K01, K02, K05 und K08, A21-P008/K10 und A22-P022/K09 jeweils FINDING (fünf PASS, zwei N/A). Damit 636 verschiedene betroffene Schlüssel einschliesslich dieser sieben. Q039 und PRISM-SPIKE-BROWSER-PATH-001 jeweils einmal als Vorgang behandeln.

| Nur parallel | PASS | FINDING | BLOCKED | N/A | Summe |
|---|---:|---:|---:|---:|---:|
| Original A03–A22 | 3868 | 2200 | 605 | 251 | 6924 |
| Zusätzlich A23 | 896 | 694 | 2 | 4 | 1596 |
| Zusätzlich A24 | 158 | 93 | 1 | 0 | 252 |
| Original gesamt | 4922 | 2987 | 608 | 255 | 8772 |
| Projektion mit allen genannten Vorschlägen | 4990 | 3017 | 529 | 236 | 8772 |

Die Übergabe projizierte 536 offene Fragen inklusive A01. Sechs der 21 S8-Fragen wurden beantwortet, also 529 parallel und eine zentral. **A01-P001/K08** bleibt ausserhalb von S6. Siehe 2.2.1 AC11-R, Q038/Q019. Erst wirksame CI-Berechtigungen durch autorisierte Belege bestätigen. Keine CI ausgelöst.

## Prioritäten und gemeinsame Voraussetzungen

| Umgebung | P1 | P2 | P3 | P4 | Voraussetzung oder Grenze |
|---|---:|---:|---:|---:|---|
| HOST | 11 | 18 | 12 | 7 | Gebundene Testrollen, reales Ziel und Quittung, lokale Adapter belegen nur ihren Pfad |
| POOLTEST | 8 | 11 | 16 | 9 | Eigener delegierter Linux-Bereich, Launcher und Kindprozesssicht, im Prüfhost keine cgroup.controllers |
| LAB | 8 | 8 | 12 | 75 | Controller, Lease, Registry oder Volume mit korreliertem Endzustand, kein Betriebseingriff |
| STREAM | 2 | 2 | 10 | 0 | Zwei Leserprofile im Gateway mit Entzug und synthetischem Marker |
| BUILD | 1 | 43 | 23 | 148 | Vollständige Quellen, gepinnte Tools, Fristen und Runnerprofil |
| LOCAL | 2 | 2 | 15 | 9 | Eingangsbudget und Originalexport mit Importer, weitere Fixtures je Zeile |
| PG | 0 | 7 | 10 | 5 | Passende Minorversionen und Datenreferenzen, externe Wirkung gesondert |
| CONTAINER | 0 | 10 | 10 | 14 | Gewähltes Image und tatsächlicher Startpfad |
| CHOICE | 0 | 2 | 8 | 6 | Ziel, Vergleichsgrundlage oder Aufbewahrung festlegen |
| RUN | 0 | 0 | 0 | 5 | Autorisierte Betriebsbelege des gewählten Modells |
| Gesamt | 32 | 103 | 116 | 278 | 529 Schlüssel, keine Schätzung von Testläufen |

P1 vor Architektur- oder Vertragsübernahme. Von 38 bleiben 30 aus R6 und zwei aus S8. P2 vor Wiederverwendung beziehungsweise Runnerfreigabe. P3 umfasst 114 während der Umsetzung und zwei historische Fälle bei Weiterbedarf. P4 trennt 83 vor Betrieb und 195 ausschliesslich bei Übernahme. Keine Priorität ist ein Befundschweregrad. Bei Wegfall des nativen Pools die acht P1 dafür nicht vorsorglich qualifizieren. Zuordnung, verweigerter Start und restloser Abbau sind am tatsächlich gewählten Ausführungsmodell zu belegen. Über den Wegfall wurde hier nicht entschieden.

## Auswirkungen auf D1–D6

| Bezug offener P1 | Nutzbarer Stand | Voraussetzung für Übernahme |
|---|---|---|
| D1 · 6 | Lokale Quittungen, Journalpräfixe und einmalige Reparaturbuchung als Regressionen erhalten | Nach Abbruch Empfänger, Git, Registry und Besitzer gegen persistierte Identität abgleichen. Unklaren Zustand sperren. AC-R7-077 zeigt die Folge eines blinden Retry. |
| D2 · 18 | Lokale Grant- und Issuer-Prüfung sowie Lockablehnung reproduziert | Zielrollen und Ablehnung an der echten Ausführungsgrenze nachweisen. A16-P003 als Eingangsgrenze dem Ausführungskontext zugeordnet. Vor Verarbeitung Budget festlegen, die JSON-Grenze wirkt erst nach Serialisierung. |
| D3 · 2 | PostgreSQL- und HTTPS-Rücklesung aus R6 erhalten | A20-P015 Patchquittung und A21-P118 exklusiven Writer mit Restore prüfen. S6-R6-F01 verlangt jede referenzierte Datei, F02 konkrete Versionspaare wegen 17.12 → 18.6. |
| D4 · 2 | R6 fand private Zusatzfelder auch im Kontrollstrom | Für A03-P003 und A17-P008 explizite Feldauswahl und Rollenentzug prüfen. Diagnose nicht als Wirkungsquittung verwenden. |
| D5 · 3 | Versionierte Beobachtungen und Vergleichsläufe als Prüfprinzip erhalten | A09-P012 vergleichbare Parallelitätskosten, A13-P015 unveränderter Lease-Digest, A22-P069 Originalmanifest sowie getrennte Commit- und Hashablehnung erforderlich. |
| D6 · 1 | Pflichtfälle separat versionieren, negative Tests auf konkrete Ursache prüfen | A21-P002 autorisierte Installation für richtiges und fremdes Ziel vergleichen. Lokales Grün ersetzt keine Freigabeberechtigung. |

**Leseschlüssel.** results.csv nach package und criterion verbinden. proposal und reference sind Vorschläge. r7_original ist der Originalwert. r7_previous und r7_previous_reference sichern bei vier A22-Änderungen das R6-Votum, bei S8 den zwischenzeitlichen Antrag. r7_s8_line verweist auf Abweichungen.csv. Leer gebliebene historische Felder sind keine neuen Prüfläufe. Je offener Zeile r3_requirement, r3_acceptance und r3_without mit original_gap und dem jüngsten Beleg lesen. Bei den S8-Zugängen nennt r3_requirement den Ausgangsbeleg, der konkrete Aufbau steht bei der Einzelabnahme und in replay-r7.md. Die 30 unverändert offenen P1 bleiben mit [R6](replay-r6.md) verknüpft. S6 ist fachlich partiell, der Rundenabschluss steht in status.json. Keine Phase 3.

---

## Archiv bis Runde 6

# S6 · Runde 6 · Entscheidungen vor dem Neubau

**35 von 35 P1 bearbeitet. Drei PASS und zwei FINDING vorgeschlagen, 30 bleiben BLOCKED.** D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. [Versuche und Einzelurteile](replay-r6.md) · [605 Schlüssel](results.csv) · [Prüfstatus](status.json) · [Runde 5](https://github.com/datrab/kubeclaw/tree/f376754355866677ece29a72aae66fbeac23b7b2/docs/audit/phase2/parallel/S6)

| Gruppe | Geprüft | PASS | FINDING | BLOCKED |
|---|---:|---:|---:|---:|
| HOST | 12 | 1 | 0 | 11 |
| POOLTEST | 8 | 0 | 0 | 8 |
| LAB | 8 | 0 | 0 | 8 |
| PG | 4 | 2 | 2 | 0 |
| STREAM | 2 | 0 | 0 | 2 |
| BUILD | 1 | 0 | 0 | 1 |

## Konsequenzen für D1–D6

Empfehlungen für den Entwurf. Keine Freigabe zur Übernahme des Gesamtsystems.

- **D1 · Besitz und Wiederholung.** A16-P002/K11 zeigt für den JSON-Empfänger je ID eine Wirkung trotz Antwortverlust. A22-P065/K06 bewahrt eine Reservierung und eine gebundene Fehlerquittung über zwei Prozessabbrüche. Diese Regressionen schützen. Eine unklare Wirkung bleibt bis zur Rücklesung offen. Vor Übernahme des Observers, der Push-Logik oder des Controllers deren eigene Unterbrechungsstellen prüfen.
- **D2 · Identität.** Auftrag, Ausführender und Ziel getrennt festlegen. Weder ein abgewiesener Start vor der Rollenprüfung noch ein gerendertes Manifest beweist wirksame Trennung. Bei Wahl eines nativen Workers zuerst die acht Kernelproben gemeinsam auf delegiertem Linux nachholen. Für den Cluster braucht es davon getrennte Kontroll- und Empfängerbelege.
- **D3 · Wiederherstellung.** A15-P018/K06 bestätigt Statusabgleich über PostgreSQL und HTTPS bei einer ausstehenden Entscheidung. Die echte Controllerwirkung bleibt A20-P015/K11. **S6-R6-F01** an A15-P017/K06 zeigt, dass eine vor Sicherung fehlende Datei trotz positiver SQL-Probe fehlt. Vor Freigabe aus der wiederhergestellten DB jede Referenz gegen die Objektkopie auflösen. **S6-R6-F02** an A22-P101/K06 grenzt die getestete Migration ein. 17.10 und 17.11 sowie der 18.6-Kontrolllauf bestanden, 17.12 → 18.6 scheiterte am Spaltenparameter pg_attver. Ein gemeinsames Major-Label reicht zur Freigabe nicht aus.
- **D4 · Ereignisse.** Im Redis-Versuch enthielt auch control ein privates synthetisches Zusatzfeld. Beide Rohströme bis zur Rollenprüfung privat behandeln. Eine Diagnoseansicht braucht eine explizite Feldauswahl. Kaltstart, Neustart und Entzug getrennt abnehmen.
- **D5 · Revisionen.** Fachliche Abhängigkeiten und Reihenfolge der Veröffentlichung getrennt modellieren. Die zusätzliche Kante im Compiler begrenzt auch bei höherem Slotlimit die Ausführung. Kosten erst mit abgestimmtem Budget und vergleichbaren Versuchsdaten beurteilen. Bei abweichender Lease-Beobachtung den ursprünglichen Stand erhalten.
- **D6 · Abnahmehoheit.** Vor Wiederverwendung des Freigabepfads die wirksame Installation für erlaubtes und fremdes Ziel unabhängig belegen. Keine CI-Auslösung in dieser Runde.

## Bilanz und Wiedereinstieg

Der S6-Strang bleibt partiell. 577 Pakete, 6924 Kriterien, 605 ursprüngliche Blockaden, jetzt 67 PASS, 20 FINDING und 518 BLOCKED als S6-Vorschlag. Offen nach Priorität 32/94/114/278. Die 32 P1 enthalten A22-P134/K06 und A22-P138/K06 aus der separaten zentralen Prüfung. Ohne diese beiden verteilen sich die 30 auf D1–D6 mit 6/17/2/2/2/1. Die beiden zentralen K08- bzw. K06-Vorschläge zu P134 und P142 betreffen P2. Alle vier bleiben ausserhalb der S6-Buchung. Bei gemeinsamer Annahme der bisherigen Projektion aus 2.23.1 und dieser fünf Änderungen verbleiben rechnerisch 536 BLOCKED im Gesamtbestand, davon 514 aus S6, 21 zusätzliche aus S8 und eine zentrale. Kein Import und keine Änderung der Teamurteile.

In results.csv identifiziert r6_evidence den Abschnitt in replay-r6.md. r6_previous bewahrt für jeden der 35 Schlüssel die bisherigen Werte von s6_activity, s6_evidence, proposal und reference in dieser Reihenfolge als JSON-Array. Unberührte Schlüssel haben zwei leere Zusatzfelder. Bei Fortsetzung erst D1–D6 festlegen, dann je gewähltem Adapter die verknüpfte Voraussetzung und Abnahme verwenden. Keine weitere Runde gestartet.

## Archiv · bisheriger Stand bis Runde 5

# S6 · Runde 5 · Was die A22-Tests für den Neubau belegen

**Eine einmalige Buchung beweist keine einmalige Wirkung.** Nach SIGKILL unmittelbar nach dem zweiten Git-Commit schloss die Reparatur-Fixture erfolgreich ab. Sie hatte dabei einen dritten Quellstand erzeugt. Das Budget zeigte weiter genau eine Reparatur. Im Kontrolllauf endete die Arbeit beim zweiten Stand. Dies betrifft die getestete Fixture und ihre Wiederaufnahme. Eine entsprechende Wirkung bei allen realen Implementierungsaufträgen ist nicht belegt.

[Nachweise und Reproduktion](replay-r5.md) · [605 Einzelentscheidungen](results.csv) · [Originalwortlaut](blocked.csv) · [Quellen](pins.json) · [Prüfurteil](status.json) · [Runde 4](https://github.com/datrab/kubeclaw/tree/63ea1c6b708b201e22ec99f50c1ac39747cbfd3a/docs/audit/phase2/parallel/S6/)

## Bestandsabgleich

[Auftrag](https://github.com/datrab/kubeclaw/blob/335499849f334ece2cc4fdedddeca1f32778e30e/docs/audit/phase2/auftraege/A23.md) für S6. D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`. Der in der Übergabe genannte main 09a8fe8d ist kein Prüfersatz. A01/A02 mit neun zentralen Paketen und einer Blockade bleiben separat. Die A23-Pakete und neuere Ergebnisse aus S7/S8 sind ausgeschlossen.

| Originalbestand | Pakete | Kriterien | PASS | FINDING | BLOCKED | N/A |
|---|---:|---:|---:|---:|---:|---:|
| Unverändert A03–A21 | 420 | 5040 | 2753 | 1611 | 506 | 170 |
| Zusätzlich A22 | 157 | 1884 | 1115 | 589 | 99 | 81 |
| Gesamt | 577 | 6924 | 3868 | 2200 | 605 | 251 |

Alle 18 Branchstände zum Einstieg wie im Auftrag. 353 Vektoren aus S8 und 205 aus Runde 4 überlappen bei 138 identischen Paketen. Abgleich mit den S1–S5-Bestätigungen. Für A22 je zwölf Urteile direkt aus jedem der 157 Berichte, unabhängig an 44 Belegcommits nachgelesen und gegen Paketstatus, Bestätigung und Blob geprüft. 99 Blockaden aus 74 Paketen. T01–T10 liefern der Reihe nach 11, 3, 10, 7, 18, 11, 8, 13, 13 und 5. Der gemeinsame Vorgang DELIVERY-E2E-001 bleibt bei der zentralen Koordination. Er wird hier nicht pro Teilregister gezählt.

| S6-Vorschläge | Eingang | PASS | FINDING | offen |
|---|---:|---:|---:|---:|
| Frühere Schlüssel | 506 | 38 | 11 | 457 |
| T01–T04 | 31 | 9 | 3 | 19 |
| T05–T07 | 37 | 10 | 3 | 24 |
| T08–T10 | 31 | 7 | 1 | 23 |
| Gesamt | 605 | 64 | 18 | 523 |

**33 von 556 offenen Kriterien geklärt.** 26 positive Nachweise und sieben reproduzierbare Abweichungen. Sechs eigenständige Ursachen unter den sieben, dazu eine gesonderte Beobachtung ausserhalb der ursprünglichen Blockaden. Keine Umwertung zu N/A. Ein FINDING beendet die Nachweisfrage, sein fachlicher Fehler bleibt zu bearbeiten.

| Prüfung | Offen R4 | Eingang A22 | Geklärt | Offen gesamt |
|---|---:|---:|---:|---:|
| P1 vor Architekturentscheidung | 25 | 22 | 10 | 37 |
| P2 vor Wiederverwendung | 60 | 56 | 22 | 94 |
| P3 während der Implementierung | 109 | 6 | 1 | 114 |
| P4 spätere Qualifikation | 263 | 15 | 0 | 278 |

P4 umfasst 83 Prüfungen vor Betriebsfreigabe und 195 nur bei tatsächlicher Übernahme. Prioritäten sind keine Schweregrade. 77 der 99 Zeilen haben einen R5-Nachweis oder einen expliziten Kontextverweis. Sie zählen keine unabhängigen Testläufe. In results.csv blieben alle 47 bisherigen Felder der 506 alten Zeilen gleich. Die Spalten r3_function bis r3_decision führen die Entscheidungslogik fort. Für A22 steht der ursprüngliche Text in der jeweils angegebenen Zeile von blocked.csv. source führt zur Zeile am Belegcommit. r5_evidence verweist auf die Abschnitte im Nachweisbericht. Bei leerem Feld gelten die Originalversuche und ihre dokumentierten Grenzen. Die Pins S7 und S8 haben noch keine A22-Abdeckung.

## Befunde mit Handlungsbedarf

| Ursache | Kriterium | Beobachtung und Konsequenz |
|---|---|---|
| S6-R5-A01 | P015 K06 | Die nachgebaute VM-Klasse scheitert bereits an der privaten Deklaration. Die echten Aufräumfehler bleiben ungeprüft. Test am öffentlichen Lease-Vertrag ansetzen. |
| S6-R5-A02 | P010 K11 | Ein Negativfall schreibt am gelesenen Pfad vorbei und bleibt grün. Vor der Mutation die wirksame Eingabe und danach die Ablehnung belegen. |
| S6-R5-A03 | P011 K11 | Drei positive Ausgangsfälle erreichen ihre Sollprüfung wegen fehlender Fixture-Eingaben nicht. Einen vollständigen Basissatz je Verbraucher versionieren. |
| S6-R5-B01 | P008 K09 | Deduplizierter Cutover-Nachweis wartet ohne eigene Frist. Die äussere Testfrist beendet das hängende Kind. Abbruch und Ende separat bestätigen. |
| S6-R5-B02 | P077 K06 | Git-Änderung vor Quittung kann zur zusätzlichen Mutation führen. Vor erneutem Schreiben den vorhandenen Quellstand abgleichen. P077 K11 bestätigt die tatsächlich gespeicherten Referenzen. |
| S6-R4-F02 | P089 K06 | Derselbe Adapterpfad wie R4-B7 meldet bei Deadline CANCELLED mit TIMEOUT als Ursache. Keine zweite unabhängige Ursache. |
| S6-R5-C01 | P145 K09 | Beim Fehlen der Eingabedatei verbleibt pro Lauf ein Testverzeichnis. Bereinigung ab der ersten Allokation absichern. |
| S6-R5-C02 separat | P135 K09 | Konflikt nach dem Binden des HTTP-Servers hält die Fixture aktiv. Der alte Befund zur Doppelregistrierung bleibt unverändert. Kein zusätzlicher BLOCKED-Schlüssel. |

## Welche Tests bleiben wertvoll?

- **Deterministische Wiederholung.** Die positive und negative Kontrolle von Effekt-ID, Eingaben, Quittung und nachfolgender Aufrufzahl aus B04 und C3 übernehmen. Beim beobachteten Adapter ergaben requested, accepted und completed je 1, 0 und 0 neue Aufrufe. Ohne Quittung blieb die Fortsetzung gesperrt. Die 24 Cachepräfixe und die sechs gespeicherten Referenzen je B10-Lauf prüfen unterschiedliche Eigenschaften. Für denselben Versuch den Adapter durch genau den archivierten Bescheid ersetzen, bevor ein weiterer Modellaufruf zugelassen wird. Das ist eine Empfehlung für die Wiederholung. Die Versuche verwendeten keine echten Modelle.
- **Unabhängige Black-Box-Abnahme.** Die fachliche Prüfstelle definiert vor dem Lauf Pflichtfälle, erlaubte Endzustände und Beobachtungen ausserhalb des getesteten Moduls. C1 liest den tatsächlichen Bericht zurück und prüft Digest, Länge, Produzent und Nutzdaten. A02, C9 und die bisherigen Befunde P094/P107 zeigen die notwendigen Gegenfälle. Leere Auswahl, fehlende Pflichtfälle, widersprechende Summen, Timeout ohne fachlichen Fehler und fehlende Ausgabe dürfen keine Freigabe erteilen. Eine interne Assertion oder eine synthetische Antwort allein qualifiziert keine externe Integration.
- **Zustand und Diagnose.** Den Nachweis realer Sperren mit zwölf Schreibern und 600 eindeutigen Einträgen aus A08 beibehalten. Die Prozess- und Speichergrenzen in C7 gehören dem Runner. Der Reportadapter liefert seine fachliche Ursache, der Supervisor bestätigt das Ende und die Abnahme entscheidet über die Wirkung. Aufräumstatus, primärer Fehler und sekundärer Diagnosefehler getrennt erhalten.
- **Vereinfachung.** Dieselbe Fixture über einen stabilen Einstieg nutzen, wenn sie lediglich Daten vorbereitet. Keine registrierende Testsuite als Hilfsmodul importieren. Aus einer einzigen Auswahlrevision eine Liste erwarteter Fälle erzeugen und mit tatsächlich ausgeführten Fällen vergleichen. Ein gemeinsames Freigabeformat genügt für diese Prüfung. Zusätzliche Dienste oder Broker sind dadurch nicht begründet.

## Entscheidungsbedarf für Davide

**D1–D6 reichen aus.** Die neuen Gegenbeispiele präzisieren die bestehenden Entscheidungen. P1 zählt offene Nachweise. Bereits festgestellte Fehler und fachliche Entscheidungen bleiben auch bei geschlossenem Schlüssel relevant.

| Frage | P1 gesamt | Neue offene P1 aus A22 | Festlegung vor dem Entwurf |
|---|---:|---|---|
| D1 Besitz und Wiederholung | 10 | P065, P134, P138 jeweils K06 | Wer darf nach ungeklärter Git-, DB- oder Empfängerwirkung fortsetzen, wer entscheidet bei Widerspruch? |
| D2 Ausführung und Identität | 17 | P085, P086, P090, P093, P094, P109, P133, P147 jeweils K08 | Welche Rollen dürfen auf welche Ziele schreiben, was braucht eine eigene Identität und Prozessgrenze? |
| D3 Wiederherstellung | 5 | P101 K06 | Welche Revision und welche Daten müssen gemeinsam restaurierbar sein? |
| D4 Ereignisse | 2 | keine | Welche Meldung dient nur der Diagnose, welche bestätigt eine Wirkung und wer darf Details lesen? |
| D5 Revisionen | 2 | keine | Welche Änderungen an Graph, Auftrag oder Tests machen bestehende Ergebnisse ungültig? |
| D6 Abnahmehoheit | 1 | keine | Wer versioniert Pflichtfälle unabhängig vom Implementierer und wer darf ein Ergebnis freigeben? |

Die bisherigen 25 Schlüssel stehen im archivierten R4-Abschnitt. Für alle 37 gelten die konkreten Fragen, Folgen und Sollwerte im Einzelregister. Bei D1 zunächst das Verhalten bei unbekannter Wirkung entscheiden und bei D2 zulässige Rollen und Zielbindungen festlegen. Erst dann lassen sich Laufzeitgrenzen und Umfang der Isolation fundiert auswählen. Die bestehende authentifizierte Agentenlaufzeit bleibt Ausgangspunkt. Kubernetes Jobs bleiben eine mögliche Ausführungsform.

## Minimale Voraussetzungen für die ausstehenden Prüfungen

| Primäre Gruppe | P1 | P2 | P3 | P4 |
|---|---:|---:|---:|---:|
| BUILD | 1 | 33 | 23 | 148 |
| STREAM | 2 | 2 | 10 | 0 |
| LOCAL | 0 | 3 | 13 | 9 |
| POOLTEST | 8 | 11 | 16 | 9 |
| HOST | 14 | 19 | 12 | 7 |
| CONTAINER | 0 | 9 | 10 | 14 |
| PG | 4 | 7 | 10 | 5 |
| CHOICE | 0 | 2 | 8 | 6 |
| LAB | 8 | 8 | 12 | 75 |
| RUN | 0 | 0 | 0 | 5 |

1. Für HOST und LAB zuerst vorhandene, bereinigte Rollen-, Empfänger- und Controllerbelege auswerten. Nur verbleibende Übergaben mit synthetischen Zielen in einer autorisierten Umgebung prüfen. Ein zusätzlicher Namespace löst keine ungeklärte Rollenentscheidung.
2. Für POOLTEST und BUILD einen vorhandenen isolierten Linux-Runner mit sichtbaren Kindprozessen, delegierter cgroup, Signalen und fixierten Werkzeugständen einsetzen. Die aktuelle Teilkopie reicht für lokale Wiederholung, Loopback und Dateisperren. Für PG und STREAM sind isolierte Datenbestände und definierte Wiederherstellungsstände erforderlich.
3. LOCAL, CONTAINER, CHOICE und RUN gemäss jeweiliger Übernahmeabsicht behandeln. Historische Bilder und Profilkosten erst bei konkretem Einsatz vermessen. Aufbaukosten und Alternativen der zehn Gruppen stehen weiter im R4-Archiv. Jede Zeile hat genau eine primäre Gruppe, die Einzelaufwände dürfen wegen gemeinsamer Aufbauten nicht summiert werden.

Teilprüfer A bearbeitete 63 Pakete, B 47, die Hauptprüfung 47 und die gemeinsamen Ursachen. Die unabhängige Prüfung wiederholte kritische Fälle getrennt. Das Urteil und seine Grenzen stehen in status.json. GitHub meldete bei einzelnen Zusatzdateien zeitweise HTTP 403 wegen des API-Limits. Die unveränderten 157 Originalberichte und die S6-Register wurden vollständig erfasst. Kein Einsatz von Nova, keine Live-Pipeline, kein Deployment und keine Produktänderung.

---

## Archiv · Bestände und Bilanz vor der Erweiterung um A22

# S6 · Runde 4 · Entscheidungsgrundlage für 420 Pakete

**Vor der Architekturwahl fehlen 25 Nachweise zu sechs Entscheidungen.** Am wichtigsten ist die Grenze zwischen einer wiederholbaren Berechnung und einer bereits ausgelösten Wirkung. Erst wenn der zuständige Empfänger, der verbindliche Stand und die Abnahme feststehen, lässt sich entscheiden, welche Arbeit parallel oder in separaten Prozessen laufen darf.

[Originalinventar](blocked.csv) · [Einzelentscheidungen](results.csv) · [Herkunft](pins.json) · [Bilanz und Prüfurteil](status.json) · [Stand vor Runde 4](https://github.com/datrab/kubeclaw/tree/046457ff47c95ebc4386645160bf6f3a6731421d/docs/audit/phase2/parallel/S6/)

## Ist-Stand an D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`

| Bestand | Pakete | Kriterien | PASS | FINDING | BLOCKED | N/A |
|---|---:|---:|---:|---:|---:|---:|
| A03–08 und A15–20 | 215 | 2580 | 1397 | 731 | 355 | 97 |
| A09–14 und A21 | 205 | 2460 | 1356 | 880 | 151 | 73 |
| Originalberichte | 420 | 5040 | 2753 | 1611 | 506 | 170 |
| S6-Vorschläge nur für ursprüngliche Blockaden | | 506 | 38 | 11 | 457 | 0 |

Die 205 bestätigten Berichte verteilen sich auf S1–S5 mit 41/41/42/41/40 Paketen. Auswertung K01–K12 am Belegcommit und Abgleich mit den Branchständen und den unabhängigen Bestätigungen. 105 verschiedene Belegcommits. Die 151 zusätzlichen Blockaden aus 81 Paketen verteilen sich auf A09 bis A14 mit 6/0/3/14/10/11 und A21 mit 107. Die 215 bisherigen Pakete bleiben an ihren historischen Belegen verankert. S7 und S8 decken am fixierten Stand 353 Pakete ab. Für die 67 Pakete A10–A14 gibt es dort keine Bestätigung. S1–S5 und S7/S8 beim erneuten Branchabgleich unverändert.

| Priorität | Offen nach R3 | Hinzu | In R4 aufgelöst | Offen |
|---|---:|---:|---:|---:|
| P1 vor Architekturentscheidung | 15 | 15 | 5 | 25 |
| P2 vor Wiederverwendung | 34 | 36 | 10 | 60 |
| P3 während der Implementierung | 103 | 9 | 3 | 109 |
| P4 später | 172 | 91 | 0 | 263 |

Von P4 betreffen 74 die Betriebsfreigabe und 189 nur die tatsächliche Übernahme. Die Priorität bezeichnet den Zeitpunkt des benötigten Nachweises. Sie bestimmt keinen Befundschweregrad. 324 + 151 = 475 Eingänge. Vier alte und elf neue PASS sowie drei neue FINDING-Vorschläge. 52 Schlüssel mit neuer Probe oder Kontext, davon 34 weiterhin offen.

## Was Davide entscheiden muss

Die Nummern bezeichnen offene Fragen. Die folgenden Regeln sind Empfehlungen. Eine konkrete Plattform oder die Stilllegung eines Bausteins ist nicht beschlossen.

1. **D1 · Wer darf nach einer Unterbrechung erneut handeln?** Für Nachricht, Freigabe, Reparatur und Image-Push jeweils bestimmen, ob eine doppelte Wirkung zulässig ist und wer einen unbekannten Ausgang auflöst. Empfehlung für nicht wiederholbare Wirkungen ist ein dauerhafter Versuch mit Rücklesung beim Empfänger. Fehlt die Bestätigung, bleibt der Versuch gesperrt. Prozessende und fachliche Quittung getrennt prüfen.
2. **D2 · Welche Arbeit erfordert Trennung und welche Identität darf welches Ziel wählen?** Rollen für Auftrag, Codeausführung, Provider und Operator sowie erlaubte Ziele festlegen. Vertrauenswürdige Datenprüfungen lokal halten, ausführbaren Fremdcode nur in nachgewiesen getrennter Umgebung zulassen. Agent-Authentifizierung bleibt offen. Die Eignung temporärer Kubernetes Jobs hängt auch davon ab, wie ihnen eine auftragsgebundene Identität zugeteilt und wieder entzogen wird.
3. **D3 · Welcher Zustand muss einen Ausfall überleben?** Umfang der Demo, Verbindlichkeit von Freigaben und tolerierbaren Datenverlust festlegen. DB, Objektverweise und Auswahlrevision gemeinsam prüfen. Eine abgebrochene Sicherung darf den letzten vollständigen Stand nicht verdrängen. Ein lokaler Dateitest klärt weder Volume-Besitz noch die Rücklesung durch Nova.
4. **D4 · Was zählt als fachlicher Beleg und wer darf Diagnosen lesen?** Empfänger, Pflichtfelder, erlaubte Inhalte und Verlusttoleranz je Ereignis festlegen. Empfehlung für jeden Versuch sind Graph-, Modul-, Test- und Artefaktrevision, Ursache, Frist, Prozessende, Bereinigungsstatus und fachlicher Endzustand. B5 und B7 zeigen, warum eine einzelne Fehlermeldung als Grundlage für Wiederholung und Betriebsstatistik nicht reicht.
5. **D5 · Wann entsteht ein neuer Ausführungsstand?** Änderungen am Graphen während eines Auftrags erlauben oder erst ab dem nächsten Lauf wirksam machen. Bei Zulassung eine neue unveränderliche Revision mit Elternbezug erzeugen, betroffene Nachfolger neu bewerten und frühere Abnahmen erhalten. Unveränderte Schritte nur bei identischen Eingaben, Werkzeugen und Verträgen wiederverwenden. N02 prüft Ordnung. V2 zeigt abweichende Beobachtungen trotz gleicher Lease. Beides lässt die Gültigkeit alter Resultate offen. Serielle Publikation und parallele Berechnung getrennt entscheiden.
6. **D6 · Wer definiert, ändert und bestätigt die Abnahme?** Bestimmen, welche Tests unabhängig von der Implementierung entstehen müssen und wer eine Änderung der Erwartungen freigeben darf. Testplan, erwartete Ergebnisse und Testdaten vor dem Lauf versionieren. Wiederholung mit eingefrorenen Eingaben und Werkzeugen ohne erneuten Modellaufruf ermöglichen. Eine neue Modellantwort oder Beobachtung erhält einen eigenen Stand. P1 betrifft konkret die wirksame Freigaberolle. Die Unabhängigkeit der Testentwicklung ist eine zusätzliche fachliche Anforderung, aus App-Rechten allein nicht ableitbar.

D5 ergänzt D1 um die Frage, ob dieselbe Arbeit überhaupt noch vorliegt. D6 ergänzt D2 um die fachliche Hoheit über das Prüforakel. S7 J10–J13 und U10 verbinden Modulübergabe, Freigabe und Auswahl. Die dortigen Legacy-Kandidaten L10–L12 sind Prüfaufträge. Fehlende heutige Nutzung belegt keine Entbehrlichkeit.

| Entscheidung | P1 | Offene Schlüssel mit Einzelabnahme in results.csv |
|---|---:|---|
| D1 | 7 | A05-P005/K06, A07-P005/K08, A16-P002/K06, A16-P002/K11, A20-P004/K08, A09-P006/K06, A13-P004/K06 |
| D2 | 9 | A04-P012/K08, A05-P005/K08, A08-P003/K08, A16-P001/K08, A16-P004/K08, A09-P012/K08, A12-P004/K08, A12-P005/K08, A13-P014/K08 |
| D3 | 4 | A15-P017/K06, A15-P018/K06, A20-P015/K11, A21-P118/K06 |
| D4 | 2 | A03-P003/K08, A17-P008/K08 |
| D5 | 2 | A09-P012/K09, A13-P015/K06 |
| D6 | 1 | A21-P002/K08 |

## Technische Ergebnisse und Grenzen der Übernahme

[Quellen und Reproduktion](replay-r4.md) · [Planung und CI](node-r4.md) · [Engineering und Provider](linux-r4.md)

- **Journal und Wiederanlauf.** E1–E3 schliessen A11-P012, A12-P012 und A14-P009 jeweils K06. Gleiche Attempt-ID, echte Persistenz und beobachtbare Quittung sind Teil des Aufbaus. Die direkten Aufrufe L01 und L03 hatten diese Garantie nicht. Als Kandidaten die Journalmechanik und die Unterbrechungstests erhalten. L02 lässt die Auswahl des Lighthouse-Belegs offen. V1 mit temporärem Dateisystem ersetzt kein erneutes Einhängen eines Volumes.
- **Start und Ende.** B1 bestätigt Import und Start in A12-P002 K03/K10. Drei von sechs unmittelbaren Signalen nach ready führten zum Signalende. Den bestehenden K06-Befund bei der Übernahme berücksichtigen. B2 bestätigt A14-P007 K06/K12, B3 A12-P009 K10 und A04-P015 K10/K11, B4 A04-P011 K06/K10 einschliesslich SIGKILL und zwei Autoren. B8 bestätigt A14-P005 K09/K12 mit neun Originaltests und vier protokollierten Abbrüchen. Prozessgruppenprüfungen übernehmen, ihre Voraussetzungen an procfs und Signalrechte explizit machen. Keine pauschale Freigabe für beliebige Hosts.
- **Ergebnisqualität.** B6 bestätigt A13-P009 K08 am Launcher mit JUnit, zwei Fällen, Pfadgegenprobe und Prozessende. Die RSS-Grenze bleibt offen. Für jede negative Kontrolle prüfen, dass die Mutation den Eingang tatsächlich verändert und die erwartete Ablehnung auslöst. Pflichtprofile und übersprungene Fälle gesondert ausweisen. Eine vollständige Drei-Browser-Abnahme braucht die vorgesehene Deployment-Fixture.
- **Zwei neue Abweichungen.** A12-P005 K04, B5 meldet bei 1025 Bytes und 1024 Bytes Limit nach 28 ms Timeout trotz 400 ms Frist. In zwei weiteren Fällen erfolgt die Rückgabe vor Close. A12-P007 K09, B7 meldet bei 50 und 150 ms CANCELLED mit TIMEOUT als Ursache. Gemeinsame Prozesssteuerung prüfen, Fehlerursachen und fachliche Entscheidung getrennt halten. Beide Fälle als Regressionen sichern.
- **Release und Auswahl.** S8 A21-P016 K06 von BLOCKED auf FINDING wird durch G1 gestützt. Der Git-Index enthält sieben der acht geplanten Änderungen. Bekannte Ursache, kein dritter eigenständiger Defekt. Ein einziger versionierter Satz aus Quellbaum, Image, Code, Rollen und Auswahl sollte vor Veröffentlichung gegen den echten Index geprüft werden. K02 zur CPU-Exportregel bleibt offen. G2 prüft 21 Vergleichsstände, davon nur einer mit passender Auswahl. Die übrigen 20 brauchen bei Übernahme eigene Restore-Belege. S8 A21-P008 K10 von PASS auf FINDING ist durch G3 gestützt und bleibt ausserhalb der 506. Keine historische Bewertung überschrieben.
- **Kosten.** N02 und N03 liefern für Ressourcenfragen nur Kontext. Weder 87 synthetische Prüfungen noch gültige Reihenfolgen belegen Runnerkosten oder die nötige Aufbewahrung. N01 ersetzt keine Empfängerquittung. Kein historischer Lasttest und keine erfundene Leistungsgrenze.

## Minimaler künftiger Prüfaufbau

Zuerst Rollen, Vergleichsprofile und synthetische Endzustände festlegen. Vorhandene Werkzeuge auf Nova und Buster genügen für kleine Replay-, Browser- und Renderproben. Für kontrollierte Signale und gleichzeitige Autoren reicht als nächster Schritt ein isolierter Linux-Worker mit privatem temporärem Speicher, lokaler Gegenstelle und messbaren Prozessgrenzen. Dort auch den Builder betreiben. Container erst für Image- und Browserfragen ergänzen. Für D3 und D4 zeitweise PostgreSQL, Objektablage und Redis mit Testdaten zuschalten. Vorhandene bereinigte Freigabebelege können eigene Plattformläufe ersparen.

Ein separater Testnamespace mit temporären Jobs lohnt sich erst, wenn echte Controller, exklusiver Volume-Zugriff oder eine gewählte Identitätsbindung die Frage bestimmen. Ein lokaler Zähladapter ist für Replay günstiger, kann Plattformrechte aber nicht belegen. Keine Infrastruktur eingerichtet. Schätzungen in Personentagen je Einzelprüfung stehen im Register. Gemeinsamen Aufbau nur einmal ansetzen. Die Gruppen zählen jeweils die erste Voraussetzung, weitere Abhängigkeiten stehen in der Einzelzeile.

| Gruppe | P1 | P2 | P3 | P4 | Primäre Voraussetzung |
|---|---:|---:|---:|---:|---|
| HOST | 11 | 15 | 12 | 7 | Auftragsrollen, quittierender Empfänger und freigegebene Zielbelege |
| POOLTEST | 4 | 6 | 16 | 8 | Eigener Linux-Worker mit procfs, delegierten Grenzen und zwei Testidentitäten |
| PG | 2 | 5 | 10 | 5 | PostgreSQL mit D-Erweiterungen und privater Objektablage |
| STREAM | 2 | 1 | 10 | 0 | Redis und getrennte Leser synthetischer Streams |
| LAB | 5 | 3 | 12 | 73 | Wegwerfziel mit Controller, Volume oder Testregistry je Frage |
| BUILD | 1 | 23 | 21 | 143 | Linux-Builder mit fixierten Werkzeugen und vergleichbaren Laufprofilen |
| LOCAL | 0 | 1 | 10 | 7 | Temporäre Dateien, Journal und lokaler Zähladapter |
| CONTAINER | 0 | 5 | 10 | 11 | Separates Image mit Launcher und Browsern |
| CHOICE | 0 | 1 | 8 | 4 | Freigegebene Ziele, Vergleichsbestände und Aufbewahrungsentscheid |
| RUN | 0 | 0 | 0 | 5 | Autorisierte Betriebsdaten des gewählten Ziels |

**Leseschlüssel.** In pins.json ergänzt round4 die historischen Pins. blocked.csv enthält den ursprünglichen Wortlaut. In results.csv gelten proposal und reference aktuell. r3_proposal und r3_reference frieren den vorherigen Stand der 355 Schlüssel ein. r3_function bis r3_decision führen die Methode für neue Schlüssel fort. r3_rebuild liefert die fallbezogene Begründung, r3_requirement und r3_acceptance den minimalen Prüfaufbau und Sollzustand. VERIFY bedeutet mögliche Übernahme unter Nachweisvorbehalt. Eine Entscheidungsnummer unterhalb P1 beschreibt nur einen Bezug. r4_evidence nennt auch Teilbelege. R4-N liegt im Planungsbericht, R4-L im Engineeringbericht, die übrigen in replay-r4.md. Die vollständige unabhängige Kontrolle ist in status.json verzeichnet. Die vormals unbestätigte temporäre Windows-Kopie aus Runde 3 wurde in Runde 4 kontrolliert entfernt.

---

## Archiv · Zahlen und Aussagen ab hier gelten zum jeweiligen früheren Abschluss

# S6 · Runde 3 · Vor dem Neubau

**Vier Entscheidungen bestimmen, welche Architektur tragfähig ist.** Wer darf nach einer Unterbrechung weiterarbeiten? Welche Arbeit braucht eine eigene Laufzeit und wer darf sie auslösen? Was muss gemeinsam wiederherstellbar sein? Welche Ereignisse dienen der Diagnose und welche bestätigen eine Wirkung? Für diese Fragen fehlen 15 Nachweise. Die übrigen 311 Eingangskriterien verhindern für sich genommen keinen Architekturentwurf.

Stand D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`. [S6 vor dieser Runde](https://github.com/datrab/kubeclaw/tree/8036044fd01cf08961d95aea6ed2e590e6ea1992/docs/audit/phase2/parallel/S6/) · [S7](https://github.com/datrab/kubeclaw/tree/38c09569b521a1a6517f062988e5d90e1ed08fd0/docs/audit/phase2/parallel/S7/) · [S8](https://github.com/datrab/kubeclaw/tree/3f80da81e5ca3ce3a7839e213479c75d0d1fa7b7/docs/audit/phase2/parallel/S8/). S7 und S8 beim Registerabschluss unverändert. Grundlage bleiben die ursprünglichen Berichtspins in [pins.json](pins.json). Nur A03–A08 und A15–A20. Keine Kundenmigration unterstellt. Sämtliche Empfehlungen sind vorläufig.

## Bestand und Qualität

[Einzelentscheidungen in results.csv](results.csv) · [Originalinventar](blocked.csv) · [Bilanz und unabhängiges Urteil](status.json)

| Prüfzeitpunkt | Priorität | Eingang | Mit neuem Versuch oder Kontextbeleg | Noch offen |
|---|---|---:|---:|---:|
| Vor Architekturentscheidung | P1 | 15 | 14 | 15 |
| Vor Wiederverwendung | P2 | 36 | 32 | 34 |
| Während der Implementierung | P3 | 103 | 8 | 103 |
| Vor Betriebsfreigabe | P4 | 69 | 0 | 69 |
| Nur bei tatsächlicher Übernahme erforderlich | P4 | 103 | 1 | 103 |
| Gesamt | | 326 | 55 | 324 |

355 eindeutige Originalschlüssel. 29 frühere Vorschläge unverändert. Neu zwei PASS, kein neues FINDING oder N/A. Gesamt 23 PASS, 8 FINDING, 324 BLOCKED. 139 Pakete mit Eingangskriterien in Runde 3. Weiterhin 33 Ursprungsgruppen. Von den offenen Positionen entfallen nach ursprünglicher Einordnung 169 auf Umgebung, 120 auf isolierte Integration, 28 auf Zielprofile, fünf auf Betrieb und zwei auf Vergleichsdaten. Die Primärvoraussetzung für den nächsten Schritt kann davon abweichen. 271 ohne neuen Lauf. Kein Anspruch auf Vollqualifikation. Ein Versuch kann mehrere Kriterien berühren. Beispielsweise liefern N1 und N4 nur Kontext für Identität und Rechte, N12 für den P4-Export. Auch ein grüner Test kann die falsche Frage beantworten.

- [N2](linux-r3.md) A07-P002/K10, AC2-A. Beide Originaltests, Typprüfung, Wiederöffnung, Sequenz und Konflikt am Pin. Testbarkeit der Speicheroperation belegt. Keine Hostautorität abgeleitet.
- [N12](linux-r3.md) A20-P006/K10, AC2006-D. Fünf Dateien mit 15/15 Node-Fällen und separater Controller-Lauf mit 75/75 Top-Level-Fällen. Kein Skip. Registry-HTTPS, fünf Envoy-Verbraucher, Gegenfälle und Lifecycle erreicht. Keine native Cluster-Abnahme. Frühere Findings des Pakets bleiben bestehen.
- [C01–C03](contract-r3.md) 283 Messläufe und zwei Originalprüfungen durch den Architekturagenten. [I01–I06](integration-r3.md) elf Kriterien durch den Integrationsagenten, inklusive Abbruch nach zwei konkret nachgewiesenen Reservierungen. [N1–N13](linux-r3.md) eigene Linux-, Browser-, Go- und Helm-Versuche. Der dritte Agent prüfte gruppenweise und übernimmt die Schlusskontrolle. Frühere Bewertungen werden ausschliesslich als Vorschläge fortgeschrieben.
- Nova und Buster über Ops-MCP, je Aufruf maximal 27 Sekunden konfiguriert. Beide eigenen Pfade nach Prüfung des physischen Verzeichnisses entfernt und Abwesenheit bestätigt. Beim Windows-Verzeichnis tmp-r3-contract fiel die Verbindung während der Bereinigung aus. Löschung unbestätigt. Bericht am GitHub-Commit c12c2e4b gesichert. Keine bereitgestellte Infrastruktur, produktiven Daten oder Lastläufe.

## Welche Entscheidung braucht welchen Nachweis?

**D1 · Besitz und Wiederholung.** Empfehlung für Davide ist eine dauerhafte Versuchs-ID mit gebundenem Eingabestand. Eine unklare externe Wirkung bleibt sichtbar, bis der Empfänger sie bestätigt oder ein Betreiber entscheidet. Zuerst festlegen, bei welchen Aktionen eine doppelte Wirkung fachlich zulässig wäre. N1 konnte den Versuch nach zwei Unterbrechungen identifizieren und eine Abweichung ablehnen. I05 erreichte mit lokaler Quittung GET, POST, GET und ohne Quittungsdienst nur einen POST mit anschliessend ungeklärtem Zustand. Beides reicht nicht für die reale Ende-zu-Ende-Zusage. N7 rendert drei Repliken mit denselben Claims. Ein Job allein regelt weder den Besitz der Daten noch die Quittung des Empfängers. S7 J02–J07 und J10–J13 verlangen zudem einen eindeutigen Bezug zu Modulstand, Integration und Abnahme.

**D2 · Ausführung und Rollen.** Festlegen, welche Aufträge fremden Code ausführen, welche Rolle freigibt und welcher Empfänger erlaubt ist. Für reine Datenprüfungen genügt möglicherweise ein lokaler Aufruf. Für fremden Code zuerst die Trennung vom steuernden Dienst nachweisen. N5 erreichte auf Node 24 genau einen erlaubten POST, bei falschem Ziel einen zusätzlichen Wait ohne POST und bei falschem Aussteller keinen weiteren Wait. Auf Node 26 brach der Registrierungsweg beim Import ab. Vor einer Übernahme müssen Zielprüfung und Behandlung angelegter Wartezustände zusammenpassen. Aus S7 J05/J09 folgt die Trennung von Startberechtigung und fachlicher Ergebnisprüfung.

**D3 · Dauerhafte Produktentscheidung.** Klären, ob eine Demo-Freigabe zum Kern gehört, welche Daten nach einem Ausfall erneut verfügbar sein müssen und welche Stelle den verbindlichen Bescheid hält. N6 liefert eine Rücklesung ohne erneute Mutation mit einem SQLite-Testdouble. N8 erkennt fehlende und defekte Objekte. N12 bestätigt TS-Vektoren in Go und die Wiederholung nach unklarer Antwort an einer Test-API. Eine gemeinsame Wiederherstellung von PostgreSQL und Objekten sowie die echte Nova-Rücklesung bleiben offen. Falls keine Live-Demo benötigt wird, die historische Lease-Integration nur für konkrete Übernahme prüfen. S7 P07/P10/P13.

**D4 · Ereigniszweck.** Davide muss Empfänger, erlaubte Felder und Verlusttoleranz pro Ereignisart festlegen. N4 sah pro Prozess einen XADD-Aufruf für denselben Hook. Damit ist eine dauerhafte Deduplizierung durch den Observer allein unbelegt. Der Recording-Client sagt nichts über gespeicherte Duplikate aus. S7 U04 und die bestehende fehlerhafte Erfolgsmeldung bei leerem Fehlertext sprechen dafür, Zustellquittungen separat zu prüfen. Ein eingeschränkter Betriebsstrom soll ohne private Rohinhalte auskommen. Nur wenn ein Strom fachliche Entscheidungen auslöst, sind dauerhafte Wiederholung und Empfängerabgleich dort zwingend.

Die folgenden 15 Zeilen sind eine Lesesicht auf results.csv. Die Hürde gilt für die jeweilige Architekturannahme. Eine ausdrücklich enger gewählte Funktion kann die Entscheidung verändern. Die historische Blockade bleibt dokumentiert.

| Entscheidung | Paket/K | Messbarer Nachweis | Ohne Nachweis |
|---|---|---|---|
| D1 | A05-P005/K06 | Nach Unterbrechung zwischen Reservierung, Spawn und Archiv genau ein Besitzer, keine parallele Wirkung, Abschluss erst nach leerer Gruppe | Ungeklärte Versuche sperren und vor Retry abgleichen |
| D1 | A07-P005/K08 | Im Originaljournal genau eine zusätzliche Reparatur bei identischer Freigabe, null bei falschem Aussteller oder veraltetem Ledger, auch nach Neustart | Automatische Wiederfreigabe bis zur eindeutigen Bindung aussetzen |
| D1 | A16-P002/K06 | Observer nach Senden vor Empfang der Antwort neu öffnen, kein zweiter POST ohne Statusabgleich und kein erledigter Checkpoint bei unklarer Wirkung | Unklare Wirkung als eigenen Zustand persistieren |
| D1 | A16-P002/K11 | Unabhängiger Testempfänger zählt genau eine Wirkung pro ID, Statusabfrage liefert denselben Digest, geänderte Nutzlast wird abgewiesen | Keine Zusage einmaliger Wirkung über die Prozessgrenze |
| D1 | A20-P004/K08 | Zwei gleichzeitig zugelassene Testinstanzen schreiben getrennt oder nur der aktuelle Besitzer kann schreiben, alter Besitzer nach Wechsel wirkungslos | Gemeinsame Volumes nicht als Schreibsperre behandeln |
| D2 | A04-P012/K08 | Im eigenen delegierten Pool liegt das Kind vor Arbeitsbeginn in der zugewiesenen Gruppe, ohne Zuweisung starten null Operationen | Kein fremder Code im Prozess des Controllers |
| D2 | A05-P005/K08 | Passende Testidentität startet genau einen Prozess, abweichende Zuordnung keinen, Endzähler und Beleg betreffen denselben Versuch | Den nativen Launcher nicht als Isolation voraussetzen |
| D2 | A08-P003/K08 | Auf dem Pin führt eine gültige Anfrage zu einem POST mit vorangehendem Wait, ein fremdes Ziel oder ein falscher Issuer zu null weiteren POSTs | Betroffenen Registrierungspfad nicht als wirksame Rollengrenze übernehmen |
| D2 | A16-P001/K08 | Mit zwei echten Testrollen dieselbe Zielmatrix am Adapter prüfen, genau eine erlaubte Zustellung und null Zustellungen an gesperrte Ziele | Zielauswahl zentral prüfen und keine freie Weiterleitung zulassen |
| D2 | A16-P004/K08 | Je zwei Rollen und Ziele über das Gateway, je erlaubtem Fall eine Quittung mit Run und Versuch, sonst keine Wirkung | Dispatcher nur für explizite Rollen und Ziele vorsehen |
| D3 | A15-P017/K06 | In leerer Testdatenbank werden alle referenzierten Objekte mit richtigem Digest gelesen, eine fehlende Referenz verhindert Freigabe | Keinen gemeinsamen Wiederherstellungspunkt für getrennte Speicher versprechen |
| D3 | A15-P018/K06 | Nach persistierter Wirkung und verlorener Antwort im realen Store genau ein applied, derselbe Beleg bei Replay und Ablehnung eines widersprechenden Bescheids | pending sichtbar lassen und keinen Ersatzbescheid erzeugen |
| D3 | A20-P015/K11 | Antwort nach dauerhaftem Patch verlieren, danach identische Lease-UID, Generation und Entscheidung bei Nova lesen, genau ein Patch und eine Quittung | Keine automatische erneute Mutation ohne Rücklesung |
| D4 | A03-P003/K08 | Zwei synthetische Leser erhalten je Stream nur die freigegebenen Felder, null private Treffer im eingeschränkten Profil | Rohdaten nicht in einen gemeinsam lesbaren Ereignisvertrag aufnehmen |
| D4 | A17-P008/K08 | Im Testgateway kommt der synthetische Marker nur beim berechtigten Rohdatenleser an, nicht beim Diagnoseprofil oder nach Entzug | Rohdaten standardmässig aus dem Betriebsstrom heraushalten |

## Was lässt sich mitnehmen?

1. **Als Prüfbasis übernehmen.** Referenzvektoren, Wiederöffnungsfälle, Grenzwerte aus Verträgen sowie die Gegenfälle zu Quittung und Ablehnung. Für dieselben kanonischen Bytes mit 10000 Einträgen mass N13 815,664 ms in Node und 12,149 ms in Go. Beide verweigerten 10001. Die Einzelwerte enthalten unterschiedliche Initialisierungskosten. Erst einen typischen Auftrag, einen Grenzfall, Parallelität und Zeit-/Speicherbudget festlegen. Daraus folgt noch keine Sprachentscheidung.
2. **Gezielt verbessern.** Zustandsadapter und Controller-Tests haben nun positive Testbarkeitsbelege. Schema-Leser, Speicheradapter und die begrenzte Vorschau bleiben Kandidaten. N11 sah Verbindungsende vor Abbau in beiden Ablehnungsfällen. Ohne RSS, reale Empfängerbytes und vereinbarte Frist ist die Kostenfrage offen. S8 zeigt in A15-P013 eine Veränderung von 390 auf 17 bei gemeinsam genutztem Zustand und in A15-P006/K07 eine unklare Diagnose bei gebrochener Seitengrösse. Gemeinsame Module deshalb mit wechselnden Projekten in demselben Prozess prüfen.
3. **Verhalten neu spezifizieren.** Für Wiederholungen, Rechte und Reparaturfreigaben je eine fachliche Entscheidungsstelle vorsehen. Getrennte Implementierungen nur bei messbarem Nutzen. S7 U10 zeigt den fehlenden Rückweg für runtime-code.json. Eine bestandene Einzelprüfung ersetzt die Kontrolle des tatsächlich übergebenen Stands nicht. Leere Pflichtprüfungen, ein falscher Versuch und ein veralteter Integrationsstand müssen im späteren Abnahmekorpus scheitern.
4. **Entfernung erst nach Verbraucherprüfung.** Historische Helm-Buildpfade, doppelte Rollenlisten, Host-Pools und Kompatibilitätsadapter sind Kandidaten zur Vereinfachung. Vorher Export, Verbraucher und Ersatzwirkung nachweisen. Weder ein ungenutzter Testpfad noch die fehlende Kundenbasis allein rechtfertigen REMOVE. Für P3 die relevante Fachregel während der Umsetzung prüfen. Historische Image-, Overlay- und Leistungsqualifikation der P4 erst nach Variantenwahl.

## Kleinste sinnvolle Testumgebung

**Zuerst D1–D4 entscheiden.** Danach einen wegwerfbaren Linux-Arbeitsbereich ausserhalb des AX41 mit begrenzten Containern, Loopback und freigegebenem Paketcache vorsehen. Dort die notwendigen Empfänger und Datenbanken nur für die jeweilige Probe starten. Keine dauerhafte zweite Plattform einplanen. Die folgenden Spannen sind technische Schätzungen in Personentagen für die erste Einrichtung mit verfügbarem Rechner, ohne Beschaffung, Testimplementierung und Wartezeiten. Kleine Standardeinrichtung am unteren Ende, fehlende Testadapter und Versionsbindung am oberen. Kein Messwert und keine Freigabe zum Aufbau.

Jedes verbleibende Kriterium hat genau eine primäre Voraussetzung. Mitnutzung anderer Werkzeuge ist möglich. Die Zähler zeigen Reichweite, keine zugesicherten Abschlüsse.

| Primär | P1 | P2 | P3 | P4 | Was wird benötigt und welche Frage beantwortet es? | Aufbau PT und einfachere Alternative |
|---|---:|---:|---:|---:|---|---|
| HOST | 6 | 3 | 12 | 7 | Originaladapter, gepinnter Host und unabhängiger HTTP-Empfänger mit zwei Rollen. Bleiben Besitzer und Quittung beim Neustart gültig? Für Hubble eigenes CLI/Relay-Paar. | 1–3. I05 und N5 zuerst als lokale Verträge nutzen. |
| POOLTEST | 3 | 4 | 15 | 8 | Delegierte cgroup v2, procfs und Signale für eigene Kinder. Wer begrenzt die Arbeit bis zum letzten Nachfahren? | 1–3. Bereits delegierter CI-Worker vor separater VM. Ein reiner Journaltest reicht nicht. |
| PG | 2 | 5 | 10 | 5 | PostgreSQL mit D-Erweiterungen, leere Datenbank, privater Objektspeicher. Welche Entscheidung und Referenzen bleiben nach Wiederöffnung? | 1–2. N6/N8 und PGlite für den Fachablauf, native Speicherung separat. |
| STREAM | 2 | 0 | 9 | 0 | Redis mit synthetischen Streams und Leserrollen. Sind Betriebsdaten getrennt und welche Duplikate bleiben nach Neustart? | 0,5–1. Recording-Client nur für Aufrufzahl. Erst nach D4. |
| LAB | 2 | 0 | 11 | 30 | Testnamespace mit API, Controller und Wegwerf-Volumes. Wer schreibt nach Besitzerwechsel und was liest Nova zurück? | 2–4 bei vorhandenem Testcluster. Zunächst lokale Test-API N12. Namespace allein isoliert keine Hosteffekte. |
| BUILD | 0 | 19 | 21 | 97 | Linux-Builder mit D-Locks, Go-Cache, Node-Pin, Helm und messbarer Prozessgrenze. Wie teuer sind Validierung und Journal? Ist der Build wiederholbar? | 0,5–2. Einzelvergleiche auf Nova/Buster, keine Last dort. |
| CONTAINER | 0 | 3 | 9 | 11 | Lokaler Container mit Browser, eigenem Supervisor und Prozessmessung. Enden Browser und Kinder nach Abbruch? | 0,5–1. Playwright auf Buster für einzelne Interaktionen wie N11. |
| LOCAL | 0 | 0 | 9 | 7 | Temporäre Kopie mit Testdateien für Grenzen, Imports und Artefakte | 0,25–0,5. Vorhandene Werkzeuge weiterverwenden. |
| CHOICE | 0 | 0 | 7 | 2 | Vergleichskorpus, Verbraucher und aufzubewahrende Zustände bestimmen | 0,5–1. Synthetische Alt-/Neufälle statt kompletter Migration. |
| RUN | 0 | 0 | 0 | 5 | Freigegebener Betriebsnachweis erst für das gewählte Ziel | 0,5–2 für Auswertung vorhandener Daten. Ohne Daten offen lassen. |
| Summe | 15 | 34 | 103 | 172 | 324 Restfragen | Nicht als Projektplan addieren. |

**Alternativen mit Überschneidung.** Nova/Buster lieferten in dieser Runde Bezüge zu 12 P1, 26 P2 und 5 P3, darunter beide neuen PASS. Diese Werkzeuge zuerst für kleine Kontrollläufe einsetzen. Temporäre Kubernetes Jobs können später die BUILD- und CONTAINER-Proben ausführen (0/22/30 P1/P2/P3 als rechnerisches Maximum bei passenden Images und Messrechten, zusätzlicher Aufwand 1–2 PT für Vorlage, Ergebnisübernahme und Bereinigung). Für die LAB-Gruppe benötigt auch ein Job API, Rollen und gegebenenfalls Speicher. Ein Job an sich schliesst kein zusätzliches Kriterium. Ein separater Worker ist erst für POOLTEST sinnvoll, wenn ein vorhandener Runner die nötige Delegation nicht bietet. Den AX41 dafür nicht umkonfigurieren.

**Bewusste Grenzen der technischen Durchführung.** Unter den 51 P1/P2 hatten fünf keinen neuen Lauf. A04-P012/K08 benötigt den delegierten Unterbaum vor dem ersten Start. A15-P009 und P027 jeweils K09 benötigen Retentionsfenster, Prozessmessung und freigegebenes Profil ausserhalb des Produktionshosts. A15-P022/K10 benötigt die vollständige persistente Projekt-API. A18-P020/K03 benötigt die isolierte Registrierung mit gepinntem OpenClaw. Die Ergänzungen N1, N4 und N5 ersetzen fehlende Host- oder Leserrechte nicht. Keine Wiederholung einer zeitüberschrittenen Ops-Ausführung. Keine historischen Lastproben als Ersatz für ein Zielprofil.

## Register lesen und weiterverwenden

- package und criterion bilden den Schlüssel. function benennt die Komponente, source und evidence_commit den Originalbericht. original_gap, required_evidence, verification_scope und die bisherigen AC bleiben verbindlich. r2_proposal und r2_reference frieren den vorherigen Vorschlag ein. proposal und reference zeigen den aktuellen Vorschlag. Ältere Aktivitäts- und Versuchsangaben gelten für ihre jeweilige Runde.
- r3_function, r3_case, r3_question, r3_rebuild und r3_why zusammen lesen. Der Fall ist die vorgeschlagene Eingabe für die Restprüfung. Tatsächliche neue Versuche nur gemäss r3_evidence und zugehörigem Bericht. r3_acceptance ergänzt die Originalanforderung. Bei fehlender Zielvorgabe weder Grenzwert erfinden noch PASS vergeben. r3_without beschreibt die Konsequenz, solange die Entscheidung auf den fehlenden Beleg angewiesen ist.
- r3_provisional betrifft die Funktion im jeweiligen Paket. IMPROVE bezeichnet einen Kandidaten, REFACTOR eine zu erhaltende Fachregel mit anzupassendem Aufbau, VERIFY eine noch offene Variantenwahl. Kein Pauschalurteil für alle Dateien. r3_priority ist unabhängig vom Finding-Schweregrad. r3_when bezeichnet den spätesten fachlichen Prüfzeitpunkt auch für die beiden inzwischen belegten Fälle. r3_effort_pt schätzt die einzelne Gegenprobe bei vorhandener Umgebung. Gruppenproben nicht mehrfach veranschlagen.
- r3_s7 verweist zeilengenau auf abdeckung.csv und nachweise.csv am S7-Pin. Analogie bezeichnet die S6-Einordnung zu J in architektur.md, P in uebergaben.md, U/D in ursachen.md und L in legacy.md. Keine Behauptung eines direkten S7-Findings. Die lokalen Entscheidungen D1–D4 sind unabhängig von S7-D01 bis D10. r3_s8 verweist auf integrity.csv, Spalte K01_to_K12 mit B an der K-Position. Alle 326 stimmen am jeweiligen Belegcommit überein. Kein unmittelbarer K-Treffer in den Änderungsvorschlägen von S8. Die Integritätsprüfung bestätigt die Zuordnung und trifft kein neues technisches Urteil.
- Für Folgephasen zuerst pro Entscheidung einen fachlichen Verantwortlichen, zulässige Verluste und messbare Gegenfälle festlegen. Danach einen vertikalen Beispielauftrag von Eingang über Wirkung bis Rücklesung spezifizieren. Erst nach Wahl eines Kandidaten dessen P2 vor Übernahme schliessen. Die P3-Fälle in die Implementierungstests übernehmen. Keine Folgephase gestartet.

---

# Archiv · Unveränderter Bericht bis zum Ende der Runde 2

Die nachfolgenden Zahlen und offenen Versuche beziehen sich auf den damaligen Stand. Für spätere Änderungen gelten die obige Bilanz und die aktuellen Spalten in results.csv.

# S6 · Technische Nachverifikation · Runde 2

**Teillieferung.** Von 344 offenen Kriterien erhalten 18 einen technisch begründeten Änderungsvorschlag. 326 bleiben offen. Kein Freigabeentscheid. Die Originalstränge sind unverändert.

Produkt D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`, Auditbasis `7c07daa1c9af1c3225fdb651c5def62c90726156`, [Runde 1](https://github.com/datrab/kubeclaw/tree/90e71b095ebdc1662c2df5738ce7a73b447ddb51/docs/audit/phase2/parallel/S6/). Aus [pins.json](pins.json) gelten die ursprünglichen fünf Quellstände und die individuellen Belegcommits. Ausschliesslich die damaligen CROSS_CHECKED-Pakete A03–A08 und A15–A20. Keine Erweiterung auf A09 oder A21.

| Stand | PASS | FINDING | BLOCKED | N/A |
|---|---:|---:|---:|---:|
| Originalbestand | 0 | 0 | 355 | 0 |
| Nach Runde 1 | 6 | 5 | 344 | 0 |
| Nur die 344 aus Runde 2 | 15 | 3 | 326 | 0 |
| Vorschläge insgesamt | 21 | 8 | 326 | 0 |

FINDING zählt beantwortete Kriterien. Zwei davon betreffen denselben bekannten Fehler S5-A03-P028-F03. Der Dateijournalfall reproduziert S1-A17-P014-F01. Kein neuer unabhängiger Produktfehler als eigener S6-Befund. S6-B01 ist eine Beobachtung zur Erweiterung ausserhalb des vorgesehenen Feldes. Für kein Kriterium rechtfertigt eine fehlende Laufumgebung N/A. Rollenrechte, Endzustände und Betriebskosten bleiben auch bei reinen Konfigurationspaketen für den jeweiligen Verbraucher relevant.

### Was tatsächlich geprüft wurde

Alle 344 Positionen in 142 Paketen wurden technisch eingeordnet. Für 125 Positionen sind zusätzliche Versuche, Messungen oder Gruppenbelege zugeordnet. Das ist keine Zahl bestandener Tests. Für 219 Positionen reicht die neue Prüfung nur bis zur D-Objektidentität und gegebenenfalls Syntax sowie zur Bewertung der Voraussetzungen. Es gibt dort keinen neuen Verhaltenstest. Für verbleibende Fragen ist die Ausschöpfung aller lokal möglichen Varianten nicht nachgewiesen. Keine Aussage, dass alle 326 unvermeidbar sind.

- [Umgebung, Objektprüfung und Einzelversuche](verification-r2.md) R2-E/D/V/O/O2/P5/H4/U. 787 Git-Objekte, davon 643 zusätzlich geparst. AF_UNIX-Listenerverlust bestätigt. Ein Vorabversuch zur Rollenzuordnung im Browser reichte nicht aus. Die Nachprüfung trennt zwei Projekte.
- [Laufzeit](runtime-r2.md) mit echten TTL-Grenzen und Hubble-Leser. [Linux und Helm](helm-r2.md) R2-H1 bis H3. Zehn externe Renderings, 20 ausgewählte Objekte, 30 reguläre und vier Init-Container, 15/15 Node-Fälle. Konfigurationspublikation 3/4 wegen kill EACCES.
- [Browser](browser-r2.md) R2-P1 bis P4. 17 Engine- und Providerfälle, 37 Studio- und Preview-Fälle unter Node und 36 eigenständige Chromium-Fälle, zusätzliche Fenster-, Projekt-, Stream- und Abbruchproben. Die Gruppen haben teils gemeinsame Testdaten. Messungen beschreiben einzelne Prozesse und keine zugesicherte Kapazität.
- Agent node prüfte [Build und Generatoren](build-r2.md) R2-B01–B08 sowie [Werkzeugmetadaten](toolmeta-r2.md) R2-M01–M05. Unter anderem neun sprachübergreifende Erweiterungsfälle, echte Diagnose bei Modulaustausch und 748 Einträge von sechs Werkzeugen plus 154 von gh. Ausführbare Dateien sind kein Beleg eines eigenen D-Builds.
- Agent linux prüfte [Wiederanlauf](integration-r2.md) R2-I01–I07 und [Speicher](storage-r2.md) R2-S01–S04. 13 Linux-Originalfälle und drei zusätzliche Linux-Gegenproben, lokale SQLite- und Quittungsproben. SQLite und In-Memory-Transport dienen zur Eingrenzung.
- Agent review prüfte die Gruppen unabhängig, wiederholte lokale Proben und beanstandete den anfänglich fehlenden Projektwechsel. Der verbindliche Stand der Schlussprüfung steht in [status.json](status.json). Keine zweite unabhängige Ausführung im Betriebscluster.

### Änderungsvorschläge gegenüber Runde 1

| Paket und Kriterium | Vorschlag | Nachweis | Belegcommit |
|---|---|---|---|
| A03-P016/K11 | FINDING | R2-B02 S5-A03-P028-F03 | [Original](https://github.com/datrab/kubeclaw/blob/35172db571da0169b6f9589049a714d4d71be6e7/docs/audit/phase2/parallel/S1/A03-P016.md) |
| A03-P017/K05 | PASS | R2-B02 | [Original](https://github.com/datrab/kubeclaw/blob/35172db571da0169b6f9589049a714d4d71be6e7/docs/audit/phase2/parallel/S1/A03-P017.md) |
| A03-P017/K11 | FINDING | R2-B02 S5-A03-P028-F03 | [Original](https://github.com/datrab/kubeclaw/blob/35172db571da0169b6f9589049a714d4d71be6e7/docs/audit/phase2/parallel/S1/A03-P017.md) |
| A04-P011/K02 | PASS | runtime-r2.md R2-H3 | [Original](https://github.com/datrab/kubeclaw/blob/f6d23355d29ab25e81c73f79fc5f1cec8154072d/docs/audit/phase2/parallel/S1/A04-P011.md) |
| A04-P011/K05 | PASS | runtime-r2.md R2-H3 | [Original](https://github.com/datrab/kubeclaw/blob/f6d23355d29ab25e81c73f79fc5f1cec8154072d/docs/audit/phase2/parallel/S1/A04-P011.md) |
| A15-P009/K03 | PASS | R2-P1 | [Original](https://github.com/datrab/kubeclaw/blob/bac5a8daadc9877812b48a3e705147d109628e7b/docs/audit/phase2/parallel/S1/A15-P009.md) |
| A15-P009/K08 | PASS | R2-P1 | [Original](https://github.com/datrab/kubeclaw/blob/bac5a8daadc9877812b48a3e705147d109628e7b/docs/audit/phase2/parallel/S1/A15-P009.md) |
| A15-P009/K10 | PASS | R2-P1 | [Original](https://github.com/datrab/kubeclaw/blob/bac5a8daadc9877812b48a3e705147d109628e7b/docs/audit/phase2/parallel/S1/A15-P009.md) |
| A15-P009/K12 | PASS | R2-P1 | [Original](https://github.com/datrab/kubeclaw/blob/bac5a8daadc9877812b48a3e705147d109628e7b/docs/audit/phase2/parallel/S1/A15-P009.md) |
| A15-P022/K08 | PASS | R2-P2 R2-P3 R2-P5 | [Original](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A15-P022.md) |
| A15-P023/K08 | PASS | R2-P2 | [Original](https://github.com/datrab/kubeclaw/blob/414db61509a66d429e8574af53c3899646d3f7ad/docs/audit/phase2/parallel/S2/A15-P023.md) |
| A15-P023/K10 | PASS | R2-P2 R2-P4 | [Original](https://github.com/datrab/kubeclaw/blob/414db61509a66d429e8574af53c3899646d3f7ad/docs/audit/phase2/parallel/S2/A15-P023.md) |
| A17-P008/K10 | PASS | R2-O | [Original](https://github.com/datrab/kubeclaw/blob/f997e2fb5f67aa01a1732a9945b1b38734d92b1e/docs/audit/phase2/parallel/S1/A17-P008.md) |
| A17-P008/K12 | PASS | R2-O | [Original](https://github.com/datrab/kubeclaw/blob/f997e2fb5f67aa01a1732a9945b1b38734d92b1e/docs/audit/phase2/parallel/S1/A17-P008.md) |
| A17-P014/K10 | FINDING | R2-O2 S1-A17-P014-F01 | [Original](https://github.com/datrab/kubeclaw/blob/8f4fdf83c2dbf2d88bf5de0ebb205a90c453d18f/docs/audit/phase2/parallel/S1/A17-P014.md) |
| A18-P011/K07 | PASS | R2-B07 | [Original](https://github.com/datrab/kubeclaw/blob/07dbeacd26c47aa694b10684de6d9f26e56a90ed/docs/audit/phase2/parallel/S1/A18-P011.md) |
| A18-P016/K09 | PASS | runtime-r2.md | [Original](https://github.com/datrab/kubeclaw/blob/1ebf4419f3c0e0a47765988d8321d37cc26c624a/docs/audit/phase2/parallel/S1/A18-P016.md) |
| A20-P028/K11 | PASS | R2-H1/H4 | [Original](https://github.com/datrab/kubeclaw/blob/7a2e699e2d6978056c8015c07a40bb6e8312e7dc/docs/audit/phase2/parallel/S1/A20-P028.md) |

### Bestehende Register

[blocked.csv](blocked.csv) ist die unveränderte Eingangsliste. [results.csv](results.csv) ist die einzige Bewertungsliste. Die ersten zehn Felder bleiben unverändert. proposal und reference sind aktuell, r1_proposal und r1_reference sichern den Vergleich. Leere R2-Felder bedeuten bereits in Runde 1 geklärt. Originalbericht und evidence_commit referenzieren stets das Paket, nicht die spätere Strangspitze.

Die konkrete offene Frage ergibt sich aus r2_question **zusammen mit original_gap**. Letzteres erhält die ursprüngliche AC, Eingabe und fehlende Einzelbeobachtung. Frühere Umgebungsangaben gelten nur historisch. r2_gap und die verlinkten R2-Belege gehen bei aktuellen Versuchen vor. r2_ac bindet den konkreten Prüfschritt an Paket und Kriterium. r2_objects nennt Verfahren und Anzahl aus R2-D, r2_evidence zusätzliche Teilversuche. Keine Umdeutung der 275 früheren Belegprüfungen in funktionale Tests.

### 33 gemeinsame Voraussetzungen für 326 offene Kriterien

Je Kriterium genau eine primäre Voraussetzung. Über r2_related alle Zeilen mit identischem r2_group auswählen und die eigene Zeile ausnehmen. Das sind je Gruppe N−1 weitere Kriterien, nicht automatisch N−1 Auflösungen. Zusätzliche Abhängigkeiten und konkrete Kontrollschritte stehen in original_gap und den Einzelnachweisen. r2_impact bezeichnet eine offene Architekturfrage, keine Empfehlung zum Umbau.

| Klasse | Ursache | Kriterien |
|---|---|---:|
| 1 | Ausführungsumgebung | 170 |
| 2 | Vergleichsdaten | 2 |
| 3 | Fachliches Profil oder Abnahmeziel | 28 |
| 4 | Isolierte Integration | 121 |
| 5 | Autorisierter Betriebsnachweis | 5 |
| 6 | Nicht anwendbar | 0 |

| Gruppe | Primäre Voraussetzung | Klasse | N |
|---|---|---:|---:|
| GOBUILD | Go-Build und Cache | 1 | 60 |
| LAB | Plattform und Controller | 4 | 38 |
| IMAGE | Image und Rollenbundle | 1 | 26 |
| POOL | Prism-Supervisor | 1 | 20 |
| OPSBUILD | Ops-Werkzeugbuild | 1 | 20 |
| NRI | Worker und NRI | 1 | 16 |
| PROC | Linux-Prozessgruppen | 1 | 14 |
| CTRL | Prism Control und migrierte Testdatenbank | 4 | 12 |
| PG | PostgreSQL und Volumes | 4 | 11 |
| OPS | Ops-Testdienst | 4 | 10 |
| CODEX | Codex-Testhost | 1 | 9 |
| SDK | Plugin-Import und Typprüfung | 3 | 8 |
| RETIRE | Retirement und Replays | 4 | 7 |
| JOURNAL | Dateijournal und konkurrierende Autoren | 4 | 6 |
| PRISM | Prism-Baum und Korpus | 3 | 6 |
| ROLE | Operator und Rollen | 4 | 6 |
| REDIS | OpenClaw und Redis | 4 | 6 |
| DEC | Ressourcenentscheidung | 3 | 6 |
| QUEUE | Queue, Stream und Leser | 4 | 5 |
| OPER | Betriebliche Messreihe | 5 | 5 |
| STORAGE | Testvolume und Wiederherstellung | 4 | 5 |
| GATE | Gate und echter Worker | 4 | 4 |
| HOST | OpenClaw-Rollenimage | 4 | 4 |
| MAX | Vertragsgrenzen | 3 | 3 |
| PAIR | Dateipaare und Signale | 1 | 3 |
| WEB | Browserprofil und Speicherziel | 3 | 3 |
| RELAY | Hubble und Relay | 4 | 3 |
| DISPATCH | Scheduler und Adapter | 4 | 2 |
| WAIT | Nova und Prism | 4 | 2 |
| RENDER | Exporte und Controller | 1 | 2 |
| DATA | Kompatibilitätsdaten | 2 | 2 |
| INSTALL | Externe Plugininstallation | 3 | 1 |
| CLI | Nova- und Bundle-Start | 3 | 1 |

### Prioritäten für Davide

1. Isolierter Linux-Builder mit den in D festgelegten Versionen und autorisiertem Zugriff auf vollständige Go-, Python- und npm-Bestände. Zwei leere Buildverzeichnisse mit Cachekontrolle, lokale Images ohne Veröffentlichung. Für Worker separat ein Wegwerfpool mit delegiertem cgroup v2, erlaubten Signalen und NRI. Keine Erweiterung der Rechte laufender Pods.
2. Getrennte Integrationsumgebung mit PostgreSQL gemäss Migrationen, benötigten Erweiterungen, zwei Rollen, Redis, Testvolumes und lokalen Gegenstellen. Für Controllerfragen einen getrennten Testcluster oder vorhandene autorisierte Testprotokolle bereitstellen. Kein Deployment in diesem Auftrag.
3. Für Ressourcenfragen zuerst repräsentative Eingangsgrössen und Parallelität bestimmen. Bereits definierte Byte-, Zeit- und Cachegrenzen bleiben erhalten. Fehlende Abnahmeziele separat entscheiden. 103 offene K09 sind nicht 103 fehlende Zielvorgaben. Für OPER reichen als erster Schritt anonymisierte Zeitreihen mit Versions- und Knotenbezug.
4. Für CODEX, HOST und REDIS isolierte Hostprofile sowie synthetische Rollen bereitstellen. Für DATA Vergleichskorpus für Text-/Hybridfilter und Alt-Schreiber der Migration 016.

### Kontrollstand der Stränge am Ende der Erhebung

- audit/p2-7c07daa1-s1 `bd9f0db00788a98fdf5a0a9c4237721c4069e89c`
- audit/p2-7c07daa1-s2 `dff4e9adf310a3f99cfae3535b35b4dd56d8f439`
- audit/p2-7c07daa1-s3 `06ab608901af8ba85bdf06c1f34876acfcb7cecc`
- audit/p2-7c07daa1-s4 `acc8a81e62c5cff8bd572fd232ad108747ed1d86`
- audit/p2-7c07daa1-s5 `41b1352b77784cf79985cd036d9ace3d9adf76cf`

Keine Änderung des fixierten Prüfumfangs durch spätere Strangarbeit.

---

# Historischer Bericht der Runde 1

Die nachfolgenden Aussagen und Zähler gelten nur für `90e71b095ebdc1662c2df5738ce7a73b447ddb51`. Insbesondere sind die damaligen Werkzeuglücken durch die obigen Nachweise teilweise überholt.


Stand D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9` auf Auditbasis `7c07daa1c9af1c3225fdb651c5def62c90726156`. Keine technische Gesamtfreigabe. S6 enthält ausschliesslich Vorschläge. Keine Änderung an den fünf Originalsträngen, keine Änderung am Produkt, kein Deployment und kein echter Pipeline-Lauf.

## Umfang und Ergebnis

Alle 215 Pakete aus A03–A08 und A15–A20, 1’237 Inventarpfade und 2’580 Kriterienpositionen. Die Zahl der Pfade bezeichnet den Paketumfang, nicht die Zahl erneut ausgeführter Dateien. 145 Pakete mit 355 BLOCKED. S1 bis S5 tragen 135, 40, 69, 25, 86 bei. Neun S1-Pakete ohne vollständige Kriterienlisten im Status sind über die Berichte erfasst. A09 und A21 bleiben ausser Betracht.

| Bearbeitung | Kriterien | Ergebnis |
|---|---:|---|
| Fachliche Gegenproben und konkrete Testversuche | 54 | 6 PASS, 5 FINDING, 43 BLOCKED |
| Ergänzender Vergleich des Go-Modulbestands | 26 | 26 BLOCKED |
| Originalbeleg und technische Voraussetzungen geprüft, ohne eigenen produktspezifischen Lauf | 275 | 275 BLOCKED |
| Gesamt | 355 | 11 vorgeschlagene Auflösungen, 344 BLOCKED, 0 N/A |

Die elf Auflösungen betreffen die Bewertbarkeit. Bei fünf davon ist eine Abweichung belegt. Die Zahl 54 ist eine Kriterienzahl, keine Zahl erfolgreicher Tests. Ein gemeinsamer Lauf kann mehrere Kriterien berühren. Die lokale Nachprüfung ist unvollständig. Für die 275 Positionen ohne eigenen Lauf bleibt die Originalblockade bestehen. Die reine Belegprüfung beweist nicht, dass jede weitere lokale Teilprobe unmöglich wäre.

## Vorschläge

| Paket/K | Vorschlag | Technischer Grund | Nachweis |
|---|---|---|---|
| A03-P019/K07 | FINDING S6-L01 | Warnungen für Queue und Konfiguration ohne Vorgangszuordnung trotz Run-ID | [Logger](diagnostics.md) |
| A04-P012/K05 | PASS | Neuer Eventtyp und definierte Frame-Ablehnung über acht Prozesspaarungen | [Nachprüfung](followup.md) |
| A04-P014/K05 | PASS | Vier Registrierungsarten über vier Modulendungen bis Discovery | [Erweiterungsfixture](node.md) |
| A04-P014/K06 | FINDING S6-N01 | Gleichzeitige Installation scheitert beim Rename, Abbruch hinterlässt Staging | [Installationsversuche](node.md) |
| A04-P020/K03 | FINDING AC420-C | Bekannter Standard-Buildfehler im vorgelagerten SDK trotz funktionierendem Zusatzprofil | [Build](node.md) |
| A04-P023/K05 | PASS | Ein lokaler Decoderwechsel wirkt über beide Eingänge bis ins Provider-Log | [Ausgabe](decoder.md) |
| A15-P001/K04 | PASS | Markierte und historische Referenzen sowie beide Archivprofile, einschliesslich Gegenproben | [Codec](probes.md) |
| A15-P001/K06 | FINDING S6-R01 | Neue Ablaufzeit kollidiert beim Neustart mit demselben Schlüssel | [Abbruch vor und nach Publish](probes.md) |
| A15-P004/K05 | PASS | Zweite Regel mit neuer Version, frühere Generation unverändert lesbar, Queryable-Doppel mit SQLite | [Generationen](prism.md) |
| A15-P007/K05 | PASS | Ein Eintrag ergänzt beide Projektionen, Text bleibt wirkungslos | [Richtungen](prism.md) |
| A18-P018/K06 | FINDING S6-C01 | Verwaister Recovery-Claim blockiert vier Folgeversuche im lokalen Ausschnitt | [AC5](linux.md) |

Drei neue S6-Beobachtungen L01, N01 und R01 gegenüber den zugeordneten K-Belegen. C01 bestätigt eine dort bereits beschriebene Gefahr erstmals in der Abbruchprobe. AC420-C wiederholt die bekannte Buildabweichung. Keine globale Deduplizierung gegenüber künftigen Phasen. Die im Test geänderten Varianten werden nicht als Produktfix gewertet. Insbesondere bleiben die bisherigen UTF-8- und Präferenzbefunde erhalten.

## Nachweisregister

[Fixierte Stände](pins.json) · [Originalauszüge](blocked.csv) · [Vollständige Zuordnung](results.csv). Schlüssel ist Paket plus K. source enthält den Bericht am jeweiligen Belegcommit. original_gap dokumentiert Ausgangslage und Restfrage, required_evidence das unveränderte zentrale K-Ziel. Die konkreten Wiedereinstiege und AC gelten zusammen mit dem verlinkten Originalbericht, insbesondere bei Kurzverweisen. A20-P006 enthält die K-Werte in einer Sammelzeile. results.csv ergänzt dazu den zugehörigen Absatz. Der Status in pins.json beschreibt den Zeitpunkt der Fixierung. Die unabhängige Schlussprüfung wird separat gegen den vollständigen Belegcommit dokumentiert.

* [Nachtrag zur ersten Gegenprüfung](followup.md) enthält die zusätzlichen Prüfungen von Eventtypen, SDK-Kosten, Journal, Projektionsfällen und Plugin-Auswahl.
* [Node](node.md) betrifft 21 Kriterien, darunter Ajv-Referenzauflösung, TTL, 64 MiB und ein Byte mehr, 4096/4097 Dateien, Abbruch und Journal. Keine Heraufstufung der Go-Übergabe durch isolierte Typprüfung.
* [Prozesse und Integrationen](linux.md) enthält Aufrufe, Kindprozesse und den Versuch zur Werkzeugbeschaffung. Zwei Observer-Originaltests wurden auch im [Modulvergleich](modules.md) ausgeführt. Wiederholungen nicht als zusätzliche Abdeckung zählen.
* [Messungen](measurements.md) enthält zehn Zuordnungsprüfungen bis 10’000 IDs und die drei gespeicherten Rendergruppen. [Build](build.md) umfasst sechs Vertragsfälle und vier Grenzprozesse, vier von sechs Chartfällen bestanden.
* [Prism](prism.md), [Bäume](trees.md), [weitere Proben](probes.md), [Decoder](decoder.md) und [Diagnose](diagnostics.md) enthalten die verwendeten Eingaben, Varianten, Negativfälle und Grenzen. Bei den sechs ausgewählten Retirement-Fällen bestanden nach Korrektur des Kindimports drei.

## Restarbeit

1. Linux mit wirksamen POSIX-Sperren, Verzeichnis-fsync, Prozessgruppen und delegierter Test-cgroup. Zuerst die begrenzten Dateisystem-, Abbruch- und Replayfälle aus node.md und diagnostics.md ohne Ersatz der Sperren wiederholen.
2. Go mit vollständigem Modulzugriff, Helm 3.22.2 und externe Charts beschaffen. Die zwei Helm-Buildpfade getrennt prüfen. Erst danach AC-028-A, die AX41-Exporte und Registry-/Envoy-Tests frisch rendern. DNS 6, fehlender Go-Bootstrap und lokale Werkzeugversuche sind in den Einzelberichten dokumentiert. Die GitHub-Dateischnittstelle lieferte Quellen und JS-Werkzeuge, keine installierte Linux-Umgebung.
3. Lokales PostgreSQL mit passender Erweiterung, Redis und isolierte Browser-/Dienstfixtures. S6-HTTP scheiterte bereits am Loopback mit EACCES. SQLite und Recording-Writer beantworten nur die jeweils abgegrenzten Teilfragen. Für Betriebs- und Rollenfragen werden separate Testidentitäten und isolierte Plattformvoraussetzungen benötigt. Kein Ersatz durch produktive Zugriffe.
4. Für Lastfragen vor Bewertung Zielprofil und akzeptierte Grenzwerte festlegen. Die beobachteten Ressourcenwerte sind kein Budget. Echte Pipeline- oder Deploymentnachweise sind hier ausdrücklich ausgeklammert.

## Abgleich nach der Fixierung

Erneuter Statusvergleich vor Übergabe an die Gegenprüfung. Alle fünf Spitzen hatten sich bewegt. Für die 215 eingeschlossenen Pakete blieben Status CROSS_CHECKED, evidence_commit und review.commit gleich. Keine Übernahme späterer Arbeiten.

* S1 `858f3252cdd54deff4ac4f05b171067a333e0d1f`
* S2 `f8a8bf172964107214923c6f035f43dd677805e2`
* S3 `b509fb2d630f133c184d0645e667b24479a2b0eb`
* S4 `d9ebc467c157ef745e41eb07796194eab8c9a0a1`
* S5 `dc6a8d168dfff28da3448d7649a97500b85dfcbc`
