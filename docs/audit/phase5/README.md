# Phase 5 · Unabhängige Gegenprüfung vor dem Neubau

**Phase 5 abgeschlossen · 02.01.2027.** [Erkenntnisse](Abschluss.md) · [Gesamtprüfung](Schlusspruefung.md) · [Entscheidungsfragen](Entscheidungsfragen.csv). Der Neubau soll Software und Infrastruktur unterstützen. Die gemeinsame Produktdefinition und Architekturwahl in Phase 6 stehen aus.

**[Aufträge](Auftraege.md) und [Zuteilung](Zuteilung.csv) vom 02.01.2027.** Der jeweilige Session-Prompt beauftragt die eigene Gegenprüfung. Keine Löschfreigabe. Geprüft wurden die Aussagen über den Bestand, ihre Grenzen und die Folgen für den Neubau. Keine Reparaturen an der bestehenden Pipeline. Phase 6 entscheidet über die künftigen Lösungen.

[Quellindex](Pruefsoll.csv) · [Gegenproben für Entfall und Ersatz](Gegenproben.md) · [Leere Prüfvorlage](Gegenurteil.csv)

## Ursprünglicher Prüfrahmen

Basis ist der [zentrale Stand 29b1401a](https://github.com/datrab/kubeclaw/tree/29b1401ab6282c9bbb454fd5ef0a351dc91f3700/docs/audit). Die 2’125 Zeilen sind Quellverweise. Mehrere können dieselbe Ursache betreffen. Sie zählen weder eigenständige Fehler noch nötige Testläufe.

| Quelle | Zeilen | Aufgabe der Gegenprüfung |
|---|---:|---|
| [Befunde](../findings.csv) | 1’147 | Ursprung, Wirkung und mögliche Gegenbelege prüfen. P0 und P1 zuerst. |
| [Offene Nachweise](../phase2/Restfragen.csv) | 530 | Feststellen, welche Aussage ohne die fehlende Beobachtung unzulässig bleibt. |
| [N/A](../phase2/Kriterien.csv) | 238 | Jeden Ausschluss vom potenziellen Verbraucher her prüfen. |
| [Nachträgliche PASS](../phase2/Entscheidungsvorlage.md) | 73 | Prüfen, ob der Nachtrag genau die beanspruchte Wirkung und Umgebung belegt. |
| [Empfehlungen](../phase2/Empfehlungen.csv) | 137 | Erhalt, Änderung und Entfall mit identischen Massstäben prüfen. |

Der [Phase-4-Index](../phase4/Zuordnung.csv) ordnet alle 87 P0/P1, 32 priorisierte S6-Fragen, A01-P001/K08 sowie sechs bedingte REMOVE und zwei REWRITE zu. Der Quellindex enthält die aktualisierten Fallverweise. [Phase 4](../phase4/Abschluss.md) ist abgeschlossen. Der [Querschnitt](Querschnitt.csv) ergänzt den Quellindex um 36 Fallurteile, 546 Belegzuordnungen und 194 Zusatzaufträge. Offene_Teilurteile zählt innerhalb einer Zuordnung. Die Spalte wegen gemeinsam verwendeter Varianten nicht summieren. Für die 319 offenen Zeilen [OffeneProben](../phase4/OffeneProben.csv) nutzen.

Zuerst die 51 Urteilswechsel aus [Phase 4](../phase4/Schlusspruefung.md) prüfen. Auch die 495 übrigen Belegbezüge behalten ihren Prüfumfang. Für jede Variante die Kombination aus Session, Fall und Varianten-ID in Laufprotokoll.csv verwenden. Prüfstand Phase 3 ae7bd5a1652eb1decae30ee05b05d96deea5d07c, Phase 4 fd2e40e761a26df7e6d335436794b5362f14fdcc. Aus dem Repository-Stamm prüft python3 docs/audit/phase4/auswertung.py die neuen Verweise.

Das Feld direkte_fall_ids enthält ausschliesslich ausdrücklich aufgeführte Schlüssel. Für N/A und nachträgliche PASS hat der Phase-4-Index keine eigene Zuordnungsspalte. Ein leeres Feld belegt weder fehlende Prüfung noch Entbehrlichkeit. Eine Fall-ID belegt nur Planung. Keine automatische Ableitung aus gemeinsamem Paket oder Stichwort.

## Ursprüngliche Startbedingungen

1. Zentral bestätigte Schlussstände aus [Phase 3](../phase3/README.md) und [Phase 4](../phase4/README.md) mit Commit, Prüfumgebung und offen gebliebenen Grenzen festhalten. D bleibt ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Abweichende main-Stände getrennt behandeln.
2. Quellindex neu erzeugen und Änderungen gegen den vorbereiteten Stand abgleichen. Zusätzlich die Vereinigungsmenge aller Übergaben, abweichenden Urteile, Ausschlüsse, Entfallkandidaten, Ersatzevidenz und abgebrochenen Varianten aus Q1–Q6 und den E2E-Protokollen bilden. Der Generator liest nur die sechs bestehenden CSV-Quellen. Die neuen Abschlussformate liest die gesonderte Phase-4-Auswertung.
3. Je belegter Funktion auch erfolgreiche Fälle ohne Befund aufnehmen. Von jeder Ausgabe mindestens bis zur tatsächlichen Nutzung zurückgehen. Umgekehrt vom Einstieg die Wirkung suchen. Nicht erreichte, optionale und externe Verbraucher sichtbar halten. Keine vorab festgelegte Gesamtzahl für den Abschluss.

## Empfohlene Arbeitsteilung

| Bereich | Federführung | Ergebnis |
|---|---|---|
| G1 | Befunde und Widersprüche | P0/P1 einzeln am Original prüfen. Andere IDs einzeln zuordnen und nur bei gleicher Ursache, gleichem Vertrag und gleicher Wirkung gemeinsam untersuchen. |
| G2 | Ausschlüsse und Beleggrenzen | N/A, offene Nachweise, nachträgliche PASS und Ersatzbelege prüfen. Vollständige Läufe von Teilbelegen abgrenzen. |
| G3 | Funktionserhalt und Entfall | Alle 137 Vorschläge sowie neue Kandidaten prüfen. Ebenso funktionierende Wege ohne negative Befunde berücksichtigen. |
| Gesamtprüfung | Unabhängiger Prüfer am festen Lieferstand | Soll neu ableiten, Doppelzählungen und verwaiste Schlüssel suchen, Widersprüche gegen Quellen prüfen und Reichweite des Urteils nennen. |

Eine Person oder Session darf ihr eigenes Ersturteil nicht abschliessend bestätigen. Erst die Anforderung und die eigenen erwarteten Beobachtungen aus dem ursprünglichen Vertrag formulieren, dann frühere Bewertung und Begründung vergleichen. Für die Schlussprüfung einen anderen Leser oder Messpunkt wählen. Ein zweiter Blick auf denselben Summenzähler genügt nicht.

## Prüfentscheid je Aussage

- **Belegt** ist nur die tatsächlich geprüfte Wirkung im angegebenen Umfang. Festhalten, welche Eingabe das Urteil widerlegen würde.
- **Einzugrenzen** ist eine weitergehende Aussage, etwa wenn ein lokaler Import gelingt, der externe Empfang aber unbewiesen bleibt. Gültigen Teil und fehlende Bedingung trennen.
- **Widerlegt** verlangt einen konkreten Gegenbeleg an passender Revision. Ursprüngliches Urteil erhalten, Korrektur mit Wirkung und erneutem Abnahmetest vorschlagen.
- **Offen** bleibt eine nicht entscheidbare Aussage. Den fehlenden Nachweis, bisherigen Versuch, nächste Probe und die gesperrte Schlussfolgerung angeben.

Diese Urteile bewerten die frühere Aussage. Eine bestätigte Fehlfunktion bleibt ein FINDING. Eine bestätigte Beleglücke bleibt BLOCKED. Ein fehlender Lauf ist kein N/A. Frühere Register nur durch einen gesonderten konsolidierten Beschluss ändern. Der [Prüfkatalog](../CHECKLIST.md) gilt weiter.

## Beispiele für unabhängige Gegenbelege

- **E06 und S6-R5-B02.** Vom Git-Verlauf statt vom erfolgreichen zweiten Versuch ausgehen. Zwei Commits bei einer Budgetbuchung belegen im lokalen Test eine doppelte Wirkung. Keine Hochrechnung auf den Produktivbetrieb.
- **E17 und S6-R6-F01.** Eine fehlende Objektreferenz bereits vor der Sicherung feststellen. Nach Restore tatsächlich über den Verbraucher lesen. Damit lassen sich unvollständige Freigabe und durch Restore verursachter Verlust unterscheiden.
- **E30 und A22-P069/K08.** Ohne Originalmanifest fehlt der historische Importnachweis. Ein synthetischer Leser-Test bleibt als Teilbeleg erhalten.
- **E10 und Q001.** Den Fehler am unveränderten Profil nachweisen. Unerreichte nachfolgende Prüfungen einzeln abgrenzen. Keine Ausnahme verlängern, um einen erfolgreichen Gesamtlauf zu erzeugen.

## Abschluss und Übergabe

Je Quellschlüssel auf ein Gegenurteil oder eine eindeutig begründete gemeinsame Prüfung verweisen. Die [Vorlage](Gegenurteil.csv) ist für spätere Ergebnisse bestimmt. Keine zweite Befunddatenbank anlegen. Neue Widersprüche mit beiden Belegen erhalten. Alle P0/P1, strittigen Aussagen, Entfallkandidaten und architekturentscheidenden Blockaden brauchen eine ausdrückliche Schlussfolgerung, auch wenn sie offen bleibt.

Phase 6 erhält je Funktion die fachliche Zusage, heutige Verbraucher, Verlustfolge, sichere Erhaltungs- oder Ersatzoption, Abnahme, offene Entscheidung und Rückweg. Umgekehrt braucht jede vorgeschlagene neue Komponente eine Anforderung. Fehlende Nutzung im geprüften Ausschnitt ist kein Löschbeleg. Keine der Phasen autorisiert Änderungen an der laufenden Pipeline.

## Reproduktion des Quellindex

Aus dem Repository-Stamm mit Python 3 am vorbereiteten Stand. Die Befehle lesen nur die Auditregister.

```sh
python3 docs/audit/phase5/index.py | diff -u docs/audit/phase5/Pruefsoll.csv -
```

Eine leere Differenz bestätigt den Index. Die inhaltliche Gegenprüfung bleibt separat.
