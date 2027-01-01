# Registrierung, Erweiterung und Altverträge an D

**Ein weiterer Stufentyp mit bestehenden Fähigkeiten braucht keine neue Verzweigung in Novas Executor.** Der Rollenkatalog, der aufrufende Graph und bei Bedarf die Plattformkonfiguration bleiben ausserhalb des Plugins. Die Gegenprobe mit einem zusätzlichen, umbenannten Summary-Manifest isoliert diese Grenze. Auf Node 24.24.0 meldete der Rollenprüfer für D 48 Pakete. Mit zusätzlichem Manifest allein lehnte er die fehlende Rollenwahl ab. Mit expliziter Nova-Auswahl meldete er 49. Die Probe belegt weder einen vollständigen Build des neuen Pakets noch eine Ausführung.

## Änderungswege

| Änderung | Eigener Umfang | Ausserhalb des Beitrags und Grund |
|---|---|---|
| Weitere Stufe, bisherige Rechte | Analog skills/nova/plugins/project-summary mit plugin.json, Export, drei Schemata, Paket, Compilerkonfiguration, Tests und spezifizierter Wirkung | Bei neuem npm-Workspace den Root-Lock regenerieren, siehe package-lock.json 937–938 und 6855–6856. packaging/runtime/roles/nova.json 54 wählt das Paket. Operator wählt Anbieter und gibt konkrete Namespaces frei. Bei weiterer Registrierung im selben ausgewählten Paket entfällt der neue Listeneintrag. |
| Stufe soll automatisch in Projekten laufen | Ergebnisse und Fehler anhand der gebundenen Eingabe prüfen | Für einen vorgegebenen Graphen reicht dessen Definition. Für alle erzeugten Projekte entscheidet skills/nova/project/coverage.ts 57–65 über Typ, Reihenfolge und Input. compiler.ts 189 hängt Demo-Schritte an. Umbenennung von project-summary betrifft auch delivery-manifest.ts 15–24 und demo.ts 37. Migration gespeicherter IDs und Wiederaufnahme separat abnehmen. |
| Neuer Adapter für bestehende Fähigkeit | Bereitgestellte und benötigte Fähigkeiten, Konfiguration, Factory, ready, Abbruch, Tests | Für gemeinsame Pakete zusätzlich packaging/runtime/package-ownership.json und betroffene Rollen abgleichen. Betreiber wählt explizit den Anbieter. Bei neuer Fähigkeit zusätzlich foundation/registry/capability-vocabulary.ts 37–106 unter skills/common/plugin-runtime, Ressourcen und Constraints sowie passende Aufrufer und Ablehnungsproben. |
| Weiterer Testprovider oder Reportparser | Lokale Registrierung, Vertrag, Ein- und Ausgänge bzw. Medienformate und fachliche Beispiele | Buster-Rolle, Suite bzw. Policy und Auswahl in der planenden Registry müssen zusammenpassen. runner.ts unter skills/buster/engine/test-gates 1470–1505 behandelt direct-command@1 und exit-code gesondert. Ein weiterer Provider bekommt diese Spezialsemantik nicht automatisch. |
| Neue Registrierungsart | Erst Anforderung, Fehler, Versionsgrenze und zwei Verbraucher definieren | Geschlossener v2-Vertrag, Generator, Registrytyp und -index, Aktivierung oder separater Loader, Rollenprüfung 132–138 und Verbraucher ändern sich. Für einen weiteren Fachtyp innerhalb der fünf vorhandenen Arten wäre das unnötig. |

**Spec Driven Development.** Erst den unabhängigen Nachweis festlegen. Bei identischer Eingabe ohne Demo entsteht kein Demo-Knoten, bei gültiger Demo entstehen drei, bei unpassender Authentifizierung kein Kandidat. Eine weitere Fachstufe muss mit verweigertem Grant vor ihrem ersten Schreibvorgang stoppen. Dann die bisherige Definition ohne neues Modul erneut prüfen. Ein installiertes defektes Paket kann schon bei der Registry-Erstellung scheitern, auch wenn kein Aufrufer seine Funktion auswählt. Fehlende optionale Auswahl und fehlerhafte Installation sind getrennte Fälle.

## Abgleich in zwei Richtungen

[Registrierungen](registrations.json) beginnen bei den Manifesten aller direkten Pipeline-Pakete unter skills. [Leser](readers.json) gehen von den erforderlichen Schlüsseln in Executor, Observer-Zustellung, Adapterstart und Buster zurück zum Index. Verknüpfung über package:id. Bei Testprovidern bedeutet providers=null eine separate Testlaufzeit, keine Ableitung von Nova-Grants. Bei Adaptern sind alle Anbieter Kandidaten, die Rolle und wirksame Konfiguration schränken sie ein. P01–P05, P10 und P11 in [transfers.json](transfers.json) beurteilen den jeweiligen Vertrag. Keine Hochrechnung der Fachfunktion oder Aktivierung.

An D geprüft wurden die 68 Schlüssel der phase1/plugins.csv samt Manifest, Paket, API, Version, Oberfläche, ID, Stage-Typ, Modul, Export und Rollen. 48 v2-Manifeste, 64 verschiedene Modulpfade, 68 direkte Exportdeklarationen. 21 Stufen, 5 Observer, 21 Adapter, 20 Testprovider und ein Reportadapter. Jeder angegebene Pfad hat eine D-OID im Inventar. Die zusätzliche OpenClaw-Extension ist die 49. Inventarwurzel des Skripts. Die Codex-Erweiterung P24 besitzt nochmals einen anderen Installationsweg. Rollenlisten sind keine Nachweise aktiver Aufträge.

