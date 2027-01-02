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

**Beobachtung.** S6-R6-F01, T07-010/011. Bei identischer Referenz zweimal lesbare vier Bytes gegenüber zweimal ENOENT. Beide SQL-Prüfungen bestehen. charts/prism/files/prism-backup.sh 47–81,100–124,154–175 prüft den vorhandenen Bestand. Die Gegenrichtung startet bei skills/prism/server/control-server.ts 235–243,796–807 und storage/artifacts.ts 20–28,43–66 unter skills/prism. Der Leser benötigt jede gespeicherte ID, die Ablage kopiert vor dem Warten und verifiziert vorhandene Bytes. T07-004/005 weisen veränderten Inhalt zurück. T07-012/013 bewahren die letzte vollständige Gruppe und erkennen Indexdrift. Keine Zusage atomarer SQL- und Dateiablage.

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
