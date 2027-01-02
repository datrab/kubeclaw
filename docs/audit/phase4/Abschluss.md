# Phase 4 · Belastbarkeit der bestehenden Pipeline

**Stand 02.01.2027 · Audit abgeschlossen, vollständiger F1-Lauf offen.** Die neun Lieferungen sind für die Gegenprüfung in Phase 5 verwendbar. Kein Nachweis einer durchgehend erfolgreichen Pipeline, keine Auslieferungsfreigabe und keine Architekturentscheidung. Der Bestand blieb unverändert.

[Gesamtprüfung](Schlusspruefung.md) · [36 Fallbilanzen](Fallbilanz.csv) · [Offene Teilprüfungen](OffeneProben.csv) · [Abgleich für Phase 5](../phase5/Querschnitt.csv)

## Was die Zahlen aussagen

| Betrachtung | Umfang | PASS | FINDING | BLOCKED |
|---|---:|---:|---:|---:|
| Fallkarten | 36 | 0 | 36 | 0 |
| Bezug zu Phase 3 | 546 | 94 | 383 | 69 |
| Zusatzaufträge | 194 | 2 | 147 | 45 |
| Einzelne Protokollzeilen | 1’555 | 600 | 636 | 319 |

Die ersten drei Zeilen verweisen auf dieselben Beobachtungen. Eine Zeile kann eine statische Prüfung, eine Teilprobe oder einen nicht erreichten Schritt beschreiben. Pro Zuordnung hat FINDING Vorrang vor BLOCKED und PASS. 35 Fälle enthalten zusätzlich offene Prüfungen, 34 enthalten positive Kontrollen. E29 allein hat keine blockierte Zeile. Bei E19 und E20 fehlt ein positives Einzelurteil. Aus den Summen lässt sich weder eine Fehlerrate noch die Zahl unabhängiger Ursachen bestimmen.

**Wo der Gesamtnachweis endet.** [T01](T01/Bericht.md) plante in E01-C02 zehn Stufen. Die CLI endete lokal mit PIPELINE_STAGE_OWNER_MISSING:kubeclaw.lint.full, ohne Ausgabedatei und vor jedem Dispatch. Der P0 Q001 aus E10 betrifft einen anderen Schritt. Dort stoppt das Standardprofil seit 05.11.2026 UTC an einer abgelaufenen Ausnahme. Beide Beobachtungen getrennt reproduzieren. Ergebnisse aus anderen Fixtures dürfen keine Lücke in F1 füllen.

## Gemeinsame Befunde und erhaltenswerte Funktionen

