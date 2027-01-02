# G3 · Welche Fähigkeiten den Neubau tragen

1. **G3-27 · Gemeinsame Ziele vor der Verteilung prüfen.** Selbst eindeutige IDs genügen nicht. Nach Übergabe lässt sich ein Ziel an einer Seite ändern. Ein Auftrag muss je Projekt, Stand und Modul dieselben vereinbarten Paare aus ID und Pfad behalten.
2. **G3-28 · Optionalität am kleinsten vollständigen Ablauf messen.** Ohne Demo bleibt der Graph gültig. Ohne Review kann eine zurückgelassene Berechtigung die Registrierung stoppen. Der Nutzen liegt in der unabhängigen Aktivierung samt Rechteprüfung. Eine neue Dienstgrenze ist dafür bisher unbegründet.
3. **G3-17 · Wiederherstellung am Leser abnehmen.** Bei grünem SQL-Test fehlt ein referenziertes Objekt bereits vor der Sicherung. Der Neubau sollte eine unvollständige Quelle vor der Freigabe erkennen und anschliessend alle Referenzen im wiederhergestellten Stand lesen.

Gegenprüfung von D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Bezüge auf Phase 3 gelten an ae7bd5a1652eb1decae30ee05b05d96deea5d07c, Phase 4 an ce3a00108f8cb04bb8c577d4ba9398bc8f1f1f5e. Auftrag e03186367ecd91bd96e9aa6a17f0adc2c39ad5b9. Alle Optionen bleiben Vorschläge für Phase 6. Kein F1-Nachweis.

## G3-27 · Welche Menge wurde tatsächlich beauftragt?

**Beobachtung.** D skills/prism/pipeline-adapter/index.ts, Zeilen 20–57. Buster projiziert das Array, Forge schlägt IDs in einer Map nach. T07-024/025 und T09 L27-Duplikat1/2 zeigen dieselbe Kollision. Bei zweimal one bleiben a und b gegenüber nur b. C8/C9 bestätigen gleiche Paare bei anderer Reihenfolge. L27-Alias liefert c gegenüber a nach Mutation. Projektwechsel allein verändert die Ausgabe nicht. L27-Registry bestätigt separat die Bindung an die Registry.

**Folgerung.** Vergleiche pro Modul seine vereinbarte Teilmenge und im Finalreview die Vereinigung. Gleiche Digestfelder decken eine geteilte Referenz nicht auf. Die letzte Position eines Moduls begründet keine Reparaturzuständigkeit. Bei erschöpftem Budget bleibt das falsche Ziel latent (D-Q2-F13/G16, zwei ungeklärte Zeitabbrüche und ein erfolgreicher Graphlauf).

**Vorschlag und Abnahme.** Eine geprüfte Wertkopie vor der Verzweigung kostet eine Materialisierung. Zwei unabhängige Projektionen sparen sie nur bei nachgewiesener Unveränderlichkeit und verdoppeln die Prüfung gemeinsamer Regeln. P und Q, gleiche IDs, abweichende Pfade, umgekehrte Reihenfolge und nachträgliche Änderung von Pfad und Viewport prüfen. Pro freigegebenem Paar genau ein Auftrag je zuständigem Leser, bei unbekanntem oder doppeltem Ziel null Starts. Ursachenmodul A vor B vertauschen, Reparatur muss bei A bleiben. Erst bei gemessenem Speicherengpass eine gemeinsame unveränderliche Referenz mit denselben Kontrollen erwägen.

## G3-28 · Wie viel Erweiterungsmechanik trägt eine zweite Funktion?

**Beobachtung.** T09 L28-Norm/OhneDemo zeigen 32→31 Pakete bei gültigem Graph. ReviewPaket scheitert an einem Grant, BereinigtPaket gelingt mit sechs Typen. GLeer/GExport trennen Auffinden und Aufruf. APreplacement/AProllback liefern v2 und wieder den alten Text. SFehlt/SStage liefern bei fehlendem Pflicht-Lint kein Artefakt, SVoll/SReopen denselben Manifestwert. Das ist ein positiver lokaler Vertrag ohne Produktionszusage. L28-Parallel zeigt trotz unabhängiger Arbeit die Kante von test-app zu implement-library (skills/nova/project/compiler.ts 141–146, 182–189). L28-IRennen und IRetry zeigen Konkurrenz beim Publizieren und zwei bleibende Reste.

