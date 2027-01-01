# S8 · Runde 3 · Qualität der Parallelprüfungen und alle N/A

**234 von 253 Ausschlüssen bleiben im jeweils begründeten Umfang bestehen. Für 17 fehlt ein erforderlicher Nachweis, zwei betreffen einen beobachteten Fehler.** Diese 19 enthalten fünf ältere Vorschläge. Neu sind 14 Korrekturen von N/A und eine eng begrenzte Bestätigung eines vormals blockierten Übergangs. [Abweichungen.csv](Abweichungen.csv) enthält die bisherigen 15 Vorschläge unverändert und 15 zusätzliche. Kein Originalurteil wurde umgebucht.

## Bilanz der Originalurteile

| Gruppe | Pakete | K-Werte | PASS | FINDING | BLOCKED | N/A |
|---|---:|---:|---:|---:|---:|---:|
| Bisher parallel | 353 | 4’236 | 2’382 | 1’236 | 468 | 150 |
| A10–A14 | 67 | 804 | 371 | 375 | 38 | 20 |
| A22 | 157 | 1’884 | 1’115 | 589 | 99 | 81 |
| Parallel | 577 | 6’924 | 3’868 | 2’200 | 605 | 251 |
| Zentral A01–A02 gemäss 2.2.1 | 9 | 108 | 74 | 31 | 1 | 2 |
| N/A-Prüfmenge | 586 | 7’032 | 3’942 | 2’231 | 606 | 253 |

Die 224 neuen Pakete umfassen 1’421 Dateien, insgesamt parallel 3’328. 1’486 neue PASS sind im jeweils abgegrenzten Berichtsumfang vertretbar. Die fachliche Wiederholung war risikobasiert. Aus einer positiven Aussage über Teilfunktionen folgt kein VERIFIED für das Gesamtpaket. A23 ist ausgeschlossen.

## Was geändert werden sollte

| Kriterium | N/A original | bestätigt | BLOCKED vorgeschlagen | FINDING vorgeschlagen |
|---|---:|---:|---:|---:|
| K02 | 6 | 6 | 0 | 0 |
| K04 | 1 | 1 | 0 | 0 |
| K06 | 68 | 68 | 0 | 0 |
| K07 | 10 | 10 | 0 | 0 |
| K08 | 45 | 40 | 4 | 1 |
| K09 | 109 | 99 | 9 | 1 |
| K12 | 14 | 10 | 4 | 0 |

