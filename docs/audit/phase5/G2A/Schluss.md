# G2A · Unabhängige Abschlussprüfung

02.01.2027 · audit/p5-g2a · [Fachstand 3412faee](https://github.com/datrab/kubeclaw/commit/3412faee3920c15a28b3588bdf7221f301fde621) · [Entscheidungshilfe](Erkenntnisse.md) · [Zuordnung](Zuordnung.csv) · [Einzelprüfungen](Gegenurteil.csv)

## Prüfumfang

Die Hauptsession hat die Paketgrenzen, Nachträge, Varianten, Querverbindungen, Entscheidungen und GitHub-Lieferung bearbeitet. Drei eigenständige Subagenten haben getrennt gearbeitet. Einstieg verfolgte die wirksame Auswahl ab Compiler, Runner und Workerstart. Empfang prüfte von Quittung, Prozessende und Rücklesung zurück. G2A-QA formulierte vor der Lieferung eigene Erwartungen zu Wiedereintritt, Duplikaten, Leere, Reservierung und Übernahme und prüfte die festgeschriebenen Ergebnisse. Keine eigenständige Wiederholung sämtlicher historischen Versuche.

Das Feld pruefcommit bezeichnet den unveränderten Auftragsstand e03186367ecd91bd96e9aa6a17f0adc2c39ad5b9. Produkt D und die beiden festen Quellenstände stehen in Erkenntnisse.md. S6-Kurzverweise beziehen sich auf [d7303d80](https://github.com/datrab/kubeclaw/tree/d7303d80049cc7e9626f451986a0b894d1d4f4cf/docs/audit/phase2/parallel/S6), Dateistamm und Abschnitt sowie results.csv nach Paket und Kriterium. Paketzeilen verweisen auf die zentrale Kopie in phase2. Dort dokumentierte frühere Lücken sind vom späteren Gegenbeleg zu unterscheiden. Lokale AC-G2A-Kennungen ergänzen die Originalverweise. Für den Querschnitt bestimmt das Tripel Session, Fall und Variante den Lauf. Bei vielen Varianten steht ein Messpunkt im Vordergrund, die Belegspalte enthält die gesamte Menge.

## Nachrechnung

Die drei Befehle aus [Auftraege.md](../Auftraege.md) liefen mit Python 3 auf lokalen Kopien der GitHub-Register. auswertung.py bestätigt 36 Fallbilanzen, 319 offene Proben und 776 Querschnittszeilen. index.py und aufteilung.py reproduzieren die Dateien mit 2’125 und 2’901 Einträgen ohne Differenz.

| Menge | Soll | Ist |
|---|---:|---:|
| Ausschluss | 92 | 92 |
| Nachträgliches PASS | 33 | 33 |
| Nachweis | 163 | 163 |
| FALL | 4 | 4 |
| BELEG | 63 | 63 |
| ZUSATZ | 21 | 21 |
| Eindeutige Paare | 376 | 376 |

Beidseitiger Vergleich nach Gruppe und Schlüssel mit session G2A, getrennt gegen beide CSV. Keine fehlenden, zusätzlichen oder doppelten Paare. 376 eindeutige Prüf-IDs, acht aufgelöste Erkenntnis-IDs, 24 Spalten gemäss Vorlage, keine leeren Felder oder ungültigen Urteile. Die 88 Querschnittszeilen enthalten 363 Verwendungen von 180 verschiedenen Varianten. 57 PASS, 56 FINDING und 67 BLOCKED. Alle vier Fallmengen vollständig, ohne Varianten anderer Fälle. Für Einstieg und Empfänger wurden 119 unterschiedliche Protokollpfade gegen GitHub an D auf Objektidentität geprüft. Das ist eine Herkunftskontrolle, kein Laufnachweis.

131 Belegt, 74 Einzugrenzen, 171 Offen, kein Widerlegt. Insbesondere wird das lokale PASS bei Q5-R09 eingegrenzt, weil die frühere Byteprobe bestehen bleibt. Der direkte Vergleich nach anderer Feldfolge scheitert. Alle neun Wechsel sind einzeln in Erkenntnisse.md aufgelöst. Die sieben Übergänge PASS zu BLOCKED lassen die lokale Funktion bestehen. Bei Q5-E30 trägt nur die gemeinsame Wiederherstellung den positiven Nachtrag.

186 BELEGT, 175 ABNAHME, 15 VOR_ENTSCHEID, kein BESTAND. Entscheidend ist die im jeweiligen Eintrag benannte Aussage. Auch ein enges N/A oder ein begrenztes PASS kann die Verantwortung hinreichend klären. A04-P020/K08 und K09 gelten nur für den synthetischen Testhelfer. Die vollständige Ausgabe und Serialisierung des Werts verbieten eine Übertragung auf Betriebsdaten oder Last. Keiner der 33 Nachträge belegt automatisch den vollständigen Betrieb. Die 14 P1-Nachweise, sieben S6-P1-Zusätze und sieben P1-Befundzusätze sind einzeln zugeordnet. Überschneidungen nicht addieren.

## Gegenprüfung und Nachtrag

**Herausforderung der Wiederholungssperre.** Ein erneut geöffneter Runner könnte die offene Zuordnung selbst heilen. Daher wurde statt des grünen Knotens die gespeicherte Ergebniszahl vor und nach erneutem run() gelesen. T01 E02 F08/F09/F10 und D skills/buster/engine/test-gates/runner.ts:1032–1052,1747–1752,1830–1851 trennen Claim und Auftrag. F10 hat vor Neustart zwei Ergebnisse und eine Closure, danach zwei Closures ohne weiteren Aufruf. Der zweite Versuch hat eine andere ID. Eine Reparatur der Zuordnung nimmt die bereits entstandene Mehrfachwirkung nicht zurück. Das spricht für Abgleich am Auftrag und erlaubt die reine Nachzustellung.

**Positive Funktion rückwärts.** Vom optionalen ACK in skills/nova/core/test-gates/remote-result-import.ts:228–229 zurück zu completed:105–111. Auftragsbindung, Entscheidung und Belege werden vor Wiederquittierung geprüft. F04/F05 gelingen, F04b/F05b verwerfen den Konflikt und F06/F07 verweigern das ACK trotz sichtbarem Graph. record:190–193 allein beweist diese Prüfung nicht. B03 bleibt mangels durchgängiger Beobachtung desselben Manifests offen.

**Korrektur.** Nach unabhängiger Prüfung von [2ebb79ce](https://github.com/datrab/kubeclaw/commit/2ebb79cea396b21feb7eb2fe1bbf9ec6aa0eff09) wurden die Zeitpunkte von F10 präzisiert, die 15 bedingten Verweise nach Optionen getrennt und die Anker der Paket- und Nachtragsprüfungen nachgeschärft. Keine Änderung der Schlüssel, Urteile oder Entscheidungen.

**Nachprüfung bestanden.** G2A-QA hat den Fachstand 3412faee nochmals unabhängig geprüft, beide CSV mit GitHub abgeglichen, die 288 Originalzeilen und die Abdeckung der 180 Varianten bestätigt und die F09/F10-Zeitpunkte sowie die Aufteilung 10/4/1 geprüft. A09-P008/K09 und A09-P010/K09 sind gemäss angenommenem Kriterienstand BLOCKED, obwohl die Originalberichte N/A enthalten. Keine weitere Korrektur erforderlich.

Freigabe als Entscheidungshilfe für Phase 6. Keine Freigabe einer konkreten Ausführungsumgebung. F1, die Realwirkung am Host, vollständige Kindersicht und externe Empfänger bleiben im jeweils ausgewiesenen Umfang offen. Keine Produktänderungen, Live-Tests, Änderungen zentraler Register oder Zusammenführung.
