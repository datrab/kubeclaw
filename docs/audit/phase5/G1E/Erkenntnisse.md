# G1E · Was kann ein neuer Agent aus einem Ergebnis schliessen?

1. **Der Auftrag braucht eine eigene Version.** Der Projektgraph kann die technische Anforderung bewahren. Für die ursprüngliche Entscheidung fehlen ohne Eingangsversion der Anlass und die Zuordnung späterer Änderungen.
2. **ClawDeck braucht ein unabhängig bestimmtes Soll.** Ein erfolgreicher Lauf kann in der Ansicht eine Wiederaufnahme verlieren. Bei einem wechselnden Lesestand muss der Leser zuerst nachlesen, bevor er einen Verlust zählt.
3. **Eine Anleitung ist erst brauchbar, wenn der Empfänger die zugesagte Wirkung erkennt.** Ein Agent muss den wirksamen Befehl, seine Grenzen und den letzten bestätigten Zustand finden. Eine intakte Webseite kann einen veralteten Weg beschreiben.

## G1E-01 · Vom Ergebnis zum Grund

**Frage und Erwartung.** Kann ein Agent nach einem Eingabewechsel aus dem gespeicherten Ergebnis genau die damals freigegebene Anforderung bestimmen? Wenn die heutige Datei allein genügte, müsste sie auch nach einer Änderung auf denselben Inhalt führen. Zwei verschiedene Anliegen können aber denselben technischen Graphen erzeugen.

**Beobachtung an D.** Unter skills/nova bindet project/source.ts Z34–50 Module, Anforderungen und Basis. project/compiler.ts Z56–72 übernimmt Aufgabe und Quellbindung. project/recovery.ts Z37–51 liest die gespeicherten Modi und prüft den neu kompilierten Graphen. Ein passender Snapshot schützt damit mehr als eine Run-ID. T08 E30-origin endet beim Core ohne nachgewiesene ursprüngliche Eingabe. E30-journal schützt den Freigabeschritt gegen einen falschen Digest. Weder ein lokaler Projektgraph noch der Rollenname belegen, was der Agent tatsächlich erhielt.

**Vorschlag und Abnahme AC-G1E-01.** Vom beobachteten Resultat über Beleg-Digest, Versuch und Besitzgeneration zur Stufe, zum Graphen, zur Version des Moduls und seinem Abnahmekriterium zurückgehen. Die freigegebene Anforderungsfassung referenziert den zugriffsgeschützten Eingang, seine Version und die begründete Änderung mit Akteur und Zeitpunkt. A starten, B am selben Pfad hinterlegen, A wiederaufnehmen. Zwei Leser müssen A und dessen Freigabe wiederfinden, B als Änderung ausweisen und nur betroffene Nachfolger entwerten. Bei fehlendem A bleibt die Herkunft unbekannt. Ohne Berechtigung nur sichere Referenz und Sperrgrund liefern. Ein unveränderliches Projektobjekt genügt, wenn es selbst der freigegebene Eingang ist. Erst bei vorheriger Übersetzung braucht es zusätzlich die Zuordnung zur Quelle. Beide Wege am selben Versionswechsel prüfen. Keine Rohprompts in der Telemetrie.

**Entscheidung ohne Chat.** Für einen gespeicherten Lauf zuerst die Projekt- und Modul-ID prüfen. Bei Q008 verweigert der Compiler eine Projekt-ID als Modulabhängigkeit. Danach den damaligen Quellstand, die angeforderte Änderung, offene Fragen und die erteilte Freigabe lesen. Bei zwei Zielen mit identischer ID vor der Verteilung stoppen. T07-025 zeigt zwei Pfade bei Buster und einen bei Forge. Die tatsächliche Übergabe braucht einen eigenen Empfangsbeleg mit Zielmenge, Rolle und Version des wirksamen Eingabepakets. E22 belegt die Serialisierungsgrenze, lässt die Zustellung offen.