- **P1 vor Übernahme.** Verlorene Quittungen erfordern einen Vergleich von Git-Stand, Journal und fachlichem Ergebnis vor dem nächsten Versuch. A22-P077 erzeugt bei direkter Wiederholung einen zweiten Commit. K06 bleibt für den realen Wiederanlauf BLOCKED. Bei P091 und P106 kann eine leere Pflichtmenge erfolgreich erscheinen, bei P094 ein Timeout als erwartete Ablehnung. P107 zeigt widersprüchliche Capability-Ergebnisse, P128 eine abweichende Loader-Bindung. Konkrete Proben und Grenzen stehen in B und C. Übernommene Prioritäten bezeichnen die jeweiligen Befunde.
- **P022 K09 und K11 getrennt entscheiden.** TERM kann eine temporäre Values-Datei hinterlassen. Das ist ein beobachteter Bereinigungsfehler. Gleichzeitig bestätigen sieben Originalfälle den zuvor offenen Übergang mit js-yaml 4.3.3. Die Mutation vertauschter Parameter bleibt unentdeckt. K11 nur für diese Bibliotheksübergabe auf PASS setzen. K10 bleibt FINDING. Keine produktive Ausführung.
- **Fristen gehören zum Ausführungspfad.** Bei P037 sind 20 MiB eine Ausgabegrenze. Bei P077 gilt die Jobfrist ausserhalb des blockierenden Git-Aufrufs. A09-P010 und P008 lesen wachsende Dateimengen in den Speicher. Einen erfolgreichen kleinen Lauf und die äussere CI-Frist nicht auf Speicher, Kindende oder Wiederaufnahme übertragen. Eine fehlende Zielzahl genügt nicht zum Ausschluss. Für P054 bleibt die Ressourcengrenze der historischen Mutationsprüfung bei vollständigem Input offen, selbst wenn der heutige Aufruf vor mkdtemp scheitert.
- **KEEP mit Abnahmebedingung.** Bewahren würde ich die kleinen kontrollierten Vertragsvektoren, getrennte Negativfälle und belegte Diagnosepfade. Für eine Übernahme braucht jeder Test eine unabhängige Erwartung, vollständige Pflichtfallliste, Lauf- und Revisionsbindung sowie einen endlichen Ausstieg. Den Eigentümer am bestehenden Aufrufer belassen. S6 zu ausgelöster Wirkung und S7 zur Zuordnung von Modul, Integration und Test sind hier Entscheidungshilfen. Keine pauschale Migration in neue Jobs oder neue Dienste. Historische Quellen nur mit benanntem Leser und Wiederherstellungsbedarf fortführen.
- **Vergleich.** A10–A14 prüfen überwiegend Übergaben aktiver Adapter. T01–T05 enthalten neben Prozess- und Auswahlprüfungen viele passive Fixtures. T06–T10 kombinieren historische Prüfer, Generatoren und reale Adapter. Entsprechend unterscheiden sich die Nachweispflichten. Ein Archiv kann über Dateibindung ausreichend geprüft sein. Ein ausführbarer Kontrollpfad benötigt passende Fehler-, Abbruch- und Endzustandsbelege. Der wiederkehrende methodische Fehler ist die Übertragung eines eng bestandenen Teilvergleichs auf eine grössere Aussage. Für Folgeaufträge Status und Reichweite gemeinsam exportieren, Pflichtmenge und tatsächlich ausgeführte Fälle vergleichen und Abbruchursache, Versuch, verbleibende Prozesse und nächsten sicheren Schritt protokollieren.

## Register und Nachweise

- [Feste Quellen](R3-Revisionen.json) und [Integritätsregister](integrity.csv). Produkt D, main 09a8fe8d separat. Der zentrale Sollbaum aus 3’896 Modus-, Pfad- und OID-Einträgen ergibt ed0a3973006d3eae9af490a58d2c426bcb603e4b wie progress.json. Alle 1’421 neuen Zuordnungen in den Teilinventaren und Berichten gegen diesen Bestand geprüft. Direkter Dateiabgleich ergänzend, bei den drei Binärpfaden Packages.gz, pgdg.gpg und home-desktop.png beruht der globale Vergleich auf dem Baum. 224 von 224 Berichten am Beleg und Pin identisch, 110 unterschiedliche Belegcommits. Review-Commit und Ergebnis stimmen. Das belegt keine persönliche Identität der früheren Prüfer.
- [Alle 2’688 neuen Urteile](R3-Kriterien.csv) mit Berichtzeile und Belegcommit. Die gleichnamige Paketdatei liegt beim jeweiligen Strang. 422 lokale Befunde, davon 45 P1, 321 P2 und 56 P3. 299 FINDING-Zellen sind aus der gleichpaketigen check-Spalte allein nicht ableitbar. Die CSV ergänzt ausgeschriebene lokale IDs im Zellentext. Gemeinsame, zentrale und abgekürzte Verweise im Bericht mitlesen. Alle 20 nichtleeren issue_id-Einträge haben einen lokalen Bezug. DELIVERY-E2E-001 ist über zehn T-Register genau ein offener Vorgang.
- **Registerzeitpunkt.** Bei S2 lagen die 20 neuen Befundzeilen noch nicht an den 13 einzelnen Berichtscommits vor. Die separaten Registerstände 4caff2b5, fbcbe1c6, d04f4342, 1d3e885c, f9a207a4 und 53db3b47 enthalten die zum Pin passenden Zeilen. T02 präzisierte bei elf Paketen das evidence-Feld auf den Pfad mit gleichem Dateinamen. Die übrigen verglichenen paketbezogenen Befundzeilen entsprechen dem Belegstand. Künftig Bericht und Register gegen denselben Stand prüfen oder beide Referenzen verbindlich speichern.
- [253 N/A-Einzelentscheidungen](R3-NA.csv) gegen CHECKLIST.md und D, einschliesslich Originalbeleg, Verbraucher, Anwendbarkeit, Vorschlag und verbleibendem Nachweis. Z bezeichnet die zentrale Prüfung. Bei Mehrdateienpaketen ist der Paketeinstieg eine Orientierung, die im Codebeleg genannte Funktion bestimmt den Prüfort. Die früheren Belegtabellen bleiben historisch erhalten.
- [Teil A](R3-QA-A.md) von qa_a deckt 67 neue Pakete und 90 N/A ab. [Teil B](R3-QA-B.md) von qa_b umfasst 79 neue Pakete und 133 N/A. [Teil C](R3-QA-C.md) der Hauptprüfung umfasst 78 neue Pakete und 30 N/A sowie zusätzliche kritische Kontrollläufe. Die Hauptprüfung führte alle Register und Querverweise zusammen. review3 prüft unabhängig Soll, Gruppen und die Gesamtlieferung. Massgeblich ist das separate Schlussprotokoll R3-Schlusspruefung.md am geprüften Stand. Keine Konsolidierung mit neuen S6/S7-Ergebnissen.

