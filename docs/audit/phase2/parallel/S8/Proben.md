# S8 · Reproduktion und Reichweite

Produkt D aus [revisions.json](revisions.json), Windows, Node 24.24.0. Neue S8-Proben, keine Ausführung gegen Live-Systeme. Isolierte Teilkopie mit unveränderten Git-Bytes. Für die Wiederholung eine temporäre D-Kopie ohne Zeilenendenkonvertierung verwenden. Die Skripte prüfen die Blob-IDs. Die Bezeichnungen in den CSVs entsprechen den Dateinamen ohne Endung. Jede Kombination aus Paket, K und Skript bezeichnet eine lokale AC. Sollquellen sind die genannten Verträge in D und die referenzierten AC der Berichte. Tests auf Auditbehauptungen prüfen deren Gültigkeit auch dann, wenn eine Produktvorgabe fehlt.

```sh
node probes.mjs "$D"
node effects.mjs "$D"
node recovery.mjs "$D"
node boundaries.mjs "$D"
node controls.mjs "$D"
```

D ist hier der Verzeichnispfad. Jeden Befehl separat starten, die letzten beiden melden auf D absichtlich einen verletzten Sollwert. In der Vorbereitung verglich eine zusätzliche Forge-Identitätsassertion bei doppelter ID fälschlich das erste Objekt mit dem ausgewählten letzten Objekt. Die Prüfung der Referenzidentität nutzt nun eine eindeutige ID. Der separate Doppelfall hält weiterhin den Unterschied der Ausgaben fest.

## Stichprobe

Je Gebiet ein nachvollziehbarer Vertrag mit kleiner, lokal prüfbarer Oberfläche, darunter ein deklarativer und ein ausführbarer Pfad je nach Paketart. Die Auswahl deckt alle fünf Stränge ab. Keine Zufallsziehung und keine Hochrechnung. Zusätzliche Pfade wegen Zustandsübergängen, vermischter Nachweisarten oder widersprüchlicher Grenzen. [pass.md](pass.md) enthält Reproduktion, Soll, Ist und Einschränkungen der ergänzenden Versuche, darunter die Stichproben A07 und A08.

| Paket und K | Erwartung und Messung | Reichweite |
|---|---|---|
| S1 A03-P003 K02 | AC33-D. UTF-8 mit Umlaut und Emoji ergibt 39 Bytes. 39 akzeptiert, 38 liefert Identität im Ablehnungspfad. Null, Leerstring, Bruch und übergrosses Limit verworfen. | routing.ts, keine Redis- oder ENV-Integration |
| S5 A04-P001 K02 | Katalogpfad und Name passen zum Ziel kubeclaw-ops, Version 0.2.0. Geänderter Name stimmt im Vergleich nicht überein. | Zuordnung, kein Loaderlauf |
| S1 A05-P003 K01 | AC53-A. 20 verschiedene Ziele, ausser Reexporten kein Code im Index. | Keine unabhängige Auflösung aller 29 Werte |
| S5 A06-P001 K01/02 | AC-C/E. Einzige include-Wurzel pipeline.ts. Import ergibt 42 ohne CLI, Direktstart übergibt --project x und Exit 7. Injizierter CLI-Fehler führt zu 1 mit Marker. | Originale Fassade, Core und CLI als Doubles |
| S4 A15-P001 K03 | Architekturleser und echte SDK-Wertfunktionen. 13 UTF-8-Bytes gültig, anderes Objekt, falsche Länge, leerer Digest und fehlender Wert abgewiesen. | Lokale Antwortprüfung ohne Store oder Wait |
| S1 A16-P001 K01 | Manifest liefert request und receipt. Projektion mit 0, 256 und 4097 Zeichen bleibt innerhalb 256/4096, leere Mention-Liste. | Lokaler Formatter, keine Zustellung |
| S2 A17-P005 K01 | AC1. Beide Manifestexporte erreicht, je ein Aufruf an telemetry.emit/append bzw. artifacts.write/put_json, Wert 1 erhalten, Testfeld maskiert. Beide reichen DENY weiter. | Echter SDK-Wertcode, aufgezeichnete Empfänger, keine Grant-Prüfung |
| S3 A18-P015 K02/03 | AC15-T/N. 8080 und 0.0.0.0 als Defaults, 0 und Loopback übernommen, 65536 verworfen. Vier direkte Versionen und zwei Overrides stimmen mit Auflösung überein. | Config und Lock, kein Listener oder Image |
| S4 A19-P004 K01 | AC19-4-R. Sieben Einträge neben der Wurzel und stimmige ioredis-Version. | Lock-Inhalt, keine Installation |
| S4 A20-P005 K03 | G/H. 70/10 und 100/18 stehen in zwei Profilen, beide Namen in zwei Schleifen. | Statische Referenzen, keine Behauptung des Toolaufrufs |
| S2 A04-P024 K02 | AC24-R1. Gruppe direkt 25, Runner 40, bei Sandbox mindestens 250 ms. Deadline aus Gruppenwert. | Quellvergleich, keine Wiederholung der Linux-Prozessbereinigung |
| S2 A05-P002 K06 | Recovery vor Admission. Leerer Bestand ohne Aufruf, Cache unter Sperre ohne seal. Bei gescheitertem Cleanup, offener Phase und Lesefehler jeweils fence nach unlock. Unterbrochener Versuch einmal versiegelt, zweiter Lauf nur gelesen. | Originale Schleife, Journal, Owner und Ergebnisaufbau simuliert. Keine echte Sperre oder Crash-Persistenz |
| S5 A15-P013 K07 | Leere Liste bei Visual abgelehnt, bei Forge ohne Auftrag leer, unbekannte Ziel-ID abgelehnt. Doppelte ID liefert zwei Visual-Pfade und den letzten Forge-Pfad. | Mapper, keine Jobausführung |

