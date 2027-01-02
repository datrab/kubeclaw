# G1D · Wann trägt ein Test eine Freigabe?

1. **Vor dem Start festhalten, was bewiesen werden muss.** Zwei lokale Gate-Läufe mit jeweils drei positiven Provideraufrufen und null Tests zeigen, weshalb eine grüne Prozessmeldung keinen Pflichtfall belegt.
2. **Den fachlichen Endzustand unabhängig lesen.** Ein Timeout kann denselben Negativtest bestehen wie die beabsichtigte Ablehnung. Fehlergrund und ausgebliebene Nebenwirkung gehören zusammen.
3. **Die Zusage erhalten, die Prüftechnik hinterfragen.** Eine freigegebene Menge fachlicher IDs lässt sich einmal pflegen. Die Auswahl vor dem Start und die tatsächliche Nutzung danach bleiben zwei verschiedene Beobachtungen.

## Prüffrage und Widerlegung

Kann ein unabhängiger Agent allein aus Auftrag und Ergebnis entscheiden, ob genau A und B am gewählten Stand wirksam geprüft wurden? Aus D-115 in docs/decisions/test-gate.md, Z. 1173–1179 folgt zunächst nur eine Aussage über den expliziten Prozessmodus. Für A und B erwarte ich zusätzlich, dass A/A bei gleicher Zahl, ein alter Bericht und ein übersprungenes B die Abnahme sperren. Ein reiner Prozessauftrag muss dagegen ohne Fallbericht erfüllbar bleiben. Eine spätere Ablehnung durch den tatsächlichen Leser würde die Reichweite eines zu positiven Zwischenurteils einschränken.

Grundlage sind D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9, Phase 3 ae7bd5a1652eb1decae30ee05b05d96deea5d07c und Phase 4 ce3a00108f8cb04bb8c577d4ba9398bc8f1f1f5e. Die Fallbezüge unten meinen die jeweiligen Teamprotokolle. Keine Live-Aussage. F1 bleibt offen.

## D1 · Pflichtfälle und tatsächliche Assertions

**Beobachtung.** In tests/verification/reliability/project-source-fixture.mjs:34–54 stehen api/ui-exists neben einem Prozessauftrag. Die Routine kürzt den regulären Fixturepfad vor dem Gate. Erst die erweiterten lokalen Kontrollen T03 E08-V2zero/V3zero erreichen run.succeeded ohne api.mjs und ui.mjs. Die Existenzprüfung in V2ctrl/V3ctrl stoppt am ersten Gate. skills/buster/plugins/direct-command/src/provider.js:193–202 zählt vertragsgemäss einen Befehl. skills/nova/core/test-gates/remote-result-authority.ts:144–161 schützt im blockierenden JUnit-Modus gegen null ausgeführte Fälle. E08-C08-J sperrt reine Skips. C08-skip akzeptiert zwei Erfolge trotz übersprungenem A2. E08-smoke belegt zwei Materialisierungen, keine Pipelineausführung.

**Schluss.** Ein Zähler kann leere Arbeit erkennen. Auch eine korrekte Zahl unterscheidet weder A/A von A/B noch einen Test ohne wirksame Assertion. Die fachliche Aussage muss von der Erwartung bis zu einem beobachtbaren Merkmal reichen. Ein Provider darf seinen eigenen Sollumfang nicht aus seiner Ausgabe rekonstruieren.

**Vorschlag und Abnahme.** Beim Feature die freigegebenen ACs, Fall-IDs, Varianten, Pflichtstatus und erwartete Wirkung versionieren. Nur die Auswahl für den konkreten Auftrag einfrieren. Je Pflichtpaar genau ein gültiges Endurteil des massgeblichen Versuchs verlangen. Weitere Versuche bleiben separat sichtbar. A/B grün, A/A, leer, B fehlt, B übersprungen oder nur angekündigt jeweils gesperrt. Mit gültigem A/B bleibt ein optionaler Skip sichtbar und unschädlich. Eine explizit deaktivierte optionale Funktion erzeugt keine Pflicht. Für einen reinen Prozessauftrag genügt D-115. Zusätzliche Fallbindung lohnt erst bei Fallzusagen. Wenn ein beobachteter Ergebnisvergleich dieselbe Abweichung ohne Framework-IDs erkennt, genügt die fachliche ID. Zu jeder riskanten Assertion eine gezielte falsche Wirkung bei gleicher Fallzahl anbieten. Sie muss genau am erwarteten Messpunkt auffallen.