**Schluss.** Berechtigung, Paketwahl und Pflichtbedarf ändern sich aus verschiedenen Gründen. SOLID spricht für einen schmalen Vertrag aus Beitrag, Bedarf, Ergebnis und Fehler. DRY betrifft dieselbe Auswahlregel. Die unabhängige Kontrolle des Empfängers muss bestehen bleiben. Ein zentraler Basistyp mit Wissen über Demo, Review und Design würde jede Erweiterung an dieselbe Datei binden.

**Vorschlag.** Zwei Agents bearbeiten getrennt Summary und optionales Design mit eigenen Tests. Eingaben sind fixierter Auftrag und verfügbare Fähigkeiten. Summary liest Nachweise, Design liefert nur bei Bedarf die freigegebene Referenz. Beide dürfen ohne Zugriff auf interne Tabellen des anderen funktionieren. Statische Auswahl und direkter Aufruf zuerst gegen dynamischen Paketwechsel vergleichen. Letzterer lohnt sich bei erforderlichem Wechsel ohne Neubau und nachgewiesener Rückkehr. KISS und YAGNI sprechen bis dahin gegen ein neues SDK oder einen Broker. Ein eigener Prozess lohnt bei separat nötigen Rechten, inkompatibler Laufzeit oder gemessenem Lastproblem. Startzeit, Spitzen-RAM, Fehlerausbreitung und zusätzliche Betriebsschritte mit gleichem Auftrag erheben. Bestehende Isolation fremder Prüfprozesse erhalten.

**Abnahme.** Zwei unabhängige Features gleichzeitig bereit, gemeinsamer Nachfolger erst nach beiden. Bei geteiltem Lockfile oder Migration einen Integrationsbesitzer benennen. Zweiter Beitrag nur mit eigenen Dateien und deklarierter Auswahl, null neue Core-Verzweigungen. Forge implementiert und testet, Echo prüft denselben Stand, Buster vergleicht am Verbraucher. Ohne Option kein Start oder Grant, bei fehlendem Pflichtbeitrag Abbruch vor Arbeit. Konkurrierende Installation und Abbruch dürfen höchstens ein aktivierbares Paket und nach Wiederanlauf keine fremden Reste erzeugen. Ein neuer Agent muss allein aus dem Repo Auswahl, Fehlerursache und Test finden.

### Sechs P1 an dieser Grenze

| Quelle | Was die Gegenprobe für die Übernahme bedeutet |
|---|---|
| S2-A12-P015-F01 | L28-remote-test-gate1/2, Root7 und Streu. Trotz importierbarer Ausgabe TS5011. Explizite Wurzel liefert 17 statt 7 Dateien. Erfolg und erlaubte Menge getrennt fordern. |
| S3-A04-P005-F01 | L28-demo-auth-smoke1/2 und Root2. Zwei importierbare JS-Dateien trotz Exit 2, mit Wurzel Exit 0. Auch bei gleicher Anzahl keinen Fehlbuild veröffentlichen. |
| S3-A04-P006-F01 | InvKalt bis InvReset und ReaderWarm. Die zwei generierten Ziele lösen den Inventarvergleich, der Reader verlangt einen Owner. Kalter Reader Exit 137 ungeklärt. Beide Prüfungen aus frischer Quelle verlangen. |
| S3-A20-P018-F01 | Apps findet 21 manuelle und drei automatische Apps, zwei mit prune, dazu zwei Policies und zwei Bindings. Jede effektive Änderung vor Übergabe nennen. Kein Clusterbeleg. |
| S3-A21-P116-F01 | SDK scheitert beim YAML-Import vor Vergleich. TypMit belegt nur Typprüfung. Ein externer SDK-Vertrag braucht reproduzierbaren Import und wirksame Negativprobe. |
| S4-A12-P013-F01 | StagePlugin grün, StageRoot verweigert Test-Gate-Import. Erlaubte öffentliche Coverage-Funktion und verbotenen internen Zugriff separat testen. |