[Statischer Graph](graph.json) auf einer isolierten, gegen das D-Inventar geprüften Kopie vor Generierung. Node 24.24.0 stripTypeScriptTypes und SourceTextModule, Tarjan auf relativen und internen Paketimporten. 966 Dateien in skills, contracts und scripts. Nur js, mjs, ts und mts gemäss [Skript](graph.mjs). Ohne Deklarationsdateien, Testverzeichnisse und .test-Dateien. 1’891 statische Verweise einschliesslich 17 Randverweisen. Davon acht JSON, vier Test- bzw. Hilfsmodule und fünf Importe desselben generierten OpenClaw-Ziels. P17 prüft dessen Herkunft. Kein Parserausfall. Dynamische Imports, externe Bibliotheken, andere Sprachen und Hostauswahl sind kein Teil dieses Zyklusurteils. Alle Anforderungen der 21 Adapter gegen alle anbietenden Registrierungen aufgelöst, keine zyklische Kette in dieser Auswahlmenge.

| Zyklische Modulgruppe | Aussage zur Entkopplung |
|---|---|
| SDK approval und preflight | P06. Beide brauchen einen gebundenen Artefaktleser. Der Leser benötigt keine Approval-Entscheidung. Die Ladeprobe gelingt. |
| Nova remediation und repair-budget | P18. Gemeinsame Anfragebildung von der Ledger-Fortschreibung trennen. Replay-Digests erhalten. |
| Sechs Foundation-Dateien zur Beobachtbarkeit | P15. replay-validation.ts 1 importiert admission-retirement, das wiederum in Zeile 6 Prüfhelfer importiert. Weitere Rückkanten über Projektion und Versuche siehe graph.json. Reine Wertprüfungen könnten unter beiden liegen. Der ACK-Fehler ist ein separater Befund. |
| GitOps-Bundle und Buster-Scope | P19. Dieselben Regeln für Namensprüfung, Digest und Inspektion gehören unter beide Verbraucher. |
| Prism Storage, Agent-Jobs und Design-Generationen | P20. Transaktionshilfe und Fachkontrolle hängen gegenseitig voneinander ab. Gemeinsame Transaktion mit Sperre erhalten. |

**Abwägung.** SOLID spricht für getrennte Änderungsgründe bei Rollenauswahl, Autorisierung und fachlichem Ergebnis. KISS und YAGNI sprechen für die bereits nachgewiesenen schmalen Aufrufwege ohne zusätzliche generische Plugin-Schicht. Der SDK-Importzyklus und die Forge-spezifische Historienauswahl erschweren unabhängige Änderungen. Ein kleiner gemeinsamer Leser kann unter beiden Funktionen liegen. DRY betrifft die abweichenden Grenzen in P13 und die identischen Parser in P14. Die zweite Validierung an der Prozessgrenze P10 und die deterministische Kopie P17 erfüllen eigene Zwecke. Keine Entfernung empfohlen. Bei einem Umbau pro Modul zuerst Leser und gespeicherte Version, danach Schreiber und Rückweg testen.

## Wiederholung und Grenzen

In einer frischen D-Kopie vor schreibenden Proben die beiden mjs-Dateien aus diesem Verzeichnis ins Wurzelverzeichnis der Wegwerfkopie legen. Für check.mjs muss @kubeclaw/plugin-sdk auf den D-Workspace zeigen. Dafür genügte der lokale Paketlink unter node_modules/@kubeclaw. Die Registry-Bestandstests liefen separat mit bereitgestellten Workspace-Abhängigkeiten. Keine externe Verbindung der Redis-Probe, nur ready. Graph und Inventar vor Sync und vor generierten Ausgaben ausführen.

```sh
node --experimental-vm-modules graph.mjs
node check.mjs
node tests/verification/contracts/check-pipeline-test-provider-registry.mts
node tests/verification/contracts/check-pipeline-report-adapter-registry.mts
node scripts/plugin-system-inventory.mjs --check
node scripts/plugin-system-inventory.mjs
node scripts/plugin-system-inventory.mjs --check
node skills/common/plugins/openclaw-agent-observer/scripts/sync-contract.mjs
diff -qr contracts/agent-observability/v1/src skills/common/plugins/openclaw-agent-observer/src/generated/agent-observability
```

Der erste Inventarvergleich scheitert erwartungsgemäss an D. Die Erzeugung und zweite Prüfung waren erfolgreich. Registry-Bestandstests ergaben 1 Paket mit 2 Providern und 2 Pakete mit 3 Adaptern, davon 2 JUnit-Kandidaten. TS5011, Generatorimport, Forge-Checkpoint, Quittung und Parallelinstallation sind verknüpfte Phase-2-Belege mit zusätzlichem Quellabgleich. Ohne eigenständige Wiederholung dieser früheren Läufe. Alle Blockaden aus den Ursprungspaketen bleiben unverändert. Q4 erhält Rollenauswahl, Build und Vertragsversionen, Q6 die Trennung von Inventar, aktivem Host, historischen Lesern und erforderlichem Vorlauf. Für Phase 4 zuerst P06, P10, P15, P22 und P23 prüfen. Phase 5 muss vor jeder Zusammenlegung die Unterschiede in P04, P13, P14, P17 und P21 widerlegen oder bewahren. Die Wiederverwendungsoptionen pro Übergabe gelten für Phase 6.
