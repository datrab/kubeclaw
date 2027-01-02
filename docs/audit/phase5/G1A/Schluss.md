# G1A · Abschluss der Gegenprüfung

**Unabhängig geprüft und als Auditlieferung bestanden.** Branch audit/p5-g1a, Fachcommit [3e9fd8f49424534dcdd860c1c773f13b69281c42](https://github.com/datrab/kubeclaw/commit/3e9fd8f49424534dcdd860c1c773f13b69281c42). Der nachfolgende Schlusscommit ergänzt nur dieses Protokoll. Keine Freigabe einer Zielarchitektur, Migration oder Löschung. F1 bleibt offen.

[Erkenntnisse](Erkenntnisse.md) · [Zuordnung](Zuordnung.csv) · [Einzelurteile](Gegenurteil.csv)

## Grundlage und Arbeitsteilung

| Stand | Revision und Reichweite |
|---|---|
| Auftrag und Befundregister | e03186367ecd91bd96e9aa6a17f0adc2c39ad5b9 mit [Zuteilung](../Zuteilung.csv), [Prüfsoll](../Pruefsoll.csv) und [Querschnitt](../Querschnitt.csv) |
| Phase 3 | ae7bd5a1652eb1decae30ee05b05d96deea5d07c · lokale und statische Belege Q1–Q6, 52 zugeteilte Beleg-IDs in 17 Originaldateien. Einseitige Spuren Q1 und Q5 sind Suchhinweise, keine Löschbelege. |
| Phase 4 | ce3a00108f8cb04bb8c577d4ba9398bc8f1f1f5e · Teamprotokolle T01/T02, lokale Teilproben einschliesslich Node 24.24.0 und 26.15.0, Git 2.56.1 bei E06-Kill. Exakte Umgebung je Variante im Laufprotokoll. |
| Produkt D | ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9 · statischer Vergleich. M und E33 liefern keine G1A-Produktaussage. |

Der Hauptprüfer hat die Quellen neu zugeordnet, Produktanker und Protokolle verglichen, die Einzelurteile und Vorschläge formuliert und auf GitHub gesichert. Der Subagent **vertrag** verfolgte die Auswahl vom Einstieg bis zu Planung und Reparatur. **empfaenger** prüfte rückwärts von Git, Freigaben und Summary. **qa** formulierte vor dem Fachcommit eigene Erwartungen an Wiederanlauf, Graph und Änderungen und prüfte anschliessend die drei fixierten Dateien unabhängig. Keine weiteren Produktversuche, Live-Aufrufe oder Änderungen am Bestand. Vorhandene Gegenbelege reichen zur Begrenzung der Aussagen aus.

## Mengen und Gegenkontrolle

| Prüfung | Ergebnis |
|---|---|
| Befunde | 220 aus 110 Ursprungspaketen A01–A11, 188 verschiedene Produktanker. 0 P0, 21 P1, 148 P2 und 51 P3. Die P1 sind einzeln zugeordnet. |
| Querverweise | 52 BELEG, 5 FALL, 20 ZUSATZ. Identische IDs in verschiedenen Gruppen bleiben getrennt. |
| Varianten | 378 Verweise auf 151 verschiedene Kombinationen aus Session, Fall und Variante. 77 PASS, 52 FINDING, 22 BLOCKED. E01 hat 16, E03 34, E04 25, E05 30 und E06 46 Zeilen. |
| Gegenurteile | 237 Belegt, 51 Einzugrenzen, 9 Offen, 0 Widerlegt. Diese Zahlen betreffen die Reichweite der früheren Aussagen. |
| Entscheidungsbedarf | 49 BELEGT, 243 ABNAHME, 5 VOR_ENTSCHEID, 0 BESTAND. |
| Integrität | 297 eindeutige Schlüsselpaare und 297 eindeutige Prüfungen in beiden Richtungen. Zehn auflösbare Erkenntnis-IDs. Keine fremden oder fehlenden Schlüssel, leeren Felder oder verwaisten Prüfungen. |

Die Hauptprüfung hat alle 302 Einstiegs- und Empfängerangaben der 151 Varianten gegen 72 D-Pfade mit Git-Blob-ID und Zeilenobergrenze kontrolliert. Die unabhängige QA verglich die drei GitHub-Blobs mit den geprüften Kopien, die 297 Einstiegsreferenzen und 77 zusätzlich ausgewiesenen Empfänger-OIDs mit D sowie die Ursprünge und Berichtszeilen. Die Befundzeilen verwenden als Einstieg den Produktanker des Pakets, als Empfänger den jeweiligen Anschluss oder Paketbezug. Die Detailprüfung zu K01–K12 bleibt im verlinkten Ursprungspaket. Keine Zählung als 297 unabhängige Fehler oder neu ausgeführte Tests.

## Fachliche Gegenkontrolle

- **Andere Messstelle für G1A-01.** Vom Git-Ziel aus ergibt E06-Control einen zusätzlichen Commit, E06-Kill und E06-Delay jeweils zwei bei einer Zusatzbuchung. Die stärkste Gegenposition ist E06-MergeReplay. Nach Prozesswechsel bleibt HEAD ac7d7e1c mit einem Merge erhalten. skills/common/plugins/git-workspace/src/operations.ts 99–108 und 120–145 liest den Stand zurück und serialisiert prozesslokal. Das begrenzt die Empfehlung auf ungeklärte oder nicht stabil gebundene Wirkungen. Eine zusätzliche zentrale Warteschlange folgt daraus nicht.
- **Positiver Rückweg.** Vor git.sync fordert blueprint-sync/src/stage.ts 18–25 die geprüfte Quelle an. source-approval.ts 46–64 verlangt beim konfigurierten Review das richtige Subjekt und bei Findings zusätzlich passenden Berichtsdigest, Erzeugerstufe und Zustimmung. Deshalb belegt R15 nur die Auswahl. Zusätzlich zeigt Q6-D14 ohne Ausgangsbefund am lokalen Leser docs/use/workflows/examples/local-core.mjs 103–150 die Zuordnung von Ereignis, Checkpoint, Wirkung und quittierter Sequenz. Der frühere Lauf enthält 47 Artefaktbytes und 27 Telemetrieeinträge. Ein externer Collector bleibt ausserhalb dieser Aussage.
- **Widersprüche.** Alle acht Wechsel sind in Erkenntnisse.md einzeln gegen beide Prüfstände aufgelöst oder begrenzt. Zwei neue Gegenbeispiele schränken eine positive Aussage ein. Sechs weitergehende Prüfungen bleiben offen. Q1-R08 behält den K12-Befund. Offene Varianten bleiben auch bei übergeordnetem FINDING erhalten. Die gleiche Signalausnahme in A10-P001 und A10-P002 zählt als eine Ursache mit zwei Beobachtern.
- **Nachprüfung.** Keine fachliche Korrektur am geprüften Commit erforderlich. Erneute Registerauswertung und beidseitige Mengenprüfung nach dem unabhängigen Urteil unverändert bestanden.

## Was vor einer konkreten Wahl fehlt

| Option | Offener Nachweis | Tragfähiger Weg ohne diese Option |
|---|---|---|
| Alte Aufträge weiterführen oder Leser streichen (Q010, Q011, Q3-P04) | Pausierte Versionen und externe Importnutzer erfassen. Je Altmodus nach Neustart Manifestbytes und Entscheidung mit der gespeicherten Fassung vergleichen. | Neue Aufträge getrennt beginnen, bestehende Leser für Altstände erhalten. |
| Bestehende Freigaben automatisch weiterverwenden (Q5-R12) | Entzug der Hostberechtigung vor und nach Versuchsbeginn am autoritativen Empfänger nachweisen. | Vor neuer Wirkung aktuelle Berechtigung einholen. |
| Mehrere Besitzer gleichzeitig auf dasselbe Ziel schreiben lassen (Q1-G11) | Zwei getrennte Schreiber am selben Parent mit Besitzerwechsel und verspäteter Antwort. Nur der weiterhin berechtigte darf veröffentlichen. | Kandidaten parallel erzeugen, Integration je Ziel ordnen. |

Diese fünf Quellverweise betreffen drei bedingte Entscheidungen. Sie sperren keinen Entwurf mit den genannten engeren Zusagen. Die übrigen offenen Laborgrenzen sind in den Einzelurteilen dokumentiert. Ein vollständiger F1-Durchlauf und die einzelne Entnahme von A2 bleiben Abnahmen am Neubau.

## Nachrechnen

Am Auftragsstand mit Python 3.12.16 aus dem Repository-Stamm erfolgreich ausgeführt. Beide Differenzen waren leer.

```sh
python3 docs/audit/phase4/auswertung.py
python3 docs/audit/phase5/index.py | diff -u docs/audit/phase5/Pruefsoll.csv -
python3 docs/audit/phase5/aufteilung.py | diff -u docs/audit/phase5/Zuteilung.csv -
```

Für die Lieferkontrolle Zuteilung auf session gleich G1A filtern. Die Paare aus quellgruppe und quellschluessel beidseitig mit Zuordnung und Gegenurteil vergleichen, Eindeutigkeit vor Mengenbildung prüfen. Über pruefung_id dasselbe Paar fordern. Jede erkenntnis_id muss eine Überschrift in Erkenntnisse.md treffen. Varianten aus Querschnitt über Session, Fall und Varianten-ID im Teamprotokoll auflösen. Die Vereinigungsmenge muss genau die fünf Fälle abdecken.
