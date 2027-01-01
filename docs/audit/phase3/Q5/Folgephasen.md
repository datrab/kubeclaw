# Übergabe an die Folgephasen

Die folgenden Abnahmen sind Vorschläge. Der vollständige Einzelbestand steht in [Abnahme.csv](Abnahme.csv). Arbeitspriorität der Nachweise und Schwere der Fehler bleiben getrennt.

## Phase 4 · zuerst diese Fehlerzeitpunkte

| Reihenfolge | Vorbedingung und Fehler | Nach Neustart verlangen |
|---|---|---|
| 1 · R04, R08, X04 | Gültige gepinnte Stage mit lesbarer Kontrollreferenz. Je einmal nach Append, nach Git-Commit und vor Referenzannahme unterbrechen. Zusätzlich fremden Producer liefern. | Pro Versuch ein Ende, Empfängerzustand vor Wiederholung lesen, eine Änderung. Falsche Herkunft sperrt Erfolg und nennt Run, Attempt und fehlende Bindung. |
| 2 · E02, E08, E15, E19–20 | Zwei Pflichtmeldungen, leere Fehlerbeschreibung, falscher ACK-Typ und verlorene Antwort nach Übernahme getrennt einspeisen. 20 bekannte Abschlüsse mitführen. | Keine Cursorfortschreibung ohne passende Bestätigung. Erneute Lieferung als solche erkennen, 20/20 über Generation und Digest oder explizit unvollständig. |
| 3 · W01, R03, R14, D03, B05 | Zwei Writer auf derselben geplanten Storageklasse, einen nach running pausieren. Währenddessen Geschwister scheitern lassen, Besitzer wechseln und alten Writer fortsetzen. | Altes Token vor jeder Wirkung abgewiesen, alle Kinder beendet oder als offen erfasst. Kein Cleanup fremder Ressourcen. Verbrauch und Wartezeit je tatsächlich gelaufenem Versuch. |
| 4 · C01–03, B07 | Gleiche Lease-UID und Generation. Verbindung vor und nach Status-Patch, Ingress-Anlage oder Push verlieren. Beide Objektzustände unabhängig auslesen. | Keine neue Mutation bei unbekanntem Status. Ein bestätigter Patch, passende Quittung, richtige Ablaufzeit, Route und Digest. Fremdgeneration ohne Wirkung. |
| 5 · P01–06, D01–02, O06 | Referenzbestand, frisches Ziel und getrennte Objektkopie. Vor Sicherung ein Objekt auslassen, Schema 009 verändern, beim Staging abbrechen. Versionen paarweise testen. | Nur vollständige Gruppe, alle aktiven Objekte lesbar und Digest korrekt. Negativfälle sperren Freigabe. Alte und neue Jobdaten bis zum letzten belegten Konsumenten erhalten. |
| 6 · O01–04, E26–29, X02 | Zwei Rollen und zwei Sichtbereiche. Rechte während Retry entziehen, Log rotieren, Collector unterbrechen, Modellfeld weglassen. | Privater Inhalt bleibt unsichtbar, erlaubte Rolle sieht denselben sicheren Bezug. Fehlendes Modell, unvollständiges Log, leeres Ergebnis und verlorener Trace werden unterscheidbar. |

D1 umfasst sechs, D2 achtzehn, D3 zwei, D4 zwei, D5 drei und D6 eine offene P1-Frage. [S6.csv](S6.csv) verknüpft jeden Ursprung mit der betroffenen Grenze und seinem messbaren Soll. D1 verhindert die Annahme eines allgemein sicheren Retry, D2 die Übernahme wirksamer Ausführungsrollen und Budgets, D3 die Zusage exklusiver Schreiber und sicherer Rücklesung, D4 die Freigabe gemeinsamer Rohdaten. D5 verlangt unveränderte Herkunft und gemessene Kosten paralleler Arbeit. D6 verlangt eine berechtigte und eine verweigerte Zielauswahl bei Q4. D02 ist dort nur der Bezug zum Speicherziel. Kein Q5-Test ersetzt die Installationsfreigabe. Für die anderen 498 offenen Zellen einschliesslich A01-P001/K08 gelten die individuellen Voraussetzungen, Grenzen und Wiedereinstiege in [Restfragen](../../phase2/Restfragen.csv). Die 238 N/A bleiben auf ihren ursprünglichen Anlass begrenzt.

## Phase 5 · Widersprüche und Entfernungsgrenzen

