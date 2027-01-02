# G2A · Wann darf ein zweiter Versuch starten?

1. **Bei verlorener Antwort zuerst die Wirkung lesen.** Ein bestätigtes Ergebnis erneut zustellen. Bei unklarer Speicherung die Arbeit sperren. In E02 F10 waren vor dem Neustart zwei Ergebnisse und nur ein Abschlussdatensatz (Closure) sichtbar.
2. **Besitz und Prozessende getrennt nachweisen.** Ein abgelaufener Claim entzieht dem alten Prozess keine Schreibrechte. Die lokale Duplikatsperre reicht bis zum Instanzwechsel. Eine verspätete Rückgabe darf nach Entwertung keine neue Generation abschliessen.
3. **Parallelität braucht zwei Grenzen.** Der fachliche Graph entscheidet, was unabhängig ist. Erst die verfügbare Kapazität entscheidet, was gleichzeitig starten darf. Eine Reservierung belegt weder das Limit beim ersten Befehl noch das Ende aller Kinder.

## Prüfrahmen

Auftrag e03186367ecd91bd96e9aa6a17f0adc2c39ad5b9, Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. [Phase 3](../../phase3/Abschluss.md) ae7bd5a1652eb1decae30ee05b05d96deea5d07c und [Phase 4](../../phase4/Abschluss.md) ce3a00108f8cb04bb8c577d4ba9398bc8f1f1f5e. Die Kennungen E02 beziehen sich auf T01, E11–13 auf T04. Statische Gegenprüfung und Auswertung vorhandener lokaler Läufe. Kein neuer Produktlauf, kein E33-Transfer, F1 offen. Vorschläge zur Abnahme am Neubau, keine Architekturfreigabe.

**Erwartung aus den Fallkarten.** Nach Unterbruch zwischen Ablage und Quittung muss derselbe Empfänger einmal R1 und keinen Ersatz R2 sehen. Bei unklarem Besitz muss ein zweiter Ausführer vor seiner ersten Wirkung warten. Ohne gültige Zuordnung oder nach Vorabbruch müssen null Arbeitsmarker entstehen. Ein einziger später Fremdmarker widerlegt die entsprechende Zusage.

## Neun Urteilswechsel

| Quelle | Urteil und entscheidende Gegenprobe |
|---|---|
| Q2-B13 | PASS → BLOCKED. F03–07 schützen den Import, F04b/F05b weisen R2 ab. B03 fehlt die Weiterverarbeitung desselben gültigen Manifests bis zur Summary. P2 betrifft einen anderen Auftrag. |
| Q5-E30 | BLOCKED → PASS. P1 liefert trotz identischem Header DURABLE_BLOB_NOT_FOUND. Erst Header und Archiv gemeinsam ergeben in P2 identisches Laden ohne Neuversand. Lokal ausreichend für den Restore-Umfang. |
| Q5-R09 | PASS → FINDING. R10 bei 65’537 Bytes verändert Rehydration die Feldfolge. Direkter Stringvergleich meldet Konflikt. R23 findet das Receipt vor dem Lock. Kein Beweis für doppelten Versand auf diesem Weg. |
| Q3-R01 | PASS → BLOCKED. Die injizierte Runtime hat Vorrang. Die Plankapazität belegt keine Parallelitätsgrenze im Rollenimage unter Last (K09). |
| Q3-R02 | PASS → BLOCKED. E11-DUP trennt erneute Zustellung an dieselbe und an eine neue Instanz. Dauerhafte V1-Sperre und Identitätsdurchsetzung bleiben unbelegt (K06/K08). |
| Q3-R03 | PASS → BLOCKED. Die reservierte Abschlusszeit beschränkt den Wrapper. Der tatsächliche Host muss auch bei knappem Claim späte Wirkung verhindern (K08). |
| Q3-R04 | PASS → BLOCKED. V3 prüft neue Profile und Budgets. Ein bekannter Versuch hat einen eigenen Wiederaufnahmepfad. Es fehlen Besitzwechsel um den Seal und die realen Grenzwerte (K08/K09). |
| Q3-R08 | PASS → BLOCKED. Optionales v bei bindendem Buildsuffix ist als Auswahlregel tragfähig. Ein Rollenwechsel über Renderer, Preflight und laufenden Host fehlt (K05/K08/K12). |
| Q4-G40 | PASS → BLOCKED. Policyprüfung vor Ablage schützt die Installation. Nach Neustart fehlt die Zuordnung der tatsächlich geladenen Policy zur Prozessgruppe (K06). |

