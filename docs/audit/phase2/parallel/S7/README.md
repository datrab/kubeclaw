# S7 · Architektur und Konsistenz auf D

**Entscheidungsbedarf vor dem Umbau.** Nova benötigt eine belastbare Zuordnung zwischen Modulstand, Integrationsstand und Prüfergebnis (J10–J13). Beim Rückweg fehlt runtime-code.json in der Stagingliste (U10, AC11). Die 306 gespeicherten Rollenmanifeste sind bytegenau ihren Quittungen zugeordnet. Ältere Pfade bleiben teils aktive Quellen. Vor jeder Bereinigung sind Rückkehrziele und Abhängigkeiten je Rolle zu klären (L10–L12, AC10).

| Umfang | Pakete | Pfade | Befund-IDs | davon P1 | BLOCKED | betroffene Pakete |
|---|---:|---:|---:|---:|---:|---:|
| A03–A08 und A15–A20 | 215 | 1 237 | 327 | 25 | 355 | 145 |
| A09 | 15 | 117 | 27 | 0 | 6 | 4 |
| A21 | 123 | 553 | 62 | 6 | 107 | 53 |
| Gesamt | 353 | 1 907 | 416 | 31 | 468 | 202 |

Die Zahlen stammen aus den drei nachstehenden CSV-Registern an den jeweiligen Fixständen. Das sind Paketkriterien und Befund-IDs, keine Zahl unabhängiger Defekte. 85 der 113 zusätzlichen BLOCKED entfallen auf 42 der 102 Bundle-Pakete. Die Unterschiede zwischen Restore, lokalem Render und Kapazitätsmessung sind in [ursachen.md](ursachen.md) vor AC8 erklärt. S7 rechnet keine späteren technischen Nachprüfungen anderer Stränge ein.

## Register und Geltung

| Register | Aussage |
|---|---|
| [Revisionen](revisionen.csv) und [Abdeckung](abdeckung.csv) | BASIS = Auditbasis, D = Produkt, S1–S5 = Runde 1, R2S1–R2S5 = Runde 2. Bericht, Zeilen, Reviewcommit und Beleg-IDs je Paket |
| [Zuordnung](zuordnung.csv) | 416 eindeutige Register-IDs, darunter Q003 und Q005 aus S2. 189 mit vertiefter Zuordnung einschliesslich aller 31 P1. Einzelbeleg bedeutet keine Zusammenführung in S7, keine Aussage über Einzigartigkeit |
| [U01–U13 und D01–D10](ursachen.md) | Gemeinsame Ursachen, ähnliche Symptome mit anderen Besitzern und echte Doppelungen |
| [L01–L13](legacy.md) | Migration, verbliebene Leser, inaktive Hinweise und konkurrierende Betriebswege |
| [J01–J13](architektur.md) und [P01–P13](uebergaben.md) | Abweichende Urteile, Zuständigkeit, Wiederverwendung, Abnahmekriterien und Rückweg |
| [Offene Nachweise](nachweise.csv) und [Importkanten](importe.csv) | Kriteriumsgrenzen je Paket und begrenzte statische Strukturprüfung |

Pfade Sx/ stehen für docs/audit/phase2/parallel/Sx/ auf dem betreffenden Stand. Status- und Befundregister liegen jeweils direkt dort. Produktpfade verweisen auf D. Mehrere Bereiche hinter einem Pfad gehören zur selben Datei, vorhandene Links springen zum ersten. Die ID ist der Schlüssel zwischen den Listen. Die Einträge enthalten zuerst den Quell- und Berichtsbefund, nach dem Entscheidungswort den Vorschlag samt noch zu erbringender Gegenprobe. Keine Fremd-ID wurde umnummeriert. Q006 und Q017 sind ausschliesslich historische Hinweise aus BASIS findings.csv:7,18. Deren Abgleich steht in L03. R2Sx/ bezeichnet dasselbe Strangverzeichnis am zweiten Fixstand. A09 und A21 sind dort zu lesen. Die Spalte R2_Berichtszeile_FremdID nennt explizite andere Paket-IDs mit Fundzeile in 106 Berichten. Alle 17 verschiedenen Verweise sind in zuordnung.csv aufgelöst. Die bisherigen Quellstände bleiben erhalten. Weitere BASIS-Hinweise Q004, Q010, Q011 und Q014 stehen in docs/audit/findings.csv:5,11–12,15 und wurden über R2S1/A09-P012.md:24–32,44–58 eingeordnet, ohne sie als neue Strangbefunde zu zählen.

## Prüfbasis und Gegenproben der ersten Runde

BASIS docs/audit/CHECKLIST.md:1–32, HANDOVER.md:1–56, phase1/10.md:1–55 mit Verweisen auf Kapitel 1–9 und phase2/delta.md:1–16 trennen Architekturgeschichte, Quellen und Laufbelege. Die Paketauswahl folgt areas.csv:4–9,16–21, packages.csv:2–741 und inventory.csv:2–3897. A09 und A21 folgten in Runde 2. Mitgelesene Tests und Verbraucher anderer Gebiete bleiben bei ihren Besitzern.

