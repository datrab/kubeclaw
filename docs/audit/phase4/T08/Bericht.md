# T08 · Was ein neuer Agent aus dem Bestand ableiten kann

Auftrag f0c1c4f74045ee3a5eb5708f36b1b0ce6ff1f94a, Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. 02.01.2027, Modus L. Alle 3’896 Pfade der isolierten Produktkopie vor den Proben über Git-Blob-ID gegen inventory.csv geprüft. Linux, Node 24.24.0, lokale Workspace-Pakete. Keine produktiven Starts, externen Schreibwirkungen oder Änderungen am Bestand. Die vier Prüfer trennten Einstieg, Störung, eigene Kette und unabhängige Rückwärtskontrolle. Die E31-Erwartung stand vor der Ausführung fest.

**Entscheidungshilfe.** Ein neuer Agent kann den technischen Lauf über seine ID und den gespeicherten Graphen identifizieren, bestimmte Fehlversuche zuordnen und eine Wiederaufnahme am Journal nachweisen. Für eine Aussage über den ursprünglichen Auftrag braucht er zusätzlich die versionierte Eingabe. Bei unbekannter Sollmenge, fehlender Quelle oder nicht bestätigter Zustellung bleibt die Ursache offen. Kein automatischer Retry allein aufgrund eines Statusfelds.

## E30 · Vom Leser zurück zur Entscheidung

### Was der lokale Lauf belegt

Die Probe `chain.mjs` verwendete die unveränderte Repair-Budget-Fixture mit frischem lokalem Git-Commit, vier Stufen und drei angeforderten Lint-Korrekturen. Sie ist eine eigene Kontrollkette. Sie bildet weder F1 noch den dokumentierten ACP-Export ab. Die sechs Zähler stammen aus dem echten Vergleichscode mit einer lokal aus dem Audit gebildeten Senkenkopie. Der Podselektor und die Exec-Umgebung sind lokal simuliert. Die beiden absoluten Pfade des Ops-Programms zeigen wie im Bestandstest auf Testordner und hier auf den echten Core-Export. Ein separater Test mit echtem Datei-Store und Lock bestätigt die lokale Telemetrieprojektion, keine vollständige Zustellung.

| Messpunkt für ops-test-t08 | Gegenprobe und Bedeutung |
|---|---|
| Vor Start | Freigegebener Graph ergibt prepared, andere Bytes unavailable. Nur das Original wird lokal über Core gestartet. |
| Pause | 58 Journaleinträge. Der Beobachter endet direkt nach erfolgreichem Anlegen des Wait-Claims, vor Statuswechsel und Spawn. Nach Prozessende weiterhin waiting, viermal busy, unveränderte Historie. Kein automatischer Eigentumswechsel belegt. |
| Fortsetzung | Separater Core-Einstieg auf demselben Journal. Falscher Digest ohne Zuwachs, korrektes Signal einmal wirksam. Terminales Wiederholen abgewiesen. Das umgeht den festhängenden Ops-Einstieg im Test und ist keine Betriebsanweisung. |
| Wirkung | 4 geplante Stufen, 10 Starts und 10 beendete Versuche über source 4, lint 4, review 1 und test 1. Zehn abgeschlossene Effekte und zehn Artefaktereignisse. Null Modellaufrufe. Je einmal wait.resolved, run.resumed und run.succeeded. Zwei stage.waiting sind keine zwei Freigaben. |
| Wiederöffnung | 98 Ereignisse. Digest `sha256:1fdc940798ab760525143f46b6f9f800614a69a5370efde4f605f7785551853a` an v2, Legacy und beiden identischen Kopien. Der Digest kennzeichnet diese Ausführung. Neue Läufe haben eigene IDs und Zeiten. |
| Abgleich | 98/98 ohne Abweichung. Nach Entfernung genau von run.resumed 98/97, missing 1. Nach Rücklage wieder 98/98. succeeded bleibt in allen drei Antworten gleich. Ein leeres Zählerobjekt scheitert. Ein fehlendes Objekt und sechs Nullen passieren die Antwortprüfung. |

Die Laufzahlen werden in zusammengehörigen Zeilen wiederholt und nur einmal gezählt. Einzelne Operatoraufrufe, Leserproben, Testprozesse und injizierte Zustände sind keine zusätzlichen Stufen. Kein Nachweis über verspätete externe Wirkungen. Ein angeforderter Stop ist erst mit bestätigtem Endzustand abgeschlossen. Beim Review-Status zählt die Frische der angegebenen Heartbeat-Datei. Der Schreiber bindet darin keine Run-ID und der Leser bestätigt auch eine fremd markierte frische Datei. Ein Statuswechsel allein autorisiert weder Recover noch eine zweite Ausführung.

### Herkunft und Aussagekraft

1. `tools/ops-mcp/src/nova.mjs` Z20–55 reduziert die Antwort. `nova-command.txt` Z184–211 vergleicht eventId, Eigentümer, Reihenfolge und Inhalt. Deshalb das vollständige evidence-Ergebnis und die erwartete Quellmenge prüfen. Der Telemetriebeobachter abonniert run.resumed in `skills/common/plugins/telemetry-observer/plugin.json` Z14 und schreibt über observer.ts Z7–29. Auswahl und unabhängige Checkpoints der Benachrichtigungen sind gesondert zu lesen. J24 bleibt als Anforderung an getrennte Zustellnachweise erhalten.
2. `skills/nova/core/telemetry/audit.ts` Z14–28 filtert den geprüften Journalinhalt auf den Lauf. In der Probe enthält runIdentity nur runId, pipelineId und graphDigest. Der letzte Datei-Hash kann auch eine fremde Zeile einschliessen. Vor einer Leserprüfung eine Kopie sichern, siehe QA30-Read.
3. `execution/engine-run.ts` Z21–43,82–113 und `execution/engine-snapshots.ts` Z28–40,68–84 unter skills/nova/core verbinden Graph, Paketversionen, Wartezustand und Signal. `skills/nova/project/compiler.ts` Z47–74 bindet bei einem Projekt Modul, Aufgabe und Anforderungen an die Implementierung. `source.ts` Z34–65 liefert Eingabedigest, Projekt und Architekturbezug. Die vollständigen Stufendefinitionen werden laut execution/graph.ts Z40–50 in den Snapshot aufgenommen. Bei vorhandener, verifizierter Projektdefinition lässt sich so die gebundene Modulaufgabe wiederfinden. Dieser Projektweg ist ein statischer Vergleich. Die Budget-Fixture belegt keine ursprüngliche Benutzeranweisung. Prism trennt Projektstatus und gebundenes Ergebnis in `skills/prism/control/project-status.ts` Z7–12 und worker-results.ts Z19–31. Ein needs_nova allein beantwortet die Frage nach dem fehlgeschlagenen Versuch nicht.
4. `tests/fixtures/clawdeck/README.md` Z3–13 ist der einzige D-Pfad in diesem Verzeichnis. Kein bundle-export.json im D-Inventar. Die Abfrage des dort genannten 80b591d394a6cbcf4c6351f4b038186103fe9fb7 im selben Repository liefert 404 für die Revision. Das sagt nichts über ein externes Archiv. A22-P069/K08 bleibt gemäss Restfragen offen. Am autorisierten Importer zuerst Original samt sha256-path-content-v1 und zwei überlappenden Sitzungen mit genau einem Fehler verifizieren. Dann nur Commit und nur Inhalt separat ändern. Vor jeder erneuten Öffnung die Importmenge prüfen. Für ACP_TOOL_EVENTS_NOT_EXPOSED keine Toolursache oder Nullzahl ableiten.
5. Q002 betrifft ausserdem eine andere Statusquelle. Der Generator erzeugt Markdown aus dem fehlenden JSON. Der Prüfer liest es ebenfalls. Im Inventarvergleich finden sich elf Cutover-Tests, zwei generierte Autoritätstabellen und deploy.sh Z2604–2621 neben den beiden Skripten mit diesem Dateinamen. Die Tests haben teils frühere fehlende Eingaben, siehe E31. Keine aktuelle Erzeugung des JSON über diese beiden Skripte und kein Ersatz durch das Laufjournal.

### ClawDeck und Wiederanlauf

