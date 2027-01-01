# Runde 3 · Teilprüfung B

**79 Pakete T01–T05 mit 427 Dateien.** 948 Originalzellen, davon 544 PASS, 304 FINDING, 49 BLOCKED und 51 N/A. Weitere 82 N/A aus A15–A21. 118 der 133 N/A bleiben im bezeichneten Umfang bestehen. Die 15 anderen enthalten fünf bereits erfasste Vorschläge. Ein zusätzlicher K11-Vorschlag steht unten.

Grundlage D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9, CHECKLIST.md und die S8-Pins aus dem Auftrag an 335499849f334ece2cc4fdedddeca1f32778e30e. Pro Paket gilt die gleichnamige Datei im jeweiligen Teamverzeichnis. Alle 79 Berichte in der Teamspitze mit dem Blob am zugeordneten Belegcommit verglichen. Status und Prüfurteil jeweils CROSS_CHECKED, review.commit identisch zum Belegcommit. K01–K12 aus den Texten in Reihenfolge gegen die Statusvektoren geprüft. Pfade und Blob-IDs gegen das Sollinventar, die Teamdateien und den jeweiligen Bericht abgeglichen. Die GitHub-Abfrage an D nutzte bei pgdg.gpg und Packages.gz Base64. 123 lokale Befundzeilen, davon 13 P1. Die fünf Verweise auf DELIVERY-E2E-001 sind Teil desselben offenen Vorgangs. Weder der Status noch die blosse Existenz eines Befundkürzels entscheidet über die Wirkung.

Alle N/A-Zeilen verweisen auf den Originalbericht. Für Mehrdateienpakete ist der ergänzte erste Pfad ein Einstieg, die genannte Funktion oder Quelldatei bestimmt den konkreten Prüfort. Bei 39 historischen Verzeichnissen aus A21 die drei Rollen je Verzeichnis aus R2-Bundles gegen die tatsächlich deklarierten Pfade in gitops/production/apps/applications.yaml geprüft. Keine der 39 Zuordnungen ist aktiv. Archivkosten und Reaktivierung bleiben beim Renderer. Bei passiven Eingaben, festen Vergleichen im selben Prozess und reinen Leseoperationen ist jeweils die eigene Zuständigkeit bewertet. Eine fehlende Zielzeit genügt nicht zum Ausschluss von Prozessen, dynamischer Ermittlung oder Arbeitsspeichergrenzen.

## Eigene Gegenproben

Linux, Node 24.24.0, lokale Teilkopien mit Daten an D. Keine Live-Workflows oder externen Dienste. Für jeden Lauf die genannten Eingänge separat bereitstellen. Präfix B bezeichnet die S8-Wiederholung.