| Zusage | Gegenprobe und Beleggrenze | Für den Neubau unabhängig abnehmen |
|---|---|---|
| Nur belegte Pflichtarbeit gilt als erledigt | [T03 E08–10](T03/Bericht.md) erreichte in zwei lokalen Läufen je drei positive Aufrufe mit null Tests. [T04 E13](T04/Bericht.md) bestätigt die Grenze bei erwarteten Fehlschlägen. Die Prüfung doppelter Pflichttitel funktioniert. | Über die erwarteten Fall-IDs vom Empfänger zum echten Ergebnis zurückgehen. Leere Suite, erlaubter Skip, erwarteter Fehlschlag, fehlende Coverage und Infrastrukturabbruch brauchen getrennte Aussagen. |
| Wiederholung erhält eine einzige Wirkung | [T01 E02](T01/Teilproben.md) zeigt erneute Arbeit trotz vorhandener Daten. [T02 E06-Kill](T02/Bericht.md) beobachtete zwei Git-Stände bei nur einer Zusatzbuchung. Der Merge-Adapter kann bekannte Ergebnisse wiederfinden. | Vor Wiederholung Ziel, bereits vorhandenen Commit, Berechtigung und Versuch lesen. Nach verlorener Antwort genau eine fachliche Änderung und lesbare Quittung verlangen. |
| Unabhängige Arbeit kann parallel laufen | T01 C09 zeigt Parallelität im Scheduler. C04 koppelt implement-b an test-a. H2 verliert eine ungeklärte Anforderung. [T09 E28](T09/Bericht.md) trennt das Hinzufügen eines Beitrags von dessen Aktivierung. | Zwei unabhängige Module und einen gemeinsamen Nachfolger prüfen. Bei geänderter Eingabe nur betroffene Ergebnisse verwerfen. Offene Entscheidungen müssen nach Replay sichtbar bleiben. |
| Gleicher Auftrag für Forge und Buster | [T07 E26](T07/Bericht.md) und [T09 E27](T09/Bericht.md) bestätigen dieselbe Ursache. Zwei Pfade mit der ID one ergeben a und b bei Buster, nur b bei Forge. Bei eindeutigen IDs stimmen die Paare auch in anderer Reihenfolge. | Mehrdeutigkeit vor Verzweigung erkennen. Nach Änderung der Eingabe und nach einem zweiten Projekt bleiben bereits übergebene Werte stabil. |
| Besitz, Version und Lebensende sind nachweisbar | T04 E34 weist falsche Inhaltsdigests ab, akzeptiert aber eine geänderte Beobachtung und danach den alten Inhalt ohne Versionshinweis. [T05 E15](T05/Bericht.md) zeigt eine offene Reservierung trotz erneutem Lesen. E33 auf M enthält sieben PASS, einen Befund und 18 offene Prüfungen. | Gleiche Beobachtung, neue Generation und verspätete Antwort unterscheiden. Ressourcenbindung und vollständiges Ende nur am zuständigen Host oder anhand zusammengehöriger Belege bestätigen. |
| Daten bleiben bis zur bestätigten Übernahme lesbar | T05 E18 bestätigt im lokalen Replay die wiederholbare Quittung. Ohne ACK konnte der Erstimport bereits an Tag 2 scheitern. Teilweise Bereinigung ergab HTTP 400. T07 E17 erreichte trotz fehlendem Objekt einen positiven SQL-Smoke. | Bei Fristablauf und Wiederherstellung alle aktiven Referenzen vom Leser bis zu den Bytes prüfen. Unvollständige Sicherungen und fehlende Importbelege separat ausweisen. |
| Das ausgelieferte Release entspricht der Auswahl | [T06 E25-B02](T06/Bericht.md) bestätigt einen gemeinsamen Fehler für drei Rollbackbefunde. Neun Pfade geplant, acht benannt, sieben geändert. Der lokale Check verwirft das fehlende Code-Receipt. Das belegt keine fehlerhafte Live-Auslieferung. | Plan, Index und Commit auf dieselbe Auswahl prüfen. Für E24 bleibt die Kette aus Freigabe, angewandter Revision, Pod-Identität und Antwort offen. |
| Ein Agent kann die ursprüngliche Entscheidung erklären | [T08 E30–32](T08/Bericht.md) rekonstruiert den technischen Lauf. Die ursprüngliche Eingabe benötigt einen eigenen Versionsbezug. T09 E22 bestätigt die Bytegrenze der Serialisierung, lässt die echte Zustellung an die Rolle offen. | Von der Anzeige über Run, Versuch, Ergebnis und Wiederaufnahme zum ursprünglichen Auftrag zurückgehen. Fehlende Herkunft und unvollständige Ereignismengen ausdrücklich anzeigen. |

## Auftrag an die Gegenprüfung

1. Den einzigen P0 und alle 86 P1 haben die Sessions als FINDING verdichtet. Bei 14 davon bleiben Teilprüfungen offen. Die sechs REMOVE und zwei REWRITE haben ebenfalls Befunde. Aus keinem davon folgt eine Freigabe zum Entfernen oder Ersetzen.
2. Alle 32 priorisierten S6-Fragen enthalten offene Anteile. 26 sind insgesamt BLOCKED. Die sechs mit FINDING sind A09-P012/K09, A08-P003/K08, A07-P005/K08, A13-P015/K06, A22-P069/K08 und A16-P003/K09. A01-P001/K08 bleibt separat blockiert. Keine automatische Änderung der 530 Restfragen aus Phase 2.
3. Im [Querschnitt](../phase5/Querschnitt.csv) zuerst Abweichung gleich ja, danach Offene_Teilurteile grösser null prüfen. Gleiche Quellen dürfen zusammen ausgewertet werden, wenn auch Empfänger, Version, Operation und Wirkung übereinstimmen. Die Fall-ID zusammen mit der Session und Varianten-ID verwenden.
4. Nur fehlende Nachweise anfordern, die eine konkrete Übernahmeentscheidung ändern. Zuerst vorhandene bereinigte Belegpaare auswerten. Für abgelöste Ausführungswege kann ein offener Punkt als Anforderung an den Neubau bestehen bleiben. Kein Live-Auftrag und keine Reparatur am Altbestand.