Für die Sicht auf 20 gespeicherte Ergebnisse wurde die Fixture aus `check-pipeline-observability-nova-reconciliation.mts` Z1–138 separat verwendet. Die unveränderten Tests für View und Reconciliation bestanden ebenfalls. Die API fordert eine Liste benötigter Abschlüsse an. Ohne Einträge und ohne Rohdaten ist die Antwort bereits complete. Mit denselben Ergebnissen und 20 geforderten Abschlüssen ist sie partial. Die Verantwortung für das korrekte Soll liegt beim Aufrufer. Ein leeres Soll kann legitim sein. Es beweist keine vollständige Erfassung eines unbekannten Auftrags.

Eine kontrollierte Pause zwischen den unabhängigen Leseoperationen in clawdeck-view.ts Z53–65 zeigt einen zweiten Effekt. Nach 19 Zulassungen wird die Rohseite gelesen. Erst dann schliesst Versuch 10 als zwanzigster ab. Die Vollständigkeitsprüfung sieht ihn, der zurückgegebene Rohbestand hat aber erst 19 Einträge und 19 Abschlüsse zu 20 Versuchen. Cursor 20 liefert das letzte Ergebnis nach. Vollablesung bei Cursor 21 ergibt 20/20. Die Messung belegt unterschiedliche Lesestände, keinen dauerhaften Verlust. Beim getrennten Fremdlaufversuch ergeben sich Cursor 11 und 22 mit je zehn eigenen Einträgen. Im Gesamtergebnis stimmen alle 20 Zuordnungen über Attempt, Generation und Digest. Die Neubauabnahme muss fortgesetzten Cursor, unveränderte Zuordnung und einen gemeinsamen Messstand auch nach Prozessabbruch prüfen.

Die drei unveränderten Testdateien unter tests/verification/reliability prüfen Planung, Telemetrie und Admission. 15, 7 und 14 bestandene Tests. Nach dem ersten 120-s-Abbruch der Admission-Suite in der Workspace-Kopie wurde der vollständige Satz mit eigenem temporärem Verzeichnis unter /tmp und 240 s je Prozess ausgeführt. Die Freigabe einer redundanten Kopie ersetzt keine Quittung des letzten Verbrauchers. Die Mischprobe zeigt ein verschwundenes uncertain im Inventar, während ein fehlender Evidenzpfad weiterhin blockiert. K06 von Q5-O06 und Q5-E20 bleibt für einen echten Neustart während der Teilprojektion bzw. parallelen Aufnahme offen. Für die spätere Gegenprobe beide Speicherstände und den letzten bestätigten Cursor sichern.

### Aufwand und Wiederholung

Die Fristen gelten pro lokalem Prozess. `timeout 120 node DATEI --check` je unveränderter View- und Reconciliation-Probe, `timeout 60 node tests/verification/integration/telemetry-store-projection.test.mts`, `timeout 120 node tools/ops-mcp/test/nova-control.test.mjs --check` und die gezielte Stopprobe im Protokoll. Die Status- und Migrationsskripte separat mit `timeout 20 node DATEI --check`. Die Observer-Proben im Paketordner benötigen zuerst `node scripts/sync-contract.mjs` aus der gemeinsamen D-Quelle. Vorher fehlt der erzeugte Import. Danach 40 s für live-function und 45 s für remediation. Die Beobachtung am Recording-Client ersetzt keine Rollen- und Redisprüfung.


## E31 · Einstieg ohne Chatwissen

**Urteil FINDING.** Die Entscheidungen wurden vor den Proben aus dem D-Baum und F1 festgehalten. Der Prüfauftrag nannte bereits Risikofälle. Das ist eine dokumentationsbasierte Gegenprobe ohne früheren Produktchat, kein verblindeter Nutzertest.

### Was bei der ersten Nutzung auffällt

README.md:5–14 führte über zwei zusätzliche Dokumente, docs/use/README.md:24–34,155 und docs/use/operate.md:258–305,439–449. Vorab festgehalten waren Nova als Orchestrator, Buster als Prüfer und für S1 die Erwartungen A(2)=4, A(x)=Eingabefehler, B(ab)=AB und C=4-AB. Der Start wäre `npm run pipeline -- --platform P --project F1`, die Inspektion nach Stillstand und Sicherung `npm run pipeline -- --platform P --audit R`. Es gibt keinen dokumentierten Cancel-Befehl. Bei unklarer Hoheit stoppen und den Zustand sichern. Prism für Design vorab getrennt klären. Der erste falsche Schritt wäre, ein Design-Flag an den Projektaufruf zu hängen. Das alte Beispiel in examples/nova-values.yaml:85 scheitert schon an --resume.

Drei weitere Leser klären die Auslieferung. packaging/runtime/roles/nova.json:2–10,53 bindet den Projekteinstieg und das Prism-Plugin. skills/nova/pipeline.ts:9–14 und project/cli.ts:14–30 wählen Import vor Projekt vor Core. Die Dokumentation verweist getrennt auf die Bedienung von Prism. Die Auswahl der drei Rollen in scripts/deploy.sh:533–550 liest je Rolle die Revision aus scripts/updates/deployment-release.mjs:181–187. Der Schalter KUBECLAW_DEPLOY_PRISM ist per Default true. Selbst ein übersprungener Prism-Schritt ersetzt keine vorgelagerte Versionsauswahl. Keine Zustellung, Installation oder tatsächliche Rollenberechtigung daraus ableiten.

### Lokale Reproduktion

Aus der Wurzel einer isolierten D-Kopie mit den zur Revision passenden Workspace-Abhängigkeiten aufrufen. Die Datei E31.py ist der externe Beobachter aus diesem Auditverzeichnis. Für den ersten Aufruf reichen die angegebenen Quellpfade. Die zwei weiteren Aufrufe verwenden die separaten installierten D-Workspaces der Hauptsession. Blob-IDs stehen bei den Laufzeilen. Node 24.24.0, Bash 5.2.37, Python 3.12.16. Der Beobachter hält die Variante, den Exit und die Ausgabe getrennt fest. Die ersten fünf Prüfer und der Migrationsgenerator laufen direkt. Die übrigen Kurzproben lesen unveränderte Ausschnitte in isolierte Prozesse und ersetzen nur externe Grenzen mit synthetischen Eingaben und Senken. Ein früher Fehler im Beobachter bei der Python-Einrückung und ein fehlender sys-Import wurden korrigiert und die betroffenen Proben wiederholt.

```bash
python3 E31.py
python3 E31.py --fixture
python3 E31.py --bundle
```

Je Kurzprozess 5 s bis Prozessende. Für die erweiterte Prüfung vorab das 30-s-Limit der Compilerfixture pro CLI übernommen, 140 s für den gesamten Hilfsprozess. Alle Zähler für Laufversuche im Protokoll beziehen sich auf Pipeline-Versuche. Lokale Prüfprozesse haben eigene Beobachtungs-IDs. Keine Modellaufrufe und keine gestartete oder beendete Produktstufe. Es gibt keine Beobachtung später externer Wirkung. Testdateien der Hilfsprozesse wurden entfernt.