| Leser | Was er im Beispiel „erfolgreich nach Wiederaufnahme“ braucht | Nächste sichere Entscheidung |
|---|---|---|
| Mensch | Verständlicher Auftrag mit Versionsvergleich A/B, betroffene Kriterien, Grund und Autor der Freigabe, Wirkung, Restunsicherheit und Referenz | A bewerten, Änderung B separat entscheiden |
| Neuer Agent | Repository und Commit, Modul und Eigentümer, wirksame Konfiguration, gewählte Rolle, letzter bestätigter Übergang, offene Sperre, Empfänger und lesbarer Nachweis, zulässiger Prüfweg | Den fehlenden Übergang nachlesen. Bei unklarer Wirkung keinen Schreibauftrag wiederholen |
| ClawDeck | Stabile Verknüpfungen der Versionen, Ereignisse, Versuche, Wirkungen und Belege samt Vollständigkeit, Zeitschnitt und Grund der Unsicherheit | Lauf im Bestand behalten. Nur nachgewiesene Übergänge vergleichbaren Gruppen zurechnen |

**Grenze A22-P069/K08.** T08 E30-manifest bis E30-redis findet Hinweise und Pins, aber kein Originalbundle für zwei überlappende ACP-Sitzungen. Die bestandene Hook-Probe und der lokale Cache beantworten weder die Zuordnung eines Fehlers noch den Neustart mit getrennten Redis-Lesern. „Werkzeuge nicht exponiert“ ist kein Nullwert. Historische Importe nur dann als Vergleichsbasis wählen, wenn ein bereinigtes Original genau einen Fehler der richtigen Sitzung zuordnet und veränderter Commit sowie veränderte Bytes einzeln abgewiesen werden. Andernfalls mit der ersten vollständig belegten Neubauversion beginnen.

## G1E-02 · Welche Läufe dürfen in eine Auswertung eingehen?

**Beobachtung.** E30-journal erfasst vor der Freigabe 58 und danach 98 Ereignisse, darunter genau einmal wait.resolved und run.resumed. Der falsche Digest lässt den Bestand unverändert. In E30-gap fehlt in der synthetisch befüllten Senke genau run.resumed. Der Lauf bleibt succeeded, die Kontrolle fällt von 98/98 auf 98/97 und kehrt nach Rücklage auf 98/98 zurück. tools/ops-mcp/src/nova-command.txt Z184–211 vergleicht Ereignisse. nova.mjs Z46–54 prüft nur vorhandene Zähler. In E30-missing, empty und zero passieren fehlende Angaben und formal gültige Nullen, während ein leeres Objekt scheitert. Eine UI-Anzeige ist damit nicht nachgewiesen.

**Gegenprobe.** Unter skills/common/plugin-runtime/foundation/observability liest clawdeck-view.ts Z48–105 drei Stände parallel. E30-race zeigt 19 Rohdaten und Abschlüsse bei 20 Versuchen, dann einen weiteren Eintrag und bei Vollablesung 20. durable-attempts.ts Z645–783 prüft auch Produzent, Abdeckung und Belegbytes. Die Prüfung kann bei leer übergebenem Soll vollständig melden. E30-emptyset liefert bei 20 vorgegebenen Pflichten dagegen partial. Ein fremder Run bewegt den globalen Cursor auch bei leerer eigener Seite. Konsumierte Seiten, Versuche und Pflichtabschlüsse haben verschiedene Mengen.

**Vorschlag AC-G1E-02.** Alle Ereignistypen einschliesslich Wiederaufnahme aus dem autoritativen Journal berücksichtigen. Pro Run und festem Journalstand die erwarteten IDs, Reihenfolge, Nutzdaten-Digests und erforderlichen Abschlüsse vor dem Lesen der Projektion bestimmen. Empfänger führt Cursor und dedupliziert nach stabiler Identität. Eine gleiche ID mit anderem Inhalt ist ein Konflikt. Bei fortschreitender Quelle bis zur gemeinsamen Grenze nachlesen. Fehlend, unerwartet, doppelt, verändert, verspätet und noch ungeklärt separat ausweisen. Ein echter Leerlauf braucht ein bestätigtes leeres Soll. Bei fehlendem Observer darf die Grundfunktion weiterlaufen, die Sicht bleibt unvollständig. Ein eigener Zustelldienst wäre erst sinnvoll, wenn dieser Abgleich unter gemessener Last ein vereinbartes Aktualitätsziel verfehlt. Beide Ansätze an Rückstand, Wiederanlaufzeit und identischem Endbestand messen.

