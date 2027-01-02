# G1E · Schlussprüfung am 02.01.2027

**Prüfbereich** · ClawDeck, Agenten und Dokumentation. [Erkenntnisse](Erkenntnisse.md) · [Zuordnung](Zuordnung.csv) · [Gegenurteile](Gegenurteil.csv)

| Stand | Commit |
|---|---|
| Auftrag und Register | e03186367ecd91bd96e9aa6a17f0adc2c39ad5b9 |
| Phase 3 | ae7bd5a1652eb1decae30ee05b05d96deea5d07c |
| Phase 4 einschliesslich zentraler Prüfung | ce3a00108f8cb04bb8c577d4ba9398bc8f1f1f5e |
| Produkt D | ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9 |
| Fachcommit auf audit/p5-g1e | [323b1b89](https://github.com/datrab/kubeclaw/commit/323b1b89388aced7705e0756177c55db7df18114) |

Die Hauptsession hat Paketbezüge, Urteilswechsel, P1, Varianten, Codepfade und die Schlussfolgerungen für den Neubau bearbeitet. Zwei getrennte Prüfer haben die aktiven Einstiege und die heutigen Empfänger mit positiven Gegenproben verfolgt. Der dritte Prüfer formulierte vor der Lieferung eigene Erwartungen und erhielt anschliessend den festgeschriebenen Fachcommit.

## Nachrechnung

Im isolierten Arbeitsverzeichnis wurden die unveränderten Auditquellen über GitHub gelesen. Die drei Befehle aus dem [Auftrag](../Auftraege.md) ergaben 36 Fallbilanzen, 319 offene Proben, 776 Querschnittszeilen und leere Differenzen für 2’125 Indexzeilen und 2’901 Zuteilungen. Die Produktprüfung stützt sich auf D und vorhandene lokale Protokolle. Keine Wiederholung der Produktläufe, keine Live-Tests, keine Aussage zu M. F1 bleibt offen.

| Abgleich | Ergebnis |
|---|---|
| Zuteilung G1E gegen beide CSV-Dateien in beide Richtungen | 344 Paare je Datei, 259 Befunde, 62 Belege, 20 Zusatzaufträge und 3 Fälle. Null fremde, doppelte oder fehlende Paare |
| Ursprung | 225 A23 und 34 A24. 3 P1, 168 P2, 88 P3. Alle 259 mit Befund-ID im Kriterienregister des Ursprungspakets. 196 unterschiedliche D-Pfade mit Git-Objekt im jeweiligen der 136 Paketberichte abgeglichen |
| Verweise | 344 eindeutige Prüf-IDs, 11 Themen, beide Kopfzeilen geprüft. Keine leeren Pflichtfelder oder verwaisten Prüf- und Themenverweise |
| T08 über Session, Fall und Variante | E30 35, E31 117, E32 62. Zusammen 95 PASS, 91 FINDING, 28 BLOCKED. Jede der 214 Zeilen im Querschnitt wiedergefunden |
| Gegenurteile | 261 Belegt, 79 Einzugrenzen, 4 Offen, 0 Widerlegt |
| Entscheidungsbedarf | 180 BELEGT, 154 ABNAHME, 9 VOR_ENTSCHEID, 1 BESTAND |

Die Anzahl Prüf-IDs bildet Quellperspektiven ab. So erscheint T05-A23-P029-F03 als Befund und als Zusatzauftrag. Beide beschreiben dieselbe Eigentumsfrage. Die 28 blockierten Varianten bleiben auch unter einem FINDING erhalten. Die vier offenen Gegenurteile betreffen Q3-P24, Q6-R15 mit seiner Zusatzprobe und Q3/10. Der spätere Import einschliesslich EEXIST nach Prozessende schliesst die offene Berechtigungsprüfung in Q3/10 nicht.

## Gegenprobe zur stärksten Empfehlung

Ein vollständiges zweites Ereignisarchiv wäre eine mögliche Antwort auf die Herkunftslücke. D zeigt, dass der gespeicherte Projektgraph bereits Aufgaben, Anforderungen, Prüfumfang und Basis enthält. Wo er selbst den freigegebenen Eingang darstellt, genügt seine unveränderliche Bindung. Bei vorgelagerter Übersetzung fehlt der Rückverweis auf das ursprüngliche Anliegen. Die Quellfassung nur einmal autorisiert vorhalten. ClawDeck braucht die überprüfbare Verbindung und die Möglichkeit, unbekannte Herkunft auszuweisen.

Der unabhängige Messpunkt für Vollständigkeit ist die beim Produzenten festgelegte Pflichtmenge samt Belegbytes. E30-race widerlegt die einfache Regel „weniger Zeilen als Versuche bedeutet Verlust“. Die Folgeseite schliesst die Lücke. E30-gap zeigt einen bleibenden Unterschied bis zur Rücklage. Eine kurze Seite löst Nachlesen aus, eine bestätigte Differenz bleibt sichtbar. Als positive Funktion ohne erforderlichen Ausgangsfehler führt E30-issues von der generierten Anzeige bis zum Register zurück. Titeländerung und abgelehnte doppelte ID unterscheiden echte Ableitung von einer bloss kopierten Seite.

**Beide Wechsel bleiben nachvollziehbar.** Phase 3 Q5/events/edges.json Q5-E21 prüfte die gesperrte Vorschau und grenzte das Mischlayout bereits bei Q5-O06 ab. Die zusätzliche Inventarfrage scheitert im Mischbestand. Der frühere Löschschutz bleibt belegt. Q4/R.json R15 hielt Archiv-Neustart und Besitzer schon unter K06 und K08 offen. Die neue Grenze betrifft den Start und Rückweg im gepinnten Image. Die drei positiven Textproben bleiben gültig.

## Was Phase 6 wirklich entscheiden muss

Neun markierte Zeilen bedeuten acht bedingte Optionen. Q6-R15 und Q6/Q6-R15 beschreiben dieselbe Zugriffsentscheidung. Keine davon verhindert, die neue Lauf- und Nachweiskette zu spezifizieren.

- Historische ACP-Daten nur mit authentischem Manifest und unabhängiger Zuordnung in Vergleiche einbeziehen. Andernfalls eine neue Vergleichsbasis beginnen.
- Hostintegration und automatische Buster-Diagnose getrennt entscheiden. Vor Übernahme Installation und tatsächliche Rechte bzw. erlaubtes Lesen und verweigerte Änderung am Empfänger belegen.
- Den alten Archivübergang nur mit Vor- und Rückstart am befüllten Bestand übernehmen.
- J27, L20, L21 und L27 jeweils mit eigener Paritäts- und Rückkehrbedingung gemäss G1E-06 und G1E-09 entscheiden. Bis dahin bleiben Altquellen und Prüfwege erhalten.

Die übrigen offenen Laborbefunde sind Grenzen heutiger Aussagen. Insbesondere werden Redis-Neustart, Supervisorbesitz, Drain, tatsächliche Image-Auswahl und externe Quellauflösung bei der Abnahme der gewählten Lösung relevant. Fehlende alte Eingänge begründen keinen Auftrag zum Nachbau der alten Pipeline.

## Unabhängiges Schlussurteil

**Bestanden für die Auditlieferung.** Der unabhängige Prüfer hat alle drei Dateien am Fachcommit bytegleich zurückgelesen, Schlüssel, Verknüpfungen, offene Anteile und Zähler separat geprüft. Er bestätigte an D die unterschiedlichen Lesestände in clawdeck-view.ts Z53–104, die Auswahl vor dem Run-Filter und die temporäre Launcher-Transformation. Bei der Rückwärtsprüfung waren alle 39 Registereinträge mit Titel, Problem und Wirkung in der Statusseite enthalten. Die Quellfilterung begrenzt die Aussage auf diese Inhalte. P1 einschliesslich E18, S6 und die bedingten Übernahmen wurden abgegrenzt.

Keine zwingenden Korrekturen am Fachcommit. Damit war keine fachliche Nachprüfung eines geänderten Stands erforderlich. Der Schlusscommit ergänzt nur dieses Protokoll. Keine Betriebs-, Lösch- oder Umsetzungsfreigabe.
