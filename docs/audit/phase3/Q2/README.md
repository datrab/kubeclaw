# Q2 · Implementierung und Abnahme

**Ein Lauf kann trotz unerfüllter Anforderungen erfolgreich enden.** Im isolierten Gegenversuch fehlten api.mjs und ui.mjs. Der Originalprovider startete dreimal Node mit null gefundenen Tests. Beide Modulgates, das kumulative Gate und die Summary bestanden. Die Nova-Schleife emittierte `run.succeeded`. Eine unabhängige Existenzprüfung für api.mjs ergab beim ersten Gate `request_fix`. Das ist ein Gegenbeispiel zur Gleichsetzung von erfolgreichem Lauf und erfüllter Spezifikation. Es ist kein beobachteter produktiver Durchlauf.

[Prüfindex](Index.csv) · [Forge und Echo](Forge.md) · [Buster und Browser](Buster.md) · [Abnahmeprobe](Abnahme.mjs) · [Paketabgleich](Pakete.csv) · [Offene Grenzen](Grenzen.csv) · [Phase 4](Phase4.csv)

## Was genau geprüft wurde

Auditbasis 226fa30102ef3cfbda5de83f013ca83aad1663d9. D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Rekonstruierter lokaler Git-Baum ed0a3973006d3eae9af490a58d2c426bcb603e4b mit abweichenden Commitmetadaten, alle 3’896 Pfade und Blob-IDs gegen inventory.csv gleich. Linux, Node 24.24.0, Git 2.56.1, Python 3. Separat beobachtetes main 09a8fe8d2d75a5148c74cba195b39fff7728d0c5, vier weitere Commits. Alle 39 Ziel-OIDs einzeln an GitHub und 29 Ausgangsobjekte gegen D abgeglichen. Der neue Jobpfad B12 zählt ausschliesslich für diesen Vergleich.

Der eigene Auftrag gibt Q2 frei. Zentrale Register, Produkt, Cluster und Host blieben unverändert. Phase 2 bleibt mit 740 Paketen, 1’068 Einheiten und 8’880 Kriterien massgeblich. Alle 118 Änderungen, 1’147 referenzierten IDs, 137 S7-Optionen, 530 BLOCKED und 238 N/A sind paketweise verknüpft. S6- und S8-Zeilen bleiben über package + criterion der zentralen Kriterien.csv erreichbar. N/A gilt nur mit der Begründung des jeweiligen Originalberichts. Kein automatischer Übertrag auf Q2.

### Prüfsoll und Gegenrichtung

Vorwärts führten die beiden Einstiegsketten vom Projekt und vom HTTP-Diamond zu Registrierung, Auftrag, Workspace, Review, Provider, Import, Entscheidung und Publikation. Als zusätzliche Einstiege dienten Repository-Review, CLI, Prüfskripte, optionales Delivery-Lint und Prism. Die 68 Phase-1-Registrierungseinträge wurden nach Manifest, Oberfläche und ID an D abgeglichen, die 297 Releaseanker nach Blob-ID. Alle 62 Befehlsstellen sind im angegebenen Dokument noch auffindbar. Die 29 verschiedenen dort aufgeführten Skriptnamen fehlen in D im Root-scripts-Objekt. Beispiel docs/extend/developer-handbook.md:1097. Q6 klärt die Dokumentation. Daraus folgt keine Stilllegung eines Providers.

Rückwärts begann die Prüfung bei run.succeeded, Manifestleser, verlangtem Coverage-Status, Belegquittung, Demo, Browserbericht und Matrix-PASS. Das führte zu weiteren Grenzen wie dem Schreiber ohne Bytevergleich G12, dem modellfreien Leser G13, den Altständen F10 und unterschiedlichen Manifestversionen G11. B42 ist die zusätzliche unabhängige Rückverfolgung ohne Ursprungsbefund. Die QA prüfte zusätzlich die gespeicherte Ausgabe vom Demo-Leser aus. Das Phase-1-Datenflussbild erklärt, warum ein Telemetrieereignis allein keine Abnahme ist. Die Phase-2-Deltas zu Fixture und Resume wurden in B01, B10, G21 und im gesonderten Jobvergleich berücksichtigt.