## S8-Prism · A15-P013 K01/K02/K05/K08

Die Aussage „feste Viewports“ in K02 und AC-R3 gibt für compact 390 × 844 vor. Der Folgeaufruf mit eigenem Projekt und frischen Eingabedaten soll dieselbe Grösse erhalten. Keine Annahme über Schreibrechte eines externen Nutzers.

1. Neuer Prozess, eindeutige ID, einmal compact abrufen. Ohne Änderung liefert der zweite Aufruf 390. Auch das Ändern eines structuredClone auf 17 lässt das nächste Ergebnis bei 390.
2. Breite im ursprünglichen Rückgabewert auf 17 setzen. Ein neuer Aufruf mit anderer Projekt-ID liefert 17. Referenzgleichheit ist wahr. wide bleibt 1440. controls.mjs meldet 17 !== 390. boundaries.mjs beobachtet denselben Effekt getrennt.
3. index.ts gibt einen Eintrag der Modultabelle direkt zurück. as const schützt diesen Wert zur Laufzeit nicht. Das ist ein gemeinsamer Befund für vier Beurteilungen. Die Eigentümerzuordnung stimmt, die behauptete Reinheit und bedingungslose Wiederverwendbarkeit gehen zu weit. Für K08 ist nur die Isolation des lokalen Ergebnisobjekts betroffen. Kein Beleg für Änderungen durch einen produktiven Verbraucher, eine Mandantenverletzung oder einen Effekt über Prozessgrenzen hinweg.

Vorschlag für spätere Umsetzung nach Prüfung aller Leser und des erwarteten Mutationsvertrags. Bei veränderlichen Ausgaben je Aufruf eine eigene kleine Kopie liefern. Bei zugesicherter Unveränderlichkeit den Vertrag und die Durchsetzung gemeinsam testen. Ein alleiniger Neustart löst die Kopplung innerhalb eines Prozesses nicht.

## S8-Dokumentation · A19

Die README unter docker/runtime-binaries beschreibt Go-Locks, zentralen Compiler, Regeneration, Ausführung und Scan. build.sh enthält eigene Zweige für kubectl, rootlesskit, shfmt und tflint. kubectl und RootlessKit sind ausdrücklich erwähnt, für die beiden anderen gilt die allgemeine Anleitung zu den Modulverzeichnissen. Die Probe widerlegt nur den Ausschluss des Vergleichs. Für ein belastbares Gesamturteil fehlen die dokumentierte Aktualisierungsfolge und ihre Resultate je Werkzeug. Die vier BLOCKED-Vorschläge halten diese Prüfung offen. Sie behaupten keinen falschen Build.

### Vorhandene Nachweise in den Partnerpaketen

Die vier K12-Ausschlüsse in S1 unterscheiden sich von der Behandlung der zugehörigen Modulpartner in S2. Das jeweilige K12-PASS in S2 gilt für den bezeichneten Teil der Anleitung. S8 verlangt keine historische Rekonstruktion. Die Prüfung soll den heute beschriebenen Aktualisierungsweg auf D schliessen.

| Werkzeug | S1 | S2 | Bereits belegt |
|---|---|---|---|
| kubectl | P008 | P027 | Identischer Einstieg, zwei Versionsziele und ausführbare Ausgabe im eigenen Verzeichnis |
| rootlesskit | P028 | P009 | Modulbindung, Versionsvergleich und Abweichungsprüfung R-Lock-A/B |
| shfmt | P030 | P011 | Versionsprüfung und lokale Summenbindung, 28 Sätze im Neuaufbau |
| tflint | P031 | P012 | Versionsprüfung und lokalisierte Abweichung, 1127 Sätze im Neuaufbau |

Für jedes Paar die vorhandenen Ergebnisse gemeinsam referenzieren. Noch offene Schritte der Regeneration samt Ausführung und Scan am gleichen Werkzeugstand nachvollziehen. Ein vollständiger Partnernachweis kann eine Wiederholung ersetzen. Die Möglichkeit der Wiederverwendung ist der Grund, die vier Zellen als Nachweisaufgaben offenzuhalten.

## Grenzen

Die GitHub-Anbindung lieferte Dateien und Vergleichsdaten. Git über den lokalen Netzwerkzugang, die npm-Registry und go.dev waren per DNS nicht erreichbar. Kein Standard-npm-Cache, kein lokales npm oder Go im PATH. Die Installationsgegenproben aus pass.csv bleiben offen. Aus vorhandenen statischen Vergleichen folgt keine Ablehnung beim Installer. Keine produktiven Zugriffe, kein Helm- oder Clusterlauf und kein unabhängiger Neuaufbau der Images durch S8. Bei Wiederaufnahme zuerst die vier Installerfälle mit vollständigen Eingaben auf D testen, danach den K12-Vergleich einschliesslich Regeneration abschliessen.
