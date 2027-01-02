# Phase 4 · Zentrale Gesamtprüfung

**Bestanden als Auditlieferung am 02.01.2027.** Neun unabhängige Schlussprüfungen der Sessions und eine zentrale Nachrechnung der Originaldateien. Die zentrale Prüfung hat die Protokolle und Quellen überprüft, ohne die Produktversuche neu auszuführen. [Urteil und Beleggrenzen](Abschluss.md).

[Auftragsbasis](https://github.com/datrab/kubeclaw/commit/f0c1c4f74045ee3a5eb5708f36b1b0ce6ff1f94a) · [Geprüfte Konsolidierung](https://github.com/datrab/kubeclaw/commit/fd2e40e761a26df7e6d335436794b5362f14fdcc)

| Session | Fachcommit | Schlusscommit | Dateien | Zeilen | Zuordnungen |
|---|---|---|---:|---:|---:|
| [T01](T01/Schluss.md) | 5ab9ee4c4c545399da6b838077f4017652715658 | 41f92bf32db57ee29dcff55ddc8911815a26ee75 | 6 | 179 | 88 |
| [T02](T02/Schluss.md) | 0ac03518c4fd3c5137df23de489bb653e4e410e6 | 18d0cd38c2351ce68733ed5348882c1a6de13e22 | 4 | 113 | 67 |
| [T03](T03/Schluss.md) | 7871fcb1f90b98e0433aeafbc7cc865b308b38a2 | cb6075e3c3e9b9c978b2bc7a876ecae444c46e94 | 4 | 281 | 106 |
| [T04](T04/Schluss.md) | 531c4fc9ba40fc33d4ba875df7fd32eb2c2db7d4 | 1c515c26bac7c54d8cda1186f4e9549753c054d5 | 4 | 179 | 90 |
| [T05](T05/Schluss.md) | c6caa92de33e521e0356ca144ddea61d6fe77447 | 4c83664ef4a6b8285d6fe5886770e1f929d84566 | 4 | 208 | 106 |
| [T06](T06/Schluss.md) | e930ac2d1fe7be07a9e4fd37a487753e4def4c7a | 9ac4dded118f9c5d26d73e02ac0bc3c4d14a206f | 4 | 90 | 76 |
| [T07](T07/Schluss.md) | 2efef2fb56d1b6ca44d5c08b74bcf8b603b5d459 | 24657c2718a9c32929c4be35bee8ee9ea369e710 | 4 | 105 | 77 |
| [T08](T08/Schluss.md) | d96e07fdcc5a0d561bf34446ed7332319ce44c31 | 9274b2ab7e70af975ee05ab4f8a6584ae909b316 | 5 | 214 | 85 |
| [T09](T09/Schluss.md) | 21b5e661db67cf9015b2e5cc414fd112eef82351 | 7f79aa662a97617f9a2bf14f927c236c01b0b977 | 25 | 186 | 81 |

Alle 60 Git-Objekte unverändert übernommen. Die neun Branches ergänzen ausschliesslich ihren eigenen Bereich. Nach den Fachcommits kam jeweils Schluss.md hinzu. In T09 entfiel zusätzlich ein nachgestelltes Leerzeichen in Gegenprobe.mjs. Vergleich nach Entfernung des nachgestellten Leerraums identisch. T07 hat 12 statt der im Kurzprompt genannten 10 Zusatzaufträge geliefert, T09 15 statt 14. Beide entsprechen dem vollständigen Register einschliesslich der drei Zusatzkontrollen.

## Kontrollen

- Fall-, Beleg- und Zusatzschlüssel mit den drei Sollregistern verglichen. 776 eindeutige Zuordnungen. Keine fehlenden oder fremden Schlüssel, ungültigen Variantenverweise oder unverknüpften Protokollzeilen. Alle 42 Felder je Zeile belegt. Das schliesst ausdrücklich dokumentierte fehlende Messwerte ein.
- Anhand des Git-Baums 3’367 Pfad- und Blobangaben in Einstieg und Empfänger mit 730 verschiedenen Pfad-Objekt-Paaren kontrolliert. Zeilenobergrenzen gegen Inventar und geänderte M-Dateien geprüft. 1’529 Zeilen auf D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9 und 26 ausschliesslich in E33 auf M 09a8fe8d2d75a5148c74cba195b39fff7728d0c5. Keine Abweichung.
- Zweite Berechnung über SQLite aus unveränderten CSV-Dateien mit separater Spaltenauswahl, Mengenvergleich und Urteilspriorität stimmt überein. Sechs absichtliche Fehler in Wegwerfkopien wurden erkannt. Geprüft wurden falscher Fallschlüssel, unbekannte Variante, falsches Urteil, falsche Revision, geänderter Kopf und doppelte Zeile.
- Der Phase-5-Quellindex bleibt mit 2’125 Zeilen bytegleich reproduzierbar. Seine Quellen und die zusätzlichen 776 Abgleiche überschneiden sich. T05 wiederholt zwei Absätze zu Kapazität und Bestandstests unter E15. Nur die referenzierten Varianten zählen.

## Urteilswechsel im Vergleich zu Phase 3

| Damals / jetzt | PASS | FINDING | BLOCKED |
|---|---:|---:|---:|
| PASS | 85 | 5 | 26 |
| FINDING | 6 | 376 | 9 |
| BLOCKED | 3 | 2 | 34 |

495 gleiche und 51 unterschiedliche Urteile über alle 546 Beleg-IDs einschliesslich Teilbelegen. Die ursprünglichen Bewertungen bleiben bestehen.

- **35 jetzt blockiert.** 26 frühere PASS und neun frühere FINDING reichen für die weitergehende Beobachtung nicht aus. Die konkreten fehlenden Voraussetzungen stehen unter [Offene Proben](OffeneProben.csv). Kein Gegenbeweis zur früher belegten Teilfunktion.
- **Fünf neue Gegenbeispiele nach PASS.** Q5-R09 betrifft Reihenfolge beim Rehydrieren und Stringvergleich. Q1-G07 überspringt bei fehlenden Fakten wie bei clean. Q2-G14 betrifft die zweite Git-Wirkung trotz Budget. Q3-L18 erreicht beim grösseren Retrieval-Versuch Recall 0,60 statt mindestens 0,80, während die kleine Wiederanlaufprobe besteht. Q5-E21 lässt im Mischbestand einen unsicheren Auftrag aus der Sicht verschwinden. Diese fünf Grenzen einzeln nachprüfen.
- **Sechs engere PASS nach FINDING.** Q3-R25/R26 bestätigen Bindungsfunktionen und Schema, keine vollständige Migration. Q3-L21, Q3-L27 und Q3-L10 betreffen Summary-Leser, eingebetteten Rollenaufbau und Repository. Historische Erzeuger, Rollback und API-Berechtigung bleiben getrennt. Q5-P07 belegt die lokale Präferenzfunktion. Die Zeitregel ist bei L03 zu bewerten.
- **Drei lokale PASS nach BLOCKED.** Q5-E30 gelingt nach gemeinsamer Wiederherstellung von Header und Archiv, der Header allein reicht nicht. Q5-F02 erhält nach Prozessende ein Bundle und einen Bericht. Q5-R20 bestätigt lokal die erneute Quittung vor Ablauf. Das Risiko des unbestätigten Erstimports bleibt bestehen.
- **Zwei FINDING nach BLOCKED.** Q5-R03 belegt ein Problem in der lokalen Schleife, der Wechsel zwischen zwei Hosts bleibt offen. Q5-E13 belegt eine Abweichung im Mapper. Eine tatsächliche Zustellung ist damit nicht bestätigt.

## Reproduktion

Im Repository-Stamm mit Python 3 ausführen. Der erste Befehl prüft die drei abgeleiteten Tabellen gegen alle Originalregister. Der zweite vergleicht die Phase-5-Basis.

```sh
python3 docs/audit/phase4/auswertung.py
python3 docs/audit/phase5/index.py | diff -u docs/audit/phase5/Pruefsoll.csv -
```

Mit --datei Fallbilanz, OffeneProben oder Querschnitt gibt die Auswertung die jeweilige Tabelle auf stdout aus. Die Nachrechnung prüft Zuordnungen und Zählungen. Die Bedeutung der Beobachtungen erfordert die jeweilige Gegenprobe.
