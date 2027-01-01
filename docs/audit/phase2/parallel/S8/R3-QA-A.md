# Runde 3 · Teil A · Qualitätskontrolle A10–A14 und Ausschlüsse A01–A14

Grundlage sind die fünf S-Pins aus dem Auftrag 335499849f334ece2cc4fdedddeca1f32778e30e, die dort verzeichneten zentralen Berichte und Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Alle Stellenangaben folgen den Originalberichten. Keine Verwendung aktueller Produktänderungen.

## Reichweite

67 von 67 neuen Berichten jeweils an Strangspitze und Belegcommit mit gleicher Blob-ID. CROSS_CHECKED und Review-Commit je Paket abgeglichen. Die 573 zugeordneten Dateien an D über ihre Git-OID mit dem zentralen Inventar, dem lokalen Register und den Berichtseinträgen verglichen. 804 K-Werte aus dem Berichtstext, davon 371 PASS, 375 FINDING, 38 BLOCKED und 20 N/A. 167 lokale Befundzeilen, davon 26 P1. Die ausgeschriebenen S-Befund- und Q-Verweise lösen auf. Die Tabellenzeilen unten begrenzen die Aussage der Prüfungen je Paket. Die Begründungen wurden im Zusammenhang mit den Belegen geprüft. Nur die ausdrücklich beschriebenen Gegenproben sind neue technische Wiederholungen. Für die eng abgegrenzten PASS-Aussagen keine zusätzliche Umwertung.

Die 90 N/A zu 40 Paketen aus A01–A14 sind separat einzeln mit Quellbezug, Verbraucher, Urteil und Nachweisrest ausgewiesen. K02 3, K06 31, K07 6, K08 17, K09 29, K12 4. Zwei frühere K09-Ausschlüsse sind neu zu öffnen. Die übrigen 88 gelten nur für die angegebene Verantwortung. Insbesondere trifft ein Schema ohne eigene Ausgabe keine operative Zugriffsentscheidung. Der Produzent bleibt für sichere Ausgabe verantwortlich. Ein fester synchroner Parservektor wie A10-P004 und ein Unit-Test mit vier Reportvektoren wie A14-P010 steuern keine Fremdprozesse und skalieren nicht mit dem Arbeitsbaum. Anders die beiden folgenden Verzeichnisprüfungen.

## R3-A-H und R3-A-P · K09

Soll aus CHECKLIST K09. Die Verantwortung für Umfang, Frist, Speicherung und Aufräumen ist am Leser und am tatsächlichen Aufrufer zu prüfen. Lokale Kopie, Linux, Node 24.24.0, je Versuch ein isolierter Prozess. Aus dem jeweiligen Originalplugin mit Manifest und Quellen jeweils node tests/package-boundary.test.mjs. Für die Mutationen jeweils eine frische Kopie, src leer oder zusätzlich src/extra.ts mit 1 bzw. 16 MiB ASCII-Leerzeichen oder mit command.execute(). Die Messung erfasst nur den gestarteten Node-Prozess. Python subprocess.run mit 8 s Schutzfrist und frischem Messprozess pro Fall, resource.getrusage(RUSAGE_CHILDREN).ru_maxrss in KiB. Keine Messung einer produktiven Obergrenze. Ein erster Aufruf von Human Approval ohne das benachbarte Manifest war unbrauchbar und wurde mit vollständigem Plugin wiederholt.

| Paket | RSS D | +1 MiB | +16 MiB | leer | verbotener Aufruf |
|---|---:|---:|---:|---|---|
| A09-P008 | 38’716 | 41’824 | 87’748 | 1 | 1 |
| A09-P010 | 38’104 | 40’144 | 70’984 | 0 mit ok | 1 |

Bei den drei nichtleeren zulässigen Varianten jeweils Exit 0 und die richtige Plugin- und Suite-Kennung. Beide Tests arbeiten synchron ohne eigene Kindprozesse oder dauerhafte Ausgaben. Die Testprozesse endeten innerhalb der Schutzfrist. Die beobachteten Einzelwerte belegen weder ein generelles Speicherproblem noch die Einhaltung eines Budgets. Keine Wiederaufnahme mitten in der Dateilektüre. Ein Neustart beginnt im Plugin von vorn.