- **B-Bundle · T05 A22-P022 K11 Z37 BLOCKED → PASS für den expliziten Übergang.** Aus D scripts/deploy.sh, scripts/bundle-override-values.mjs, scripts/bundle-values-field.mjs und die beiden deploy-bundle-Tests unter scripts/tests. In leerem Verzeichnis npm i --offline --ignore-scripts --no-audit --no-fund js-yaml@4.3.3, Auflösung argparse 2.0.1 wie im D-Lock. timeout 12 node --test scripts/tests/deploy-bundle-*.test.mjs. Sieben von sieben bestanden, keine Skips. Die Assertions prüfen je ein Dokument bei vier problematischen Strings, Erhalt des Imageblocks, fehlende Auth und Standardwert, keine Teilausgabe beim Argumentfehler, Feldvorrang und Parserfehler. Keine Änderung des Imports. Diese Probe schliesst genau die Bibliothekslücke. Kein vollständiges Workspace-npm-ci. Nur in einer isolierten Testkopie im Bash-Adapter archive_url aus $3 und expected_commit aus $2 bezogen. Wieder 7/7. F01 K10 bleibt, fünf verschiedene Testwerte erforderlich.
- **B-Kind · T05 P022, P037, P077 K09.** In eigener Prozessgruppe und mit isoliertem TMPDIR je Aufruf ein lokales PATH-Doppel für bash, helm bzw. git, das seine PID markiert, eine Sekunde wartet und mit 33 endet. node scripts/tests/deploy-bundle-override-values.test.mjs, node scripts/tests/identity-secret-selected-receiver.test.mjs mit yaml 2.9.1 und dem echten D-Archiv SHA-256 10d54f6984e5f97b2e96e64440c7c0c37af2ed1b17c1521fa6c0da3529bdeec1 sowie execute aus repair-budget/plugin/stage.mjs im check-Modus mit version.txt. Nach 500 ms alle drei Eltern aktiv, je ein Kind gestartet. Reguläre Fehlerenden jeweils Prozesscode 1, vier Bash-Aufrufe bzw. einmal Helm und Git, nach Ende keine Testordner. Die Verzögerung beweist nur das Warten, fehlende eigene Fristen sind aus den Optionen erkennbar. Für P022 neuer Lauf mit start_new_session und SIGTERM nach 400 ms an ausschliesslich die eigene Gruppe. Vorher und nachher ein bundle-override-*/values.yaml, Elternstatus −15. Damit FINDING im Abbruchpfad. K06 bleibt für den beschriebenen normalen finally-Pfad begrenzt. Kein Nachweis eines Schadens nach CI-Abbruch. Die äussere 12-s-Probenfrist ist kein Runnervertrag.
- Die beiden scripts/tests-Einstiege P022 und P037 stehen nicht im docs:test-Aufruf. Direkter Node-Aufruf ohne --test-timeout. P037 begrenzt nur die Ausgabe auf 20 MiB. Kein echter Helm-Lauf wiederholt. P077 erreicht im Workflow pipeline-reliability.yaml den Core-Job mit 15 Minuten und über scripts/reliability-tests.mjs zwei parallelen Testdateien, Spawn ohne eigene Frist. repair-budget-fixture.mjs setzt Stufen- und Abschaltwerte von 5 s. Die Budget- und Recovery-Tests entfernen ihre Verzeichnisse im finally. Keine dieser Regeln belegt Beendigung des synchronen Git-Kinds beim harten Stopp. Der manuelle npm-Glob erbt das Workflowlimit nicht automatisch.
- **B-Git · P077 K06** Im eigenen git init mit committed version.txt gleich 1 die originale Stage zweimal mit identischer Lease, mode source, Versuch 1, leeren Eingaben starten. Erster invoke wirft lost, zweiter quittiert synthetisch. git show HEAD:version.txt ergibt 2 und 3. Wiederholung allein ist nicht idempotent. Ob der Host die zweite Ausführung verhindert, bleibt ohne Journalnachweis offen. Kein neuer Produktfehler aus der Fixture.
- **B-Prompt · S2 A16-P003 K09** stablePromptJson aus src/index.ts mit maxBytes 4 und 'x' akzeptiert. Eine und vier Millionen x ergeben PROMPT_VALUE_SIZE_EXCEEDED nach JSON.stringify. Differenz heapUsed zwischen vor Aufruf und catch im Einzelversuch 2’008’304 und 5’467’728 Bytes. Kein Peak oder Lastziel daraus abgeleitet. Bereits der Export hat eine Ressourcengrenze. **B-Viewport · S5 A15-P013** Doppelaufruf entsprechend controls.mjs mit compact. Vor Änderung 390, nach Schreiben von width=17 und neuer Projekt-ID B ebenfalls 17. Alter Vorschlag bleibt.
- **B-Recovery · P073 K08** Originalfunktionen aus recovery-plugin/stage.js isoliert, wait ohne Freigabe mit leerer Konfiguration und attemptId test nennt operator/operator als Aussteller. consume mit vorhandenem Artefakt und invoke-Doppel liefert bei moduleId api und passed true Erfolg, bei geworfenem deny propagiert es den Fehler. Manifest fordert artifacts.read. Die reale Verweigerung durch den Host ist nicht belegt.
- **B-Parität · P003** suite-parity-report.mjs mit entries leer, title x und authority old/replacement erzeugt und bestätigt 0 Items. Nach Anhängen einer Zeile drift meldet --check stale, endet mit 1 und lässt die Zeile stehen. Ohne authority scheitert die erste Eingabe schon beim Lesen. Positiver Dateivergleich, kein Nachweis nichtleerer Sollmenge.