## G3-17 · Ist die freigegebene Revision wirklich lesbar?

**Beobachtung.** S6-R6-F01, T07-010/011. Bei identischer Referenz zweimal lesbare vier Bytes gegenüber zweimal ENOENT. Beide SQL-Prüfungen bestehen. charts/prism/files/prism-backup.sh 47–81,100–124,154–175 prüft den vorhandenen Bestand. Die Gegenrichtung startet bei skills/prism/server/control-server.ts 235–243,796–807 und storage/artifacts.ts 20–28,43–66 unter skills/prism. Der Leser benötigt jede gespeicherte ID, die Ablage kopiert vor dem Warten und verifiziert vorhandene Bytes. T07-004 weist den veränderten Dateiinhalt abcd mit CORRUPT zurück. T07-005 bestätigt nach zwei Schreibaufrufen und Puffermutation ein Objekt mit den ursprünglichen vier Bytes und korrektem Digest. T07-012/013 bewahren die letzte vollständige Gruppe und erkennen Indexdrift. Keine Zusage atomarer SQL- und Dateiablage.

**Schluss und Vorschlag.** Eine vollständige Liste vorhandener Dateien übersieht fehlende Sollobjekte. Vom freigegebenen Projekt und jeder aktiven Revision aus vor und nach Restore alle Referenzen mit dem regulären Leser prüfen. Ein zusätzlicher materialisierter Index lohnt nur, wenn dieser Durchgang das Wiederherstellungsfenster überschreitet und der Vergleich bei gleichen Fehlern gleich streng bleibt. Keine Freigabe bei einer fehlenden oder fremden Referenz. Bei abgebrochenem Dump vorige vollständige Gruppe isoliert lesen. T07-097–099 zeigen bei PG 17.10/11 nach 18.6 eine Tabelle, bei 17.12 einen Fehler zu pg_attver. Nur bei Wiederverwendung dieses Paars vollständige Zieldaten prüfen. Ein Release-Rollback ersetzt keinen Datentest.

## G3-26 · Wann darf Design Arbeit auslösen?

**Beobachtung.** skills/nova/plugins/prism-design/src/stage.ts 8–34, T07-016–023,049–050,103–105. Geladene Stage ohne Bedarf passiert ohne Artefakt. Falsche Freigabe oder falsches Bundle ergeben null Writes. Korrekte lokale Übernahme schreibt einmal 4551 Bytes. Wiederaufruf nach einer Sekunde verändert die Frist und kollidiert. Mit gleicher Uhr sind zwei Publish-Aufrufe bei einem Wait möglich. Ein zweiter Empfang ist unbelegt. S2-A20-P013-F01 (100) zeigt Ingress 18082, ausgehend nur Control 8443 und DNS unter den geprüften Regeln. Keine Aussage über den tatsächlichen Netzverkehr.

**Schluss und Vorschlag.** Optionales Design erst bei explizitem Bedarf binden. Ein stabiler Auftrag mit einmal fixierter Frist ist einfacher als ein neuer Freigabelauf pro Versuch. Neu entscheiden, wenn Projekt, Architektur, Ziel oder freigegebener Inhalt wechselt. Eine getrennte Zustellung lohnt bei unabhängiger Wiederholung nach bestätigter Speicherung. Dann Empfängerquittung und Betriebsaufwand mitführen. Direktes Lesen genügt, falls nur ein lokaler Empfänger existiert.

**Abnahme.** Ohne installiertes Prism und ohne Designbedarf null Designaktionen, mit Pflichtbedarf verständlich blockieren. Mit Beitrag falsche Rolle, Revision, Archiv und abgelaufene Zustimmung abweisen. Nach Antwortverlust vor und nach Commit zwei Controls mit demselben Attempt ansetzen. Genau eine Wirkung, identische Bytes und eine nachlesbare Entscheidung oder gesperrter unbekannter Ausgang. Den exklusiven Claim aus 016 erhalten. Keine blinde Wiederholung aus einer HTTP-200-Antwort mit Fehlerobjekt.

