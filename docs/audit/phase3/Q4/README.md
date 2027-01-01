# Q4 · Konfiguration und Auslieferung

**Die ausgewählten Manifeste sind rekonstruierbar. Der Rückweg ist fehlerhaft.** Beim isolierten Rückwechsel M → D fehlt im Commit das Code-Receipt. Erst die zusätzliche Aufnahme von `releases/runtime-code.json` stellt im Versuch die Konsistenz wieder her. Auch ein konsistenter Git-Stand lässt offen, welche Revision Argo angewandt hat und welcher Prozess die Anfrage beantwortet hat. Für DELIVERY-E2E-001 bleibt dieser Nachweis erforderlich.

[Grundlage und feste Revisionen](Start.md) · [Unabhängige Gegenproben](Gegenpruefung.md) · [Folgeprüfungen](Folgepruefungen.csv). Für den Abschluss gilt das separate Schlussurteil der QA. Keine Betriebs-, Lösch- oder Folgephasenfreigabe.

## Was bewertet wurde

| Stand | Übergaben | PASS | FINDING | BLOCKED |
|---|---:|---:|---:|---:|
| D · ffe5d1e2 | 68 | 17 | 47 | 4 |
| M · 09a8fe8d separat | 8 | 6 | 1 | 1 |
| Gesamt | 76 | 23 | 48 | 5 |

Die 48 Bewertungen können gemeinsame Ursachen haben und bestehende Befunde bestätigen. Die 912 Einzelurteile K01–K12 umfassen 586 PASS, 204 FINDING, 76 BLOCKED und 46 N/A. Ein bestandener Teilvertrag hebt offene Kriterien anderer Grenzen nicht auf.

| Nachweis | Einzelnachweise mit AC-ID, Endpunkten, Gegenprobe und Grenzen |
|---|---|
| [Version, Locks und Build](B.md) | [B01–14](B.json) und [Buildmatrix](Bmatrix.json) |
| [Freigabe, GitOps und Rückweg](G.md) | [G01–25](G.json), [G26–34](Leser.json), [G35–42](Grenzen.json), [G43–46](Nachpruefung.json), [lokale Versuche](Proben.md) |
| [Rollen, Helm und Jobs](R.md) | [R01–16](R.json) |

B14, G25, G34 und R08–12 beziehen sich auf M. [Main.csv](Main.csv) ordnet alle 29 Änderungen und zehn neuen Pfade einzeln zu. Neue M-Pfade haben kein D-Paket. Lokale Q4-Kürzel dienen der Belegsuche. Leere Befundbezüge bedeuten fehlende direkte Zuordnung. Es gibt keine zentrale Umwertung.

## Herleitung der Sollmenge

Vorwärts von Konfigurationsschreibern, Versionsvorgaben, Workflowfiltern und Releaseauswahl zu den Projektionen. Unabhängig rückwärts von Docker-Anweisungen, importierten Helfern, Paket- und Plugin-Einstiegen, Argo-Pfaden, Pod-Feldern und tatsächlichen Lesern zu den Eingaben. Auch Tests, historische Exporte und Dokumentationsverbraucher wurden einbezogen. Für Phase 1 insbesondere Kapitel 8 und 10 sowie das Releaseinventar mit D und dem Delta aus Phase 2 abgleichen. Eine Plugin-Deklaration allein belegt keine Aktivierung.

