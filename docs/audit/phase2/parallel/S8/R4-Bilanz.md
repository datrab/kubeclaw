# S8 Runde 4 · Bilanz und Prüfgrenzen

AC-S8-SUM. D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9, zentrale Quelle f5fa8ac18b980318d4815e17f649ef0a1da4c468. Keine Übernahme oder Freigabe. Die letzte Zeile ist eine bedingte Rechnung. Befunde, offene Teilnachweise und K-Zellen getrennt führen.

|A01–23|PASS|FINDING|BLOCKED|N/A|Summe|
|---|---:|---:|---:|---:|---:|
|Original|4838|2925|608|257|8628|
|S6 R5 und S8 R3|4893|2950|547|238|8628|
|zusätzlich vier bedingte lokale PASS für A22|4897|2950|543|238|8628|
|zusätzlich beide Übergabefehler als FINDING|4897|2952|541|238|8628|

Vorgehen mit GitHub fetch_file und JS V8 (Connector ohne Versionsangabe), Python 3.12.16 csv.DictReader zur Gegenkontrolle. Berichtspins und Extraktion wie R4-Import.md, dazu phase2/A01-P001..002.md und A02-P001..007.md. Kriterien je Zeile einschliesslich Sammelzeilen lesen, genau zwölf je Paket und jeder Schlüssel genau einmal. 710 parallele Pakete mit 4764/2894/607/255 plus neun zentrale mit 74/31/1/2. 31 zentrale FINDING mit existierenden Q-IDs. Kein Platzhalter. A24 ausgeschlossen.

1. S6 results.csv f376754355866677ece29a72aae66fbeac23b7b2. Set aus package/criterion exakt die 605 parallelen BLOCKED A03–22. proposal 64 PASS, 18 FINDING, 523 BLOCKED. Keine Wirkung der laufenden R6 einrechnen.
2. S8 Abweichungen.csv 2214391a3875ddc1a72dd409f0f9e500cbe06a27 unverändert. Alle 30 Paket/Kriterium-Schlüssel und Berichtszeilen gegen Ausgangswerte geprüft. 17 N/A und vier PASS zu BLOCKED, zwei N/A und fünf PASS zu FINDING. A21-P016/K06 zu FINDING und A22-P022/K11 zu PASS stimmen mit S6 überein. Nach Schlüssel überschreiben, nie doppelt addieren.
3. In der Kopie erst A22-P134/K06,K08, P138/K06 und P142/K06 zu PASS, dann A23-P126/K11 und P129/K11 zu FINDING simulieren. Alle sechs im Original BLOCKED. Die zwei A23-Fälle lagen ausserhalb S6, die vier A22-Fälle in S6. Dort verbleiben hypothetisch 519 = 35 P1 + 92 P2 + 114 P3 + 278 P4. Zusammen mit 21 S8 und A01-P001/K08 AC11-R (wirksame CI-Schreibgrenzen und endgültiger Buildkontext offen) ergibt das 541. Die S8-Testprioritäten 8/11/2 sind gesondert ausgewiesen. Bei fortgesetzter Blockade der beiden ursprünglichen Teilfragen ergeben sich 543. Kein Nachweis der Betriebsreife aus einer kleineren Zahl.

## Zusätzliche Kontrollen

- 25 issue-links.csv an denselben Pins liefern 158 Zeilen zu 38 zentral bekannten Vorgängen. Alle 38 nichtleeren issue_id-Felder der 1057 Parallelbefunde lösen auf. Der 39. zentrale Vorgang PRISM-SPIKE-BROWSER-PATH-001 ist A24 und ausgeschlossen. Wiederkehrende Vorgänge nicht je Teilregister zählen.
- Die 1927 direkten FINDING-Bezüge sind die Schnittmenge. Zwei weitere eindeutige check-Schlüssel liegen ausserhalb der Original-FINDING. S1-A21-P008-F02 verweist auf K10 PASS (L53). Der abweichende Bestandstest ist bereits Gegenstand des S8-Vorschlags. S1-A21-P016-F01 verweist auf K02 BLOCKED (L76). Die sichtbare Teilübernahme klärt die ursprüngliche Exportregel nicht. S6 verlangt definierte Sollpfade, nur CPU-Diff und unveränderte Rollen. Kein weiterer Zugangsfall.
- Vorimport Q001–038 feldweise gegen den Import geprüft. Ausser evidence ändern sich nur bei Q003 und Q005 source, verification, status und dependency. Keine weitere stillschweigende Verschmelzung von IDs.
- Präzisierung zu R4-Reader.md AC A23-P126-B. In scripts/docs-helm-environment-projections.mjs wirft Z407 direkt bei fehlendem Rezept. Z408 ruft bei geänderten Direktiven die Fehlerfunktion Z236 auf. Beide Pfade getrennt reproduziert.
