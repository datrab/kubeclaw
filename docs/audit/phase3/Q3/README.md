# Q3 · Module und Altlasten

**Eine neue Stufe mit vorhandenen Fähigkeiten lässt sich ohne neue Verzweigung im Nova-Executor ergänzen.** Die Erweiterung braucht trotzdem eine Rollenauswahl und einen Aufrufer. Soll sie in jedem erzeugten Projekt laufen, muss auch der Projektcompiler die Stufe einplanen. Der grösste Unterschied für unabhängige Bearbeiter liegt zwischen einem weiteren Beitrag zu einem bestehenden Vertrag und einer neuen Art der Registrierung.

Auditbasis 226fa30102ef3cfbda5de83f013ca83aad1663d9 nach dem angenommenen [Phase-2-Abschluss](../../phase2/Abschluss.md), Einzelauftrag für Q3. Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Alle Produktpfade beziehen sich auf D, ausser wo ausdrücklich anders angegeben. Der Vergleich mit main steht unten. Keine Änderungen an Produkt, Cluster, zentralen Registern oder fremden Prüfbereichen. Kein Architekturentscheid, keine Betriebs- oder Löschfreigabe.

## Ergebnis

| Prüfeinheit | PASS | FINDING | BLOCKED | N/A |
|---|---:|---:|---:|---:|
| 95 Übergaben und Variantenvergleiche | 30 | 61 | 4 | 0 |
| 1’140 zugehörige Kriterien | 652 | 287 | 79 | 122 |
| 8’880 übernommene Phase-2-Urteile | 5’064 | 3’048 | 530 | 238 |

Die erste Zeile bewertet die konkrete Zusage. Ein lokal gültiger Vertrag kann bei Betriebskosten oder Identität weiterhin offene Kriterien haben. 61 beanstandete Vergleiche sind keine 61 neuen Ursachen. Q3 referenziert direkt 133 bestehende Befund-IDs und zehn Vorgänge. Weitere Beobachtungen sind lokal über Q3-IDs identifiziert. [Unabhängige Prüfung](qa/) separat lesen.

| Teil | Gegenstand | Datensätze |
|---|---|---:|
| [P01–24](plugins/README.md) | Rollen, SDK, Core, Anbieter, Zyklen und Fehlergrenzen | [24](plugins/transfers.json) |
| [L01–38](legacy/README.md) | Prism, Adapter, Studio, Experimente, historische Abnahme | [38](legacy/transfers.json) |
| R01–10 | Worker-Einstieg, Lebensdauer, Persistenz, NRI | [10](worker/transfers.json) |
| R11–17 | Doppelte Leser, Altformate und prüfbare Ablösung | [7](migration/transfers.json) |
| R18–21 | Übergabe vom Vertrag an Test und Dokumentation | [4](projection/transfers.json) |
| R22–33 | Observer, Altjournal, Kopien, Ressourcen, Recovery und Build | [12](cross/transfers.json) |

## Was eine Erweiterung heute kostet

**Stufe.** Spec Driven Development beginnt mit dem beobachtbaren Ergebnis, Eingabe- und Fehlervertrag, Rechten und einem unabhängigen Test. Für eine Stufe wie project-summary liegen Manifest, Export, Schemata, Tests und Compilerkonfiguration im Plugin. Ein neues Workspace-Paket ändert zusätzlich den Root-Lock. packaging/runtime/roles/nova.json bestimmt, was ausgeliefert wird. Plattform und Grants bestimmen, was ausgeführt werden darf. Ein zusätzlicher Eintrag im schon gewählten Paket spart die neue Paketwahl. Eine geänderte Defaultfolge betrifft skills/nova/project/coverage.ts:57–65, Demo zusätzlich compiler.ts:189. Alte IDs können in delivery-manifest.ts, demo.ts und gespeicherten Graphen weiterleben. R29 zeigt, weshalb eine Umbenennung eine Migrationsfrage ist.

**Kontrollfall.** Der Rollenprüfer zählte 48 Pakete. Ein zusätzliches Manifest allein scheiterte. Erst mit Nova-Zuordnung wurden 49 akzeptiert. Das belegt die Auswahlgrenze. Ein vollständiger Erstlauf des neuen Features ist offen. Ohne konfigurierte Demo entstehen null zusätzliche Knoten, mit gültiger Wahl drei. Falsche Authentifizierung führt zur Ablehnung. Ein fehlerhaft installiertes Paket kann bereits den Registryaufbau verhindern. Eine Abwesenheitsprobe muss Installation, Auswahl und Grant einzeln variieren.

