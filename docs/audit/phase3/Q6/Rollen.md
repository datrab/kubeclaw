# Q6 · Agenten ohne Chatverlauf

24 getrennte Prüfentscheidungen. Vier PASS, 18 FINDING und zwei BLOCKED. D und Auditbasis gemäss Q6-Auftrag. Die Nummern führen zu den beidseitigen Belegen in Rollen.json.

Nova braucht Projekt und Plattform, die vorab gebundene Revision und beim Wiederanlauf die bisherige runId. Die alte Beispielanweisung führt bereits beim Argumentparser auf den falschen Weg. In der gewählten Auslieferung wird der detaillierte Text aus Nova-Values gar nicht über die Workspace-ConfigMap eingebunden. Lesbare Anweisungen im Baum sind deshalb kein Beleg für die Eingabe des Modells. Ob historische Dateien aus dem Volume weiterwirken, ist ohne Sessionbeleg unbekannt.

Ein Agent kann an D den expliziten Import und den Compiler über den Projektleitfaden finden. Die sichere Entscheidung über eine Blockade erfordert zusätzlich den Sessionadapter und den Parser. Ein formal korrekter Forge-Bericht kann bei erfolgreicher Zustellung als ungültig enden. Bei Echo verdoppelt sich im isolierten Builder der variable Inhalt. Eine einmalige Bundle-Referenz ist zu testen, bevor an der Evidenzmenge gekürzt wird.

Isolierte Gegenproben unter Node 24.24.0 und Bash. Beim Sync-Test ersetzten relative Verzeichnisse input und output die beiden Mountpfade in deployment.yaml 468–477. Ein erster Versuch mit kollidierender absoluter Pfadersetzung war ungültig. Wiederholung ergab alt, neu und ohne Quelle alt. Beim Terminalvergleich erfasst erst der vollständige Präfixsatz die SDK-Regel eindeutig. Die Pfadbeschreibung im Forge-Schema enthält ebenfalls current working directory. Keine Modellaufrufe und kein Zugriff auf laufende Systeme.

## Was ein neuer Agent wissen muss

| Situation | Erforderliche Information und tragfähige Quelle | Fehlentscheidung vermeiden |
|---|---|---|
| Projekt anlegen | SKILL.md, kanonischer Projektvertrag, Plattform, Compiler, explizite Quelle und Modulanforderungen (R03–05) | Ein Scaffold ist noch kein Startauftrag. Alte Redis-Anweisungen und der PR-13-Cloudauftrag sind keine Wiederanlaufpfade. |
| Forge meldet Blockade | Fachstatus, Sessionzustand, integrierte Revision und Subject separat abgleichen (R04, R06, R23) | Eine alte Blockade nicht durch Löschen der Historie oder blindes Wiederholen übergehen. |
| Echo braucht Quellen | Einzel- oder Slice-Modus, gebundene Kandidaten, Anforderungs-ID, zulässige Evidenz (R07–13) | Bei mehreren Slices laufen zunächst die Dispatches. Eine einzige Kontextnachfrage genügt danach zur Ablehnung beim Zusammenführen. Quelljobs mit vollständigen IDs können fachlich unvollständig bleiben. |
| Buster bewertet ein Ergebnis | Nativer Effekt je Knoten, Lauf und Versuch, Diagnose separat (R14–15) | Ein positives Flag kann eine Auslassung beschreiben. Eine Diagnose führt keine Reparatur aus. |
| Architektur und Berichte | Aktuelle v2- bzw. v4-Paare aus Builder und Parser, bestätigte Quelle, Beleg-IDs (R16–18) | Bei Positivtests veraltete Aufrufe erkennen. Der Status generated bestätigt keine Tatsachenwahrheit. |
| Prism soll einen Entwurf ändern | Originalsession, konkretes Dokument, erwartete Revision, Job, Fence und Generation (R20–22) | Diskussion, Variantenauftrag und Änderung voneinander trennen. Keine implizite Bestätigung durch Chat. |