- **Leere Werte.** Der Projektparser akzeptiert leere Werte für --compile, --recover und --signal. Fehlende Plattform, Moduskonflikt und --design werden dagegen erkannt. Die echte Quell-CLI erreichte mit allen drei leeren Werten erst die Git-Abfrage Z46. Die erweiterte Probe verwendet die zwei Module app und library aus check-project-compiler.mts, aktive Adapter leer. Für die getrennte Prüfung wurde eine synthetische Revision ohne Git-HEAD verwendet. Vor jedem nächsten Aufruf fehlten Ausgabe und Storage. Mit denselben Projektdateien und eindeutigem Ziel entstand genau eine Datei mit 13 geplanten Stufen. Die Datei entsprach der direkt kompilierten Definition. Dies ist eine Compilerkontrolle, keine Umsetzung von F1. Die weitergehende Laufwirkung hinter der ersten Schreibgrenze bleibt BLOCKED. Ein Run wurde nicht ausgelöst.
- **Statusausgabe.** Die Core-CLI verwirft eine zusätzliche unbekannte Option still. Für den Originalzweig skills/nova/core/cli.ts:51–54 mit künstlicher Projektion las der verzögerte Empfänger bei zwei Zeichen 29 Bytes mit Objektende, bei 1.048.576 Zeichen nur 65.536 Bytes ohne Ende, beide Male Exit 0. Die genaue Pipe-Kapazität ist umgebungsabhängig. Journal, Digest und vertrauenswürdiger Kopf sind separat zu prüfen.
- **P1 Erstleser.** Die fünf direkten Befehle im Protokoll endeten jeweils mit Exit 1 am ersten JSON-Leser. Die fünf Pfade unter docs/architecture wurden einzeln an D mit 404 und gegen inventory.csv geprüft. Es fehlen e2e-baseline, e2e-cutover-inventory, e2e-parity-ledger, http-baseline und http-cutover-inventory jeweils mit Präfix pipeline-test-gate- und Suffix .json. Die npm-Ketten Z97–99 und 117–119 würden vor HTTP und Playwright stoppen. Der separate Generator braucht zusätzlich die fehlende suite-migration-status.json, die er selbst als Markdown projiziert. Kein Ersatz durch erfundene Quellen.
- **P1 Berichte.** Die Originalaufrufe check-plugin-agent-output-contracts.mts:149,195 wurden einzeln isoliert. Beide brechen bei bundle.target ab. Die zweiten Aufrufe Z154 und 197 enthalten zudem keine evidenceIds. Einzeln erreichbar bedeutet keine erreichte zweite Prüfung im Aggregat. Die Vierargument-Gegenprobe mit SDK und beiden Originalprotokollen bindet Ausführung R an das Ziel T, lehnt Quellrevision D2 gegen D und leere Beleglisten ab. Die einfachen Parserproben zeigen weitere Grenzen. Die Review-Priorität als Array wird konvertiert. Case Study akzeptiert Inline-Marker und ein zusätzliches Fremdzitat. Keine Aussage über die inhaltliche Wahrheit der Texte.
- **P1 Abbruch.** Nur die Bestätigung und die PVC-Schleife aus deploy.sh liefen, der Übergang dazwischen war simuliert. Ablehnung meldete Aborted und 0 bei unverändert zwei Claims. Ja wählte zwei von zwei einschliesslich foreign. Ein separater Abbruch nach own liess nur foreign zurück. Die 75 stammt vom Beobachter. Vor einer Wiederholung wurde der Bestand gelesen. Automatische Wiederholung unterblieb. Auch ohne Prism wurden beide Claims ausgewählt. Keine reale Löschung.
- **Ops und Buster.** Bei gleicher fremder ID trennt der SSE-Leser korrekt, während JSON das Ergebnis annimmt. Beide Leser reichen ein fehlendes Resultat als undefined weiter. Zwei leere Toolantworten reichen dem Python-Verifier für PASS, Fehlerstatus und Socketverlust verhindern es. Die Zählerprüfung unterscheidet Bestand und Änderung nicht. Der Job verlangt nach verlorenem Speicherergebnis Prüfung, der interaktive Pfad meldet einen allgemeinen Fehler. Alle diese Gegenproben beschränken sich auf lokale Daten. Die im Render benannte Rolle buster-diagnosis, ihre Leseliste und 120000 ms belegen keine wirksame Verweigerung.

### Übergabe

K01 und K02 sind an Einstieg und Prioritätsregeln nachverfolgbar. K03 und K04 bleiben bei Erstlesern und parallelen Bedienwegen auffällig. K05 und K12 betreffen veraltete Beispiele und fehlende ENV-Namen. K06 und K07 verlangen einen erkennbaren Abbruch und eine vollständige Ausgabe. K08 und K09 bleiben für echte Rechte und Budget offen. K10 und K11 trennen Parsererfolg, Quellenbindung und Endwirkung.

Phase 5 sollte die offene Rolleninstallation Q3-P24, die isolierte Leseberechtigung mit anschliessendem Entzug Q6-R15, Buster-Start und Ende der Sammlung sowie das Archiv beim Rollback unabhängig prüfen. A09-P012/K08 und K09 und A16-P004/K08 bleiben ausserhalb dieser lokalen Aussage. Die Agentenrolle am Empfänger, der zweite verbotene Schreibort und vergleichbare Parallelitätsdaten fehlen. Ein Statusdouble ersetzt keinen dieser Nachweise.

Für Phase 6 bleiben der exklusive Dateischreibmodus, die getrennte Authoring-Migration, die korrekte Alias-Warnung, die explizite Infra-Teilerlaubnis und der optionale Gateway-Eintrag wertvoll. Ohne diese Regeln drohen Überschreiben und falsche Freigaben. Vor einem Start leere Operanden ablehnen, nach bestätigter Ablehnung keinen Erfolg melden und nie einen fremden Claim wählen. Regressionen müssen vollständige Ausgabebytes, erwartete Run-ID, Zielrevision, erlaubte Zitate und die echte Empfängerwirkung messen. Nur ein explizit passender Rollenvertrag darf die Freigabe tragen.

**Getrennte Kontrolle der Hauptsession.** Für t08probe.mts wurden in der Wegwerfkopie neben den Originaltests Z1–81 und 132–174 aus check-project-compiler.mts übernommen, zweimal launch() aufgerufen und jeweils Exit, Ausgabe, Dateiexistenz und Storage erfasst. Nach der ersten Ausgabe mit 13 Stufen meldete der zweite Aufruf EEXIST. Für t08import.mts dienten Z1–81 und 132–173 als Aufbau für checkLegacyProjectImport({project,platformFile,temporary,runtime,compilerFile}). Die Originalassertionen bestätigen die erste Datei, den bytegleichen Bestand nach EEXIST und die Ablehnung nach Entfernen des Grants. Beide Wrapper räumten temporary in finally auf. Diese Proben und der Lauf ohne HEAD sind getrennte Ausführungen.

## E32 · Welche Anleitung wurde tatsächlich geprüft?

Ein neuer Agent findet den aktiven Weg unter `docs/extend/documentation-maintenance.md` Z18–58. Der Workflow `.github/workflows/docs-checks.yaml` Z22–33 installiert zwei getrennte Paketbäume und ruft Prüfung, Tests, Build und Artefaktprüfung einzeln auf. Der dort fehlende Quellenprüfer ist ein separater Einstieg. Die Tabelle in `docs/extend/platform/README.md` Z682 verspricht beim Publikationsalias einen Testlauf. Das Root-Paket verweist nur auf `docs:check`. Die Anleitung zur Wartung grenzt die alten Referenzseiten zutreffend als Momentaufnahmen ab.

### Messaufbau

Isolierte lokale D-Kopie aus vorhandenen Projektquellen. 3’896/3’896 Dateien gegen Git-Blob-IDs in inventory.csv geprüft, Dateimodi übernommen. Git-Baum `ed0a3973006d3eae9af490a58d2c426bcb603e4b`. Der für den Builder nötige lokale Commit `7df090e079dbaa53eb3813400e8c285e2dc9d73d` hat eigene Metadaten und keine D-Historie. Vom Builder aus HEAD erzeugte Links beziehen sich auf diesen lokalen Stand. Keine Gleichsetzung mit der Original-Commit-ID. Git 2.56.1, Linux x64, Node 24.24.0, npm 11.21.3, Python 3.12.16. Lokale Root- und Reader-Module mit Versionsvergleich gegen D-Locks, keine frische Installation. Playwright 1.66.0, Mermaid 12.4.1. Nach fehlendem Originalbrowser lokales Chromium 158.0.8127.0 aus @sparticuz/chromium 158.0.1 über isolierten PLAYWRIGHT_BROWSERS_PATH. Keine Aussage über die CI-Browserversion.

Die Befehle stehen je Grenze im Laufprotokoll. Lokale Einzelbefehle mit 120 s Frist, Compiler-Kind unverändert 30 s. Für Buildversuche vorab 180, 280, 280, 320, 320 und 300 s, inline ausgeführte Funktionsproben ohne gesonderte Produktfrist. Die Zahlen beziehen sich auf lokale Prüfprozesse je Zeile, gleiche run_id bei gemeinsamem Prozess einmal zählen. Statischer Abgleich hat keine Starts. Keine Modellaufrufe der Pipeline, kein Upload, keine Änderungen an der geprüften Quelle. Temporäre Ausgaben bleiben auf die Wegwerfkopien begrenzt.