[Pakete.csv](Pakete.csv) erfasst 106 Pakete als Anker, 161 als Kontext und 473 als Abgrenzung. Die Dateinamen im Kontext dienen als Einstieg ins jeweilige Paket. Dessen vollständige Pfadmenge und Einzelurteile liegen im zentralen Inventar und Bericht. Nicht jeder Kontextpfad ist ein aktiver Aufrufer. Historische Renderings dienen etwa der Rückkehrprüfung durch Q4. [Vorgaenge.csv](Vorgaenge.csv) umfasst auch Vorgänge ohne primäre Kriterienzuordnung. Ein Q-Verweis ohne führende Null bezeichnet die Zuständigkeit eines anderen Prüfbereichs. Dessen fachliches Urteil bleibt offen.

| Teilprüfung | Protokolle | PASS | FINDING | BLOCKED |
|---|---:|---:|---:|---:|
| [Forge](Forge.json) und [Testkontrollen](Forge-Tests.json) | 22 | 0 | 20 | 2 |
| [Buster](Buster.json) und [Kriterien](Buster-K.json) | 47 | 3 | 42 | 2 |
| [Gate](Gate.json), [Lint und Tests](Lint-Tests.json), [Abgleich](Abgleich.json) | 38 | 6 | 32 | 0 |
| Gesamt | 107 | 9 | 94 | 4 |

Die 107 Protokolle verweisen auf **100 Hauptbelege**. Die Zahlen sind Prüfungen mit überlappender Wirkung, keine neuen Befund-IDs. K01–K12 ergeben 699 PASS, 498 FINDING, 66 BLOCKED und 21 N/A. Ein abgegrenztes PASS kann offene Teilfragen ausserhalb der bewiesenen Eigenschaft haben. Die K-Felder in Buster.json zeigen zusätzlich die Phase-2-Endpunkte. Gezählt wird allein Buster-K.json. Die 478 Ankerangaben in der maschinellen Prüfung ergeben 239 verschiedene Paare aus Pfad und OID. Das ist keine neue Datei-Vollprüfung.

* G04 vertieft B14 für v1. V2 sperrt einen korrekt gemeldeten Pflicht-Skip. Bei completed mit outcome skipped ist S2-A03-P009-F01 getrennt zu prüfen. Ein Skip innerhalb des Browsers bleibt nochmals ein anderer Fall.
* G19 liest B17 von der Konsumentenseite. G23 vertieft B18. G20 und G24 unterscheiden Kindbericht und leere Fallmenge im Zusammenhang B19. G13 bestätigt die korrekte Bindungsprüfung innerhalb des Stores. B15 zeigt, wie die Auswahl unterschiedlicher Speicherwurzeln bereits davor scheitern kann.
* F08 und G14 prüfen Auftrag und Budget derselben Reparatur. F13 und G16 klären das Ziel aus B01. Im HTTP-Finalpfad steht das letzte Modul im Graphen. Bei einem Versuch und null Zyklen stoppt der Reducer. Erst geöffnete Budgets zeigen die Fehladressierung. Das Projekt ohne Ziel wirft dagegen bei request_fix vor der Budgetprüfung Q014.
* G38 bestätigt D-115 für den Befehl. B27 prüft den Provider, G02 die fachliche Verwendung seiner Zähleinheit. B32 betrifft das Playwright-Ergebnis, B10 seine Bindung an die konkrete HTTP-Anforderung. Offene externe oder nur einseitig nachweisbare Anschlüsse stehen im Index. Keine Löschfreigabe aus einer erfolglosen Aufrufersuche.

## Drei getrennte Gegenproben