### Acht Wechsel, jeweils mit eigener Reichweite

| Beleg | Phase 3 → 4 | Schluss aus Gegenbeleg und Grenze |
|---|---|---|
| Q1-R26 | FINDING → BLOCKED | 017–023 belegen lokale Schritte. 049/050 erhalten die Fristkollision. Der gekoppelte F1-Weg bleibt offen. |
| Q3-L02 | PASS → BLOCKED | 028/029/103. Archiv lesbar und spätere Bindung separat möglich. Dispatch vor Import lässt die durchgängige Wiederholung nach Ablage offen. |
| Q3-L10 | FINDING → PASS | 034 liefert beim Retry unverändert Kopf 6. Repository sperrt vor Vergleich. API-Vorbedingungen und Fehler im Antwortkörper (032) bleiben eigenständig. |
| Q3-L18 | PASS → FINDING | 075–077 bestätigen den Vorfilter, widerlegen die Übertragung der kleinen Trefferquote auf den grossen Lauf. |
| Q3-L21 | FINDING → PASS | 001 liest klassische, portable und beidseitig unversionierte Paare. Mischfall scheitert. summary.ts 61–87 prüft bei Review-Bindung. Historischer Erzeuger mit fehlendem Resolverargument bleibt ungeklärt. |
| Q3-L27 | FINDING → PASS | 003 belegt alte und neue Einträge sowie Eindeutigkeit. 009 zeigt 19 Namen ohne erwartete Spalte. Struktur und Rollenwechsel zusätzlich prüfen. |
| Q5-E13 | BLOCKED → FINDING | 091–093 zeigen A/B im Mapper bei fehlendem Digest. Der korrekte Byteleser beweist keine Zustellung derselben Ausführung. |
| Q5-P07 | FINDING → PASS | 048 bewahrt alten Snapshot, neue Generation hat 0,5. 030/031 und Q5 AC14-R2 zeigen Zeit- und Offseteffekt. Persistenz entscheidet die Gewichtungsregel nicht. |

**S2-A15-P014-F01 / U01.** skills/prism/preferences/index.ts 52,72–88 und control/preference-snapshot.ts 15–38 gegen docs/decisions/prism.md 103–106. Effektiv 1 / 0,5 / 0,25 an Tag 0/180/360 trotz konstanter Evidenz. Explizite Rücknahme und unveränderte Snapshots erhalten. Solange v1 gilt, konstantes Gewicht erwarten. Verfall nur nach eigener Produktentscheidung und versioniert für neue Generationen. Gleichen Zeitpunkt mit zwei Offsets und Rücknahme getrennt abnehmen.

## G3-29 · Welche Editorfunktionen überleben das Neuladen?

**Beobachtung.** T07-060–069,095. Im Puck-Experiment bleibt ein regulär verschobener Teilbaum erhalten. Beim Verschieben unter einen Nachfahren bleibt nur c. Nach replace ohne tone bleibt red. Mobile erzeugt zweimal button-1. Der aktive Dokumentpfad (skills/prism/domain/index.ts 44–57,104–112) verweigert den Nachfahren und ein zweiter Prozess liest Revision 1. T07-101 weist keinen integrierten Puck-Speicherpfad nach.

**Folgerung und Vorschlag.** Tastaturaktionen, stabile Identität und Ablehnung ungültiger Änderungen sind wertvoll. Eine zweite Baumlogik im UI verlangt doppelte Validierung und kann denselben Verlust zweimal anzeigen. Eine lokale Projektion mit Rücklesen genügt, solange keine belegte Offline-Bearbeitung ansteht. Diese würde Konfliktauflösung und zusätzliche Speicherprüfungen rechtfertigen.

**Abnahme.** Verschieben, Kopieren, Ersetzen und Rücknahme jeweils einzeln speichern und in einem zweiten Prozess lesen. ID-Menge, Reihenfolge, Werte und Revision gegen unabhängigen Sollbaum prüfen. Replace und Patch explizit unterscheiden. Bei Zyklus null Writes. Auf 844×390 eine sichtbare Aktion ohne Drag und anschliessende Eingabe prüfen. GET-Erfolg und leere Liste nach Fehler getrennt anzeigen. Mutationen auch für PUT und DELETE erfassen (071–074).