### Kontrolle und Ausfall

- `npm run docs:check` bestätigte 213 Seiten und 81 Assets. `npm run docs:test` meldete neun erfolgreiche Tests und den Abbruch des Layout-Testprozesses. Dessen Ursache blieb offen. Der Wiederholungslauf bei 490 MiB Heap mit 180 s Frist bestätigte 12 von 12 Tests. Separat bestanden alle 19 Redirect- und drei Quelllinktests. Echte Umleitungsziele, Ablehnung inkonsistenter Bytes, Schleifen und ungültiger Fragmente als Regressionen erhalten.
- `npm run docs:build` stoppte zunächst vor der Browserphase, dann zweimal mit Exit 137. Mit 490 MiB Heap gelang die Diagrammphase. Nach ersten Assets in fünf Ordnern folgte Exit 134 mit V8-Speicherfehler. Vor dem nächsten Versuch fehlte das Manifest. Der Builder entfernt den alten Zielbaum in Z64 vor der Ablage der neuen Dateien. Ein Erhalt der letzten guten Ausgabe bei Abbruch ist damit nicht belegt.
- Unabhängige Minimalprobe mit `buildReader` aus renderer.mjs, leeren Assets, D als revision und einer README aus Titel sowie den Links aus familyclaw-argo.md Z36 und native-worker-hosts.md Z300–301. `check-artifact.mjs` bestätigt 1 Seite, 3 HTML, 15 lokale Links und 6 Digests. Nur pageCount auf 0 und outputs auf [] setzen. Derselbe Prüfer meldet erneut Erfolg bei 0/0. Erneutes Rendern stellt die Ausgangswerte und Manifest-SHA256 `04698da91d4dc41382977d689c4f1a7fb6611ce3b34be5d239af786c85e6eb79` wieder her. Die Einzelprüfung vergleicht zwei Behauptungen derselben Datei. Der Suchprüfer leitet dagegen seine Erwartung direkt aus docs ab. Für den Neubau muss der Abgleich der erwarteten Pfade vor Freigabe erfolgen.
- Am unveränderten Minimalartefakt bricht `check-source-links.mjs` zweimal in source-links.mjs Z15 bei Argo v3.5.2 ab. Auch beide containerd-Ziele enthalten v2.2.0. Wegen acht paralleler Leser ist die erste Fehlermeldung kein Zähler der angefangenen Prüfungen. Externe Verbindungen waren beim Quellenprüfer durch einen lokalen Prozessfilter gesperrt.

### Vertragsgrenzen und Erhalt

Der ENV-Einstieg trifft das Zeilensiegel von allowedPrefixes, der Generator mit Vorbestand die abweichenden Bytes von alloy.yaml, der kalte Generator die fehlende eigene Ausgangsdatei. 273 unterschiedliche Schlüssel vom Typ Name, Pfad und 64 Hexzeichen in docs-runtime-consumer-contracts.mjs Z812–1418 gezählt. Keine Gesamtqualifikation. Vier Overlays und 33 Template-Eingaben separat an den exportierten Funktionen geprüft. Der fehlende prism-agent-Eintrag und die beiden Helperfehler erklären zusätzliche Grenzen. Eine geänderte Fachregel ist dadurch nicht bewiesen.

Vier P1-Gegenproben trennen die erste fehlende Wirkung von Folgefehlern. SDK-Typtext entsteht nicht neu. Beim Loader nur SHA256 über alle acht Originalpfade im temporären Ziel ableiten, kein Repin. Im Capability-Test sind 38 assert-Aufrufstellen hinter der fehlenden Zuordnung unerreicht. Kontrollierte Inventarerzeugung produziert genau zwei Dateien und ersetzt die Zuordnung nicht. Bei Traceability fehlen 22 Eingaben, daneben scheitern die Baselines für Tailscale und Grössenbudget einzeln. Aufrufstellen wurden syntaktisch gezählt, nicht als dynamische Testanzahl.

Im ersten E32-Lauf für Q3/10 stoppen die unveränderten Compiler-Assertions vor dem Archivimport. Im verketteten Lauf bleiben Erstschreiben, Wiederholung gegen dasselbe Ziel und fehlender Grant unerreicht. Der getrennte Direktvergleich des Hauptprüfers verwendet dieselben Importfälle. Separat prüft der Reader-Fall die Unterbrechung vor Publikation. Die reine Anzeigeprobe nutzt in einem Node-Prozess eine Eventfamilienliste ohne Einträge mit Adapter sample/a, einen CLI-Graphen für x.mjs und den Zweckprüfer mit leerer bzw. vollständiger Auswahl aus sourcePins. Das Weglassen eines Observers verdeckt den Adapter. Der CLI-Renderer zeigt eine reine Syntaxprüfung wie einen Start. Die Zweckprüfung stoppt am gemeinsamen Dateipin.

Phase 5 braucht den Abgleich externer PR13- und AP08-Aufrufer, den tatsächlichen Image-Pin und den Übertrag auf historische Fremdarchive. Die offenen Kriterien K06/K12 bei Q3-R14 und K09 bei Q3-R17 bleiben erhalten. Phase 6 sollte Annotationen, getrennte Negativkontrollen, Routen und Digestprüfung bewahren. J27, L20 und L27 nur nach nachgewiesener Leserparität und mit archivierter Rückkehrbasis beurteilen. Für L21 die Folgen fremder und eigener Drift je Operation getrennt testen. Keine Entfernung oder Architekturentscheidung.

### Vollständiger Reader nach dem Abbruch

Mit `NODE_OPTIONS=--max-old-space-size=745` und demselben lokalen Browser lief `npm run docs:build` innerhalb des 320-s-Fensters durch. Das Manifest trägt SHA256 `6075fbe865a82127dbd7ac9e91486d998a853b41c8c2bdc723a4ca3de455a70d`. Der Buildbericht meldet den lokalen Commit und dirty=false. Das Diagrammmanifest enthält 28 Diagramme. Gegen die aus docs rekursiv abgeleiteten 213 Markdownpfade fehlt kein kanonisches HTML-Ziel. Der unveränderte Artefaktprüfer bestätigt 235 HTML, 58’669 lokale Links und 350 Digests.

Der vollständige Quellenprüfer endete zweimal an derselben Offline-Grenze in source-links.mjs Z45 mit fetch failed / EPERM. Vor Wiederholung war der Manifestdigest unverändert. Die erste gemeldete Ausnahme nennt kein einzelnes Ziel. Die sortierte Reihenfolge aus check-source-links.mjs Z27–35 und die acht Leser begrenzen die Reichweite. Nach 14 Einträgen ohne GitHub-Quellobjekt liegen auf Plätzen 15–22 acht BerriAI/litellm-Links zu vier externen Objekten. Kein Abruf kann die lokale Sperre passieren. Mindestens 21’038 Einträge ab Platz 23 bleiben unerreicht. Exakte Reihenfolge der acht Fehler ist unbekannt. Für keines der 20’999 GitHub-Ziele liegt aus diesen beiden Läufen eine Objektbestätigung vor.

Separat zweimal alle gerenderten href mit parse5 in ein Set aufnehmen und wie im Prüfer sortieren. `githubSourceTarget` auf jedes Ziel anwenden und Fehler einzeln zählen. 21’060 eindeutige HTTP(S)-Ziele, davon 61 ausserhalb der GitHub-Quellregel, 20’996 syntaktisch gültig und 3 mit Tags an Position 80, 95 und 96. 20’691 syntaktisch gültige Ziele gehören zum eigenen Repository. Syntax ist kein Beleg für Inhalt oder Zustellung.