**Weitere Fälle.** Ein neuer Adapter mit bestehender Fähigkeit benötigt Factory, lokale Konfiguration, Fehlerfälle, Betreiberwahl und gegebenenfalls Rollenbesitz. Eine neue Fähigkeit erweitert zusätzlich capability-vocabulary.ts und ihre Ablehnungsregeln. Ein Buster-Provider braucht Suite und Planauswahl. direct-command@1 und exit-code haben bereits Sonderbehandlung im Runner. Die [Änderungswege](plugins/README.md) unterscheiden fünf Fälle. Bei Prism verlangt eine Designoperation heute Änderungen an beiden Engine-Schemata, dem Validatorgenerator, Vertragsindex, Engine und Worker-Binding. Eine neue Datenmigration wird hingegen über ihren Dateinamen gefunden. [Prism-Details](legacy/README.md) zeigen auch die Änderungen für Chatwerkzeuge und Editorbausteine.

**Worker.** Ein weiterer fachlicher Vorgang implementiert WorkerAttemptOperation. Vorbereitung, Ausführung, Messung und optionale Abschlussphasen bleiben im gemeinsamen Ablauf. Eine neue Abschlussphase ändert dagegen die Zeitreserve in attempt-executor.ts:263–264. Eine neue native Rolle würde mindestens die beiden Rollenlisten in scripts/render-native-worker-node.mjs:12,37, den Abgleich scripts/native-worker-node-preflight.mjs:35–40, tools/native-worker-nri/main.go:67–78, Containerwahl, Policy und Deployment betreffen. Nur Rollenfelder zu ergänzen scheitert an der exakten Zweierauswahl. Diese hostweite Bindung ist vor einer Übernahme mit dem einfacheren Jobpfad zu vergleichen.

## Belegte Grenzen und Optionen

* **Kopplung.** [85 Paketmanifeste](workspace.json), davon 65 in den 18 Root-Mustern. Der interne npm-Graph über vier deklarierte Abhängigkeitsarten ist azyklisch. [966 Laufzeitquellen](plugins/graph.json) mit 1’891 statischen Verweisen enthalten fünf zyklische Gruppen. Die [24 inneren Kanten](qa/Zyklen.csv) liegen bei SDK-Approval, Nova-Reparaturbudget, Foundation-Observability, GitOps und Prism-Speicherung. Importzyklus allein belegt keine Endlosschleife. P06 zeigt eine konkrete fachliche Kopplung an die Forge-Historie. Bei gleichem Subject-Digest kann der nächste Dispatch ausbleiben. Die Graphgrenzen und die dynamischen Anbieter sind [separat dokumentiert](plugins/README.md).
* **Build.** P07 und R32 teilen eine unklare Emissionsgrenze. Im remote-test-gate entstehen trotz TS5011 vier JS-Dateien für src und drei für Tests. Mit verändertem rootDir liegen 17 Dateien vor, der frühere Lauf belegt keinen vollständigen Erfolg. R33 hat bereits rootDir src. Sein Root-Import für Coverage wird von der separaten Graphprüfung abgewiesen. Gemeinsames Abnahmekriterium für Q4 ist ein vollständiges, erlaubtes und ladbares Artefakt. Eine pauschale Compileränderung beantwortet die Berechtigungsfrage nicht.
* **Doppelpflege.** R25 und R26 belegen gleiche Bundle-Prüfung und dieselbe eingebettete Modulregel. Eine schmale gemeinsame Funktion bzw. generierte Einbettung ist prüfbar. Zitierregeln, Listengrenzen und erneute Validierung am Empfänger haben eigene Zwecke. R24 zeigt, dass eine Dateisperre TTL 0 ablehnt, während die Memory-Variante sofort abläuft. Die TTL der Redis-Deduplizierung in P13 ist ein anderer Vertrag. P14 belegt zwei identische YAML-Parser mit demselben Fehler. Vor einer Zusammenführung muss der gültige Schlüssel x]y in beiden Richtungen bestehen.
* **Verlässlichkeit.** P15 verliert unbestätigte Daten beim falschen ACK-Typ. R22 zeigt das verwandte, eigenständige Problem des leeren Fehlertexts. P23 trennt Pluginrückgabe, Journalfehler und Wiederholung. R06 verliert den fachlichen Stopcode beim Flush. R07 zeigt, warum Platz für reserved noch keinen Platz für allocated garantiert. R04 erhält dagegen mit dem dauerhaften Receipt eine Eigenschaft, die die lokale V1-Map nach Neustart nicht leisten kann.
* **Altpfade.** R29 rekonstruiert gespeicherte Kodierungen und prüft den vollständigen Graph. R30 ist über --import-legacy aktiv. Der Import verweigert Überschreiben und verlangt die Runtimeprüfung. AC-012-F bestätigt die Wirkung ohne das äussere 30-Sekunden-Limit. Der unveränderte Vertragstest blieb dort offen. R11 zeigt bei identischen Journalen die Abweichung des zweiten Review-Lesers. R23 erreicht über einen expliziten Startschalter eine Altbereinigung. Es wurde nichts gelöscht. Eine Datei mit nur einem LF beeinflusst in L14 den Rollendigest.
* **Prism.** L04 beobachtet bei doppelter ID zwei Ziele im Array und nur das letzte in der Map. Die lokale Abbildung belegt keine produktive Verkettung. L05 trennt einen verlorenen Unterbaum im Spike von der Ablehnung in der aktiven Domain. L06 zeigt, wie ein ausgelassenes tone im Spike erhalten bleibt. L07 prüft die aktive Projektion gesondert. L18 schützt den Ausschluss vor der Rangbildung. Eine erfolgreiche lokale Preview erlaubt keine Aussage zum produktiven Deployment.