**Ergebnis ohne Chatverlauf.** Selektiv möglich. Eingaben und Vertragsgrenzen sind aus dem Repository rekonstruierbar. Der Starttext allein trägt weder den Wiederanlauf noch die Rollenzuordnung. Die Rollen Forge und Echo werden über Stage-Aufträge konkret, Buster hat neben dem nativen Gate einen optionalen Bewerter und einen gesonderten Diagnostiker. Für Nova und Buster enthalten die ausgewählten Manifeste keine /init-workspace-Mounts. Die bestehende PVC-Belegung und zusätzliche OpenClaw-Systemtexte sind unbekannt. Das ist eine statische Szenarioprüfung mit isolierten Funktionsproben, keine Verhaltensstudie mit neuen Modell-Sessions.

## Ableitung und Grenzen

Vorwärts wurden Workspace-Schlüssel, Setup- und Alttexte, Stage-Builder, SDK, Fixture- und Prism-Aufträge verfolgt. Rückwärts wurden sessions_spawn, Ergebnisparser, Entscheidungsartefakte, Review-Reconciliation, Prüfberichte und Prism-Controller als eigene Einstiege ausgewertet. Das zusätzliche Auftragsformat R19 blieb ohne belegten produktiven Empfänger. R24 führt nur in einen historischen Prozess. Für beide bleibt externe Nutzung offen. Zuordnung über refs in Rollen.json. Wiederholte Paketbezüge ergeben keine neuen Registerbefunde. Die neuen Beobachtungen zu Übertragungsmenge, Slice-Anweisung und Modusunterschieden sind mit der jeweiligen Q6-R-Nummer bezeichnet.

Für R17 und R18 wurden nur die Originalparser und ihre lokalen Hilfen aus protocol.ts ab Zeile 2 in isolierten Dateien ausgeführt. Der Import zur Bundlevalidierung wurde weggelassen, die Validierung selbst nicht ausgeführt. Beleg x, Lauf R und Versuch 1. R04, R14, R16, R19–22 verwenden unveränderte lokale Module. R07 misst die SDK-Serialisierung unter den in der Zeile ausgewiesenen Doubles. Bei R20–22 enthielt preferences den synthetischen Marker sowie generationId g, snapshotDigest x und einen leeren Snapshot. Messung bei revise mit korrektem Operationsnamen wiederholt. Alle Gegenproben ohne ausgewiesenen Lauf sind statische Verzweigungsvergleiche. Keine Hochrechnung auf gespeicherte Präferenzen, Providerkosten oder tatsächliche Token.

## Entscheidungsoptionen

- **Spec Driven Development und SOLID.** Outputregeln und unabhängige Gegenbeispiele an der Stage halten, Transport und Wiederanlauf am Adapter. Eine neue Rolle muss mit gültigem Ergebnis, fehlendem Kontext und widersprüchlichem Status prüfbar sein. Den Fachentscheid beim Empfänger lassen.
- **DRY und KISS.** Die wiederholten Identitätsverbote im Forge-Auftrag und SDK auf eine kurze, gemeinsam geprüfte Regel reduzieren. Das doppelt eingebettete Bundle zuerst mit gleicher Evidenz gegenprüfen. Die eigenständige Prüfung am Empfänger erhalten. Stufenabhängige Sonderregeln wie Erweiterung bei Echo ausdrücklich getrennt beschreiben.
- **YAGNI.** Keine weitere Promptbibliothek einführen. L02 bleibt bedingt. Q3 prüft Paketnutzer, Rollback-Version und Alttexte. Q4 prüft den tatsächlich gewählten Render, Dateiprojektion, Session und Ablehnung unzulässiger Aktionen. Keine Übernahme von Ausführungsrechten aus einer Anleitung.
- **Phase 4 zuerst.** Bei gleicher Revision erfolgreiche Zustellung einer fachlichen Blockade und Neustart nach ausbleibender Bestätigung prüfen. Pro Versuch müssen Status, identischer Beleg und höchstens eine Integration sichtbar bleiben. Anschliessend Slice-Nachforderung und Skip am Pflichtgate sowie einen abgebrochenen Prism-Schreibaufruf prüfen. Phase 5 erhält die strittigen Einstiege und L02, Phase 6 die Erhaltungskriterien je Vertrag.