### L16 · Ersatz des Paritätsurteils

scripts/check-suite-parity-ledger.mjs:18–21 vergleicht zwei deklarierte Zahlen und separat die beiden ID-Mengen. Z. 45–50 verlangen vorhandene Belege pro Eintrag. Ohne Einträge greifen diese Regeln nicht. E08-p11/p11b gelingen, p10/p01 scheitern, p00 gelingt trotz deklarierter Eins. Unit verwirft 1/0, Visual verwirft doppelte IDs und fehlende angegebene Pfade, akzeptiert aber eine leere Belegliste. Die fehlenden Originalquellen in unitMissing und visualMissing verhindern den Normalstart. Synthetische Leserproben belegen keine Migration.

Für den Neubau den Entscheid über Vollständigkeit ersetzen. Eine unabhängige Freigabe verlangt A. Nur A mit genau einem passenden lesbaren Wirkungsbeleg besteht. Ohne Quelle blockieren, bei leer/leer, doppeltem A, falschem Inhalt oder fehlendem Beleg keine Parität. Ablehnungen bei einseitigem Verlust, dokumentierte Rückstellung und Wechsel der Autorität erhalten. Eine Rückstellung erfüllt keinen Pflichtfall. Vor einer Umschaltung aktuelle CLI-, npm-, CI-, manuelle und archivierte Verbraucher mit demselben Satz vergleichen. Bei Differenz bleibt die letzte bestätigte Quelle massgeblich. Kein Ersatz ist damit schon abgenommen.

## D2 · Identität, Frische und unabhängige Rücklese

**Beobachtung.** skills/nova/plugins/project-summary/src/summary.ts:132–153 bindet Revision, Run, Policy und Digests. E08-AC2final/AC3final und AC2both/AC3both verwerfen inkonsistente Modul- bzw. Policyänderungen. Demgegenüber liest E08-C08-old drei bestandene Fälle aus einer unveränderten Datei ohne aktuelle Testproduktion. E08-d2/d3 wiederholen das Problem. Ein stabiler Digest beantwortet die Inhaltsfrage, das Erzeugungsereignis bleibt ungeklärt.

**Gegenprobe vom Empfänger.** tests/verification/reliability/delivery-manifest-gate-reference.test.mjs:17–39 sichert einen erfolgreichen Import. Bei fehlender, doppelter oder medienfalscher Referenz in v2 und v3 verlangt der Test genau einen erfolgreichen Manifestzugriff, passenden Fehler, kein Ergebnis und bytegleich erhaltenen Store. Die Eindeutigkeit greift vor dem Ergebnislesen in skills/nova/plugins/remote-test-gate/src/evidence-adapter.ts:19–50. Diese Regression behalten. Auch check-junit-executed-required.mts:133–171 unter tests/verification/contracts prüft bis zum erneut geöffneten Graphen. Ein passender Entscheidungsdigest belegt weder neu ausgewertete Rohdaten noch eine externe Quittung. Der Testserver liefert für die Zustellung 404.

**Vorschlag und Abnahme.** Je Versuch ein leerer Ausgabebereich und Bindung an Auftrag, Stand, Plan, Run, Versuch, Fall und Ergebnisinhalt. Am Leser geänderte AC, fremden Run, liegen gelassene Datei und grüne Hülle mit rotem Pflichtdetail einzeln abweisen. Frische, inhaltlich identische Bytes dürfen bestehen. Ein Zeitstempel allein scheitert an kopierten Dateien. Bei Wiederaufnahme erst die bestätigte Zuordnung lesen. Zwei Importe desselben Ergebnisses ergeben einen logischen Eintrag. Zusätzliche Quittungen nur bei einer unabhängigen Empfangsgrenze. Ohne Wiederverwendung oder Prozesswechsel genügt ein isolierter Aufruf mit direkter Rückgabe. Bei unklarer Persistenz keine erneute Schreibwirkung auslösen.

## D3 · Ablehnung, Abbruch und Reparatur