## G3-35 · Braucht die Suche Hybridranking?

**Beobachtung.** T07-075–083,102. Zwei erlaubte Treffer nach Wiederanlauf. Im grösseren Versuch Recall 0,60 und p95 768,49 ms gegen 0,80 und 300 ms. Null unerlaubte Einschlüsse bei 290 gesperrten Zeilen im Prüfabruf. 077 besteht auch ohne gesperrte Zeile. Aktiver corpus/index.ts 172–184,247 unter skills/prism verwendet eine andere Auswahl. Limit 1,5 wird durch Gleichheit nicht zuverlässig begrenzt. Die aktive Wiederaufnahme von Revision 1 nach verworfenem Entwurf 2 ist kein Retrieval-Benchmark.

**Vorschlag.** Textsuche als Vergleich verwenden. Hybrid nur bei zusätzlichem Recall auf demselben berechtigten Korpus innerhalb desselben Zeitbudgets rechtfertigen. Modellbindung, Indexaufbau, RAM und Wiederanlauf mitmessen. Vor Ranking veraltete, abgelaufene und gesperrte Treffer ausschliessen. Für beide Varianten nichtleere Ausschlussgruppen, null falsche Einschlüsse, stabile IDs nach Neustart und Ablehnung gebrochener Limits verlangen. Die genannten Grenzen sind Prüfwerte des Experiments. Produktkorpus und zulässige Latenz müssen vor einer Investition feststehen.

## G3-36 · Wem gehört die sichtbare Auswahl?

**Beobachtung.** T07-084–096. Im Spike folgt ready auf den Aufbau, dann rendered und selected. Reset ohne ACK lässt A stehen. Nach Neustart überholt der alte Elternzähler die Ereignisse des Kindes. Der Testframe der Studio-Brücke unterscheidet aa und bb, die Demo erzeugt nur node. Der Mapper (skills/common/plugins/notification-observer/src/observer.ts 145–173,197–198) kann abweichende innere und äussere IDs liefern.

**Vorschlag und Abnahme.** Für eine einzelne Vorschau den Frame bei Reset neu erzeugen und alte Nachrichten verwerfen. Wiederverwendung mit eigener Generation und Quittung erst bei messbar störender Ladezeit erwägen. Gleicher Test für beide Varianten mit A, B, Reset und verspätetem A. Nach bestätigtem Reset leere Auswahl, danach nur B. Falscher Frame, alte Generation und abweichende ID oder Bytes dürfen keine Anzeige ändern. Fehlende Quittung sichtbar halten. Zugriff auf Elterninhalt muss verweigert bleiben. Für integrierte Zustellung fehlen Checkpoint und sichtbarer Empfänger desselben Versuchs.

## G3-45 · Neun Gegenproben vor einem Verzicht

Die Frage ist jeweils, ob ein benannter Verbraucher ohne den bisherigen Mechanismus dieselbe Wirkung erhält. Letzter Referenzstand ist der jeweils belegte Teilpfad an D oder der ausdrücklich genannte Archivpin. Wo schon dieser Weg scheitert, fehlt ein grüner Gesamtstand. Kein automatischer Rückfall auf alte Daten. Für jede Zeile gilt vor einem Wechsel ein getrennter Vergleich mit Altaufträgen, gespeicherten Daten und manuellen oder externen Übergaben. Bei Differenz Übergang sperren und die aufgeführte Referenz verfügbar halten.

