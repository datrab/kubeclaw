# T07 · Unabhängige Schlussprüfung

**Auditlieferung angenommen.** E17, E26, E29, E35 und E36 ergeben jeweils FINDING. Eine Betriebsfreigabe bleibt ausgeschlossen.

Geprüft wurde der [Fachcommit 2efef2fb56d1b6ca44d5c08b74bcf8b603b5d459](https://github.com/datrab/kubeclaw/commit/2efef2fb56d1b6ca44d5c08b74bcf8b603b5d459) auf `audit/p4-t07`. Der Auftrag liegt auf `f0c1c4f74045ee3a5eb5708f36b1b0ce6ff1f94a`, das Produkt auf `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`.

## Soll und Ist

| Abgleich | Soll | Ist | PASS | FINDING | BLOCKED |
|---|---:|---:|---:|---:|---:|
| Fälle | 5 | 5 | 0 | 5 | 0 |
| Belege | 60 | 60 | 17 | 40 | 3 |
| Zusatzprüfungen | 12 | 12 | 1 | 10 | 1 |
| Gesamt | 77 | 77 | 18 | 55 | 4 |

Alle 77 Schlüssel sind eindeutig und mit Varianten verknüpft. Das Laufprotokoll enthält 105 Varianten mit je 42 ausgefüllten Feldern. Davon sind 85 Teilproben, 14 statische Prüfungen und 6 blockierte Prüfungen. Die Urteile verteilen sich auf 51 PASS, 48 FINDING und 6 BLOCKED. Die Zeilen zählen Varianten, keine vollständigen Pipelineläufe. Bei der Zusammenfassung hat FINDING Vorrang vor BLOCKED und PASS. Die 33 übernommenen blockierten Einzelkriterien bleiben separat nachvollziehbar.

## Unabhängige Gegenprobe und Nachprüfung

Drei Subagenten bearbeiteten Kontrollfälle, Störungen und unabhängige QA. Die QA prüfte zusätzlich konkurrierende Schreibvorgänge im Objektspeicher, das Verschieben unter einen eigenen Nachfahren in Puck und die Zuordnung der Preview-Kennungen. Identische Daten ergaben ein lesbares Objekt ohne offene Schreibreste. Im Puck-Experiment verschwand der Teilbaum. Die aktive Studio-Domäne weist diesen Schritt ab. Die Preview-Zuordnung konnte unterschiedliche Kennungen verbinden.

Bei der Erstprüfung reichte der Verweis T07-056 über das Dateiende hinaus. Die Korrektur begrenzt ihn auf Zeilen 44–62 und präzisiert die Aussage zu W26. Die Nachprüfung bezog die neuen Varianten T07-103 bis 105 ein. Nach erneutem Öffnen war genau eine Archivbindung mit gültiger Revision 1 lesbar. Die identische Wiederholung der Agentenänderung nach verworfener Antwort beliess Kopf und Historienzahl bei 5 und 5.

Die QA las 103 verschiedene Quellpfade erneut an der Produktrevision und bestätigte Blob-IDs und Zeilenbereiche. Sie glich die ergänzten SQL-Belege mit Versuch und Protokoll ab und prüfte alle Zuordnungen, Abnahmekriterien und Urteilsprioritäten erneut. Keine verbleibende Mengen- oder Referenzabweichung. Die lokalen Versuche verwenden synthetische Daten. Es gab keinen produktiven Lauf.

## Offene Nachweise

| Variante | Fehlende Gegenprobe |
|---|---|
| T07-006 · E17 · Q5-P02 | Zwei isolierte Control-Prozesse vor und nach der Aufzeichnung desselben Versuchs mit genau einer nativen Worker-Wirkung und identischen Bytes. Anschlussurteil BLOCKED. |
| T07-023 · E26 | Vollständiger F1-Vergleich A/B/C mit und ohne Prism einschliesslich Nova, Operator, Autorisierung, Alt-Event, Replay und Zustellung. |
| T07-029 · E26 | Autorisierter Lauf mit zwei Zielen und Unterbrechung zwischen Archivierung und Versand. Die einzelne SQL-Bindung deckt nur die Speicherung ab. |
| T07-090 · E36 | Gleichzeitige Auswahl zweier Elemente in beiden Richtungen. Die Demo bietet einen einzigen Button. |
| T07-092 · E36 · Q5-E13 | Checkpoint, Benachrichtigungsdigest und UI-Empfang im selben Lauf. Anschlussurteil FINDING wegen der Zuordnung im Mapper. Die Zustellung bleibt BLOCKED. |
| T07-101 · E35 | Gemeinsames Speichern und Wiederaufnehmen über Editor, Retrieval und Preview. Ein durchgängiger Persistenzvertrag fehlt. |

Für den Neubau sind diese sechs Grenzen als offene Abnahmen weiterzuführen. Auch der tatsächliche Verkehr über den Runner bleibt unbestätigt. Der Bericht beschreibt die einzeln erhaltenswerten Funktionen und ihre Regressionstests. Produkt und zentrale Register bleiben unverändert.