**Beobachtung.** T03 E09-t1–t3 zeigen, dass in check-project-compiler.mts auch ein Timeout ohne Ausgabe die Negativprüfung erfüllt. E09-r1–r3 zeigen dieselbe Verwechslung bei einem geworfenen Callbackfehler. Die bessere Kontrolle steht in tests/verification/reliability/nova-dispatch-retained-authority.test.mjs:49–66. Fehlendes und beschädigtes Objekt haben verschiedene Codes, der Aufrufzähler bleibt bis zur Wiederherstellung unverändert. Z. 83/93 akzeptieren dagegen auch den Fehler des unerwünschten Callbacks.

**Folge.** contracts/pipeline-test-gate/v1/src/gate-decision.ts:39–50,85–119 und E08-missing/red zeigen dieselbe Reparaturanforderung bei fehlender und fehlgeschlagener Coverage. Q003 braucht getrennte Verantwortung. Bei Q005 ist das positive Knotenflag von der Freigabe zu trennen. E08-noAttempt/warn gegenüber noAttemptV2/warnV2 zeigen die Sperre durch v2 bei unvollständiger Pflichtdeckung. E08-doneSkip betrifft einen abgeschlossenen Knoten mit übersprungenem Ergebnis. Ein positives Flag beweist keinen Agentenstart. Die Buster-Stage in skills/nova/plugins/buster-quality-gate/src/stage.ts:27–49 kann früher zurückkehren.

**Vorschlag und Abnahme.** Statt beliebigem Fehler die fachliche Ursache und die ausgebliebene Wirkung prüfen. Gültig → genau ein Aufruf. Ungültig → erwarteter Code und null Aufrufe. Timeout, Signal, falscher Fehler und unerwarteter Callback dürfen niemals die Ablehnungsprobe erfüllen. Nach Wiederherstellung genau ein weiterer Aufruf. Erwartetes Scheitern separat gegen Grund und tatsächlichen Ausgang prüfen, unerwarteten Erfolg melden. Für die Freigabe gelten folgende Entscheidungen.

| Beobachtung | Entscheidung | Nächster Besitzer |
|---|---|---|
| Alle Pflichtwirkungen am gültigen Stand belegt | freigabefähig im geprüften Umfang | Nova liest die Belege |
| Gültiger Test widerspricht dem Soll | fachlich fehlgeschlagen | Forge nur bei eindeutigem Ziel und Reproducer |
| Test fehlt, ist veraltet, widersprüchlich oder übersprungen | Pflicht offen, keine automatische Produktkorrektur | Buster oder Testbesitzer |
| Vorgabe unklar oder widersprüchlich | Entscheidung offen | Anforderungsverantwortlicher |
| Start gescheitert, Timeout oder Cleanup unklar | blockiert, Wirkung gegebenenfalls unbekannt | Runner, vor Wiederholung Zustand lesen |

Nur bei einer rein lokalen, nebenwirkungsfreien Prüfung mit eindeutigem Rückgabetyp kann der separate Wirkungszähler entfallen. Diagnose mit Komponente, AC, Run, Versuch, Soll/Ist, Ursache, Auswirkung und nächster Prüfung abnehmen. Keine Rohprompts oder vertraulichen Nutzdaten. Prozesscode für Automatisierung behalten.

## D4 · Was misst die Assertion?

**Beobachtung.** Bei E08-covlie ergeben die DA-Zeilen 2/2, die deklarierte Summe 2/100. Der Provider besteht, obwohl der Umfang widersprüchlich ist. covlow, covempty und covdigest trennen echte Unterschreitung, fehlende Daten und falschen Digest bereits. E08-j2 akzeptiert einen positiven Fall trotz gemeldetem Fehler in der Suite. E08-a2 meldet Erfolg bei null Regeln. E08-l6 behandelt ein unerwartetes Objekt bei Exit null wie eine leere Trefferliste, l7 erkennt den Fehler bei Exit eins. Die Prüfung des Rückgabecodes ist nützlich und deckt nur einen Teil des Vertrags.

**Schluss.** Drei verschiedene Fragen brauchen getrennte Antworten. Wurden alle vorgesehenen Fälle ausgewählt? Sind die Messdaten konsistent? Unterscheidet die Assertion eine fachlich relevante Abweichung? Weder 100 Prozent Zeilendeckung noch die Zahl registrierter Tests beantworten die dritte Frage. Umgekehrt ist fehlende Messung kein Beweis eines Produktfehlers.

