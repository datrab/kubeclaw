# T08 · Schlussprüfung der Phase 4

02.01.2027 · Branch `audit/p4-t08` · Auftrag [f0c1c4f7](https://github.com/datrab/kubeclaw/commit/f0c1c4f74045ee3a5eb5708f36b1b0ce6ff1f94a) · D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`.

Geprüfter [Fachcommit](https://github.com/datrab/kubeclaw/commit/d96e07fdcc5a0d561bf34446ed7332319ce44c31) · `d96e07fdcc5a0d561bf34446ed7332319ce44c31`. [Bericht](Bericht.md) · [Laufprotokoll](Laufprotokoll.csv) · [Abgleich](Abgleich.csv) · [E31-Beobachter](E31.py).

## Abdeckung

| Menge | Soll | Ist | PASS | FINDING | BLOCKED |
|---|---:|---:|---:|---:|---:|
| Fälle | 3 | 3 | 0 | 3 | 0 |
| Beleg-IDs | 62 | 62 | 11 | 48 | 3 |
| Zusatzschlüssel | 20 | 20 | 0 | 18 | 2 |
| Einzelne Prüfgrenzen | je Variante | 214 | 95 | 91 | 28 |

Keine N/A auf Ebene der neuen Urteile. Die 85 Zuordnungen bilden voneinander abhängige Sichtweisen. Derselbe Nachweis kann in Fall, Beleg und Zusatzauftrag vorkommen. 214 ist keine Anzahl gestarteter Pipelines. Die 28 blockierten Teilproben enthalten abgebrochene Erstversuche, auch wenn derselbe Prüfzweck später erreicht wurde.

Die Hauptprüfung hat alle 62 AC-Verknüpfungen, die D-Revisionen, 744 bestehende K-Werte und die Q5-Abnahmen abgeglichen. In allen 214 Zeilen wurden die beiden Endpunkte auf Pfad, Blob-ID und zulässige Zeilengrenzen geprüft. Über alle 85 Schlüssel gilt der Vorrang FINDING vor BLOCKED vor PASS. Die zehn Pakete der Fallkarten enthalten sieben offene Phase-2-Einzelkriterien. Die 14 offenen Einzelkriterien aus Phase 3 bleiben im Bericht nach Übergabe gruppiert. Keine Änderung der früheren Register.

## Gegenprobe und Beleggrenzen

- E30. Der Kontrolllauf belegt 58 Ereignisse vor und 98 nach der Fortsetzung. Eine entfernte Zustellung von run.resumed ist bei vorhandenem Evidenzobjekt erkennbar. Ein fehlendes Objekt lässt nur succeeded übrig. Der separat angehaltene Ops-Aufruf hinterliess einen Claim. Die direkte Core-Fortsetzung beweist keine Übernahme durch Ops. Das historische ACP-Bundle fehlt. A22-P069/K08 trägt FINDING für die fehlende Quelle und BLOCKED für die tatsächlichen Ablehnungen.
- E31. Alle drei leeren Operanden erreichten in der lokalen Anschlussprüfung die erste Schreibgrenze. --recover benötigte eine eigene Wiederholung. Der Beobachter stoppte vor dem Schreiben. Der Abbruch mit Exit 0 und die Auswahl des fremden PVC stammen aus einer Simulation. Q3-P24 und Q6-R15 bleiben ohne Installation bzw. wirksamen Rechteentzug BLOCKED. Auch Q4-R15 braucht den Rollback im gepinnten Image.
- E32. Zwei vollständige Builds mit derselben lokalen Baumgrundlage liefern denselben Enddigest. Der unabhängige Suchtest erkennt das leere Manifest. Die 273 Helm-Schlüssel und die Erreichbarkeit aller externen Quellobjekte sind nicht vollständig geprüft. Der erste abgebrochene Importtest wurde erfolgreich wiederholt. Nach Abbruch direkt nach dem Schreiben blieb der Inhalt beim Zweitimport unverändert. Q3/10 bleibt wegen der getrennten Autorisierungsgrenze und der offenen Veröffentlichung nach Abbruch eingeschränkt. Q6/Q6-R15 bleibt an dieselbe Rollenprobe gebunden wie der Hauptbeleg.

Nur lokale Testdaten und bestehende Belege. Keine Betriebsfreigabe, Architekturentscheidung, Reparatur oder zentrale Zusammenführung.

## Unabhängiges Urteil

**BESTANDEN als Audit mit den ausgewiesenen Nachweisgrenzen.** Der dritte Prüfer verglich alle vier GitHub-Blobs des Fachcommits mit den lokal geprüften Git-Objekten. Die beiden CSV-Köpfe entsprechen dem Auftrag. Keine fehlenden oder fremden IDs, leeren Felder, verwaisten Varianten, doppelten Varianten-Grenzen-Paare oder Abweichungen beim Urteilsvorrang. Der GitHub-Vergleich mit dem Auftrag umfasst ausschliesslich vier neue Dateien unter docs/audit/phase4/T08.

Der Prüfer wiederholte acht Pfadprüfungen, fünf Journalprüfungen einschliesslich der Folgen 1 und 3 und der Kürzung von 955 auf 953 Bytes, den optionalen Designzweig mit false sowie die Digest-Gegenprobe mit Exit 0/1/0. Er bestätigte die Abbruch- und Auswahlzweige in deploy.sh Z2768–2774 und 2815–2818 sowie am lokalen Reader-Baum ed0a3973 das Manifest 6075fbe8 mit 213 Seiten und 350 von 350 Digests. Keine abschlussverhindernde Abweichung. Keine erneute Ausführung aller 214 Grenzen durch den Gegenprüfer. Der Schlusscommit ergänzt nur dieses Urteil.
