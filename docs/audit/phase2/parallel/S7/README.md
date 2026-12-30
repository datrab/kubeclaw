# S7 · Architektur und Konsistenz auf D

**Wichtigste Trennlinie.** Vor einer Verlagerung auf Jobs braucht Nova ein eindeutiges Urteil darüber, ob ein Versuch erneut gestartet werden darf. Ein fehlgeschlagener Journalzugriff kann heute einen Retry auslösen, obwohl bereits ein Ergebnis geschrieben wurde. Ein neuer Pod löst diese Unklarheit nicht. Siehe [J02–J04](architektur.md) und [L08](legacy.md). Das ist eine Priorisierung für spätere Erprobung, keine Zielentscheidung.

## Register und Geltung

| Register | Aussage |
|---|---|
| [Revisionen](revisionen.csv) und [Abdeckung](abdeckung.csv) | BASIS = Auditbasis, D = Produkt, S1–S5 = eingefrorene Köpfe. Bericht, Zeilen, Reviewcommit und Beleg-IDs je Paket |
| [Zuordnung](zuordnung.csv) | 327 eindeutige Register-IDs, darunter Q003 und Q005 aus S2. 98 mit vertiefter Zuordnung einschliesslich aller 25 P1. Einzelbeleg bedeutet keine Zusammenführung in S7, keine Aussage über Einzigartigkeit |
| [U01–U08 und D01–D06](ursachen.md) | Gemeinsame Ursachen, ähnliche Symptome mit anderen Besitzern und echte Doppelungen |
| [L01–L08](legacy.md) | Migration, verbliebene Leser, inaktive Hinweise und konkurrierende Betriebswege |
| [J01–J09](architektur.md) und [P01–P06](uebergaben.md) | Abweichende Urteile, Zuständigkeit, Wiederverwendung, Abnahmekriterien und Rückweg |
| [Offene Nachweise](nachweise.csv) und [Importkanten](importe.csv) | Kriteriumsgrenzen je Paket und begrenzte statische Strukturprüfung |

Pfade Sx/ stehen für docs/audit/phase2/parallel/Sx/ auf dem betreffenden Stand. Status- und Befundregister liegen jeweils direkt dort. Produktpfade verweisen auf D. Mehrere Bereiche hinter einem Pfad gehören zur selben Datei, der Link springt zum ersten. Die ID ist der Schlüssel zwischen den Listen. Die Einträge enthalten zuerst den Quell- und Berichtsbefund, nach dem Entscheidungswort den Vorschlag samt noch zu erbringender Gegenprobe. Keine Fremd-ID wurde umnummeriert. Q006 und Q017 sind ausschliesslich historische Hinweise aus BASIS findings.csv:7,18. Deren Abgleich steht in L03.

## Abgrenzung und Gegenproben

BASIS docs/audit/CHECKLIST.md:1–32, HANDOVER.md:1–56, phase1/10.md:1–55 mit Verweisen auf Kapitel 1–9 und phase2/delta.md:1–16 trennen Architekturgeschichte, Quellen und Laufbelege. Die Paketauswahl folgt areas.csv:4–9,16–21, packages.csv:2–741 und inventory.csv:2–3897. A09 und A21 erhalten hier kein Urteil. Mitgelesene Tests und Verbraucher anderer Gebiete bleiben bei ihren Besitzern.

**S7-AC1 · Vollständigkeit.** Aus der Basis nur A03–08 und A15–20 selektieren, nach Paket-ID mit den fünf status.json verbinden. Soll genau ein Datensatz, status und review.result beide CROSS_CHECKED, identischer Berichtstext an review.commit und Fixstand, jede Inventar-OID im Bericht. Ist 215/215, 1 237 Pfade. Pro S1–S5 jeweils 44/46/43/42/40 Pakete und 60/66/64/65/72 Befundzeilen. Textvergleich über GitHub, keine Neuausführung der 215 Pakete. Ein OID-Treffer bestätigt die Referenz, keine fachliche Eigenschaft.

**S7-AC2 · Statusnormalisierung.** In 171 Fällen criteria positionsgetreu K01–K12 auslesen, sonst das Feld blocked, bei neun S1-Berichten ohne beide Felder die expliziten Kxx BLOCKED-Zeilen. 145 Pakete mit insgesamt 355 solchen Kriterien. Leeres blocked_laut_status in abdeckung.csv kann auch ein fehlendes Feld bedeuten. Massgeblich für diesen Abgleich ist nachweise.csv mit vollständigem Objektbereich. Die letzte Spalte enthält alle Zeilen mit dem Wort BLOCKED, auch historische Erwähnungen. CROSS_CHECKED ist keine technische Freigabe. Beispiel S2/A03-P004.md und S2/status.json ab Zeile 9 mit K09 trotz Gegenprüfung. Die Quellberichte enthalten die individuellen Versuche und Wiedereinstiege.

**S7-AC3 · GitOps (U02).** In einem isolierten V8-Kontext auf D scripts/gitops-continuous.mjs:57–76,78–97 jeweils nur export entfernen und die Funktion zweimal mit dem Ergebnis des ersten Aufrufs, leerem Anfangssatz, gitops/production/config.json und Repositorywert test aufrufen. Soll Kollision abweisen. Ist zweimal kubeclaw-prism-control-access gegenüber NOVA_GATEWAY_ACCESS_DUPLICATE. Kein Sync und keine Behauptung über eine reale Kollision.