- R08 gegen nachweislich legitime Wiederverwendung desselben zertifizierten Belegs prüfen. Bei P04 den absichtlichen zweiten Restore von einer verlorenen Antwort unterscheiden. P07 benötigt eine fachliche Entscheidung über den Verfall vor einer Neuprojektion. Bei B04 sind reine Setup-Fixtures von Pflichtfällen zu unterscheiden.
- Die Quell- und Empfängerbelege zu R04/R08 sowie E17/E20 zusammen lesen. Ein positiv wiederholter Store-Test belegt weder vollständige Zustellung noch die korrekte Auswahl des Pflichtumfangs. Ein abgelehnter Fremdversuch ist getrennt von einem fehlgeschlagenen Testprozess zu werten.
- Die 306 Abgrenzungen und die einseitigen Texttreffer bleiben im Paketabgleich sichtbar. Bei einem neuen aktiven Leser die konkrete Quelle, Version und Wirkung in beide Richtungen prüfen. Insbesondere historische Receipts, alte Journalwurzeln, aktive Testfixtures und optionale Observer weder nach Imports noch nach Namen entfernen.

| Bedingtes REMOVE | Vor einer Entscheidung nachweisen |
|---|---|
| J27 | Q2/Q6 müssen für jedes alte Rezept einen aktiven gleichwertigen Negativtest oder eine entfallene Anforderung zeigen. Bis dahin bisherigen Teststand reproduzierbar halten. |
| L02 | X05 zeigt verschiedene Feldverträge. SDK, veröffentlichte Bibliothek und externe Aufträge prüfen, alte Eingaben lesbar halten. |
| L09 | Q1 prüft alte Suite und Projektgerüst am gespeicherten Graph. Wiederaufnahme einer alten Projektkopie vor Abschaltung belegen. |
| L14 | F03/F04 mit fremdem, beschädigtem und gemischtem Journal prüfen. Bisherige Wurzel bis vollständig belegter Migration erhalten. |
| L20 | Q6 kontrolliert generierte Texte gegen Feldquellen und dokumentierte Diagnose. Vorherigen Generatorstand reproduzierbar halten. |
| L27 | Q3/Q4 klären externe Nutzung und historische Wiederherstellung am gepinnten Cloud-Einstieg. Archiv mit belegter Basis als Rückweg prüfen. |

## Phase 6 · erhaltenswerte Funktionen

**Spec Driven Development.** Vor dem Ersatz die Abnahmen R04, R08, E02, E20 und P06 mit unveränderlichen Eingaben und Sollwirkung festschreiben. Die zusätzlichen Gegenproben zeigen heutige Abweichungen. Ihre grüne Testausgabe ist kein fachliches Soll.

**KISS und YAGNI.** Für ClawDeck zuerst die vorhandenen lesenden Verträge mit expliziter Sollmenge prüfen. E20 zeigt an denselben Rohdaten, wie die Aussage durch den erwarteten Umfang wechselt. Ein zusätzlicher Dienst löst diese Frage nicht. Keine neue Infrastruktur allein aufgrund der Zahl von Befunden.

**DRY und SOLID.** Die Fälligkeit in B03 und die drei erforderlichen Richtungen in P11 jeweils an einer Stelle entscheiden. Unabhängige Bindungskontrollen beim Empfänger erhalten. Bei X03 einen gemeinsamen Identitätsvergleich vor lokaler Publikation verwenden. Lebensdauer von Limitern, Token und Auftragsabbruch getrennt prüfen. R01, R03, P01 und P03 erhalten die fachlichen Garantien zu Pin, Besitzwechsel, Inhaltsprüfung und dokumentierter Wiederfreigabe. J01/J13/J21/J31 sowie J07/J19/L24/P25 sind dafür Prüfbezüge. Alle 137 S7-Vorschläge bleiben mit ihren ursprünglichen Paketbezügen erhalten.

## main getrennt von D

Remote-main beim Einstieg und vor Übergabe 09a8fe8d2d75a5148c74cba195b39fff7728d0c5. Der [geprüfte Nachlauf](../../phase2/main-delta.csv) enthält 29 Änderungen und zehn neue Pfade. Gegenprobe an diesem Pin in skills/buster/engine/test-gates/production.ts 207–210, charts/kubeclaw/values.yaml 387–388 und 573 sowie gitops/production/overlays/buster-ax41.yaml 3 und 69–70. Standard aus, AX41 wählt Job und Preview-Egress. remote-plan-service.ts 321 und 880–881 knüpft quiescent weiterhin an Cleanup und abgeschlossene Versuche. Q4 muss Job-UID, effektive Rollen, Preview-Route und Löschung zusätzlich beobachten. Die lokale D-Probe zu B03 enthält diese Auswahl nicht. Keine Umbuchung auf D.