**Vorschlag und Abnahme.** Je Provider dieselben Mindestfragen stellen, die fachliche Erwartung im jeweiligen Modul belassen. Bei LCOV den vereinbarten Datei- und Zeilenumfang gegen die Details prüfen, bei JUnit Summen und Fälle vergleichen. Ungültige Form, leere Pflichtmenge, echte Verletzung und gültige Messung müssen vier unterscheidbare Resultate liefern. Ein generischer Ergebniszähler ist günstiger, übersieht aber bei unveränderter Anzahl eine vertauschte Zuordnung. Eine zusätzliche unabhängige Messung rechtfertigt sich, wenn sogar plausible Details am falschen Ziel entstehen können.

Zum Beispiel genügen für P114 und P117–122 weder Texttreffer im Dockerfile noch ein Listener im Kommentar oder eine verdeckte Überschrift. Am günstigsten zunächst aktive Anweisung und Selektor strukturiert prüfen. Erst für die Zusage „erreichbar und sichtbar“ im gebauten Ziel Antwort, sichtbaren Inhalt und tatsächlich angewandte Regel beobachten. Einen Selektor bei gleichen Ports ändern und einen Text bei unverändertem DOM verdecken. Beide Varianten müssen an der passenden Grenze scheitern. Wenn eine reine Strukturzusage vereinbart ist, entfällt die Browserpflicht für diese Zusage. Browserwirkung dann ausdrücklich offen lassen.

## D5 · Historische Tests, doppelte Pflege und falsche Alarme

**Beobachtung.** In T08 E30-migration scheitern Prüfer und Generator. scripts/generate-suite-migration-status.mjs:8–11,43 liest selbst den fehlenden Status und erzeugt Markdown. scripts/check-suite-migration-workflow.mjs:19–20 liest vor der Moduswahl. Z. 61–141 schützen weiterhin wertvolle Phasen- und Quittungsregeln. T08 E31-P085 zeigt fünf getrennte blockierte Einstiegspunkte. Bei P092 sind zwei alte Builder-Aufrufe unbrauchbar, die v4-Kontrollen erkennen dagegen veränderte Bundles. T08-E32-P1b scheitert bereits am dritten von acht Pins. Ein ungeprüft aktualisierter Hash würde die Basisfrage verdecken.

**Falsch negativ für korrekte Arbeit.** Bei T06 E24-Z10 verlangen check-plugin-system-v2-import-safety.mjs:29–32 und check-plugin-system-v2-phase12.mts:51–53 unter tests/verification/contracts jeweils 17/18 statt der ermittelten globalen 21/21. Lokale IDs ergeben bei Adaptern 18. Das ist eine Differenz der Zählweise, keine bestätigte Aktivierung. Ein umbenannter Test kann analog eine fachlich unveränderte Funktion blockieren. Umgekehrt kann der Austausch eines Eintrags bei konstanter Zahl unentdeckt bleiben.

| Kandidat | Erhalten und zusammenführen | Gleichwertige Abnahme vor Ablösung |
|---|---|---|
| Doppelte Zähler und Matrixdeklarationen, P093/P107/P112 | Eine genehmigte Liste je Vertrag. Registrierung, Auswahl und Aktivierung separat messen. | ID bei gleicher Zahl tauschen, einen der 13 abweichenden Hooks auslassen und einen von 46 Fällen wählen. Nur korrekte Auswahl in JSON und Markdown, fehlende Aktivierung sperrt. |
| Importierte Testmodule, P135/P140/P145 | Nur Fixture-Aufbau teilen. Registrierung beim verantwortlichen Test belassen. | Einzeln und gemeinsam exakt dieselben eindeutigen IDs, keine zusätzliche HTTP-Probe, kein Verlust des separat ausgewählten Replay. |
| Historische Pflichtrezepte, Q002/P085/P090–092 | Heute genutzte Ablehnung, Reihenfolge, Quittung und Quellenbindung als kleine Vertragsfälle übernehmen. | Aus frischem Checkout gültige Eingabe bis zum Leser, dann falsche Reihenfolge, fehlendes Receipt und fremde Bindung einzeln ablehnen. Unerreichte Nachfolger ausweisen. |
| Alte Journale, Snapshots und Capture-Anweisungen, P069/P149–157 | Kompatibilitätsfixture an belegter Revision mit Herkunft belassen, solange Import oder Rückweg sie braucht. | Original mit passendem Leser öffnen, falschen Commit, Hash und fehlendes Mitglied getrennt ablehnen. Ein synthetisch lesbarer Datensatz allein reicht nicht. |