## G2A-01 · Ein unbekannter Ausgang ist kein neuer Auftrag

**Beobachtung.** D skills/nova/core/execution/stage-executor.ts:35–52,128–145 behandelt die Abschlussbuchung im selben Fehlerpfad wie den Pluginaufruf. Nach erfolgreichem Append und verlorener Antwort steht im Versuch zuerst passed, dann retry. E02 F01/F02 und Q5-R04 zeigen zwei Starts, drei Enden und run.succeeded im Störfall. Der Evidenzleser meldet RUN_EVIDENCE_ATTEMPT_INVALID. Auf anderer Ebene entstehen in Busters runner.ts:1032–1052 bei F09 vor Speicherung zwei Aufrufe und ein Ergebnis, bei F10 nach unklarer Speicherung zwei Aufrufe und zwei Ergebnisse. Vor dem Neustart ist es beide Male eine Closure. Nach erneutem run() bleibt es in F09 bei einer, F10 hat nun zwei. Es gibt keinen weiteren Aufruf. Die nachträgliche Zuordnung beseitigt die zwei bereits gespeicherten Ergebnisse nicht. Auch E06-Kill zählt zwei Git-Stände bei einer Zusatzbuchung. Drei verschiedene Messpunkte, keine gemeinsame Fehlerzählung.

**Schluss.** Bewahren, was W1–3 in der lokalen Mutation leistet. Annahme ohne Receipt sperrt, Receipt ohne Abschluss führt zur Klärung des Abschlusses. Bei eindeutig ausgebliebener Wirkung und beendetem alten Besitzer ist ein neuer Versuch im Budget vertretbar. Bei später möglicher Zustellung braucht es zusätzlich einen wirksamen Ausschluss der alten Anfrage oder Deduplizierung am Ziel. Ein leeres lokales Journal genügt nicht. J1/J2 zeigen warm 24, kalt 23 Einträge bei fehlendem letztem Byte. Der Zustand eines externen Empfängers bleibt offen.

**Vorschlag und Test.** Erst ein dauerhafter Auftragsschlüssel, separater Versuch und lesbarer Status. Ein zusätzlicher Zustelldienst lohnt erst bei unabhängiger Verfügbarkeit. Auch er braucht denselben Zielabgleich. Bei einem Ziel ohne Statusabfrage oder garantierte Deduplizierung bleibt die Wiederholung gesperrt, bis ein Verantwortlicher die Wirkung klärt. Vor und nach Commit sowie nach ACK abbrechen. Pro bestätigter Wirkung genau ein Zielobjekt, pro begonnenem abgeschlossenen Versuch genau ein Ende, null Zusatzaufrufe nach bestätigtem Ergebnis. Gleiche Werte mit anderer Feldreihenfolge, leerem Optionalfeld und ausgelagertem result gegen echten Inhaltswechsel testen (Q5-R09/R26, effects/journal.ts:146–165,195–209).

## G2A-02 · Was die Quittung bestätigt

**Beobachtung.** D skills/nova/core/test-gates/remote-result-import.ts:105–111,155–161,163–205,222–260. Beim Wiedereintritt über import prüft completed die persistierte Entscheidung und Blobs vor dem optionalen ACK. Das direkte Wiedergeben eines complete-Eintrags in record und die Graphprojektion haben einen engeren Auftrag. In F06/F07 bleibt ein Graph bei fehlendem oder beschädigtem Blob, ohne ACK. F04/F05 quittieren R1 erneut, F04b/F05b sperren R2. Beim separaten Artefaktpfad lehnt A4 den falschen Produzenten ab, A3 projiziert trotzdem Versuch 2 zum Ende von Versuch 1.

**Schluss und Vorschlag.** Eine massgebliche Entscheidung mit unveränderlicher Referenz auf Run, Eingabestand, Versuch, Ergebnisdigest und alle benötigten Bytes genügt, wenn der Leser daraus selbst reproduzieren kann. Zweite Ergebnisablage nur bei belegter unabhängiger Aufbewahrungspflicht. Sonst entstehen zwei konkurrierende Verfallsstände. Bei gelöschten Bytes darf die historische Entscheidung sichtbar bleiben, ihre Wiederverwendbarkeit muss entfallen.

