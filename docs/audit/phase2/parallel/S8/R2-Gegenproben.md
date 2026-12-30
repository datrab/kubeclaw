# S8 Runde 2 · Gegenproben und P1

Alle Angaben beziehen sich auf [D](https://github.com/datrab/kubeclaw/tree/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9). Fundstellen in den Paketberichten gelten an den [fixierten Ständen](R2-Revisionen.json). Die sechs lokalen P1 ergeben vier Ursachen. Q004 und Q014 sind ältere zentrale P1 mit eigener Referenz, hier an D nachgeprüft. Keine Produktionswirkung unterstellt.

| ID | Technisches Urteil | Tragweite und Abnahmekriterium |
|---|---|---|
| S2-A21-P110-F01 | R2-I bestätigt die Lücke zwischen Planung und Index am dokumentierten Rückkehrziel. | Die alte Auswahl muss aus dem vorgeschlagenen Git-Baum erneut lesbar sein. Auch Löschungen einbeziehen. |
| S3-A21-P003-F01 | Dieselbe Ursache im Workflow. Die Liste in Z56 enthält acht Pfade, die Planung umfasst hier neun. | Nur eine Liste aus dem Plan pflegen. Mit geändertem und entfallenem Code-Receipt prüfen. |
| S4-A21-P010-F01 | R2-I-P010 bestätigt die abweichende Codeauswahl auch für das benannte historische Ziel. | Bei Merge droht ein gemischter Stand. Kein tatsächlich vollzogener Rollback gemessen. |
| S4-A21-P111-F01 | R2-O reproduziert den falsch positiven Abschluss in beiden Modi. | Kapazität bleibt unbelegt. Jede erwartete ID genau einmal mit passender Antwort verlangen. |
| S3-A21-P116-F01 | R2-T bestätigt die inkompatible Auflösung statisch. Abbruch aus AC-116-C nachvollziehbar. | Der Typcheck endet vor dem fachlichen Vergleich. Erst mit sauberer Installation und vollständigem Vergleich freigeben. |
| S5-A21-P108-F01 | R2-V bestätigt die namespaceweite Auswahl in der Abbauroutine. | Fremde Daten im selben Namespace sind potenziell betroffen. Positivliste der eigenen Claims und Erhalt fremder Claims am Ende nachweisen. |
| Q004 · A09-P012 | [G und L](R2-Technik.md) zeigen andere Voraussetzungen für den dritten Erzeuger. Originalkennungen der Diamond-Fixture scheitern als Projekt-IDs. Erst nach konsistenter Präfixänderung vergleichbar. | Ein erfolgreicher Sonderlauf trägt keine allgemeine Produktfreigabe. Getrennte Parallelität ist zulässig. Kandidatenrevision und Publikationsreihenfolge für beide Wege belegen. |
| Q014 · A09-P012 | L zeigt bei eingespeistem request_fix für Blueprint und drei Finalstufen acht Ausnahmen direkt und im Replay. Der HTTP-Vergleich endet kontrolliert in blocked. | Reparaturziel oder erklärter Endzustand müssen nach Wiederaufnahme erhalten bleiben. Erreichbarkeit jedes Ereignisses aus dem realen Betrieb bleibt offen. |

## R2-I · Fachlicher Endzustand im Git-Index

Soll aus docs/use/maintenance.md 854–896 und scripts/gitops-rollback.mjs 31–51. Die Rückkehr muss die zusammengehörigen Auswahldaten übernehmen. [R2-Index.mjs](R2-Index.mjs) mit Node 24.24.0 und echtem Git unter Windows in einem leeren temporären Ordner ausführen, je Versuch mit zwei unveränderten Quellbäumen und LF. Der erste Parameter ist D, der zweite die jeweilige Zielrevision. Der Test initialisiert nur einen temporären Index. Die neun Dateien stammen direkt aus den jeweiligen Revisionen. Der Versuch isoliert die Staging-Grenze und führt keinen neuen Helm-Render aus.

| Probe | Zielcommit | Soll in runtime-code.json |
|---|---|---|
| R2-I wie in P110 und P003 | 0e5427a9392396026003be5816637242021f4520 | ec72a3aee0359e3c24729817406e6a8e92828392 |
| R2-I-P010 | e23f081d964dc29ecc50c0e3d192e0473e4c9e76 | adb96e1320427a802e8749fc3a99050a047eb513 |
| R2-I-P016 | aaee6ee9dd933af6833615fcd4f755d8909a7cf3 | 19e9d001f0fded09ece327d2566a9a814ca6e614 |

In allen drei Fällen sieben geänderte Pfade gegen D statt acht, da Bootstrap unverändert ist und releases/runtime-code.json mit fd3bc48db0e91b3c34ac3e7d0b79bd8572434131 zurückbleibt. Nach zusätzlichem Staging dieser Datei stimmen sämtliche neun Indexinhalte mit dem Ziel überein. Die abschliessende Assertion des ursprünglichen Zustands schlägt erwartungsgemäss fehl. Kein Push eines Rollbacks, kein PR, keine Aussage über Datenmigration. Das erste Ziel wurde aus den Belegen übernommen, keine erneute Ermittlung über die gesamte First-Parent-Historie.

P010 und P016 sind Vorfahren von D laut GitHub-Vergleich mit 308 bzw. 324 nachfolgenden Commits und jeweils null Rückstand des D-Zweigs. Beide selection.json wählen das jeweilige Verzeichnis. Vier Bundle-Blobs und die vier von gitops.mjs verglichenen Dateien in charts/gitops stimmen jeweils mit D überein. Namen, Namespaces und Helm-Releases entsprechen dem Scope von P123. Das unterscheidet diese Fälle vom dokumentierten frühen Abbruch P017. Die Gegenprobe belegt den Fehler **bei Übergabe dieses Ziels an den Index**. Sie garantiert keine vollständige Durchführbarkeit aller Vorstufen. Für P016 deshalb K06 FINDING, der reale Restore bleibt unbewiesen. Andere historische Verzeichnisse ohne passende Zielbindung werden nicht automatisch umgewertet.

## R2-O · Ausführungsbestätigung

[R2-Preflight.mjs](R2-Preflight.mjs) mit Node 24.24.0 und dem Original scripts/openclaw-concurrency-preflight.mjs als Argument. Ein lokales Prozessdoppel ersetzt OpenClaw. Erwartet wird die eigene Antwort PREFLIGHT_OK zur angeforderten Run-ID. In beiden Collector-Modi besteht die richtige Antwort. Ein Fehler ergibt OPENCLAW_PREFLIGHT_CHILD_FAILED:run:failed, eine leere Menge nach 220 ms OPENCLAW_PREFLIGHT_COMPLETION_TIMEOUT:0:1. Ein fremder Abschluss mit richtiger Antwort sowie die eigene ID mit WRONG ergeben jeweils passed. Vier Fehlentscheidungen in zehn Fällen, deshalb Exit 1. Z93 und 155–184 gegen Run-ID und Inhalt prüfen. Im Vorversuch waren ID und Antwort gemeinsam falsch. Die Wiederholung trennt die beiden Einflüsse. Kein Durchsatztest.

## R2-T und R2-V · Statische Kontrolle mit getrenntem Laufzeitbeleg

- P116. scripts/generate-plugin-sdk-types.mjs importiert compile vor der Auswahl von --check. Root-Override und Lock lösen js-yaml einmal auf 4.3.3 auf. json-schema-to-typescript 16.0.0 fordert ^5.2.3. Der Fehler an CORE_SCHEMA.withTags und die sechs Differenzen nach lokalem Versionswechsel stammen aus AC-116-C. Die zweite Beobachtung belegt, dass allein ein aufgelöster Import den Typabgleich nicht abschliesst. Kein eigener Neuinstallationslauf, npm fehlte und die externe Beschaffung war über das verfügbare Netz nicht möglich.
- P108. scripts/deploy.sh 2764–2777 wählt die verbleibenden PVCs über den Namespace aus. Der übergeordnete Eigentümercheck in run_destructive_teardown prüft nicht jeden Claim. Im Zweig ohne vollständige Namespace-Entfernung erreicht der Aufruf Z2804 die Bereinigung. Die Aufzeichnung mit Doppeln stammt aus AC108-B. Der eigene Shell-Versuch brach schon beim Start von sh unter Windows mit NtCreateDirectoryObject 0xC0000022 ab. Keine neue Laufzeitbestätigung und kein Eingriff in Ressourcen.

## R2-M · Generierte Quellen

[R2-Bundles.csv](R2-Bundles.csv) enthält alle 306 Gruppen. [R2-Massen.mjs](R2-Massen.mjs) lässt sich mit einer unveränderten LF-Kopie von D als einzigem Argument ausführen. Die Analysefunktionen liefen in V8 auf den vollständigen GitHub-Inhalten. Der eigenständige Node-Einstieg mit zusätzlichem SHA-256-Vergleich wurde nicht als Ganzes ausgeführt. Der Leser ist auf die an D beobachtete Syntax zugeschnitten.

1. Alle 102 Quittungen und 306 YAML-Dateien an D gegen das Inventar und gegen die jeweils vier historischen Git-OIDs abgeglichen. Für jedes Verzeichnis die historischen runtime-images.json mit code aus runtime-code.json als geordnete Schlüsselstruktur gegen receipt verglichen. Alle 102 stimmen. In 40 Fällen unterscheiden sich globaler Image- und Codecommit. Das allein ist kein Fehler. Die Rollenherkunft kann nochmals abweichen.
2. Alle 2’190’303 YAML-Zeilen, 210 unterschiedliche YAML-Blobs. Je Gruppe die geordnete Folge aus API-Version, Art, Namespace und Name sowie den Eigentümer geprüft. 9’388 Objekte, keine doppelte Kombination aus Art, Namespace und Name innerhalb eines Bundles. 1’326 gruppenweise Image-Einträge, darunter 918 aus ghcr.io/datrab in der Auswahl. 2’190 Secret-Namen und 3’366 Schlüsselnennungen gruppenweise abgeglichen. Keine Restabweichung. Der erste Leser übersah gefaltete Imagewerte in 204 Gruppen. Nach Korrektur des Lesers vollständige Wiederholung. Keine Behauptung über die Existenz der referenzierten Betriebsdaten.
3. P008 Buster mit leerer Ausgabe verletzt Objekt-, Image- und Referenzvergleich. Vier weitere getrennte Änderungen an Identität, Image, Referenz und Eigentümer treffen jeweils die zugehörige Kontrolle. Zusätzlich prüft [M](R2-Technik.md) den Original-Leser mit rekonstruierten Eingaben. Diese beiden Versuche haben unterschiedliche Fehlergrenzen.
4. Historische Verzeichnisbindung über selection.json stimmt in 62 Fällen, weicht in 38 ab und fehlt zweimal. An D wählen die Anwendungen Buster und Nova aus P123 und Prism aus P101. Das ist die deklarierte Auswahl. Tatsächlicher Synchronisationszustand, unabhängiger Vollrender aller Archive und Ende-zu-Ende-Reproduzierbarkeit bleiben offen.

## R2-H · A21-P109

[Einzelwerte](R2-P109.json) und [Tabelle der elf Einheiten](R2-Integritaet.md). Die Spalten in slice sind Nummer, erste und letzte Zeile, Feldanfänge, Referenzen, Kontextanfänge, Pfadzeilen, Felder mit Versionsabweichung, schwache Kontexte und Zeilen geänderter Werte. Über alle 20’411 Zeilen hinweg wurden die Strukturen zusammenhängend verarbeitet.

- 269 Felder in 15 Profilen, davon 203 mit Kontexten und 66 ohne Kontextkante, 32 mit Schema. Alle 6’474 Kanten lösen auf 1’188 benutzte Kontexte auf. In 75 Kontexten setzt sich der gefundene Bezeichner nur als längerer Name fort. Das betrifft 227 Kanten aus 34 Feldern. Ein Texttreffer beweist keine semantische Verwendung.
- Aus den D-Wertequellen 271 skalare Einträge gegen 269 gespeicherte geprüft. Argo fehlen accounts.ops-bridge-sync und policy.csv im Snapshot. Fünf ausgewählte Werte weichen in Z641, 10698, 11098, 11927 und 12055 ab. Betroffen sind Alloy und vier Image-Digests. Die konkreten Schlüssel stehen in changes und missing.
- Neun Versionsabweichungen betreffen 187 Felder. SPIRE hat Inventarbindung 0.31.1 bei deploy.sh-Default 0.30.0. Weder sämtliche 187 Werte noch der laufende Cluster sind damit als falsch nachgewiesen. Die historischen Archivinhalte wurden für S8 nicht vollständig neu erzeugt. Vor Freigabe die aktiven Bindungen neu auflösen und die tatsächlich gerenderten Felder gegen das aktuelle Soll prüfen.
