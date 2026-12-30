# S8 · Unabhängige Qualitätskontrolle

**Die 215 Berichte sind vollständig zugeordnet. Für acht PASS und fünf N/A schlage ich eine andere Bewertung vor.** Die 13 Zellen betreffen zehn Pakete. Vier Zellen beruhen auf derselben neu beobachteten Kopplung in Prism. Keine Änderungen an den fünf Ursprungsregistern, am Produkt oder an Deployments. Keine technische Gesamtfreigabe.

## Prioritäten

1. **Prism A15-P013, S5.** Der erste Aufrufer kann über die zurückgegebene Viewport-Referenz den nächsten Aufruf beeinflussen. Mit frischen Eingaben und anderer Projekt-ID misst S8 für compact 17 statt 390. Bei Änderung einer Kopie bleibt es bei 390. Der Effekt ist im selben Prozess reproduzierbar. Ob ein aktiver Verbraucher diese Werte verändert, ist offen. K01, K02, K05 und K08 gemeinsam nachprüfen. [Gegenprobe](controls.mjs)
2. **K07 in A15-P006, S4.** Vier Treffer bei einer Seitengrösse von 1,5. Die Erklärung für positive Treffer diagnostiziert den unzulässigen Seitenwert nicht. S8 erweitert die Zuordnung des bestehenden F01. Die verbindliche Behandlung gebrochener Seitenwerte ist fachlich zu klären. [Versuch](pass.md)
3. **Vier K08 und vier K12 bleiben offen.** Korrekte Archivbytes belegen keine Ablehnung geänderter Summen beim Installer. Auch Moduldateien stehen unter der gemeinsamen Neubauanleitung. Die acht BLOCKED-Vorschläge erhalten die statischen Teilnachweise. Es sind keine acht nachgewiesenen Produktfehler.

[Alle 13 Änderungsvorschläge mit Fundstelle und Nacharbeit](Abweichungen.csv) · [Technische Proben](Proben.md) · [Vergleich und nächste Aufträge](Vergleich.md) · [Integritätsprüfung](integrity.md)

## Abdeckung am fixierten Stand

[Referenzen](revisions.json) · b ist die Auditbasis, D der Produktstand, s1 bis s5 die Berichtsspitzen. Nur CROSS_CHECKED aus A03–A08 und A15–A20. A09 und A21 ausgeschlossen. Die gültigen K-Werte stammen aus den Berichten einschliesslich Nachträgen. [integrity.csv](integrity.csv) enthält alle 2’580 Originalurteile, darunter 731 FINDING und 355 BLOCKED. Diese beiden Gruppen wurden auf Zuordnung und Konsistenz geprüft, nicht durchgehend fachlich neu entschieden.

| Register | Pakete | Dateien | PASS | davon S8-Teilprobe ohne Einwand | PASS beanstandet | N/A | N/A beanstandet |
|---|---:|---:|---:|---:|---:|---:|---:|
| [S1](S1.csv) | 44 | 235 | 231 | 3 | 0 | 26 | 4 |
| [S2](S2.csv) | 46 | 266 | 354 | 5 | 1 | 12 | 0 |
| [S3](S3.csv) | 43 | 225 | 258 | 2 | 0 | 9 | 0 |
| [S4](S4.csv) | 42 | 254 | 322 | 4 | 4 | 40 | 0 |
| [S5](S5.csv) | 40 | 257 | 232 | 5 | 3 | 10 | 1 |
| Gesamt | 215 | 1’237 | 1’397 | 19 | 8 | 97 | 5 |

Alle 1’494 PASS- und N/A-Positionen sind in den fünf CSV enthalten. Die 1’389 PASS ohne Änderungsvorschlag teilen sich in 19 gezielt durch eigene statische oder ausführbare Teilproben gestützte Aussagen und 1’370 Berichtswertungen ohne separate Bestätigung durch S8. 92 N/A bleiben auf die benannte Verantwortung begrenzt. Die 19 zählen K-Zellen, keine Testläufe. Zum Beispiel berührt eine weitere Zeitprobe in A07-P004 auch K02, gezählt wird nur ihr Primärbezug K09. Die fünf Vorschläge in [pass.csv](pass.csv) sind Teil der 13, nicht zusätzlich zu zählen.

## Einzelbewertungen nach der ersten Gegenprüfung