**Abnahme.** Identisches gültiges Manifest bis Summary verfolgen. Nach Verlust vor und nach ACK genau eine wirksame Entscheidung, zweimal derselbe Digest, keine neue Fachausführung. Ein fehlender Blob, R2 oder fremder Versuch sperrt neue Bestätigung. Header allein muss beim Restore scheitern, vollständiges Archiv liefert dieselbe Entscheidung. B03 ist weiter offen.

## G2A-03 · Wer noch schreiben kann

**Beobachtung.** D skills/buster/engine/test-gates/runner.ts:738–755 wählt per Plan die Runtime. skills/worker/core/worker/local-runtime.ts:155–204,223–236 schützt lokal und verwirft späte Rückgaben. E11-DUP zeigt die erneute Wirkung nach Instanzwechsel. Getrennt davon führt Prism über skills/prism/server/worker.ts:12–25 zur nativen Ausführung. native-attempt-recovery.ts:26–40 fordert für das Archiv disposed und gleiche Endmessung. Ohne intakte Speicher ist ein fehlender Owner kein Startausschluss. T04-C11-L2/L3 belegen lesbaren Spool und erhaltene Reservierung nach SIGKILL. Die Archivmessung war synthetisch.

**Gegenprobe.** T04-GIT lehnt 1024 bei 128 Bytes kontrolliert ab, small.txt ist bereits geändert. E11-Z01/Z02 zeigen bei EACCES bzw. EPERM einen späten Endmarker. E11-Z05 beobachtet Abort nach 25 ms, nach 2 s noch keine Rückkehr. Ein zurückgegebener Fehler beendet keine Schreibfähigkeit.

**Vorschlag und Abnahme.** Ein Besitzer pro Versuch mit dauerhafter Generation und gesperrter Nachfolge bis zum bestätigten Ende. Wo Fortschritt trotz unerreichbarem Altbesitzer nötig ist, darf nur ein vom Empfänger durchgesetzter Generationswechsel dessen Schreibrecht ersetzen. Das befreit keine belegte Kapazität. Nach Reservierung, Spawn und Archiv jeweils abbrechen, zwei Anwärter und einen verspäteten Abschluss einspeisen. Höchstens ein schreibberechtigter Besitzer, null alte Übernahmen, bei offenem Ende keine Kapazitätsfreigabe. Wiederanlauf aus intaktem Archiv ohne neuen Spawn.

## G2A-04 · Was parallel laufen darf

**Beobachtung.** D skills/nova/project/compiler.ts:67,182–190 setzt die Breite auf eins und koppelt über previousGate. Der E2E-Treiber tests/verification/e2e/run-v2-production-pipeline.mts:594–603,740 kann Breite zwei wählen und trotzdem Vorgänger erzwingen. T01 E03 C04 und C09d–f zeigen die Grenze zwischen erzeugtem Graph und synthetischer Überlappung im Scheduler. Die zusätzliche Replayprobe in T01/Teilproben.md lässt c nach Entwertung mit alten Fakten zurückkehren. Keine beobachtete Live-Freigabe.

**Kapazität.** D skills/worker/core/worker/resource-reservations.ts:11–36 zählt ausstehende Zuteilungen synchron mit. Bei 8 von 16 GiB belegt passt genau eine von acht weiteren 8-GiB-Anfragen (T04-C12-L1). E12-QUOTA hält reserved nach Platzmangel. E12-GROUP sperrt fehlende und ungültige Roots. Es fehlen positive Kernelwerte am ersten Befehl. E12-Q4-G22 akzeptiert gleiche Mengenstärke trotz fremder ID. E11-Z03 zeigt, dass ein neuer Kontext die lokale Wartezeit umgeht.

**Vorschlag und Abnahme.** Fachliche Kanten aus verbrauchten Verträgen ableiten, gemeinsame Publikation getrennt serialisieren. Bei kollidierenden Schreibbereichen oder nicht isolierbaren Tests die betreffende Arbeit serialisieren. Zentrale Kapazitätskoordination erst bei mehreren unabhängigen Zuteilern desselben Budgets. Kein zweiter Hostplaner neben einer bereits durchsetzenden Instanz. Zwei unabhängige Module müssen bei zwei freien Plätzen überlappen und bei einem Platz Peak eins halten. Ein gemeinsamer Nachfolger startet genau einmal nach beiden aktuellen Ergebnissen. Nach Änderung von A bleibt B gültig. Fremde Abschluss-ID zählt null. Pro Versuch Zuordnung vor erstem Marker, CPU, Speicher, Prozesse und leere Gruppe nach Ende prüfen. Keine Lastprognose aus der Reserveprobe.

