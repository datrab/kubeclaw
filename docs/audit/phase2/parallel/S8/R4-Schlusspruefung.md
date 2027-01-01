# S8 Runde 4 · Unabhängige Schlussprüfung

**CROSS_CHECKED für die S8-Lieferung am geprüften Commit 0d41cd22a20779cdc61b28f5a0b667064d3bb15f.** Ausgang 2214391a3875ddc1a72dd409f0f9e500cbe06a27. Auftrag A24 an a09649f0bb7a7b241cfdf9aebb18ee832a473044, ausschliesslich S8. D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Keine zentrale Freigabe.

Genau drei Subagenten. A prüfte T01–05, B T06–10, Hauptagent Register, technische Läufe, Bilanz und Sicherung. Der unabhängige Prüfer review rekonstruierte die Sollmengen aus Primärquellen und prüfte nach jeder Sicherung, abschliessend alle sechs Dateien. Kein Prüfer ausgefallen. Temporärer Verlust der Ausführungsumgebung, anschliessend Neuaufbau am selben D-Baum und vollständige Wiederholung unterbrochener Proben. Nur der Hauptagent schrieb auf GitHub.

|Beleg|Commit|Ergebnis|
|---|---|---|
|[Testbedarf](R4-Testbedarf.md)|a4c2384180598de3dda10404bbe8a64a3663a938|21 Zugänge, 8 P1, 11 P2, 2 P3, keiner in S6|
|[A23](R4-A23.md)|937c0eea93963b0750d4af2b827bd96a92d52ad2|133 Berichte, 457 Pfade, 447 Einheiten, 602851 Zeilen, 1596 Urteile, alle vier N/A und drei P1 bestätigt|
|[Import](R4-Import.md)|f8ec922a4018147e2e8cf10362e9bc74b43b7d5c|1094 IDs vollständig, 967 Ergänzungen geprüft. Drei Fehlzuordnungen ersetzen, zwei Bezüge ergänzen. Gemeinsame nginx-Prüflücke einmal als Ursache zählen.|
|[Reader und Helper](R4-Reader.md)|63c9ae1c730d540a66f6f7fe33a6c6269cbe8bcf|Zwei FINDING-Vorschläge für nachgewiesene Übergabefehler. Quellenpräzisierung Z407 in Bilanz gegengeprüft.|
|[Bilanz](R4-Bilanz.md)|0d0c02a0a6c93cae7d67ccef05154ab0ac7d9c00|719 Pakete, 8628 Kriterien. 608 ursprünglich, 547 nach S6/S8, 543 mit vier lokalen PASS, 541 nur einschliesslich beider FINDING.|
|[A22](R4-A22.md)|0d41cd22a20779cdc61b28f5a0b667064d3bb15f|P134/K06 und K08, P138/K06 und P142/K06 lokal bestätigt|

## Unabhängige Bestätigung

GitHub-Vergleich zum Ausgang zeigt sechs neue S8-Belege. Fünf bereits geprüfte Dateien unverändert, abschliessender A22-Beleg vollständig geprüft. Abweichungen.csv bytegleich mit allen 30 Vorschlägen. review verglich die 133 Bericht-Blobs an Beleg und Pin, prüfte die Importkorrekturen und die vier Rechenszenarien. Eigene D-Wiederholungen des Prüfers ergaben 35/35 zweimal mit gleichen Testnamen und Empfängerzahlen, 16/16 sowie 64/64 zweimal mit gleichen Namen. Pro Prüfer 115 Fälle und 99 Wiederholungen. Zusätzlich vier Helper-Abbrüche, Linkauswertung, 28 Renderhashes am erzeugten Output und 27/103 der zusätzlichen Reader-Tests bestätigt. Keine weiteren Beanstandungen. Keine Behauptung vollständiger Wiederholung aller historischen Einzelversuche.

## Wiedereinstieg für die spätere Konsolidierung

Die fünf Bezugskorrekturen und getrennten Ursachen aus R4-Import.md zentral entscheiden. 30 alte und sechs neue Vorschläge nach Paket/Kriterium zusammenführen, S6-Überschneidungen einmal berücksichtigen. Keine Originalwerte überschreiben. Auch bei Annahme der zwei FINDING bleiben die tatsächlichen Deklarationen und die vollständige Prüfung aller Ziele offen. Chromium 158 statt 160, Hilfscommit ohne vollständige Historie. Deren Nachlauf, P050 mit Originalmodul, P138/K09 und die 21 Testbedarfe sind keine erledigten technischen Abnahmen. Keine Änderung an Produkt, Zentrale oder Betrieb, keine Ops-Ausführung auf Nova. Abschluss und Halt.
