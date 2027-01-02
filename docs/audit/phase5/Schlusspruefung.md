# Gesamtprüfung Phase 5

**Bestanden als Auditlieferung am 02.01.2027.** [Geprüfter Gesamtstand](https://github.com/datrab/kubeclaw/commit/b8cbde0006b6befd4c4e1c54a03471cfae73dfe7) auf [Auftragsbasis](https://github.com/datrab/kubeclaw/commit/e03186367ecd91bd96e9aa6a17f0adc2c39ad5b9). Die Prüfung bestätigt die Zusammenführung und Reichweite der neun Gegenprüfungen. Sie ersetzt keinen vollständigen F1-Lauf und gibt weder Betrieb noch Migration oder Architektur frei.

| Quelle | Unabhängig geprüfter Fachcommit | Lieferung | Schlüssel | Prüfungen | Vor Entscheid |
|---|---|---|---:|---:|---:|
| [G1A](G1A/Schluss.md) | 3e9fd8f49424534dcdd860c1c773f13b69281c42 | b33d08e8c085d01677c77ca55d55108cf3a6c9ef | 297 | 297 | 5 |
| [G1B](G1B/Schluss.md) | 53f7b2847eecbd2126a20869a9cc8c38b6b1a5ae | 4416674da0e3f23fccf395447e9475eb7157979f | 241 | 241 | 1 |
| [G1C](G1C/Schluss.md) | 65182293302920b0aa53826e87c0da276ce1c9aa | 4340a28aa396f38f3294f6615565c154fbd2ae14 | 314 | 314 | 11 |
| [G1D](G1D/Schluss.md) | e5e0062f14bc2204e9f52d049f7dc50aa406ea15 | 1c9c7ac6bfa52feb219d3df503ada792c6ee9c77 | 327 | 320 | 0 |
| [G1E](G1E/Schluss.md) | 323b1b89388aced7705e0756177c55db7df18114 | 5ed519cfb108832f87318ce362a87195a1579306 | 344 | 344 | 9 |
| [G2A](G2A/Schluss.md) | 3412faee3920c15a28b3588bdf7221f301fde621 | 8ba6a79797cb18484f8967d8f11be0803ca6ad50 | 376 | 376 | 15 |
| [G2B](G2B/Schluss.md) | 918ba871451078348c9d44a44a0faad9e7a20c09 | 41e0a4736d3b858d674420a4adc3ff7748353e96 | 373 | 373 | 7 |
| [G2C](G2C/Schluss.md) | a5c6fd6144318f269b0557a9136e4a2bd60cebbb | 6aee8678bea9bfccaf61ccc7151b447877069f63 | 361 | 361 | 30 |
| [G3](G3/Schluss.md) | f11c0d22ff82b04a23c067ada0638d29ba74690e | d0d3d9c0bfbed6cd5f7cf9f020b6a7a135a0b5ce | 268 | 370 | 29 |
| Gesamt | | | 2’901 | 2’996 | 107 |

Alle neun Lieferungen stammen vom gemeinsamen Auftrag. Der jeweilige Schlusscommit ergänzt ausschliesslich Schluss.md. Die 36 Git-Objekte wurden unverändert übernommen. Alle Pfade liegen im zuständigen Teamverzeichnis. Die Schlussprüfungen der Teams sind über die Tabelle erreichbar. Die zentrale QA hat die Schlüssel, Herkunft, Zuordnungen, Gegenpositionen und Zähler geprüft. Keine Wiederholung aller Produktversuche.

## Was gezählt wurde

- 2’125 Quellen plus 776 Querschnittsbezüge. 81 teambezogene Erkenntnis-IDs. Alle Zuordnungen besitzen eine Begründung und auflösbare Prüf- und Erkenntnis-IDs. G1D verwendet sieben Gegenprüfungen für jeweils zwei zusammengehörige Verweise. G3 ordnet 138 Prüfungen zu 137 Empfehlungen und 232 Einzelvarianten zu 131 Querschnittsbezügen. Deshalb ist die Zahl der Gegenurteile um 95 höher als die der Quellverweise.
- 1’766 Belegt, 605 Einzugrenzen, 625 Offen, 0 Widerlegt. Die Urteile betreffen frühere Aussagen. Ein belegter Fehler bleibt ein Fehler. Eine engere Aussage kann belastbar sein, obwohl die weitergehende Behauptung offen ist. Die 625 offenen Prüfungen verteilen sich auf 525 Nachweise, 44 Belege, 37 Zusatzverweise und 19 Empfehlungen. Daraus folgt kein Auftrag zu 625 Tests.
- 1’920 Verweise liefern Abnahmeanforderungen, 747 reichen in ihrer Reichweite für die Entscheidung, 127 betreffen den Altbestand und 107 hängen von einer noch zu treffenden Wahl ab. Dies ist eine andere Sicht als das Gegenurteil und kein Mass für die Anzahl der erforderlichen Funktionen.
- 2’983 Prüfungen betreffen D und 13 ausschliesslich M in E33. Alle 51 Urteilswechsel sind zugeordnet. Der Querschnitt erschliesst die 1’555 Protokollzeilen, darunter alle 319 blockierten Teilproben. Keine Blockade wurde durch Zählung aufgehoben.

## Widersprüche und Doppelzählungen

Der [Paarvergleich](Paarvergleich.csv) enthält die 87 priorisierten Befunde, 33 Nachweisfragen und acht Empfehlungen, die zusätzlich als Phase-4-Schlüssel vorkommen. Die Gruppennamen bleiben Teil der Identität. Das zweite Auftreten ist kein weiterer unabhängiger Fehler.

- 70 Paare teilen die Einordnung, darunter 18 zweimal als VOR_ENTSCHEID. Die 107 Verweise tragen somit 89 verschiedene Schlüsseltexte. Auch diese sind keine 89 unabhängigen Entscheidungen.
- 41 Paare unterscheiden die belegte Einzelbeobachtung von der künftigen Abnahme. Beispiel Q001 ist der zeitabhängige Profilabbruch an D. Die Gegenprobe für das neue System muss weiterhin Profilfehler und fachliches Testergebnis unterscheiden.
- 16 Paare verbinden eine Voraussetzung für eine bestimmte Option mit der späteren Abnahme. Eine aktuelle Quittung am Ziel und die Fähigkeit, nach einem Abbruch korrekt weiterzumachen, sind zwei unterschiedliche Nachweise.
- A22-P069/K08 ist der einzige Gegensatz zwischen BESTAND und VOR_ENTSCHEID. Nur bei einer Übernahme historischer ACP-Belege wird das fehlende Originalmanifest zur Vorbedingung. Für einen Neubau ohne Altimport bleibt der historische Nachweis offen.
- Die sechs bedingten REMOVE und zwei REWRITE bleiben Vorschläge. Bei L09 sind Selektor und Typdeklaration getrennt. Der nächste Schritt ist die Festlegung des gewünschten Produkts. Keine automatische Löschfreigabe.

## Nachrechnung

Eine zweite Auswertung mit SQLite aus den neun CSV-Paaren ergab identische Mengen und Summen. Ein Abgleich in beide Richtungen fand keine verwaisten Prüfungen oder nicht zugeordneten Quellschlüssel. Die vollständige Serienprüfung lässt sich vom Repository-Stamm ausführen.

```sh
python3 docs/audit/phase4/auswertung.py
python3 docs/audit/phase5/index.py | diff -u docs/audit/phase5/Pruefsoll.csv -
python3 docs/audit/phase5/aufteilung.py | diff -u docs/audit/phase5/Zuteilung.csv -
python3 docs/audit/phase5/pruefen.py
```

[Erkenntnisse und offene Entscheidungen](Abschluss.md) · [ursprüngliche Bewertungsregeln](README.md)