Am Zwischenstand f4d573ac19d5adac3c65bf0d8848380be808b98e prüfte ein unabhängiger Reviewer die 215 Belegberichte, alle 2’580 K-Werte und die 19 damaligen S8-Dateien. Er wiederholte alle fünf Skripte sowie die beiden Programme aus pass.md. Er bestätigte die beschriebenen Effekte einschliesslich beider erwarteten Fehlerausgänge. Seine Beanstandung betraf die zu allgemeinen Begründungen in den Strangübersichten. Daher gehört zu jedem Eintrag jetzt eine eigene Abwägung. Die technische Abdeckung bleibt unverändert.

| Originalurteil | Einzelbelege | Anzahl |
|---|---|---:|
| PASS | [K01 bis K03](Belege01-03.csv) | 584 |
| PASS | [K04, K05 und K12](Belege04-05-12.csv) | 333 |
| PASS | [K06 bis K11](Belege06-11.csv) | 480 |
| N/A | [Alle Ausschlüsse](Belege-NA.csv) | 97 |

Über Strang, Paket und Kriterium mit der jeweiligen Strangübersicht verbinden. Für die fachliche Begründung sind diese vier Tabellen und die Einzelvorschläge in Abweichungen.csv massgebend. Die Strangübersicht enthält den Originalwert und die Zeile des Urteils. Die Belegtabellen können bei gruppierten Urteilen zusätzlich auf die gesonderte Nachweiszeile verweisen. S8 verwendet bei A19 die Teilbelege der S2-Partnerpakete für die Nacharbeit an vier S1-Ausschlüssen, siehe [Zuordnung](Proben.md).

**Leseschlüssel der Strangübersichten.** Bericht bedeutet Sichtung der dokumentierten Begründung mit einheitlichen kriterienspezifischen Grenzen, ohne unabhängige Vollverifikation. Die Registererstellung und Zuordnung der Standardgrenzen sind regelgestützt. Die Spalte Quellaussage enthält die ursprüngliche Begründung oder bei Sammelzeilen einen verdichteten Gruppenbefund. Teilprobe bezeichnet den im Nachweis genannten Ausschnitt. Abgrenzung kennzeichnet vertretbare N/A. Beanstandet bezeichnet ausschliesslich eine Empfehlung. Ein Strich bedeutet keine zusätzliche S8-Aufgabe, offene Punkte im Original bleiben bestehen. Für die Fundstelle am Strangcommit unter docs/audit/phase2/parallel/ den Strang und dann Paket.md mit der angegebenen Zeile öffnen. Bei Sammelzeilen die dort referenzierten AC mitlesen.

**Grenzen.** Die Sichtung prüft Belegreichweite und Plausibilität. Sie liefert keine neue individuelle technische Beweiskette für jede PASS-Zelle. Für die K06–K11-Sichtung siehe [Detailprüfung](pass.md). Externe Belege und Verbraucher wurden risikoorientiert vertieft. Kein erneuter Live-, Cluster-, Vollbuild- oder Lastnachweis. Unveränderte Berichte und unterschiedliche Prüfernamen allein beweisen keine tatsächliche Rollentrennung. 190 Reviewobjekten fehlt das separate Autorenfeld. 198 FINDING-Zellen sind nicht allein aus der lokalen check-Spalte ableitbar. Fünf lokale Vorgangsrückverweise nachtragen. Beim Übernehmen den bereits korrigierten S3-Registerstand zu A15-P026 F02 beibehalten.

## Nachlauf vor Schlussprüfung

Die fünf Branches sind seit der Fixierung weitergelaufen. GitHub Compare fand bis zu den folgenden Kontrollständen keine geänderten Paketberichte im Umfang. Die auf die Gebiete gefilterten Zeilen in packages.csv, inventory.csv und findings.csv sowie die Paketobjekte in status.json blieben je Strang gleich. Der Prüfschnitt bleibt unverändert.

- S1 1b361a8c77413e081b715c16af150e85ff57fed6
- S2 65a2e55207f85f12a17ca270b1d9a5ec69653040
- S3 019a7b25c2e6256b6161cd32a76214eca87d7b4a
- S4 c5402159dbcec8bc6af5f4ac8e8a10eb2967586f
- S5 06aeca73d08490b9ee1a6288c1f9c9151e47507d

Die erneute unabhängige Schlussprüfung bezieht sich auf den gesicherten Stand einschliesslich aller vier Belegtabellen. Das Protokoll nennt den geprüften Commit. Nach der ersten Wiederholung fiel die lokale Ausführungsumgebung aus. Die Ergänzungen verwenden die fixierten GitHub-Daten und die bereits erzielten Messergebnisse.