**Abnahme.** Mit zwei verschachtelten Runs 20 eigene Einträge über zwei Seiten und Neustart genau einmal zuordnen. Eine fremde Seite darf den Cursor bewegen. Bei fehlendem resume eine Lücke bis zur Rücklage, bei vertauschter Reihenfolge eine Ordnungsabweichung, bei geänderten Bytes trotz gleicher Zahl keine Vollständigkeit. Bei unbekanntem Soll keine Erfolgsquote. Bei einem vorübergehenden Versatz nach Aufholen null bleibende Verluste. Die Rohdaten vor einer erneuten Projektion bewahren.

### Wie ClawDeck Verbesserungen bewerten kann

Die Pipeline verantwortet Auftrag und Übergänge, der Ausführer seinen Versuch, der fachliche Empfänger seine Wirkung. ClawDeck berechnet daraus reproduzierbare Ansichten. Eine Ansicht darf kein zweites manuell korrigierbares Laufregister werden.

| Frage | Erforderliche Messung | Typischer Fehlschluss |
|---|---|---|
| Was verursacht zusätzliche Arbeit? | Je vergleichbarer Auftragsversion geplante Stufen, echte Starts, Versuche, Wiederholungsgrund, Modellaufrufe und bestätigte Wirkungen getrennt zählen. Ersten abweichenden Übergang mit Folgefehlern verbinden. | Zwei Fehlermeldungen als zwei Ursachen zählen. E06 zeigt umgekehrt zwei Git-Wirkungen bei einer Budgetbuchung. |
| Wo geht Zeit verloren? | Bereitstellung, Warteschlange, aktive Ausführung, Freigabewartezeit, Transfer und Bestätigung getrennt erfassen. Uhrquelle und fehlende Zeitpunkte markieren. Median und p95 mit Stichprobengrösse ausgeben. | Eine lange menschliche Freigabe dem Worker anlasten oder parallele Dauer zur Laufdauer addieren. |
| Hat die Änderung geholfen? | Vergleichsgruppen nach Aufgabentyp, Umfang, Pipeline-, Rollen-, Modell-, Policy- und Testversion festhalten. Erfolgsquote beim ersten Versuch, Wiederholungen, Aufwand pro abgenommenem Auftrag und spätere Beanstandungen zusammen betrachten. | Weniger Tests oder schlechtere Beobachtung als bessere Qualität verbuchen. |
| Wie belastbar ist die Aussage? | Grundgesamtheit, Zahl mit ausreichenden Belegen, Ausschlussgründe, Versionsstand der Berechnung und spätere Korrekturen zeigen. Von jedem Wert bis zu den Einzelbelegen navigieren. | Fehlende Daten, blockierte und übersprungene Arbeit als fehlerfrei zählen. |

**Beispiel für Phase 6, keine Laufmessung.** Von zehn Aufträgen haben acht ausreichende Belege, sechs davon bestehen beim ersten Versuch. Anzeige „6/8 beim ersten Versuch, Abdeckung 8/10, zwei unbekannt“. Nachlieferung eines Fehlschlags ergibt 6/9 und 9/10. Zweite Zustellung desselben Belegs ändert nichts. Eine Verbesserung erst als Hypothese mit betroffenem Vertrag, Vergleichsgruppe und Gegenprobe vorschlagen. Dieselben Aufgaben auf beiden Ständen unabhängig abnehmen. Ändern sich Sollmenge, Qualität oder Abdeckung, die Differenz offenlegen und keine kausale Aussage aus der Quote ableiten. Rückweg über vorherige Auswertungsregel auf denselben Originalbelegen.

## G1E-03 · Wann darf ein Agent fortsetzen?

**Beobachtung.** E30-claim endet nach Reservierung vor dem Start. Vier Aufrufe liefern busy, kein Worker wurde erzeugt. E30-beat zeigt active auch mit fremder ID. E30-stop und cancel trennen angeforderten Stop und abgeschlossene Stornierung. Die überlebende Quittung in E30-intent erlaubt bei zurückgelegtem Original die Zuordnung als already-imported. Q5-O09 zeigt unterschiedliche Antworten auf vorhandene Daten und Bestätigungsverlust.

