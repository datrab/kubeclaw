# Übergabe · KubeClaw

Zuerst progress.json lesen. Bis phase1_review die unabhängige Abnahme bestätigt, ist nur die Endprüfung mit der Bearbeitung etwaiger Beanstandungen offen. Anschliessend beginnt Phase 2 ausschliesslich nach Auftrag. Keine Produktänderung, keine Live-Starts, keine fremde Arbeitskopie verändern. Nur docs/audit auf audit/phase-0-fc0d0764 fortschreiben.

## Arbeitsstand

* A = fc0d0764abbb6a3d0111676a28ee55eec8b1727d. Unveränderte Basis für inventory.csv, packages.csv, areas.csv und die obersten Grundzähler in progress.json. Die vor Phase 1 erfassten 13 Hypothesen und 39 Vorgänge stehen am Audit-Commit 1775ad05aea7629711e8eb9780487a9b55d7e500 im Original.
* B = d976190188b6b0f7e04af690658f39ab149ceae2. Vollständiger Architekturstand aller zehn Kapitel. Siehe [Übersicht](README.md). Die unabhängigen Abschnittskontrollen wurden eingearbeitet. B umfasst 3883 Pfade, 181249352 Bytes und 3206433 Zeilen.
* C = 9ea8f9aeeac4d3cbcb771241807f98845f69ff22. Nachtrag zur Produktion und vorgeschlagene Prüfgrundlage für Phase 2. 3887 Pfade, 182075086 Bytes, 3229158 Zeilen, 738 Pakete und 1066 geplante Einheiten. Für B nur B-Zeilen, für C zuerst B-, danach C-Zeilen aus phase1/inventory-delta.csv anhand path ersetzen bzw. hinzufügen. Modus, Typ, OID und Grösse für A, B, C gegen vollständige Bäume geprüft. Bei geänderten oder indirekt betroffenen Pfaden alte Belege als STALE behandeln, alle Inhaltsreviews bleiben OPEN. Vollständige Liste und Verbraucher in phase1/delta.md. A22-P110 hat in B 2887 Zeilen und 137073 Bytes, A22-P111 3547 und 158141. Beide bleiben STANDARD. C ergänzt A21-P121, ein BUNDLE mit vier Pfaden, 22725 Zeilen und 825734 Bytes. Nach A21-P120 und vor A22 prüfen. Die drei Renderings sind per SHA256 kontrolliert, Reproduktion aus Quellen bleibt offen.

## Nächster Review nach Freigabe

1. Remote-main nochmals gegen C mit git ls-tree -rzl und git diff --binary -M prüfen, Änderungen und indirekte Auswirkungen festhalten. Kein automatischer Wechsel der Basis.
2. A01-P001 anhand der Paketspalte filtern. Acht Root-Dateien, zuerst package.json:5–24 und :164–166 mit tsconfig.base.json, versions.json und Rollenbuild aus 1.2 abgleichen. Dann übrige Paketpfade und K01–K12 vollständig protokollieren. Lockfile separat A01-P002. Weiter nach Gebiet und Paket.
3. Für die Gegenproben Q001 bis Q017 und die Spalte remaining_check heranziehen. Besonders Q014 vor Aussage zur Abnahme beachten. Offene Fragen in progress.json sind Nachweise für spätere Reviews. Der parallele Referenzlauf bleibt eigenständig.

## Reihenfolge

| Phase | Abschluss |
|---|---|
| 0 | Vollständiger Git-Baum, klassifizierte Pfade, Pakete und Register. Inhaltliche Reviews offen. |
| 1 | Zusammenhängende Ist-Architektur mit markierten unbekannten Kanten |
| 2 | Paketweises Review gemäss areas.csv und packages.csv, beginnend mit A01-P001 |
| 3 | Querschnittsprüfung von Doppelungen, Altlasten, Datenflüssen, Konfigurationen, Dokumentation und Lücken |
| 4 | End-to-End-Pfade und Fehlerfälle einschliesslich Recovery. Laufprüfungen gesondert koordinieren. |
| 5 | Unabhängige Gegenprüfung von Befunden, Ausschlüssen und Löschkandidaten |
| 6 | Zielbild und konsolidierter, priorisierter Backlog mit Abhängigkeiten und Abnahmekriterien |
| 7 | Umbau erst nach Freigabe. Der separate Referenzlauf hat eigene Zuständigkeit. |

Phase 1 ist die gemeinsame Voraussetzung aller fachlichen Reviews. P0 bezeichnet die Datenbasis. previous und depends_on sind weitere fachliche Voraussetzungen der Prüfreihenfolge, keine berechneten Codeimporte. In Phase 2 nach Gebietsnummer und Paketnummer arbeiten. Die Dateispalten consumers und dependencies bleiben UNKNOWN, bis sie am Code nachgewiesen sind. Das ist bewusst Teil der späteren Architekturrekonstruktion.

