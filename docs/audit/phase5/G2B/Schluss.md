# G2B · Unabhängige Schlussprüfung vom 02.01.2027

**Bestanden als Entscheidungshilfe für Phase 6.** Geprüfter [Fachcommit](https://github.com/datrab/kubeclaw/commit/918ba871451078348c9d44a44a0faad9e7a20c09) auf audit/p5-g2b. Basis e03186367ecd91bd96e9aa6a17f0adc2c39ad5b9. Der nachfolgende Abschlusscommit ergänzt ausschliesslich diese Datei. [Erkenntnisse](Erkenntnisse.md) · [Zuordnung](Zuordnung.csv) · [Gegenurteile](Gegenurteil.csv).

## Zuständigkeit und Reichweite

Die Hauptsession prüfte Quellen und Verbraucher, erstellte die beiden Register und bewertete die Entscheidungen. Drei getrennte Subagenten arbeiteten lesend. Vertrag prüfte Einstieg und Schreibverhalten, Empfang prüfte Rollenauswahl und positive Gegenbeispiele. QA formulierte vorab eigene Erwartungen und las die Lieferung danach am festen Fachcommit erneut über GitHub. Der Eintrag G2B-QA bezeichnet die unabhängige Lieferprüfung. Sie umfasst den vollständigen Register- und Variantenabgleich sowie risikobasierte technische Gegenproben. Sie ist keine zweite manuelle Einzelprüfung jedes Produktpfads.

## Nachrechnung

| Gruppe | Soll und Ist |
|---|---:|
| Nachweis | 207 |
| Ausschluss | 64 |
| Nachtraegliches_PASS | 7 |
| FALL | 5 |
| BELEG | 59 |
| ZUSATZ | 31 |
| Gesamt | 373 |

- QA leitete die Schlüssel aus Pruefsoll über die drei G2-Gruppen und A16, A17, A18, A20, A21 sowie aus Querschnitt über E15, E16, E19, E24, E25 neu ab. Beide Richtungen gegen Zuteilung und Lieferung stimmen. 373 verschiedene Paare, 373 eindeutige Prüfungen, alle acht Themen erreichbar. Keine fehlenden oder zusätzlichen Schlüssel, falschen Köpfe, leeren Felder oder verwaisten IDs.
- 327 Verweise über Session, Fall und Variante. 145 verschiedene Protokollzeilen an D, 25 PASS, 68 FINDING, 52 BLOCKED. Jeweils in dieser Reihenfolge E15 4/7/8, E16 10/17/21, E19 0/4/9, E24 8/33/12 und E25 3/7/2. Die 52 offenen Zeilen betreffen 54 der 95 Zuordnungen. Keine Summierung mehrfach genutzter Varianten. Alle Einzelurteile stimmen mit T05/T06 überein.
- 110 Belegt, 37 Einzugrenzen, 226 Offen, 0 Widerlegt. Gegenstand ist die Reichweite des jeweiligen Ersturteils. Ein lokales Gegenbeispiel kann eine pauschale Zusage widerlegen und den früheren Befund bestätigen. 44 BELEGT, 202 ABNAHME, 120 BESTAND und 7 VOR_ENTSCHEID. Keine Umbuchung im Bestand.
- Hauptsession ergänzend am festen Stand. 59 frühere Urteile in 20 Original-JSON-Dateien mit Phase 3 abgeglichen. Die 349 Pfad-/Objektangaben in Einstieg und Empfänger der 145 Zeilen entsprechen 120 verschiedenen Paaren im Inventar mit den Deltas bis D. Bei den 147 betroffenen Phase-2-Paketen alle 676 Inventar-Objektangaben in den Paketberichten gefunden. Alle 64 Ausschlüsse im ursprünglichen Kriterium und 214 S6-Urteile in results.csv abgeglichen. Diese Kontrollen belegen Referenzen und Herkunft, keine erneute Ausführung.
- Fünf absichtlich fehlerhafte Kopien im Speicher erkannt. Fremder Schlüssel, leere Begründung, ungültige Prüfungs-ID, unbekanntes Thema und ersetzte Variantenbeobachtung. Nachprüfung am unveränderten Stand erfolgreich.

## Fachliche Gegenprüfung

| Bezug | Urteil der Gegenprüfung |
|---|---|
| Q5-R03 · BLOCKED → FINDING | Die lokale Besitzprüfung funktioniert beim Erwerb. QA nahm den endgültigen Dateiinhalt als anderen Messpunkt. Nach Freigabe im finally und neuer Mutation bleibt 2b. Lokale Sperrwirkung dadurch begrenzt, Zweithost offen. |
| Q2-B39 · FINDING → BLOCKED | Die Prüfung der Eingabe und die Rückgabe des Providers ersetzen keine Bestätigung der Route. Die fachlich unbewertete Rückgabe beim Entfernen bleibt ein lokaler Befund. |
| Q4-G17 · PASS → BLOCKED | QA verfolgte die wirksame Redis-Chartwahl 28.1.0 und den Werte-Digest über scripts/argocd-self-management.mjs:113–116,219 zurück zu versions.json. Aus dieser positiven Kontrolle folgt kein Neustart des installierten Systems. |
| Q4-G18 · PASS → BLOCKED | Entsprechend PostgreSQL 18.11.3 über denselben Generator Z.129–132 und die getrennte Wertequelle. Der Beleg endet vor Wiederherstellung und Anwendungsleser. |
| Drei Stagingbefunde · E25 | Ein gemeinsamer Fehler. Der lokale Check schützt den getesteten Codewechsel. QA prüfte zusätzlich die Gegenrichtung. Bei fehlender Codeanforderung liest der Check die Datei nicht. Den Zielbaum deshalb auch auf unerlaubte Restdateien prüfen. |
| Positive Rückwärtsprobe · E24 | Die ältere Prism-Rolle ist bytegleich und in applications.yaml aktiv. A21-P101 ist folglich kein pauschal entbehrliches Archiv. Beide Prüfsummen und die Grenze zur bedienten Revision stehen in GB6. |

Keine zwingende Korrektur nach dem Fachcommit. Die Präzisierungen zu RWO gegenüber RWOP und zur aktiven Prism-Rolle waren bereits im geprüften Stand enthalten. Vor jeder Übernahme bleiben nur die drei bedingten Fragen aus dem ersten Abschnitt von Erkenntnisse.md zu klären. Alle anderen fehlenden Nachweise entsprechend dem gewählten Neubauumfang behandeln.

## Wiederholung aus dem Repository-Stamm

```sh
python3 docs/audit/phase4/auswertung.py
python3 docs/audit/phase5/index.py | diff -u docs/audit/phase5/Pruefsoll.csv -
python3 docs/audit/phase5/aufteilung.py | diff -u docs/audit/phase5/Zuteilung.csv -
```

Ergebnis 36 Fallbilanzen, 319 offene Proben, 776 Querschnittszeilen und zweimal leere Differenz. Die Skripte prüfen die zentrale Grundlage. Die G2B-spezifische Kontrolle erfolgt über das Paar quellgruppe und quellschluessel, danach pruefung_id und die GB-Überschriften. Quellenstände siehe Erkenntnisse.md. Keine Produktänderung, kein Live-Test, keine Freigabe für Betrieb, Löschung, Merge oder Architektur. F1 und die bediente Revision bleiben unbestätigt.