**Folge und AC-G1E-03.** Nur eine wiederholbar lesbare Wirkung rechtfertigt automatisches Fortsetzen. Vor einem Retry Originalschlüssel, Versuch, Besitzgeneration, Ablauf, verbleibendes Budget und externes Ergebnis prüfen. Bei fehlender Antwort unmittelbar vor und nach Speicherung abbrechen. Mit gültigem Beleg genau eine Wirkung und dieselbe Quittung, bei widersprüchlichem Besitzer null neue Starts. Eine lokale Quittung reicht bei gemeinsamer atomarer Speicherung. Bei separatem Empfänger lohnt die zusätzliche Rückfrage, wenn derselbe Abbruch sonst eine zweite Wirkung zulässt. Bei fehlender lesbarer Antwort wartet der Lauf mit benanntem Klärungsbedarf.

### Die beiden Urteilswechsel

| Beleg | Erhaltener Teil | Grenze und trennende Abnahme |
|---|---|---|
| Q5-E21 · PASS → FINDING | E30-plan besteht 15/15, executable false und releaseBytes 0. | scripts/observability-retirement/stores.mjs Z151–172 wählt neue Dateien vor dem Run-Filter. E30-mix sieht zweimal nur completed. Der alte uncertain fehlt, JOB_EVIDENCE_SCOPE_UNKNOWN sperrt weiterhin. Kein Löschbeleg. Auch mit fremdem neuen Run beide Bestände zeigen oder den Mischzustand ausdrücklich sperren. Ein gemeinsamer Leser lohnt nur bei notwendigem Mischbetrieb. Sonst genügt die Sperre bis zur geprüften Migration. |
| Q4-R15 · PASS → BLOCKED | Overlay buster-ax41.yaml Z6, deployment.yaml Z1635–38 und 1749–53, _registry-clients.tpl Z1–8 und configmap-buster-startup.yaml wählen den temporären Launcher. charts/kubeclaw/files/buster-runtime-launcher.sh Z7–20 ersetzt die rekursive Form, erhält die angepasste und verweigert die unbekannte Form. | E31-Q4R15-archive fehlt der Start im gepinnten Image mit befülltem 0700-Archiv. Nur bei Beibehaltung dieses Übergangs Vor- und Rückstart, unveränderte Eigentümer aller Unterbäume und tatsächliches Lesen alter Resultate fordern. Bei neuem Archivformat stattdessen Migration und Rücklesbarkeit beider Versionen abnehmen. |

### Drei P1 aus A23, drei verschiedene Entscheidungen

- **T05-A23-P029-F03.** scripts/deploy.sh Z2763–77 und 2811–35 prüft die Zustimmung, die Restliste erfasst alle PVCs des Namespace. E31-Q6D16 liefert Exit 0 bei Ablehnung und Zustimmung. Auch ohne Prism ist foreign in der simulierten Auswahl. Vor Zustimmung Umfang und Besitzer zeigen. Nach Ablehnung null Änderungen, nach Teilabbruch unabhängige Restliste, bei Zustimmung null fremde Ziele. Eine geänderte Beschreibung allein stellt das nicht sicher.
- **T05-A23-P051-F01.** Unter skills/buster/engine/test-gates macht run-retention.ts Z106–130 und 150 ungeschützte ruhende Terminaldaten auch ohne ACK fällig. Das ausgewählte Standardprofil und retain_days=2 unterscheiden sich. T05 E18 L2/L14 zeigt ab Tag 2 bzw. 14 BUSTER_REMOTE_DATA_EXPIRED beim Erstimport, während der bereits importierte Fall wiederholbar bleibt. Ein Receipt mit deliveredAt null ist kein Importbeleg. Vor und an beiden Fristen mit fehlendem, verlorenem und gültigem ACK prüfen. Unbestätigte Daten müssen lesbar bleiben oder vor einer explizit entschiedenen Aufbewahrungsgrenze gesichert und eskaliert werden.
- **T05-A23-P064-F01.** run-records.ts Z19–45 wählt jobs/&lt;Hash&gt;/run.ndjson und verweigert das alte Sammeljournal im Normalstart. remote-plan-runtime.ts Z52–53 sammelt sofort und minütlich. docs/understand/data-and-state.md Z88,203,280,644,1419 reicht als Restore-Anweisung nicht. E18 Restore-S0 liest Digest und test.log, Alt-Konflikt schützt das Original. Vor Restore Schreiber und Sammlung anhalten oder einen konsistenten Snapshot belegen. Jobs, Resultate und Receipts einschliesslich aller Referenzen am Importeur lesen. Bei Abweichung zur gesicherten Generation zurückkehren.

## G1E-04 · Einstieg ohne vorherige Session

