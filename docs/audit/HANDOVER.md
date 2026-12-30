# Übergabe · KubeClaw

Zuerst progress.json und phase2/delta.md lesen. Nur docs/audit auf audit/phase-0-fc0d0764 fortschreiben. Keine Live-Starts, Produktänderungen oder Eingriffe in fremde Arbeitskopien. D ist fest. Aktuelle Register direkt nutzen. Historische Angaben unten beschreiben den Stand am Audit-Commit 63dc54dc725dd14c4523e59a58efec4d864e0c95.

## Koordination · 30.12.2026 · Stand der verlinkten Commits

**Phase 2 · 422 von 740 Paketen (57,0 %)**. Neun zentral REVIEWED und 413 CROSS_CHECKED auf S1–S5. Seit ae155b02 sind 17 bestätigte Pakete hinzugekommen. [progress.json](progress.json) zeigt den zentral übernommenen Stand. main 09a8fe8d bleibt separat von D.

Phasen 0 und 1 abgeschlossen. Phase 2 läuft. Offen bleiben 3 Querschnitt, 4 Ende-zu-Ende und Wiederanlauf, 5 Gegenprüfung und 6 Zielbild mit priorisiertem Backlog. Phase 7 (Umbau) ist nicht freigegeben.

| Statusbeleg | Soll | Bestätigt | Gegenprüfung offen | In Arbeit | Offen | A10 | A11 | A12 | A13 | A14 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| [S1 · 4370f69c](https://github.com/datrab/kubeclaw/blob/4370f69cee6ab2cc60c94564cb58cd1fff3c3c16/docs/audit/phase2/parallel/S1/status.json) | 147 | 85 | 0 | 0 | 62 | 1/1 | 3/3 | 3/3 | 4/4 | 2/2 |
| [S2 · 6b644b6e](https://github.com/datrab/kubeclaw/blob/6b644b6e15077df8999b29751d6e81c62560f827/docs/audit/phase2/parallel/S2/status.json) | 153 | 87 | 0 | 0 | 66 | 1/1 | 4/4 | 3/3 | 3/3 | 2/2 |
| [S3 · 06ab6089](https://github.com/datrab/kubeclaw/blob/06ab608901af8ba85bdf06c1f34876acfcb7cecc/docs/audit/phase2/parallel/S3/status.json) | 152 | 81 | 0 | 0 | 71 | 1/1 | 4/4 | 3/3 | 0/4 | 2/2 |
| [S4 · 9f2a526f](https://github.com/datrab/kubeclaw/blob/9f2a526f53cba04455ff4ba2dcdb6202a7dd8ab0/docs/audit/phase2/parallel/S4/status.json) | 147 | 83 | 0 | 0 | 64 | 1/1 | 4/4 | 3/3 | 4/4 | 2/2 |
| [S5 · a4b3617e](https://github.com/datrab/kubeclaw/blob/a4b3617ea63f41e15b263af0af7fe4d7a2fc38b6/docs/audit/phase2/parallel/S5/status.json) | 132 | 77 | 3 | 0 | 52 | 1/1 | 4/4 | 3/3 | 0/3 | 2/2 |
| Gesamt | 731 | 413 | 3 | 0 | 315 | 5/5 | 19/19 | 15/15 | 11/18 | 10/10 |

**Wiedereinstieg.** A10–A14 sind zu 60 von 67 Paketen gegengeprüft. A12 ist vollständig bestätigt. S3 kann nach Aktualisierung der Vorgängerbelege A13-P008, P009, P012 und P015 bearbeiten. S5 muss die unabhängige Gegenprüfung von A13-P004, P011 und P016 abschliessen. Kein zweiter Schreiber auf einem aktiven Branch.

Alle 63 vorliegenden Berichte dieser Runde stimmen mit ihren Belegcommits überein. Die 60 bestätigten Pakete umfassen 521 Dateien und 720 Kriterien (334 PASS, 334 FINDING, 32 BLOCKED, 20 N/A). Zwei lokale Gegenproben auf D bestätigen S1-A13-P005-F01 und S2-A13-P002-F01. Bei LF=2 und LH=1 ergibt ein fehlender DA-Eintrag für die ungetroffene Zeile 100 % statt 50 %. Eine simulierte HTTP-500-Antwort besteht ohne Erwartung und scheitert bei erwartetem Status 200. Keine Live-Ausführung.

### Nächster Auftrag S1–S5

Lies den zu deiner Nummer gehörenden [Originalauftrag](https://github.com/datrab/kubeclaw/tree/0c5d2ddde4bd783cf0aba57eba541213c237a7cd/docs/audit/phase2/auftraege) vollständig. Beginne auf dem bestehenden eigenen Branch beim letzten Status. Prüfe aktuelle Vorgänger gemäss areas.csv und packages.csv. Bearbeite ausschliesslich deinen Anteil A10–A14 (zusammen 67 Pakete). A10 und A12 priorisieren, unabhängige Bestätigungen sofort sichern, A14 parallel nutzen. Erst nach bestätigtem A10 und A09 mit A11 beginnen, A13 nach A12. Danach anhalten. A22–A24 bleiben zurückgestellt. Nutze dt-labs-engineering, zwei Teilprüfer und einen unabhängigen Schlussprüfer. Tatsächliche Starts und Ausfälle melden. K01–K12 nachweisen, PASS an beobachteter Wirkung messen, KEEP und Ersatz für das Job-Zielbild begründen. Nur Auditänderungen. Keine Deployments.

**Befunde.** 573 Registerzeilen in S1–S5 (P1 55, P2 376, P3 142) inklusive vorläufiger Meldungen. Mit 38 zentralen IDs und zwei Überschneidungen (Q003, Q005) sind das 609 IDs einschliesslich Hypothesen. Gemeinsame Ursachen vor einer Fehlerzählung abgleichen.

### Zusatzprüfungen mit unterschiedlichen Bezugsständen

- [S6 · 206bb5a0](https://github.com/datrab/kubeclaw/blob/206bb5a09784b5540097198ac4278cbfc171cce4/docs/audit/phase2/parallel/S6/status.json) · PARTIAL. Runde 2 unabhängig bestätigt. Für 355 ursprünglich blockierte Kriterien aus 215 Paketen liegen 21 PASS- und acht FINDING-Vorschläge vor. 326 bleiben in 33 Gruppen offen. Runde 3 hat erste Belege, die Bilanz bleibt bis zur Prüfung vorläufig auf Stand Runde 2.
- [S7 · 38c09569](https://github.com/datrab/kubeclaw/blob/38c09569b521a1a6517f062988e5d90e1ed08fd0/docs/audit/phase2/parallel/S7/schlussurteil.md) · Runde 2 bis A09 und A21 mit offenen technischen Nachweisen angenommen. 62 Empfehlungen bei der Konsolidierung bewerten.
- [S8 · 3f80da81](https://github.com/datrab/kubeclaw/blob/3f80da81e5ca3ce3a7839e213479c75d0d1fa7b7/docs/audit/phase2/parallel/S8/R2-Schlusspruefung.md) · Runde 2 abgeschlossen. Nach dem Prüfcommit fe7df61a kam nur das Schlussprotokoll hinzu. 353 Pakete, 4’236 Originalurteile. 15 Vorschläge zur Konsolidierung einschliesslich der 13 aus Runde 1. Originalberichte unverändert.
  - S1 A21-P008 K10 PASS → FINDING vorgeschlagen. S1-A21-P008-F02 zuordnen. Der Inventartest bleibt belegt. Die Negativprobe entfernt ein bereits fehlendes Nova-Feld.
  - S1 A21-P016 K06 BLOCKED → FINDING vorgeschlagen. Staging lässt die geplante Codeauswahl aus. Wiederanlauf separat offen halten, K02 bleibt BLOCKED. Siehe [Gegenprobe R2-I-P016](https://github.com/datrab/kubeclaw/blob/3f80da81e5ca3ce3a7839e213479c75d0d1fa7b7/docs/audit/phase2/parallel/S8/R2-Gegenproben.md).
  - 113 ursprüngliche BLOCKED in A09/A21 separat von S6 behandeln. Keine technische Gesamtfreigabe.

Für S6–S8 gelten weiterhin die eigenen Branches und Unterverzeichnisse, keine Änderungen an S1–S5. Zusatzprüfungen zählen keine weiteren Pakete. A09/A21 waren nicht Teil des ursprünglichen Zusatzumfangs.

**Aktualisierung je Kontrollrunde.** In datrab/kubeclaw main, audit/phase-0-fc0d0764 und audit/p2-7c07daa1-s1 bis -s8 auf konkrete SHAs auflösen. Produktbasis D und Auftragsbasis 7c07daa1 bleiben fest. Unter docs/audit/phase2/parallel/S{Nr}/ je Branch status.json und Teilregister lesen. Jede Soll-ID einmal zählen, erneute Nachprüfung abziehen, Änderungen gegenüber dem vorherigen Stand benennen. Vor Freigabe eines Folgegebiets review.commit, evidence_commit und unveränderte Berichte gegen die Sollmenge prüfen. Die Zähler beruhen auf Registerangaben. Bei Statusupdates nur die Koordination ersetzen, frühere Stände bleiben in Git.

## Pipeline-Core · Funktionsumfang sichern und schrittweise aufbauen

**Arbeitsrichtung vom 30.12.2026.** Wir bevorzugen einen neuen Core mit gezielter Wiederverwendung geeigneter Komponenten. Nach dem Audit entscheiden wir den Umfang anhand der Befunde und der benötigten Funktionen. Phase 7 bleibt separat freizugeben. Die Agenten arbeiten vorerst über die bestehende authentifizierte OpenClaw-Umgebung. Kubernetes Jobs für Agenten sind keine Voraussetzung. Für Tests, Builds und Linting die Eignung getrennt bewerten.

### Wie wir Funktionsverluste erkennen

- **Phase 2 und 3.** Auch funktionierende Abläufe ohne Befund erfassen. Von CLI, MCP, Plugins, Prompts und automatisch ausgelösten Vorgängen bis zum beobachtbaren Ergebnis gehen. Optionale Module, deaktivierte Pfade, externe Verbraucher und bestehende Daten berücksichtigen. Code auf D belegt den Ist-Zustand. Das gewünschte Verhalten aus den Anforderungen ableiten und Widersprüche offen ausweisen.
- **Phase 4.** Je Funktion im bestehenden Audit eine Referenz auf Einstieg und Verbraucher, Sollverhalten, Abweichungen, zuständige Komponente und unabhängige Abnahmetests verknüpfen. Je nach Risiko auch Abbruch, Wiederanlauf, manuelle Freigabe, fehlende Ergebnisse und Diagnose prüfen. Bestätigte Fehler als Regressionstests mit dem korrigierten Soll erfassen.
- **Phase 5 und 6.** In beide Richtungen abgleichen. Jede Bestandsfunktion braucht eine begründete Entscheidung über Erhalt, Ersatz oder bewussten Entfall. Jede neue Komponente braucht eine Anforderung. Unbekannte Verbraucher und offene Entscheidungen sichtbar lassen. Die Prüfung aller Dateien allein belegt keine vollständige Funktionsabdeckung.

### Reihenfolge und Wechsel

Zuerst einen kleinen vollständigen Ablauf spezifizieren und erproben. Dafür Identität von Lauf und Versuch, Zustandsübergänge, verbindliches Ergebnis und Verhalten bei unklarer Speicherung festlegen. Gegenprobe mit einem bereits geschriebenen Ergebnis, dessen Bestätigung ausbleibt. Vor einem erneuten Aufruf muss der tatsächliche Stand geklärt sein.

Danach eine zweite fachlich andere Komponente über dieselben Verträge anschliessen. Prüfen, ob sie ohne neue Sonderfälle im Core auskommt. Nötige Vertragsänderungen anhand konkreter Anforderungen begründen und die bisherigen Abläufe erneut testen. Je Komponente Funktion, Integration, Diagnose und Dokumentation abschliessen.

Vor dem Wechsel muss für jede erhaltene oder ersetzte Funktion der Abnahmenachweis vorliegen. Bewusste Streichungen samt betroffenen Verbrauchern dokumentieren und bestätigen lassen. Den Umgang mit laufenden und pausierten Aufträgen, gespeicherten Daten und Rückkehr zum letzten funktionierenden Stand erproben. Erst nach bestätigtem Übergang die alten Pfade entfernen.

## Phase 6 · Eine Versionsquelle für die Pipeline-Images

**Entscheidung vom 30.12.2026.** Für alle Pipeline-Images soll eine einzige manuell gepflegte Versionsquelle genügen. Die bestehende `versions.json` und die Befehle `versions:sync` und `versions:check` erweitern. Zuständigkeit bei Build und Release. Keine zweite Versionsliste, keine Umstellung während des Audits.

**Ist-Stand.** Auf main 09a8fe8d leitet scripts/versions.mjs OPENCLAW_BASE aus openclaw.version und digest ab. docker/Dockerfile.nova übernimmt damit die Node-Laufzeit des Basisimages. docker/Dockerfile.buster-runtime nimmt BUSTER_NODE_BASE. NODE_BASE und BUSTER_NODE_BASE enthalten denselben Pin in getrennten Feldern. Die Laufzeitabfrage über Ops-MCP am 30.12.2026 ergab Nova und Prism-Agent 24.24.0, Buster-Runtime 26.15.0. Dies belegt die laufenden Versionen, nicht die Herkunft eines konkreten Image-Digests.

**Abnahme für den Umbau**

1. Pro gemeinsamem Werkzeug eine Sollversion. Basisvarianten und Digests eindeutig zuordnen. Nötige Ausnahmen mit Grund, Verbraucher und Entfernungskriterium in derselben Quelle pflegen. Mitgelieferte Laufzeiten wie Node in OpenClaw gegen die Sollversion prüfen.
2. Sämtliche Image-Builds einschliesslich geteilter Toolchains, CI-Overrides, generierter Defaults und Lockfiles nachverfolgen. Ein Versionswechsel benötigt genau eine manuelle Änderung in versions.json. Abgeleitete Dateien reproduzierbar erzeugen. Ein zweiter Sync ergibt keinen Diff.
3. Je finalem Image tatsächliche Versionen und Startfähigkeit prüfen. Abweichungen ohne bewilligte Ausnahme stoppen die Freigabe mit Image, Digest, Komponente, Soll, Ist und Korrekturhinweis. Gegenprobe mit absichtlich abweichendem Image in isolierter Umgebung.
4. Vor Festlegung der gemeinsamen Node-Version Import, Approval und Dispatch unter den Kandidaten prüfen. S3-A08-P003-F03, S4-A18-P013-F04 und S5-A08-P002-F02 zusammen abgleichen. Gleiche Ursache noch zu bestätigen. Doppelte Pins und überholte Anleitungen nach erfolgreichem Wechsel entfernen.

## AX41 · Folgeauftrag für Phase 6, Umsetzung nach separater Freigabe

Wir bereinigen den bestehenden AX41 im laufenden Bestand. ClawDeck und Kinea haben Vorrang vor einem Serverwechsel oder einer Installer-Generalprobe.

Ziel ist ein bereinigter Host, auf dem Kubernetes die verfügbare Workload-Kapazität steuert. Die bisherige manuelle Aufteilung zwischen Host-Workern und Kubernetes soll nach der Migration entfallen. Die cgroups von Betriebssystem, Kubelet und Container-Runtime bleiben erhalten.

1. Den Host-Agenten für die Verwaltung des AX41 über den bestehenden Ops-MCP einrichten. Benötigte Verwaltungsaktionen und Rechte festlegen. Als Abnahme einen Statusabruf, eine reversible Verwaltungsaktion und eine abgewiesene unzulässige Aktion über MCP prüfen. Akteur, Host, Aktion und Ergebnis müssen nachvollziehbar sein. Den Host-Agenten beim Abbau der bisherigen Pipeline-Worker erhalten.
2. Vor Änderungen die wirksamen CPU- und RAM-Grenzen, systemd-Slices, Kubelet-Reservierungen, Host-Prozesse und ihre Konfigurationsquellen erfassen. Verbraucher, aktuelle Node-Kapazität, Allocatable und Lastspitzen dokumentieren. Frühere Zahlen nicht ungeprüft übernehmen.
3. Jeden verbliebenen Host-Worker und seine Timer, Startskripte und Daten einem Verantwortlichen zuordnen. Erst nach belegtem Ersatz und abgearbeiteten Aufträgen stilllegen. Betriebssystem, Kubernetes-Dienste und notwendige Reserven für Lastspitzen berücksichtigen.
4. Nach gesichertem Rückweg obsolete Sonderlimits an der wirksamen Quelle entfernen. Zugehörige Konfigurationen, Automatisierungen, Anleitungen und Fallbacks nach erfolgreicher Migration bereinigen. Keine zweite Ressourcenverwaltung einführen.
5. Vorher und nachher Allocatable, Job-Parallelität, Wartezeiten, Speicherdruck und Stabilität der Systemdienste unter vergleichbarer Last prüfen. Nach Neustart prüfen, dass keine Altlimits zurückkehren. Bei instabilen Systemdiensten oder verlorenen Jobs auf den gesicherten Stand zurückgehen.

Dies ist ein Planungsauftrag. Während des Audits bleiben Host und Cluster unverändert.

### Nach ClawDeck, vor der Kinea-Plattform

Als Vorbereitung auf Kinea einen neuen Server automatisiert über die Infrastruktur provisionieren. Der bestehende AX41 bleibt in Betrieb. Die Provisionierung ist ein eigener Meilenstein und löst keinen Umzug aus.

### Späterer Serverwechsel · zurückgestellt

Erst wenn Kinea stabil läuft, Backups eingerichtet sind und die Wiederherstellung geprüft ist, die bisherige Umgebung parallel aufbauen und Daten sowie Funktionen prüfen. Erst nach erfolgreicher Abnahme und geklärtem Rückweg umschalten. Kein Neuaufbau des bestehenden AX41 im Rahmen der Bereinigung.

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