## P1 und zentrale Gegenbelege

- **T01 P107 F01/F02.** AC107-3 und AC107-4 mit den angegebenen Originalabschnitten bzw. Modulen wiederholt. Die fünf Capability-Werte ergeben true, true, false, true, true. Negative Checks und explizit leere Fehlerliste werden akzeptiert. Beim Checkpoint eigene erfolgreiche, eigene fehlgeschlagene, fremde erfolgreiche und nachträglich terminale Variante ergeben true, false, true, true. Nach Nachladen der D-Abhängigkeiten failure-scenarios, registry-target und registry-client-config bestehen auch alle sieben Originaltests via node --test tests/verification/e2e/checkpoints.test.mjs. Das bestätigt den zentralen Widerspruch und die unvollständige Reichweite der Bestandstests.
- **T04 P128 F01.** sha256sum von skills/buster/engine/test-gates/provider-loader.ts liefert bfa566ace2d6279f88c6bc30877d13d97e242c3e5357f0894a13ab2de489d6da anstelle des im Discovery-Helfer gebundenen 8453535b799916c74d2f036ca09a5bc973f600eb402ade0da57f93ab24ab6c85. Zentraler Gegenbeleg bestätigt. Pin erst nach Herkunftsklärung fortschreiben.
- **T03 P086 F04, P111 F01 und P139 F01.** B-Lookup isoliert beide Ausdrücke aus AC86-E mit execFileSync-Doppel. Erfolg ergibt true, timeout jeweils false und damit dieselbe Bewertung wie Abwesenheit. In P111 originale summarizeCleanupVerification und buildCleanupResult mit cleanup.ok false, git_branch_delete false, git_branch_delete_after_blocker_cleanup true, sonst leere Schritte und expectsCleanupFailure true ergeben ok true trotz verification.ok false. B-Callback nach AC-139-3 unter Node liefert reject green 0, invoke green 1, return red 0. Der letzte Versuch belegt die Assertion-Lücke im Doppel, keine tatsächliche unzulässige Freigabe.
- **T05 P133 F01.** Nur die Zeilen readBuster und const defects des Originalprüfers mit lokalem Lesedoppel ausgeführt. Gleicher formgültiger Digest, beide Suites zuvor FAIL. Korrigiert nur PASS angenommen, nur FAIL abgewiesen, pro Suite PASS und FAIL zusammen angenommen. Keine Clusterprobe.
- **Statisch gegen D.** T01 P085 F01 alle fünf in AC-085-1 erwarteten JSON-Pfade fehlen im D-Inventar. T05 P090 F01 alle 22 Architekturpfade des Traceability-Prüfers Z4–25 fehlen. P092 F01 fordert in beiden protocol.ts vier buildRequest-Argumente statt der beiden Testargumente. F02 betrifft die zusätzlich fehlenden Phase-5- und Inventareingaben. In P098 F01 unterscheiden die Zweige Z944 und 1142 fehlendes Helm und gemeinsamen Werkzeugerfolg, die gemeinsame Abschlussausgabe meldet den Umfang nicht. T02 P112 F01 prüft Z646–683 Erfolg über Exitcode und result.ok ohne Gleichheit der Szenario-ID. Diese Befunde stützen die begrenzten Aussagen, ohne die gesamten Abläufe erneut zu starten.

## Paketurteile

Die letzte Spalte begrenzt die Aussage oder nennt die nächste Verbesserung. PASS ist die Zahl ursprünglicher Zellen, keine Zahl wiederholter Versuche. Ergänzend gelten die Referenzrevision und Berichtzeilen im S8-Register. Bestehende Kontrollen nur für den beobachteten Vertrag bewahren. Gemeinsame Mengen-, Identitäts- und Abbruchprüfungen in den vorhandenen Runnern zusammenführen. Zusätzliche Dienste lösen keinen der beobachteten Zuordnungsfehler.