## Zustände und Fortschritt

- INVENTORIED bedeutet erfasst. CLASSIFIED bedeutet Typ, Prüfverfahren, Gebiet und Paket zugeordnet. OPEN kennzeichnet die ausstehende fachliche Prüfung.
- IN_PROGRESS mit letzter Fundstelle und Abschnittsgrenze im Paket vermerken. REVIEWED bedeutet vollständige Inhaltsprüfung nach Katalog. CROSS_CHECKED verlangt den Abgleich beider Seiten der relevanten Verträge. VERIFIED verlangt zusätzlich die erforderlichen technischen Belege.
- BLOCKED erfordert Grund, fehlenden Nachweis und Wiedereinstieg. EXCLUDED gilt nur für eine begründete Ausnahme einer Prüfmethode. Der Pfad bleibt erhalten. STALE kennzeichnet geänderte oder indirekt betroffene Einträge.
- inventory.status hält den Erfassungsstand, inventory.review den fachlichen Fortschritt. evidence enthält Prüffragen und später belegte Referenzen. Der globale Commit gilt für das Grundinventar, die Nachträge sind separat versioniert. Bei jedem Abschluss Paketstatus, Gebiet, fachliche Zähler, offene Fragen, letzte belegte Aktion und nächsten Schritt zusammen aktualisieren. Niemals aufgrund der blossen Klassifikation hochstufen.
- Klein halten: Nur Katalog, aktuelles Paket, betroffene Schnittstellen und Referenzen laden. Grössere Abschnitte mit Start und Ende ohne Lücke protokollieren. Benachbarte kleine Pakete können in derselben Sitzung nacheinander abgeschlossen werden.

## Befunde ohne Doppelverwaltung

[Bestehende Projektvorgänge](../../scripts/docs-reader/data/open-issues.json) bleiben die verbindliche Quelle für Umsetzungsarbeit. issue-links.csv ergänzt den Schnappschuss um statische Belege und Gegenproben. Der Wert VERIFY verlangt den Abgleich. REGISTRY-TLS-001 bleibt dort geführt. Keine zweite Aufgabe anlegen.

findings.csv enthält Prüffragen des Audits. Q001–Q012 stammen aus der früheren A2/B-Stichprobe, Q013 aus der Dateiinventur. Q014–Q017 stammen aus der Architekturrekonstruktion. Der jeweilige Status gilt gemäss README. Ihre source-Spalte ist die Herkunft der Beobachtung. Prüfe am aktuellen Audit-Commit, nutze die Ankerdatei und ergänze genaue Fundstelle, Ursache, Wirkung, Dringlichkeit, KC-Bezug falls vorhanden, Abhängigkeiten und reproduzierbare Gegenprobe. S/M/L sind relative Arbeitshypothesen. Suche vor jeder Aufnahme nach vorhandenen Einträgen. Bei Übereinstimmung trage die Projekt-ID ein. Erst bestätigte, bereinigte Feststellungen gehen zur Entscheidung ins Projektregister. Schliessgründe müssen nachvollziehbar sein.

Vor einem neuen Review zuerst bestehende Verfahren wie scripts/supervise-repository-review.mjs, die Review-Plugins und scripts/plugin-system-inventory.mjs auf Eignung prüfen. Keine neue Orchestrierung erstellen. Alte Annahmen aus KubeClaw-Arbeitsplan.md und KubeClaw-A2-B-Bestandsanalyse.md gelten als Hinweise. Die 65 KC-Punkte werden in Phase 6 abgeglichen.

## Änderungen während der Prüfung

Abweichungen von main mit git diff --name-status -M zwischen dem Audit-Commit und dem aktuellen Remote-Commit erfassen. Die vollständige Pfadliste zusätzlich per git ls-tree -r -z neu vergleichen. Keine gekürzten Compare-Listen als Vollständigkeitsbeleg. Umbenennungen mit alter und neuer ID verknüpfen. Änderungen an Modus oder Inhalt, neue und entfernte Pfade, Verbraucher, generierte Ergebnisse und betroffene Tests markieren. Bei unbekannten Abhängigkeiten den Bereich zur Nachprüfung vormerken. Alte Ergebnisse bleiben historisch erhalten. Vor einem Wechsel der Referenz expliziten vollständigen Neuabgleich durchführen und alte und neue Basis protokollieren. Kein Überschreiben der laufenden Nova-Arbeitskopie nötig.

