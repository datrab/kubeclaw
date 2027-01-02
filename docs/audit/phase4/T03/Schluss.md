# T03 · Unabhängiger Abschluss am 02.01.2027

**Audit im dokumentierten Umfang bestanden. E08, E09 und E10 jeweils FINDING. Keine Betriebsfreigabe.**

Branch `audit/p4-t03` ab [Auftrag f0c1c4f7](https://github.com/datrab/kubeclaw/commit/f0c1c4f74045ee3a5eb5708f36b1b0ce6ff1f94a). Produkt [D](https://github.com/datrab/kubeclaw/tree/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9). [Geprüfter Fachcommit](https://github.com/datrab/kubeclaw/commit/7871fcb1f90b98e0433aeafbc7cc865b308b38a2) `7871fcb1f90b98e0433aeafbc7cc865b308b38a2`. GitHub-Vergleich gegen den Auftrag ergibt fünf Folgecommits und ausschliesslich [Bericht](Bericht.md), [Abgleich](Abgleich.csv) und [Laufprotokoll](Laufprotokoll.csv) in T03. Dieser Schluss ergänzt nur das Urteil.

| Abgleich | Soll | Ist | FINDING | BLOCKED | PASS |
|---|---:|---:|---:|---:|---:|
| Fälle | 3 | 3 | 3 | 0 | 0 |
| Beleg-IDs | 66 | 66 | 57 | 2 | 7 |
| Zusatzschlüssel | 37 | 37 | 35 | 2 | 0 |
| Gesamt | 106 | 106 | 95 | 4 | 7 |

| Prüfgrenzen | Gesamt | FINDING | BLOCKED | PASS |
|---|---:|---:|---:|---:|
| E08 | 149 | 64 | 20 | 65 |
| E09 | 75 | 34 | 6 | 35 |
| E10 | 57 | 30 | 14 | 13 |
| Gesamt | 281 | 128 | 40 | 113 |

Die Summen bezeichnen Urteile zu Prüfgrenzen. Darin enthalten sind 66 statische Abgleiche, mehrere Lesesichten derselben Ausführung und blockierte Folgeschritte. Weder 281 Testläufe noch 128 unabhängige Fehler lassen sich daraus ableiten. Alle 27 priorisierten Originalbefunde, L16 und neun Folgeaufträge sind vertreten.

## Gegenprüfung und Abweichungen

Drei Subagenten bearbeiteten Einstieg und Kontrollläufe, Störung und Wiederanlauf sowie die unabhängige Rückwärtsprüfung. Die Hauptsession prüfte selbst die Kette vom Testbefehl über die native Entscheidung bis zur Summary, die Profile, die Projektion, die Paritätsleser und den lokalen Nova-Buster-Test. Nur die Hauptsession schrieb auf GitHub.

Die unabhängige Gegenprobe PW2 verwirft trotz drei positiven Zeilen den doppelten Pflichttitel, PW1 und PW5 lassen den optionalen Skip zu. PW6 akzeptiert dagegen einen als erwartet markierten Fehlschlag. Die QA-Vektoren 1 bis 6 trennen am Coverage-Leser passed, skipped, advisory, missing und failed. Der positive Gegentest über die lokale HTTP-Verbindung bestätigt die Wirkung einer expliziten Pflicht bei geplantem Skip. Ein completed mit outcome skipped bleibt davon verschieden. Am Eingang sind null ausgeführte Fälle erkennbar, am Ausgang ist das Urteil positiv.

Nach der ersten QA an cea81458 wurden zehn Rückverweise für gemeinsam genutzte Teilproben ergänzt. Hinzu kamen drei native Skip-Vektoren, fünf Visual-Eingaben, zwei Packauswertungen und vier zusätzliche Lesesichten der beiden Summary-Läufe. Der Auftrag und die Zahl der zugeordneten Originale blieben gleich. Erneute Prüfung am oben genannten Fachstand.

## Verbleibende Grenzen

- **E08** · Q2-G38 bleibt wegen fehlender Sandboxbestätigung und Q3-L32 wegen Datenbank-Cleanup und nativem Nachweis insgesamt BLOCKED. Bei Q2/P4-03 sind die Ablehnungen geänderter Anforderungen nachgewiesen. Die Wiederaufnahme nach zwei echten Merges mit verändertem Plan steht aus. Die alten F1-Bytes sind bis zum wieder geöffneten Store verfolgt. Der separate Nulltestlauf mit Summary hat einen eigenen Quellstand.
- **E09** · Q6/Q6-R04 bleibt ohne gebundene Forge-Antwort und Abgleich nach Speicherverlust BLOCKED. Die Loopbackprobe zeigt das Verhalten des HTTP-Lesers. Sie kann weder eine Modellentscheidung noch eine einmalige Integration bestätigen.
- **E10** · P0 Q001 bleibt offen. Der Standard läuft ab 05.11.2026 vor dem ersten Scanner auf einen Fehler. Die frische ConfigMap enthält das Default-Pack nicht. Bei gültigem Profil fehlen in den CLI-Teilproben go.mod bzw. der Schemaordner. Der direkte Packlauf ist gesondert belegt. Keine Ausnahme verlängert, keine Baseline angepasst.

Die 40 BLOCKED-Zeilen setzen sich aus 24 offenen K-Einzelkriterien, vier CLI-Folgegrenzen, neun unvollständigen Folgeversuchen und drei Ende-zu-Ende-Grenzen zusammen. FINDING hat im Abgleich Vorrang. Für die Weiterarbeit die blockierten Zeilen auch unter den übergeordneten FINDING-Urteilen einzeln lesen. Der Neubau braucht eine unabhängige Pflichtmenge, nachweisbare Aktualität der Ergebnisse und eine getrennte Fehlerzuordnung vor jeder Wiederholung.

## Schlusskontrolle

Die unabhängige Prüfung des Fachcommits bestätigte alle 14 Ergänzungen, Rückverweise und Messstellen. Der Prüfer führte den lokalen Buster-Test erneut erfolgreich aus. Alle drei Aufträge endeten mit completed ohne Testausführung im Planknoten. Nur der ungebundene Skip war grün. Keine offene Abweichung im Lieferumfang.

Zur Nachrechnung Zuordnung.csv nach session=T03 und Uebergaben.csv sowie Varianten.csv nach Session=T03 filtern. Die Mengen aus Fall-ID, Beleg und Schluessel getrennt mit typ und id in Abgleich.csv vergleichen. Pro Zeile die durch Leerzeichen getrennten Varianten im Laufprotokoll nachschlagen, Fallgleichheit prüfen und das höchste Urteil in der Reihenfolge FINDING vor BLOCKED vor PASS bilden. Die 24 offenen K-Zellen in phase3/Belege.csv je ID und K-Nummer separat vergleichen. Alle drei Fachdateien wurden nach dem Speichern bytegleich über GitHub zurückgelesen.