**Abwägung für Phase 6.** KISS und YAGNI sprechen für die bereits tragfähigen Stufen-, Adapter- und Operationsverträge. Ein zusätzlicher universeller Loader hätte hier keine nachgewiesene zweite Aufgabe. DRY gilt für dieselbe fachliche Entscheidung, etwa die Eingabebindung in R25. SOLID verlangt bei R24 gleiche Fehlersemantik und bei R03 einen klaren Änderungsgrund. Ein unabhängiger Agent sollte im Feature die Spezifikation, die lokale Prüfung und das Ergebnis finden. Rollenkatalog, Autorisierung, Generator und Migrationsleser müssen als getrennte Änderungen mit einem gemeinsamen Abnahmetest sichtbar bleiben. Parallel bearbeitbar sind getrennte Featureverzeichnisse nach Einigung über die Schnittstelle. Root-Lock, Rollenlisten, erzeugte SDK-Typen und Graph-IDs brauchen einen koordinierten Abgleich.

## Prüfsoll und Nachweisgrenze

Die Vorwärtssicht beginnt bei Manifesteinträgen, Root-Befehlen, Rollenauswahl, Setup, Worker-Schreibern und produktiven bzw. experimentellen Einstiegspunkten. Die Rückwärtssicht beginnt bei verlangten Schlüsseln, Artefakten, Statuslesern, Wiederaufnahme und Ergebniserwartungen. [68 Registrierungen](plugins/registrations.json) aus 48 Manifesten mit 64 Moduldateien und [68 Rückwärtszuordnungen](plugins/readers.json) stimmen über package:id überein. 21 Stufen, fünf Observer, 21 Adapter, 20 Testprovider und ein Reportadapter. Das separate Inventarskript führt zusätzlich die OpenClaw-Wurzel. Ein lokaler Marketplace ist ein weiterer Host. Die zusätzliche Rückwärtsprobe ohne Ausgangsbefund steht bei R01 und [AC53-A/C](qa/Gegenproben.md), eine weitere bei L24. Die Anwesenheit eines Exports belegt keinen aktiven Auftrag.

Die Vereinigungsmenge umfasst 95 eindeutige Verträge bzw. explizite Variantenvergleiche. Jeder Eintrag enthält forward, reverse, Eingabe und Wirkung in contract/actual/probe, AC, Urteil, Risiko und nächste Prüfung. Bei zwei Implementierungen bezeichnen source und target die Vergleichsseiten. [234 Anker](anchors.csv) lösen die 190 Endpunkte sowie 44 Zusatzbelege über Paket, D-Pfad, Zeile und Blob auf. K steht im Array in Reihenfolge K01 bis K12. Alle Federführungen gelten für die Q3-Modulfrage. Eine bereichsübergreifende Dublettenprüfung fremder Abschlussstände bleibt der zentralen Integration vorbehalten.

