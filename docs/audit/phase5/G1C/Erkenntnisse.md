# G1C · Welche Wirkung kann der Betrieb bestätigen?

1. **Zustellung am Ziel messen.** Das Journal kann weiterlaufen, obwohl die Pflichtzustellung scheitert. Für einen schreibenden Auftrag braucht es eine wiederauffindbare Zielquittung. Eine Freigabe des Menschen ist eine eigene Entscheidung.
2. **Diagnose aus dem Lauf ableiten.** Ein gemeinsamer Laufbezug genügt für Operator, Agent und ClawDeck, wenn der Leser Lücken erkennt und zum konkreten Versuch zurückfindet. Telemetrie darf ausfallen, ohne eine fachliche Wirkung zu erfinden oder zu wiederholen.
3. **Einmal pflegen, unabhängig kontrollieren.** Versionen und Rollen an einer Stelle festlegen. Erzeugte Stände für Reproduktion und Rückkehr behalten. Erst der Vergleich mit dem tatsächlich gelesenen Objekt oder der bedienten Revision deckt Fehler hinter einem grünen Generator auf.

## Prüfansatz

Kann ein neuer Bereitschaftsdienst nach einer verlorenen Antwort allein aus dem gespeicherten Stand entscheiden, ob er erneut senden darf? Erwartung aus D, tests/verification/reliability/operator-delivery.test.mts:89–123 und contracts/pipeline-observability/v1/src/types.ts. Zwei Versuche dürfen bei wiedergefundener Zustellung nur einen POST und eine Wirkung ergeben. Bei ungelöstem Empfang darf der Cursor nicht vorrücken. Eine zweite Zielwirkung oder eine als vollständig dargestellte Lücke widerlegt die Zusage. Für das Release gilt analog die Zuordnung der Antwort zum ausgewählten Inhalt.

Geltungsbereich ist D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Quellen sind Phase 3 ae7bd5a1652eb1decae30ee05b05d96deea5d07c und Phase 4 ce3a00108f8cb04bb8c577d4ba9398bc8f1f1f5e. Statische Gegenlektüre und vorhandene lokale Belege. Keine Ausführung der Pipeline. F1 bleibt offen.