## G2A-05 · Browserstart, Ende und Testwirkung

**Beobachtung.** D skills/buster/engine/test-gates/browser-playwright-runtime.ts:72–75,85–94,107–119 registriert den Listener nach Spawn. Die Gruppenbereinigung mit cgroup ist von der lokalen Prozessbeobachtung getrennt. T04-S-BR zeigt fünf Starts in fünf Varianten einschliesslich Vorabbruch. PID und PGID nach 200 ms jeweils nicht vorhanden. Kein echter Seitenaufruf. T04-DEADLINE liefert aussen CANCELLED bei unterschiedlichen Ursachen. QA-D-13 zeigt expected/failed als passed trotz Pflichtliste.

**Vorschlag und Abnahme.** Gemeinsame Startprüfung mit getrenntem Ergebnisleser. Eigene Ausführungsumgebung je Job, wenn geteilte Profile oder Rechte die Trennung sonst nicht erlauben. Eine zusätzliche Umgebung löst keine Fehlwertung im Leser. Zwei Identitäten und Seiten, Versuch vor Start abbrechen (null Marker), während Navigation abbrechen und Frist überschreiten (verschiedene Ursachen). Nach definierter Nachlaufzeit null Kinder, null fremde Dateien. Ein alter Kandidat, Skip oder rohes failed erfüllt keinen verlangten positiven Pflichtfall. Erwarteten Negativtest gesondert ausweisen. E33 und die Eignung einer anderen Laufzeit bleiben ausserhalb dieses Urteils.

## G2A-06 · Wer die Befugnis wirklich erzwingt

**Beobachtung.** E11-Z04 übernimmt bei fehlendem Registrierungseintrag den erwarteten Modellnamen trotz abweichendem oder fehlendem Bericht. Ein abweichender Listeneintrag wird zurückgewiesen. D skills/common/plugins/runtime-dispatch/src/openclaw-session.ts:150–165 und T04-MODEL unterscheiden Vorgabe und Beobachtung. Für den Host prüfen scripts/install-native-worker-pools-stage.sh:13–23 und tools/native-worker-nri/main.go:65–110,135–141 die Auswahl. Unmarkierte Geschwister bleiben ohne Anpassung. Wirksame Identität und Isolation nach Neustart sind offen.

**Entscheidungsbedarf.** Nur falls gemeinsame Ausführung oder direkter Zugriff zur Wahl steht, muss vor dieser Wahl feststehen, wer den Zugriff verweigern kann. Eine nachweislich beschränkte Jobidentität genügt. Ein vermittelnder Dienst lohnt erst, wenn der Empfänger Ziel, Operation oder Leser nicht selbst begrenzen kann. Ohne Beleg getrennte Ausführung und minimale Rechte planen. Keine Übernahme der D2-Zusagen.

**Abnahme.** Je Rolle ein erlaubter und ein fremder Auftrag mit gleichem Payload. Am Empfänger genau eine erlaubte und null fremde Wirkungen oder private Treffer. Fehlender Istwert bleibt unbekannt. Auch nach Neustart müssen Auftrag, Rolle, Prozess und Ziel zusammenpassen. Bei Fehlschlag Autorisierung sperren und den letzten geprüften Stand verwenden.

## G2A-07 · Fehler und Kosten bis zum Empfänger

**Beobachtung.** E11-Q3-R06, Q5-E16/W02 und T04-C11-IO zeigen, wie der Fehler der Ausgabesenke hinter einem Prozesssignal verschwindet. E12-Q3-R28 verkürzt eine übergrosse Timerangabe auf 1 ms. S6 R4-B3 zeigt ein noch aktives Kind bei geschlossenen lokalen Pipe-Enden. Demgegenüber bestätigt R4-B8 die begrenzte Eskalation des konkreten Lint-Adapters.

**Vorschlag und Abnahme.** Einen strukturierten Abschluss je Versuch mit Komponente, Operation, sicherer Referenz, Ursache, Folge, Frist, Besitzer und nächstem Abgleich führen. Ergänzende Spuren über Run, Attempt und Trace verbinden. Eine zweite persistente Diagnosespur erst bei unabhängigem Wiederherstellungsbedarf. Bei gleichzeitiger Senkenstörung und Timeout beide Ursachen, genau eine Meldung und den tatsächlichen Endzustand prüfen. Keine Rohdaten in Diagnose oder Labels. Laufzeit, Spitzenverbrauch und Wiederholungen im Zielprofil gegen vorher festgelegte Grenzen messen. Ohne Zielprofil keine Zusage über Dichte oder Kosten.

