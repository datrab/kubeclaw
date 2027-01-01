# S8 Runde 5 · Unabhängiges Schlussurteil

**CROSS_CHECKED für die S8-Lieferung am [Belegcommit 8118b4b5](https://github.com/datrab/kubeclaw/commit/8118b4b5c45059d76b5c35f1aa650b139a6eeeab).** Für die zentrale Konsolidierung als geprüfte Eingabe geeignet. Offene Bewertungen beim Import getrennt entscheiden. Keine technische Gesamtfreigabe. Stand 01.01.2027.

Ausgang 8f16505426be521eb5fa94f9da2a1a77c0634be0, Auftrag 7675b81b7b8833e2071e52e0587f33d8b6940b18 Schritt 2 S8, Übergabe a24a6902f498ff9bfe798a00855d035c4ad8a8ed, D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. main bei 09a8fe8d2d75a5148c74cba195b39fff7728d0c5 separat. Sechs neue Belege zum Ausgang, alle früheren S8-Daten einschliesslich Abweichungen.csv unverändert. Dieser Nachtrag hält ausschliesslich das Urteil und den Wiedereinstieg fest.

## Prüfer und Belege

Drei echte Subagenten. A prüfte T01/T04 und S6, B T02. Hauptagent prüfte T03, die lokale Spike-Kette, Register, S7 und Gesamtbilanz und schrieb allein auf GitHub. Der unabhängige Prüfer qa rekonstruierte das Soll separat und prüfte die gesicherten Gruppen. Keine Prüferausfälle. Die Präzisierung auf zwei Belegcommits bei sechs T01/T04-Verweisen und die zusätzliche CSS-Gegenprobe wurden vor der Schlussprüfung eingearbeitet.

| Beleg am geprüften Stand | Ergebnis |
|---|---|
| [Bilanz](R5-Bilanz.md) | 740 Pakete, 3896 Pfade, 1068 Einheiten und 8880 eindeutige Urteile. 122 eindeutige Änderungsvorschläge einschliesslich AC-Z-A24-011. |
| [Register](R5-Register.md) | Alle 32 neuen IDs gegen 1094 geprüft. 96 Nennungen auf 93 FINDING-Zellen. Fünf zentrale Korrekturen bestätigt. |
| [T01, T04 und S6](R5-T01-T04-S6.md) | 72 Urteile. Alle fünf Umwertungen der 35 S6-R6-Nachweise im jeweiligen Umfang bestätigt. |
| [T02](R5-T02.md) | 96 Urteile. P011/K11 lokal PASS vorgeschlagen. P018 zusätzliche Ursache separat aufnehmen. |
| [T03](R5-T03.md) | 84 Urteile. Vollständige lokale Spike-Kette erfolgreich. Separater nativer Abruf verfehlt Recall. |
| [S7](R5-S7.md) | 710 Pakete und 117 Empfehlungen, 85 erhalten und 32 ergänzt. AC-Z-L25 reproduziert. |

qa bestätigte am vollständigen Prüfcommit alle sechs Dateien, die 54 A24-Blobs, alle 252 K-Zellen, Zuordnungen und Umwertungen. Eigene Gegenproben des Prüfers umfassen unter anderem Archiv und Index, P021, beide Mobile-Läufe mit je 12/12, CSS-Variation, Puck move und replace sowie L25. Keine offene Beanstandung an der S8-Lieferung. Keine vollständige Wiederholung sämtlicher historischen Tests oder der nativen PG-Proben durch qa.

## Wiedereinstieg für die Koordination

1. Original 4996 PASS, 3018 FINDING, 609 BLOCKED, 257 N/A erhalten. Vorschläge einzeln an Paket und K binden. Projektion 5059, 3047, 536, 238. A21-P016/K06 und A22-P022/K11 nur je einmal. Von 32 P1 in S6 results.csv sind zwei bereits zentral zur Umwertung vorgeschlagen. Im betrachteten Stand bleiben 30 aus [R6](https://github.com/datrab/kubeclaw/blob/4e717531bbf2f88e8560b75c6e3d901874f074ba/docs/audit/phase2/parallel/S6/replay-r6.md) und acht aus [S8](R4-Testbedarf.md) als P1-Arbeitsprioritäten. Keine neuen A24-P1.
2. Die sieben paketübergreifenden Bezüge und die einzelnen Restpunkte aus R5-Register übernehmen. A24-P018/K06,K11 zu replace als getrennte Ursache entscheiden. P012/K03 externe Schrift ergänzen. P011/K11 belegt nur die lokale Übergabe. Keine Layout- oder Touchfreigabe. A23-P012 beim README-Abgleich mit Verzeichnispräfix lesen. Die [früheren Abgrenzungen](R4-Import.md) einschliesslich Fristfragen und gemeinsamer Ursachen erhalten.
3. Vor Gesamtabschluss die hier ausgeschlossenen S6 R7 und S7 R5 separat prüfen. Neue Belege gegen die Originalschlüssel abgleichen. A01-P001/K08, Restore-Grenzen und vollständige Deklarations- und Quellprüfungen bleiben offen. Keine Änderung an Zentralregister, fremden Strängen, Produkt oder Betrieb. Keine Ausführung auf Nova. S8 hält an.
