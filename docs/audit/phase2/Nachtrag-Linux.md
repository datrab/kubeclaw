# Zusatzbelege zu A04 auf Linux

S2 · D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9 · Node 24.24.0 · unveränderte Belegberichte und K-Werte zu P024/P026. Dieser Nachtrag ergänzt die dort genannten Grenzen.

- A04-P024 AC24-D · Im Verzeichnis skills/common/plugins/command-runner mit D-Quellen für @kubeclaw/plugin-foundation/processes/linux-process-group. timeout -k 5 120 node tests/process-group.test.ts scheitert mit Exit 1 an „child starts and installs SIGTERM resistance“. timeout -k 5 120 node tests/process-group-exit.test.ts endet mit Exit 124. Soll alle Modi ohne laufende Nachkommen. /proc verfügbar, Lastmittel während des Versuchsbereichs über 70. Ursache nicht dem Produkt zugeordnet. Bei reduzierter Last timeout -k 5 60 node für beide Testdateien wiederholt. Beide Exit 0. Timeout, Abort, Shutdown nach 648, 199, 158 ms mit descendantStopped. Zweiter Test 8 × 3 Nachkommen beim Settlement nicht mehr laufend. Unabhängige Wiederholung ebenfalls 0/0 bei 657, 290, 134 ms und 8 × 3. Damit AC24-D auf Linux nachgeholt. Die Feststellungen zu den fehlenden Fristen bleiben bestehen.
- A04-P026 AC05 · Im Verzeichnis skills/common/plugins/redis-transport mit SDK-Einstieg auf originalem sdk/src/values.ts (canonicalJson, sha256Text). timeout 90 node tests/live-function.test.ts liefert Exit 0 und ok=true mit dem TCP-Testserver. Damit ist der Loopback-Teil nachgeholt. Kein redis-server oder redis-cli im PATH. Der native separate Coordinator-Test mit vier Streams bleibt wie im Bericht offen. Kein Ersatz der nativen Serversemantik durch diesen Test.

Die historischen A04-Berichte und K-Zähler bleiben unverändert, damit die fünf Stränge denselben bereits geprüften Vorgängerstand verwenden. Für die spätere Konsolidierung A04-P024/K10 mit dem erfolgreichen Zusatzbeleg neu bewerten, A04-P026/K10 bis zur nativen Serverprobe offen halten.

## Nachträge zu A05, A15 und A19

Bei der Aufnahme am S2-Stand f317fae3 waren 56/56 Vorgänger bestätigt. Während der unabhängigen Kontrolle zog S5 die zehn betroffenen A03/A04-Belege vorübergehend zurück. Mit S5 f996a9c2 war die Prüfung aller 56 eindeutigen IDs, Prüfercommits und Berichtsblobs wieder erfolgreich. D bleibt unverändert. Die folgenden Resultate ergänzen die chronologischen Einzelberichte.

- A05-P002 AC3 · node node_modules/typescript/bin/tsc -p skills/worker/core/tsconfig.json in der isolierten Workspace-Kopie Exit 0. Unabhängig tsc -p skills/worker/core --pretty false --listFiles ebenfalls 0 und 33/33 Worker-Core-Einträge.
- A15-P002 AC3 · Nach Ergänzung von Playwright und Playwright-Core 1.66.0 importierte der Autor mit Node 24.24.0 @kubeclaw/prism sowie /domain und /renderer. 7/3/1 Exporte, applyOperation funktional derselbe Export, /runtime.ts abgewiesen mit ERR_PACKAGE_PATH_NOT_EXPORTED. Kein Browserstart.
- A15-P008 und P014 · node --test --test-concurrency=1 skills/prism/tests/{domain-storage,preferences-generation}.test.mts auf Dateiebene nach 306,8 und 340,2 Sekunden ohne Assertion fehlgeschlagen. Zweiter Versuch mit --liftoff-only --no-wasm-tier-up --wasm-num-compilation-tasks=1 --test --test-isolation=none --test-concurrency=1 endete 137. Keine Aussage über die Ursache. Die Modulproben belegen keine erfolgreiche Persistenz über Generationen. Später bei geringerer Last mit dem ersten Befehl wiederholt. Exit 0, drei von drei Tests erfolgreich, einschliesslich Restore des duplizierten Teilbaums, Consent, Isolation und Rücknahme. Keine belastbare Aussage zur Speicherspitze.
- A15-P016 · Zusätzlicher Lauf von agent-bridge-admission.test.mjs unter hoher Last nach 34487 ms rot, Ursache im vorliegenden Ergebnis offen. Die zwei erfolgreichen Tests AC16-A und die modellierte Claim-Gegenprobe sind separat zu werten. Separat timeout -k 5 80 node --test --test-concurrency=1 tests/agent-bridge-admission.test.mjs in skills/prism nach 80 s mit 124 beendet. Log meldet pending Promise und abgebrochenen Test. Keine gesicherte Ursache. Für die Nachprüfung den unaufgelösten Promise und die Beendigung des Servers getrennt protokollieren.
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

