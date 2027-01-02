# G1C · Unabhängiger Abschluss vom 02.01.2027

**Als Auditlieferung bestanden.** Branch audit/p5-g1c. [Erkenntnisse](Erkenntnisse.md) · [Zuordnung](Zuordnung.csv) · [Gegenurteil](Gegenurteil.csv). Keine Betriebsfreigabe. Der vollständige F1-Lauf bleibt offen.

## Festgeschriebene Grundlage

| Stand | Commit |
|---|---|
| Auftrag und Register | e03186367ecd91bd96e9aa6a17f0adc2c39ad5b9 |
| Phase 3 | ae7bd5a1652eb1decae30ee05b05d96deea5d07c |
| Phase 4 einschliesslich Gesamtprüfung | ce3a00108f8cb04bb8c577d4ba9398bc8f1f1f5e |
| Produkt D | ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9 |
| Erste unabhängige Prüfung | [44c22b8a](https://github.com/datrab/kubeclaw/commit/44c22b8a1a15458ae0ae11213efcc988f5c49c7b) |
| Korrigierter und erneut unabhängig geprüfter Fachcommit | [65182293](https://github.com/datrab/kubeclaw/commit/65182293302920b0aa53826e87c0da276ce1c9aa) |

Die Hauptsession hat die Quellen zugeordnet, D gegen die Paketberichte geprüft, unter anderem Cursor, Quittung, Betriebsabfrage und Release-Leser abgeglichen und die Entscheidungen formuliert. Drei gesonderte Subagenten haben mitgearbeitet. „vertrag“ verfolgte Aktivierung, Konfiguration, Aufrufe und Fehlerpfade. „empfang“ ging von Handoff, Zielquittung, Logs und Release zurück. „qa“ (G1C-QA) formulierte vor der Lieferung eigene Erwartungen und überprüfte anschliessend die beiden festen Commits. Nur die Hauptsession schrieb auf GitHub.

Statische Prüfung mit Git und Python 3 sowie Gegenlektüre vorhandener bereinigter lokaler Versuchsbelege. Keine neuen Produktversuche, externen Testaufrufe oder Eingriffe. Die unterschiedlichen früheren Laufumgebungen gelten nur im jeweils verlinkten Umfang. Der spätere Renovate-Vorgang Q038 bleibt historischer Kontext. M ist keine Produktbasis dieser Lieferung. Die Phase-3- und Phase-4-Verzeichnisse stimmen mit den angegebenen Abschlussständen überein.

## Vollständigkeit und Beleggrenzen

- 314 eindeutige Paare je Soll, Zuordnung und Gegenurteil. Beide Differenzmengen leer. 247 Befundverweise aus 105 Ursprungspaketen mit 191 verschiedenen Ursprungspfaden und passenden D-Objekten. Kein P0, 18 P1, 161 P2 und 68 P3. Dazu 50 BELEG, 3 FALL und 14 ZUSATZ. Die drei P1-Zusatzbezüge sind S1-A17-P014-F01, S1-A20-P027-F01 und der fremde Ursprung S4-A04-P013-F01.
- 193 Variantenverweise ergeben 93 unterschiedliche Tripel aus Session, Fall und Variante. E20 umfasst 22, E21 46 und E23 25. Zusammen 7 PASS, 39 FINDING, 47 BLOCKED im Original. Alle Varianten der drei Fälle sind erfasst. Die 18 P1-Anschlüsse enthalten zusätzlich 45 unterschiedliche Tripel, davon 41 ausserhalb dieser 93. Sie sind Kontext und erhöhen das Prüfsoll nicht.
- Vorlage und Spalten geprüft, keine leeren Felder oder verwaisten IDs. 314 Prüf-IDs führen zu zehn Erkenntnissen. 240 Belegt, 60 Einzugrenzen, 14 Offen und 0 Widerlegt. Das sind Urteile zur Reichweite früherer Aussagen. Sie heben keinen Produktbefund auf. 281 ABNAHME, 21 BELEGT, 11 VOR_ENTSCHEID und 1 BESTAND bezeichnen die Verwendung in Phase 6.
- Die unabhängige Kontrolle prüfte die vollständigen Schlüssel, Varianten und Quellanker sowie fachlich die sechs Wechsel, P1, positive Gegenbelege und die wichtigsten Empfehlungen. Sie ist keine Wiederholung aller früheren Tests. Kein Schluss aus fehlender Aktivität auf Löschbarkeit.

## Gegenprüfung am anderen Messpunkt

**Zielwirkung statt lokaler Fortschrittszahl.** Der stärkste Einwand gegen eine zusätzliche Zustellprüfung ist der funktionierende lokale Wiederanlauf. In A22-P140 AC02 und operator-delivery.test.mts:89–111 bleibt die Zielwirkung beim verlorenen ACK einmalig. Der Gegenfall unresolved erreicht ebenfalls eine Wirkung, trotz fünf Versuchen und ohne Cursor. Somit beweist auch ein fehlender Cursor nicht, dass erneut gesendet werden darf. Das rechtfertigt den zusätzlichen Abgleich für externe Schreibwirkungen. Eine reine Projektion kann aus dem bestätigten Ereignis neu entstehen.

**Positive Funktion vom Leser zurück.** skills/nova/plugins/demo-handoff/src/binding.ts:26–30 prüft das vollständige gespeicherte Artefakt gegen den nachgelesenen Beleg. Zeilen 5–20 binden Kandidat, Manifest, Ziel und Inhalt. operator-messaging/src/adapter.ts:107–116 begrenzt diesen Lookup auf Discord. Der Nutzen ist die Zuordnung zum richtigen Vorgang. Weder menschliche Zustimmung noch Empfang des generischen Publishers folgen daraus. Unabhängig davon bestätigt T06/E23-B16 einen passenden und vier abgewiesene Release-Belege. E23-T16 zeigt eine Grenze des Selbstvergleichs an einem anderen Leser.

**Abweichungen.** Q4-G29 und Q5-O02 behalten lokale PASS für Vorrang und Ausschnitt. Q5-E06, Q5-E07, Q5-E14 und Q5-E28 behalten die engeren Befunde zu Blockierung, Dokumentation, Abbruchfenster und Compilerwahl. Die sechs weitergehenden Wirkungen bleiben BLOCKED. Einzelgrenzen und Folgeproben stehen in Erkenntnisse.md und den jeweiligen CSV-Zeilen.

**Mehrfache Bezüge.** P063 bestätigt lokal den leeren Fehlertext als Ursache, P312 grenzt wegen Z25-Limit die Empfängerwirkung ein. P089 lässt Verlust nach Registry-Ersatz unbewiesen, P313 bestätigt die fehlende Einbindung im ausgewählten Manifest. Die drei Rückkehrbefunde aus A21-P110, P003 und P010 haben zusammen eine Stagingursache. Keine Addition zu unabhängigen Ausfällen.

## Korrektur und Nachprüfung

Die erste Prüfung fand 25 Reichweitenbeschreibungen im Feld naechste_probe. Diese wurden durch konkrete Prüfungen ersetzt. Der Handoff-Pfad ist ausgeschrieben, drei S6-Originalbelege sind direkt verlinkt und die beiden mehrfach zugeordneten P1 nach Messpunkt differenziert. Der unabhängige Prüfer hat alle 33 geänderten CSV-Zeilen und die fachlichen Ergänzungen am korrigierten Commit kontrolliert und bestätigt. Schlüssel und Urteile blieben unverändert.

Die offenen Wahlfragen betreffen automatischen Wiederholungsversand (3 Bezüge), Wiederfinden von Digests und notwendige Persistenz (7) sowie Verzicht auf die alte Hülle bei unbekannten externen Lesern (1). Alle anderen Nachweise sind im ausgewiesenen Umfang verwendbar oder am Neubau abzunehmen. Vor der Übernahme alter Rollen- und Ausführungsverträge gilt weiterhin die D2-Grenze.

## Nachrechnung

Im Repository-Stamm am Fachcommit. Die ersten drei Befehle kontrollieren die zentralen Quellen. Der kurze Abgleich danach prüft beide Richtungen der Lieferung.

```sh
python3 docs/audit/phase4/auswertung.py
python3 docs/audit/phase5/index.py | diff -u docs/audit/phase5/Pruefsoll.csv -
python3 docs/audit/phase5/aufteilung.py | diff -u docs/audit/phase5/Zuteilung.csv -
python3 - <<'PY'
from pathlib import Path
import csv, re
p = Path("docs/audit/phase5")
def read(name):
    with (p / name).open(encoding="utf-8", newline="") as src:
        return list(csv.DictReader(src))
def key(row):
    return row["quellgruppe"], row["quellschluessel"]
s = [a for a in read("Zuteilung.csv") if a["session"] == "G1C"]
z, g = read("G1C/Zuordnung.csv"), read("G1C/Gegenurteil.csv")
assert len(s) == len(z) == len(g) == len(set(map(key, s))) == 314
assert set(map(key, s)) == set(map(key, z)) == set(map(key, g))
assert all(value.strip() for row in z + g for value in row.values())
def links(rows):
    return {row["pruefung_id"]:key(row) for row in rows}
assert links(z) == links(g) and len(links(g)) == 314
report = (p / "G1C/Erkenntnisse.md").read_text(encoding="utf-8")
assert {a["erkenntnis_id"] for a in z} == set(re.findall(r"^## (G1C-\d+)", report, re.M))
PY
```
