# S6 · Runde 6 · Übernahmegrenzen an D

Produkt ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. [A24](https://github.com/datrab/kubeclaw/blob/a09649f0bb7a7b241cfdf9aebb18ee832a473044/docs/audit/phase2/auftraege/A24.md) und [2.23.1](https://github.com/datrab/kubeclaw/blob/f5fa8ac18b980318d4815e17f649ef0a1da4c468/docs/audit/phase2/2.23.1.md). 37 offene P1 aus f3767543, davon A22-P134/K06 und A22-P138/K06 separat bei der Zentrale. Keine Übernahme von S8. Je Abschnitt gilt die genannte Gruppenprobe für alle Schlüssel, zusammen mit den verlinkten Original-ACs. Vorschläge vor zentralem Abgleich. Offene Nachweise sperren jeweils die angegebene Übernahme. Keine Live-Freigabe.

32 Pakete, 317 Dateien. Aus dem zentralen inventory.csv an f5fa8ac1 nach Paket ausgewählt, an D geladen, je Datei SHA-1 über Git-Blob mit Längenpräfix geprüft und Modus aus dem Inventar gesetzt. Keine Ausführung auf Nova. Prüfer A bearbeitet HOST, B POOLTEST und STREAM, Hauptagent BUILD, PG und LAB. Die isolierte Shell fiel nach den ersten Proben aus (Transportabbruch, Wiederverbindung nach 45 s gescheitert, Umgebung offline). GitHub und Quellprüfung blieben verfügbar. Unabgeschlossene Proben gelten nicht als Produktfehler.

## BUILD

Node 24.24.0, Git-Objektprüfung mit Python 3. Quellvergleich mit AC-012-A und [R4-N02](node-r4.md). Reproduktion mit grep -nE 'previousGate|maxConcurrency|maxTechnicalRetries|timeoutMs' skills/nova/project/compiler.ts und grep -nE 'parallel|dependencyTests|maxConcurrency' tests/verification/e2e/run-v2-production-pipeline.mts. Q004 bleibt der Bezug.

### A09-P012/K09 · D5 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/6ede772287310bad80f344f4cd357c08f2a55432/docs/audit/phase2/parallel/S1/A09-P012.md#L49) · AC-R6-A09-P012-K09

Voraussetzung — Vergleichbare Versuchsdaten und Budget

Abnahme — Gleich geformte Runs mit zwei unabhängigen und einem abhängigen Modul vergleichen, identische Revision, null Konflikte und Queuezeit, Retries und Spitzen-RSS im vereinbarten Budget.

Für a und b unabhängig, c nach b ergibt die in R4 in beiden Eingabefolgen gemessene Ordnung a,b,c an D dennoch die zusätzliche Kante test-a → Implementierung b. compiler.ts:62–67,171–190 übergibt immer das vorige Testgate und begrenzt zusätzlich auf einen Slot, 1 800 000 ms pro Versuch und einen technischen Retry. Ein höheres Slotlimit allein gibt b nicht frei. Der E2E-Pfad Z.186–192,594–604,740 wechselt Vorgänger und Limit zusammen und bindet HTTP an eine feste Topologie. Kein gleichartiges Vergleichspaar. In den zugeordneten Belegen fehlen Versuchspaare mit Queue, RSS und gemeinsam akzeptierten Schwellen. Ein Compiler-Mikrobenchmark misst weder Warteschlange noch Publikationskonflikte. Keine Lastprobe. D5 kann Revision und ausschliessliche Veröffentlichung bereits getrennt spezifizieren. Bis zur Messung keine Leistungszusage oder Übernahme der künstlichen Kante als Fachregel. Vor Wahl des Ausführungsmodells Grenzwerte festlegen, freigegebene Versuchsdaten gleicher Basis und Ressourcen für seriell und überlappend über Run, Attempt und Head paaren, Start minus Einreihung, Spitzen-RSS, Wiederholungen und Schreibkonflikte einschliesslich Wiederanlauf vergleichen.
