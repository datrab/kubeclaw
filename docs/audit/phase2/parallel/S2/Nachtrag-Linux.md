# Zusatzbelege zu A04 auf Linux

S2 · D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9 · Node 24.24.0 · unveränderte Belegberichte und K-Werte zu P024/P026. Dieser Nachtrag ergänzt die dort genannten Grenzen.

- A04-P024 AC24-D · Im Verzeichnis skills/common/plugins/command-runner mit D-Quellen für @kubeclaw/plugin-foundation/processes/linux-process-group. timeout -k 5 120 node tests/process-group.test.ts scheitert mit Exit 1 an „child starts and installs SIGTERM resistance“. timeout -k 5 120 node tests/process-group-exit.test.ts endet mit Exit 124. Soll alle Modi ohne laufende Nachkommen. /proc verfügbar, Lastmittel während des Versuchsbereichs über 70. Ursache nicht dem Produkt zugeordnet. K10 bleibt offen. Auf isoliertem Linux bei geringer Last dieselben Befehle mit Prozessbeobachtung wiederholen und die drei PID-Marker je Durchgang protokollieren.
- A04-P026 AC05 · Im Verzeichnis skills/common/plugins/redis-transport mit SDK-Einstieg auf originalem sdk/src/values.ts (canonicalJson, sha256Text). timeout 90 node tests/live-function.test.ts liefert Exit 0 und ok=true mit dem TCP-Testserver. Damit ist der Loopback-Teil nachgeholt. Kein redis-server oder redis-cli im PATH. Der native separate Coordinator-Test mit vier Streams bleibt wie im Bericht offen. Kein Ersatz der nativen Serversemantik durch diesen Test.

Für beide Pakete bleiben die früheren K10-Bewertungen BLOCKED und die Wiedereinstiege der Einzelberichte erhalten.

## Nachträge zu A05, A15 und A19

Bei der Aufnahme am S2-Stand f317fae3 waren 56/56 Vorgänger bestätigt. Während der unabhängigen Kontrolle zog S5 die zehn betroffenen A03/A04-Belege vorübergehend zurück. Mit S5 f996a9c2 war die Prüfung aller 56 eindeutigen IDs, Prüfercommits und Berichtsblobs wieder erfolgreich. D bleibt unverändert. Die folgenden Resultate ergänzen die chronologischen Einzelberichte.

- A05-P002 AC3 · node node_modules/typescript/bin/tsc -p skills/worker/core/tsconfig.json in der isolierten Workspace-Kopie Exit 0. Unabhängig tsc -p skills/worker/core --pretty false --listFiles ebenfalls 0 und 33/33 Worker-Core-Einträge.
- A15-P002 AC3 · Nach Ergänzung von Playwright und Playwright-Core 1.66.0 importierte der Autor mit Node 24.24.0 @kubeclaw/prism sowie /domain und /renderer. 7/3/1 Exporte, applyOperation funktional derselbe Export, /runtime.ts abgewiesen mit ERR_PACKAGE_PATH_NOT_EXPORTED. Kein Browserstart.
- A15-P008 und P014 · node --test --test-concurrency=1 skills/prism/tests/{domain-storage,preferences-generation}.test.mts auf Dateiebene nach 306,8 und 340,2 Sekunden ohne Assertion fehlgeschlagen. Zweiter Versuch mit --liftoff-only --no-wasm-tier-up --wasm-num-compilation-tasks=1 --test --test-isolation=none --test-concurrency=1 endete 137. Keine Aussage über die Ursache. Die Modulproben belegen keine erfolgreiche Persistenz über Generationen. Auf separat dimensioniertem Linux-Worker die beiden Dateien einzeln wiederholen und Prozessende sowie Speicherspitze aufzeichnen.
- A15-P016 · Zusätzlicher Lauf von agent-bridge-admission.test.mjs unter hoher Last nach 34487 ms rot, Ursache im vorliegenden Ergebnis offen. Die zwei erfolgreichen Tests AC16-A und die modellierte Claim-Gegenprobe sind separat zu werten. Bei erneuter Prüfung node --test mit der einzelnen Datei und vollständigem Reporter ausführen, Fristablauf von Assertionsfehler unterscheiden.
- A19-P005/P009 AC3 · Go 1.27.5, GOWORK=off GOTOOLCHAIN=local GOMAXPROCS=1 GOPROXY=off go mod verify im jeweiligen Modul. buildkit bricht bei github.com/Azure/azure-sdk-for-go/sdk/storage/azblob@v1.5.0 mit deaktivierter Modulauflösung ab. Für rootlesskit nach dem ersten Beobachtungsfenster all modules verified. Die Bestätigung gilt für den gefüllten lokalen Cache. Kein Build- oder Ausführungsbeleg. Bei der zweiten Inventur lag eine weitere .mod von rootlesskit vor.
- A19-P017 AC2 · Ein separater offline-Lauf npm ci --offline --ignore-scripts --no-audit --no-fund scheitert mit ENOTCACHED für watskeburt-6.0.0.tgz. Der Onlineversuch hat eine eigene Zeitgrenze, siehe Paketbericht.

## Aussagegrenzen und Architektur

K09 in den Paketberichten beurteilt jeweils nur die ausdrücklich untersuchten Kostenquellen, Aufrufgrenzen und Wiederholungen. Weder gemessene Zeiten unter Fremdlast noch deklarierte Limits belegen ein akzeptables Kostenprofil. Bei der zentralen Abnahme keine Leistungsfreigabe daraus ableiten. Vor einem Architekturentscheid zunächst Referenzlast, Laufzeit- und Speicherbudget festlegen, dann identische Eingaben kalt und warm vergleichen.

| Bereich | Belegte Aufgabe und Grenze | Empfehlung und prüfbarer Rückweg |
|---|---|---|
| A05 | Der Kern vermittelt Versuch und Evidenz, der NRI-Build bindet native Abhängigkeiten. Ein Wegfall des Kerns würde die Zuordnung der Fortschritts- und Logereignisse betreffen. | Den getesteten Importvertrag beibehalten. Ein Kubernetes-Job würde Start, Abbruch und Zustandsübergabe verlagern. Erst bei gleichem Ergebnis, eindeutiger Quittierung nach Neustart, belegtem Abbruch aller Nachkommen und gemessener Startzeit entscheiden. Bis dahin den bestehenden Executor als Vergleich und Rückweg behalten. |
| A15 | Dokumentoperationen, Präferenzprojektion und Agent beanspruchen getrennte Zustände. Ein anderer Prozessstart beseitigt das Rennen nach stop nicht. | Vor einer Aufteilung den Claim nach Stopp und die Zeitnormalisierung am Ursprung klären. Neue Projektion gegen eine unveränderte Folge von Ereignissen und gespeicherten Generationen vergleichen. Alte Generationen bis zur Freigabe lesbar lassen. Ein separater Job erfordert zusätzlich Abbruchweitergabe und Korrelation mit der Wait-ID. |
| A19 | Paketpins, Go-Module und Image-Build sind verschiedene Belege. Ein vorgefertigtes Werkzeug spart lokale Kompilation, benötigt eigene Herkunfts- und Verhaltensprüfung. | Werkzeuge im Image-Build auflösen und vorhandene Pins als Vergleich halten. Wechsel erst nach Vergleich von zwei frischen Builds, SBOM, CLI-Verhalten und Cachekosten. Bei Abweichung beim bisherigen Buildpfad bleiben. |

Kein Vorschlag ist umgesetzt. Keine technische oder gebietsübergreifende Freigabe.
