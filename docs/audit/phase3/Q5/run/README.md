# Q5 · Laufzustand und Ergebnisnachweis

**Ergebnis.** Ein erfolgreich abgeschlossener Nova-Lauf kann eine unlesbare Versuchshistorie hinterlassen. Beim simulierten Verlust einer Bestätigung nach erfolgreichem Journal-Append hat der Runner die Stage zweimal ausgeführt. Eine zweite, unabhängige Probe zeigt eine weitere Grenze. Der Runner kann eine Referenz einem nie angelegten Versuch zuordnen und trotzdem Erfolg melden. In beiden Fällen hat der echte Evidenzleser das Ergebnis zurückgewiesen.

## Umfang und Beleggrenze

Produkt D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`, Auditbasis `226fa30102ef3cfbda5de83f013ca83aad1663d9`. Ausschliesslich D als Ist-Beleg. [Kanten und Gegenproben](kanten.json) enthalten 21 eigene Übergaben mit 3 PASS, 15 FINDING und 3 BLOCKED. Fünf weitere Zeilen vertiefen Q5-W01, B01, B02, B03 und B06. Sie zählen nicht erneut. Alle 26 Zeilen enthalten K01–K12, einschliesslich verbleibender Blockaden innerhalb einer FINDING-Zeile. 73 verschiedene Quellpfade aus 25 Paketen in der Matrix. Tests und reine Leser sind darin enthalten. Dies sind keine neuen Paketbewertungen. S7 nennt fachliche Vergleichspunkte, auch über ursprüngliche Paketgrenzen hinweg. Vorgänge dienen der Einordnung, ihr Status bleibt unverändert.

Vorwärts begann die Suche bei CLI und Engine, Grants und dynamisch aktivierten Stages, Adapter- und Worker-Einstiegen. Rückwärts waren die geforderten Felder von readRunEvidence, Checkpointindex, Zustandsprojektion, Import, Retention und manifestlesendem Demo-Adapter ausschlaggebend. Der Abgleich macht insbesondere Q5-R08 sichtbar. Die Produzentenprüfung aus der Gegenrichtung fehlt im Ergebnisweg. R26 betrifft einen öffentlichen Export. Ein verpflichtender Einsatz dieses separaten Journals im gewählten state.append-Adapter ist nicht belegt. Es gibt keine Entfernungsempfehlung. Q1 entscheidet Graph und Freigabe, Q2 die fachliche Zulässigkeit eines Tests, Q4 die Auslieferung. Dieser Bericht prüft, welche Information diese Grenzen überlebt.

## Beobachtete Wirkungen

| Probe | Kontrolle | Gegenprobe | Bedeutung |
|---|---|---|---|
| R04, S3-A08-P003-F02 | Ein Aufruf, ein gültiges Ende | Nach erstem bestätigten Append ACK_LOST. Zwei Aufrufe, drei Enden, Runner succeeded, Leser RUN_EVIDENCE_ATTEMPT_INVALID | Das erste und zweite Ende gehören zum selben Versuch. Das Replay des Präfixes mit beiden Enden ergibt succeeded. Live wird ein neuer Versuch geplant. |
| Q5-R08, zusätzlicher Prüfpunkt | Richtiger Producer lässt eine Referenz in der Projektion erscheinen | Nur die Attempt-ID des Producers geändert. Runner succeeded, Leser RUN_EVIDENCE_ARTIFACT_OWNER_INVALID | Eine gültige Hülle genügt dem Ergebnisweg. R07 verwirft bei explizitem Checkpoint dagegen schon die abweichende Identität. Eine lesbare Projektion allein bestätigt keine Blobverfügbarkeit. |
| R05/R06 | Gleiches Anliegen mit demselben Schlüssel hinterlässt eine Zeile | Nach echter State-Mutation wirft das Adapterdouble. Quittung failed bei einer sichtbaren Zeile. Expliziter neuer Versuch mit neuem Schlüssel erzeugt eine zweite Zeile. | Die reguläre Adaptergrenze blockiert ungeklärte externe Fehler. Der Folgeversuch wurde direkt im Test ausgelöst. Kein Beleg für automatischen zweiten Versand. |
| R02/R09 | Zwei Prozesse schreiben zusammen 24 lückenlose Einträge. Vollständiges Sidecar wird gelesen. | Beschädigtes Ende nach absichtlichem LF-Verlust ergibt kalt 23, warm Divergenz. Fehlendes Sidecar stoppt Replay mit ENOENT. | Ein konsistentes Präfix ist kein Beweis des letzten bestätigten Kopfes. Vor schreibendem Öffnen unveränderte Kopie sichern. |
| R13 → W01 | 6/6 bestehende Journaltests mit realem Prozessabbruch | SIGKILL nach Aufnahme und nach Versiegelung, konkurrierender Schreiber, abweichender Envelope, Archiv und Reservierung | Die Dateigrenze ist belegt. Übernahme von Hostressourcen und externe Bereinigung bleiben offen. |
| R26, S2-A07-P006-F01 | Fehlende Version dedupliziert, falscher Namespace abgewiesen | Leerstring wird beim Anlegen weggelassen und bei identischer Wiederholung als Konflikt behandelt | Eine einmalige Eingangsprüfung vor Commit würde den Vergleich stabilisieren. |

### Die unterschiedlichen Quellen

Die gespeicherte Graphrevision und die Registry begrenzen den Wiederanlauf. Die Lifecycle-Folge erzeugt daraus den Stage-Zustand. Attempts verbrauchen Budget ab ihrer Anlage. Die getrennte Freigabe in signals.jsonl allein löst keinen Wait auf. Die administrative Entscheidung kann einen Zusatzversuch autorisieren, ihr Verbrauch wird am kausal gebundenen Ereignis geprüft. R11 zeigt eine Dokumentationsabweichung. Den Zeitanker bildet der erste rekonstruierte Übergang ins Warten. Wer nur nach einem benannten wait.created sucht, kann ihn verpassen.

effects.jsonl beantwortet die Frage nach Annahme und Quittung. Der Empfänger beantwortet die Frage nach der fachlichen Wirkung. Der Adapter kann nach einer Mutation den Rückweg verlieren. Ein registrierter externer Fehler kann deshalb weitere Arbeit sperren, auch wenn bereits Daten existieren. Vertrauliche Marker und die ausgenommenen Observer-Aufrufe haben andere Nachweisgrenzen. Bei R23 ist die Aussage in CAPABILITIES.md über jede Adapteroperation enger zu formulieren. Die Projektion wirksamer Ergebnisse muss Marker, Wiederholungen und fehlende oder doppelte Enden zeigen. Die Zeile core.plugin_runtime_failed aus R04 reicht für die Ursachenanalyse allein nicht aus.

Am Q2-Übergang ist der Fehlerzeitpunkt entscheidend. Scheitert erst die Zustellung der bereits gespeicherten Abschlussabsicht, kann resumeCompletion sie nachliefern. Scheitert schon die Rückmeldung von storeResult, kann dieselbe fachliche Arbeit erneut eingeplant werden (S2-A12-P008-F02). Eine protokollierte Reconciliation-Entscheidung ist kein Nachweis ihrer Durchsetzung (S3-A17-P013-F03). Auf dem weiteren Weg prüfen die beiden Manifestleser v2 und v3 unterschiedlich. Das geschriebene Manifest belegt weder Deployment noch Empfang beim Operator.

## Reproduktion an D

Linux, util-linux flock 2.41.5. Erste lokale Prüfung mit Node 24.24.0, Ajv 8.21.0 und ajv-formats 3.0.1. Nachgleich mit Node 26.15.0, Ajv **8.20.0** und ajv-formats **3.0.1** gemäss package-lock.json für beide Bibliotheken. Gleiche fachliche Ergebnisse. Der ergänzende Lesertest lief auf beiden Node-Versionen mit den gepinnten Bibliotheken. Die isolierte Teilkopie enthielt die benötigten D-Blobs und lokale Workspace-Verknüpfungen. Beim Aufbau fehlten zunächst Pakete, Schemas und ein abschliessender Zeilenumbruch der Worker-Fixture. Nach Übernahme der Abhängigkeiten und OID-Abgleich erneut ausgeführt. Kein vollständiger Produktbuild und kein Live-Eingriff.

_In einer vorbereiteten Wegwerfkopie von D mit installierten Workspace-Abhängigkeiten_ die drei Prüfskripte aus diesem Verzeichnis ins Wurzelverzeichnis der Kopie legen. Von dort aus ausführen.

```sh
node proben.mjs
node pluginprobe.mjs
node leser.mjs
node --test tests/verification/reliability/worker-native-journal.test.mts
for p in artifact-store state-store wait-store
do
  (cd "skills/common/plugins/$p" && node tests/live-function.test.ts) || exit 1