**1. Q2-G02 · api-exists.** In tests/verification/reliability/project-source-fixture.mjs:32–54 fordert der Auftrag die Umsetzung des Moduls. Der echte Präfixtest F01–04 lässt einen lokalen Forge-Ersatz eine Datei schreiben und selbst bestätigen. Die Fixture kürzt den Graphen vor der vollständigen Abnahme. Für die zusätzliche Gegenprobe wurde der vollständige kompilierte Graph ohne die beiden Zieldateien geprüft. Reviews sind in dieser Projektkonfiguration optional und aus. testAgentEnabled wurde explizit auf false gesetzt. Die deterministische Qualitätsprüfung bleibt aktiv.

Die Probe ersetzt vorangehende Stufenerfolge, Forge- und Lint-Artefakte, Transport, Ressourcenhülle, Checkpoint und Speicherdienst kontrolliert. Sie verwendet einen gemeinsamen Git-Stand, reale Node-Prozesse, den D-Provider, decideResult, die Quality-Stage, die Projekt-Summary, ExecutionGraph, applyStageResult und PipelineLoop. Sie durchläuft weder die CLI-Grants noch die vollständige Remote-Verifikation. Der negative Kontrolllauf endet absichtlich beim ersten request_fix. Die Eingaben des ausführbaren Beispiels sind synthetisch und haben keinen Zugriff auf ein Zielsystem.

Ein Fehler liegt hier in der **Aussagekraft der gewählten Prüfung**. Der explizite Modus exit-code darf laut docs/decisions/test-gate.md:1173–1179 genau einen Befehl zählen. Eine erfolgreiche Assertion zu api-exists lässt sich daraus nicht ableiten. Im aktiven CLI-Modus v3 und im alten v2 entsteht ein positives Manifest. Ändert sich nur die finale Anforderung, scheitert der Modulabgleich. Ändern sich beide Policies und die alte Entscheidung bleibt liegen, scheitert deren Policy-Bindung. Eine starke Versionsbindung bewahrt damit auch die Grenzen einer schwachen Testaussage.

**2. Q2-F06 · beta.** Im Echo-Test fordert die Spezifikation 3, der Kandidat liefert 2. Eine simulierte, direkt belegte P1-Verletzung ergibt im echten Gate-Profil passed. Die P0-Kontrolle verlangt zusätzliche Verifikation. Keine Behauptung über die Häufigkeit eines solchen Modellurteils. Echo kann unabhängig prüfen, aber der Auftrag garantiert weder seine Aktivierung noch getrennte effektive Identitäten. Die Summary prüft bei aktiviertem Review die Bindung an das Bundle. Sie entscheidet nicht erneut über jede einzelne Aussage.

**3. Q2-B-HTTP · Identitätswechsel.** Der Auftrag verlangt verschiedene IDs für zwei Anfragen. Ein regulärer Test mit gleicher ID scheitert. Ein übersprungener Fall neben dem grünen Marker kann ohne verlangte Titel bestehen. Bei test.fail besteht selbst mit Titelliste die erwartete Fehlfunktion. Diese Varianten sind kontrollierte Mutationen der Tests. Das D-Original enthält den regulären Fall. Browserdaten und Detailgrenzen siehe Buster.md. Diese drei Gegenproben wurden nicht zu einer vermeintlich beobachteten Live-Kette zusammengesetzt.

## Wiederholung und Nachweisgrenzen

In einer wegwerfbaren D-Kopie mit den aufgelösten Workspace-Abhängigkeiten Abnahme.mjs neben package.json kopieren. Der Prüfcode bleibt im Audit. Betriebssystemvoraussetzungen und verwendete Versionen siehe oben.

```bash
node Abnahme.mjs
node Abnahme.mjs --control
node Abnahme.mjs --v2
node Abnahme.mjs --v2 --control
node --test --test-concurrency=1 tests/verification/reliability/{coverage-*,decisions-and-snapshots,lint-candidate,repair-budget,repair-budget-recovery,review-semantic-summary,delivery-manifest-gate-reference}.test.m*
```

