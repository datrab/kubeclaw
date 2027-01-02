# Phase 4 · Aufträge für neun unabhängige Sessions

**Nur Audit für den Neubau.** Jeder Auftrag beginnt erst mit dem jeweiligen Session-Prompt. Keine Änderung der bestehenden Pipeline. Alle Sessions können parallel arbeiten. Kein Auftrag benötigt ein Ergebnis einer anderen Session. Gemeinsame Kontrollen mit eigenen synthetischen IDs und isolierten Arbeitskopien durchführen. Eine zentrale Auswertung folgt getrennt.

## Prüfsoll

| Session | Fälle in eigener Verantwortung | Belegzeilen | Zusatzaufträge | davon offen in Belegzeilen |
|---|---|---:|---:|---:|
| T01 | E01 E02 E03 E04 E05 | 66 | 17 | 3 |
| T02 | E06 E07 | 52 | 13 | 2 |
| T03 | E08 E09 E10 | 66 | 37 | 0 |
| T04 | E11 E12 E13 E14 E33 E34 | 55 | 29 | 9 |
| T05 | E15 E16 E18 E19 E20 E21 | 65 | 35 | 11 |
| T06 | E23 E24 E25 | 57 | 16 | 5 |
| T07 | E17 E26 E29 E35 E36 | 60 | 12 | 2 |
| T08 | E30 E31 E32 | 62 | 20 | 2 |
| T09 | E22 E27 E28 | 63 | 15 | 5 |
| Gesamt | 36 | 546 | 194 | 39 |

1. Lies am im Prompt angegebenen Commit [Übergabe](../HANDOVER.md), [Katalog](../CHECKLIST.md), [Phase 3](../phase3/Abschluss.md), [Gesamtprüfung](../phase3/Schlusspruefung.md) und [Prüfplan](README.md) vollständig. Nutze dt-labs-engineering aktiv. Produkt und Audit sind verschiedene Revisionen. Für D und den alleinigen Vergleich E33 gelten die vollständigen SHAs in [Zuordnung](Zuordnung.csv).
2. Filtere Zuordnung, [Übergaben](Uebergaben.csv) und [Varianten](Varianten.csv) auf deine Session. Lies die [Fallkarten](Szenarien.md), alle zugehörigen Quellen und die dort referenzierten aktuellen Vertragsstellen. Pfade in Varianten sind relativ zu docs/audit, Quellen der Übergaben relativ zu docs/audit/phase3. Die zusätzlichen Aufträge ergänzen die kürzeren Listen der Fallkarten. Jede Beleg-ID im [Belegindex](../phase3/Belege.csv) nachschlagen. Prüfe Vertrag, Anschluss, AC, K01–K12 und offene Einzelkriterien. Für Q5 auch [Abnahmen](../phase3/Q5/Abnahme.csv) lesen.
3. Starte drei echte Subagenten. Einer verfolgt Einstieg und Kontrolllauf, einer Störung und Wiederanlauf. Der dritte prüft unabhängig vom Empfänger zurück, einschliesslich einer positiven Funktion ohne Ausgangsbefund, und kontrolliert anschliessend den festgeschriebenen Fachcommit. Arbeite selbst an mindestens einer vollständigen Kette mit. Du koordinierst isolierte Testdaten und führst die Ergebnisse zusammen. Nur die Hauptsession schreibt auf GitHub. Fehlt unabhängige QA, weise das offen aus.
4. Bearbeite die eigenen Fälle gemäss Priorität im Prüfplan. Erhebe vorab je Grenze Modus, verfügbare Umgebung und konkrete Voraussetzung. Verwende nur lokal isolierte, freigegebene Testmittel, synthetische Daten oder vorhandene bereinigte Belege. Keine produktiven Starts, externen Aktionen, Änderungen an Bestand, CI, Cluster oder Prüfregeln. Fehlende Umgebung blockiert nur die jeweilige Aussage. Keine künstliche Freigabe mit Doubles. Bei Modus B nur vorhandene Belege auswerten. Bei zusätzlichem Laborbedarf bleibt die weitergehende Aussage ohne vorhandenen autorisierten Nachweis BLOCKED.
5. Je Fall Kontrolle, Störung, Wiederanlauf, fachlichen Endzustand und unabhängige Messstelle aus der Karte prüfen. Jede Zusatzvariante mit eigenem Schlüssel auswerten. Gleiche Evidenz nur bei gleicher Quelle, Operation, Version, Wirkung und Empfänger teilen. Bei anderem Vertrag eigene Teilprobe unter derselben Fall-ID. Ein Fall ist ein organisatorischer Rahmen. Die Zuordnung behauptet keine durchlaufene Kette. Für Kontext ausserhalb des Laufs statischen Vergleich mit Beleggrenze protokollieren. Kein PASS durch blosses Lesen eines früheren Urteils.
6. Für jeden P0/P1 die konkrete Variante und die Originalgegenprobe aus [findings.csv](../findings.csv) gemeinsam prüfen. Für S6 gelten Voraussetzung, Abnahme und Grenze der [Restfrage](../phase2/Restfragen.csv). Für REMOVE und REWRITE heutige Verbraucher, funktionierende Negativfälle, Ersatznachweis und Rückweg vergleichen. Keine Entfernung oder Architekturentscheidung. Die [37 Hauptblockaden](../phase3/Blockaden.csv) sowie Q5-R13 und Q5-R20 benötigen ein eigenes Anschlussurteil.
7. Bei Folgeversuchen stets das gesamte Original mit Vorbedingung, Fehlerzeitpunkt, Wiederaufnahme und Endnachweis lesen. Q3/n und Q5/n nummerieren Datenzeilen bzw. Reihenfolge ab 1. Q2/P4-05 und Q4/E04 sind je in D und M aufgeteilt. Die Kennung nach dem Schrägstrich ist lokal. E33 ist allein für alle M-Anteile zuständig. Q4-E12 und Q4-E13 bleiben in Phase 5 bzw. 6.

