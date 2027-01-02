# G3 · Schlussprüfung zum Funktionserhalt

Branch audit/p5-g3. Auftrag e03186367ecd91bd96e9aa6a17f0adc2c39ad5b9. [Erstprüfung](https://github.com/datrab/kubeclaw/commit/61eafa26614fe4768f9ec21e075b89814b9986b4). [Erkenntnisse](Erkenntnisse.md) · [Zuordnung](Zuordnung.csv) · [Gegenurteile](Gegenurteil.csv).

## Nachrechnung und Grenzen

Die Hauptsession hat die 137 Vorschläge nach fachlicher Wirkung, Verlust, einfacherer Alternative und Abnahme bewertet, alle Varianten zugeordnet und die Register nachgerechnet. Ein separater Prüfer hat die sieben Verträge ab Einstieg untersucht. Ein zweiter hat die heutigen Empfänger, positive Gegenbeispiele und neun Entfall- oder Ersatzfragen geprüft. Der dritte hat vor dem Fachstand eigene Erwartungen festgelegt und den festgeschriebenen Stand unabhängig geprüft.

Die verwendeten Belege und das S7-Register aus Phase 3 stimmen mit ae7bd5a1652eb1decae30ee05b05d96deea5d07c überein. T07 und T09 sowie die drei Sollregister für Fälle, Übergaben und Varianten stimmen mit ce3a00108f8cb04bb8c577d4ba9398bc8f1f1f5e überein. Produktbezug ausschliesslich D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Quellenprüfung und Auswertung bestehender, überwiegend lokaler Teilversuche. Keine Wiederholung der Produktläufe. Die 516 Pfad- und Zeilenangaben in Einstieg und Empfänger der eigenen Varianten wurden gegen 178 verschiedene D-Objekte inklusive Git-Blob-ID und Zeilenobergrenze geprüft. Das bestätigt die Fundorte, keine Ausführung.

| Kontrolle | Ergebnis |
|---|---|
| phase4/auswertung.py | 36 Fälle, 319 offene Protokollzeilen über alle Teams, 776 Zuordnungen |
| phase5/index.py und phase5/aufteilung.py | Beide Ausgaben bytegleich zu den Vorlagen. Die drei Befehle stehen in [Auftraege.md](../Auftraege.md). |
| G3 aus beiden Richtungen | 137 Empfehlungen, 101 Belege, 23 Zusatzaufträge, 7 Fälle. Genau 268 verschiedene Paare aus Gruppe und Schlüssel. |
| Empfehlungen | 24 KEEP, 48 IMPROVE, 42 REFACTOR, 2 REWRITE, 6 bedingte REMOVE, 15 VERIFY. L09a und L09b ergeben zwei Prüfungen bei einem Quellschlüssel. |
| Gegenurteil | 138 Prüfungen zu Empfehlungen und 232 Varianten. 370 eindeutige IDs. Pflichtfelder, repräsentativer Rückverweis und Erkenntnisüberschriften geprüft. |
| Varianten | 105 aus T07, 127 aus T09. 117 PASS, 106 FINDING und 9 BLOCKED im Ausgangsprotokoll. Alle Varianten je Session, Fall und ID abgedeckt. |
| Wesentliche Widersprüche | Acht Wechsel unter G3-26. Neun eigene P1 unter G3-17, G3-26 und G3-28. Der übergreifende P0 Q001 steht getrennt unter G3-42. |

Das Gegenurteil betrifft bei einer Variante die Tragfähigkeit des protokollierten Teilurteils. Belegt bei FINDING bestätigt die Abweichung. Bei S7 gilt es für den fachlichen Bedarf im beschriebenen Umfang. Die ursprüngliche Beobachtung steht als Ausgangsbeleg im Feld beobachtung, die Neubewertung in begruendung und abnahme_neubau. Die Verweise von mehreren Schlüsseln auf dieselbe Prüfung sind beabsichtigt.

## Welche Entscheidung hängt tatsächlich von weiteren Belegen ab?

Die 29 Verweise mit VOR_ENTSCHEID überschneiden sich. Sie begründen folgende Fragen jeweils nur dann, wenn die betreffende Option weiterverfolgt wird.

- **Fachliche Regel.** U01, Q3-L03, Q5-P07 und S2-A15-P014-F01. Darf Zeit allein neue Präferenzgewichte ändern? Bis zur Entscheidung v1 und gespeicherte Generationen erhalten.
- **Abgabe und Wiederholung.** P01, Q3-L02, J05 und Q5-P02. Modulstand gegen Integrationsstand fachlich festlegen. Alte Worker- und Archivverträge nur bei beobachteter Einmalwirkung und lesbarer Wiederaufnahme übernehmen.
- **Prism-Betrieb.** P04 und S2-A20-P013-F01. Falls der getrennte Runner bleibt, seine tatsächliche Verbindung in beiden Richtungen nachweisen. Ein lokales Stage-Ergebnis genügt dafür nicht.
- **Erweiterter Funktionsumfang.** Q3-L18 und Q3/9. Hybridranking und integrierte Editorwiederaufnahme jeweils nur bei nachgewiesenem Bedarf weiterverfolgen. Vergleichskorpus und Leistungsziel für das Ranking, unterbrochenen Schreibvorgang für den Editor verlangen.
- **Migration.** J27, L02, L09, L14, L20, L27, Q3-R13 und Zusatz L09. Vor jedem Verzicht Altbestände, manuelle und externe Leser sowie Ersatzparität gemäss G3-45 klären. L13, L15 und L26 betreffen historische Werkzeuge, Recovery und externe Quellen. Ohne geplanten Entfall entsteht daraus keine Bauvoraussetzung.
- **Übernahme alter Lieferstände.** L05, L07, L11, L30, P23 und Q3-L14. Nur bei Weiterverwendung aktive Buildauswahl, Registry-Rückweg, Herkunft, Rollenbestand und Geltung alter Freigaben belegen.

Die übrigen offenen Teilproben T07-023, 090 und 092 betreffen den gekoppelten Designlauf, das zweite Demo-Element und die echte Vorschauzustellung. L27-Graph1/2 endeten ohne geklärte Ursache, L27-Graph3 bestand im begrenzten Umfang. L28-ReaderKalt endete mit 137 ohne Ursachennachweis. Diese sechs zusammen mit T07-006, 029 und 101 ergeben neun offene Varianten. F1 bleibt offen. Keine Live-Freigabe, Architekturfestlegung oder Löschentscheidung.

## Unabhängiges Urteil und Nachprüfung

**Als Auditlieferung bestanden.** Die unabhängige QA hat die drei GitHub-Blobs gegen die lokalen Prüfdateien abgeglichen, das Soll aus sieben Fällen und dem Empfehlungsregister neu gebildet und Varianten, AC, Urteile, Rückverweise und zwölf Erkenntniskapitel kontrolliert. Null fehlende oder zusätzliche Schlüssel, leere Pflichtfelder oder verwaiste Prüfungen. 303 Belegt, 39 Einzugrenzen und 28 Offen. Die neun blockierten Varianten sind sämtlich offen geblieben. 213 ABNAHME, 29 VOR_ENTSCHEID und 26 BELEGT. Die formale Prüfung ist vollständig, die unabhängige fachliche Nachprüfung konzentriert sich auf die entscheidenden Aussagen.

**Gegenprobe zur stärksten Empfehlung.** L27-Alias verändert nach der Übergabe den Pfad eines eindeutigen Ziels. Buster behält a, Forge liest c. Die Ursachen sind die Wertprojektion in skills/prism/pipeline-adapter/index.ts 36–46 und die weitergereichte Originalreferenz in 50–55. Damit reicht die Ablehnung doppelter IDs allein nicht. Die Alternative einer unveränderlichen gemeinsamen Referenz bleibt offen, sofern sie denselben Test besteht.

**Positive Funktion ohne Ausgangsbefund.** Q5-P01 rückwärts vom Aufbau von archiveBase64 in skills/prism/server/control-server.ts 235–243 über get und verifiedBytes in skills/prism/storage/artifacts.ts 63–66,20–28 bis put 43–60 und INSERT im Server 796–807. Reguläre Datei, Digest und frühe Kopie schützen die lokalen Bytes. Zwischen Objektablage und Datenbank bleibt ein eigener Fehlerzeitpunkt.

**Korrektur.** Die QA hat die gemeinsame Formulierung der beiden Speicherbelege eingegrenzt. Der [abschliessende Fachcommit](https://github.com/datrab/kubeclaw/commit/f11c0d22ff82b04a23c067ada0638d29ba74690e) ordnet CORRUPT ausschliesslich T07-004 zu und die parallele Ablage mit veränderlichem Eingabepuffer T07-005. Beide CSV-Dateien bleiben unverändert.

Die unabhängige Nachprüfung bestätigte die einzige Änderung in G3-17 gegen beide Originalprotokolle und die Bytegleichheit der CSV-Dateien. Das Gesamturteil bleibt gültig.