| Offene Auswahl oder Wirkung | Teilbeleg und untersagte Schlussfolgerung | Wiedereinstieg |
|---|---|---|
| P24 | Marketplace und Manifest stimmen. Installation und Rechte sind nicht belegt. | Q6 isolierter Host mit und ohne Installation, Anzeige und wirksame Berechtigung vergleichen. |
| R05 | Fixture-Helper übergibt den Kanal. Der reale Scheduler ist damit nicht bestätigt. | Q2 wirksamen Aufrufer nachweisen, Teardown unterbrechen und abhängige Starts ausschliessen. |
| R09 | OCI-Anpassung im lokalen Test bestätigt. Ein Kernel- oder Jobnachweis fehlt. | Q4/D2 zwei isolierte Knoten mit und ohne NRI, Identität, Endwerte und Abbruch vergleichen. |
| R31 | Vor dem Start ist eine Gruppe vorgeschrieben. Die wirksame Bindung bleibt offen. | D2 delegierte Gruppe und verweigerte Zuweisung testen, vor dem ersten Befehl messen. |

Einseitige Hinweise bleiben auch bei lokal entscheidbaren Vergleichen offen, etwa externe Nutzer des Envelope-Formats R12, des Typ-Shims R13 und der alten Generatoren R14–17, die produktive Adapterwahl L04 und der historische Einstieg L15. Die Felder next und risk begrenzen die Aussage. Das Verfahren prüft die sichtbaren Übergaben an D. Unbekannte externe Nutzer und dynamische Laufzeitentscheidungen ohne Zielbeleg sind nicht ausgeschlossen.

## Nachvollziehbarkeit und Folgearbeit

* [Paketabgleich](coverage.csv) und [24 Gebiete](areas.csv) erfassen 740 Pakete mit 3’896 Pfaden und 1’068 Einheiten. 104 Pakete haben direkte Endpunkte, 19 zusätzliche Belege, 42 eine Registrierung als primären Bezug, 53 einen Befundbezug, 35 eine S7-Zuordnung und 18 ein Manifest. Für die übrigen **469 CONTEXT** sind Vergleichsgrenze und Zuständigkeit angegeben. Beispiel A22-P059 zu R17 ist ein thematischer Bezug zur Empfängerprüfung, kein Laufpfad. basis ist der erste Inventarpfad zur Orientierung. Es gab keine neue Einzelprüfung sämtlicher Paketdateien.
* Die Spalten from/to zählen Seiten, other stützt zusätzliche Belege, diagnostic referenziert direkte Befundüberschneidungen. related und comparison bezeichnen Vergleichsthemen. Die Phase-2-Spalte K enthält die angenommenen Werte P/F/B/N. changed verweist auf alle 118 Abweichungen. Die 1’145 IDs in findings und Q010/Q011 aus context decken alle 1’147 Registereinträge ab. Kontext bleibt Kontext. 530 Restfragen verweisen per Paket/K auf [Auflösung und Abnahme](../../phase2/Restfragen.csv). Für die 238 N/A gelten die individuellen Begründungen in den jeweiligen Originalberichten. Keine neue Befunddatenbank.
* [P0/P1](priority.csv) enthält einen P0 und 86 P1. Die elf Q3-P1 haben direkte Transferbelege. Q001 bleibt beim Standardprofil an D wirksam. Alle [32 priorisierten S6-Blockaden](gates.csv), besonders 18 zu D2, sperren die dort jeweils bezeichnete Übernahme. S6-Arbeitsrang und Fehlerschwere sind unabhängig. [39 Vorgänge](issues.csv) behalten ihren Quellstatus. DELIVERY-E2E-001 bleibt offen.
* [137 S7-Entscheidungshilfen](s7.csv) mit [157 direkt verlinkten D-Abschnitten](s7-anchors.csv) ergänzen die [Originalbegründungen](../../phase2/Wiederverwendung.md). focus ist die für den Vorschlag massgebliche Prüffrage. 52 unmittelbar Q3-relevant, davon 8 KEEP, 20 IMPROVE, 10 REFACTOR, 6 VERIFY, 6 bedingte REMOVE und 2 REWRITE. 85 angrenzende Optionen sind einzeln Q1/Q2/Q4/Q5/Q6 zugeordnet. relatedQ3 ist ein Vergleichsbezug, keine behauptete gemeinsame Ursache.
* **Phase 4** erhält [zehn priorisierte Versuchsfolgen](phase4.csv). **Phase 5** prüft insbesondere J27→R15, L02→R12, L09→R13, L14→R11, L20→R14 und L27→Q3-L15. Jeweils nur den genannten Teil nach belegter Migration, externer Nutzungsprüfung und Rückweg erwägen. L16→R16 und L21→R17 betreffen nur den jeweiligen Nachweisentscheid. **Phase 6** erhält die positiven Zusagen und Alternativen über reuse, risk und next. Keine Folgephase automatisch eröffnet.
* **Q4** erhält Build, Rollenwahl, Grenzen, Versionen und das wirksame Deployment. Die 297 Phase-1-Releasepfade stimmen nach Blob mit dem D-Inventar überein, neun weitere resources.yaml kamen hinzu. gitops/production/selection.json:2 wählt releases/gitops/runtime-52357462678-1. **Q6** erhält [62 historische Befehlsstellen](commands.csv) in 15 Dateien. Alle 29 verschiedenen dort genannten npm-Skripte fehlen im Root von D. Das ist eine Namensprüfung der übergebenen Liste, keine Behauptung, dass jede Erwähnung eine heutige Anweisung ist.
* **main** stand beim Vergleich auf 09a8fe8d2d75a5148c74cba195b39fff7728d0c5. [39 abweichende Pfade](../../phase2/main-delta.csv), 29 Ausgangsobjekte gegen D und 39 Ziel-OIDs gegen main geprüft. Bei gesetztem Job-Image kommt eine andere Playwright-Auswahl in production.ts hinzu. Jobabrechnung, Ergebnisimport, Preview-Abbau und neue Releaseprojektionen müssen getrennt geprüft werden. Keine Umbuchung auf D.