**Entscheidung.** Ein zweiter Test lohnt, wenn er einen anderen Fehler erkennt oder einen eigenen Verbraucher absichert. Zwei Kopien derselben Sollzahl erhöhen dagegen die Zahl manueller Änderungen und können gemeinsam falsch sein. Erst nach Vergleich der erkannten Fehler, Prüfung dynamischer und manueller Aufrufer, Builds, CI, Archive und Rollback sowie ausdrücklicher Bestätigung darf ein Altweg aus der Pflichtauswahl fallen. Bei Verlust den bisherigen gepinnten Leser parallel erhalten. Keine Löschfreigabe. Für P069 fehlt das Originalmanifest. Nur die Wahl einer historischen Importkompatibilität braucht diesen Altbeleg.

## D6 · Abbruch, Wiederholung und Testkosten

**Beobachtung.** T04 E14-Z20 verwechselt fehlgeschlagenes Nachsehen mit Abwesenheit. Z21 und EXTRA lassen einen weiteren Abbaufehler im erwarteten Git-Fehler untergehen. S6-R5-B02 und T02 E06 zeigen lokal zwei Commits trotz einer Zusatzbuchung. Ein Budget zählt Versuche, der Empfänger zählt Wirkungen. P106 zeigt daneben, wie fünf erfolgreiche Capture-Tests ein über zwei Chunks verteiltes Zeichen übersehen. Die Gegenprobe misst sechs statt zwei Bytes. Fehlende lokale Fristen in Paketberichten belegen für sich keinen unbeschränkten Gesamtlauf.

**Abnahme.** Erst eine lokale isolierte Fixture mit eigenem Arbeitsbereich, reproduzierbaren Eingaben, Restfrist und kontrolliertem Abbruch. Nach Erfolg, Fehler und Abbruch null eigene Restprozesse, offene Ports oder Testordner und unveränderte fremde Fixtures verlangen. Ein abgewiesener Lookup lässt den Zustand unbekannt. Nach verlorener Bestätigung einmal den Empfänger lesen, dann höchstens eine dauerhafte Änderung und eine passende Quittung akzeptieren. Ausgaben über Chunk-Grenzen in Rohbytes zählen. Mehr Isolation und native Integration nur für Aussagen über Kernel, Datenbank, Browser oder externen Empfänger, die ein lokaler Ersatz nicht beobachten kann. Erreicht eine leichtere Probe dieselbe Fehlerunterscheidung und denselben Endzustand, bleibt sie im schnellen Pfad.

### Beide Urteilswechsel

| Beleg | Tragfähiges PASS aus Phase 3 | Grenze von BLOCKED in Phase 4 und Konsequenz |
|---|---|---|
| Q2-G38 | D-115 zählt im expliziten Exit-Modus genau einen Befehl. Die Existenzassertion erkennt die fehlende Datei. | E08-Q2-G38-K08 lässt die Sandbox offen. Prozessprüfung erhalten. Nur bei Übernahme dieser Laufzeit isolierten erlaubten Start, verweigerte Wirkung und bestätigtes Prozessende verlangen. |
| Q3-L32 | skills/prism/tests/native/worker-readiness-gate.mts:9–30,39–40 verlangt einen passenden Pass ohne Skip, Todo, Abbruch oder Fehler. | E08-Q3-L32-K06/K10. postgres-suite.mts:46–58 meldet Erfolg vor Abschluss der Bereinigung. Native Query und Clientwirkung sowie Aufräumen nach Abbruch fehlen. Nur für Übernahme des Harness mit realer DB rücklesen, Fehler und Wiederholung einschliessen. |

Die offenen Einzelkriterien stehen bereits neben den früheren Gesamturteilen. Beide begrenzten PASS bleiben gültig. Die Alternativen für den Neubau hängen hier nicht von einer Wiederholung des alten Systems ab.

### Was vor einer Übernahme noch zählt

Die 20 offenen E08-Zeilen bleiben in Gegenurteil.csv über die Varianten auffindbar. B09 betrifft Speicher, B22 Browserumfang, B30 unterbrochene Auswahl, B33 Ziel und Laufzeit, B34 Zielbindung. F18, G02, G19 und G21 lassen tatsächliche Ausführung bzw. Zugriff offen. G31 lässt externe Leser und deren Aufruf offen. Dazu kommen die drei Kriterien der beiden Wechsel und fünf fehlende Gesamtketten. follow19–22 betreffen echten Merge mit Echo, zwei Merges mit Altquittung, zwei Runs mit Callback und Werkzeugen sowie native Auswahl bis Import. E08-end ist kein F1-Abschluss. E01 scheiterte vor Dispatch am fehlenden Stage-Besitzer. Q001 in E10 ist ein separater Profilabbruch. Keine Ausnahme anpassen.

