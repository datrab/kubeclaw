# Q5 · Ereignisse, Bestätigungen und Rückverfolgung

Basis `226fa30102ef3cfbda5de83f013ca83aad1663d9`, Produkt D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`. [30 Übergaben](edges.json) mit 90 verifizierten D-Blobs in 47 Paketen, ergänzt um die Auswahlbelege unten. 3 PASS, 21 FINDING, 6 BLOCKED. Die 360 lokalen Prüfurteile umfassen 273 PASS, 66 FINDING, 18 BLOCKED und 3 N/A. Ein Befund hat bei der Zusammenfassung Vorrang vor offenen Nachweisen. Die Werte ändern keine Phase-2-Zelle.

**Die Quelle lässt sich nur teilweise rekonstruieren.** E04 rekonstruiert den Ursprungshash des Nova-Ereignisses. E02 kann trotz ausschliesslich fehlgeschlagener Zustellungen einen dauerhaften Checkpoint setzen. E08 kann denselben Inhalt zweimal an einen Stream senden. E20 zeigt, warum eine grüne Vollständigkeitsanzeige ohne die gebundene Sollmenge keine Run-Abnahme trägt. Kein Clusterlauf und keine bestätigte Anzeige in einer realen ClawDeck-Instanz.

## Auswahl und Gegenrichtung

Vorwärts waren der CLI-/Runner-Einstieg, Plattform-Grants, SDK-Hooks, Observer-Manifeste, der Buster-Runner, manuelle Wartungsbefehle und GitOps-Anwendungen die Ausgangspunkte. Rückwärts waren es die Pflichtfelder in Receipt und Audit, gespeicherte Cursornummern, Ergebnis- und Evidenzdigests, Archivverweise, Fehlmengen sowie die angezeigten Zähler und Datenquellen. Die Felder forward und backward dokumentieren beide Wege je Vertrag. Der erste Beleg bezeichnet den Einstieg oder die schreibende Seite. Die weiteren Belege umfassen Empfänger, Konfiguration und Gegenproben. Bei externen Empfängern endet der D-Beleg am letzten vorliegenden Adapter, der Abfrage oder dem Testdouble.

| Abgleich | Ergebnis und Grenze |
|---|---|
| Nova E01–04, E10–14 | Das Referenzprogramm in A22-P112 aktiviert notifications mit Ziel Discord und die Telemetrieprojektion. Eigenes Verzeichnis überschreibt den Standard unter stateRoot. Konfiguriert sind run., stage., attempt., effect., artifact., wait. und orchestrator. E05–07, Preview-Observer und transport.publish sind dadurch **nicht** als aktiv belegt. Keine automatische Gleichsetzung von Testkonfiguration und Deployment. |
| Host E08–09, E28–29 | Der Phase-1-Anker 52328391527-1 und der Render 52357462678-1 an D setzen bei Buster 100 Einträge je Queue, 5 s Redis-Frist, ungefähre Streamziele 10 000 und 1 000, drei Control-Versuche und Gesprächszugriff. Nova hat diesen Eintrag im geprüften Pluginblock nicht. E08 erzwingt bewusst nur zwei Versuche. Der Redis-Healthcheck schreibt separat, prüft die ID und kennt keine Event- oder Run-Zuordnung. Er beweist weder Hook-Registrierung noch Streamkonsum. Der dauerhafte externe Leser bleibt einseitig offen. |
| Worker E16–20 | Native Ausgabe pausiert den Kanal bis zum Append, synct und stoppt bei Fehler. stdout/stderr teilen ein Bytebudget. Diese Quelle ist vom optional aufgenommenen provider.log zu trennen. Trace-ID und Elternereignis sind im Producervertrag nullable. Der Abschluss in E17 schreibt beide als null. Eine naive Verknüpfung über Uhrzeit oder Run allein kann einen späteren Retry der falschen Ursache zuordnen. |
| ClawDeck E19–20 | Gesichert ist der Funktionsaufruf auf Dateistores. Die Übergabe des vollständigen Closure-Solls durch einen produktiven Aufrufer, gleichzeitige Snapshot-Konsistenz und externe Darstellung bleiben offen. E19/20 lesen Admission und AttemptStore. Es gibt hier keinen belegten automatischen Import aus Redis, Loki oder telemetry/plugin-events. |
| Bereinigung E21–25, E30 | Plan, explizite Freigabe und einzelne reduzierte Kopien haben verschiedene Verträge. E21 beurteilt nur die Sperre des Plans. Für den Mischbestand siehe Q5-O06. Die Tests unter tests/verification/reliability sind hierzu statische Gegenbelege, keine neu ausgeführten Restore-Läufe. Vor Übernahme zusammenhängende Quellen, Quittungen, Projektionen und Reader gemeinsam zurückspielen. |
| Monitoring E26–27 | Der Nachweis beginnt am CRI-Dateipfad. Er endet bei Quelle und Konfiguration der Abfrage. Weder tatsächliche Positionen noch vollständige Samples, Label-Kardinalität, Alarme oder Trace-Export sind durch den Render nachgewiesen. Ein verweigerter Zugriff und die erlaubte Sicht müssen separat beobachtet werden. |

### Ergänzende D-Anker zu den bestehenden Übergaben

| Paket | Datei | Zeilen | Blob |
|---|---|---|---|
| A20-P007 | `charts/kubeclaw/templates/configmap-gateway.yaml` | 338–340,361–382 | `cc00596bb100a335246dc122b9244abbf63e8a60` |
| A20-P007 | `charts/kubeclaw/templates/deployment.yaml` | 264–275,909–921,989,1474–1481 | `d51baea1cec95e197e8e8043e2d815d83429fc7a` |
| A03-P005 | `contracts/pipeline-observability/v1/go/go.mod` | 1–5 | `3235e3325fe1636f9ee606f4cccf0bf0a9958c92` |
| A03-P005 | `contracts/pipeline-observability/v1/go/types.go` | 90,188,405 | `7bbd05358f57e6a17fbf95cf5f691937ad948d4c` |
| A03-P005 | `contracts/pipeline-observability/v1/src/types.ts` | 3 | `b3ef2846a226f4e094345fe15e1f3cf2f3fad816` |
| A21-P106 | `releases/gitops/runtime-52328391527-1/buster/resources.yaml` | 505,523–541 | `615b5931c941e0e90837a5caa6d921835da83f71` |
| A21-P123 | `releases/gitops/runtime-52357462678-1/buster/resources.yaml` | 505,523–541 | `ad7c582c2aff44a97f220725b858f414076055be` |
| A21-P123 | `releases/gitops/runtime-52357462678-1/nova/resources.yaml` | 414–441 | `f3899ad4bbc2712c98326084f57522e34305606f` |
| A05-P004 | `skills/worker/core/worker/native-output-spool.ts` | 30–57,90–95 | `a895b0ad1b17ec99b4119ff930bc953e7077ec3e` |
| A05-P005 | `skills/worker/core/worker/native-process-output.ts` | 10–27 | `4c8c980b7e6972add28b9642655cc3c82c18bab9` |
| A22-P087 | `tests/verification/contracts/check-pipeline-observability-contracts.mts` | 9–52 | `7cd13531bf8724b1db39781a84c5a5bbbf8850ce` |
| A22-P112 | `tests/verification/e2e/run-v2-production-pipeline.mts` | 286–290,362–371,512–548 | `b0b0a96fa1ce8190b6c27d071ea8cb3d2aeeae87` |

## Wiederholung

In einer wegwerfbaren Kopie von D unter Linux mit flock und Node 24.24.0 die drei hier abgelegten mjs-Dateien ins Wurzelverzeichnis kopieren. Für die eigenen Proben wurden die benötigten D-Dateien isoliert bereitgestellt. map.mjs löst die drei Workspace-Pakete und Foundation-Unterpfade direkt zur TS-Quelle auf. Ajv 8.21.0 und ajv-formats 3.0.1 wurden in der isolierten Testumgebung installiert. Das ist keine Abnahme eines veröffentlichten Pakets. Beim Wiederholen die Abhängigkeiten ausserhalb des Produktbaums oder in der Arbeitskopie verfügbar machen.

```bash
set -eu
(
  cd skills/common/plugins/openclaw-agent-observer
  npm ci --include=dev --ignore-scripts --no-audit --no-fund
  node scripts/build.mjs --tsc ./node_modules/.bin/tsc
  diff -rq ../../../../contracts/agent-observability/v1/src src/generated/agent-observability
  node tests/live-function.test.ts
)
for suite in durable-delivery durable-attempts nova-reconciliation clawdeck-view
do
  node --import ./map.mjs "tests/verification/contracts/check-pipeline-observability-$suite.mts"