Nach der positiven Suche über alle 213 kanonischen Seiten und 12 Fragen wurde nur das Manifest des vollständigen Readers auf pageCount 0 und outputs [] gesetzt. Die Dateien blieben liegen. `node scripts/docs-reader/check-artifact.mjs` akzeptierte 0 Seiten, 0 HTML, 0 Links und 0 Digests. Ohne weitere Änderung meldete `node scripts/docs-reader/check-search.mjs` an Z14 erwartungsgemäss `213 !== 0` mit Exit 1. Diese unabhängige Prüfung läuft im ausgewerteten Workflow nicht mit. Daher lässt sich die Lücke bereits am vollständigen Artefakt nachweisen. Der lokale Test sagt nichts über einen tatsächlich erfolgten Upload aus.

Nach dem Eingriff erzeugte `npm run docs:build` bei 745 MiB innerhalb der 300-s-Frist das vollständige Artefakt erneut. Der Zwischenstand mit Digest `ee8a09629e246f61bab71aa33b2ce6b2b2b0794e69b66bdc7b08105cc64a792b` enthielt bereits alle 213 kanonischen Seiten, aber erst 267 Einträge. renderer.mjs Z177–182 schreibt das Manifest vor dem Ergänzen der kopierten Assets und Redirects. redirects.mjs Z69–85 schreibt es ein zweites Mal. Der Enddigest entspricht dem ersten vollständigen Lauf. Unabhängig wurden die Dateilängen und SHA256 aller 350 Pfade mit Python hashlib sowie die Menge aller 213 aus docs abgeleiteten HTML-Pfade verglichen. Kein Ziel fehlte. Das Vorhandensein der Manifestdatei allein taugt somit nicht als Fertigmeldung.

Im anschliessenden Wiederholungslauf bestätigten der Artefaktprüfer und der unabhängige Suchprüfer erneut 235 HTML, 58’669 lokale Links, 350 Digests, 213 kanonische Routen und alle 12 Fragen.

### Zusatzkontrollen an der unveränderten CLI

Der erste, kontrolliert unvollständige E31-Testbaum hatte keinen HEAD. Für die Anschlussprobe wurde das lokale Originalprojekt mit sauberem Git-Commit aus der Compilerfixture verwendet. Adapterliste leer. Ein erster schreibbeschränkter Lauf ohne Messpunkt lieferte bei leerem --compile nur eine Zugriffsdiagnose und zweimal Status null für --recover und --signal. Daraus allein folgt keine Zustandsänderung.

Ein externer Beobachter beendete im Folgelauf den Kindprozess unmittelbar **vor** dem mkdir von state/runs, sobald der Stack withRunMutationLock enthielt. Leeres --compile und leeres --signal erreichten diesen Punkt. Für --recover blieb der Kindstatus zunächst null. Die isolierte Wiederholung mit gleicher Frist und neuer lokaler Fixture erreichte ebenfalls genau diesen Punkt. Damit ist der irrtümliche Weg in den Startcode bis zur Schreibgrenze belegt. Keine Stufe wurde ausgeführt. Der Marker 41 ist ein Messwert des Beobachters. Bei allen drei Varianten blieben Laufverzeichnis und Ausgabedatei aus. Zur Reproduktion für t08recover.mts in der separaten Messhilfe t08boundary.mts nur die Schleifenliste auf ['--recover'] begrenzen. Die übrigen Bedingungen einschliesslich der 30-s-Kindfrist blieben identisch.

Für Q3/10 löste die Hauptprüfung den früheren Abbruch durch eine unabhängige Wiederholung in einer zweiten lokalen D-Kopie auf. `TMPDIR=/tmp timeout 180 node tests/verification/contracts/check-project-compiler.mts` bestätigte beide Module, Import und Quell-CLI mit Exit 0 bei null ausgeführten Stufen. Die unveränderten Negativtests verlangen EEXIST ohne Überschreibung sowie keine Ausgabe bei entzogenem Grant. Ein separater Beobachter beendete den Schreiber nach dem ersten writeFileSync mit 41, noch vor der Erfolgsmeldung. Vor dem zweiten Aufruf war das Dokument lesbar und die Run-ID korrekt. Der unveränderte Zweitimport lieferte EEXIST und liess die 10’381 Zeichen bytegleich. Die andere Grenze Q3-R12 zur Berechtigung am Agenten bleibt separat offen. Die ursprünglichen blockierten Läufe bleiben als solche im Protokoll. Ein weiterer unabhängiger Lauf von `TMPDIR=/tmp NODE_OPTIONS=--max-old-space-size=745 timeout 180 npm run docs:test` bestätigte ebenfalls alle zwölf Dokumentationstests.

## Übergabe der Prüfgrenzen

| Fall | PASS | FINDING | BLOCKED | Gesamt |
|---|---:|---:|---:|---:|
| E30 | 17 | 11 | 7 | 35 |
| E31 | 59 | 51 | 7 | 117 |
| E32 | 19 | 29 | 14 | 62 |
| Alle | 95 | 91 | 28 | 214 |

Die Tabelle zählt geprüfte Grenzen. Die 28 BLOCKED-Zeilen enthalten auch einzelne abgebrochene Erstversuche mit späterer erfolgreicher Kontrolle. Abgleich.csv verwendet je Schlüssel FINDING vor BLOCKED vor PASS. Weder die Zeilenzahl noch die Zahl der Belege ist eine Zahl unabhängiger Fehler. Geteilte Versuche werden über Varianten und die oben genannten Ausführungen identifiziert. Die Spalten zu Starts und Enden beziehen sich bei E30 auf die Gesamtkette, bei E31 auf Pipelineversuche und bei E32 auf lokale Prüfprozesse. Keine Addition über diese Ebenen.

Alle 62 D-Einträge aus Uebergaben.csv sind mit AC, Hauptbeleg, Quelle, Vertrag und Anschluss in Belege.csv verbunden. Gegenüber den 744 bisherigen Einzelurteilen ergeben sich 439 PASS, 229 FINDING, 62 N/A und 14 BLOCKED als Ausgangsbestand. Keine Umwertung zentraler Register. Die folgenden Grenzen sind bei der Übernahme gesondert zu prüfen.

| Offene Kriterien aus Phase 3 | Anschluss für Phase 5 |
|---|---|
| Q5-E20, Q5-O06 jeweils K06 | Cursorfortsetzung und zweites Mischinventar lokal geprüft. Prozessabbruch quer über beide Speicher mit identischer Ursprungssicht bleibt offen. |
| Q2-B03 K09, Q2-B43 K09/K10 | Grace-Frist und Prozessende unter Last, ausgewählter Provider und Versionsgleichheit im Zielimage. |
| Q2-F20 K08, Q3-P24 K08/K11, Q6-R15 K08 | SDK-Bindung bestätigt nur die Eingabe. Rolleninstallation und Verweigerung nach Rechteentzug am Empfänger mit isoliertem Gateway messen. |
| Q4-R15 K06/K08 | Vorbefülltes Archiv, Eigentümer nach Rückweg und Start aus dem gepinnten Image nachweisen. |
| Q3-R14 K06/K12, Q3-R17 K09 | Kalten Generator mit getrennten Quellen und erhaltenem Ausgangspin prüfen. Aufwand und Ursache je eigener und fremder Änderung messen. |

Für Phase 6 würde ich drei Abnahmen priorisieren. Erstens muss die Analyse ohne validierte Eingabe, Sollmenge und passenden Cursor Unsicherheit anzeigen. Zweitens müssen widersprüchliche Eingaben vor dem ersten Schreibversuch scheitern und Abbrüche eindeutig erkennbar sein. Drittens muss die Veröffentlichung ihre erwarteten Seiten, Quellen und Operationen unabhängig von der erzeugten Liste prüfen. Keine Vorentscheidung über Entfall oder Ersatz.


## Unabhängige Empfängerprobe

**E31, Erwartung vor Codeprüfung.** D, README.md:5,13–16 plus sechs weitere Seiten. Über docs/understand/request-to-result.md:10 und request-state-recovery.md:499–529 zurück zum Operator-Handbuch docs/use/README.md:26,34 und docs/use/operate.md:126–184,258–281,439–448,797–816. Für F1 S1 sollen A(2)=4 und A(x)=Eingabefehler, B(ab)=AB, anschliessend C=4-AB gelten. Nova orchestriert und Buster prüft. Erwarteter Projekteinstieg `npm run pipeline -- --platform P --project F1` erst bei sauberer Basis und gültigen Eingaben. Status aus `--platform P --audit ID`, bis zur Klärung anhalten, kein CLI-Cancel, Prozessende beweist keinen Abbruch. Design bleibt offen. Auch docs/reference/cli.md und docs/use/prism-studio.md ergeben per `grep -iE -- '--design|--prism'` keinen belegten Schalter. Keinen Default erfinden. Keine Ausführung des Auftrags.