Für eine direkte Übernahme der D2-Grenzen aus A22 wären eigene Belege nötig. P085 und P093 brauchen eine beobachtete Isolation, P147 die tatsächliche Ressourcengruppe und deren Ende. P086 verlangt begrenzte Schreibwirkung, P090 den Ausschluss des abgelösten Besitzers. P094 muss vor unerlaubtem Kontakt stoppen, P109 das zugelassene Ziel nachweisen und P133 die Rollentrennung beim Empfänger zeigen. Die zugehörigen K08-Nachweise liegen bei G2C. Für den vollständigen Neubau bleiben dies Abnahmen der gewählten Lösung. Die 327 Verweise enthalten keinen unbedingten Vorentscheid über einen Altbetrieb.

## Wie ein neuer Agent die Strategie anwenden kann

1. **Forge** legt beim Feature die versionierte Zusage, Beispielwerte, fachliche Negativkontrolle und den lokalen Test ab. Gemeinsame Fixture-Helfer dürfen keine Tests registrieren. Der Fallbesitzer dokumentiert Einstieg, Abhängigkeiten, erwartete Wirkung, Fehlercode und Rücksetzung.
2. **Echo** prüft am selben Stand, ob die Gegenprobe die relevante Assertion überhaupt erreicht und ob Soll und Ist aus unabhängigen Quellen stammen. Ein beabsichtigter Fehler muss an genau dieser Stelle auffallen. Bei fehlender fachlicher Vorgabe bleibt die Entscheidung offen.
3. **Buster** liest ohne Chat und ohne Übernahme des Forge-Urteils die freigegebenen Fälle. Ein zweiter Agent muss aus einem frischen Checkout dieselben IDs auswählen, die Kontrollabweichung benennen und den Endzustand aus den auftragsgebundenen Belegen rekonstruieren können. Pro Version und Versuch geplant, gestartet, beendet, übersprungen und wiederholt getrennt zählen. Ein abwesendes optionales Modul lässt den Grundfall lauffähig.
4. **Nova** entscheidet nur anhand der gültigen Ergebnisse. Erst einen vollständigen kleinen Ablauf mit Wiederaufnahme, dann ein zweites fachlich anderes Modul prüfen. Dessen lokale Tests müssen ohne neue Falllogik im Core anschliessbar sein.

**Messlatte für Phase 6.** Dem schlanken Satz und der breiten Vergleichssuite dieselben beschriebenen Fehler und gültigen Kontrollen geben. Keine verlorene Pflichtmutation, keine Freigabe bei ungeklärtem Ergebnis, kein blockierter gültiger Kontrollfall. Danach Laufzeit, CPU-Zeit, Spitzenverbrauch, Wiederholungen, wechselnde Urteile bei gleichem Stand und manuell zu ändernde Sollstellen je Vertragsänderung vergleichen. Nur bei gleicher Aussagekraft den günstigeren Satz wählen. Für jede verlorene Fehlerunterscheidung den separaten Test behalten. Eine Einsparung ist bisher eine Hypothese.

## Leseschlüssel

[Zuordnung](Zuordnung.csv) führt über die Prüf-ID zum [Gegenurteil](Gegenurteil.csv). D1–D6 sind Themen, keine Gleichsetzung der Ursachen. Bei sieben identischen A22-P1 und E08-Zusatzaufträgen verweist die zweite Zeile auf dieselbe Prüfung. Der Prüfcommit bezeichnet den Quellstand des Urteils, die Produktrevision stets D. Bei A22 gehören die Ziffern im Paketkontext zur jeweiligen Originalfassung gemäss [Berichte](../../phase2/Berichte.md) bzw. dem Beleglink in findings.csv. Der K03-Kontext beschreibt die Paketanschlüsse. Der Anker ist nicht zwingend der einzige Leser. Gegenproben und Abnahmen sind Prüfentwürfe, soweit die Beobachtung keinen ausgeführten Vorversuch ausweist. Das Gegenurteil betrifft die belegte Reichweite, keine Umwertung der Produktregister.