## G2A-08 · Was von einem lokalen Nachweis übrig bleibt

**Beobachtung.** Ein Schema bestätigt Form, ein Reexport den erreichbaren Einstieg. A05-P003 startet selbst keinen Worker. Die Auswahl liegt beim Runner. A03-P017/K05 erlaubt lokale Erweiterung, der ursprüngliche Sprachrundlauf scheitert gesondert. A04-P023/K05 belegt Austauschbarkeit am Decoder, die geteilten UTF-8-Bytes bleiben auf D fehlerhaft. A15-P018/K06 bestätigt im lokalen PostgreSQL/HTTPS-Versuch den Statusabgleich, keine Controllerwirkung. E02 Q3-R30 schützt die Zieldatei, Q3-R23 lässt einen leeren Scan zu.

**Vorschlag und Abnahme.** Den kleinsten Vertrag am tatsächlichen Verbraucher erhalten. Alte Importer nur bei belegtem Datenbedarf parallel führen. Vor Ablösung einen gültigen Altfall, einen leeren und einen mehrdeutigen Bestand durch den heutigen Leser schicken. Genau ein lesbares Ergebnis im gültigen Fall, keine Überschreibung und keine Erfolgsbestätigung bei Unklarheit. Eine zweite fachliche Komponente muss ohne neue Sonderbehandlung im Kern funktionieren. Ohne optionalen Beitrag bleibt der Grundlauf nutzbar. Bei Verlust zum gesicherten Datenstand und bisherigen Leser zurückkehren, laufende Aufträge separat abgleichen.

## Welche Optionen vor der Wahl einen Beleg brauchen

Die 15 Verweise mit VOR_ENTSCHEID betreffen drei Fragen. Sie halten die Planung eines neuen Kerns nicht auf. Wer die jeweilige Option ausschliesst, kann den alten Laborversuch auslassen. Die Abnahme der entsprechenden Schutzwirkung am Neubau bleibt erforderlich.

| Option | Entscheidende Beobachtung | Konsequenz ohne Beleg |
|---|---|---|
| Gemeinsamer Host für fremde Prozesse und Browser (10 Verweise) | A04-P012/K08, A05-P005/K08 und A12-P004/K08 jeweils als Nachweis und Zusatz, Q3-R31, Q3/2 sowie A22-P093/K08 und A22-P147/K08. Auf dem vorgesehenen Ausführer gültige Bindung schon beim ersten Marker, verweigerte zweite Identität, kein Restprozess, getrennte Dateien und gleiche Endzähler im Archiv. | Keine gemeinsame Vertrauensgrenze voraussetzen. Isolierte Ausführung vorsehen. Der alte Pool braucht keinen Ausbau. |
| Direkte Schreib-, Lese- oder Netzwerkrechte (4 Verweise) | A08-P003/K08, A09-P012/K08, A12-P005/K08, A13-P014/K08. Jeweils Zielbindung am tatsächlichen Operatoradapter, Repository, Objektleser und Protokollempfänger widerlegen oder bestätigen. Kein Transfer zwischen diesen Prüfungen. | Zugriffe auf nachweisbar erlaubte Operationen beschränken. Falls das Ziel nicht selbst begrenzt, eine vermittelnde Stelle prüfen. |
| Gemeinsamer Betriebs- und Nutzdatenstrom (1 Verweis) | A03-P003/K08. Zwei Leserprofile, null private Treffer für Betriebsleser bei positiver Kontrolle des berechtigten Lesers. | Nutzdaten getrennt halten. Routing ist keine Rechteprüfung. |

Für die übrigen P1-Nachweise genügen die vorhandenen Beispiele zur Wahl des Schutzprinzips. Das betrifft Besitzerwechsel, Reparaturaussteller, unbestätigten Versand und Push, Parallelität und Versionierung von Beobachtungen. Ob die neue Implementierung diese Prinzipien einhält, bleibt eine Abnahmefrage. Bei bereits genehmigter Arbeit im Übergang keine automatische Neuvergabe. Zuerst Journal, Besitz, Eingabestand und Zielwirkung abgleichen.