**Beobachtung.** package.json Z42 führt über skills/nova/pipeline.ts zu project/cli.ts Z14–54. Legacy-Import hat Vorrang. Ohne --project greift die Core-CLI. Ein leerer Wert für --compile, --recover oder --signal passiert die Paarprüfung und verschwindet in der Wahrheitsprüfung. E31-Basis-compile, recover2 und signal erreichen mit gültiger Basis die Schreibgrenze am Lock. Kein Adapterstart belegt. Dagegen schreibt E31-Q6C01-independentFirst exklusiv eine Datei mit 13 geplanten Stufen. Der zweite Versuch schützt sie mit EEXIST. --resume wird abgewiesen. Q002 und T01-A22-P085-F01 betreffen fehlende Eingänge vor der Prüfung. Der aktive Auditleser kann denselben technischen Run weiterhin lesen.

**Vorschlag.** Am Modul eine kurze, versionierte Einstiegsseite mit Aufgabe, Nichtzielen, zuständiger Rolle, Soll und Abnahmekriterien pflegen. Von dort auf wirksame Quellen, Tests, echte Aufrufstelle und bereinigten Laufbeleg verweisen. Die konkrete Übergabe erhält die ungelöste Frage, bereits versuchte Schritte mit Ergebnis, letzte bestätigte Wirkung, erlaubte nächste Leseprobe und Abbruchbedingung. Ein ausführlicher Ablaufplan lohnt bei mehreren Schreibgrenzen oder einem Rückweg. Bei reiner Anzeige genügt eine geprüfte Lesestrecke. Vergleichen, wie viele Entscheidungen ohne Rückfrage richtig getroffen werden.

**AC-G1E-04.** Zwei unabhängige Agents bekommen nur Checkout am gleichen Commit und einen bereinigten Lauf. Jeder nennt Auftrag oder präzise Herkunftslücke, zuständiges Modul, wirksame Version, letzten belegten Schritt, erste Abweichung, sichere nächste Prüfung und verbotene Wiederholung. Beide müssen alle sieben Punkte gegen vorher festgelegte Antworten treffen. Varianten mit fehlendem optionalem Modul, geänderter Spezifikation, altem Rezept und leerem Operand. Null Schreibzugriffe. Separater isolierter Modustest mit nichtleerem Ziel und Wiederholung muss einmal schreiben und danach verweigern. E31 belegt Teilwege, keine solche vollständige Blindabnahme.

**Reproduzierbarer Leseweg für diesen Auditfall** im Repository am Auftragsstand mit verfügbarem D-Objekt. Die letzte Abfrage zeigt, welche Argumente den Schreibzweig wählen. Kein Pipeline-Aufruf erforderlich.

```sh
python3 docs/audit/phase4/auswertung.py
python3 docs/audit/phase5/index.py | diff -u docs/audit/phase5/Pruefsoll.csv -
python3 docs/audit/phase5/aufteilung.py | diff -u docs/audit/phase5/Zuteilung.csv -
git show ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9:skills/nova/project/cli.ts | sed -n '14,54p'
```

## G1E-05 · Welche Einstellung gilt?

**Beobachtung.** E31-J26-roles zeigt drei rollenbezogene Commitwerte neben einer globalen Angabe. D31–38 unterscheiden nicht gesetzt, leer, explizit konfiguriert und erst mit Berechtigung aktiv. Ein Shell-Default greift beim Verify-Leser nicht. Q6-D38 projiziert die optionale Gateway-URL nur bei Aktivierung. A23-P041 weist neun aktive, als inaktiv bezeichnete Buster-Werte aus. Q3-P24 bestätigt das Manifest, lässt den installierten Host offen.

**Vorschlag und AC-G1E-05.** Je Feld die Auswahlkette von Default über Profil und Override bis zum tatsächlichen Leser anzeigen. Werte mit Schutzbedarf nur durch Herkunft und sicheren Status erklären. Aktuelle Auswahl aus der zuständigen Quelle ableiten, historische Konfiguration mit Datum und Pin kennzeichnen. Für fehlend, leer, explizit, widersprüchlich und deaktiviert je die beobachtete Auswahl mit der Anleitung vergleichen. Eine zusätzliche Laufquittung lohnt bei dynamischer Auflösung oder wenn der Host die Rechte verändert. Bei identischer statischer Auswahl genügt der geprüfte Renderbeleg für die Konfiguration. Erst am Empfänger sind Installation und Berechtigung entscheidbar. Bei Abweichung letzte bestätigte Rolle verwenden oder blockieren.