- [Pakete](Pakete.csv) enthält alle 740 Pakete aus 24 Gebieten. Alle 195 Einstiegspakete und 465 weitere haben Bezug. Darunter sind 194 Endpunkt- oder Matrixbezüge, 139 Packaging-Bezüge, 179 Test- oder Dokumentationsbezüge und 148 weitere Kontextbezüge. Kontext bedeutet keine erneute Vollprüfung jedes Paketkriteriums. Die 80 einzeln begründeten Abgrenzungen entfallen auf A02 (2), A22 (48), A23 (21) und A24 (9). Daraus folgt keine Aussage über tote Funktionen.
- [Rollen](Rollen.csv) führt die offiziellen Filter für zehn Images, drei Bundles, Nova-Vorbereitung und Deployment auf den 3’896 D-Pfaden mit der separat rekonstruierten Dateiauswahl des Builders zusammen. 1’799 Pfade in der Vereinigung, 1’617 mit Image-, 1’552 mit Bundle- und 1’798 mit Deployment-Treffer. Alle 1’218 ausgewählten Quellpfade sind je Rolle erfasst. 446 Pfade treffen mindestens eine Rolle nur im Vorwärtsfilter, darunter 197 Vorbereitungspfade, 238 Testpfade und elf weitere Eingaben. Rollen können sich überschneiden. Der Vergleich erfasst weder installierte Module noch den endgültigen Imageinhalt.
- Die 118 angenommenen Änderungen, 530 BLOCKED, 238 N/A und 137 Empfehlungen bleiben über Paket und Kriterium an Phase 2 gebunden. Von 1’147 IDs stehen 1’145 in Kriterienbezügen. Q010 und Q011 bleiben über A09-P012 als Import- und Wiederanlaufkontext erhalten. [Entscheidungsgrenzen](Entscheidungsgrenzen.csv) trennt einen P0, 86 P1, 32 S6-Prioritäten, sechs bedingte Entfernungen und 39 Vorgänge. `direct` verweist auf Belege, `interface` benennt den thematischen Übergabepunkt. Offene Fragen über Paket und Kriterium in [Restfragen](../../phase2/Restfragen.csv) nachlesen. Keine Ausführungsberechtigung aus einem benachbarten Vertrag ableiten.

## Gesicherte Ergebnisse und ihre Grenzen

1. **Build.** Zwölf Produktrezepte, zwölf npm-Locks und 17 Go-Module sind in der Matrix aufgeschlüsselt. Die nginx-Fixture A22-P114 ist separat zu behandeln. 82 Projektionen und 27 Bestandstests bestanden. Die vollständige Offline-Installation stoppte bei zustand 5.1.0. B01/B02 zeigen, dass Änderungen am importierten Abhängigkeitsplan oder an der separat eingebundenen Cgroup-Prüfung alleine den zugehörigen Neubau verfehlen können. B07 trennt Tag-Auflösung und gebundenen Digest. B11 behandelt den Zeitstempel bei der Reproduktion.
2. **Auswahl.** [Archiv](Archiv.csv) bestätigt 306 Manifest-Hashes aus 102 D-Exporten und drei weitere in M. [Auswahl](Auswahl.csv) verfolgt pro Stand zehn Image- und drei Code-Slots. Neun Images sind in den gewählten Dateien sichtbar, Ingestion ist deaktiviert. D wählt global 52357462678-1, Prism verweist auf den älteren bytegleichen Render 52265382692-1. M wählt für alle drei Anwendungen 52406064124-1. Die Herkunft je Komponente bleibt separat. G05 zeigt die Grenze eines Selbstvergleichs, G08 den reproduzierten Stagingfehler mit GITOPS_SELECTED_RECEIPT_MISMATCH.
3. **Betrieb.** G11 trennt die Tailscale-Versionen 1.102.3 und 1.106.6, G12 den erzeugten vom tatsächlich ausgewählten Registry-Mount und G13 zwei LiteLLM-Schreiber. G23 bestätigt für Q001 die Ablehnung im Dateitest ab 05.11.2026. Über HTTP-Verfügbarkeit sagt der Test nichts aus. G37 verfolgt auch die automatische Synchronisation der übergeordneten Anwendung. G43–45 zeigen Grenzen der Argumenttests, der Go-Prüfung und der Buster-Aufbewahrungsregel. Die nachgeprüften Testabweichungen G09 und G43 sind zusammen mit der unabhängigen Gegenprobe zu lesen.
4. **Rollen.** Im Release setzen sich Digests gegen Entwicklungstags durch. Ein Overlay kann ganze Listen ersetzen. Der E2E-Einstieg priorisiert AGENT_ROLE vor AGENT_NAME vor nova. Forge und Echo teilen den Nova-Endpunkt, Buster hat einen separaten Gateway-Pfad. Für Q3 bleiben Rollenvertrag, Bundle-Grenze und Zuständigkeit für gemeinsame Helfer zu klären. Q5 benötigt die wirksame Identität, die Ausführungs- und Ergebnisbelege sowie den Zustand nach Wiederanlauf.
5. **Nur M.** AX41 aktiviert Job und Preview getrennt von den Defaults. Bei verlorener Antwort nach angenommener Job-Erstellung wird der spätere Aufräumpfad in R09 nicht erreicht. Ein weiterer Aufruf erhält eine neue UUID. Der lokale Versuch belegt keinen doppelten Live-Lauf. Vor dem Rückbau des Host-Pools müssen auch Restverbraucher, DNS, Besitzerwechsel, Löschung und die Wirkung nach einem Retry geklärt sein.

