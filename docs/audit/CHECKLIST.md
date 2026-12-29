# Prüfkatalog je Paket

Arbeite am festgehaltenen Stand. Als Ist-Beleg gelten ausführbarer Code und tatsächlich geladene Konfiguration. Kennzeichne vorgegebene Sollwerte, Quellbefund, Laufnachweis und Annahme getrennt.

| ID | Leitfrage | Nachweis |
|---|---|---|
| K01 | Stimmen Klassifikation, Grenze und Verantwortung? | Zweck je Datei, primärer Eigentümer, Leser, Schreiber und Einstieg |
| K02 | Wer entscheidet bei konkurrierenden Werten und Grenzen? | Prioritäten von CLI, Defaults, Chart, Umgebung und Runtime mit konkretem Gegenbeispiel |
| K03 | Welche Abhängigkeiten bestehen tatsächlich? | Importe, dynamische Registrierungen, CLI, Build, Templates, Workflows sowie externe Verträge in beide Richtungen |
| K04 | Bleibt eine einzige zuständige Implementierung? | Alte Mechanismen, parallele Logik, temporäre Lösungen, Teilmigration und heutige Notwendigkeit früherer Einschränkungen jeweils belegen |
| K05 | Ist eine Änderung lokal verständlich und erweiterbar? | Ein unabhängiger Agent findet Einstieg, Spezifikation, fachliche Regeln und Prüfweg. SOLID, KISS, YAGNI und DRY an einer konkreten Änderung abwägen. |
| K06 | Ist der Zustand konsistent und wiederherstellbar? | Grenzen von Commit, Quittierung und Wiederanlauf, Idempotenz, Duplikate und Abbruch |
| K07 | Liefert ein Fehler eine brauchbare Diagnose? | Sichere Meldung mit Soll/Ist, Wirkung, Korrelation, Zuständigkeit, Wiederholung und Beleg |
| K08 | Stimmen Isolation und Berechtigungen? | Vertrauensgrenzen, minimaler Zugriff, getrennte Daten, sichere Ausgaben und nachgewiesene Ablehnung |
| K09 | Bleiben Laufzeit und Kosten beherrschbar? | Zeitlimits, Nebenläufigkeit, Ressourcen, Aufräumen, Modellaufrufe und vermeidbare Wiederholung |
| K10 | Ist das Verhalten unabhängig prüfbar? | AC-ID, öffentlich beobachtbare Wirkung, Gegenprobe, Testdaten und unveränderte Prüfbasis über Revisionen |
| K11 | Stimmt die Übergabe über Grenzen hinweg? | Produzent und Konsument, Version, tatsächliches Ergebnis, leere oder übersprungene Pflichtprüfung und Fehlerzuordnung |
| K12 | Stimmen aktuelle Dokumentation, Prompts und Beispiele? | Befehle, Defaults und Fehlerpfade am Code prüfen. Veraltete Hinweise mit Fundstelle und Korrektur erfassen. |

Pro Kriterium PASS, FINDING, BLOCKED oder N/A mit Beleg bzw. konkreter Begründung. Keine stillen Auslassungen. Bei Legacy-Verdacht erst aktuelle Verbraucher untersuchen. Historische PRs nur für ungeklärte Entscheidungen lesen. Für eine legitime Übergangslösung Eigentümer, Frist oder messbares Entfernungskriterium und Rückweg festhalten.

**Abschlussprotokoll je Paket.** Referenz, Paket-ID, Dateipfade samt OIDs, gelesene Abschnitte, K01–K12, tatsächliche Verbraucher, technische Abhängigkeiten, Befund-IDs, Gegenproben, Restrisiken und nächste offene Frage. Für grosse Dateien den letzten Abschnitt vor einem Kontextwechsel sichern. Ein abhängiger Pfad wird durch Mitlesen nicht automatisch abgeschlossen.

**Verbindliche Entscheidungen erst nach Gegenprüfung.** KEEP, IMPROVE, REFACTOR, REPLACE, REMOVE, MISSING oder VERIFY mit Begründung. Eine ausbleibende Textsuche beweist keinen toten Code. Vor REMOVE auch Paketgrenzen, dynamische Nutzung, Rückwärtskompatibilität und Freigabe belegen. Keine Änderungen an Produkt oder Deployment im Audit.

## Verbindlich ab Phase 2.2.1 für alle Folgephasen

- Erbringe verfügbare Nachweise selbstständig in isolierten Kopien der festen Referenz. Beschaffe fehlende lokal installierbare Werkzeuge, prüfe Version und vorhandene Pins. Ein lokal fehlendes Programm allein genügt nie für BLOCKED.
- Produktcode und produktive Konfiguration unverändert lassen. Ausgaben, kontrollierte Fehler und Testdaten ausschliesslich in wegwerfbaren Arbeitskopien. Keine Live-Eingriffe. Im bestehenden Audit nur docs/audit auf dem Audit-Branch speichern.
- Historische Rekonstruktion nur mit belegter heutiger Relevanz, etwa einem aktiven Verbraucher oder einem notwendigen Rollback. Bei N/A Anlass, geprüfte Verbraucher und Grenze nennen. Unbequeme oder fehlgeschlagene Prüfungen bleiben sichtbar.
- Zu jeder Probe AC-ID, Anforderung, Eingabe, Soll, Ist, Version, Quelle und Nachweisgrenze festhalten. Bestehende IDs übernehmen, sonst eine lokale Audit-ID mit Paketbezug ausweisen. Bestandstest und zusätzliche Gegenprobe unterscheiden. Fehler als FINDING verfolgen.
- BLOCKED braucht Ursache, Auswirkung, bereits versuchte Alternativen, konkreten Auflösungsweg und Wiedereinstieg. Teilnachweise erhalten. Bei jeder Fortsetzung nachprüfen. Historische Ergebnisse über ihren Commit erhalten, aktuelle K-Werte, Register und Zähler gemeinsam aktualisieren.
