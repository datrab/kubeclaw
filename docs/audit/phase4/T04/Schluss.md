# T04 · Unabhängige Schlussprüfung

02.01.2027 · Branch audit/p4-t04 · [Fachcommit 531c4fc9ba40fc33d4ba875df7fd32eb2c2db7d4](https://github.com/datrab/kubeclaw/commit/531c4fc9ba40fc33d4ba875df7fd32eb2c2db7d4)

Basis f0c1c4f74045ee3a5eb5708f36b1b0ce6ff1f94a. Acht Fach- und Zwischencommits bis zum Prüfstand. Der Vergleich mit der Basis zeigt ausschliesslich [Bericht](Bericht.md), [Laufprotokoll](Laufprotokoll.csv) und [Abgleich](Abgleich.csv) im Verzeichnis T04. Dieser Schlussstand ergänzt nur das Prüfprotokoll. Kein Merge, keine Produktänderung und kein Eingriff in den Betrieb.

## Umfang und Zählweise

| Kontrolle | Soll | Ist |
|---|---:|---:|
| Fälle | 6 | 6 |
| Belegzeilen | 55 | 55 |
| Zusatzschlüssel | 29 | 29 |
| Einträge im Abgleich | 90 | 90 |
| Ursprünglich offene Anschlüsse | 9 | 9 |
| K01–K12 aus den Belegen | 660 | 660 |
| Darin offene Einzelwerte | 85 | 85 |

Die 29 Zusatzschlüssel umfassen elf P1-Gegenproben, elf S6-Fragen und sieben Folgeversuche. Die 85 offenen Einzelwerte sind in 41 eigenen K-Zeilen zusammengefasst. Die ursprünglichen Urteile bleiben erhalten. Bei der Verdichtung hat ein belegter Befund Vorrang vor offenen Wirkungen. Daher erhalten alle sechs Fälle FINDING. Auf Ebene der 55 Belege stehen 34 FINDING, 20 BLOCKED und ein PASS. Bei den Zusatzschlüsseln 16 FINDING und 13 BLOCKED. Keine dieser Summen zählt unabhängige Fehler oder externe Ausführungen.

| Fall | Revision | Protokollzeilen | PASS | FINDING | BLOCKED |
|---|---|---:|---:|---:|---:|
| E11 | D | 56 | 8 | 19 | 29 |
| E12 | D | 28 | 7 | 2 | 19 |
| E13 | D | 22 | 4 | 7 | 11 |
| E14 | D | 38 | 1 | 20 | 17 |
| E34 | D | 9 | 5 | 2 | 2 |
| E33 | M | 26 | 7 | 1 | 18 |
| Gesamt | getrennt | 179 | 32 | 51 | 96 |

D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. M 09a8fe8d2d75a5148c74cba195b39fff7728d0c5 nur E33. Für die Nachrechnung Zuordnung, Uebergaben und Varianten auf T04 filtern. Je Fall die Menge der Varianten mit dem Laufprotokoll vergleichen. Je Beleg Hauptbezug, AC und offene K-Werte aus dem Belegindex prüfen. Je Zusatzschlüssel Ursprung und Originalgegenprobe abgleichen. Je Urteil die höchste Priorität der referenzierten Zeilen neu bestimmen. Der Prüflauf der Hauptsession hat alle 358 Endpunktangaben anhand der Produktblobs und Zeilengrenzen geprüft.

## Gegenproben und Grenzen

Drei Subagenten bearbeiteten Einstieg, Störung und unabhängigen Rückweg. Die Hauptsession prüfte unter anderem Signal-, Dispatch-, Browser- und Lease-Grenzen selbst. Nach dem ersten geprüften Stand bb8f0587 wurden zusätzliche Zuordnungen und genauere Quellen aufgenommen. Q4-G36 verweist jetzt auf die Listenerkonfiguration und die tatsächlichen Policy-Zeilen 97–108 und 172–180. Keine Änderung der aggregierten Urteile.

Die unabhängige Rückprobe QA-D-13 trennt übersprungene und erwartbar fehlgeschlagene Pflichtfälle. Ein expected/failed bleibt auch bei Pflichtliste positiv. Für M zeigt QA-M-1 als positive Funktion ohne Ausgangsbefund, dass die Binärfolge 0,10,255 erhalten bleibt und ein Link abgelehnt wird. Eine zusätzliche Gegenprobe der Hauptsession auf D mit timeout 5 node --input-type=module und fixturePodIsReady aus kubernetes-pod-readiness.ts 2–13 bestätigt für Succeeded mit batch/v1 Job den Unterschied zwischen controller false und true. Bei Running und Ready ergibt sowohl die passende als auch eine abweichende imageID true.

**Offene Anschlüsse.** E11 betrifft Q2-F22, Q3-R05, Q5-R13 und Q5-W01. E12 betrifft Q3-R09, Q3-R31 und Q5-W03. E33 betrifft Q2-B12 und Q4-R12. Für E13 fehlt der getrennte Browserpool, für E14 fehlen Controllerbelege mit getrennten Rollen. E34 belegt die Inhaltsfolge bis zur lokalen Zählerprüfung. Eine dauerhafte Versionsentscheidung und die endgültige Zählung bleiben offen. Prozessgruppen-Timeout, fehlende Kernelsicht und nicht zugelassener Launcher sind im Bericht erhalten. Die Prüfungen erlauben keine Betriebsfreigabe und keine Entfernung des bisherigen Ausführungspfads.

**Abweichungen und Rückprüfung.** In 489ebaf6 verwies E14-Z17 irrtümlich auf das Ready-Journal. Die Nachprüfung hat ausserdem für Q5-B05 den bisherigen Verweis auf den Kopierpfad beanstandet. Beide führen jetzt vom Rennen und finally in runner.ts 877–882,898–900 zu #cleanupFixtures 1996–2010. E14-Z18 bleibt beim Ready-Journal. E13-Z14 nennt die tatsächliche Eintrittsprüfung des Kerneltests. E11-Z08 trennt die F22-Eintrittshürde vom Provider und der Manifestprüfung nach dem Push. Der Abgleich von 55 Belegen, 29 Zusatzschlüsseln, sechs Fällen und allen Varianten ergab danach unveränderte Urteile.

## Urteil

**Auditabschluss T04 bestanden mit offenen Laufnachweisen.** Die unabhängige Endprüfung am Fachcommit 531c4fc9 hat die vier korrigierten Verweise, die drei GitHub-Dateien, 90 Zuordnungen, 179 Protokollzeilen und 163 unterschiedliche Quellenverweise bestätigt. Keine verbleibende QA-Abweichung im geprüften Umfang. Die 96 blockierten Teilurteile bleiben offen. Die Ergebnisse sind für die Gegenprüfung in Phase 5 und die Spezifikation in Phase 6 verwendbar. Keine Bestätigung einer vollständigen Ende-zu-Ende-Ausführung.
