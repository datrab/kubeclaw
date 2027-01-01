# Runde 3 · Teil C · T06 bis T10

78 Berichte, 421 Dateien. 571 PASS auf Reichweite betrachtet, 285 FINDING, 50 BLOCKED, 30 N/A. Belegzeilen in R3-Kriterien.csv, N/A-Einzelentscheidungen im Gesamtregister. D und Berichtspins nach R3-Revisionen.json. Linux, Node 24.24.0, temporäre Teilkopien, keine Installation im Produkt. Folgende eigenen Proben sind von den Protokollen der Teams zu unterscheiden.

## Kritische Kontrollfälle

- C91 · T06 P091 F01 und F02. Aus dem Soll der Paritätsprüfung müssen erwartete Pflichtfälle mit Belegen hervorgehen. Die in AC091-1 benötigten historischen Dateien fehlen auch im vollständigen D-Inventar. Das erklärt den vorzeitigen Abbruch, keine Aussage zum Freigabestatus. In einem leeren Testordner für das originale check-pipeline-visual-parity.mts die gelesene Ledger-Datei unter docs/architecture anlegen, baseline auf base.json setzen. Paare aus expectedItemCount und Anzahl entries 0/0, 1/0, 1/1 und 0/1 ergeben Exit 0,1,0,1. Bei Soll 1 genau ein Item mit id one, bei Ist 1 genau one mit status proved, 22 Zeichen rationale und leerem proof-Array. Selbst 1/1 liefert ok mit null Belegen. K01/02 tragen Zuständigkeit und Auswahl, keinen Belegerfolg.
- C106 · T07 P106 F02/F03. audit-failure-matrix-contracts.mjs Z294–345 isoliert ohne export mit suites=[] und rootDir="." aufgerufen. ok=true bei null Fällen und null Fehlern. Kein fremder Runner aufgerufen. In e2e mit node --test bounded-output-capture.test.mjs fünf von fünf bestanden. Die exportierten createStreamCapture und appendStreamCapture zählen für é am Stück zwei Bytes, bei zwei einzelnen Buffer-Chunks C3 und A9 sechs Bytes und zwei Ersatzzeichen. Vor Annahme der Matrix erwartete Fall-IDs und beide Modi prüfen. Beim Capture Rohbytes zählen und über Chunkgrenzen dekodieren.
- C110 · T07 P110 F02. real-run-evidence.mjs Z288–298 und 450 ff. wählen über swarmDir den kanonischen Bericht. Interne runId-Vergleiche binden den Bericht nicht an die angeforderte Workspace-ID. AC110-B mit other-run ist der Laufbeleg des Teams. Eigene statische Prüfung der Übergabe. Vor Verwendung beide IDs abgleichen und bei Abweichung die beiden Quellen nennen.
- C93 · T08 P093 F01. Alle 48 direkten skills/{common,nova,buster}/plugins/*/plugin.json aus D geladen. Anzahl eindeutiger stages[].type und Paare Manifest-ID/Adapter-ID jeweils 21. check-plugin-system-v2-import-safety.mjs 30/32 erwartet 17/18. Der statische Unterschied bestätigt die veralteten Zahlen für die Vollmenge. Keine tatsächliche Aktivierung aller Plugins durch S8. Freigabemenge nach Identität prüfen, sonst bleibt ein Austausch bei gleicher Anzahl unsichtbar.
- C94 · T08 P094 F02. Die beiden Originalassertionen aus check-project-compiler.mts Z194 nach launch mit fehlender Ausgabedatei isoliert. spawnSync von Node mit process.exit(1), setTimeout für fünf Sekunden und process.exit(0), Testfrist 500 ms statt 30000 ms in Z174. Exit 1 und null mit ETIMEDOUT passieren, Exit 0 scheitert. Erwartet ist eine fachlich begründete Ablehnung. Vor der Ergebniswertung error, Signal und erwartete Diagnose getrennt prüfen. Kein neuer Compiler-Gesamtlauf.
- Altprobe S4 A21-P111 K01/K03. R2-Preflight.mjs mit dem originalen D-Skript und Prozessdoppel unter Linux wiederholt. Beide Modi unterscheiden gültigen Abschluss, Fehler und leere Menge. Beide akzeptieren fremde ID und falsche Antwort. Die Zuordnung von Einstieg und CLI bleibt richtig, das frühere Wirkungsproblem bleibt bestehen. Kein realer Kapazitätsnachweis.

## Bewertungsmassstab je Paket

Die folgenden Grenzen gelten zusätzlich zu den einzelnen Berichtszeilen. Positive Urteile für eine eingegrenzte Funktion sind keine Freigabe des gesamten Pakets.


### T06

- A22-P016 · Feldauflösung am lokalen Render beibehalten. Vor Wiederverwendung des Tests Helm befristen und den Dateipfad mitmelden.
- A22-P024 · Einstieg und Ablehnung historischer Eingaben nachvollziehbar. Kein KEEP für eine verwaiste Quelle ohne aktuellen Besitzer.
- A22-P027 · Routencheck prüft die vorhandene Layoutregel. Status-Fixtures an heutige Pfade binden und gelöschte Route als Gegenfall behalten.
- A22-P036 · Speicher-Rendervergleich ist als Regression nützlich. Bei blockiertem Helm fehlt der Nachweis des Prozessendes.
- A22-P038 · Feste neun Rezepte begrenzen die Fallzahl. Die 20 Kontrollen ersetzen keine neue Freigabe geänderter Rezeptbytes.
- A22-P046 · Fehlerfälle im Aggregat erhalten. Revisionspfad und Aufrufgrenze als getrennte Inputs im Report zeigen.
- A22-P057 · Lesevergleich der Archivmitglieder trägt ohne Entpackdienst. tar-Frist und Prozessende fehlen für den Fehlerfall.
- A22-P066 · Writer und Marker sind zuordenbar. Der Elternprozess muss Teilstücke bis zum vollständigen Marker sammeln.
- A22-P076 · Drei begrenzte Abrufe erklären das Kostenurteil nur pro Versuch. Pin-Vollständigkeit gegen unabhängige Liste prüfen.
- A22-P091 · C91 trennt belegten Einstieg von fehlenden Eingängen. Vor KEEP leere Beweismenge und Abbruch vor Aufräumen testen.
- A22-P096 · Getrennte CLI-Versuche und dynamischer Port sind sinnvoll. Grant-Entzug braucht einen spezifischen Ablehnungsgrund.
- A22-P101 · Worker-Übergabe trägt für den gezeigten Einzeltest. Zwei Bridge-Starts am selben Port nicht als parallel sicher einstufen.
- A22-P109 · Sieben deklarierte Budgets sind prüfbar. Ein leerer Graph darf keinen vollständigen Abnahmebericht ergeben.
- A22-P116 · Historisches Negativbeispiel erhalten. Veraltete Bildreferenz nicht zur aktuellen Aufnahme umdeklarieren.
- A22-P152 · Die vier archivierten Dateien tragen den Integritätsvergleich. Vor Entfernung fehlenden historischen Aufrufer klären.

### T07

- A22-P045 · Offline-Eingänge abgrenzbar. Veraltete Erfolgs- und Bearer-Erwartungen vor Wiederverwendung an Betreibervertrag prüfen.
- A22-P048 · Archiv, Chart und Render sind zugeordnet. Mindestzahl erwarteter Prometheus-Instanzen zusätzlich erzwingen.
- A22-P054 · Abbruch vor mkdtemp in Z8 stützt K06 nur am Eingang. Historische Dateibindung und Aufwand bleiben getrennt offen.
- A22-P061 · Ablagehinweise sind statisch vergleichbar. Ausnahmen im Bestand vor verbindlicher Migrationsregel erfassen.
- A22-P067 · Begrenzter lokaler Harness und Portfreigabe sind erhaltenswert. Fehlende Manifestmitglieder aus einer Sollmenge prüfen.
- A22-P068 · Git-Effekt der Fixture separat vom Host belegt. Frist und Versuch vor übergreifender Wiederholung zuordnen.
- A22-P070 · Beispielwerte bleiben nützlich. CI muss die wirksame Registry im Render tatsächlich vergleichen.
- A22-P081 · Lokalen Scaffold-Vergleich behalten. Abbruch zwischen Erstellung und Veröffentlichung und anschliessendes Neuaufsetzen prüfen.
- A22-P089 · Nur die Zuordnung der Eingänge und lokaler Grenzen übernehmen. Fehlende Inventare verhindern die Abnahme.
- A22-P106 · C106 widerlegt den Schluss von fünf grünen Tests auf bytegenaue Diagnose. Szenarien und Modi vor Freigabe vollständig aufzählen.
- A22-P110 · C110 begrenzt die Aussage zu den Argumenten. Eindeutige Laufbindung vor der Berichtsauswertung erforderlich.
- A22-P119 · Feste Leseliste und Fehlermarker sind nachvollziehbar. Selektor und tatsächliche Ziel-Pods zusätzlich vergleichen.
- A22-P124 · Die Übergabe einzelner Daten ist nachweisbar. Ein gescheiterter Vorbereitungslauf qualifiziert den Runner nicht.
- A22-P136 · Blob-Lesegrenze separat getestet. Übersprungene Interaktion darf kein positiver Nachweis sein.
- A22-P141 · Versionsfälle erhalten. Widersprüchliche Browserzustände mit identischer Eingangsrevision erneut abspielen.
- A22-P143 · Zeitgrenze des Sperrfalls ist konkret. Eintragsmenge über Schlüssel statt Länge absichern.

### T08

- A22-P002 · Begrenzte Aufnahme und Aufräumzweige tragen den lokalen Teil. Abgewiesenes Manifest verhindert eine aktuelle Bildfreigabe.
- A22-P009 · CLI-Zuordnung bleibt nutzbar. Glob-Auswahl auf einer gepflegten unabhängigen Sollmenge prüfen.
- A22-P020 · Die sechs Rendervektoren tragen die Schleifengrenze. Completions separat im Defaultvergleich absichern.
- A22-P040 · Transportfehler und entfernten Kontrollpfad getrennt behandeln. Keine Wiederbelebung ohne aktiven Nutzer.
- A22-P055 · Lokale Service-Zuordnung plausibel. Gegenprobe mit fachlich falschem zulässigem Wert als Regression übernehmen.
- A22-P056 · Reporter-Aufruf und Aufräumen positiv. Sortierung mit Zeichen ausserhalb der BMP vom UTF-16-Vergleich unterscheiden.
- A22-P062 · Endpunktproben nur für vorhandene Übergaben bestätigen. Entfernte Publikationspfade vor Testumbau mit Betreiber abgleichen.
- A22-P065 · Kindprozess als gezielte Fixture behalten. Unbekannten Journalmodus explizit ablehnen und Zustand kontrollieren.
- A22-P093 · C93 zeigt den Nachteil doppelter Zähler. Gemeinsames Soll und Identitäten statt neuer synchron zu pflegender Zahlen.
- A22-P094 · C94 trennt Compilerablehnung von Prozessfehler. Stage-Typ mit unabhängig falscher Eingabe prüfen.
- A22-P102 · Fünf Sekunden je Validator sind keine Gesamtfrist. Aufrufmenge vor Reihenfolgevergleich kontrollieren.
- A22-P142 · Shard-Auswahl und Testparallelität sind belegt. Negative Evidenz braucht gezielte Ursache statt beliebigen Fehlers.
- A22-P150 · Watchdog und Cleanup für lokale Kombinationen erhalten. Ausgelassenen Pfad vor dem Kopieren prüfen.
- A22-P151 · Archivvergleich trägt die Dateibindung. Fehlende Wave47-CLI verhindert vollständige Reproduktion.
- A22-P153 · Pfadkontrolle am Archiv beibehalten. Aktuelle Selbstvergleiche belegen keinen historischen Wiederanlauf.
- A22-P155 · Digest-Gegenprobe grenzt den ASCII-Stand ab. Ohne Frist des Locale-Kindes keine Laufzeitfreigabe.

### T09

- A22-P005 · Regelinhaber auffindbar. Mutation muss ausgewählt und durchgeführt worden sein, ehe der Fokus als abgedeckt gilt.
- A22-P006 · Früher Matrixfehler ist diagnostizierbar. Der spätere Helm-Pfad bleibt davon unabhängig.
- A22-P018 · Endliche lokale Änderungsfälle begrenzen die Probe. Keine Aussage über die gesamte Diagnosepipeline.
- A22-P032 · Exakte Feldwahl trägt für die untersuchten Verträge. Den BuildKit-Einstieg vor Nachnutzung neu binden.
- A22-P042 · Lokale Gegenprüfungen erhalten. Widersprechende native Belege vor Freigabe auf dieselbe Revision beziehen.
- A22-P050 · Wiederherstellung konkreter Eingaben ist belegt. Versuch und fehlende Voraussetzung in die Diagnose aufnehmen.
- A22-P051 · Supervisor-Fälle getrennt nutzbar. Operations-Fixture auch nach fehlgeschlagenem Start beseitigen.
- A22-P060 · Auswahlmechanismus beibehalten. Mindestzahl tatsächlich ausgeführter Tests am Ende prüfen.
- A22-P080 · Ein Knoten und ein Versuch sind überprüfbar. Die doppelten completed-Erzeuger auf einen Vertrag zurückführen.
- A22-P100 · Fixture-Zuordnung trägt. PVC-Erwartung aus einer unabhängigen Vorgabe ableiten.
- A22-P108 · Ein einzelner Import bestätigt keinen vollständigen Job. Unabhängige Jobliste vor dem Vergleich erfassen.
- A22-P123 · Zwei Routen begrenzen die lokale Arbeit. Vollständigkeit des Integrationsvertrags gesondert absichern.
- A22-P145 · Die erreichte Übergabe ist belastbar. Hilfsfunktionen ohne Import einer weiteren Testsuite bereitstellen.
- A22-P146 · Diagnosefälle der Fixture behalten. Kumulative Grenze vor und nach Phasenwechsel messen.
- A22-P156 · Kleiner historischer Unicode-Vektor als Regression nützlich. Fehlenden Capture-Verweis aktualisieren.

### T10

- A22-P007 · Mutationslogik nur mit vorhandenen Autoritäten behalten. Keine zweite Inventarpflege für entfernte Eingänge.
- A22-P013 · Geprüfte Argo-Dateien historisch einordnen. Positivfall an aktuellem Soll erneut definieren.
- A22-P014 · 110 s innerhalb von 120 s grenzen einen Start ein. Kein Erfolg ohne gewählte Go-Fälle.
- A22-P023 · Fehlererkennung lokal nutzbar. Überholte Positivwerte gegen die wirksame Konfiguration ersetzen.
- A22-P029 · Lokale Prüffrist von sechs Sekunden im Versuch. Optimierten Python-Lauf mit fehlenden Assertions gesondert erkennen.
- A22-P031 · Vorhandene Umgebungskontrollen tragen nur die ausgeführten Fälle. Pflichtfall gegen Auswahlmenge vergleichen.
- A22-P049 · Zehn Sekunden und acht MiB gelten dem AST-Aufruf. Fehlende QUA010-Ziele nicht als bestandene Proben zählen.
- A22-P058 · Endliche Eingaben begrenzen die lokale Schleife. Mindestzahl der erwarteten Kontexte separat verlangen.
- A22-P064 · Die beiden beobachteten Abbrüche innerhalb der Testfrist belegen keine erfolgreiche Gesamtprüfung.
- A22-P088 · Die Grenzen des Adapters sind positiv. Fehlende Eingangsdaten lassen die Umschaltung offen.
- A22-P115 · Viewport und Locale sind fest. Veraltete Bildbindung verhindert ein aktuelles visuelles Urteil.
- A22-P117 · Requests und Limits sind als Deklaration bestätigt. Keine Garantie wirksamer Service-Zuordnung.
- A22-P120 · Strukturvergleich beibehalten. Sichtbarkeit des Hauptinhalts im Browser zusätzlich nachweisen.
- A22-P126 · Vorgaben zu Versuchen und Frist statisch belegbar. Typabweichung beim Expandieren als Regression prüfen.
- A22-P137 · Phasen- und Jobfristen getrennt wirksam. Vollständig übersprungene Demo darf keine Abnahme auslösen.
- A22-P144 · Elternprozess muss die erwartete Phase prüfen. Getrennte Restart-Fälle als Regression behalten.
