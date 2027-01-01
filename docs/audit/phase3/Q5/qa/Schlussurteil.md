# Unabhängige Schlussprüfung Q5

**CROSS_CHECKED im dokumentierten Prüfumfang** am [Fachcommit ad45328e](https://github.com/datrab/kubeclaw/commit/ad45328e8aad93222bae75368e8f1c6246374f81). Die zuvor festgestellte Abdeckungslücke bei Redis-Migration und Wiederherstellung der OpenClaw-Auditeingabe ist im Delta adressiert. Die Gegenprüfung bestätigt den Abschluss der Q5-Untersuchung für die ausgewiesenen Übergaben. Keine Betriebs-, Übernahme-, Lösch- oder Folgephasenfreigabe.

| Gegenstand | Unabhängig nachgerechnet |
|---|---|
| Paketabgleich | 24 Gebiete, 122 Anker, 5 Auswahl, 55 Grenze, 252 Kontext, 306 Abgrenzung |
| Übergaben | 109 Datensätze abzüglich sechs Zusatzbelege, 103 eindeutige Abnahmen |
| Urteile | 11 PASS, 72 FINDING, 20 BLOCKED |
| K01–K12 | 1’236 Urteile, 832 PASS, 317 FINDING, 62 BLOCKED, 25 N/A |
| Quellen | 504 Anker, 257 verschiedene D-Pfade, alle OIDs und Paketbezüge abgeglichen |


Auditbasis `226fa30102ef3cfbda5de83f013ca83aad1663d9`, Produkt D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`. Vorprüfung an `9a227214ee1d60c2861a63f39f95c81291c962b6` und `4147c4a7cff991f9ee74abbe243dd0a6b2bf00e6`. Erste Gesamtkontrolle an `15ea0a90a4ef647f583d9fd8e055658d5da60caf`. Verantwortlich für die Gegenprüfung war der getrennte QA-Agent. Keine Mitarbeit an den fachlichen Bewertungen.

## Rechenweg

1. GitHub-Inhalte am Prüfcommit einlesen, grosse Dateien per Zeilenbereich. Die neun zentralen Basisdateien über Git-Blob-IDs kontrollieren. In docs/audit `python3 phase3/Q5/qa/basis.py` ausführen. Der aus allen Inventarpfaden und Modi erzeugte Git-Baum ergibt `ed0a3973006d3eae9af490a58d2c426bcb603e4b`. Die 740 Pakete, 3’896 Pfade, 1’068 Einheiten und 8’880 Urteile stimmen mit dem Abschluss überein.
2. `python3 abgleich.py` im Q5-Verzeichnis gegen die Auditbasis ausführen. Zusätzlich die Schlüssel pro Paket aus Kriterien.csv für Änderungen, BLOCKED und N/A direkt vergleichen. 118, 530 und 238 bleiben erhalten. Alle 1’147 Herkunfts-IDs und 137 Empfehlungen sind abgedeckt.
3. Die Felder von Abnahme.csv je gezähltem Schlüssel gegen Vertrag, AC, Status und Folgeprobe im Fachdatensatz vergleichen. Alias R13/R16/R19/R20/R21 und E18 separat stehen lassen. R17 endet mit storeResult, E17 prüft die nachfolgende Admission. E21 bewertet den gesperrten Vollzug, O06 die lückenhafte Erkennung des Altbestands. Die 87 Prioritätseinträge gegen Schwere und Ursprung, die 32 S6-P1 gegen Entscheidung, Grenze und Abnahme prüfen. 39 Vorgänge gegen den Quellstatus halten. Verweise auf Q3 und Q4 sind externe Zuständigkeiten.
4. Alle Paket-/Pfad-/OID-Zuordnungen und Zeilengrenzen gegen das Inventar und die Blob-IDs der D-Kopien prüfen. Beim GitHub-Zeilenabruf bei Bedarf das letzte LF für den Hash ergänzen. Diese Kontrolle bestätigt die Herkunft. Die fachlichen Gegenproben unten prüfen ausgewählte Wirkungen.

## Gegenproben und Korrekturen

- **Ohne Ausgangsbefund** aus A15-P005 rückwärts vom Eingang der Ergebnisbindung über die gelesenen Bytes zur Control-Konfiguration. [AC-Q5-QA-A15-P005](rueckprobe.json) und [Probe](probe.mjs) bestätigen die Bytegrenze. Ein lesbarer HTTP-Body bestätigt keine Workerwirkung.
- **Run.** In separater D-Teilkopie mit Node 26.15.0 die drei Run-Proben wiederholt. 24 parallele Appends. Nach gezieltem Verlust des letzten LF erkennt der frische Leser 23. R04 lieferte zwei Aufrufe, drei Enden und succeeded. Der Evidenzleser verwirft sowohl den verlorenen Antwortfall als auch die fremde Zuordnung aus R08. R26 reproduziert den Versionskonflikt nach Wiederöffnung.
- **Events.** Node 24.24.0 im separaten D-Bestand, zuerst fehlender Paketimport, dann mit `node --import ./map.mjs q5.mjs` und entsprechend audit.mjs. E02 bei leerem Fehler zehn Fehlversuche, keine gespeicherte Zustellung, Cursor 2. Normale Fehlermeldung hält den Cursor auf 0. E08 zweimal XADD im Double. E20 bei 20 Ergebnissen vor Admission mit leerem Soll complete, mit 20 Anforderungen partial, nach Wiederaufnahme 20/20. Kein realer Redis- oder Empfängerbetrieb daraus ableitbar.
- **Betrieb.** proben.mjs, restore.mjs und repair.mjs mit Node 24.24.0 und temporären Zielen wiederholt. Unbestätigte Daten an Tag 2 beziehungsweise 14 entfernt. Fehlende Evidenz im Exec-Double ergab succeeded. Zwei Restore-Aufrufe ergaben Revisionen 4 und 5. Zwei explizite Fixture-Aufrufe produzierten Source 1 und Source 2 und am Ende passed. Der korrigierte Restore-Test bindet das Dokument mit. C03 trennt den Controllerfehler vom Prism-Status. O05 berücksichtigt jetzt beide Antwortformate, 2 MiB und 130 Sekunden.
- **Ausschlussgegenprobe.** A21-P113 enthielt trotz Zuordnung zu Q4 eigene Zustandsübergaben. AC-Q5-QA-A21-P113 im isolierten D-Bestand mit Node 24.24.0. Originalskript scripts/recover-openclaw-audit-input.mjs `1637de036b183c8090de5959ffa66768a01be6bb`, Test scripts/tests/recover-openclaw-audit-input.test.mjs `b607af2f7a57bc70d24ff18ba486a26be9e72e0e`. In der temporären Testkopie zusätzlich folgenden Fall anhängen und `node --test scripts/tests/recover-openclaw-audit-input.test.mjs` ausführen. Vier Bestandstests und die Zusatzprobe bestanden. Die angefangene Ersatzdatei sperrt die Wiederholung. Dies belegt Erhalt von Quelle und Backup, keine automatische Fortsetzung.

```js
test('Q5 unvollständige Zwischendatei', t=>{
 const f=fixture(t)
 fs.writeFileSync(f.rawPath+'.recovering','cut')
 assert.throws(()=>recoverAuditInput({...f.options,apply:true}),{code:'EEXIST'})
 assert.deepEqual(fs.readFileSync(f.rawPath),f.raw)
 assert.deepEqual(fs.readFileSync(f.rawPath+'.recovery-'+f.options.rawSha256),f.raw)
})
```

## Letzte Deltaprüfung

Die sieben veränderten Q5-Dateien gegenüber 15ea0a90 wurden am Fachcommit erneut über GitHub gelesen und gegen ihre Blob-IDs abgeglichen. abgleich.py reproduziert Pakete und Gebiete bytegleich. Die Abnahmefelder entsprechen den Einzelbelegen. Für S6 sind thematische Zuordnungen von einem erbrachten Nachweis zu unterscheiden. Insbesondere stehen A21-P002/K08 und A22-P094/K08 weiter aus.

- **M01.** scripts/redis-prepare-migration.sh 58–60 und 79–107 aktiviert AOF nach dem RDB-Import und prüft den Neustart samt Schreibpolitik. Das Receipt hält cutover=not-performed fest. Daraus folgt keine bestätigte Clientumschaltung oder unveränderte Pending-Liste.
- **M02.** Das zusätzliche EEXIST-Ergebnis bestätigt die dokumentierte Grenze des exklusiven Zwischenschrittes. Die spätere Doctor-Aufnahme bleibt ein gesonderter Wirkungsnachweis.
- **M03.** Zwei Eingangskontrollen am gemeinsamen Redis-Aufruf statisch gegengeprüft. In skills/common/plugins/redis-transport/src/adapter.ts 55–91 verlangt der Publisher transport.publish mit publish und transport.target. Telemetrie verlangt telemetry.emit mit append und telemetry.event. Vertauschte Operationen scheitern jeweils vor der Auflösung. Der Typ geht in die Streamidentität ein. Die gemeinsame EVAL-Antwort liefert bei vorhandenem Schlüssel gemäss Zeilen 14–21 die frühere ID. Die Bestätigung liefert keine Konsumentenquittung. Kein eigener Live-Redis-Versuch.

## Grenzen

Die 511 einseitigen Wortspuren bleiben Suchhinweise, davon 165 bei abgegrenzten Paketen. Eine unabhängige Auswahlkontrolle führte zu M01–M03. Weitere externe oder dynamisch ausgewählte Verbraucher bleiben bei konkreter neuer Evidenz nachzuprüfen. Die Zuordnung aller Pakete bestätigt keine Laufzeitabdeckung aller Dateien. Die QA hat die Referenzen vollständig abgeglichen und die fachlichen Wirkungen gezielt nachgeprüft. Historische Testläufe wurden nicht sämtlich wiederholt. Die 32 P1-Arbeitsnachweise und die 530 zentralen BLOCKED bleiben unverändert. Für die Wiederaufnahme gelten Abnahme.csv und die Folgeproben im Fachbericht.
