# T09 · Unabhängige Abschlussprüfung

**Bestanden als Auditlieferung am 02.01.2027.** E22, E27 und E28 ergeben jeweils FINDING. Keine Betriebs-, Lösch- oder Architekturgenehmigung.

- Branch audit/p4-t09. Basis f0c1c4f74045ee3a5eb5708f36b1b0ce6ff1f94a. Ausschliesslich docs/audit/phase4/T09 geändert.
- [Geprüfter Fachcommit](https://github.com/datrab/kubeclaw/commit/21b5e661db67cf9015b2e5cc414fd112eef82351) mit Baum d8c6d5decd1974a3158b222484a77f0d462c2b94 erneut von GitHub geladen. Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9 separat.
- Die drei Subagenten prüften Einstieg und Kontrolle, Störung und Wiederanlauf sowie unabhängig die Empfängerseite und den Fachcommit. Die Hauptsession prüfte selbst unter anderem Forge bis Budgetleser und JSON-Rücklesung, den Emit ausserhalb des Ziels und die Aktivierung mit Rückkehr zur vorherigen Version.

| Menge | Soll | Ist | PASS | FINDING | BLOCKED |
|---|---:|---:|---:|---:|---:|
| Fälle | 3 | 3 | 0 | 3 | 0 |
| Belegzeilen | 63 | 63 | 15 | 43 | 5 |
| Zusatzschlüssel | 15 | 15 | 1 | 12 | 2 |
| Zuordnungen | 81 | 81 | 16 | 58 | 7 |
| Einzelurteile | variantenabhängig | 186 | 96 | 79 | 11 |

Die Zuordnungen und Einzelurteile sind zwei Sichten auf dieselbe Prüfung. Die 15 Zusatzschlüssel enthalten die im Prompt über die Zahl 14 hinausgehende Reihenfolgekontrolle. 22/13/28 Originalbelege und 4/1/10 Zusätze für E22/E27/E28. Keine fehlenden oder doppelten Schlüssel, keine verwaisten Varianten, kein Fehler in der Priorität FINDING vor BLOCKED vor PASS. Kopfzeilen und Fallzugehörigkeit geprüft. Die 756 ursprünglichen K-Zellen stimmen mit Belege.csv überein, darunter 38 offene Teilkriterien. Die Hauptsession kontrollierte zusätzlich die Zeilenbereiche und Git-Blob-IDs für beide Endpunkte über 110 verschiedene Produktpfade. Keine Übertragung früherer Laufzahlen.

**Gegenprobe ohne Ausgangsbefund.** Die unabhängige Prüfung wiederholte Task.mjs und Gegenprobe.mjs mit jeweils 15 Sekunden Obergrenze. Task bestätigt in beiden Modi dieselbe Identität und je genau ein Vorkommen des Helfers und der Evidenz. Gegenprobe bestätigt null Getterausführungen, die unterschiedliche Pfadsicht c/a nach Mutation sowie bei fehlender Berechtigung die Ablehnung und nach Rückkehr wieder drei Lint-Grants, zwei Summary-Grants und vier aktivierbare Registrierungen. Diese Messungen gelten lokal. Keine vollständige Wiederholung aller 186 Teilurteile durch den unabhängigen Prüfagenten.

**Abweichung und Nachprüfung.** Ein nachgestelltes Leerzeichen in Gegenprobe.mjs Zeile 8 wurde im Schlussstand entfernt. Das Skript lief danach erneut in der D-Kopie mit exakt gleicher Ausgabe. git diff --check gegen die Basis blieb danach leer. Keine fachliche Änderung. Eine zunächst falsch addierte mündliche QA-Zwischensumme wurde direkt aus dem Laufprotokoll nachgezählt und von beiden Seiten berichtigt. Massgeblich ist die Tabelle oben.

**Offen.** Q1-A02 und Q2-F01 benötigen echte getrennte Berechtigungen und Rollen. Q4-R13/R14 und Q6-R01 benötigen den beobachteten Empfänger und aktiven Kontext. Q4/E05 und Q6/Q6-R01 bleiben mangels freigegebener Image- und Rolloutbelege blockiert. Die Heap-Spitze und das zulässige Eingangsbudget bleiben trotz Befund A16-P003/K09 offen. Zwei fehlgeschlagene Graphversuche bleiben nachvollziehbar, der dritte bestand. Der vollständige kalte Reader mit Exit 137 bleibt ungeklärt. Weitere Teilgrenzen, Ersatzproben und Wiedereinstiege stehen im [Bericht](Bericht.md), im [Abgleich](Abgleich.csv) und im [Laufprotokoll](Laufprotokoll.csv).
