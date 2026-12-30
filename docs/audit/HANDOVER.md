# Übergabe · KubeClaw

Zuerst progress.json und phase2/delta.md lesen. Nur docs/audit auf audit/phase-0-fc0d0764 fortschreiben. Keine Live-Starts, Produktänderungen oder Eingriffe in fremde Arbeitskopien. D ist fest. Aktuelle Register direkt nutzen. Historische Angaben unten beschreiben den Stand am Audit-Commit 63dc54dc725dd14c4523e59a58efec4d864e0c95.

## Koordination · 30.12.2026 · Stand der verlinkten Commits

**Phase 2 · 304 von 740 Paketen (41,1 %)**. Neun zentral REVIEWED in A01–A02 und 295 CROSS_CHECKED in S1–S5. Die Zahlen bilden den fachlichen Fortschritt ab. Technische Freigaben und offene Nachweise sind separat zu prüfen. [progress.json](progress.json) enthält den zentral übernommenen Stand.

Phasen 0 und 1 abgeschlossen. Phase 2 läuft. Offen bleiben 3 Querschnitt, 4 Ende-zu-Ende und Wiederanlauf, 5 Gegenprüfung und 6 Zielbild mit priorisiertem Backlog. Phase 7 (Umbau) ist nicht freigegeben.