## Fünf offene Gesamturteile

| Vertrag | Was die Entscheidung ermöglicht |
|---|---|
| B04 | Node-Version am ausgewählten Digest ermitteln und Import, Genehmigung und Dispatch mit Node 24/26 vergleichen. |
| R13 und R14 | Für Forge und Echo getrennt die wirksame Rollenaktivierung, Session und das Arbeitsverzeichnis am Gateway nachweisen. |
| R12 · M | CPU-Verbrauchsbudget von 900’000 ms gegen die Rate von 1’500m im Worker messen und das Aufräumen beobachten. |
| G46 | Festlegen, ob eine alleinige Änderung des Rollenprüfers automatisch verifiziert werden muss. Die Gegenprobe ändert alle drei Bundle-Digests, ohne Image- oder Deployment-Treffer. |

## Optionen für die Folgephasen

**Eine verbindliche Quelle je Regel ist möglich.** Für gemeinsam gepflegte Werkzeugversionen bietet sich versions.json mit begründeten komponentenspezifischen Ausnahmen an. Paketmanifeste definieren zulässige Bereiche, Locks deren konkrete Auflösung. Das Receipt bindet das freigegebene Artefakt, die GitOps-Auswahl den gewünschten Stand und das Standort-Overlay lokale Werte. Generierte Values und Render lassen sich daraus ableiten. Unabhängig davon sollte der Abnehmer die tatsächlich belegten Slots prüfen.

KISS und DRY sprechen für einen gemeinsamen Ableitungsweg je Regel. SOLID trennt Auswahl, Materialisierung und unabhängige Kontrolle. YAGNI spricht gegen zusätzliche Rollendeployments allein aufgrund vorhandener Schlüssel. Im Sinne von Spec Driven Development zuerst erwartete Priorität, widersprüchliche Eingabe, Diagnose und Rückweg festlegen. Danach mit denselben Fällen Betriebsaufwand, Startzeit und Ressourcenbedarf vergleichen. Keine endgültige Architekturentscheidung.

[13 Folgeaufträge](Folgepruefungen.csv) decken alle 76 Verträge ab. E01–11 für Phase 4, E12 für Phase 5, E13 für Phase 6. Zuerst ausgelieferte Identität, vollständiges Rollback und verlorene Job-Antwort isoliert nachweisen. Zum Wiedereinstieg am geprüften Branch `python3 docs/audit/phase3/Q4/pruefen.py` ausführen. Im Q4-Abgleich blieben keine fehlenden Pakete, verwaisten Übergaben, mehrfachen internen Federführungen, offenen ID-Verweise oder unbegründeten Ausschlüsse. Der bereichsübergreifende Abgleich bleibt zentral.