done
node --import ./map.mjs audit.mjs
node --import ./map.mjs q5.mjs
```

Die vier Bestandssuiten, die Host-Tests mit simuliertem Client und die Zusatzproben liefen erfolgreich durch. Das bedeutet bei den Zusatzproben, dass sich auch Fehler reproduzieren liessen. Die anfänglich fehlende tsconfig.base.json wurde von D ergänzt und der Build mit TypeScript 6.0.3 wiederholt. Ein zwischenzeitlicher Platzmangel im ersten Executor machte eine Neuinstallation erforderlich. Die vier Bestandssuiten und eigenen Proben wurden danach erneut ausgeführt.

Der zusätzliche Vertragstest check-pipeline-observability-contracts.mts kam durch die TS-Assertions und scheiterte am festen Pfad /usr/local/go/bin/go. Die Umgebung stellte dort kein Go bereit. Den Go-Teil nach Installation von go-bin 1.24.11 im isolierten Werkzeugverzeichnis separat unter contracts/pipeline-observability/v1/go mit `go run ./fixturecheck ../fixtures/producer-record.json ../fixtures/producer-closure.json` erfolgreich geprüft. Kein grünes Gesamturteil für den unveränderten Wrapper.

### Beobachtete Ergebnisse der Zusatzproben

| Probe | Beobachtung |
|---|---|
| E01–03 ok / cut | Zwei synthetische Ereignisse erreichen den echten Telemetry-Store. Der Dispatch-Übergang ist lokal verdrahtet, ohne vollständigen EffectCoordinator. Nach Abbruch vor dem ersten Cursor rekonstruiert der nächste Drain einen Checkpoint und schreibt nur noch das zweite Event. delivered meldet zwei. |
| E02 empty / normal / denied | Leerer Fehler bei synthetischer Pflichtpolicy ergibt zehn failed, null gespeicherte Records, Cursor 2 und keinen erneuten Versuch. Nichtleerer Fehler bei best effort ergibt nach fünf Versuchen Cursor 0 und nach Neustart ATTEMPTS_EXHAUSTED. Prefix stage. verweigert run.started bereits vor dem Store. Zeitabstände sind im Harness verkürzt. |
| E04 audit.mjs | Zusatzgegenstand ohne Ausgangsbefund. Zwei Runs in einer Datei, eine sichtbare Zeile für A, ihr eigener Hash, gemeinsamer Head, geschütztes Feld redigiert, C abgewiesen. Keine Aussage zur allgemeinen Filterung beliebiger Freitexte. |
| E05 ingress | Zwei Eingänge, ein Emit-Fehler, kein Record, kein Rest in der Queue. Ein fehlender Run wird nicht als Ablehnung gezählt. |
| E08 redis | Der Testclient protokolliert den Auftrag vor dem simulierten Antwortverlust. Zwei identische Aufrufe mit automatischer ID, ein gezählter Write. Die reale Zahl empfangener Nachrichten ist damit offen. |
| E10–12 | Ein POST im Testdouble, zwei lokale accepted bei 202 ohne ID. Der Lookup unterscheidet accepted, absent und unbekannt. Discord-Validator weist fehlende ID und abweichenden Inhalt zurück. Keine Nachricht wurde extern versandt. |
| E17–20 | q5.mjs übernimmt die unveränderte Fixture-Logik aus den ersten 138 Zeilen des D-Reconciliationtests, richtet relative Imports in einer temporären Zusatzdatei aus und ergänzt eigene Assertions. Vor Publikation zeigen 20 gespeicherte Resultate und null Rohdaten mit leerem Soll complete, mit 20 Anforderungen partial. Danach 20 von 20 eindeutige Treffer über Attempt, Generation und Digest. Keine tatsächlichen 20 Workerprozesse. |

## Übergabe und Abnahmegrenzen

1. **Phase 4 zuerst E02, E08, E10–12 und E20.** Die phase4-Felder nennen die entscheidenden Endzustände. Für D1 A16-P002/K06 fehlt der gepinnte Dienst mit dauerhaft quittierendem Testempfänger. Die lokalen Antworten ersetzen keine konkurrierende Übernahme nach Prozessverlust. E17/18 erteilen Q1 keine Wiederholungs- und Q2 keine Testfreigabe. Ein fehlender Beleg erlaubt keine zweite externe Wirkung.
2. **D4 bleibt offen.** A03-P003/K08 und A17-P008/K08 erfordern getrennte Rohdaten- und Diagnoseprofile mit synthetischem Marker, unvertrautem Zusatzfeld, Rechteentzug und Neustart. Writer-Test, statische Konfiguration und erfolgreiche A17-P008/K10 und K12 aus S6 beantworten das nicht. Die 18 D2-Punkte verhindern die Übernahme der Laufidentität. D3 verhindert die Ableitung exklusiver Writer- und Restore-Garantien aus lokaler Serialisierung. D5 benötigt Messungen und Lease-Bindung, D6 separate Zielzulassung. Q4 prüft den aktivierten Digest und Rollback.
3. **Phase 5.** E13 widersprechende Artefakt-IDs am echten Produzenten prüfen. E20 leeres Soll könnte für einen anderen, absichtlich unbeobachteten Run legitim sein. E29 trennt flachen Altvertrag und aktives Bundleformat. Externe Leser und Rückweg vor jeder Entfernung nachweisen. Keine Löschfreigabe.
4. **Phase 6.** U04 mit E01/02/06 abgleichen. KISS und SOLID sprechen für ein explizites Ergebnis der Zustellung statt der Mehrdeutigkeit eines Fehlerstrings. DRY gilt für die Definition des Zustellstatus, während der Empfänger eigenständig die Bindung an seinen Inhalt prüft. D01 verlangt getrennte Tests für tatsächlich verschiedene Adapter. L04 bleibt beim Mischlayout offen. U07 ist kein Freibrief zum Entfernen aktiver Logschemas. YAGNI spricht gegen einen zusätzlichen Broker allein für die gezeigten Lücken. Spec Driven Development beginnt mit den beobachtbaren Kriterien pro Übergabe, einschliesslich verweigerter Zustellung und Wiederanlauf. Das sind Vorschläge, keine Architekturentscheidung.