- **R3-A-H · S4 A09-P008 K09 Z32, N/A → BLOCKED.** Der Pakettest human-approval liest in Z26–29 alle direkten TS-Quellen gleichzeitig per map und erzeugt per join einen weiteren Gesamtstring. scripts/ci/stage-contracts.mjs startet npm test im Zweig observers synchron ohne eigene Frist. .github/workflows/pipeline-reliability.yaml Z263–281 begrenzt den ganzen Job auf 25 Minuten einschliesslich Installation, Sandbox-Bau und weiterer Pakete. Die Grenze garantiert weder verfügbaren Speicher noch eine Restzeit für dieses Teilstück. Mittlere Priorität vor Übernahme. Auf dem Zielrunner grössten unterstützten Quellenumfang, Job-Restzeit, Peak und Ende der npm-Kette nach Abbruch belegen. Bei Bedarf pro Datei prüfen und nur die beiden erforderlichen Treffer über Dateien akkumulieren.
- **R3-A-P · S1 A09-P010 K09 Z30, N/A → BLOCKED.** Der Pakettest preflight-contract hält die rekursive Liste und verarbeitet jeweils komplette Dateien. Das Paket führt danach weitere Tests per && aus. Der Root-Befehl verify:plugin-packages ruft scripts/verify-plugin-packages.mjs Z35–40 mit synchronem npm test ohne Timeout und geerbtem Prozesskontext auf. preflight-contract ist keine Gruppe in stage-contracts. Die 25 Minuten dürfen nicht übertragen werden. In den 17 Workflowdateien kein direkter Aufruf dieses Root-Befehls oder des Pakets gefunden. Eine externe Grenze ist ungeklärt. Vor Wiederverwendung tatsächlichen Aufrufer und Budget benennen, maximale Dateizahl und grösste Quelldatei mit Abbruch und Ende der Prozesskette prüfen. Das leere positive Ergebnis bestätigt den vorhandenen Befund. Keine neue Gesamtfehlerbehauptung aus der Messung.

## Weitere lokale Gegenproben

Alle Versuche in einer isolierten Linux-Teilkopie mit Node 24.24.0. Bei isolierten Funktionen jeweils die angegebene Originalfunktion aus D im selben Modul aufrufen. Keine Aussagen über die Anbindung eines externen Dienstes.

- **A10-P001/P002.** GitRunner mit zwei Byte Ausgabegrenze, 200 ms und 5 ms Nachfrist. spawn durch lokalen EventEmitter mit stdout/stderr ersetzt und process.kill ausschliesslich als EPERM werfendes Doppel eingebunden. close mit Code 0 liefert exitCode 0 und leere Streams. Drei Bytes auf stdout lösen statt kontrollierter Ablehnung eine ungefangene Ausnahme an runner.ts Z71 mit Exit 1 aus. Fehlende Fehlerübergabe bestätigt, kein reales Signal und keine Aussage über verwaiste Prozesse am Ziel.
- **A10-P004.** Original tests/protocol.test.ts erfolgreich mit richtiger Suite-Kennung. Aus valid nur status auf blocked, changedPaths und checks auf leere Listen, dann termination zwischen completed und blocked wechseln. Erstes Ergebnis blocked completion contradicts session evidence, zweites Resultat blocked. Damit ist der Widerspruch isoliert, der tatsächliche Agentenlauf bleibt offen.
- **A12-P010.** Originalfunktion decideNode aus remote-result-authority.ts separat, blocking Knoten a, kein finalAttempt, cleanupErrors mit nodeId a. skipped führt zu skipped, cancelled zu execution_error und completed zu execution_error mit cleanup failed. Die Auswahl des ersten Zweigs ist belegt. Ob jedes synthetische Eingabepaar den vollständigen Import passiert, folgt daraus nicht.
- **A13-P002.** Originalfunktion failures aus api-flow mit response.status 500 und websocket false. Kein Sollstatus und explizit 500 liefern keine Abweichung, Soll 200 liefert Expected status 200; received 500. Das nachgewiesene Verhalten benötigt vor Übernahme eine explizite Erfolgspolitik.
- **A13-P005.** parseLcov aus coverage-budget mit SF:a, DA:1,1, LF:2, LH:1 und end_of_record liefert 100 Prozent. Zusätzlich DA:2,0 ergibt 50 Prozent. Ohne DA kommt COVERAGE_LCOV_EMPTY. Eine unvollständige Liste erhält damit eine zu starke Aussage trotz deklarierter Vergleichssumme.
- **A13-P009.** adapt mit application/xml, maximumCases und maximumCaseFindings 10, testsuite s mit tests und failures jeweils 1. Ein leeres testcase-Element mit Namen a zählt als ein bestandenes, eines mit failure als ein fehlgeschlagenes. Ohne testcase alle Zähler null, bei nicht geschlossenem testcase JUNIT_XML_TAG_MISMATCH. Der positive Einzelfall widerlegt keine deklarierte Suite-Inkonsistenz.
- **A13-P016.** AC16-B aus dem Bericht mit unverändertem size-budget Provider lokal erneut ausgeführt. Drei Bytes mit Grenze drei auf zwei Pfaden identische Baseline. Derselbe Ablagepfad ergibt EEXIST. Grenze zwei ergibt failed. Ohne Regel im Blocking-Modus Ablehnung, advisory und optionales Muster ohne Treffer melden je 1/1 passed. Leerer Herkunftsbezug mit Ausgangswert vier ergibt bei drei Bytes passed und minus 25 Prozent. Das misst Bytes, belegt aber keine gültige Baseline-Herkunft.
- **A14-P005/P007.** jsonResourceItems aus container-yaml-tools.ts liefert bei Array mit einem Eintrag Länge eins, bei leerem Array, Einzelobjekt oder null jeweils null Elemente. Kein tatsächlicher Hadolint-Prozess. operationFindings aus openapi-tool.ts mit frischem Set und /a liefert für GET mit leerem Objekt zwei Diagnosen, für TRACE mit leerem Objekt und GET mit null keine. GET mit leerer operationId und responses als Array liefert wie ein gültiger GET keine Diagnose. Damit bleiben wesentliche Vertragsfehler am Parser unerkannt.