**S7-AC1 · Vollständigkeit.** Aus der Basis nur A03–08 und A15–20 selektieren, nach Paket-ID mit den fünf status.json verbinden. Soll genau ein Datensatz, status und review.result beide CROSS_CHECKED, identischer Berichtstext an review.commit und Fixstand, jede Inventar-OID im Bericht. Ist 215/215, 1 237 Pfade. Pro S1–S5 jeweils 44/46/43/42/40 Pakete und 60/66/64/65/72 Befundzeilen. Textvergleich über GitHub, keine Neuausführung der 215 Pakete. Ein OID-Treffer bestätigt die Referenz, keine fachliche Eigenschaft.

**S7-AC2 · Statusnormalisierung.** In 171 Fällen criteria positionsgetreu K01–K12 auslesen, sonst das Feld blocked, bei neun S1-Berichten ohne beide Felder die expliziten Kxx BLOCKED-Zeilen. 145 Pakete mit insgesamt 355 solchen Kriterien. Leeres blocked_laut_status in abdeckung.csv kann auch ein fehlendes Feld bedeuten. Massgeblich für diesen Abgleich ist nachweise.csv mit vollständigem Objektbereich. Die letzte Spalte enthält alle Zeilen mit dem Wort BLOCKED, auch historische Erwähnungen. CROSS_CHECKED ist keine technische Freigabe. Beispiel S2/A03-P004.md und S2/status.json ab Zeile 9 mit K09 trotz Gegenprüfung. Die Quellberichte enthalten die individuellen Versuche und Wiedereinstiege.

**S7-AC3 · GitOps (U02).** In einem isolierten V8-Kontext auf D scripts/gitops-continuous.mjs:57–76,78–97 jeweils nur export entfernen und die Funktion zweimal mit dem Ergebnis des ersten Aufrufs, leerem Anfangssatz, gitops/production/config.json und Repositorywert test aufrufen. Soll Kollision abweisen. Ist zweimal kubeclaw-prism-control-access gegenüber NOVA_GATEWAY_ACCESS_DUPLICATE. Kein Sync und keine Behauptung über eine reale Kollision.

**S7-AC4 · Gewicht (U01).** D skills/prism/preferences/index.ts:85–86 als unveränderten Rechenausschnitt in V8 mit score 1, lastEvidenceAt 1970-01-01T00:00:00Z und now 0, 180 und 360 Tage in ms auswerten. Soll gemäss docs/decisions/prism.md:103–106 dreimal 1. Ist 1, 0.5, 0.25. Keine Neuberechnung persistierter Snapshots.