## G1E-06 · Was Autoren entscheiden und was sich erzeugen lässt

**Beobachtung.** scripts/generate-local-helm-authorities.mjs Z18–30,882–893,987 verwendet die alte Ausgabe auch als Eingabe. T08-E32-14 stoppt kalt, 14b mit Register bereits am geänderten alloy.yaml. Q6-D30 erfasst fehlende Overlaybindung und zwei Helper-Ausnahmen, keine vollständige Qualifikation aller 273 Schlüssel. scripts/docs-api-top-level-script-purpose.mjs Z735–747 und 780–786 kann bei leerer Auswahl null liefern und bei 95 Namen vor Einzelnachweisen am gemeinsamen Siegel stoppen. Die Operation selbst bleibt dann unbewertet.

**Vorschlag.** Menschen pflegen Absicht, Verantwortlichkeit, Ausnahme mit Ablauf, semantische Feldzuordnung, Begründung und Rückweg. Skripte erzeugen Namen, Typen, Defaults, erreichbare Rollen, Rezeptverweise und konkrete Quellen aus dem gewählten Stand. Das Modul verantwortet beides. Der Reader publiziert die freigegebene Kombination. Gemeinsame Prüfungen nur bei einer echten gemeinsamen Voraussetzung. Eine weitere Speicherung lohnt nur für reproduzierbare historische Ansichten bei veränderlicher Quelle.

| Entscheidung | Was bis zur Gleichwertigkeit bleibt | AC-G1E-06 und Rückweg |
|---|---|---|
| J27 · Pflicht alter Rezepte bedingt entbehrlich | T08-E32-12/J27 zeigt fehlendes deploy-script.json und verbleibende Discovery- und Grenzprüfer. Die laufende Publikation liest Seiten direkt. | Vor Verzicht fremde jobId, Parser-Negativfälle, Buster-Vorlage und drei Pflichtabschnitte aus den Originalquellen regenerieren und am CLI-, CI- und manuellen Leser vergleichen. Bei Differenz altes Rezept am Pin behalten. |
| L20 · Rückspeisung bedingt entbehrlich | Freigegebene Texte und runtimeConsumerProof erhalten. Driftprüfung, Transporttest und Sprachpaket sind Verbraucher. | Zwei unabhängige kalte Läufe müssen dieselben deduplizierten Felder mit Herkunft liefern. Bei Abbruch vor Austausch bleibt die letzte gute Sicht samt Diagnose zu Feld, Leser, Soll und Ist lesbar. Andernfalls Altregister und Pin zusammen zurückholen. |
| L21 · neuen Einzelnachweis bewerten | Discovery und Test rufen dieselbe Prüfung auf. Das belegt keine unabhängige Ersatzwirkung. | Eigene Änderung, falscher Linktyp, leere Pflichtauswahl und fremde Observerdrift getrennt auslösen. Nur wirklich abhängige Operationen sperren. Nach Git-Timeout erneut lesen. Falls alle Operationen die betroffene Quelle benötigen, gemeinsame Sperre behalten. Alten Prüfer bis zur Parität mitführen. |

## G1E-07 · Was eine erfolgreiche Publikation beweist

**Beobachtung.** scripts/docs-reader/check-artifact.mjs Z13–51 kontrolliert Pfade, Duplikate, Längen und Digests der genannten Ausgaben. T08-E32-EMPTY akzeptiert ein geleertes Manifest. Die gesonderte Suche REJECT bemerkt 213 gegen 0. MID hat bereits 213 kanonische Seiten bei nur 267 von 350 Einträgen. REBUILD bestätigt alle 350, FINAL 235 HTML-Dateien und 58’669 lokale Links. Q039 betrifft drei Tagziele. Die externe Auflösung blieb gesperrt. Q6-D02 trennt den Alias vom späteren direkten Testlauf mit 12/12. Die frühen Buildabbrüche bleiben protokolliert.

**Positive Rückwärtsprobe.** Von docs/status/open-issues.md über scripts/docs-status.mjs Z116–162 zum Register scripts/docs-reader/data/open-issues.json. E30-issues reproduziert 39 Vorgänge, eine Titeländerung erreicht die Ansicht, doppelte ID scheitert. Gefilterte Belegpfade erfordern den Zugriff auf das Register. Diese Ableitung bewahren und Identität zusätzlich über Gruppen prüfen (A23-P131/132).