## A19 · aktuelle Modulauflösung gegenüber D

Ergänzung zu P005, P009, P011, P012 und P027. Für alle fünf getrennt zwei Versuche mit Go 1.27.5 unter Linux amd64, GOWORK=off, GOTOOLCHAIN=local. Die späteren Ergebnisse ersetzen die offenen Teilschritte zur Modulauflösung in den Einzelberichten. K09 bleibt bei den vier Prüfsummenpaketen und kubectl ohne Leistungsurteil.

1. Im D-Modul go mod download all mit vorhandenem Lock, danach git hash-object go.sum, go mod verify und go list -mod=readonly -m -f '{{.Version}}' für das jeweilige Ziel. Alle fünf Lock-OIDs blieben unverändert und die gewählten Versionen stimmten. Alle fünf verify-Läufe erfolgreich. Bei BuildKit und TFLint war zunächst der Speicher für den Standardcache erschöpft. Danach GOMODCACHE, GOCACHE, GOTMPDIR und GOPATH in getrennten temporären Verzeichnissen auf dem Arbeitsvolume gesetzt. GOPROXY mit lokalem Cache als file-Quelle und proxy.golang.org als zweiter Quelle. Keine Abschaltung des Prüfsummendiensts.
2. Je eine leere Kopie mit ausschliesslich go.mod. go mod download all mit befülltem Cache, bei BuildKit und TFLint zusätzlich regulärer Modulproxy. Die übrigen drei mit GOPROXY=off. Soll vollständige Pinpaare ohne abweichende oder neue Sätze. Getrennte Prüfung auf identische Dateibytes. Alle go.mod blieben gleich. Neue Summen enthalten alle deklarierten Paare. Kein einziger neu erzeugter Satz fehlt in D. Die neu erzeugten Dateien sind echte Teilmengen.

| Modul | D | Neu | Nur D, Archive + Metadaten | Pinpaare | Git-OID neu |
|---|---:|---:|---|---:|---|
| buildkit | 1483 | 1239 | 122 + 122 | 214 | 0fe2b5fc2c86b02afedf157b191d02b530dcc43a |
| rootlesskit | 521 | 373 | 74 + 74 | 34 | c9c881528dc906a6e4d42f54629cc4422bdd580b |
| shfmt | 42 | 28 | 7 + 7 | 6 | ca10b3f88f7564ad36b102b9f90377ed6dd3fed0 |
| tflint | 1491 | 1127 | 182 + 182 | 165 | 4c86022e191291b0fbfc9eaf46a0b6ad86fad595 |
| kubectl | 363 | 297 | 33 + 33 | 83 | cc5c5d91c58afbbc032abf65923a92d1065c2f8b |

Die vollständige Differenz je Paar ist mit LC_ALL=C sort auf beiden Dateien und comm -23 D.sorted neu.sorted auszugeben. comm -13 D.sorted neu.sorted ist jeweils leer. Prüfung mit Python-Mengendifferenz über ganze Zeilen sowie Paarabgleich gegen die require-Zeilen. Die 836 zusätzlichen Sätze in D wurden in dieser Auflösung nicht erzeugt. Herkunft, künftige Notwendigkeit und gefahrlose Entfernung sind damit nicht geklärt. Keiner der fünf Locks lässt sich allein aus go.mod mit diesem Verfahren bytegleich neu erzeugen.

Zusatzkontrolle go mod tidy -diff mit GOPROXY=off. Bei buildkit und rootlesskit fehlt ein lokales Go-Paket, das die Werkzeuge importiert. tidy würde dort 216 bzw. 36 Zeilen aus go.mod und sämtliche Summen entfernen. Die realen Ziele liefert build.sh. Bei shfmt, TFLint und kubectl würde tidy 20, 931 und 129 Summenzeilen entfernen. Diese Differenzen sind keine Anleitung zur Bereinigung. Der aktive Build verlangt einen unveränderten Lock beim Download. Für reproduzierbare Erzeugung künftig auch die Ausgangssummen oder eine verbindliche Regel zur Erhaltung älterer Einträge festhalten. Keine historische Rekonstruktion oder Änderung an D.