## Wiederholung und Wiedereinstieg

Im Audit-Checkout mit Python 3 `python3 docs/audit/phase3/Q3/verify.py` ausführen. Die Strukturprüfung muss bei unbekannten IDs abbrechen. Sie ersetzt keine fachliche Beurteilung. Die zusätzlichen Node-Proben aus dem Produktstamm einer isolierten D-Kopie starten, mit Q3 als absolutem Pfad zu diesem Auditordner.

```sh
node "$Q3/resolver.mjs"
node "$Q3/parity.mjs"
node "$Q3/worker/probe.mjs"
node "$Q3/projection.mjs"
node tests/verification/contracts/check-pipeline-worker-local-runtime.mts
node tests/verification/contracts/check-pipeline-worker-core-contracts.mts
node tests/verification/contracts/check-pipeline-worker-attempt-executor.mts
```

Node 24.24.0, verlinkter Worker-Vertrag, Ajv 8.20.0 und ajv-formats 3.0.1. Nach fehlenden Modulen wurden die Abhängigkeiten lokal bereitgestellt. Beim ersten Executor-Lauf brach die Umgebung mit Exit 137 ab. Die Wiederholung mit Ajv 8.21.0 wurde anschliessend mit den D-Pins kontrolliert. Alle drei Worker-Proben bestanden mit den Pins einschließlich fünf Zuständen, zwölf Verträgen und fünf Fortschrittsereignissen mit zwei Logteilen. Die kontrollierte Fehlerprobe meldete beim Flush nur synthetic IO. Von 122 Telemetrieschemata scheiterten ohne zusätzliche Aliasse 55 an der Auflösung, mit Alias keines. Die beiden optionalen Projektionen und die Paritätsprobe reproduzieren Fehler ausdrücklich auch bei erfolgreichem Testprozess. Die NRI-Buildaussage stützt sich auf AC7/8 und AC57-C aus Phase 2. Das lokale go war kein passender Go-Compiler. Keine erneute Go-Build- oder Hostbestätigung.

Erst die geänderte Eingabe und die OIDs in anchors.csv prüfen, dann den bezeichneten AC und alle betroffenen Leser wiederholen. Auf dem eigenen Branch nur diesen Bereich fortschreiben. Bei anderer Produktrevision zuerst vollständiges Inventar und abhängige Auswahl neu abgleichen.