| Statusbeleg | Soll | Gegengeprüft | Prüfung ausstehend | In Arbeit | Offen | A09 bestätigt | A21 bestätigt |
|---|---:|---:|---:|---:|---:|---:|---:|
| [S1 · 17b2bac8](https://github.com/datrab/kubeclaw/blob/17b2bac86350525dbc84f213faf952c55d2d858d/docs/audit/phase2/parallel/S1/status.json) | 147 | 72 | 0 | 0 | 75 | 3/3 | 25/25 |
| [S2 · ffcf6309](https://github.com/datrab/kubeclaw/blob/ffcf63093836874a5fe92dd26eafa8262c68af09/docs/audit/phase2/parallel/S2/status.json) | 153 | 61 | 6 | 7 | 79 | 2/3 | 13/25 |
| [S3 · 019a7b25](https://github.com/datrab/kubeclaw/blob/019a7b25c2e6256b6161cd32a76214eca87d7b4a/docs/audit/phase2/parallel/S3/status.json) | 152 | 47 | 24 | 0 | 81 | 1/3 | 3/25 |
| [S4 · ef8e5c33](https://github.com/datrab/kubeclaw/blob/ef8e5c33051bd7b4f136c53cde9fce8f859e0549/docs/audit/phase2/parallel/S4/status.json) | 147 | 48 | 21 | 0 | 78 | 3/3 | 3/24 |
| [S5 · d070ce5c](https://github.com/datrab/kubeclaw/blob/d070ce5c545132cce1389ec5075bdfb86d0b27ba/docs/audit/phase2/parallel/S5/status.json) | 132 | 67 | 0 | 0 | 65 | 3/3 | 24/24 |
| Gesamt | 731 | 295 | 51 | 7 | 378 | 12/15 | 68/123 |

**Nächste Übergabe.** A09 fehlen A09-P002, A09-P007, A09-P013. A21 hat 55 ausstehende Bestätigungen. Nach Prüfung der aktuellen Vorgängerbelege gemäss [areas.csv](areas.csv) und [packages.csv](packages.csv) können A10, A12 und A14 unabhängig von A21 starten, sobald A09 vollständig bestätigt ist. A11 folgt nach A10 und A09, A13 nach A12. A22 benötigt zusätzlich A21 und alle A09–A14. Danach A23 und A24 gemäss Register. Vor Wiederverwendung eines Schreibbranchs die Übergabe des bisherigen Chats abwarten.

**Befunde.** Die fünf findings.csv enthalten 414 Registerzeilen inklusive vorläufiger Urteile und Verweisen auf bestehende IDs (P0 0, P1 31, P2 269, P3 114). Vor einer Gesamtzählung gemeinsame Ursachen und Q-IDs abgleichen. Offene Einzelprüfungen bleiben auch bei bestätigtem Paket sichtbar.

**Zusatzprüfungen ohne zusätzliche Paketpunkte.** [S6 · 24849e5f](https://github.com/datrab/kubeclaw/blob/24849e5fd91d3433bd8582160580e75c29aab411/docs/audit/phase2/parallel/S6/blocked.csv) erfasst 355 ursprünglich blockierte Kriterien, [S7 · 78d3cde4](https://github.com/datrab/kubeclaw/blob/78d3cde4f58438b2c2f22205ae1b88b09c9d38e3/docs/audit/phase2/parallel/S7/abdeckung.csv) erfasst 215 Pakete für den Architekturabgleich, [S8 · 54038ae0](https://github.com/datrab/kubeclaw/blob/54038ae0c7126d7e454532b553c4c16e88cd7d42/docs/audit/phase2/parallel/S8/revisions.json) fixiert die Ausgangsstände der Qualitätsprüfung. Umfang A03–A08 und A15–A20. Ergebnisse gegen die jeweils geprüften Revisionen übernehmen. Spätere Änderungen und A09/A21 getrennt nachziehen.

**Aktualisierung je Kontrollrunde.** In datrab/kubeclaw main, audit/phase-0-fc0d0764 und audit/p2-7c07daa1-s1 bis -s8 auf konkrete SHAs auflösen. Produktbasis D und Auftragsbasis 7c07daa1 bleiben fest. Unter docs/audit/phase2/parallel/S{Nr}/ je Branch status.json und Teilregister lesen. Jede Soll-ID einmal zählen, erneute Nachprüfung abziehen, Änderungen gegenüber dem Vorstand benennen. Vor Freigabe eines Folgegebiets review.commit, evidence_commit und unveränderte Berichte gegen die Sollmenge prüfen. Die obige Momentaufnahme beruht auf Registerangaben. Hier nur diesen Abschnitt ersetzen, frühere Stände bleiben in Git.

## AX41 · Folgeauftrag für Phase 6, Umsetzung nach separater Freigabe

Wir bereinigen den bestehenden AX41 im laufenden Bestand. ClawDeck und Kinea haben Vorrang vor einem Serverwechsel oder einer Installer-Generalprobe.

Ziel ist ein bereinigter Host, auf dem Kubernetes die verfügbare Workload-Kapazität steuert. Die bisherige manuelle Aufteilung zwischen Host-Workern und Kubernetes soll nach der Migration entfallen. Die cgroups von Betriebssystem, Kubelet und Container-Runtime bleiben erhalten.

1. Den Host-Agenten für die Verwaltung des AX41 über den bestehenden Ops-MCP einrichten. Benötigte Verwaltungsaktionen und Rechte festlegen. Als Abnahme einen Statusabruf, eine reversible Verwaltungsaktion und eine abgewiesene unzulässige Aktion über MCP prüfen. Akteur, Host, Aktion und Ergebnis müssen nachvollziehbar sein. Den Host-Agenten beim Abbau der bisherigen Pipeline-Worker erhalten.
2. Vor Änderungen die wirksamen CPU- und RAM-Grenzen, systemd-Slices, Kubelet-Reservierungen, Host-Prozesse und ihre Konfigurationsquellen erfassen. Verbraucher, aktuelle Node-Kapazität, Allocatable und Lastspitzen dokumentieren. Frühere Zahlen nicht ungeprüft übernehmen.
3. Jeden verbliebenen Host-Worker und seine Timer, Startskripte und Daten einem Verantwortlichen zuordnen. Erst nach belegtem Ersatz und abgearbeiteten Aufträgen stilllegen. Betriebssystem, Kubernetes-Dienste und notwendige Reserven für Lastspitzen berücksichtigen.
4. Nach gesichertem Rückweg obsolete Sonderlimits an der wirksamen Quelle entfernen. Zugehörige Konfigurationen, Automatisierungen, Anleitungen und Fallbacks nach erfolgreicher Migration bereinigen. Keine zweite Ressourcenverwaltung einführen.
5. Vorher und nachher Allocatable, Job-Parallelität, Wartezeiten, Speicherdruck und Stabilität der Systemdienste unter vergleichbarer Last prüfen. Nach Neustart prüfen, dass keine Altlimits zurückkehren. Bei instabilen Systemdiensten oder verlorenen Jobs auf den gesicherten Stand zurückgehen.

Dies ist ein Planungsauftrag. Während des Audits bleiben Host und Cluster unverändert.

### Späterer Serverwechsel · zurückgestellt

Erst wenn die Kinea-Plattform stabil läuft, Backups eingerichtet sind und die Wiederherstellung geprüft ist, den Wechsel separat planen. Einen neuen Server automatisiert über die Infrastruktur provisionieren, die Umgebung parallel aufbauen und Daten sowie Funktionen prüfen. Erst nach erfolgreicher Abnahme und geklärtem Rückweg umschalten. Der bestehende AX41 bleibt bis dahin in Betrieb. Diese Arbeiten sind keine Voraussetzung für ClawDeck, Kinea oder die AX41-Bereinigung.

## Phase 2 · zentraler Basisstand vor der Parallelisierung

D ist der Produktcommit ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. GitHub-main beim Einstieg und vor Abschluss von A01 und A02 identisch. [Konsolidierung](phase2/delta.md) und [27 Änderungen](phase2/delta.csv) gelten zusätzlich zu den historischen Architekturbelegen. Vollständigkeit des Inventars vor dem ersten Fachreview unabhängig gegen GitHub kontrolliert. Belegverweise für Q014–017 ergänzt.

**Nachtrag 2.2.1 vom 29.12.2026.** [Technische Evidenz und Restblockade](phase2/2.2.1.md). Die [verbindlichen Regeln für alle weiteren Phasen](CHECKLIST.md) vor jeder Fortsetzung vollständig lesen. D bleibt fest. Nachlauf bis 09a8fe8d2d75a5148c74cba195b39fff7728d0c5 mit 39 Pfaden separat erfasst. Kein Wechsel der Produktbasis. Der Stand vor Nachprüfung bleibt in f943a3df03557b9a9f301a1091518e7655659e50 erhalten.

A01 und A02 sind REVIEWED mit 57 Dateien in neun Paketen. Bewertungen siehe progress.json. 38 Befunde einschliesslich 17 Ausgangshypothesen, vier Nachträge Q035–038. Keine technische Gesamtfreigabe. 39 Produktvorgänge unverändert VERIFY bis first_area. Q038 ist ein betrieblicher Nachtrag, A21 bleibt OPEN. Die 16 Kontrollpunkte der unabhängigen Schlussprüfung sind im Chat zum letzten geprüften Commit zu protokollieren.

**Historische Übergabe nach 2.2.1.** Auditspitze und Remote-main abrufen, neue Änderungen seit 09a8fe8d separat gegen D abgleichen. A01-P001 K08 bei vorliegendem bereinigtem Berechtigungsbeleg und Buildkontext nachprüfen, siehe Q038 und Q019. Danach A03-P001 auf D in Paketfolge. Für Telemetrie liegt der Bytevergleich vor. Keine erneute Vollprüfung unveränderter Pakete. Q014, Q003/005/007, Q001/002/015, Q006/017 und Q010/011 bleiben in ihren Fachgebieten. Vor einer späteren Integration Reader-Metadaten beachten.

**Planung vor Parallelisierung.** Rest 3’839 Pfade in 731 Paketen und 1’059 Einheiten. 557 STANDARD plus 359 SLICE-Einheiten zu 10–30 Minuten und 102 BUNDLE plus 41 ARTIFACT zu 3–15 Minuten ergeben rund 160–494 Stunden vor vertieften Nachtests. Modellrechnung aus Phase 0. Zwischen lokaler Berichtserstellung P001 und P006 in A02 lagen rund elf Minuten für fünf Folgepakete einschliesslich Speicherung und Kontextwechsel. Das misst weder menschliche Arbeitszeit noch künftige Laufzeit für Release-Reproduktion. Effizient waren identische OIDs, vollständige Graphen über Arborist, Hash- und Pfadvergleiche und temporäre Git-Fixtures. Beide npm-Planungen dauerten je rund eine Sekunde, erkannten ein fehlendes Workspace-Manifest allein aber nicht. Vertragssemantik, Herkunft, Zustandsfolgen und negative Kontrollen weiterhin einzeln beurteilen. Nach dem zehnten Paket Zeitprofil aktualisieren. Kein belastbarer Tokenzähler.

## Historischer Arbeitsstand A bis C

* A = fc0d0764abbb6a3d0111676a28ee55eec8b1727d. Unveränderte Basis für inventory.csv, packages.csv, areas.csv und die obersten Grundzähler in progress.json. Die vor Phase 1 erfassten 13 Hypothesen und 39 Vorgänge stehen am Audit-Commit 1775ad05aea7629711e8eb9780487a9b55d7e500 im Original.
* B = d976190188b6b0f7e04af690658f39ab149ceae2. Vollständiger Architekturstand aller zehn Kapitel. Siehe [Übersicht](README.md). Die unabhängigen Abschnittskontrollen wurden eingearbeitet. B umfasst 3883 Pfade, 181249352 Bytes und 3206433 Zeilen.
* C = 9ea8f9aeeac4d3cbcb771241807f98845f69ff22. Nachtrag zur Produktion und vorgeschlagene Prüfgrundlage für Phase 2. 3887 Pfade, 182075086 Bytes, 3229158 Zeilen, 738 Pakete und 1066 geplante Einheiten. Für B nur B-Zeilen, für C zuerst B-, danach C-Zeilen aus phase1/inventory-delta.csv anhand path ersetzen bzw. hinzufügen. Modus, Typ, OID und Grösse für A, B, C gegen vollständige Bäume geprüft. Bei geänderten oder indirekt betroffenen Pfaden alte Belege als STALE behandeln, alle Inhaltsreviews bleiben OPEN. Vollständige Liste und Verbraucher in phase1/delta.md. A22-P110 hat in B 2887 Zeilen und 137073 Bytes, A22-P111 3547 und 158141. Beide bleiben STANDARD. C ergänzt A21-P121, ein BUNDLE mit vier Pfaden, 22725 Zeilen und 825734 Bytes. Nach A21-P120 und vor A22 prüfen. Die drei Renderings sind per SHA256 kontrolliert, Reproduktion aus Quellen bleibt offen.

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

