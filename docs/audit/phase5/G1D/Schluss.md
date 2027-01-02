# G1D · Unabhängige Abschlussprüfung

**Bestanden am 02.01.2027 für den Auditumfang.** Branch `audit/p5-g1d`, [geprüfter Fachcommit e5e0062f](https://github.com/datrab/kubeclaw/commit/e5e0062f14bc2204e9f52d049f7dc50aa406ea15). [Erkenntnisse](Erkenntnisse.md) · [Schlüssel](Zuordnung.csv) · [Gegenurteile](Gegenurteil.csv). Der Schlusscommit ergänzt ausschliesslich dieses Protokoll.

Die Hauptsession hat den Quellindex nachgerechnet, die A22-Anker, die lokalen Protokolle und die Querverbindungen geprüft, die Gegenproben formuliert und die Lieferung verfasst. Drei getrennte Subagenten prüften den aktiven Vertrag ab Einstieg, heutige Empfänger samt positiven Beispielen sowie unabhängig davon die Erwartungen und den festgeschriebenen Fachstand. Der dritte Prüfer formulierte seine Messpunkte vor der Lieferung und las die drei Fachdateien am GitHub-Commit erneut. Er hatte keine Schreibrolle. Seine Prüfung umfasst vollständigen formalen Abgleich und fachliche Gegenproben. Keine neue Ausführung der historischen Tests.

## Soll und Ist

Auftrag e03186367ecd91bd96e9aa6a17f0adc2c39ad5b9. Die drei im Auftrag genannten Python-Prüfungen wurden aus den unveränderten Registern nachgerechnet. 36 Fälle, 319 offene Zeilen, 776 Querschnittsbezüge. Beide CSV-Differenzen leer. Die 143 verwendeten Ursprungsberichte stimmen über die Git-Blob-IDs mit den zentralen Paketberichten überein. Bei später ergänzten Befunden ist zusätzlich der Nachtrag über findings.csv massgeblich. Die 224 verschiedenen D-Anker der 269 Befunde wurden mit den Paket-OIDs abgeglichen. Das ist keine erneute Vollprüfung aller 848 A22-Pfade.

| Kontrolle | Ergebnis |
|---|---|
| A22 am Ursprung | 269 Befunde aus 143 Paketen, davon 22 P1, 216 P2 und 31 P3 |
| T03 E08 | 35 Belege, 22 Zusatzaufträge und ein Fall |
| Schlüsselvergleich über Gruppe und Schlüssel | 327 Soll und 327 Ist, je Richtung null Differenzen, null doppelte Paare |
| Fachliche Prüfungen | 320 eindeutige IDs, sieben A22-P1 zusätzlich als ZUSATZ verknüpft. Insgesamt 32 verschiedene P1 einschliesslich zehn weiterer aus E08 |
| Referenzen | Vorlagenkopf identisch, keine leeren Felder, ungültigen Themen, verwaisten Prüfungen oder fremden Produktrevisionen |
| Varianten | 149 verschiedene T03/E08-Schlüssel, davon 65 PASS, 64 FINDING und 20 BLOCKED. Alle 57 Einzelbezüge und die Fallmenge abgeglichen |
| Gegenurteil je Prüfung | 168 Belegt, 151 Einzugrenzen, 1 Offen, 0 Widerlegt |
| Bedarf je Quellpaar | 267 ABNAHME, 60 BELEGT, kein BESTAND und kein VOR_ENTSCHEID |

Die drei Fachdateien wurden nach Sicherung am geprüften Commit gegen die lokalen Git-Blob-IDs kontrolliert. Beim abschliessenden Nachlauf stimmten die Register und Verweise weiterhin. Die unabhängige QA verlangte keine inhaltliche Korrektur. Die unterschiedlichen Zählebenen ergeben weder eine Zahl unabhängiger Defekte noch eine Zielgrösse für Tests.

## Gegenprüfung der Empfehlungen

- **Anderer Messpunkt für D1.** Die Summary am Ende der Kette weist vier inkonsistente Modul- oder Policykombinationen zurück. Damit ist der bestehende Schutz gegen geänderte Eingaben wertvoll. V2zero und V3zero erreichen bei passender Hülle trotzdem Erfolg ohne die verpflichtende Arbeit. Bindung erhalten und die fehlende Fallwirkung unabhängig prüfen. Ein ausdrücklich vereinbarter Prozesscheck bleibt zulässig.
- **Positiver Rückweg ohne Negativbefund.** Q2-G13 vom unveränderten Importstore über die Assertions in delivery-manifest-gate-reference.test.mjs:17–39 zur Referenzwahl in evidence-adapter.ts:19–50 geprüft. Die gültige Vorleistung bleibt erhalten. Bei mehrdeutiger, fehlender oder medienfalscher Referenz verlangt der Test genau einen Manifestzugriff und keine Ergebnisprojektion. Das ist eine wirksame Verbraucherprüfung, keine Bestätigung einer externen Auslieferung.
- **Widersprüche.** Q2-G38 bestätigt die enge Befehlszählung, K08 bleibt offen. Q3-L32 bestätigt die lokale Ereignisprüfung, K06 und K10 bleiben offen. Deshalb zweimal Einzugrenzen. L16 trennt vorhandene Einzelprüfungen von fehlender unabhängiger Sollmenge. Q003 und Q005 unterscheiden Produktfehler, fehlende Evidenz, positive Projektion und effektive Sperre. Die 20 offenen Protokollzeilen bleiben auch bei übergeordnetem FINDING erhalten.
- **Offen bleibt Q2/P4-03.** Lokale Änderungen an AC und Policy reichen für die vier Ablehnungsfälle. Zwei echte Merges, needs_nova und die archivierte v2-Quittung wurden nicht zusammen beobachtet. Beim Neubau nach Änderung von R1 auf R2 den alten Beleg zurückweisen und nur vollständige aktuelle Deckung akzeptieren. Eine Altquittung als kompatibel zu übernehmen wäre ohne diesen Nachweis unbegründet.

**Folge für Phase 6.** Keine unbedingte Blockade für die Wahl einer schlanken neuen Teststrategie. Übernahmeentscheidungen zu historischen Lesern, konkreter Isolation und nativem DB-Harness bleiben an die in D5/D6 genannten Nachweise gebunden. Keine Betriebs-, Lösch- oder Umsetzungsfreigabe. F1 bleibt offen. Keine Produktänderungen, Reparaturen, Live-Tests oder Änderungen an zentralen Registern.