| Kandidat | Beobachtung und Gegenbeispiel | Einfachere Option, Verlust und Bedingung für Rückkehr |
|---|---|---|
| J27 | T08 E32-12/J27. README → docs/README → docs/extend → documentation-maintenance → package.json 195–203 und docs-checks.yaml 22–33. build.mjs kopiert Assets, check-artifact prüft Bytes. deploy-script.json fehlt vor Regeneration. | Nur Rezeptpflicht erwägen. Ohne negativen Vertrag fehlt Hilfe bei fremder jobId (dispatch-operation.ts 13), /path und fehlender Route. Buster-Vorlage ab Referenzzeile 645 und schema, workflow, contract je einmal frisch vergleichen. Bei fehlenden Abschnitten oder ungeklärtem CI-/Handleser D-Rezepte behalten. |
| L02 | T09 E22 Huelle1/2 variiert Attempt. T02 E06-Evidence und implementation-agent/src/stage.ts 22,34–38,94–100 trennen baseRef und HEAD mit Reparaturbelegen. Geschlossene Hülle kennt protocol und outputContract nicht. Keine Rollenzuordnung, aber Workspace, Paketexport und live-function.test.ts bleiben Verbraucher. | Nur unzugewiesene Hülle hinterfragen. SDK-Serialisierung und Terminal-/Dateiausgabe erhalten. Erstauftrag und echte Reparatur beim Empfänger mit Identität, Head und gebundenen Belegen vergleichen. Bei dynamischem, externem oder altem Beispielbedarf Export und alte Eingabeversion weiter lesbar halten. |
| L09a | T09 D-Q3-R13, progress-scaffold-discovery.ts 304–318,423–500,616–618. Fehlende Liste kann HTTP ergänzen, [] nicht. k8s hat eigenes Veto. Im Test 455–486 bleibt trotz leerer Restliste ein direct-command-Archiv. | Nur Selektor nach Vergleich aller alten CLI-Beispiele erwägen. Fehlend, leer, ungültig, api, k8s und bestehende Pipeline am resultierenden Providerplan prüfen. Bei verlorener Pflichtarbeit oder Ablehnungsdiagnose Setup-Pin und Entwurf behalten. |
| L09b | T09 L28-Shim. Fünf Tools mit Node-Typen ohne Shim erfolgreich. scripts/check-erasable-typescript.mjs 9–28,38–44,65–74 liest auch Deklarationen als Text. Keine explizite Auswahl in den 79 untersuchten tsconfig-Dateien. | Separater Typentscheid. Fremdbuild oder Textprüfung könnte ausfallen. Nur mit gleichwertigem Einzelbuild, Importprüfung und geklärten externen Konfigurationen erwägen. Bis dahin D-Typstand bewahren. |
| L14 | T02 E07, AC083-09 und AC2-B. scripts/lib/repository-review-run-root.mjs 16–28,54–65 und core/execution/run-root.ts 8–34,62–76 unter skills/nova. v2 zuerst, r:x und r_x bei 28 Bytes getrennt. Core-Limit 16 sperrt. Fehlendes Journal sperrt, defektes oder 262181 Bytes kann wie fremd wirken. | Eine Leseregel nur bei gleicher Entscheidung beider CLIs und Recovery. 256 Zeichen, ungültige IDs, Kollision und beide Grenzseiten prüfen. Sonst droht zweiter Lauf. Alte Verzeichnisse und beide Leser bis einschliesslich Lease, laufender Reviews und Restore behalten. |
| L20 | T08 E32-14/14b. generate-local-helm-authorities.mjs 18–30,982–989 liest und schreibt dasselbe JSON. Fehlendes Register und alloy.yaml-Drift stoppen vor Write. Driftprüfung, Transporttest und Handbuch lesen weiter. | Nur Rückspeisung lösen. Getrennte Annotationen zweimal kalt zu identischer deduplizierter Sicht erzeugen. Bei Abbruch letzte gute Sicht und Feld, Leser, Soll und Ist verlangen. Ohne Herkunftsnachweis letzte geprüfte Sicht konservieren. |
| L27 | T08 E32-15. PR13 hat manuelle Leser. Leere Zielliste prüft nichts. L28 an 0ed7480ee0aee25a61acaa6cca9d559d58a735ed mit 14+2 Zielhashes reversibel, an D sechs fehlend, acht abweichend, zwei vorhanden. | Nur Navigation vereinfachen. Frischer Agent muss Reader finden und Archiv am Pin vollständig rücknehmen und wieder anwenden können. Bei offenen Links, Paketierung, CI oder externem Bedarf Einstieg samt Archiv behalten. Historische Quelle gesondert schützen. |
| L16 | T03 E08-p11/p11b bestehen, p10/p01 scheitern, p00 besteht. check-suite-parity-ledger.mjs 8–21,40–69 kontrolliert deklarierte Menge und Pfade. | Nur den Sollentscheid ersetzen. Vorab Pflichtfall A festlegen. Ein gültiger aktueller Proof besteht, fehlend, doppelt, leer/leer, fremd und fehlende Quelle scheitern. Bleibt eine Mutation grün, Ersatz verwerfen und alte Einzelbeweise als Vergleich halten. |
| L21 | T08 E32-R17/R18. Leere Auswahl null, 95 Namen scheitern am globalen Pin. sample/a hängt am Observer. docs-check-refs.mjs 19–21 wartet ohne Git-Frist. | Benötigte Operation direkt bis Leser verfolgen. Geändertes Ziel, falsche Linkart und leere Pflichtmenge sperren. Fremde Observerdrift isoliert melden. Nach Frist neu lesen. Bei unklarer Rollenmenge oder verlorener Diagnose bisherigen Graph als Referenz halten. |

