# G1B · Schlussprüfung der fachlichen Abnahme

Branch audit/p5-g1b. Auftrag e03186367ecd91bd96e9aa6a17f0adc2c39ad5b9, [Fachcommit 53f7b284](https://github.com/datrab/kubeclaw/commit/53f7b2847eecbd2126a20869a9cc8c38b6b1a5ae). Prüfcommit in der CSV bezeichnet die eingefrorene Auftragsbasis. Produkt D und die beiden unveränderten Abschlussstände stehen in [Erkenntnisse](Erkenntnisse.md). Nur Auditdokumentation, keine neuen Produktversuche. Kein Merge.

## Prüfumfang

Die Hauptsession prüfte die Entscheidungskette, die Abweichungen und die zugehörigen Quellverträge und erstellte die drei Fachdateien. Drei getrennte Subagenten prüften die wirksamen Einstiege, die heutigen Empfänger samt positiven Gegenbeispielen und unabhängig den festgeschriebenen Fachstand. Der dritte Prüfer formulierte vorab die Erwartung, dass ein vertauschter Wert bei gleichen IDs, Zählern und Snapshot-Verweis die Abnahme kippen muss. Fachliche Gegenprüfung anhand von D und vorhandenen Protokollen, keine Wiederholung aller historischen Experimente.

| Fall | Varianten | PASS | FINDING | BLOCKED |
|---|---:|---:|---:|---:|
| E07 | 67 | 33 | 27 | 7 |
| E09 | 75 | 35 | 34 | 6 |
| E10 | 57 | 13 | 30 | 14 |
| Vereinigung | 199 | 81 | 91 | 27 |

phase4/auswertung.py bestätigt 36/319/776. Die Ausgaben von phase5/index.py und phase5/aufteilung.py stimmen byteweise mit den beiden Solltabellen überein. 152 Befunde aus A12–A15 (1 P0, 22 P1, 106 P2, 23 P3), 67 BELEG, 3 FALL und 19 ZUSATZ. Die 11 P1-Zusatzbezüge enthalten sieben bereits eigene Ursprünge und vier ergänzende aus A03/A22. Q001 ist zugleich Befund und Zusatz. Keine Addition als Fehlerzahl.

Die 241 Paare aus Quellgruppe und Schlüssel stimmen beidseitig mit den beiden Lieferdateien überein. 241 eindeutige Prüf-IDs, acht aufgelöste Themen, keine leeren Felder, keine fremden, fehlenden oder verwaisten Verweise. Die D-Blob-IDs der 152 Befundpfade stehen in den jeweiligen Paketberichten. Zu jedem Querschnittsschlüssel wurden alle Protokollvarianten über Session, Fall und ID aufgelöst. Ihre Vereinigung entspricht allen Zeilen der drei Fälle. Die offenen Anteile werden nur in dieser Vereinigung gezählt.

## Gegenprüfung am Empfänger

**Stärkstes Gegenargument.** Könnte der vorhandene Summary-Leser die unabhängige Wirkungsprüfung bereits ersetzen? D skills/nova/plugins/project-summary/src/summary.ts:95–154 wählt den jüngsten sichtbaren Versuch, verlangt genau einen passenden Beleg, liest Bytes und prüft Revision, Run, Coverage und Entscheidungsbindung. [T09 E28](../../phase4/T09/Bericht.md) bestätigt eine positive Funktion ohne Ausgangsbefund. Vom Manifest zurück führten sechs Referenzen im lokalen Store ohne optionale Review-Bindung zum Digest a1e12249. Ohne Lint zweimal gesperrt, keine Ausgabe. Nach Wiederöffnung derselbe Digest. Diese Kontrolle muss bleiben.

**Grenze.** Der Leser vergleicht die HTTP-Antwort nicht selbst mit der Fachanforderung. D api-flow/src/provider.js:63,103–121 und E09-h1/h2 zeigen am anderen Ende, dass dieselbe 500 mit und ohne Soll verschiedene Ergebnisse liefert. Die Messpunkte stammen aus getrennten Fixtures. Kein durchgehender falscher Release behauptet. Das Fachmodul muss den unabhängigen Vergleich liefern, die Summary seine Herkunft prüfen. Ein erneuter identischer HTTP-Aufruf ist dafür nicht zwingend.

**Vier angrenzende P1.** E07-ModuleSame/Early und contracts/delivery-manifest/v3/src/index.ts:126–146 belegen die Gleichheitsforderung für Modul- und Endrevision. Für gestaffelte Arbeit Modulstände explizit erhalten und kumulativ am finalen Kandidaten prüfen. E07-Own/Foreign und real-run-evidence.mjs:450 ff. verlangen den Vergleich mit der erwarteten Run-ID ausserhalb des gelesenen Ergebnisses. E09-r2 zeigt, dass ein Callbackfehler eine unqualifizierte Ablehnung erfüllt. E09-t2/t3 lassen Exit 1 oder Timeout ohne fachliche Ursache genügen. Jeweils den erwarteten Code und die ausgebliebene unerlaubte Wirkung prüfen. Der unveränderte Compilercheck an D prüft in check-project-compiler.mts:194 lediglich Status ungleich 0 sowie fehlende Ausgabedatei.

## Unabhängiges Urteil und Nachprüfung

**Als G1B-Auditlieferung bestanden.** Der unabhängige Prüfer leitete die Sollmenge separat aus findings.csv und Querschnitt.csv ab und las die Dateien am festen Fachcommit mit git show. 183 Belegt, 55 Einzugrenzen, 3 Offen. Die drei offenen Aussagen betreffen Q1-A05, Q2-F07 und Q6/Q6-R04. Das sind drei Aussagen über unterschiedliche Messpunkte, keine drei zusätzlichen Fehler. Die beiden letzten dürfen insbesondere nicht mit einem beliebigen erfolgreichen HTTP-Transport geschlossen werden.

Alle fünf Abweichungen in G1B-02 geprüft. Zwei fehlende externe bzw. unterbrochene Beobachtungen, zwei enge Bestätigungen identischer Bindungs- und Schemaregeln und ein lokaler Wiederanlauf. Q001 wurde mit Standard und HTTP beidseits der UTC-Grenze nachgeprüft. Die korrekte Ablaufkontrolle und das aktuell abgelaufene Profil sind miteinander vereinbar.

**Präzisierung nach QA.** Der Prüfer verfolgte zusätzlich den Summary-Digest 8371a6d0 zurück zu E07-StoreKill und skills/nova/plugins/review/src/review-report-flow.ts:60–62. Die zwei Schreibvorgänge gelten für diesen Fall mit Gate-Coverage. Das Bundle ist sonst optional. Derselbe Wirkungsschlüssel ergibt hier genau ein lokal lesbares Paar. Ein externer Empfang folgt daraus nicht. Die Kurzangaben zu Anschlüssen in der CSV sind im Kontext des jeweiligen D-Pfads und Paketberichts zu lesen. Keine Änderung an den fachlichen CSV-Urteilen. Nach der Prüfung kommt allein dieses Schlussprotokoll hinzu.

**Entscheidungsbedarf.** 26 BELEGT, 214 ABNAHME, einmal VOR_ENTSCHEID. Nur vor dem konkreten Entfall der zweiten Resolverkopie L14 sind Entscheidungsparität, gesicherter Altbestand, Besitzklärung und ein erfolgreicher Restore erforderlich. Ohne Übernahme dieses Altwegs besteht daraus kein Hindernis für den Neubau. Die 27 offenen Protokollzeilen bleiben als Grenzen erhalten. Kein automatisches Wiederholen alter Laborversuche. Keine Lösch-, Produkt- oder Betriebsfreigabe. F1 bleibt offen.