done
```

[proben.mjs](proben.mjs) nutzt eine synthetische Registrierung ohne restriktives Stage-Schema, echte Nova-Klassen und lokale Stores. R09 isoliert Hydration ohne vollständige Auftragsfolge. [pluginprobe.mjs](pluginprobe.mjs) öffnet bei jedem Zugriff neu. [leser.mjs](leser.mjs) führt die entscheidenden Gegenproben bis zum echten readRunEvidence fort. Dabei sind Aktivierung, Konfiguration und Eingabedaten synthetisch. Als Resultatschema dient `skills/nova/plugins/project-summary/schemas/result.schema.json` Zeile 1, A09-P011, OID `7c18eefa1a9ba02bed78725c32f1faf24c915de3`. Der ausgewertete Root folgt `skills/nova/core/execution/run-root.ts` Zeilen 62–76, A08-P002, OID `07e7d3612a4ca1fbfccb34598f0480def2cb9d6b`. Die Tests prüfen den Ist-Zustand. Ein grüner negativer Test bestätigt den Fehler. Die Bestandsprüfungen liefen für alle drei Adapter erfolgreich. Ihre Namen bezeichnen lokale Funktionen.

## Entscheidungen für die nächste Prüfung

- **D1 und D2.** Nach R03, R11–R15 und R17 bleiben fremder Host, echter Grantentzug, Ressourcengrenzen und abschliessende Ruhe offen. A07-P005/K08 und A08-P003/K08 mit synthetischem Aussteller und erlaubtem sowie verweigertem Empfänger wiederholen. Keine erneute Wirkung nach Besitzentzug. A05-P004/K08 und K09 erfordern den separaten Testworker. Ein lokaler Dateitest reicht dafür nicht.
- **D3 und D4.** R02, R09 und R23 mit getrennten Rollen auf einer unveränderten Sicherung prüfen. Kopf, Snapshots, Effekte, Belege und Blobs müssen zusammenpassen. Fehlende Objekte vor Wiederaufnahme benennen. Eine erfolgreiche Leseprobe entscheidet weder exklusiven Writer noch Vertraulichkeit einer Projektion. Den tatsächlich gespeicherten Patch am Ziel abgleichen.
- **Last und Betrieb.** A07-P003/K09 und A07-P006/K09–K10 am Recordlimit mit vollständigem Berichtsweg wiederholen. Event-Loop-Verzögerung und Byteverbrauch separat erfassen. A12-P007/K12 braucht die vollständige Abschlussprobe. Bei A12-P008/K09 Restarbeit nach Abbruch am tatsächlichen Empfänger zählen. Die übrigen offenen Nachweise bleiben im zentralen Phase-2-Register.
- **Phase 5.** R08 gegen legitime Wiederverwendung älterer zertifizierter Checkpoints abgrenzen. R11 und R23 als lokale Dokumentationshinweise überprüfen. Keine Löschung aus fehlendem statischem Verbraucher ableiten.

### Empfehlungen für ClawDeck und den Neubau

Für ClawDeck die vorhandene Leseprojektion samt Kopf und Snapshotdigest erhalten, Fehler beim Lesen mit sicherem Bezug zum betroffenen Versuch sichtbar machen. Ein grünes Laufende darf die fehlende Evidenz nicht verdecken. Eine sichtbare Wiederholung sollte auf dieselbe Operation, den früheren Versuch und die Entscheidung nach Antwortverlust verweisen.

Spec Driven Development beginnt hier mit R04 und R08 als negativen Abnahmekriterien. Vor Wiederverwendung müssen genau ein kausal belegtes Ende und eine geprüfte Herkunft beobachtbar sein. KISS und YAGNI sprechen dafür, zuerst den vorhandenen Evidenzleser zu verwenden. Kein zusätzlicher Broker allein für diese Anzeige. DRY betrifft die Normalisierung in R26 sowie die fachliche Regel für erlaubte Producer. Die unabhängige Prüfung beim Empfänger bleibt nötig. SOLID trennt die Verantwortung für Pluginaufruf, Commit und Entscheidung über eine Wiederholung. Architektur, Migration und Betriebsfreigabe bleiben offen.