**E31, Rückweg und positive Funktion QA31-Design.** Ein siebter zusätzlicher Text, docs/use/plugins.md:145, nennt `requiresDesign`. Der erste Fehlgriff wäre, daraus eine CLI-Option oder einen impliziten Default zu machen. Das Pflichtfeld der Stufe steht in skills/nova/plugins/prism-design/schemas/input.schema.json:1. Die unveränderte Probe `timeout 12s node skills/nova/plugins/prism-design/tests/live-function.test.ts` bestätigt an src/stage.ts:11 mit explizitem false ohne Kontext genau passed und leere Artefakte (Exit 0, mocks 0). Dies belegt weder die Registrierung bei F1 noch den Zweig true. Rückwärts folgt der Run-Leser in skills/nova/core/cli.ts:49–54 über project/cli.ts:14–30, pipeline.ts:9–14 bis package.json:42. Das Projekt weist fremde Optionen zurück, Core übernimmt Name-Wert-Paare und gibt nur bekannte Felder weiter. Keine Cancel-Route. Vor Audit zuerst die Rohkopie nach docs/use/operate.md:301–319 sichern.

**E30, QA30-Root und QA30-Read.** Gegen die D-Datei skills/nova/core/execution/run-root.ts:62–75 bestätigte ein externer Node-Observer acht Assertions. Erst kein Verzeichnis → v2, dann runs/qa_31 ohne Log → LEGACY_UNVERIFIED, mit fremder ID qa_31 → v2, mit passender ID qa:31 → Altpfad. Scan mit 1 Byte Limit bricht ab, danach ohne Limit wieder Altpfad. Leeres v2-Verzeichnis gewinnt, nach dessen Entfernung wieder Altpfad. Das sind Pfadentscheidungen vor der Journalverifikation. Ein erster Versuch scheiterte am vollen temporären Dateisystem und der zweite am relativen Sollpfad im Observer. Frischer absoluter Testpfad, unveränderte Produktdatei.

Separat fünf Assertions an skills/nova/core/telemetry/audit.ts:15–27 und state/journal.ts:30–40,59–77,183–185. Erst AUDIT_JOURNAL_MISSING, dann drei synthetische FileJournal.appendSequenced mit identischem Zeitstempel und leeren Nutzdaten. QA run.started, QB run.failed, QA run.resumed. Der Leser für QA zeigt Sequenzen 1 und 3, QC ergibt AUDIT_RUN_MISSING. Zwei angehängte unvollständige Bytes werden beim Wiederöffnen entfernt (955 → 953), Projektion und Datei entsprechen wieder der Kontrolle. Damit ist der in der Anleitung beschriebene Schreibeffekt bestätigt. Kein Schluss auf einen definierten ACP-Auftrag oder auf die Ausführung der Wiederaufnahme. tests/fixtures/clawdeck/README.md:6–13 verlangt eine andere, manifestgebundene Identität, die aus einem Journal allein nicht folgt.

**E32, QA32-Digest.** Vom lokalen Leser scripts/docs-reader/check-artifact.mjs:13–27,45–59 zurück zu build.mjs:54–83. Der Builder verwendet HEAD und weist die Reichweite im Buildbericht aus. check-source-links.mjs:14–36 ist ein eigener Leser. Gegenprobe mit einem synthetischen kubeclaw-reader-artifact.v1, pageCount 1, outputs mit Pfad index.html, Länge und SHA-256 des Inhalts `<p id="A"><a href="#A">A</a></p>`. `timeout 10s node scripts/docs-reader/check-artifact.mjs "$dir"` bestätigt eine Seite, einen Link und einen Digest. Gleich langer Austausch #A → #B bei festem Manifest endet mit Exit 1 und Output digest changed vor der Fragmentprüfung. Wiederherstellung der Bytes ergibt dieselben drei Zähler und Exit 0. Das sichert den deklarierten Eintrag, keine Vollständigkeit des Manifests.

Die folgenden Observer liefen mit Node 24.24.0 unter `timeout 10s node root-probe.mjs` und `TMPDIR=$PWD timeout 12s node read.mjs`. Für die Reproduktion aus D den relativen Importpräfix `../fault/D/` der zweiten Probe auf `./` beziehen. Sämtliche Testobjekte wurden entfernt, keine Pipeline oder externen Dienste gestartet.

```js
import {runRoot} from './skills/nova/core/execution/run-root.ts'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const dir=fs.mkdtempSync(process.cwd()+'/t08qa-'), id='qa:31', legacy=dir+'/runs/qa_31', read=()=>runRoot(dir,id)
try{
const canonical=read()
assert.match(canonical,/v2-[0-9a-f]{64}$/)
fs.mkdirSync(legacy,{recursive:true})
assert.throws(read,/PIPELINE_RUN_ID_LEGACY_UNVERIFIED/)
const write=runId=>fs.writeFileSync(legacy+'/events.jsonl',JSON.stringify({entry:{identity:{runId}}})+'\n')
write('qa_31'); assert.equal(read(),canonical)
write(id);assert.equal(read(),legacy)
assert.throws(()=>runRoot(dir,id,{maximumLegacyBytes:1}),/LEGACY_SCAN_BYTE_LIMIT/)
assert.equal(read(),legacy)
fs.mkdirSync(canonical);assert.equal(read(),canonical)
fs.rmdirSync(canonical);assert.equal(read(),legacy)
console.log('8/8')
}finally{fs.rmSync(dir,{recursive:true})}

```

```js
import {FileJournal} from '../fault/D/skills/nova/core/state/journal.ts'
import {readPipelineAudit} from '../fault/D/skills/nova/core/telemetry/audit.ts'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const dir=fs.mkdtempSync(process.cwd()+'/t08qa-'), file=dir+'/events.jsonl', read=()=>readPipelineAudit(dir,'QA')
try{
assert.throws(read,/AUDIT_JOURNAL_MISSING/)
const j=new FileJournal(file)
for(const [runId,type] of [['QA','run.started'],['QB','run.failed'],['QA','run.resumed']])j.appendSequenced(sequence=>({eventId:'eid'+sequence,identity:{runId},sequence,type,payload:{},occurredAt:'2027-01-02T00:00:00Z',causationId:'cid'}))
const bytes=fs.readFileSync(file), a=read()
assert.deepEqual(a.events.map(e=>e.sequence),[1,3])
assert.throws(()=>readPipelineAudit(dir,'QC'),/AUDIT_RUN_MISSING/)
fs.appendFileSync(file,'{"')
assert.deepEqual(read(),a)
assert.deepEqual(fs.readFileSync(file),bytes)
console.log(bytes.length, a.events.map(e=>e.type),a.digest)
}finally{fs.rmSync(dir,{recursive:true})}

```


## Reproduktion der ergänzenden Beobachter

Die folgenden Dateien sind isolierte Messhilfen. Nur in einer frischen Wegwerfkopie des angegebenen Produktstands mit den zugehörigen lokalen Workspace-Paketen benutzen. Sie setzen Linux, Node 24.24.0 und Git voraus. Die beiden ersten Dateien liegen neben dem Produktverzeichnis D. Die absolute Pfadabbildung im lokalen Ops-Test folgt nova-control.test.mjs Z34–43. Es wird kein Pod angesprochen. Der Abbruchcode 41 gehört dem Beobachter. Die übrigen Hilfen unter D/tests/verification/contracts anlegen, ohne die Originaltests anzupassen. Der jeweilige Vorspann besteht aus den angegebenen Zeilen der dortigen Originaldatei einschliesslich beider Enden. Alle Zeitangaben sind Beobachtungsgrenzen, keine Aussagen über Garantien im Betrieb.

### chain.mjs

timeout 130 node chain.mjs