**S7-AC4 · Gewicht (U01).** D skills/prism/preferences/index.ts:85–86 als unveränderten Rechenausschnitt in V8 mit score 1, lastEvidenceAt 1970-01-01T00:00:00Z und now 0, 180 und 360 Tage in ms auswerten. Soll gemäss docs/decisions/prism.md:103–106 dreimal 1. Ist 1, 0.5, 0.25. Keine Neuberechnung persistierter Snapshots.

**S7-AC5 · Testabdeckung (D01).** In D unter skills/common/plugins/*/tests/package-boundary.test.mjs die wörtliche Folge zweier durch Komma und Leerzeichen getrennter 'src/adapter.ts' zählen. Soll null doppelte Ziele. Ist 7 von 16 Dateien. Zusätzlich zu D01 treffen artifact-store, state-store und transport-publisher jeweils Zeile 4–5. Eigene Textbeobachtung ohne zugehörige weitere Befund-ID. Daraus folgt keine Anzahl fehlerhafter Produktmodule.

**S7-AC6 · Abhängigkeitsrichtung (J04).** In D die 79 .ts-Pfade der Gebiete A06–08 und A16 auswählen. Zeilenanfänge import oder export ausser type, relativen Literalpfad bis zum nächsten Anführungszeichen übernehmen, Punktsegmente auflösen, nur exakte Ziele in dieser Auswahl behalten. Leere Zielzeilen sind Quellen ohne Treffer. Für jede der 135 Kanten Rückerreichbarkeit prüfen. Soll keine wechselseitige Laufzeitabhängigkeit. Ist genau das Paar skills/nova/core/lifecycle/remediation.ts:3,40–44 und repair-budget.ts:3,33–39 im selben Ordner. Beide Funktionen werden tatsächlich referenziert. Kein Beleg für Initialisierungsfehler. Dynamische Auflösung, Aliasse, andere Gebiete und reine Typkanten sind damit nicht umfassend geprüft. Alle S7-V8-Proben liefen im bereitgestellten Isolat ohne ausgewiesene Engine-Buildnummer.

## Wiederverwendung und offene Entscheidungen

37 Vorschläge, davon 3 KEEP, 12 IMPROVE, 15 REFACTOR, 6 VERIFY und 1 bedingtes REMOVE. Kein belastbarer Anlass für einen vollständigen REWRITE im untersuchten Ausschnitt. Die Klassen gelten je Zeile für den dort genannten Gegenstand, nicht für das ganze Paket. Die folgenden Hypothesen bleiben offen.

1. **Ausführungskosten (J01, J05–J07).** Kurzlebige Agenten könnten Leerlauf reduzieren. Bei gleicher Graphrevision und Eingabe seriellen und parallelen Betrieb vergleichen. Geplante Stufen, tatsächlich gestartete Jobs, Pods, Versuche, Wiederholungen, Startlatenz p95, CPU-Sekunden, Speichermaximum und verwaiste Ressourcen getrennt erfassen. Keine Aussage zur Ersparnis ohne Messung. Ein zusätzlicher Broker oder Scheduler ist für diesen Vergleich nicht erforderlich.
2. **Wiederaufnahme (D03, J02–J04, L08).** Vor Integration Verlust der Antwort unmittelbar vor und nach der Quittung sowie Neustart zwischen Geschwisterresultaten testen. Für jede ID genau ein erklärbarer Zustand, keine alten Fakten nach Invalidierung. Diagnose mit Run, Stage, Attempt, externer ID, Ursache oder unbekannt, Wirkung und nächstem Abgleich. Keine Rohprompts. Unklarer Ausgang sperrt einen erneuten schreibenden Versuch.
3. **Erweiterung (L01–L03, J01, J08–J09, P01).** Eine zusätzliche unabhängige Prüfrolle mit eigener Registrierung und unveränderten bestehenden Rollen erproben. Fehlender optionaler Beitrag darf den Grundlauf nicht ändern. Ein fehlender Pflichtbeleg darf niemals als erfolgreiche Abnahme gelten. Gleiche Eingaben müssen dieselben deterministischen Entscheidungen ergeben. Fachliche Ausnahmen benötigen einen getrennten Reviewbeleg.
4. **Betrieb (L05–L07, P04–P05).** Vor Entfernung Verbraucher einschliesslich dynamischer Registrierung, Builds, externer Verträge, Profile und Rücksicherung nachweisen. Ein einzelner aktiver Altleser oder nicht wiederherstellbarer Bestand stoppt die Entfernung. Kein Produkt- oder Clusterzugriff für diese Laborproben in S7.

## Zwischenzeitliche Änderungen

Beim zweiten Abruf unterschieden sich die Köpfe, aber kein einziges der 215 ausgewählten JSON-Paketobjekte vom jeweiligen Fixstand. Vergleich nur der Paketobjekte, keine Übernahme späterer Berichte. Die nachstehenden Commits dienen ausschliesslich diesem Vergleich.

- S1 17b2bac86350525dbc84f213faf952c55d2d858d
- S2 ffcf63093836874a5fe92dd26eafa8262c68af09
- S3 019a7b25c2e6256b6161cd32a76214eca87d7b4a
- S4 ef8e5c33051bd7b4f136c53cde9fce8f859e0549
- S5 d070ce5c545132cce1389ec5075bdfb86d0b27ba

S7 verändert weder die Paketstände noch die Phase. Die unabhängige Prüfung bezieht sich auf den abschliessend gemeldeten Liefercommit.