**S7-AC5 · Testabdeckung (D01).** In D unter skills/common/plugins/*/tests/package-boundary.test.mjs die wörtliche Folge zweier durch Komma und Leerzeichen getrennter 'src/adapter.ts' zählen. Soll null doppelte Ziele. Ist 7 von 16 Dateien. Zusätzlich zu D01 treffen artifact-store, state-store und transport-publisher jeweils Zeile 4–5. Eigene Textbeobachtung ohne zugehörige weitere Befund-ID. Daraus folgt keine Anzahl fehlerhafter Produktmodule.

**S7-AC6 · Abhängigkeitsrichtung (J04).** In D die 79 .ts-Pfade der Gebiete A06–08 und A16 auswählen. Zeilenanfänge import oder export ausser type, relativen Literalpfad bis zum nächsten Anführungszeichen übernehmen, Punktsegmente auflösen, nur exakte Ziele in dieser Auswahl behalten. Leere Zielzeilen sind Quellen ohne Treffer. Für jede der 135 Kanten Rückerreichbarkeit prüfen. Soll keine wechselseitige Laufzeitabhängigkeit. Ist genau das Paar skills/nova/core/lifecycle/remediation.ts:3,40–44 und repair-budget.ts:3,33–39 im selben Ordner. Beide Funktionen werden tatsächlich referenziert. Kein Beleg für Initialisierungsfehler. Dynamische Auflösung, Aliasse, andere Gebiete und reine Typkanten sind damit nicht umfassend geprüft. Alle S7-V8-Proben liefen im bereitgestellten Isolat ohne ausgewiesene Engine-Buildnummer.

## Erweiterung der zweiten Runde

BASIS docs/audit/areas.csv:10,22 und packages.csv gemäss Spalte Basis_packages_Zeile. Je R2S1–R2S5 kamen 28/28/28/27/27 Pakete hinzu. Die 138 Einträge tragen jeweils CROSS_CHECKED in status und review.result. evidence_commit stimmt mit review.commit überein. Alle 138 Berichtstexte stimmten mit der jeweiligen Reviewfassung überein, alle 670 Basis-OIDs waren enthalten. Die 215 älteren Paketobjekte stimmen zwischen beiden Fixständen überein. Widersprüchliche Bewertungen bleiben bei ihren ursprünglichen Besitzern.

Für 110 neue Pakete wurde criteria ausgewertet, für 28 Berichte von R2S1 die Kxx-BLOCKED-Zeilen einschliesslich Tabellenformat. Neue Belege sind AC7 in [architektur.md](architektur.md), AC8, AC9 und AC11 in [ursachen.md](ursachen.md) sowie AC10 in [legacy.md](legacy.md). Die Importliste umfasst nun 223 Dateien mit 275 erfassten Kanten. Der Teilgraph der bisherigen 79 Dateien umfasst weiterhin 135 Kanten.

**Abschlussabgleich.** R2S3–R2S5 unverändert. S1 wechselte bis zum Kontrollabruf auf bf0c5d9805c8a8396517de6a4fb358690e7f08a7, S2 auf 20d28839ef64f9cb3b343143be6f2a8280f3d5be. Die 72 bzw. 74 berücksichtigten Paketobjekte und 74 bzw. 81 Befundzeilen blieben in diesen beiden Strängen identisch. Keine späteren Gebiete übernommen. Die unabhängigen Urteile stehen in [schlussurteil.md](schlussurteil.md).

## Wiederverwendung und offene Entscheidungen

62 nummerierte Empfehlungen (37 bisherige und 25 zusätzliche). 6 KEEP, 22 IMPROVE, 24 REFACTOR, 8 VERIFY und 2 bedingte REMOVE. AC7 und AC9 enthalten untergeordnete Massnahmen zu J10 und L10. Kein REWRITE empfohlen. Bei den untersuchten Problemen lassen sich die unzureichenden Übergaben einzeln abgrenzen, während Graphpin, Leser für Altstände und Quittungen weiterhin gebraucht werden. Der Nachweis, dass ein Gesamtneubau diese Garantien einfacher erhält, fehlt. Keine dieser Empfehlungen ist eine Freigabe. Die folgenden Hypothesen bleiben offen.

1. **Ausführungskosten (J01, J05–J07).** Kurzlebige Agenten könnten Leerlauf reduzieren. Bei gleicher Graphrevision und Eingabe seriellen und parallelen Betrieb vergleichen. Geplante Stufen, tatsächlich gestartete Jobs, Pods, Versuche, Wiederholungen, Startlatenz p95, CPU-Sekunden, Speichermaximum und verwaiste Ressourcen getrennt erfassen. Keine Aussage zur Ersparnis ohne Messung. Ein zusätzlicher Broker oder Scheduler ist für diesen Vergleich nicht erforderlich.
2. **Wiederaufnahme (D03, J02–J04, L08).** Vor Integration Verlust der Antwort unmittelbar vor und nach der Quittung sowie Neustart zwischen Geschwisterresultaten testen. Für jede ID genau ein erklärbarer Zustand, keine alten Fakten nach Invalidierung. Diagnose mit Run, Stage, Attempt, externer ID, Ursache oder unbekannt, Wirkung und nächstem Abgleich. Keine Rohprompts. Unklarer Ausgang sperrt einen erneuten schreibenden Versuch.
3. **Erweiterung (L01–L03, J01, J08–J09, P01).** Eine zusätzliche unabhängige Prüfrolle mit eigener Registrierung und unveränderten bestehenden Rollen erproben. Fehlender optionaler Beitrag darf den Grundlauf nicht ändern. Ein fehlender Pflichtbeleg darf niemals als erfolgreiche Abnahme gelten. Gleiche Eingaben müssen dieselben deterministischen Entscheidungen ergeben. Fachliche Ausnahmen benötigen einen getrennten Reviewbeleg.
4. **Betrieb (L05–L07, P04–P05).** Vor Entfernung Verbraucher einschliesslich dynamischer Registrierung, Builds, externer Verträge, Profile und Rücksicherung nachweisen. Ein einzelner aktiver Altleser oder nicht wiederherstellbarer Bestand stoppt die Entfernung. Kein Produkt- oder Clusterzugriff für diese Laborproben in S7.

## Historischer Kontrollabruf der ersten Runde

Beim zweiten Abruf unterschieden sich die Köpfe, aber kein einziges der 215 ausgewählten JSON-Paketobjekte vom jeweiligen Fixstand. Vergleich nur der Paketobjekte, keine Übernahme späterer Berichte. Die nachstehenden Commits dienen ausschliesslich diesem Vergleich.

- S1 17b2bac86350525dbc84f213faf952c55d2d858d
- S2 ffcf63093836874a5fe92dd26eafa8262c68af09
- S3 019a7b25c2e6256b6161cd32a76214eca87d7b4a
- S4 ef8e5c33051bd7b4f136c53cde9fce8f859e0549
- S5 d070ce5c545132cce1389ec5075bdfb86d0b27ba

S7 verändert weder die Paketstände noch die Phase. Die unabhängige Prüfung bezieht sich auf den abschliessend gemeldeten Liefercommit.