```ts
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {spawnSync} from 'node:child_process'
import {budgetFixture} from './D/tests/verification/reliability/repair-budget-fixture.mjs'
import {runPipelineV2,resumePipelineV2,readPipelineAudit} from './D/skills/nova/core/src/index.ts'
import {runRoot} from './D/skills/nova/core/execution/run-root.ts'
import {callNova} from './D/tools/ops-mcp/src/nova.mjs'
import {renderStatus} from './D/scripts/docs-status.mjs'
import assert from 'node:assert/strict'
process.chdir('D')
const base=fs.mkdtempSync('/tmp/t08-'),run='ops-test-t08',root=base+'/'+run
const put=(file,v)=>fs.writeFileSync(root+'/'+file,JSON.stringify(v))
const hash=s=>createHash('sha256').update(s).digest('hex')
const pod={metadata:{namespace:'kubeclaw',name:'agent-nova-abc-xyz',labels:{'app.kubernetes.io/instance':'agent-nova','app.kubernetes.io/name':'kubeclaw'},ownerReferences:[{controller:true,kind:'ReplicaSet',name:'agent-nova-abc'}]},status:{conditions:[{type:'Ready',status:'True'}]}}
try {
 fs.mkdirSync(root)
 const f=budgetFixture(root,{lint:[1,2,3]}),path=runRoot(f.platform.storageRoot,run)
 const read=()=>readPipelineAudit(path,run)
 const approved={run}
 function bind(name,v){put(name,v);approved[name]=hash(JSON.stringify(v));put('approved.json',approved)}
 bind('platform.json',f.platform);bind('pipeline.json',f.definition)
 const op=(action,patch='',override)=>callNova({action,run},async()=>({items:[pod]}),async({command})=>{
  const code=command[3].replaceAll('/home/node/.openclaw/workspace/ops-tests',base).replaceAll('/app/skills/pipeline.ts',process.cwd()+'/skills/nova/core/src/index.ts')
  const r=spawnSync(process.execPath,['--input-type=module','--eval',patch+code,'--',action,run],{encoding:'utf8',timeout:10000})
  if(r.status!==0)throw Error('child '+r.status+' '+r.stderr.slice(-300))
  return {exitCode:r.status,stdout:override?JSON.stringify(override(JSON.parse(r.stdout))):r.stdout}
 })
 console.log(await op('status'))
 put('pipeline.json',{});console.log('changed',await op('status'));put('pipeline.json',f.definition)
 const paused=await runPipelineV2(f.platform,f.definition,run),w=paused.stages.get('lint').wait
 console.log(paused.status,read().events.length)
 const signal={schemaVersion:'resume-signal.v2',signalId:'signal:t08',idempotencyKey:'key:t08',waitId:w.waitId,signalType:w.signalType,issuer:w.authorizedIssuer,issuedAt:new Date().toISOString(),payload:{repairAuthorization:{pendingDigest:w.request.repairAuthorization.digest,reason:'Reviewed local fixture'}}}
 bind('signal.json',signal);put('ops-state.json',{state:'waiting'})
 const pre=read(),claim='.claim-'+hash(w.waitId)
 // Observe immediately after the real mkdir, before any worker can be launched.
 const patch="const mk=fs.mkdirSync;fs.mkdirSync=(p,...a)=>{if(!p.endsWith('/"+claim+"'))throw Error();mk(p,...a);process.exit(41)};Object.defineProperty(process,'execPath',{value:'/dev/null/t08'})\n"
 await assert.rejects(op('resume',patch),/child 41/)
 assert(fs.existsSync(root+'/'+claim))
 console.log('postclaim',await op('status'))
 for(let i=0;i<4;i++)console.log('retry',await op('resume'))
 assert.equal(pre.digest,read().digest)
 const invalid=structuredClone(signal);invalid.payload.repairAuthorization.pendingDigest='sha256:'+'0'.repeat(64)
 await assert.rejects(resumePipelineV2(f.platform,f.definition,run,invalid),/REPAIR_AUTHORIZATION_INVALID/)
 assert.equal(pre.digest,read().digest)
 const end=await resumePipelineV2(f.platform,f.definition,run,signal)
 console.log(end.status,[...end.stages].map(([n,s])=>[n,s.attemptsUsed]))
 const a=read()
 console.log(a.digest,a.events.length,Object.fromEntries([...new Set(a.events.map(e=>e.type))].map(k=>[k,a.events.filter(e=>e.type===k).length])),Object.keys(a.events[0].payload.runIdentity))
 await assert.rejects(resumePipelineV2(f.platform,f.definition,run,signal),/WAIT_RUN_TERMINAL|WAIT_UNKNOWN_OR_STALE/)
 assert.equal(read().digest,a.digest)
 const cli=()=>{const r=spawnSync(process.execPath,['skills/nova/core/cli.ts','--platform',root+'/platform.json','--audit',run],{timeout:15000,encoding:'utf8'});assert.equal(r.status,0,r.stderr);return JSON.parse(r.stdout)}
 assert.equal(cli().digest,a.digest)
 const legacy=root+'/state/runs/'+run
 fs.renameSync(path,legacy);assert.equal(cli().digest,a.digest)
 fs.cpSync(legacy,path,{recursive:true});assert.equal(cli().digest,a.digest)
 console.log('legacy=v2',a.events.at(-1).type)
 put('ops-state.json',{state:end.status})
 fs.mkdirSync(root+'/telemetry/records',{recursive:true})
 const records=a.events.map(({sourceRecordHash,...event})=>({stream:'telemetry/plugin-events',owner:run,payload:{schemaVersion:'telemetry-envelope.v2',event}}))
 const save=records=>put('telemetry/records/store.json',{records})
 save(records);console.log('status',await op('status'),'ok',await op('evidence'))
 save(records.filter(r=>r.payload.event.type!=='run.resumed'));console.log('gap',await op('evidence'))
 save(records);console.log('lost',await op('evidence','',({state})=>({state})))
 for(const evidence of [{},{source:0,observed:0,missing:0,unexpected:0,duplicates:0,changed:0}])try{console.log(await op('evidence','',({state})=>({state,evidence})))}catch(e){console.log(e.message)}
 console.log('reread',await op('evidence'))
 for(const state of ['resuming','running']){put('ops-state.json',{state,at:Date.now()});console.log(state,await op('stop'),fs.existsSync(root+'/stop.request'))}
 const issues=JSON.parse(fs.readFileSync('scripts/docs-reader/data/open-issues.json'))
 const same=renderStatus(issues);assert.equal(same,fs.readFileSync('docs/status/open-issues.md','utf8'))
 issues.issues[0].title+=' T08';assert.notEqual(same,renderStatus(issues))
 issues.issues[1].id=issues.issues[0].id;assert.throws(()=>renderStatus(issues),/Duplicate issue/)
 console.log('status checks',issues.issues.length)
}finally{fs.rmSync(base,{recursive:true,force:true})}

```

### view.mjs

timeout 80 node view.mjs