## Paketbezogene Beleggrenzen und nächste Prüfung

P, F, B und N bezeichnen die Originalurteile PASS, FINDING, BLOCKED und N/A in K01–K12-Reihenfolge. Befunde und P1 zählen lokale Registerzeilen. Übernahmeempfehlungen gelten für die belegten Teile. Insbesondere ersetzen weder positive Parserfälle noch Typchecks einen Journal-, Release- oder Lastnachweis.

| Paket | Strang | K01–12 | Befunde | P1 | Beurteilung |
|---|---|---|---:|---:|---|
| A10-P001 | S1 | PPPPFFFPFFPF | 3 | 1 | Der Forge-Bezug und create-Übergang sind lokal nachprüfbar. Den GitRunner erst nach kontrollierter Fehlerübergabe und bestätigtem Prozessende übernehmen. |
| A10-P002 | S3 | PFPPFFFPFFFP | 3 | 1 | Pfadschutz trägt lokal. Fixes Git-Binary und Signalfehler im gemeinsamen Runner mit dem ersten Paket behandeln, keine zweite Abschaltlogik. |
| A10-P003 | S4 | PPPFFPFPPFFF | 2 | 0 | Die 32 Referenzen und 256 KiB begrenzen Übergabe, keine globale Laufzeit. Reparaturbelege nach fremdem Run vor dem Lesen ablehnen. |
| A10-P004 | S2 | PPPPFNFPNFFF | 1 | 1 | Positiver Parserfall belastbar. Den Status blocked einzeln gegen jede Session-Terminierung testen, die kombinierte Negativprobe verdeckt die Ursache. |
| A10-P005 | S5 | PPPFFPFPFFFF | 4 | 0 | Wiederholbares Lesen und Linkablehnung stützen den Adapter. Quellensuche und Importprüfung nur mit einem Pfadvertrag weiterpflegen. |
| A11-P001 | S2 | PFPFFFFFBFFF | 2 | 0 | Formatter und Supervisor sind real verdrahtet. Terminalstatus gegen neue Versuchsidentität entscheiden, keine Wiederbelebung durch einen alten Heartbeat. |
| A11-P002 | S5 | PPPFFFFPFPFP | 3 | 0 | Die Statusprobe kontrolliert Dateizustand und Besitzer. Root-Auflösung im gemeinsamen Helfer behalten und konkurrierende Quellen entfernen. |
| A11-P003 | S3 | PPPPFPFPBFFP | 2 | 0 | Replay mit Zähler und verweigerte Fremdzitate tragen. Anfrage und Berichtsparser brauchen eine Regel für gemeinsame Felder. |
| A11-P004 | S4 | PPPFFPFPPFPP | 2 | 0 | Die Folge von ein bis drei Aufrufen belegt frühe Ablehnung. Vor Wirkung im zweiten System die tatsächliche Persistenz beider Seiten prüfen. |
| A11-P005 | S3 | PFPFFPFPFFFF | 2 | 0 | Ein stabiler Profilbezug ersetzt kein Abweisen unbekannter Schlüssel. Konfiguration vor der Defaultbildung prüfen. |
| A11-P006 | S4 | PPPPFFFPFFFF | 2 | 0 | Evidenztyp und Duplikat sind getrennt abgewiesen. Fehlerhafte Antwort und fachlicher Score brauchen unterschiedliche Resultate. |
| A11-P007 | S1 | PPPFFFFFPFFP | 3 | 0 | Grenzverletzung der Nutzlast nachgewiesen. Den Echo-Receipt über einen zentralen Prüfer binden und den Kostenumfang getrennt messen. |
| A11-P008 | S4 | PPPFFFFPPFFP | 3 | 0 | Die begrenzte Kandidatensuche ist belegt. Persistiertes Endresultat und Cache nur nach gemeinsamer Identitätsprüfung wiederverwenden. |
| A11-P009 | S3 | FPFFFPFPFFFF | 3 | 0 | Die Wiederherstellung gilt für die Governor-Baseline. Reparatur und Retry getrennt halten, keine globale Store-Garantie ableiten. |
| A11-P010 | S2 | PFPFFPFPPFFF | 1 | 0 | Deterministischer Neuaufbau und lokale Budgetbuchung sind nützlich. Merge-Regeln für paths zwischen Kind und Echo angleichen. |
| A11-P011 | S5 | PPPFFPFPFPFP | 3 | 0 | Prozesslokale Wiederholung und Quellenablehnung sind belegt. Outcome an Schema und fachlicher Akzeptanz gemeinsam testen. |
| A11-P012 | S5 | PPPPFBFPPPPF | 4 | 0 | Doppelte Pfade und Planbudget sind geprüft. Attestierung, Veröffentlichung und Neustart brauchen eine gemeinsame Revisionsbindung. |
| A11-P013 | S2 | PPPFFFFPPFFF | 2 | 2 | Die Aufrufzahl belegt das Retrylimit. Ungeklärte Anforderungen und widersprüchliche Finding-Entscheide separat durch die Reduktion verfolgen. |
| A11-P014 | S1 | PPPPFPFPPFPP | 2 | 0 | Beide persistierten Belege und ein Dispatch tragen. Weiterleitungen auf semantische Gleichheit statt blosse Namensgleichheit untersuchen. |
| A11-P015 | S4 | PPPFFPPPPFFF | 3 | 0 | Warmer Neustart und manipulierte OID belegen die Kontrollwirkung. Die Fixture-Policy gegen die aktive Definition prüfen. |
| A11-P016 | S5 | PPFPFFPPPFPP | 3 | 0 | Bundle-Übernahme lokal belegt. Das npm-Skript muss alle beabsichtigten Tests erreichen, bevor deren Ergebnisse der Suite zugeschrieben werden. |
| A11-P017 | S3 | PPPPFPFPPFFP | 1 | 0 | Buchungsgrenzen und Override-Ablehnung belastbar. Locale-Zweige auf fachlich gleiche Diagnose abgleichen. |
| A11-P018 | S1 | PPPFFPFPPFFP | 1 | 0 | Reproduzierbare Ablehnung und Grenzfälle tragen. Ergänzend bereits freigegebene Ergebnisse ohne erneuten Modellaufruf nachstellen. |
| A11-P019 | S2 | PPPPFPPPPFFF | 1 | 0 | Retry vor Dispatch und differenzierte Diagnosen erhalten. Semantische Abdeckung unabhängig von der Anzahl erfolgreicher Fälle messen. |
| A12-P001 | S3 | PPPFFNPPBFBP | 1 | 0 | Der fehlende Pfad ist im Bindefehler erkennbar. Exportgrenze mit der Engine abgleichen, keine konkurrierende öffentliche Deklaration. |
| A12-P002 | S1 | PPBPFFFFBBPP | 3 | 0 | Bericht und BOUNDARIES für die geprüfte Ausgabe halten. Providerberechtigung und Laufzeitkosten separat belegen. |
| A12-P003 | S5 | PPPPFNPNNPPP | 1 | 0 | Die Reexportliste ist überprüfbar. Zusätzliche Worker-Exporte gegen den beabsichtigten öffentlichen Vertrag testen. |
| A12-P004 | S5 | PPPFFFFBFPFF | 4 | 1 | Der öffentliche Ergebnisvergleich ist brauchbar. Vor Journalverwerfung ungültige Trennzeichen getrennt prüfen und Originalzustand erhalten. |
| A12-P005 | S1 | PPFBFFFBBFFF | 4 | 1 | Ressourcenleser und Laufzeit sind zugeordnet. Ein Ready-Pod muss tatsächlich zur verlangten Imageidentität gehören. |
| A12-P006 | S4 | PPPFFFFPFFFF | 6 | 1 | Konkrete Freigabe und Suffix sind unterscheidbar. Fehlerzähler und Bereitschaft vor erneuter Nutzung gemeinsam auswerten. |
| A12-P007 | S2 | PPPFFPFPBPFB | 2 | 1 | Replay und getrennte JUnit-Erzeugung tragen. failed und errored in der Gesamtentscheidung vor Verdichtung unterscheiden. |
| A12-P008 | S2 | PPPFFFFPBFFF | 2 | 2 | Ablehnung am Eingangsrand trägt. Parallele Aufgaben vor Cleanup beenden und Persistenz erst nach zulässigem Endzustand ausführen. |
| A12-P009 | S1 | PPPPFPFPFBPP | 2 | 0 | Wiederholung, Linkablehnung und keine späten Resultate im geprüften Ablauf sind belegt. Prozessbaum je Zielplattform separat prüfen. |
| A12-P010 | S3 | PPPPFFFPFFFF | 4 | 1 | Die Importgrenze lehnt falsche Eingaben ab. Pflichtknoten ohne Versuch müssen auch bei Skip die Abnahme sperren. |
| A12-P011 | S3 | PFPFFPFPFPFF | 2 | 0 | Die Wiederöffnung ist kontrolliert. Unbekannten Modus vor der Wahl eines Ersatzpfads ablehnen. |
| A12-P012 | S5 | PPFFFBFPPPFF | 2 | 0 | Die Zahl der Modellaufrufe und Schemaablehnung sind lokal begrenzt. Tatsächliche Laufzeitimporte und Wiederaufnahme bleiben gesondert. |
| A12-P013 | S4 | PPPPPNPPNFFP | 1 | 1 | Negative Importprobe und Compilerdiagnose tragen. Den tatsächlichen Inhalt des Buildoutputs unabhängig von den Regex-Tests prüfen. |
| A12-P014 | S4 | PFPFFPFPPFPF | 3 | 0 | Identische Projektion, Ablehnung und Attemptbindung tragen. Leere und nur aus Leerraum bestehende Optionen vor Nutzung trennen. |
| A12-P015 | S2 | PFPPFNPNFPFN | 1 | 1 | TS5011 differenziert Emit und Typcheck. Die zentrale Ausgabe darf nicht durch einen positiven lokalen noEmit-Test ersetzt werden. |
| A13-P001 | S4 | PFPPFNNNNPFF | 1 | 0 | Der Mengenvergleich zeigt die Auswahl. README muss Rollenbau und Overlay unterscheiden. |
| A13-P002 | S2 | PPPFFPFPPFFF | 2 | 1 | Der Provider begrenzt die lokale Antwort. Bei HTTP 500 die gewünschte Erfolgsvoraussetzung explizit festlegen. |
| A13-P003 | S2 | PPPFFPFPPFFB | 1 | 1 | Das Ergebnisbudget begrenzt Ausgabe. Null ausgewertete Regeln von null Verletzungen unterscheiden. |
| A13-P004 | S5 | PPPFFBFPPPFF | 3 | 0 | Lokale Providerablehnung und Leseabbruch tragen. Vollständigkeit des Erzeugerartefakts vor der Übernahme prüfen. |
| A13-P005 | S1 | PPPPFPFPFFFF | 2 | 1 | Reihenfolge und Artefaktbindung sind belegt. LCOV-Summen mit tatsächlichen DA-Zeilen abgleichen. |
| A13-P006 | S4 | PFPPFPFPPFPP | 2 | 0 | Drei serielle Aufrufe und null Zusatzrequests im Fehlerfall tragen. Schema und Protokollgrenzen zentral halten. |
| A13-P007 | S1 | PFPFFFFPFFFF | 6 | 1 | Die lokale Providergrenze trägt. Vorhandene Ergebnisdateien nicht einem neuen Versuch zuschreiben. |
| A13-P008 | S3 | PPPPFPFPPFFF | 2 | 0 | Frist und Bytebegrenzung tatsächlich geprüft. Body-Erwartungen vor Erweiterung eindeutig spezifizieren. |
| A13-P009 | S3 | PPPPFPFBBFFF | 3 | 1 | Wiederholbarer Parser ist nützlich. Suite-Zähler gegen Cases prüfen und keine leere Ausführung freigeben. |
| A13-P010 | S2 | PPPPFPFPPFFF | 2 | 1 | Lease und Budgetübergabe nachgewiesen. Infrastrukturfehler von einer negativen fachlichen Antwort trennen. |
| A13-P011 | S5 | PFPFFBFPFFFF | 5 | 0 | Kontaktverweigerung trägt. Defaults und Laufzeitpriorität an einer Stelle festlegen. |
| A13-P012 | S3 | PPPFFFFPFFFF | 3 | 1 | Origin-Ablehnung erfolgt vor Kontakt. Datums- und Längensemantik mit unabhängigen Vertragsvektoren prüfen. |
| A13-P013 | S4 | PPPFFPFPPFFF | 3 | 0 | Workerbegrenzung und Fortsetzung sind lokal gemessen. Keine Live-Freigabe oder Gleichsetzung mit neuer Jobsteuerung. |
| A13-P014 | S1 | PPPFFPPBBFFF | 2 | 0 | Die Diagnose unterscheidet Operationsfehler. Doppelte Regeldefinitionen mit denselben Negativvektoren abgleichen. |
| A13-P015 | S3 | PPPPFBFPBFFP | 2 | 0 | Eingangsbindung und README-Prüfumfang tragen. Die Testdatei ausserhalb des Compilerprojekts separat einbeziehen. |
| A13-P016 | S5 | PPPFFPFPFFFP | 5 | 0 | Baseline auf getrennten Pfaden reproduzierbar. Messwert ohne Regel nicht als bestandene Budgetprüfung zählen. |
| A13-P017 | S1 | PPPPFPPPBFFF | 2 | 0 | Gleiche Ausgabe beim Runtime-Wechsel und abgelehnter Fremdservice tragen. Erforderliche Brokerfelder vollständig vereinbaren. |
| A13-P018 | S4 | PFPFFFPPFFFP | 4 | 0 | Die Browserdiagnose benennt die Versionsgrenze. Effektive Frist gegen die kürzere Invocation prüfen. |
| A14-P001 | S1 | PFFFFBPPBFFP | 2 | 1 | Integritätsprobe des vorhandenen Packs eng halten. Die frische Chart-Ausgabe muss es ebenfalls enthalten. |
| A14-P002 | S4 | PPPFFFFFPFFF | 3 | 1 | Lokale Mengenprüfung trägt. Der Bericht zur Bereinigung muss auch bei veralteter Baseline erzeugbar sein. |
| A14-P003 | S3 | FFPPFFFPBFFF | 3 | 0 | Verweigerter Elternpfad trägt. Dockerfile-Zuständigkeit und deklarierte Manifestgrenze angleichen. |
| A14-P004 | S1 | PPPPPNPNBFPF | 1 | 0 | Die Compilerdiagnose deckt den eigenen Buildpfad ab. Den dokumentierten Testweg separat bis zur Wirkung kontrollieren. |
| A14-P005 | S2 | PPPFFPFPBFFB | 1 | 1 | Lokaler Callback-Rückweg trägt. Erfolgreicher Prozess mit fremder JSON-Form darf keine leere Freigabe liefern. |
| A14-P006 | S4 | PPPFFFFPFFFF | 4 | 0 | Ablehnung eines geänderten Digests belegt Bindung. Rohdatenpfad und Standardpfad getrennt auf Mengenbegrenzung prüfen. |
| A14-P007 | S2 | PFPFFBFPBFFB | 2 | 1 | Die Pfadkontrolle ist eng belegt. TRACE und explizit ungültige Operationen vor dem Überspringen behandeln. |
| A14-P008 | S5 | PPPFFFFPFPFF | 4 | 0 | Lokaler Bericht und Integrität sind geprüft. Abbruchursache und fachlichen Leerlauf über alle Adapter konsistent melden. |
| A14-P009 | S3 | PFPPFBFPFFFB | 2 | 1 | Fremde Wurzeln werden abgewiesen. Leere Pflichtmenge vor der Stage-Entscheidung separat prüfen. |
| A14-P010 | S5 | PPPPFNPNNFFP | 1 | 0 | Diagnose und Kommentar für partielle Summen passen. Die vier synthetischen Fälle um einen formal vollständigen leeren Bericht ergänzen. |