**AC-G1E-07.** Für jede Veröffentlichung die erwarteten Seiten, Assets und Referenzen unabhängig vom Ausgabemanifest bestimmen. Leeren, ein Byte ändern, Asset auslassen, zwei Titel gleichsetzen und nach Abbruch neu erzeugen. Nur vollständige, eindeutig auflösbare Ausgabe akzeptieren. Ein lokaler Vergleich genügt für lokale Quellen. Wenn externe Nachweise Bestandteil der Zusage sind, müssen deren Inhalt und Revision separat bestätigt sein. Bei Teilablage auf den letzten vollständigen Stand zurückschalten.

## G1E-08 · Selbstständige Diagnose mit begrenzten Rechten

**Beobachtung.** E30-diag endet zweimal mit Exit 1 bei verschiedenen Fehlern. Q6-C04 erhält bei grosser Pipe 65’536 Bytes ohne Objektende trotz Exit 0. A23-P074 zeigt eine unvollständige lokale Quittung und einen vermeintlichen Kontrollschritt, der Status neu schreibt. Q6-R15 grenzt die Rolle ohne Workspace ein. Die Abweisung am Gateway und eine zweite Diagnose bleiben offen.

**Vorschlag AC-G1E-08.** Den ersten Übergang suchen, an dem Soll und Beobachtung auseinanderlaufen. Für den Fall 98/97 lautet die sichere Meldung „Der Lauf ist abgeschlossen. Der Nachweis der Wiederaufnahme fehlt in der Ansicht. Journal und Empfang bis zum selben Stand vergleichen. Keinen neuen Lauf starten.“ Intern Komponente, Operation, Fehlercode, sichere Objekt-ID, Run, Versuch, Generation, Ereignis-ID, Trace, Soll/Ist, Auswirkung, Ursache oder unbekannt, verbleibende Frist und erlaubte Reaktion führen. Fehlende Antwortzähler bekommen eine eigene Diagnose. Ein Senkenausfall lässt sich daraus allein nicht ableiten.

Ein lokaler strukturierter Eintrag reicht innerhalb eines Prozesses. Bei getrennten Empfängern Korrelation und Quittung hinzufügen. Gleichen Fehler an zwei Grenzen auslösen, genau eine Ursprungsmeldung und zugeordnete Folgen erwarten. Fehlende Datei, Zeitüberschreitung, Abbruch und Zugriffsverweigerung unterscheiden. Gesamtfrist an Kinder weitergeben, Endzustand nachlesen. Null Rohprompts, Secrets oder fremde Nutzdaten, keine hochvariablen IDs als Metrik-Labels. Nur wenn die berechtigte Gegenprobe gelingt und die gesperrte keine Daten liefert, automatische Diagnose zulassen. Sonst mit sicherer Referenz an den zuständigen Betreiber übergeben.

## G1E-09 · Historische Übergaben und heutige Leser

**Beobachtung.** L27 und Q3-L15 betreffen den PR13-Einstieg. Der Verifier kann bei leerer Liste null Ziele prüfen. Q6-D28/29 trennt sieben passende Hashes, fehlenden Launcher und neun vollständige neben acht unfertigen Gruppen. A24-P009 Q013 zeigt, warum auch ein einzelnes LF über Paketierung einen Digest ändern kann. Ein fehlender direkter Aufrufer belegt keinen entbehrlichen Inhalt.

**AC-G1E-09.** Aktuelle Navigation erst nach kaltem Einstieg zum gültigen Reader ändern. Für L27 die Basis 0ed7480ee0aee25a61acaa6cca9d559d58a735ed, alle 16 Ziele und die Archivübergabe L28 getrennt prüfen. Falsche Basis, leere oder doppelte Liste und fehlende Gruppe müssen vor Anwendung stoppen, auch ohne Interpreter-Assertions. CI, Paketierung und manuelle oder externe Empfänger einbeziehen. Ein Link zum festen Archiv reicht bei belegter Rücklesbarkeit. Bei aktiven Altlesern bisherigen Einstieg bis zur bestätigten Migration verfügbar halten. Rückweg über die ursprüngliche gepinnte Anleitung. Keine Löschfreigabe.