Der erste Bestandslauf wurde bei Ausfall der Umgebung nach vier sichtbaren Erfolgen und einem fehlgeschlagenen Manifesttest unterbrochen. Der vollständige frische Lauf bestand mit 20/20. Keine Addition mit überlappenden Teiltests. Delivery-Lint scheiterte zuerst wegen relativem Import aus dem Root und bestand im Pluginverzeichnis. Dort bestanden auch die drei Repository-Adapter-Suiten. A22-P051 ergänzt F14. Der Aufruf `node --test scripts/tests/repository-review-supervisor-status.test.mjs` bestand in fünf Fällen, darunter ein unlesbarer Artefaktspeicher trotz positivem Terminaljournal und drei erfolglose Endzustände. Die drei Prism-Mappertests bestanden, während der Zusatzfall mit doppelter ID divergiert. Bei G30 erreicht der erfolgreiche Bestand nur die Versionsschranke. Die alten Prüfrezepte G31–33 und G36 bleiben an D tatsächlich defekt.

**L1 · Ausführungsumgebung.** Die echte lokale HTTP-Skipprüfung besteht. Für einen ausführenden Test wurden in einer Wegwerfprobe die Runtime aus coverage-remote.test.mts und die Registry der project-source-fixture kombiniert. Abweichende Registry ergab BUSTER_REMOTE_REGISTRY_SNAPSHOT_MISMATCH. Ohne command.execute-Konfiguration folgte BUSTER_DIRECT_COMMAND_CONFIG_REQUIRED. Mit passender Registry und Direct-Command-Konfiguration nach check-pipeline-phase10-vertical.mts:88–92 scheiterte der Launcher mit TEST_PROVIDER_INITIALIZE_EXITED:70:null. Auch der direkte Launcher meldete open task children: No such file or directory. Nova ergab execution_error und blocked. F22 bestätigt dieselbe technische Grenze. Der isolierte Funktionsversuch G02 ersetzt diesen Lauf nicht. Erneut auf einem kompatiblen isolierten Linux-Runner mit sichtbaren Kindprozessen starten. Kontrollprobe muss den tatsächlichen Test erreichen und den fachlichen Fehler vom Startfehler trennen.

**L2 · Dauerhafte Wirkung.** Lokaler Replay, Vergleich widersprüchlicher Referenzen und simulierte Quittungen beantworten weder externe Besitzerwechsel noch dauerhafte Schreibwirkung. Antwortverlust an den Grenzen P4-04 bis P4-07 injizieren. Vor Wiederholung autoritativen Zustand lesen. Genau eine gebundene Wirkung und bestätigtes Prozessende verlangen. B23 benötigt eine Wegwerfregistry. **L3 · Externe Verbraucher.** Interne Such- und Manifestbelege entscheiden keine externe Nutzung. Aufrufer, laufende Aufträge, Rückkehr und Ersatz je historischer Variante erheben. Bei fehlender Bestätigung weiter VERIFY.

## Entscheidungen für die Folgeprüfung

[Grenzen.csv](Grenzen.csv) verbindet alle 87 P0/P1-Referenzen, 32 P1-Nachweise und sechs bedingten REMOVE mit der jeweils unzulässigen Schlussfolgerung oder Entfernungsschranke. Die übrigen offenen Zellen sind mit Paket und K-Schlüssel in Pakete.csv dem ursprünglichen limit, prerequisite, acceptance und Wiedereinstieg aus phase2/Restfragen.csv zugeordnet. Die 18 D2-Prioritäten bleiben vor Übernahme der Ausführungs- und Identitätsverträge offen. Kein Produktions-, Sicherheits- oder Migrationsurteil. DELIVERY-E2E-001 bleibt offen.