Die beiden REWRITE betreffen Prüfentscheidungen. Ein vollständiger Ersatz der jeweiligen Werkzeugkette würde zusätzliche Migration verlangen, ohne die fehlende unabhängige Erwartung zu liefern. Diese Einschätzung ändert sich, wenn der vorhandene Leser selbst mit separatem Soll richtige und fremde Belege nicht unterscheiden kann.

## G3-41 · Was darf nach einer Störung wiederholt werden?

**Beobachtung.** T02 E06-Kill zeigt zwei Commits trotz einer Zusatzbuchung. T07-034 und 105 belegen hingegen eine stabile Kopf- und Historienzahl bei gebundener Wiederholung. T05 E18 zeigt die Grenze einer Quittung, die erst nach dem Wegfall der Quelle eintreffen würde. Die einfache Gleichsetzung von Versuch und Wirkung scheitert an allen drei Übergängen.

**Vorschlag.** Beim zuständigen Writer Schlüssel, Eingabestand, Ergebnis und bekannte Bestätigung zusammenhalten. Vor Wiederholung den Empfänger lesen. Lokale atomare Ablage genügt bei gemeinsamem Speicher. Getrennter Transport verlangt einen eigenen offenen Zustand und Abgleich, wenn Speicherung und Wirkung auseinanderfallen. Ein zusätzlicher zentraler Scheduler liefert diese Information nicht. Unklare Geräte- oder Workeridentität vor Vertragsübernahme klären, insbesondere die 18 D2-Fragen. Keinen Host-Pool-Ausbau ableiten.

**Abnahme.** Je ein Abbruch vor Write, danach vor ACK und nach ACK. Pro Auftrag höchstens eine externe Änderung und pro begonnenem Versuch genau ein zuordenbares Ende oder sichtbar offen. Fremde Generation unverändert. Bei fehlendem Empfang am Tag 2 und 14 weiterhin lesbar. Diagnose mit Run, Attempt, Ziel, Operation, Ursache oder unbekannt, Wirkung und nächster Prüfung, ohne Rohprompt. Anzahl erneuter Aufrufe und Zeit bis zur Klärung vergleichen.

## G3-42 · Welche Prüfung rechtfertigt eine Freigabe?

**Beobachtung.** T03 E08–10 belegt grüne Aufrufe bei null Tests. T09 L28-TestLint weist acht ungültige Fälle ab. P0 Q001 sperrt das Standardprofil nach dem 04.11.2026 bereits beim Laden. Der separate Abbruch E01-C02 wegen fehlendem Owner liegt vor Dispatch. Keiner liefert ein Fachurteil über die ausstehende Arbeit.

**Vorschlag und Abnahme.** Vorab erwartete IDs und Stand fixieren, beobachtete Ergebnisse unabhängig dagegen lesen. Zählgleichheit ist billiger, erkennt aber A,A statt A,B nicht. Pro Pflicht-ID genau ein frischer gültiger Beleg. Leere Menge, Skip, Altbericht, Werkzeugabbruch und falsches Ergebnis getrennt melden. Nur fachliche Abweichung rechtfertigt eine gezielte Reparatur. Zusätzlichen unabhängigen Prüfer bei gemeinsamem Fehler im Erzeuger und Leser einsetzen. Bei festem, unabhängig geprüftem Format genügt eine kleine Vergleichsfunktion. Zahl akzeptierter Fehlbelege muss in beiden Fällen null sein.

