# S6 · Technische Nachverifikation

Stand D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9` auf Auditbasis `7c07daa1c9af1c3225fdb651c5def62c90726156`. Keine technische Gesamtfreigabe. S6 enthält ausschliesslich Vorschläge. Keine Änderung an den fünf Originalsträngen, keine Änderung am Produkt, kein Deployment und kein echter Pipeline-Lauf.

## Umfang und Ergebnis

Alle 215 Pakete aus A03–A08 und A15–A20, 1’237 Inventarpfade und 2’580 Kriterienpositionen. Die Zahl der Pfade bezeichnet den Paketumfang, nicht die Zahl erneut ausgeführter Dateien. 145 Pakete mit 355 BLOCKED. S1 bis S5 tragen 135, 40, 69, 25, 86 bei. Neun S1-Pakete ohne vollständige Kriterienlisten im Status sind über die Berichte erfasst. A09 und A21 bleiben ausser Betracht.

| Bearbeitung | Kriterien | Ergebnis |
|---|---:|---|
| Fachliche Gegenproben und konkrete Testversuche | 54 | 6 PASS, 5 FINDING, 43 BLOCKED |
| Ergänzender Vergleich des Go-Modulbestands | 26 | 26 BLOCKED |
| Originalbeleg und technische Voraussetzungen geprüft, ohne eigenen produktspezifischen Lauf | 275 | 275 BLOCKED |
| Gesamt | 355 | 11 vorgeschlagene Auflösungen, 344 BLOCKED, 0 N/A |

Die elf Auflösungen betreffen die Bewertbarkeit. Bei fünf davon ist eine Abweichung belegt. Die Zahl 54 ist eine Kriterienzahl, keine Zahl erfolgreicher Tests. Ein gemeinsamer Lauf kann mehrere Kriterien berühren. Die lokale Nachprüfung ist unvollständig. Für die 275 Positionen ohne eigenen Lauf bleibt die Originalblockade bestehen. Die reine Belegprüfung beweist nicht, dass jede weitere lokale Teilprobe unmöglich wäre.

## Vorschläge

| Paket/K | Vorschlag | Technischer Grund | Nachweis |
|---|---|---|---|
| A03-P019/K07 | FINDING S6-L01 | Warnungen für Queue und Konfiguration ohne Vorgangszuordnung trotz Run-ID | [Logger](diagnostics.md) |
| A04-P012/K05 | PASS | Neuer Eventtyp und definierte Frame-Ablehnung über acht Prozesspaarungen | [Nachprüfung](followup.md) |
| A04-P014/K05 | PASS | Vier Registrierungsarten über vier Modulendungen bis Discovery | [Erweiterungsfixture](node.md) |
| A04-P014/K06 | FINDING S6-N01 | Gleichzeitige Installation scheitert beim Rename, Abbruch hinterlässt Staging | [Installationsversuche](node.md) |
| A04-P020/K03 | FINDING AC420-C | Bekannter Standard-Buildfehler im vorgelagerten SDK trotz funktionierendem Zusatzprofil | [Build](node.md) |
| A04-P023/K05 | PASS | Ein lokaler Decoderwechsel wirkt über beide Eingänge bis ins Provider-Log | [Ausgabe](decoder.md) |
| A15-P001/K04 | PASS | Markierte und historische Referenzen sowie beide Archivprofile, einschliesslich Gegenproben | [Codec](probes.md) |
| A15-P001/K06 | FINDING S6-R01 | Neue Ablaufzeit kollidiert beim Neustart mit demselben Schlüssel | [Abbruch vor und nach Publish](probes.md) |
| A15-P004/K05 | PASS | Zweite Regel mit neuer Version, frühere Generation unverändert lesbar, Queryable-Doppel mit SQLite | [Generationen](prism.md) |
| A15-P007/K05 | PASS | Ein Eintrag ergänzt beide Projektionen, Text bleibt wirkungslos | [Richtungen](prism.md) |
| A18-P018/K06 | FINDING S6-C01 | Verwaister Recovery-Claim blockiert vier Folgeversuche im lokalen Ausschnitt | [AC5](linux.md) |

Drei neue S6-Beobachtungen L01, N01 und R01 gegenüber den zugeordneten K-Belegen. C01 bestätigt eine dort bereits beschriebene Gefahr erstmals in der Abbruchprobe. AC420-C wiederholt die bekannte Buildabweichung. Keine globale Deduplizierung gegenüber künftigen Phasen. Die im Test geänderten Varianten werden nicht als Produktfix gewertet. Insbesondere bleiben die bisherigen UTF-8- und Präferenzbefunde erhalten.

## Nachweisregister

[Fixierte Stände](pins.json) · [Originalauszüge](blocked.csv) · [Vollständige Zuordnung](results.csv). Schlüssel ist Paket plus K. source enthält den Bericht am jeweiligen Belegcommit. original_gap dokumentiert Ausgangslage und Restfrage, required_evidence das unveränderte zentrale K-Ziel. Die konkreten Wiedereinstiege und AC gelten zusammen mit dem verlinkten Originalbericht, insbesondere bei Kurzverweisen. A20-P006 enthält die K-Werte in einer Sammelzeile. results.csv ergänzt dazu den zugehörigen Absatz. Der Status in pins.json beschreibt den Zeitpunkt der Fixierung. Die unabhängige Schlussprüfung wird separat gegen den vollständigen Belegcommit dokumentiert.

* [Nachtrag zur ersten Gegenprüfung](followup.md) enthält die zusätzlichen Prüfungen von Eventtypen, SDK-Kosten, Journal, Projektionsfällen und Plugin-Auswahl.
* [Node](node.md) betrifft 21 Kriterien, darunter Ajv-Referenzauflösung, TTL, 64 MiB und ein Byte mehr, 4096/4097 Dateien, Abbruch und Journal. Keine Heraufstufung der Go-Übergabe durch isolierte Typprüfung.
* [Prozesse und Integrationen](linux.md) enthält Aufrufe, Kindprozesse und den Versuch zur Werkzeugbeschaffung. Zwei Observer-Originaltests wurden auch im [Modulvergleich](modules.md) ausgeführt. Wiederholungen nicht als zusätzliche Abdeckung zählen.
* [Messungen](measurements.md) enthält zehn Zuordnungsprüfungen bis 10’000 IDs und die drei gespeicherten Rendergruppen. [Build](build.md) umfasst sechs Vertragsfälle und vier Grenzprozesse, vier von sechs Chartfällen bestanden.
* [Prism](prism.md), [Bäume](trees.md), [weitere Proben](probes.md), [Decoder](decoder.md) und [Diagnose](diagnostics.md) enthalten die verwendeten Eingaben, Varianten, Negativfälle und Grenzen. Bei den sechs ausgewählten Retirement-Fällen bestanden nach Korrektur des Kindimports drei.

## Restarbeit

1. Linux mit wirksamen POSIX-Sperren, Verzeichnis-fsync, Prozessgruppen und delegierter Test-cgroup. Zuerst die begrenzten Dateisystem-, Abbruch- und Replayfälle aus node.md und diagnostics.md ohne Ersatz der Sperren wiederholen.
2. Go mit vollständigem Modulzugriff, Helm 3.22.2 und externe Charts beschaffen. Die zwei Helm-Buildpfade getrennt prüfen. Erst danach AC-028-A, die AX41-Exporte und Registry-/Envoy-Tests frisch rendern. DNS 6, fehlender Go-Bootstrap und lokale Werkzeugversuche sind in den Einzelberichten dokumentiert. Die GitHub-Dateischnittstelle lieferte Quellen und JS-Werkzeuge, keine installierte Linux-Umgebung.
3. Lokales PostgreSQL mit passender Erweiterung, Redis und isolierte Browser-/Dienstfixtures. S6-HTTP scheiterte bereits am Loopback mit EACCES. SQLite und Recording-Writer beantworten nur die jeweils abgegrenzten Teilfragen. Für Betriebs- und Rollenfragen werden separate Testidentitäten und isolierte Plattformvoraussetzungen benötigt. Kein Ersatz durch produktive Zugriffe.
4. Für Lastfragen vor Bewertung Zielprofil und akzeptierte Grenzwerte festlegen. Die beobachteten Ressourcenwerte sind kein Budget. Echte Pipeline- oder Deploymentnachweise sind hier ausdrücklich ausgeklammert.

## Abgleich nach der Fixierung

Erneuter Statusvergleich vor Übergabe an die Gegenprüfung. Alle fünf Spitzen hatten sich bewegt. Für die 215 eingeschlossenen Pakete blieben Status CROSS_CHECKED, evidence_commit und review.commit gleich. Keine Übernahme späterer Arbeiten.

* S1 `858f3252cdd54deff4ac4f05b171067a333e0d1f`
* S2 `f8a8bf172964107214923c6f035f43dd677805e2`
* S3 `b509fb2d630f133c184d0645e667b24479a2b0eb`
* S4 `d9ebc467c157ef745e41eb07796194eab8c9a0a1`
* S5 `dc6a8d168dfff28da3448d7649a97500b85dfcbc`
