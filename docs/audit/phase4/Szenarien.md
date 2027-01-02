# Phase 4 · Szenarien für Bestand und Neubau

[Prüfregeln, Eingabe F1 und Legende](README.md) · [Index](Zuordnung.csv)

Alle 36 Fälle wurden ausgewertet. Die Karten dokumentieren das ursprüngliche Prüfsoll. Siehe [Fallbilanz](Fallbilanz.csv) und [offene Proben](OffeneProben.csv). Die Beobachtungspunkte beschreiben, was verglichen werden soll. Erwähnte historische Resultate stammen aus den jeweiligen Phase-2-Belegen. Die Spalte Folge bezeichnet die erste Risikoprüfung oder die anschliessende Vertiefung. Die tatsächliche Startreihenfolge steht im Prüfplan.

| Fall | Folge | Bereich | Modus | Fachliche Frage |
|---|---:|---|---|---|
| [E01](#e01) | 1 | Q1 | L | Kleinster vollständiger Auftrag |
| [E02](#e02) | 1 | Q5 | L | Gespeichertes Ergebnis ohne Bestätigung |
| [E03](#e03) | 1 | Q1 | L | Zwei unabhängige Module und ein gemeinsamer Nachfolger |
| [E04](#e04) | 1 | Q1 | L | Änderung während einer Rückfrage |
| [E05](#e05) | 1 | Q1 | L | Manuelle Freigabe und Neustart |
| [E06](#e06) | 1 | Q2 | L | Reparatur nach abgebrochener Git-Wirkung |
| [E07](#e07) | 1 | Q2 | L | Echo prüft den richtigen Snapshot |
| [E08](#e08) | 1 | Q2 | L | Grünes Gate trotz fehlender Arbeit |
| [E09](#e09) | 1 | Q2 | L | Produktfehler, Testfehler und Infrastruktur unterscheiden |
| [E10](#e10) | 1 | Q2 | L | Lint-Ausnahme an der Datumsgrenze |
| [E11](#e11) | 1 | Q5 | H | Worker geht zwischen Reservierung und Ergebnis verloren |
| [E12](#e12) | 1 | Q5 | H | Ressourcen gelten ab dem ersten Befehl |
| [E13](#e13) | 1 | Q2 | H | Browserlauf mit Abbruch und getrennten Aufträgen |
| [E14](#e14) | 1 | Q2 | K | Fixture nach verlorener Anlagebestätigung |
| [E15](#e15) | 1 | Q4 | K | Controller-Patch und Antwortverlust |
| [E16](#e16) | 1 | Q5 | K | Zweiter Schreiber und abgebrochene Sicherung |
| [E17](#e17) | 1 | Q5 | L | Prism-Restore mit fehlendem Objekt |
| [E18](#e18) | 1 | Q5 | L | Buster-Aufbewahrung vor und nach Import |
| [E19](#e19) | 1 | Q4 | B | Zielbindung vom Auftrag bis zum Empfänger |
| [E20](#e20) | 1 | Q5 | B | Operatornachricht und Gateway-Bindung |
| [E21](#e21) | 1 | Q5 | B | Diagnose aus einem fehlgeschlagenen Lauf |
| [E22](#e22) | 1 | Q6 | L | Promptgrenze vor Agentenstart |
| [E23](#e23) | 1 | Q4 | L | Build und mehrfacher Registry-Versuch |
| [E24](#e24) | 1 | Q4 | B | Freigabe und ausgelieferte Wirkung |
| [E25](#e25) | 1 | Q4 | L | Rollback mit unvollständiger Rollenauswahl |
| [E26](#e26) | 2 | Q3 | L | Prism optional und manuelle Designfreigabe |
| [E27](#e27) | 1 | Q3 | L | Gleicher Zielumfang für Forge und Buster |
| [E28](#e28) | 2 | Q3 | L | Zweite fachliche Komponente ohne Sonderfall |
| [E29](#e29) | 2 | Q3 | L | Editoränderung bis zur erneuten Anzeige |
| [E30](#e30) | 2 | Q6 | L | ClawDeck bis zum Ursprung einer Fehlentscheidung |
| [E31](#e31) | 2 | Q6 | L | Neuer Agent ohne Chatverlauf |
| [E32](#e32) | 2 | Q6 | L | Veröffentlichte Anleitung bis zur geprüften Quelle |
| [E33](#e33) | 2 | Q4 | V | Playwright auf main als getrennter Vergleich |
| [E34](#e34) | 1 | Q2 | L | Geänderte Beobachtung derselben Lease |
| [E35](#e35) | 2 | Q3 | L | Retrieval vor und nach einem Neustart |
| [E36](#e36) | 2 | Q3 | L | Preview von Auswahl bis Reset |

## E01

**Kleinster vollständiger Auftrag** · Q1 · L

[A09-P012](../phase2/A09-P012.md) · [A08-P002](../phase2/A08-P002.md) · [A10-P003](../phase2/A10-P003.md) · [A11-P014](../phase2/A11-P014.md) · [A12-P010](../phase2/A12-P010.md) · [A09-P011](../phase2/A09-P011.md)

[Empfehlungen](../phase2/Empfehlungen.csv) J01, J16, J17

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | F1 mit nur Modul A und zwei Pflichtfällen durch den Projekteinstieg bis zur Summary verfolgen. Forge, Echo und Buster getrennt zählen. |
| Störung und Wiederaufnahme | Kontrolllauf ohne Störung. Danach nur den zweiten Ergebnisbeleg zurückhalten und denselben Lauf erneut öffnen. |
| Am Bestand beobachten | Git-Baum, beide Fallprotokolle und Summary gegeneinander lesen. Nur der vollständige Satz darf beide Anforderungen als erfüllt ausweisen. Fehlender Beleg muss am betroffenen Fall erkennbar sein. |
| Abnahmevorschlag für den Neubau | Abnahme an Spezifikation, geprüfte Revision und tatsächlich ausgeführte Pflichtfälle binden. Fehlender Beleg verhindert die Freigabe. |

## E02

**Gespeichertes Ergebnis ohne Bestätigung** · Q5 · L

[A07-P004](../phase2/A07-P004.md) · [A12-P010](../phase2/A12-P010.md) · [A12-P007](../phase2/A12-P007.md)

[Befunde](../findings.csv) S2-A12-P008-F02 · [Empfehlungen](../phase2/Empfehlungen.csv) L24, J18

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Einen fertigen Buster-Bericht R1 mit fester Versuch-ID in Nova importieren. Kontrolllauf vollständig quittieren. |
| Störung und Wiederaufnahme | Nach dauerhafter Ablage und vor ACK nur den Transport unterbrechen. Nova neu öffnen, R1 nochmals anbieten. Danach unter derselben Identität R2 mit anderem Inhalt anbieten. |
| Am Bestand beobachten | Importablage, Buster-Quittung, Folgeentscheid und Aufrufzähler lesen. R1 bleibt einmal wirksam, die Quittung ist wiederholbar. R2 überschreibt R1 nicht. Kein neuer Test- oder Modelllauf. |
| Abnahmevorschlag für den Neubau | Vor Wiederholung gespeicherte Wirkung abgleichen. Gleiche Identität mit abweichendem Inhalt explizit sperren. |

## E03

**Zwei unabhängige Module und ein gemeinsamer Nachfolger** · Q1 · L

[A09-P012](../phase2/A09-P012.md) · [A08-P002](../phase2/A08-P002.md) · [A08-P003](../phase2/A08-P003.md)

[Restfragen](../phase2/Restfragen.csv) A09-P012/K09 · [Empfehlungen](../phase2/Empfehlungen.csv) J01, J21

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | F1 mit A und B, C benötigt beide. Je drei Wiederholungen mit zugelassener Breite 1 und 2. Start und Ende am Worker erfassen. |
| Störung und Wiederaufnahme | B vor seiner Quittung anhalten, A beenden. Neuladen mit identischem Graphen, danach getrennt mit anderer Breite. |
| Am Bestand beobachten | C startet nullmal vor beiden gültigen Ergebnissen und einmal danach. Peak, Wartezeit, aktive Zeit und Reihenfolge aus Intervallen rekonstruieren. Fehlende Überlappung getrennt von falscher Reihenfolge berichten. |
| Abnahmevorschlag für den Neubau | Abhängigkeiten erzwingen. Unabhängige Arbeit parallel ermöglichen. Engpass bei gemeinsamer Veröffentlichung separat benennen. |

## E04

**Änderung während einer Rückfrage** · Q1 · L

[A09-P012](../phase2/A09-P012.md) · [A07-P005](../phase2/A07-P005.md) · [A08-P002](../phase2/A08-P002.md) · [A15-P005](../phase2/A15-P005.md)

[Empfehlungen](../phase2/Empfehlungen.csv) J13, J31, P15

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | F1 mit A abgeschlossen, B wartet, C noch offen. Originalauftrag mit unverändertem Stand fortsetzen. Falls vorhanden die Projektion needs_nova separat beobachten. |
| Störung und Wiederaufnahme | Zweiter Lauf mit geändertem Vertrag von B während der Pause. Dritter Lauf mit geänderter gemeinsamer Eingabe. Altes Ergebnis verspätet zustellen. |
| Am Bestand beobachten | Graphversion, Eingabedigest, Versuch und tatsächlich wiederverwendete Ergebnisse vergleichen. Kein Ergebnis für B oder seine Abnehmer darf nach fachlicher Änderung ungeprüft gelten. |
| Abnahmevorschlag für den Neubau | Unveränderte unabhängige Ergebnisse erhalten. Betroffene Ergebnisse nachvollziehbar entwerten. Fehlende Änderungsfunktion auf D als Funktionsgrenze dokumentieren. |

## E05

**Manuelle Freigabe und Neustart** · Q1 · L

[A09-P001](../phase2/A09-P001.md) · [A09-P007](../phase2/A09-P007.md) · [A08-P003](../phase2/A08-P003.md) · [A16-P001](../phase2/A16-P001.md)

[Restfragen](../phase2/Restfragen.csv) A08-P003/K08 · [Befunde](../findings.csv) S3-A09-P007-F01 · [Empfehlungen](../phase2/Empfehlungen.csv) J12

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Einen Bericht mit Freigabepflicht erzeugen. Einen sauberen Bericht als Kontrolle durchlaufen lassen. |
| Störung und Wiederaufnahme | Nach persistentem Wait und vor Zustellbestätigung beenden. Neu öffnen, falsches Ziel und alten Bericht getrennt vorlegen. Dann passend freigeben und dieselbe Entscheidung wiederholen. |
| Am Bestand beobachten | Wait, Empfängerjournal, Reportdigest, Begründung und Folgestart nachlesen. Kein POST ohne Wait oder an ein abweichendes Ziel. Nur ein wirksamer Folgeübergang. |
| Abnahmevorschlag für den Neubau | Gültige Entscheidung an konkreten Bericht und berechtigte Rolle binden. Eine alte Freigabe darf eine neue Revision nicht entsperren. |

## E06

**Reparatur nach abgebrochener Git-Wirkung** · Q2 · L

[A07-P005](../phase2/A07-P005.md) · [A22-P077](../phase2/A22-P077.md) · [A10-P003](../phase2/A10-P003.md)

[Restfragen](../phase2/Restfragen.csv) A07-P005/K08 · [Befunde](../findings.csv) S6-R5-B02 · [Empfehlungen](../phase2/Empfehlungen.csv) J11

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Einen genehmigten Reparaturversuch mit festem Budget im lokalen Testrepository anfordern. Ausgangs-HEAD und Ledger sichern. |
| Störung und Wiederaufnahme | Nach Commit vor Quittung beenden. Separat nur die erste Bestätigung über die Frist verzögern. Nach Neustart identische und abweichende Freigabe vergleichen. |
| Am Bestand beobachten | Git-Historie und Inhalt unabhängig vom Ledger zählen. Auf D ist ein grüner Lauf mit zwei Commits lokal belegt. Im neuen Versuch Zahl der Commits, Buchungen und tatsächlichen Schreibaufrufe ausweisen. |
| Abnahmevorschlag für den Neubau | Genau eine fachliche Fortschreibung und Budgetbuchung. Ohne gültigen Aussteller keine zusätzliche Schreibarbeit. Bei unklarem Stand zuerst nachlesen. |

## E07

**Echo prüft den richtigen Snapshot** · Q2 · L

[A10-P003](../phase2/A10-P003.md) · [A11-P014](../phase2/A11-P014.md) · [A11-P013](../phase2/A11-P013.md) · [A11-P018](../phase2/A11-P018.md)

[Empfehlungen](../phase2/Empfehlungen.csv) J14, J15, J16

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | A mit zwei Anforderungen an Echo übergeben. Fall zwei absichtlich fachlich falsch, dann korrekt. Review-Inhalt und Entscheidung getrennt aufzeichnen. |
| Störung und Wiederaufnahme | Nach dem Review nur die Übergabe verlieren. Danach separat den Code und anschliessend die Spezifikation ändern, altes Review erneut vorlegen. |
| Am Bestand beobachten | Vergleiche geprüften Git-Baum, Anforderungs-IDs, Review-Referenz und Zahl der Modellaufrufe. Ein altes Review darf keine neue Eingabe abnehmen. |
| Abnahmevorschlag für den Neubau | Bei reiner Übertragungsstörung vorhandenes Urteil erneut lesen. Bei geänderter fachlicher Grundlage neu prüfen. Jeden Negativfall einer Anforderung zuordnen. |

## E08

**Grünes Gate trotz fehlender Arbeit** · Q2 · L

[A03-P009](../phase2/A03-P009.md) · [A12-P010](../phase2/A12-P010.md) · [A12-P012](../phase2/A12-P012.md) · [A13-P007](../phase2/A13-P007.md)

[Befunde](../findings.csv) Q003, Q005, S1-A13-P007-F01 · [Empfehlungen](../phase2/Empfehlungen.csv) J08

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | F1 mit zwei bestandenen Pflichtfällen. Zusätzlich einen ausdrücklich optionalen Fall registrieren. |
| Störung und Wiederaufnahme | Je eigener Lauf mit leerer Auswahl, übersprungenem Pflichtfall, fehlendem Bericht, altem Bericht bei null gestarteten Tests und optionaler Warnung. Danach Gate neu auswerten. |
| Am Bestand beobachten | Geplante, gestartete, beendete und akzeptierte IDs mit dem Rohprotokoll des Runners vergleichen. Für jede Variante Entscheidung bis Summary verfolgen. |
| Abnahmevorschlag für den Neubau | Kein Erfolg ohne alle Pflichtbelege. Optionale Warnung getrennt ausweisen. Bestehende Datei oder Exitcode allein reichen nicht. |

## E09

**Produktfehler, Testfehler und Infrastruktur unterscheiden** · Q2 · L

[A12-P008](../phase2/A12-P008.md) · [A12-P010](../phase2/A12-P010.md) · [A13-P002](../phase2/A13-P002.md) · [A13-P013](../phase2/A13-P013.md)

[Befunde](../findings.csv) S2-A13-P002-F01, S4-A13-P013-F03 · [Empfehlungen](../phase2/Empfehlungen.csv) J17

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Lokaler HTTP-Dienst liefert für die spezifizierte Anfrage 200 und den vereinbarten Inhalt. Unabhängiger Client protokolliert die Antwort. |
| Störung und Wiederaufnahme | Separat HTTP 500 bei erwartetem 200, ungültige Testeingabe, fehlenden Runnerbericht und nicht gestarteten Testdienst erzeugen. Nur den gestörten Transport wiederherstellen. |
| Am Bestand beobachten | Antwort, Prozessstart, Fallstatus, Gatebegründung und Reparaturziel vergleichen. Ohne belastbare Ursache muss die Zuordnung offen bleiben. |
| Abnahmevorschlag für den Neubau | Nur nachgewiesene Produktabweichung an die Implementierung zurückgeben. Infrastrukturfehler gezielt wiederholen. Keine ungeprüfte automatische Reparatur. |

## E10

**Lint-Ausnahme an der Datumsgrenze** · Q2 · L

[A14-P001](../phase2/A14-P001.md) · [A14-P009](../phase2/A14-P009.md) · [A12-P010](../phase2/A12-P010.md)

[Befunde](../findings.csv) Q001 · [Empfehlungen](../phase2/Empfehlungen.csv) D12

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Standardprofil in der vorhandenen Validatorprobe mit 04.11.2026 laden. Danach Eingabe und tatsächlichen Start der Regeln erfassen. |
| Störung und Wiederaufnahme | Uhr der Testumgebung auf 05.11.2026 und getrennt auf den Prüftag setzen. Ohne Regeländerung erneut laden. HTTP-Profil separat beobachten. |
| Am Bestand beobachten | Auf D ist LINT_POLICY_INVALID für das Standardprofil ab 05.11. belegt. Profilfehler, Regelzähler und Gateentscheidung sichern. Unerreichbare Folgestufen als blockiert führen. |
| Abnahmevorschlag für den Neubau | Ungültiges Profil vor der Prüfung mit Feld und Datum erklären. Weder leere Erfolgsliste noch Umgehung der Regel. |

## E11

**Worker geht zwischen Reservierung und Ergebnis verloren** · Q5 · H

[A05-P005](../phase2/A05-P005.md) · [A07-P004](../phase2/A07-P004.md) · [A08-P003](../phase2/A08-P003.md)

[Restfragen](../phase2/Restfragen.csv) A05-P005/K06, A05-P005/K08 · [Empfehlungen](../phase2/Empfehlungen.csv) J05, J03

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Eine synthetische Arbeit mit Lauf-, Maschinen- und Prozesszuordnung starten. Arbeitsbeginn und Endmarker unabhängig mitzählen. |
| Störung und Wiederaufnahme | Jeweils nach Reservierung, nach Prozessstart und nach Ergebnisablage den Testworker stoppen. Neue Instanz starten, verspätete Meldung des Vorgängers einspeisen. |
| Am Bestand beobachten | Prozessliste, Reservierung, Eigentümer, Archiv und Endzähler vergleichen. Bei unklarer Beendigung darf keine konkurrierende Wirkung entstehen. |
| Abnahmevorschlag für den Neubau | Vor Nachfolgeversuch Ende oder wirksamen Entzug des alten Besitzes belegen. Abweichende Zuordnung startet keine Arbeit. |

## E12

**Ressourcen gelten ab dem ersten Befehl** · Q5 · H

[A04-P012](../phase2/A04-P012.md) · [A05-P005](../phase2/A05-P005.md) · [A22-P085](../phase2/A22-P085.md) · [A22-P147](../phase2/A22-P147.md)

[Restfragen](../phase2/Restfragen.csv) A04-P012/K08, A22-P085/K08, A22-P147/K08 · [Empfehlungen](../phase2/Empfehlungen.csv) J05

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Im delegierten Testbereich einen harmlosen Markerprozess mit Kind und festem Limit ausführen. Zuordnung beim ersten Marker erfassen. |
| Störung und Wiederaufnahme | Zuordnung einmal weglassen, separat Lauf vor Start und im laufenden Kind abbrechen. Nach Ende über die vereinbarte Nachlaufzeit beobachten. |
| Am Bestand beobachten | Betriebssystemzähler und Markerdatei auswerten. Ohne Zuordnung kein Start. Nach Abbruch leere Prozessgruppe, keine späteren Marker. Unbeobachtbare Startgrenze bleibt offen. |
| Abnahmevorschlag für den Neubau | Abrechnung, Begrenzung und Beendigung gemeinsam am tatsächlichen Ausführer belegen. |

## E13

**Browserlauf mit Abbruch und getrennten Aufträgen** · Q2 · H

[A12-P004](../phase2/A12-P004.md) · [A12-P007](../phase2/A12-P007.md) · [A22-P093](../phase2/A22-P093.md) · [A13-P013](../phase2/A13-P013.md)

[Restfragen](../phase2/Restfragen.csv) A12-P004/K08, A22-P093/K08 · [Befunde](../findings.csv) S5-A12-P004-F02, S6-R4-F02

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Zwei Läufe mit unterschiedlich markierten Seiten und getrennten Ergebnissen. Einen erfolgreichen Lauf bis Nova abgleichen. |
| Störung und Wiederaufnahme | Eine Identität ablehnen. Separat vor Start abbrechen, während Navigation stoppen und die vereinbarte Frist überschreiten. Jeweils neu öffnen. |
| Am Bestand beobachten | Prozess- und Dateibesitz, Fall-IDs und Statusübergabe abgleichen. Vorabbruch startet keinen Browser. Kein Restprozess, kein vertauschtes Ergebnis. Frist und Nutzerabbruch unterscheiden. |
| Abnahmevorschlag für den Neubau | Ergebnis an Versuch und Seite binden. Abbruchgrund und Ressourcenende unabhängig belegen. Job-Pfad auf main getrennt behandeln. |

## E14

**Fixture nach verlorener Anlagebestätigung** · Q2 · K

[A12-P005](../phase2/A12-P005.md) · [A20-P016](../phase2/A20-P016.md) · [A22-P086](../phase2/A22-P086.md) · [A22-P090](../phase2/A22-P090.md)

[Restfragen](../phase2/Restfragen.csv) A12-P005/K08, A22-P086/K08, A22-P090/K08 · [Befunde](../findings.csv) S1-A12-P005-F02 · [Empfehlungen](../phase2/Empfehlungen.csv) J19, J07

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Zwei Testaufträge mit eigenen Lease-IDs, getrennten Lese- und Schreibrollen und eindeutigen Markern anlegen. |
| Störung und Wiederaufnahme | Nach persistierter Anlage vor Antwort unterbrechen. Neu starten. Veraltete Lease lesen und mit altem Besitzer die Freigabe nach Besitzerwechsel wiederholen. |
| Am Bestand beobachten | Controllerbestand und erlaubte Testprotokolle vergleichen. Nur berechtigter Leser sieht eigenes Ziel. Kein zweites Objekt, keine Wirkung des alten Besitzers. Neue Lease erst durch aktuellen Besitzer entfernt. |
| Abnahmevorschlag für den Neubau | Anlage, Besitzwechsel und Abbau durch UID und Generation nachweisen. Unbestätigter Cleanup bleibt sichtbar. |

## E15

**Controller-Patch und Antwortverlust** · Q4 · K

[A09-P006](../phase2/A09-P006.md) · [A20-P015](../phase2/A20-P015.md) · [A08-P003](../phase2/A08-P003.md)

[Restfragen](../phase2/Restfragen.csv) A20-P015/K11, A09-P006/K06

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Demo-Anforderung an Testcontroller stellen. Eine zulässige Generation mit genau einer beobachteten Änderung als Kontrolle. |
| Störung und Wiederaufnahme | Vor POST und getrennt nach dauerhaftem Patch vor Antwort unterbrechen. Nova und Testcontroller aus gespeichertem Stand wieder öffnen. |
| Am Bestand beobachten | Empfängerzähler, UID, Generation, Readiness und Nova-Entscheidung vergleichen. Höchstens eine fachliche Änderung, eine wirksame Bestätigung. Kein Bereitschaftserfolg nur aus dem Versand. |
| Abnahmevorschlag für den Neubau | Status vor Wiederholung lesen. Einen unbekannten Ausgang von nachweislich fehlender Wirkung unterscheiden. |

## E16

**Zweiter Schreiber und abgebrochene Sicherung** · Q5 · K

[A20-P004](../phase2/A20-P004.md) · [A21-P118](../phase2/A21-P118.md) · [A20-P012](../phase2/A20-P012.md)

[Restfragen](../phase2/Restfragen.csv) A20-P004/K08, A21-P118/K06 · [Empfehlungen](../phase2/Empfehlungen.csv) J06

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Vollständigen Stand S0 mit zwei bekannten Datensätzen und Prüfsummen sichern. Testvolume mit dem vorgesehenen Zugriffsmodus verwenden. |
| Störung und Wiederaufnahme | Bei S1 nach dem ersten geschriebenen Teil abbrechen. Zweite Testinstanz parallel öffnen. Aus leerem Ziel wiederherstellen und ursprüngliche Instanz wieder anmelden. |
| Am Bestand beobachten | Schreibprotokoll, Volume-Zuordnung und zurückgelesene Datensätze vergleichen. Nie zwei aktive Schreiber am selben exklusiven Stand. Nur S0 ist vollständig. |
| Abnahmevorschlag für den Neubau | Letzten vollständigen Stand identifizieren, unvollständige Sicherung sperren und alten Schreiber beim Wechsel ausschliessen. |

## E17

**Prism-Restore mit fehlendem Objekt** · Q5 · L

[A15-P017](../phase2/A15-P017.md) · [A20-P012](../phase2/A20-P012.md) · [A22-P101](../phase2/A22-P101.md)

[Befunde](../findings.csv) S6-R6-F01, S6-R6-F02 · [Vorgänge](../issue-links.csv) IFR-26-001

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Projekt mit Referenz auf die vier Bytes test sichern, in leere lokale Datenbank und Objektablage zurückspielen und über den Leser öffnen. |
| Störung und Wiederaufnahme | Zweite Quelle schon vor Sicherung ohne das referenzierte Objekt aufbauen. Versionskontrolle getrennt mit PostgreSQL 17.10, 17.11, 17.12 jeweils nach 18.6, soweit exakt verfügbar. |
| Am Bestand beobachten | SQL-Smoke, Objektauflösung, Digest und Lesergebnis getrennt protokollieren. D zeigte grünen Smoke trotz ENOENT und eine Abweichung bei 17.12. Keine Behauptung eines durch Restore verursachten Verlusts. |
| Abnahmevorschlag für den Neubau | Erfolg nur für das geprüfte Versionspaar und auflösbare Referenzen. Bei Lücke keine Freigabe. Fehlt ein Versionspaar, bleibt es offen. |

## E18

**Buster-Aufbewahrung vor und nach Import** · Q5 · L

[A12-P007](../phase2/A12-P007.md) · [A12-P010](../phase2/A12-P010.md) · [A23-P051](../phase2/A23-P051.md) · [A23-P064](../phase2/A23-P064.md)

[Befunde](../findings.csv) T05-A23-P051-F01, T05-A23-P064-F01 · [Empfehlungen](../phase2/Empfehlungen.csv) J23

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Zwei gleich alte Aufträge anlegen. Nur einen bestätigen. Separat einen geschützten Auftrag mitführen. Zeit nur in der Testumgebung steuern. |
| Störung und Wiederaufnahme | Sammlung vor und nach Tag 2 bei retain_days=2 sowie Tag 14 im Standard beobachten. Nach dauerhafter Löschquittung unterbrechen, neu öffnen und Import versuchen. |
| Am Bestand beobachten | Jobs, Ergebnisse, Quittungen und Nova-Import vergleichen. Frühe Löschung ohne ACK ist an D belegt. Fehlende Daten dürfen nicht als übernommen erscheinen. |
| Abnahmevorschlag für den Neubau | Unbestätigte Wirkung bis zur vereinbarten Übergabe schützen oder Verlust ausdrücklich als ungeklärt melden. Aufbewahrung und Abnahme entkoppeln. |

## E19

**Zielbindung vom Auftrag bis zum Empfänger** · Q4 · B

[A09-P012](../phase2/A09-P012.md) · [A13-P014](../phase2/A13-P014.md) · [A22-P094](../phase2/A22-P094.md) · [A22-P109](../phase2/A22-P109.md) · [A22-P133](../phase2/A22-P133.md)

[Restfragen](../phase2/Restfragen.csv) A09-P012/K08, A13-P014/K08, A22-P094/K08, A22-P109/K08, A22-P133/K08

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Freigegebene Testbelege für zwei Repositories, zwei Brokerprotokolle, lokalen Provider und Zielcluster je separat paaren. Gleiche fachliche Eingabe und Revision verlangen. |
| Störung und Wiederaufnahme | Pro Paar nur zulässiges gegen verweigertes Ziel tauschen. Abgelehnten Auftrag erneut einlesen. Nur autorisierte Aufzeichnungen bzw. lokale Testdoubles verwenden. |
| Am Bestand beobachten | Pro zulässigem Fall einen Start und passende Empfängerwirkung, pro Ablehnung null Kontakt bzw. null Mutation am Ziel belegen. Fehlende Clusterquittung bleibt auch bei lokalem Erfolg offen. |
| Abnahmevorschlag für den Neubau | Zielbindung beim tatsächlichen Ausführer belegen. Jede der fünf Grenzen separat bewerten. |

## E20

**Operatornachricht und Gateway-Bindung** · Q5 · B

[A16-P001](../phase2/A16-P001.md) · [A16-P002](../phase2/A16-P002.md) · [A16-P004](../phase2/A16-P004.md) · [A17-P014](../phase2/A17-P014.md)

[Restfragen](../phase2/Restfragen.csv) A16-P001/K08, A16-P002/K06, A16-P004/K08 · [Befunde](../findings.csv) S1-A17-P014-F01 · [Empfehlungen](../phase2/Empfehlungen.csv) J09

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Zwei synthetische Rollen und zwei Testziele mit vorgegebener Matrix. Zugelassene Werkzeuge und empfangene Nachricht je Versuch abgleichen. |
| Störung und Wiederaufnahme | Empfang bestätigen lassen, aber Antwort an Observer zurückhalten. Observer neu öffnen. Separat Ablehnung mit leerem Fehlertext prüfen. |
| Am Bestand beobachten | Versandprotokoll, Eingang und gespeicherten Zustellstatus abgleichen. Keine Wiederholung ohne Abgleich, kein Erfolg durch leeren Fehlertext. Verweigerter Auftrag bewirkt keine Nachricht. |
| Abnahmevorschlag für den Neubau | Quittung an Rolle, Werkzeug, Empfänger und Versuch binden. Ausbleibende Antwort als ungeklärten Zustand führen. |

## E21

**Diagnose aus einem fehlgeschlagenen Lauf** · Q5 · B

[A03-P003](../phase2/A03-P003.md) · [A17-P008](../phase2/A17-P008.md) · [A03-P019](../phase2/A03-P019.md) · [A17-P014](../phase2/A17-P014.md)

[Restfragen](../phase2/Restfragen.csv) A03-P003/K08, A17-P008/K08 · [Befunde](../findings.csv) S6-L01 · [Empfehlungen](../phase2/Empfehlungen.csv) J24

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Zwei Runs mit je zwei Versuchen und synthetischem Privatmarker. Gleiche Warnung in beiden Läufen erzeugen. Rohdatenrolle und Betriebsansicht vergleichen. |
| Störung und Wiederaufnahme | Erstes Ereignis verzögern, zweites doppelt zustellen und die Ansicht neu laden. Weiteren Versuch mit eingeschränkter Rolle betrachten. |
| Am Bestand beobachten | Vom Endstatus rückwärts Auslöser, Versuch, Frist, Komponente und nächste Prüfung ermitteln. Kein Privatmarker in Betriebsansicht. Doppelte Meldung zählt nicht als zweite fachliche Wirkung. |
| Abnahmevorschlag für den Neubau | Diagnose pro Lauf korrelieren, auch wenn Warnungen zusammengefasst werden. Rohdaten und Betriebsinformationen getrennt halten. |

## E22

**Promptgrenze vor Agentenstart** · Q6 · L

[A16-P003](../phase2/A16-P003.md) · [A16-P004](../phase2/A16-P004.md) · [A05-P005](../phase2/A05-P005.md)

[Restfragen](../phase2/Restfragen.csv) A16-P003/K09

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Gleiches synthetisches Nutzfeld knapp unter, genau an und ein Byte über der dokumentierten Grenze. Mehrbytezeichen ergänzen. |
| Störung und Wiederaufnahme | Im begrenzten Testprozess zusätzlich die dokumentierte Probe mit vier Millionen Zeichen bei maxBytes 4 wiederholen, sofern das Budget reicht. Danach kleine gültige Anfrage senden. |
| Am Bestand beobachten | Eingangsbytes, Heap-Spitze, Zahl gestarteter Aufträge und nächste erfolgreiche Anfrage messen. Keine Rohprompts speichern. D begrenzt erst nach Serialisierung. |
| Abnahmevorschlag für den Neubau | Grosse Eingaben früh und feldbezogen zurückweisen. Ein abgelehnter Auftrag startet keinen Agenten. Speichergrenze vor Übernahme festlegen. |

## E23

**Build und mehrfacher Registry-Versuch** · Q4 · L

[A13-P004](../phase2/A13-P004.md) · [A21-P004](../phase2/A21-P004.md) · [A21-P008](../phase2/A21-P008.md)

[Restfragen](../phase2/Restfragen.csv) A13-P004/K06 · [Befunde](../findings.csv) S1-A21-P008-F01 · [Empfehlungen](../phase2/Empfehlungen.csv) D10

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Ein Testimage in lokaler Wegwerf-Registry bereitstellen. Erwartete Rollen und Digests vorab unabhängig aufschreiben. |
| Störung und Wiederaufnahme | Nach erfolgreichem Push vor Rückmeldung unterbrechen. Neu starten. Separat vorhandenen Tag mit abweichender Referenz und vertauschte Rollenzuordnung prüfen. |
| Am Bestand beobachten | Registry-Rücklesung, Tagliste, Receipt und Auswahl vergleichen. Kein zweiter fachlicher Release durch Antwortverlust. Ein Vergleich desselben Slotwerts mit sich selbst reicht nicht. |
| Abnahmevorschlag für den Neubau | Vor erneutem Push tatsächlichen Digest prüfen und Rollen unabhängig an den freigegebenen Stand binden. |

## E24

**Freigabe und ausgelieferte Wirkung** · Q4 · B

[A21-P002](../phase2/A21-P002.md) · [A21-P003](../phase2/A21-P003.md) · [A21-P008](../phase2/A21-P008.md) · [A01-P001](../phase2/A01-P001.md)

[Restfragen](../phase2/Restfragen.csv) A21-P002/K08, A01-P001/K08 · [Befunde](../findings.csv) Q038 · [Vorgänge](../issue-links.csv) DELIVERY-E2E-001

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Nur bereinigte, autorisierte Belege derselben Revision und desselben Testziels verwenden. Von Genehmigung über Code- und Image-Receipt bis zur sichtbaren Versionsantwort verfolgen. |
| Störung und Wiederaufnahme | Einen verweigerten Zielentscheid und separat fehlende letzte Beobachtung vergleichen. Keine echten Workflows starten. Renovate-App-Nachweis A01-P001/K08 separat behandeln. |
| Am Bestand beobachten | Die ausgewählte Rolle liefert den erwarteten Digest und die erwartete Funktion. Ohne unabhängige Zielantwort bleibt die Auslieferung offen. Fehlende App-Identität belegt keine verweigerte Freigabe. |
| Abnahmevorschlag für den Neubau | Freigaberecht, Veröffentlichung und funktionale Auslieferung einzeln nachweisen. Kein automatischer Schluss von einem auf das andere. |

## E25

**Rollback mit unvollständiger Rollenauswahl** · Q4 · L

[A21-P003](../phase2/A21-P003.md) · [A21-P016](../phase2/A21-P016.md) · [A21-P110](../phase2/A21-P110.md)

[Befunde](../findings.csv) S3-A21-P003-F01, S2-A21-P110-F01

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Zwei dokumentierte Releases in einem lokalen Arbeitsbaum ohne Push vergleichen. Zielmenge aus dem ausgewählten Receipt separat erfassen. |
| Störung und Wiederaufnahme | Originale Staging-Auswahl gegen Ziel prüfen. Vor Commit abbrechen, Arbeitsbaum neu öffnen und Plan erneut auslesen. Keine neunte Datei nachtragen. |
| Am Bestand beobachten | Index, Löschungen, Image-Zuordnungen und Code-Receipt vollständig vergleichen. Die bekannte alte Codeauswahl im Index als Abweichung sichern. |
| Abnahmevorschlag für den Neubau | Nur vollständige, zusammengehörige Rollenstände freigeben. Bei Teilstand vorherigen Zustand wiederherstellen oder Wechsel sperren. |

## E26

**Prism optional und manuelle Designfreigabe** · Q3 · L

[A15-P001](../phase2/A15-P001.md) · [A15-P005](../phase2/A15-P005.md) · [A09-P007](../phase2/A09-P007.md) · [A15-P024](../phase2/A15-P024.md)

[Befunde](../findings.csv) S6-R01 · [Empfehlungen](../phase2/Empfehlungen.csv) J12

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | F1 einmal ohne und einmal mit Designbedarf ausführen. Beim zweiten Lauf Freigabe und zugehörigen Archivdigest verfolgen. |
| Störung und Wiederaufnahme | Nach Wait vor Publish stoppen, dann erneut öffnen. Falsche Revision ablehnen und autorisierte Fassung anbieten. Altes Ereignis erneut anzeigen. |
| Am Bestand beobachten | Ohne Designbedarf kein Designauftrag. Bei Pflicht kein Fortschritt ohne passende Freigabe. Nachrichtenanzahl, gespeicherte Frist, Projektion und tatsächlich konsumiertes Archiv vergleichen. |
| Abnahmevorschlag für den Neubau | Optionale Funktion bleibt entkoppelt. Bei Wiederaufnahme dieselbe Anforderung fortführen. Eine UI-Anzeige ersetzt keine dauerhafte Entscheidung. |

## E27

**Gleicher Zielumfang für Forge und Buster** · Q3 · L

[A15-P013](../phase2/A15-P013.md) · [A23-P063](../phase2/A23-P063.md) · [A23-P066](../phase2/A23-P066.md)

[Befunde](../findings.csv) Q040, T03-A23-P063-F02 · [Empfehlungen](../phase2/Empfehlungen.csv) L25

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Projekt P mit Ziel one und Pfad a über beide Leser führen. Ziel-IDs, Projekt, Pfade und Digest unabhängig vergleichen. |
| Störung und Wiederaufnahme | Zweites Ziel one mit Pfad b ergänzen. Getrennt Projekt wechseln. In weiterer Probe compact-Breite am ersten Rückgabewert von 390 auf 17 setzen und mit frischem Projekt lesen. |
| Am Bestand beobachten | D lieferte bei doppelter ID beide Pfade für Buster und nur b für Forge. Geteilte Rückgabe separat beobachten. Nach Neustart alte und neue Werte vergleichen. |
| Abnahmevorschlag für den Neubau | Mehrdeutige Zuordnung vor Verzweigung abweisen. Beide Rollen erhalten denselben gültigen Umfang. Neuer Aufruf bleibt unabhängig. |

## E28

**Zweite fachliche Komponente ohne Sonderfall** · Q3 · L

[A04-P018](../phase2/A04-P018.md) · [A04-P020](../phase2/A04-P020.md) · [A08-P003](../phase2/A08-P003.md) · [A09-P011](../phase2/A09-P011.md) · [A14-P009](../phase2/A14-P009.md)

[Befunde](../findings.csv) S2-A04-P018-F01 · [Empfehlungen](../phase2/Empfehlungen.csv) J25

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Zwei vorhandene fachlich unterschiedliche Beiträge wie Prüfung und Zusammenfassung über ihre registrierten Verträge nachvollziehen. Inputs, Version, Ausgabe und Consumer je Beitrag notieren. |
| Störung und Wiederaufnahme | In separaten unterstützten Testkonfigurationen optionalen Beitrag auslassen und Pflichtbeitrag fehlen lassen. Danach den ursprünglichen Auftrag wieder öffnen. Keine Registrierung nachrüsten. |
| Am Bestand beobachten | Geladene Beiträge, betroffene Core-Stellen und Abnehmer vergleichen. Falls D keine passende Konfigurationsvariante hat, nur die Grenze und fehlenden Voraussetzungen belegen. |
| Abnahmevorschlag für den Neubau | Bestehende Funktion ohne optionalen Beitrag erhalten. Fehlender Pflichtbeitrag blockiert nachvollziehbar. Neue Fachregel ohne Sonderlogik im Core als spätere Gegenprobe vorsehen. |

## E29

**Editoränderung bis zur erneuten Anzeige** · Q3 · L

[A24-P012](../phase2/A24-P012.md) · [A24-P018](../phase2/A24-P018.md) · [A24-P019](../phase2/A24-P019.md)

[Befunde](../findings.csv) Q045 · [Empfehlungen](../phase2/Empfehlungen.csv) J32, J33, J34

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Im isolierten Spike zwei Knoten anlegen, einen per Tastatur umordnen und Identitäten nach erneuter Projektion vergleichen. Nur vorhandene Speicherwege nutzen. |
| Störung und Wiederaufnahme | Getrennt replace mit neuem Inhalt ohne tone, mit explizitem green und ungültige Verschiebung in den eigenen Teilbaum ausführen. Danach Dokument erneut lesen. |
| Am Bestand beobachten | Originalbaum und Projektion unabhängig vergleichen. Bei D kann red trotz Auslassung erhalten bleiben. Mobile Editor und Adapter getrennt ausweisen, falls kein gemeinsamer Aufruf existiert. |
| Abnahmevorschlag für den Neubau | Bei gültiger Ersetzung fehlende Eigenschaft entfernen oder ausdrücklich ablehnen. Bei ungültigem Move bleibt der Baum vollständig. Kein Schluss auf Studio allein aus dem Spike. |

## E30

**ClawDeck bis zum Ursprung einer Fehlentscheidung** · Q6 · L

[A22-P069](../phase2/A22-P069.md) · [A17-P008](../phase2/A17-P008.md) · [A15-P005](../phase2/A15-P005.md)

[Restfragen](../phase2/Restfragen.csv) A22-P069/K08 · [Empfehlungen](../phase2/Empfehlungen.csv) J24

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Zwei überlappende Sitzungen mit getrennten Versuchen und genau einem Fehler aus einem belegten Originalexport lesen. Ohne passendes Manifest zuerst die fehlende Quelle protokollieren. |
| Störung und Wiederaufnahme | Commit und Inhaltsdigest in getrennten Testkopien abweichen lassen. Zusätzlich fehlende Toolereignisse prüfen. Import neu öffnen und Herkunft rückwärts verfolgen. |
| Am Bestand beobachten | Leserentscheidung, Zuordnung pro Sitzung und belegte Ursache abgleichen. Der Originalexport fehlt laut Phase 2. Synthetische Daten belegen nur den geprüften Leser, keinen historischen Import. |
| Abnahmevorschlag für den Neubau | Fehlende oder inkonsistente Quelle sichtbar lassen. Keine erfundene Ursache und keine Vermischung von Versuchen. Eigenständiges Prüfziel für den späteren Leser. |

## E31

**Neuer Agent ohne Chatverlauf** · Q6 · L

[A23-P029](../phase2/A23-P029.md) · [A23-P037](../phase2/A23-P037.md) · [A09-P012](../phase2/A09-P012.md) · [A16-P004](../phase2/A16-P004.md)

[Befunde](../findings.csv) T05-A23-P029-F01, T09-A23-P037-F01 · [Empfehlungen](../phase2/Empfehlungen.csv) J26

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Ein unabhängiger Prüfer erhält nur Repository-Dokumentation und F1. Auftrag, Rolle, Option für Design, Statusabfrage und Abbruchweg vor Ausführung aufschreiben. |
| Störung und Wiederaufnahme | Jeweils eine Option weglassen und eine unbekannte Option an den isolierten Parser geben. Den dokumentierten und den tatsächlich gelesenen Default vergleichen. Kein Deployment auslösen. |
| Am Bestand beobachten | Hilfe, Parser, aktive Rollenbindung, Diagnose und tatsächlich erreichbaren Leser abgleichen. Zahl zusätzlicher Quellen und erster falscher Schritt festhalten. |
| Abnahmevorschlag für den Neubau | Ein neuer Agent findet ohne Chatwissen denselben korrekten Einstieg, erkennt den Abbruchgrund und kann den nächsten sicheren Schritt benennen. |

## E32

**Veröffentlichte Anleitung bis zur geprüften Quelle** · Q6 · L

[A23-P126](../phase2/A23-P126.md) · [A23-P129](../phase2/A23-P129.md) · [A23-P130](../phase2/A23-P130.md)

[Befunde](../findings.csv) Q039, T10-A23-P120-F01, T10-A23-P111-F02 · [Empfehlungen](../phase2/Empfehlungen.csv) L26

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Beide Helm-Eingänge sowie Reader-Build und Quellenprüfung auf derselben Revision separat verfolgen. Nur lokal vorhandene Quellen nutzen. |
| Störung und Wiederaufnahme | Den unveränderten Prüfer nach erfolgreichem Build aufrufen. Bei erstem Abbruch Fundstelle und verbleibende nicht erreichte Ziele erfassen. Mit unverändertem Input wiederholen. |
| Am Bestand beobachten | Buildstatus, tatsächlich geprüfte Schlüssel, Zielrevision und Abbruchstelle gegenüberstellen. Die 273 Helm-Schlüssel und sämtliche Links bleiben ohne vollständigen Lauf unbestätigt. |
| Abnahmevorschlag für den Neubau | Erfolg der Publikation darf keine vollständige Quellenabnahme vortäuschen. Fehlende Prüfungen je Verbraucher sichtbar machen. |

## E33

**Playwright auf main als getrennter Vergleich** · Q4 · V

[A12-P004](../phase2/A12-P004.md) · [A12-P005](../phase2/A12-P005.md) · [A12-P007](../phase2/A12-P007.md)

[Empfehlungen](../phase2/Empfehlungen.csv) J19, J23

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Am festen main-Vergleichsstand Chart-Defaults, AX41-Overlay und production.ts bis Jobauswahl und Preview-Route verfolgen. Gleiche fachliche Eingabe wie Fall 13. |
| Störung und Wiederaufnahme | Vorhandene Laborbelege für Ablauf der Lease während der Navigation, Job-Ende vor Import und wiederholten Cleanup vergleichen. Ohne Belege nur die statische Kette ausweisen. |
| Am Bestand beobachten | Job- und Lease-Identität, tatsächlich gestartete Suite, Ergebnisübernahme und Ende der Route separat prüfen. Fehlende Belege bleiben offen. Keine Umbuchung auf D. |
| Abnahmevorschlag für den Neubau | Transportwechsel darf weder Testumfang noch Nachweisqualität verschlechtern. Keine Vorgabe, dass jede Agentenrolle ein eigener Job sein muss. |

## E34

**Geänderte Beobachtung derselben Lease** · Q2 · L

[A13-P014](../phase2/A13-P014.md) · [A13-P015](../phase2/A13-P015.md) · [A12-P010](../phase2/A12-P010.md)

[Restfragen](../phase2/Restfragen.csv) A13-P015/K06

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Eine persistente Test-Lease mit Beobachtung O1 und dokumentiertem Digest an den Leser übergeben. O1 identisch wiederholen. |
| Störung und Wiederaufnahme | Nach dem Speichern neu öffnen, dann O2 mit gleichem Lease-Bezug und einem geänderten Messwert übergeben. O1 verspätet erneut liefern. |
| Am Bestand beobachten | Ausgangsbeleg, Digest, Versionsfolge und Gateeingabe zurücklesen. O1 bleibt erhalten. Abweichung von O2 ausdrücklich erkennbar. Kein stiller Austausch oder doppelter Zähler. |
| Abnahmevorschlag für den Neubau | Wiederholung derselben Beobachtung von einer begründeten Neubewertung unterscheiden. Jede Entscheidung behält ihren ursprünglichen Beleg. |

## E35

**Retrieval vor und nach einem Neustart** · Q3 · L

[A24-P014](../phase2/A24-P014.md)

[Befunde](../findings.csv) T03-A24-P014-F01, T03-A24-P014-F02 · [Empfehlungen](../phase2/Empfehlungen.csv) J35

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Im vorhandenen PostgreSQL-Spike eine synthetische Trefferliste mit berechtigtem Treffer, ausgeschlossenem höherem Treffer und zwei Gleichständen laden. Erwartete IDs vorab festhalten. |
| Störung und Wiederaufnahme | Suchanfrage nach Datenbankneustart wiederholen. Getrennt Korpus unter die vorgesehene Mindestmenge verkleinern. Falls kein Minimum spezifiziert ist, Lücke festhalten. |
| Am Bestand beobachten | Rangfolge, Ausschluss vor Auswahl, Recall und tatsächlich geprüfte Korpusgrösse gegen unabhängige Liste auswerten. Laufzeit getrennt messen. Kein Übertrag auf aktive Suche ohne Verbraucherbeleg. |
| Abnahmevorschlag für den Neubau | Zugelassene Treffer reproduzierbar auswählen. Schnelle Antwort allein erfüllt kein Relevanzkriterium. Unbegründete Schwellenwerte bleiben offen. |

## E36

**Preview von Auswahl bis Reset** · Q3 · L

[A24-P015](../phase2/A24-P015.md) · [A24-P016](../phase2/A24-P016.md) · [A24-P011](../phase2/A24-P011.md)

[Befunde](../findings.csv) T03-A24-P015-F01 · [Vorgänge](../issue-links.csv) PRISM-SPIKE-BROWSER-PATH-001 · [Empfehlungen](../phase2/Empfehlungen.csv) J36

| Prüfschritt | Durchführung und Beleg |
|---|---|
| Kontrolle | Vorhandene Preview-Demo mit zwei markierten Elementen öffnen. Auswahl in beiden Richtungen beobachten und den Ausgangszustand dokumentieren. |
| Störung und Wiederaufnahme | Nach Auswahl das vorhandene Reset auslösen. Frame neu laden und verspätete Auswahl aus vorherigem Zustand separat beobachten. Mobile Browserprobe nur als unabhängige Kontrolle kennzeichnen. |
| Am Bestand beobachten | DOM, sichtbare Auswahl und bestätigte Ereignisse auf beiden Seiten vergleichen. Ein lokaler Browserstart belegt keine fachliche Reset-Wirkung. Fehlende Verbindung zur aktiven Studio-UI offen lassen. |
| Abnahmevorschlag für den Neubau | Reset und Rückmeldung müssen zusammenpassen. Veraltete Auswahl darf den neuen Zustand nicht verändern. Verhalten im tatsächlichen Verbraucher erneut abnehmen. |