## Fachliche Schwerpunkte

- **T01** Beginne mit E01 und E02. Zwei Starts und drei Enden sind kein konsistenter Versuch. Lesezustand vor jeder Wiederholung sichern. Gezielte Entwertung, parallele Geschwister, geänderte Spezifikation und Autorisierung nach Freigabe getrennt prüfen.
- **T02** Beginne mit E06. Q007 und Q014 an Treiber und Compiler unterscheiden. Commitzahl unabhängig von Budgetzeilen messen. Echo gegen den tatsächlich geprüften Snapshot und gegen fehlende oder alte Belege halten.
- **T03** Beginne mit E10 und E08. Stichtag und Folgetag je Profil, null Tests, leere Matrix, fehlende Coverage und falsche fachliche Ergebnisse trennen. Keine Ausnahme verlängern. E09 muss die Ursache und den korrekten Empfänger für eine Reaktion benennen.
- **T04** Beginne mit E11. Ressourcen ab erstem Befehl, tatsächlich beendete Kinder und unabhängige Besitzer prüfen. E34 zuerst O1, O1, dann O2 und verspätetes O1. In E33 ausschliesslich M untersuchen. Ohne Labor den statischen Befund von der offenen Laufwirkung trennen.
- **T05** Beginne mit E18. Unbestätigte Daten an Tag 2 und 14 prüfen. Für E16 Registry, Datenbank, Redis und Archiv je mit eigenem Leser und eigenem Rückweg dokumentieren. E15 nur D. Für Meldungen und Diagnose Zustellung, ACK, Sichtbarkeit und Korrelation separat prüfen.
- **T06** Beginne mit E25. Die drei Stagingbefunde in einer Gegenprobe mit drei Verweisen abgleichen. Plan, Index, Commit, angewandte Revision und tatsächlicher Empfänger sind getrennte Messpunkte. Bei E23 keinen externen Push auslösen.
- **T07** Beginne mit E17. Vollständige Objektauflösung, explizite Rücknahme einer Präferenz und fehlenden optionalen Beitrag prüfen. Editor, Retrieval und Preview als Experimente abgrenzen. Keine Produktintegration aus einem Spike ableiten.
- **T08** Beginne mit E31. Ohne Chatkontext leere Operanden, Abbruch, aktualisierte Quellen und simulierte PVC-Auswahl prüfen. Für E30 vom Leser bis zum ursprünglichen Auftrag zurückgehen, einschliesslich Wiederaufnahme und fehlender Manifestbindung.
- **T09** Beginne mit E22. Tatsächliche Zustellung und Rolle getrennt von Promptdatei und Bytegrenze bewerten. E27 und E28 mit gleichem Zielumfang und optionalem Beitrag prüfen. Externe Änderungen an Compiler, Rollenwahl und Aufrufer dokumentieren.

## Ablage und unabhängiger Abschluss

Arbeite nur im vorbereiteten Branch `audit/p4-t01` bis `audit/p4-t09` passend zu deiner Session, nur unter `docs/audit/phase4/T01/` bis `T09/`. Prüfe vor dem ersten Schreiben Basis und vorhandene Zwischenstände. Setze bestehende eigene Arbeit fort. Kein Force-Push, kein Merge und keine Änderung zentraler Register. Sichere nach jeder Fallgruppe auf GitHub und prüfe den gespeicherten Stand.

- **Laufprotokoll.csv** mit dem exakten Kopf der [Vorlage](Laufprotokoll.csv). Eine Zeile pro Variante und Grenze. Nutze stabile lokale Varianten-IDs. Keine erfundenen Messwerte. Fehlende Angaben begründen.
- **Abgleich.csv** mit Kopf `typ,id,fall_id,variante,urteil,beleg,grenze`. Genau eine Zeile pro eigenem Fall (FALL), pro Beleg (BELEG) und Zusatzschlüssel (ZUSATZ). Mehrere Varianten-IDs durch Leerzeichen trennen. Alle IDs gegen Laufprotokoll und Soll prüfen. Blockierte Teilurteile explizit erhalten. FINDING hat für das zusammengefasste Urteil Vorrang vor BLOCKED, danach PASS. N/A nur bei vollständig begründeter Nichtanwendbarkeit.
- **Bericht.md** mit Voraussetzungen, tatsächlichen Befehlen, Grenzen, Gegenbelegen, Zahl der Wirkungen, Aufwand, erhaltenswerten Funktionen, Regressionsabnahme und offenen Fragen für Phase 5 und 6. Zusammengehörige Belege müssen dieselbe Ausführung identifizieren.
- **Schluss.md** nach unabhängiger Prüfung mit Fachcommit, Soll-Ist-Mengen, Gegenprobe, Abweichungen und Urteil. Nach fachlichen Änderungen betroffene Belege und Verbraucher erneut prüfen. Abschliessend Branch, Fach- und Schlusscommit sowie verbleibende Blockaden melden. Ein bestandenes Audit erteilt keine Betriebsfreigabe.