```ts
import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
import {FileDurableRecordStore} from './D/skills/common/plugin-runtime/foundation/observability/durable-records.ts'
import {remotePlanJobId} from './D/contracts/pipeline-test-gate/v1/src/index.ts'
import {runDirectory} from './D/skills/buster/engine/test-gates/run-records.ts'
import {Inventory,digest} from './D/scripts/observability-retirement/files.mjs'
import {inspectJobs} from './D/scripts/observability-retirement/stores.mjs'
const dir=fs.mkdtempSync('/tmp/t08-view-')
try{
 const root=dir+'/old',rt=dir+'/runtime',runId='t08'
 const mk=p=>fs.mkdirSync(p,{recursive:true})
 mk(rt)
 async function job(target,k,state){
  const jobId=remotePlanJobId(k),requestDigest=digest(k)
  mk(runDirectory(rt,jobId))
  await new FileDurableRecordStore(target,{maximumRecords:10,maximumBytes:1e6,maximumRecordBytes:1e5}).append('buster-plan-jobs',k,{schemaVersion:'buster-plan-job-record.v1',job:{jobId,requestDigest,idempotencyKey:k,plan:{runId}},status:{jobId,requestDigest,state}})
  return JSON.parse(fs.readFileSync(target+'/records/store.json')).records[0]
 }
 const inspect=()=>{let i=new Inventory();i.root(root,'jobs');console.log(inspectJobs(i,root,rt,runId).jobs.map(x=>x.state),i.blockers.map(x=>x.code))}
 await job(root,'old','uncertain');inspect()
 const r=await job(dir+'/new','new','completed'),j=r.payload.job,p=runDirectory(root+'/jobs',j.jobId)
 mk(p);fs.writeFileSync(p+'/run.ndjson',JSON.stringify({...r.payload.status,status:r.payload.status,committedAt:new Date().toISOString()})+'\n'+JSON.stringify(r)+'\n')
 inspect();inspect()
 fs.writeFileSync(dir+'/p',JSON.stringify({storageRoot:dir,adapters:{'kubeclaw.artifact-store:artifact-store':{artifactRoot:dir+'/empty'}}}))
 for(const [id,age] of [['t08',0],['other',0],['other',360000],['t08',0]]){
 fs.writeFileSync(dir+'/h',JSON.stringify({runId:id,updatedAt:new Date(Date.now()-age).toISOString(),processAlive:true}))
 const q=spawnSync(process.execPath,['D/scripts/repository-review-status.mjs','--platform',dir+'/p','--run-id',runId,'--heartbeat',dir+'/h','--stale-after-seconds','120'],{encoding:'utf8',timeout:5000})
 if(q.status)throw Error(q.stderr)
 console.log(id,age,JSON.parse(q.stdout).liveness)
 }
}finally{fs.rmSync(dir,{recursive:true,force:true})}

```

### t08.mts

Z1–138 aus check-pipeline-observability-nova-reconciliation.mts voranstellen. timeout 150 node D/tests/verification/contracts/t08.mts

```ts
  const {buildClawDeckObservationView:view}=await import('../../../skills/common/plugin-runtime/foundation/observability/clawdeck-view.ts')
  const load=async(requiredClosures=closures,fromCursor=1)=>{
   const a=await view({pipelineRunId:'run:scale',fromCursor,requiredClosures,admissionStore:admission,attemptStore:store})
   console.log(a.completeness.state,a.attempts.length,a.rawRecords.length,a.nextCursor,a.rawRecords.filter(x=>a.attempts.some(t=>t.attemptId===x.record.correlation.attemptId&&t.claimGeneration===x.record.correlation.claimGeneration&&t.result.resultDigest===x.record.payload.resultDigest)).length)
   return a.nextCursor
  }
  await load([]);await load()
  for(const n of order.slice(0,10))await store.resumeCompletion('run:scale','attempt:'+n,1,admission)
  const next=await load()
  const {canonicalJson}=await import('../../../contracts/pipeline-observability/v1/src/index.ts')
  const {recordDigest,...old}=(await admission.admittedRecords())[0].record
  const other={...old,producer:{...old.producer,producerId:'other'},recordId:'other',correlation:{...old.correlation,pipelineRunId:'other'}}
  await admission.admit(canonicalJson({...other,recordDigest:producerRecordDigest(other)}))
  for(const n of order)await store.resumeCompletion('run:scale','attempt:'+n,1,admission)
  await load(closures,next);await load()
}finally{fs.rmSync(root,{recursive:true,force:true})}

```

### t08race.mts

Wie t08.mts, neuer temporärer Speicher. timeout 130 node D/tests/verification/contracts/t08race.mts

```ts
  const {buildClawDeckObservationView:view}=await import('../../../skills/common/plugin-runtime/foundation/observability/clawdeck-view.ts')
  const opts={pipelineRunId:'run:scale',requiredClosures:closures,admissionStore:admission,attemptStore:store}
  for(const n of order.slice(0,-1))await store.resumeCompletion('run:scale','attempt:'+n,1,admission)
  const orig=store.evaluateCompleteness.bind(store),tail=admission.admittedTailSnapshot.bind(admission)
  let release
  const pause=new Promise<void>(r=>release=r)
  admission.admittedTailSnapshot=async(...args)=>{const a=await tail(...args);release();return a}
  store.evaluateCompleteness=async(...args)=>{await pause;await store.resumeCompletion('run:scale','attempt:10',1,admission);return orig(...args)}
  const first=await view(opts)
  store.evaluateCompleteness=orig
  admission.admittedTailSnapshot=tail
  for(const x of [first,await view({...opts,fromCursor:first.nextCursor}),await view(opts)])console.log(x.completeness.state,x.rawRecords.length,x.attempts.length,x.closureIds.length,x.nextCursor)
}finally{fs.rmSync(root,{recursive:true,force:true})}

```

### t08probe.mts

Aus check-project-compiler.mts Z1–81 und 132–174 voranstellen. Aus D mit `TMPDIR=/tmp timeout 100 node tests/verification/contracts/t08probe.mts` aufrufen.

```ts
  for(let n=0;n<2;n++){const r=launch();console.log(n,r.status,r.stderr.slice(0,300),r.stdout.slice(0,120),fs.existsSync(output),fs.existsSync(platform.storageRoot))}
}finally{fs.rmSync(temporary,{recursive:true,force:true})}

```

### t08import.mts

Aus check-project-compiler.mts Z1–81 und 132–173 voranstellen. Aus D mit `TMPDIR=/tmp timeout 150 node tests/verification/contracts/t08import.mts` aufrufen.

```ts
  await checkLegacyProjectImport({project,platformFile,temporary,runtime,compilerFile})
  console.log('legacy checked')
}finally{fs.rmSync(temporary,{recursive:true,force:true})}

```

### t08crash.mts

Aus check-project-compiler.mts Z1–81 und 132–171 und 173 voranstellen. Zusätzlich aus project-legacy-import-cases.mts Z10–20 und 49–50. Aus D mit `TMPDIR=/tmp timeout 100 node tests/verification/contracts/t08crash.mts` aufrufen.

```ts
 const hook=path.join(temporary,'hook.cjs')
 fs.writeFileSync(hook,"const fs=require('node:fs'),write=fs.writeFileSync;fs.writeFileSync=(p,...args)=>{const v=write(p,...args);if(p===process.argv.at(-1))process.exit(41);return v}")
 const start=(pre:string[])=>spawnSync(process.execPath,[...pre,path.join(runtime,'pipeline.ts'),'--import-legacy',legacyFile,'--authoring',authoringFile,'--platform',platformFile,'--output',output],{cwd:temporary,encoding:'utf8',timeout:30000})
 const first=start(['--require',hook]);assert.equal(first.status,41,first.stderr)
 const saved=fs.readFileSync(output,'utf8');assert.equal(JSON.parse(saved).runId,runId)
 const next=start([]);assert.match(next.stderr,/EEXIST/);assert.equal(fs.readFileSync(output,'utf8'),saved)
 console.log(first.status,next.status,'EEXIST',saved.length,fs.existsSync(platform.storageRoot))
}finally{fs.rmSync(temporary,{recursive:true,force:true})}

```

### t08boundary.mts

Aus check-project-compiler.mts Z1–81 und 132–173 voranstellen. Aus D mit `TMPDIR=/tmp timeout 150 node tests/verification/contracts/t08boundary.mts` aufrufen.

```ts
  assert.equal(platform.activeAdapters.length,0)
  const h=path.join(temporary,'hook.cjs')
  fs.writeFileSync(h,"const fs=require('node:fs');const mk=fs.mkdirSync;fs.mkdirSync=(p,...args)=>{if(p==="+JSON.stringify(path.join(platform.storageRoot,'runs'))+"){console.error('T08_STORAGE_REACHED',new Error().stack.includes('withRunMutationLock'));process.exit(41)}return mk(p,...args)}")
  for(const flag of ['--compile','--recover','--signal']){
   const p=spawnSync(process.execPath,['--require',h,'--permission','--allow-fs-read=*','--allow-child-process',path.join(runtime,'pipeline.ts'),'--platform',platformFile,'--project',projectFile,flag,''],{cwd:temporary,encoding:'utf8',timeout:30000,env:{PATH:process.env.PATH,GIT_CEILING_DIRECTORIES:temporary}})
   console.log(flag,p.status,p.stderr.slice(-400),fs.existsSync(output),fs.existsSync(platform.storageRoot))
  }
}finally{fs.rmSync(temporary,{recursive:true,force:true})}

```