| Team | Paket | PASS | S8-Abwägung |
|---|---|---:|---|
| T03 | A22-P001 | 12 | Signatur-Gegenfall und Archivbezug tragen die Fixture. Schlüsselverwaltung getrennt halten. |
| T01 | A22-P003 | 11 | Generator bestätigt null Einträge, der Driftvergleich erhält die fremde Zeile. Keine fachliche Mindestmenge ableiten. |
| T02 | A22-P004 | 3 | Discovery braucht explizite Sollmenge. Aufruf über Skriptnamen alleine reicht nicht. |
| T05 | A22-P008 | 3 | Mutationsresultat an konkrete Methode und Eingangsrevision binden, Migration getrennt führen. |
| T03 | A22-P010 | 7 | Prüfung der API-Auswahl erhält Wert durch positive und negative Erkennung. Publikation separat. |
| T01 | A22-P011 | 10 | Validierungsfunktion und ihre drei Gegenfälle tragen den statischen Prüfumfang, beide Slices zusammenhalten. |
| T05 | A22-P012 | 11 | Schemaauflösung erst nach kompletter Originalkette übernehmen, Overlay als Teilbeleg. |
| T01 | A22-P015 | 4 | Direkte Properties von untergeordneten Maps unterscheiden. Unverändertes Soll muss bestehen. |
| T01 | A22-P017 | 10 | Feldmatrix für Root und 18 Felder erhalten. Zwei Archivfälle nicht aus Strukturbelegen hochstufen. |
| T05 | A22-P019 | 5 | Frische VM eignet sich für Rendererfälle. Die fehlenden vier Eingangsdateien machen den CLI-Pfad unbelegt. |
| T02 | A22-P021 | 9 | Text und fehlende Provenienz differenziert. Keine Laufzeitaussage zur DaemonSet-Steuerung. |
| T05 | A22-P022 | 8 | Sieben echte Übergaben positiv. Die Rollen der fünf Parameter benötigen unterschiedliche Werte. B-Bundle und B-Kind. |
| T04 | A22-P025 | 6 | Fachliche Eventabdeckung über Q022 und Q023 nachführen, Registergrösse reicht nicht. |
| T04 | A22-P026 | 5 | Reader-Resultat als beobachtbares Ziel beibehalten, Publikationsstatus gesondert beziehen. |
| T04 | A22-P028 | 5 | Standardlauf und Fehler im Produzenten getrennt zählen. Parserfälle bleiben lokale Testvektoren. |
| T04 | A22-P030 | 5 | Kontext des Kindberichts vor Erfolgswertung prüfen. Prozessstatus trägt die Ergebniszuordnung nicht. |
| T01 | A22-P033 | 8 | Hashmutationen erkennen Austausch. Das begründet keine fachliche Rollenfreigabe. |
| T05 | A22-P034 | 9 | Transportdiagnose am echten stdin-Pfad prüfen. VM-Eingang garantiert keine Prozesswirkung. |
| T03 | A22-P035 | 4 | Sentinel an tatsächlichen Go-Aufruf vorziehen, sonst fehlt der negative Nachweis. |
| T05 | A22-P037 | 6 | Renderausgabe und Version getrennt bewerten. Der feste v1-Aufruf beweist keine Übernahme aus dem Objekt. |
| T02 | A22-P039 | 6 | Leeres every entwertet den betroffenen Selektorcheck. Mindestmenge und einzelne Updatefälle sichern. |
| T05 | A22-P041 | 9 | Explizit nichtleere evidence vor Querprüfung verlangen. Sonstige Delegation getrennt betrachten. |
| T02 | A22-P043 | 7 | Feldmutation trägt den Join. Archivunterprozess gesondert begrenzen. |
| T04 | A22-P044 | 5 | Synthetische Observerausgabe kann keine vollständige Quellzuordnung bescheinigen. |
| T01 | A22-P047 | 5 | Projekt- und Rootparameter getrennt mutieren. Die Registrierung beider Fälle ist nachvollziehbar. |
| T03 | A22-P052 | 12 | Prozess mit kontrolliertem Journal ist nützlich für Zustandsübergänge. Keine Betriebsreife ableiten. |
| T04 | A22-P053 | 6 | Gemeinsame Ursache mit A21-P107-F03 weiterführen. Den Rollenvergleich an die aktive Liste binden. |
| T02 | A22-P059 | 7 | Fehlerhafte Member werden erkannt. Der abgebrochene Produktionsabgleich bleibt getrennt. |
| T04 | A22-P063 | 12 | Negativer Befehlszusatz prüft konkrete Auswahl. Spätere Ausführung an CI belegen. |
| T03 | A22-P069 | 2 | Pin-Paar als Anforderung bewahren. Ohne Export fehlt die tatsächliche Abnahme des Imports. |
| T04 | A22-P071 | 6 | Versionierte DB-Fixture stützt den reproduzierbaren Datensatz, nicht den Livebetrieb. |
| T01 | A22-P072 | 9 | Falsche Summen gegen den Unit-Vergleich behalten. Manifestparität getrennt belegen. |
| T01 | A22-P073 | 8 | Ereignispräsenz von Zustellung für den richtigen Versuch unterscheiden. Rechtegrenze siehe B-Recovery. |
| T02 | A22-P074 | 9 | Echte Wiederaufnahme im angegebenen Node-Umfang ist stärker als reine Snapshot-Gleichheit. |
| T02 | A22-P075 | 11 | Signaturprüfung und veränderte Eingabe sichern, keine Aktualität aus dem historischen Pin ableiten. |
| T05 | A22-P077 | 9 | Historische Bytes und Git-Beobachtung tragfähig. Nach verlorenem Aufruf nicht blind wiederholen. |
| T03 | A22-P078 | 8 | Voranzahl mutieren, um Cache-Nutzung von erneutem Aufbau zu trennen. |
| T03 | A22-P079 | 8 | Historische Eingänge nur mit unabhängiger Sollmenge als vollständig akzeptieren. |
| T01 | A22-P082 | 3 | Shell-Einstiege bereits beim Laden blockiert. Die aktive Application braucht eine eigene Negativkontrolle. |
| T02 | A22-P083 | 5 | Leere Vertragsprüfung als fehlende Ausführung ablehnen. Kein grünes Sammelergebnis erben. |
| T04 | A22-P084 | 3 | API-, A11y- und Buildbelege getrennt nach Verbraucher prüfen, keine wechselseitige Freigabe. |
| T01 | A22-P085 | 3 | Fünf fehlende Quellen bestätigt. Baseline ohne Fälle beweist keine Umstellung. |
| T03 | A22-P086 | 2 | Abfragefehler darf keine erfolgreiche Bereinigung belegen. B-Lookup. |
| T04 | A22-P087 | 5 | Observability-Beleg an den realen Lint- oder Auditlauf binden. |
| T05 | A22-P090 | 1 | 22 Referenzen fehlen. Ein künstlicher Einzelvertrag ist kein Traceability-Durchlauf. |
| T05 | A22-P092 | 3 | Protokollsignatur und Phase-5-Artefakte betreffen verschiedene Ursachen. Beide vor Wiederverwendung klären. |
| T01 | A22-P095 | 6 | Leeren Importpfad separat prüfen. Archivkontrollen nur für tatsächlich gelesene Rollen bestätigen. |
| T04 | A22-P097 | 9 | Negative Schema- und Containerfälle tragen den lokalen Vergleich. Werkzeugwahl im Lauf separat abnehmen. |
| T05 | A22-P098 | 4 | Fehlendes Tool und vollständige Ausführung im Ergebnis unterscheiden. Zweigkontrolle bestätigt. |
| T05 | A22-P099 | 7 | Konfigurationsvergleich deckt keine erfolgreiche Auslieferung ab. Endzustand aus eigener Beobachtung. |
| T01 | A22-P103 | 8 | Fehlende Referenz und verschobene Referenz brauchen getrennte Kontrollen. |
| T04 | A22-P104 | 11 | Ausgabebytes und Versionsvergleich tragen den statischen Vertrag. Kein impliziter Rollout. |
| T02 | A22-P105 | 8 | SQL-Gegenfall mit verletztem Soll muss den betroffenen Lauf stoppen. Dokumentierter Aufruf alleine reicht nicht. |
| T01 | A22-P107 | 4 | Bericht, Checkpoint und reguläre Tests getrennt wiederholt. Beide P1 bleiben trotz sieben grüner Tests. |
| T03 | A22-P111 | 2 | Erwarteter Fehler darf keine fremde Bereinigung überdecken. Synthetischen Crash ausdrücklich kennzeichnen. |
| T02 | A22-P112 | 5 | Kindstatus und Berichtskonsistenz gemeinsam verlangen. Selektion und Summen aus derselben Menge bilden. |
| T03 | A22-P113 | 9 | Compilerbereich durch positive und negative Auswahl gestützt. Keine Aussage über E2E-Ausführung. |
| T03 | A22-P114 | 8 | Struktur und echter Testaufruf sind unterschiedliche Belege. Private Fixture einzeln ausführen. |
| T02 | A22-P118 | 5 | Aktive Direktive statt Kommentar prüfen. Antwortheader am Zielimage offen. |
| T01 | A22-P121 | 7 | CSS-Präsenz garantiert kein sichtbares Verhalten. Oberfläche direkt am selektierten Ziel prüfen. |
| T02 | A22-P122 | 4 | Kommentar genügt dem Textvergleich. Gerenderte Section statt Textmarker kontrollieren. |
| T02 | A22-P125 | 11 | Objektidentität und Fehlerfall sichern die lokale Profilwahl. Remoteverfügbarkeit offen. |
| T02 | A22-P127 | 8 | Unerreichte physische Negativprobe erst nach Korrektur der Vorbedingung bewerten. |
| T04 | A22-P128 | 8 | Loader-Drift reproduziert. Einzelpin nur gegen autorisierte Herkunft ändern. |
| T03 | A22-P129 | 8 | Unvollständige Evidence erfordert eigene Ablehnung vor Gate-Übergabe. |
| T03 | A22-P130 | 7 | Mengengrenze allein prüft keine vollständige Typauswahl. Persistenz und native Umgebung getrennt. |
| T01 | A22-P131 | 11 | Historische Archivgleichheit bleibt offen. Locale-Fall nicht als Ersatz nehmen. |
| T03 | A22-P132 | 5 | Deterministische lokale Kontrollen und differenzierte Diagnosen erhalten. |
| T05 | A22-P133 | 4 | PASS und FAIL gleichzeitig werden akzeptiert. Eindeutigkeit pro Suite und Versuch erzwingen. |
| T05 | A22-P134 | 7 | Replay und Abbruchfälle getrennt bewahren, erneut genehmigte Eingabe nicht aus altem Status ableiten. |
| T02 | A22-P135 | 8 | Endzustandsprüfung trotz vorhandener Completion ist erhaltenswert, Journalbezug einschliessen. |
| T01 | A22-P138 | 8 | Ready-Mutation erkannt, Diagnosemutation nicht. Ursache und Korrelation ebenfalls assertieren. |
| T03 | A22-P139 | 7 | Callbackzähler unabhängig von erwarteter Rejection prüfen. B-Callback. |
| T04 | A22-P140 | 6 | Positive und fehlerhafte Zustellung unterscheiden. Keine vollständige Betreiberabnahme ableiten. |
| T02 | A22-P147 | 10 | Byteausgabe und negative Messdaten tragen den lokalen Ressourcenvergleich. Keine automatische Kapazitätsgrenze. |
| T04 | A22-P148 | 8 | Falsche Quellbytes sind eine gezielte Negativprobe. Prozessverhalten getrennt bewerten. |
| T05 | A22-P149 | 8 | Neun Rohzeilen am Versionsleser relevant. Wiederholungen und Kosten dem Leser zuordnen. |
| T05 | A22-P154 | 8 | Bytefolge und Herkunft abgleichen. README ersetzt keinen Absturztest des Erzeugers. |
| T03 | A22-P157 | 10 | Historischen Snapshot unabhängig von heutiger Quelländerung vergleichen. Keine Rückwärtsgarantie für künftige Formate. |