---

## Archiv der Runden 1 und 2

# S8 · Runde 2 · Projektplanung, CI und Releases

**138 zusätzliche Pakete mit 670 Dateien und 1’656 Originalurteilen sind vollständig zugeordnet. Zwei Bewertungen sollten geändert werden.** Die Gegenprüfung der Berichte trägt keine Freigabe für einen produktiven Rollout. Die 215 Pakete aus [Runde 1](https://github.com/datrab/kubeclaw/tree/ba7f6e2972aaeea6eed6bd9d5abb22028da866b9/docs/audit/phase2/parallel/S8) sind übernommen.

| Originalbestand | Pakete | Dateien | K01–K12 | PASS | FINDING | BLOCKED | N/A |
|---|---:|---:|---:|---:|---:|---:|---:|
| Runde 1 | 215 | 1’237 | 2’580 | 1’397 | 731 | 355 | 97 |
| A09 und A21 | 138 | 670 | 1’656 | 985 | 505 | 113 | 53 |
| Gesamt | 353 | 1’907 | 4’236 | 2’382 | 1’236 | 468 | 150 |

## Entscheidungsbedarf

1. **S1 A21-P008 K10, PASS → FINDING.** Die Inventarprobe ist belastbar. Der zugehörige Test löscht bei Nova ein bereits fehlendes Feld und erwartet einen Fehler. Die negative Kontrolle muss tatsächlich einen abweichenden Zustand herstellen. S1-A21-P008-F02 unter K10 ausweisen.
2. **S1 A21-P016 K06, BLOCKED → FINDING.** Der Commit enthält beim isolierten Staging nicht die geplante Codeauswahl. Der Wiederanlauf ist zusätzlich offen. Für K02 bleibt BLOCKED richtig. Die nachgebildete Mischung aus 40 und neun Prism-Dokumenten verrät nicht die ursprüngliche Erzeugungsweise. Den dokumentierten fehlenden Exportweg aus F01 daneben erhalten.

Damit bleiben 984 PASS im jeweils benannten Umfang, alle 53 N/A und 112 BLOCKED bestehen. Die 505 FINDING wurden auf Zuordnung geprüft. Die sechs neuen lokalen P1 und die zentralen Q004 und Q014 wurden zusätzlich fachlich nachverfolgt. Keine flächendeckende Neubewertung sämtlicher P2 und P3. Die beiden Vorschläge ergeben zusammen mit Runde 1 insgesamt 15 abweichende Zellen. Keine Änderung der Ursprungsurteile.

**Zuerst bearbeiten** sollte das Release-Team die gemeinsame Ursache dreier P1 im Rollback und die Abgrenzung eigener PVCs beim Abbau. Ausserdem können eine falsche Antwort oder ein fremder Abschluss den Kapazitätstest bestehen. Der SDK-Abgleich erreicht mit der dokumentierten Installation den Typvergleich nicht. Eine leere Pflichtmenge im isolierten CI-Schritt kann Erfolg melden. Eine tatsächliche Freigabe durch GitHub ist damit nicht nachgewiesen.

## Prüfnachweise

- [Revisionen](R2-Revisionen.json), [Integrität](R2-Integritaet.md) und [Originalvektoren](integrity.csv). Alle 39 Belegcommits und 138 Berichte geprüft. 373 FINDING-Zellen sind aus der lokalen check-Spalte allein nicht ableitbar. Alle ausgeschriebenen Befund- und Q-Verweise lösen auf. Die sechs offenen Vorgänge bleiben offen.
- [Alle Vorschläge](Abweichungen.csv) und [Teilregister zu K06–K11](pass.csv) mit sechs der neun PASS-Änderungen beider Runden. Die Strangregister [S1](S1.csv), [S2](S2.csv), [S3](S3.csv), [S4](S4.csv) und [S5](S5.csv) enthalten zusammen 2’532 Original-PASS und N/A mit Abwägung. Sie sind auf diese beiden Ausgangsurteile beschränkt. Die neuen [BLOCKED-Entscheidungen](R2-Blockaden.csv) stehen separat.
- Neue Einzelprüfungen in [K01–03](Belege01-03.csv) 406, [K04/05/12](Belege04-05-12.csv) 293, [K06–11](Belege06-11.csv) 286 und [N/A](Belege-NA.csv) 53. Zeilen beziehen sich auf die jeweilige Paketdatei im zugehörigen Strang. Prüftiefe Belegprüfung bedeutet Auswertung des vorgelegten Nachweises. Eigene Wiederholungen sind nachfolgend separat dokumentiert. Die Massenprüfung verbindet individuell gemessene Daten mit gemeinsamen Regeln für gleichartige Aussagen.
- [Planung, Replay, CI und Leser](R2-Technik.md) sowie [P1, Git-Index, Preflight und generierte Quellen](R2-Gegenproben.md). [306 Rollen](R2-Bundles.csv) mit 9’388 Ressourcen und [P109](R2-P109.json) mit elf Einheiten vollständig strukturell geprüft. Kein alleiniger Schluss von Hash oder Exitcode auf die Wirkung. Kein vollständiger erneuter Helm-Bau aller historischen Stände, keine produktiven Zugriffe und keine Deployments.
- [Methodenvergleich und Folgeaufträge](Vergleich.md) im Abschnitt Runde 2. REVIEWED und CROSS_CHECKED beschreiben Bearbeitung und Gegenprüfung. VERIFIED gilt nur für die jeweils tatsächlich belegte Eigenschaft.

## Arbeitsteilung und spätere Stände

integrity2 prüfte die Register, Historie, Querverweise, 261 weitere Produkt-OIDs und P109. technical2 prüfte die 286 PASS aus K06–K11 und führte die in R2-Technik beschriebenen Kontrollläufe durch. Die Hauptprüfung verantwortet die übrigen 699 PASS, 53 N/A, 113 BLOCKED, den Strangvergleich, die P1-Synthese und eigene Gegenproben einschliesslich der 409 weiteren Produktdateien. review2 prüfte unabhängig die Quellen und übernimmt die Schlusskontrolle. Das zugehörige Protokoll wird nach Abschluss separat als R2-Schlusspruefung.md gespeichert.

Während der Arbeit liefen die fünf Stränge weiter. Folgende spätere Vergleichsstände enthalten laut GitHub-Diff keine geänderten A09/A21-Paketberichte. In den geänderten CSV wurden alle Zeilen mit A09- oder A21-Paket-ID erneut verglichen, ohne Abweichung. Die fortgeschriebenen Gesamtstatus dieser späteren Stände sind ausserhalb der fixierten Prüfung.

- S1 5a585537fc03728032c505273c65fd360e8e9379
- S2 7a8565078ebe5975b3b83059f536990ce0fbfc04
- S3 73107669651ff66100ed3952a20132f7003b30d5
- S4 1f09b13e474dfdd808bda781558f4d40ae0d3512
- S5 ec5a2504479d9c9248780df93f6b38a0ce1a2c8d

---

## Archiv · Ursprünglicher Bericht der Runde 1

Die folgenden Angaben und Ausschlüsse beziehen sich ausschliesslich auf den damaligen Stand.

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
