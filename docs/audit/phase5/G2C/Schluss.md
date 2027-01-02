# G2C · Unabhängige Schlussprüfung, 02.01.2027

**Als Auditlieferung bestanden.** Branch audit/p5-g2c. [Geprüfter Fachcommit a5c6fd6144318f269b0557a9136e4a2bd60cebbb](https://github.com/datrab/kubeclaw/commit/a5c6fd6144318f269b0557a9136e4a2bd60cebbb) seit [Auftrag e0318636](https://github.com/datrab/kubeclaw/commit/e03186367ecd91bd96e9aa6a17f0adc2c39ad5b9) nur Erkenntnisse.md, Zuordnung.csv und Gegenurteil.csv im eigenen Verzeichnis. Der Schlusscommit fügt nur dieses Protokoll hinzu. Keine Freigabe einer Produktänderung, Entfernung oder Architektur. F1, reale Rollenübernahme, Last und externe Wirkung bleiben offen.

## Arbeitsweise und unabhängige Kontrolle

Die Hauptsession prüfte selbst die Zuordnung, die Herkunft der Paketbelege, die wirksamen Host- und Jobgrenzen, die Ergebnisübernahme und die Alternativen. Drei Subagenten arbeiteten getrennt. Einstieg prüfte Runner, Job, Fixture und Lebensende. Empfänger prüfte vom Ergebnis zurück Import, effektive Rolle und positive Kontrollen. G2C-QA formulierte vor dem Fachcommit eigene Erwartungen und verglich danach den festen Stand mit dem Soll und ausgewählten Produktquellen. Nur die Hauptsession schrieb auf GitHub. Die drei Dateien des Fachstands stimmten in der unabhängigen Prüfung per Git-Blob mit GitHub überein.

Die zentrale Auswertung ergab 36 Fallbilanzen, 319 offene Proben und 776 Querschnittszeilen. index.py und aufteilung.py reproduzierten Pruefsoll.csv und Zuteilung.csv ohne Differenz. Belege.csv gegen Phase 3 ae7bd5a1652eb1decae30ee05b05d96deea5d07c und die verwendeten Teamprotokolle T04, T05, T08 und T09 sowie Varianten, Zuordnung und Übergaben gegen Phase 4 ce3a00108f8cb04bb8c577d4ba9398bc8f1f1f5e inhaltsgleich. Der Stand aus dem Auftrag enthält die ausgewerteten Register.

| Kontrolle | Ergebnis |
|---|---|
| Zuteilung G2C ↔ Zuordnung ↔ Gegenurteil | 361 eindeutige Paare in jeder Richtung, 361 eindeutige Prüfungen, 8 Erkenntnisse, keine Fremdschlüssel, Lücken, leeren Felder oder verwaisten Verweise |
| Paketbezug | 82 Ausschlüsse, 160 offene Nachweise, 33 nachträgliche PASS. Alle 275 mit Paket, K01, K03 und jeweiligem Kriterium aus 141 Berichten. Je Paket mindestens ein D-Blob gegen Inventar geprüft |
| Querschnitt | 57 Belege, 5 Fälle, 24 Zusatzprüfungen. Vollständige Vereinigung über Session, Fall und Variante. Pfad- und Zeilenprüfung an 75 D- und 16 M-Pfaden |
| Produktbasis | 348 Quellverweise D, 13 M nur E33. In den fünf Fällen 166 Protokollzeilen D und 26 M |
| Gegenurteile | 133 Belegt, 59 Einzugrenzen, 169 Offen, 0 Widerlegt. Ein bestätigtes Gegenbeispiel zum Produkt kann die frühere Aussage belegen |
| Entscheidungsbedarf | 30 VOR_ENTSCHEID, 171 ABNAHME, 5 BESTAND, 155 BELEGT. Die Einstufung bewertet die jeweilige Aussage, keine automatische Änderung eines Kriteriums |

| Fall | PASS | FINDING | BLOCKED |
|---|---:|---:|---:|
| E14 D | 1 | 20 | 17 |
| E18 D | 33 | 25 | 2 |
| E22 D | 30 | 21 | 8 |
| E33 M | 7 | 1 | 18 |
| E34 D | 5 | 2 | 2 |
| Eindeutige Protokollzeilen | 76 | 69 | 47 |

Die unabhängige Kontrolle prüfte alle Schlüssel, Spalten, Rückverweise, Varianten und Revisionszuordnungen sowie Paketanker und Zeilengrenzen. Fachlich vertieft wurden insbesondere die sieben Wechsel, 19 P1-Zuweisungen (neun Nachweise und zehn Befunde), Abnahmegrenzen und positive Funktionen. Die fünf zusätzlichen S6-P1-Verweise sind getrennt geführt. A22-P086/K08 und A22-P090/K08 sind sowohl Nachweis als auch Zusatzauftrag, jeweils dieselbe zugrunde liegende Frage. Kein neuer P0 im Prüfsoll. Keine Wiederholung sämtlicher früherer Paketversuche. Keine Live-Aufrufe, Produktstarts oder neuen Laufmessungen.

## Alle sieben Wechsel

| Beleg | Gegenprüfung und Grenze |
|---|---|
| Q4-B14, M | PASS → BLOCKED. Die synthetische Änderung wählt getrennte Images. Der gestartete Digest samt Empfänger fehlt. |
| Q4-G25, M | PASS → BLOCKED. Der ProxyGroup-Eintrag ist im Inventar. Eine tatsächlich geschaltete und entfernte Route bleibt offen. |
| Q4-R08, M | PASS → BLOCKED. Overlay und Digestprüfung wählen den Job. Die gemeinsame Beobachtung von Lease, ImageID und Ende fehlt. |
| Q4-R10, M | PASS → BLOCKED. Eigentümerprüfung und bedingter Abbau sind vorhanden. Der Besitzerwechsel während des Wartens fehlt. |
| Q4-R11, M | PASS → BLOCKED. Lokales DNS und öffentlicher Zertifikatsname sind getrennt. Der reale Wechsel beider Seiten ist unbelegt. |
| Q2-B42, D | PASS → BLOCKED. Nach abgeschlossenem Schreiben bleiben die Ausgaben erhalten. Ein noch aktives Kind ist eine andere Vorbedingung. |
| Q5-R20, D | BLOCKED → PASS. Lokale Wiederholung nach bereits gespeichertem ACK bestätigt. Keine Aussage zum Verlust vor Erstimport. |

## Gegenmesspunkte

**Stärkste Empfehlung.** Die zugunsten eines Playwright-Jobs sprechende Besitzprüfung wurde am letzten schreibenden Aufruf herausgefordert. Auf M prüft playwright-job.ts Z. 106–119 den Controller vor attach. Bei wait und delete Z. 130–135 bleibt nur der Name. Im selben M-Stand verlangt hingegen cmd/buster-namespace-controller/preview-egress.go Z. 101–125 für das Entfernen der Route UID und resourceVersion und prüft die Berechtigung zur Änderung erneut. Das begrenzt den Befund auf die jeweilige Operation. Die Schutzwirkung des Routenpfads kann nicht auf das Löschen eines Jobs übertragen werden. Der Ersatz unter gleichem Namen bleibt eine vorgeschlagene Gegenprobe, kein beobachteter Vorfall. AC-01 bleibt Bedingung.

**Positive Funktion ohne Fehlerhypothese.** Vom optionalen ACK auf D in skills/nova/core/test-gates/remote-result-import.ts Z. 228–229 rückwärts zu completed Z. 105–111. Der Leser vergleicht Auftrag, Quelle, Resultat und neu berechnete Entscheidung und öffnet die Blobs mit Längenprüfung. T05 Q19 verweigert bei fehlendem Blob die erneute Quittung, nach Wiederherstellung gelingt sie. Die Graphansicht Z. 155–161 allein liefert diesen Beleg nicht. Ebenso kann run-retention.ts Z. 64–74 ein vorhandenes Receipt zurückgeben, ohne dass ein Lieferzeitpunkt existiert. AC-04 muss die tatsächliche Übernahme prüfen.

## Was Phase 6 entscheiden muss

Die 30 Verweise vor einer Entscheidung verdichten sich zu vier Fragen. Jede sperrt nur die betroffene Option.

1. Können Jobs die authentifizierte Rolle, den unveränderten Auftrag und die nötigen Rechte für Forge und Echo beim Empfänger belegen? Sonst die bestehende authentifizierte Ausführung unter denselben Kriterien prüfen. L02 bleibt bis zur geklärten Altkompatibilität erhalten.
2. Kann der gewählte Worker fremde Arbeit begrenzen, verweigerte Zugriffe nachweisen und sämtliche Kinder beenden? Ohne diesen Nachweis keine geteilte Ausführungsgrenze und keine Ablösung der betroffenen Hostfunktion.
3. Kann Buster bei Antwortverlust den richtigen Job und die aktuelle Fixture-Generation wiederfinden und das Ergebnis dauerhaft übernehmen? Ohne Besitznachweis keine gemeinsame Wiederverwendung von Routen. Ohne sicheren Import keine Freigabe nach Pod-Ende.
4. Passen Agentenkontext, Browser und wartender Buster gleichzeitig ins gemessene Profil? Andernfalls den Prüfplan dauerhaft übergeben und Buster zur Auswertung fortsetzen. Keine zugesicherte AX41-Dichte aus Profilwerten.

**Korrekturen und Nachprüfung.** Vor Festschreibung die Poolprofile ergänzt und die S6-Referenzen auf Datensatznummern ohne Kopf abgeglichen. Die unabhängige Prüfung des Fachcommits verlangte keine Korrektur. Die Hauptsession wiederholte Mengen-, Varianten-, Verweis- und Objektprüfung. Keine fachlichen Änderungen nach diesem Stand.