## G1E-10 · Wie viel Wissen optionale Experimente tragen

**Beobachtung.** T07-061/063 und A24-P018 unterscheiden Teilbaumverlust beim Verschieben und verbliebenes tone beim Ersetzen. T07-068/069 zeigt kollidierende IDs nach Reload und geänderte Reihenfolge. T07-085–088 trennt ausgewählte und gerenderte Generation beim Reset. T07-076 erreicht im grösseren Retrieval-Fall Recall 0,60 bei Ziel 0,80 und null falsche Einschlüsse im Prüfabruf. Ein kleiner positiver Wiederanlauf belegt einen anderen Umfang. T07-077 bleibt auch ohne ausgeschlossene Fälle grün.

**AC-G1E-10.** Ein Agent muss die freigegebene Quelle direkt finden können. Suche zusätzlich einsetzen, wenn sie bei identischem Korpus den Weg verkürzt und gültige Versionen sicher auswählt. Getrennt nach Text, Vektor und Hybrid Recall, p95 gegen 250 und 300 ms und null unberechtigte Treffer mit echten Negativfällen messen. Im Editor nach jeder Operation und Reload IDs, Reihenfolge, vollständigen Baum und Revision lesen. Ungültige Bewegung unverändert ablehnen, Replace eindeutig definieren, Touchwirkung und Reset mit neuer Generation und ACK belegen. Ohne optionalen Beitrag bleiben Auftrag und Lauf lesbar. Bei Fehler zur bestätigten Revision zurückkehren. Keine Studio-Integration aus dem Spike ableiten.

## G1E-11 · Welche Ergebnisse darf der nächste Agent übernehmen?

**Beobachtung.** T05-A22-P092-F01 ruft zwei Berichtsfunktionen mit veralteten Argumenten auf. E31-Q6R17/R18-fresh gelingt mit getrenntem Ziel und Ausführung. Geänderte Bundles und leere Zitate scheitern, zusätzliche Fremdzitate und umgewandelte Prioritäten können passieren. Unter skills/nova/plugins prüfen pipeline-review und case-study in src/protocol.ts Bindungen, keine inhaltliche Wahrheit. A24-P020/021 zeigt die Grenze zweier übereinstimmender Leser ohne unabhängigen Sollwert.

**Weitere P1 an den Übergängen.** T08-E32-P1a stoppt bei S4-A04-P002-F02 vor SDK-Parität. P1b lokalisiert T04-A22-P128-F01 auf den dritten von acht Pins. P1c–e trennt bei T05-A22-P092-F02 ein erneut erzeugbares Inventar von 38 unerreichten Assertions. P1f–h lässt bei T05-A22-P090-F01 wegen 22 fehlender Quellen 50 Assertions unbewertet. E31-P085 erreicht bei T01-A22-P085-F01 fünf erste JSON-Eingänge nicht. Daraus folgt keine fachliche Niederlage eines Providers.

**AC-G1E-11.** Schema und Referenzrichtung getrennt prüfen. Leeres Ergebnis, falsche Version, fremdes Zitat, fehlende Pflichtarbeit und wiedereingespielter Altbericht müssen am Leser einzeln scheitern. Gültiges Bundle genau einmal dem beabsichtigten Ziel zuordnen. Ein lokaler Vergleich genügt für Format und Version. Bei einer fachlichen Freigabe muss ein unabhängiger Leser die konkrete Behauptung am erwarteten Ergebnis prüfen. Bis dahin Entwurf kennzeichnen und frühere geprüfte Version verfügbar halten.

## Übergabe an Phase 6

[Zuordnung](Zuordnung.csv) führt jeden Schlüssel einzeln zum [Gegenurteil](Gegenurteil.csv). G1E-01 bis G1E-11 bündeln Entscheidungen, keine Fehlerzählung. AC-G1E-01 bis AC-G1E-11 sind vorgeschlagene Abnahmen. B-Zeilen führen zum Paketbericht mit Quellobjekt und Kriterium, X-Zeilen zu T08 mit Fall und Varianten. Frühere Vorschläge in den Zeilen beschreiben die zu sichernde Funktion. Keine Reparaturbeauftragung. Prüfcommit ist die feste Auftragsbasis. D ist die Produktbasis. F1, echte Zustellung und externe Publikation bleiben unbelegt.