| Beobachtung | Verantwortliche Folgeprüfung | Erlaubte Wiederholung |
|---|---|---|
| Unabhängige Assertion verletzt | Produktverantwortlicher und Forge nach Bestätigung von Soll, Fixture und Test | Betroffene Suite und Integrationen auf neuem Kandidaten |
| Null Fälle, fremder Beleg, erwarteter Fehler oder kaputtes Testprogramm | Buster prüft Test und Nachweis, Nova hält Freigabe zurück | Vorhandenen Report neu auswerten, bei fehlender Ausführung Test wiederholen |
| Launcher, Lease oder Ressourcen fehlen | Betrieb und Runner | Nach Abgleich und mit begrenztem Budget erneut starten |
| Antwort nach Schreibwirkung fehlt | Q5 klärt Besitzer und Quittung | Erst lesen, keine blinde zweite Publikation |
| Geänderte Spezifikation oder needs_nova | Q1 klärt Folgeversion und betroffene Abhängigkeiten | Unveränderte unabhängige Belege nur bei weiterhin gültiger Bindung übernehmen |

**Phase 4** erhält [zehn priorisierte Versuche](Phase4.csv). **Phase 5** klärt den Umgang mit P1-Reviewurteilen, erwarteten Fehlern, expliziten Prozesschecks, v3-Zwischenständen, Altjournalen und externen Lesern. Alle Abgrenzungen bleiben überprüfbar. **Phase 6** erhält Optionen, keine endgültige Architektur.

* Spec Driven Development und J08/J16/J17. Vom messbaren AC zum positiven Pflichtfall und einer absichtlich falschen Umsetzung gehen. Test-ID, Testquellenstand, Plan, erwartete Wirkung und Ergebnis am selben Kandidaten nachweisen. Nur aus dem Produkt erzeugte Erwartungsdaten sind keine unabhängige Kontrolle.
* KISS und YAGNI. Native Entscheidungen und unveränderte Echo-Belege J15 ohne Modell erneut auswerten. Bei fachlicher Änderung neue Prüfung veranlassen. Keine pauschale Einsparung behaupten. Modellaufrufe, Jobs, Versuche, CPU-Zeit, Speichermaximum und Wartezeit getrennt messen.
* DRY und SOLID. Eine versionierte Policy, unabhängige Prüfung ihrer Bindung an jeder Vertrauensgrenze. Forge verantwortet Implementierung und Unit-Belege, Echo den Abgleich am Snapshot, Buster die unabhängige Ausführung und Nova die Freigabe. Gemeinsame Fixtures nur mit festem Besitzer, Generation und nachgewiesenem letztem Leser.
* Für die geplanten separaten Kubernetes Jobs dieselbe AC mit und ohne optionale Reviewrolle prüfen. D belegt keinen vollständigen Jobbetrieb. main wählt den Playwright-Job bei gesetztem Image, Chart standardmässig aus, AX41-Overlay an. Reine URL-Ziele und Deployment-Fixtures sind nicht austauschbar. Erst nach Fallparität, Messung unter Last, bestätigtem Drain, Rückweg und Prüfung externer Verbraucher über den Host-Pool entscheiden.

## Abschlusskontrolle

`python3 -B Pruefen.py` aus diesem Ordner gegen die mitgeführte Auditbasis prüft die Bezüge, K-Zellen, 24 Gebiete und Grenzlisten. Spalten nach Gebiet sind Gesamt, Anker, Kontext und Abgrenzung. Im geprüften Bestand keine fehlenden Pakete, verwaisten IDs, unaufgelösten lokalen Hauptbelege oder unbegründeten Leerzeilen. Die formale Prüfung erfasst die ermittelte Vereinigungsmenge. Globale Doppelzuständigkeiten und extern dynamisch registrierte Verbraucher der Verträge bleiben dem Abgleich mit Q1 und Q3–Q6 vorbehalten. Der Prüfcommit und das unabhängige Urteil werden separat im Schlussprotokoll festgehalten.