## G3-43 · Was kostet eine zusätzliche Betriebsgrenze?

**Beobachtung.** T06 E25-B02 belegt neun geplante, acht ausgewählte und sieben geänderte Pfade. Drei Befunde betreffen denselben fehlenden Eintrag für runtime-code.json. T09 L28-Apps zeigt unterschiedliche Betriebsmodi im selben Paket. Die vorhandene Entscheidung für versions.json als manuelle Versionsquelle bleibt bestehen.

**Vorschlag und Abnahme.** Auswahl aus einer Quelle ableiten und das Endergebnis gegen unabhängig erwartete Rollen vergleichen. Zusätzliche manuelle Listen verursachen mehr Änderungsorte und erkennen keinen gemeinsamen Auswahlfehler. Einen Pin ändern, erneut synchronisieren ohne Diff. Plan, Index, Commit und finalen Digest für Vorwärts- und Rückweg vergleichen, auch bei entfallender Datei. Erst eine passende Antwort des gewählten Empfängers bestätigt die Auslieferung. E24 bleibt offen. Getrennte Deployments nur bei belegter Rechte-, Last- oder Fehlerisolation gegen gemeinsamen Betrieb abwägen. Unter derselben Last Wartezeit, RAM-Spitze, zusätzliche Freigaben und Wiederherstellungsdauer vergleichen.

## G3-44 · Kann ein neuer Agent ohne Vorwissen handeln?

**Beobachtung.** T08 E30–32 trennt den technischen Lauf vom ursprünglichen Auftrag. T09 D-Q6-D06/D10 zeigt verlorene Textteile und unerkannte Rollenänderungen. Ein erfolgreich gebauter Reader kann veraltete Quellen transportieren.

**Vorschlag und Abnahme.** Je Funktion ein kurzer Einstieg mit Eigentümer, aktivem Aufruf, Eingaben, Fehlerbeispiel und Rückweg. Abgeleitete Kataloge nur bei mehreren tatsächlichen Lesern, wenn sie die Suche verkürzen und eine Änderung ausserhalb von docs erkennen. Zwei neue Agents sollen ohne Chat jeweils vom Fehler über Run, Attempt, Revision und Ergebnis zum Auftrag zurückfinden. Bei absichtlich fehlender Herkunft muss die Lücke sichtbar bleiben. Vergleichskriterien sind falsche Starts, Zeit bis zur Fundstelle und Zahl manuell geänderter Quellen. Getrennte Schreibbereiche und ein gemeinsamer Integrationstest genügen, solange kein echter Vertragskonflikt besteht.

## Leseschlüssel

[Zuordnung](Zuordnung.csv) bindet jeden Ursprung an die [Einzelprüfungen](Gegenurteil.csv). G3-17 bis G3-36 bezeichnen die sieben eigenen Fälle, G3-41 bis G3-45 die übergreifenden Entscheidungen. S7-Beobachtungen stammen aus [Wiederverwendung](../../phase2/Wiederverwendung.md) am jeweiligen Abschnitt und dessen D-Ankern. Die Gegenprüfung trennt diesen Ausgangsbeleg von der eigenen Empfehlung und dem künftigen Test. Die Bewertung einer Fähigkeit legitimiert keine Übernahme ihres Codes.

T07 und T09 bezeichnen [Protokoll 7](../../phase4/T07/Laufprotokoll.csv) und [Protokoll 9](../../phase4/T09/Laufprotokoll.csv). Nummern ohne Präfix in den Prism-Abschnitten beziehen sich auf T07. Einzelne Gegenproben können mehrere ursprüngliche Fragen beantworten. Ein offener Anschluss sperrt nur die jeweils genannte weitergehende Aussage. Ungeprüfte Lösungen bleiben Vorschläge. Rückwege gelten für isolierten Vergleich vor einer Migration, ohne Umschaltung des Bestands.
