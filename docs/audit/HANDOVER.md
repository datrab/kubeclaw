# Übergabe · KubeClaw

**Phase 6.1 · [Produktvision 1.0](phase6/6.1.md) bestätigt.** KubeClaw soll mit einem kleinen Kern, integrierter Telemetrie, SDK und austauschbaren Plugins kontrolliert aus eigenen Läufen lernen. In 6.2 definieren wir zuerst Anwendungsfälle für Software, Infrastruktur und Patchmanagement. Danach vergleichen wir unter anderem Pi und Kestra vor der Architekturwahl. Umsetzung und Betrieb sind nicht freigegeben.

**Phase 5 abgeschlossen · 02.01.2027.** [Erkenntnisse](phase5/Abschluss.md) · [Gesamtprüfung](phase5/Schlusspruefung.md) · [Entscheidungsfragen](phase5/Entscheidungsfragen.csv). Der Neubau soll Software und Infrastruktur unterstützen. Die Architekturwahl steht aus.

**Phase 4 abgeschlossen · 02.01.2027.** [Ergebnisse](phase4/Abschluss.md) · [Gesamtprüfung](phase4/Schlusspruefung.md) · [Offene Proben](phase4/OffeneProben.csv). Alle neun Auditlieferungen geprüft. F1 bleibt offen. Alle [neun Aufträge für Phase 5](phase5/Auftraege.md) wurden ausgewertet.

**Phase 3 zentral abgeschlossen · 02.01.2027.** [Auswertung](phase3/Abschluss.md) und [unabhängige Gesamtprüfung](phase3/Schlusspruefung.md). 740 Pakete, 531 lokale Hauptbelege, 37 blockiert.

Zuerst progress.json und phase2/delta.md lesen. Nur docs/audit auf audit/phase-0-fc0d0764 fortschreiben. Keine Live-Starts, Produktänderungen oder Eingriffe in fremde Arbeitskopien. D ist fest. Aktuelle Register direkt nutzen. Historische Angaben unten beschreiben den Stand am Audit-Commit 63dc54dc725dd14c4523e59a58efec4d864e0c95.

## Phase 5 · Abschluss vom 02.01.2027

[Unabhängige Gegenprüfung](phase5/README.md) mit [Quellindex](phase5/Pruefsoll.csv) und [Gegenproben für Entfall und Ersatz](phase5/Gegenproben.md). Zusätzlich den [Querschnitt](phase5/Querschnitt.csv) mit 776 Zuordnungen lesen. Die 51 Urteilswechsel, offene Teilurteile und positive Kontrollen getrennt prüfen. Die Lieferungen sind zentral übernommen. Keine Entscheidung über Änderungen am Bestand.

## Phase 4 · Abschluss vom 02.01.2027

[Neun Session-Aufträge](phase4/Auftraege.md) zu [36 Fallkarten](phase4/Szenarien.md) abgeschlossen. [Fallbilanz](phase4/Fallbilanz.csv) mit 1’555 Einzelurteilen. Keine Live-Starts oder Reparaturen. Keine automatische Freigabe für Phase 5.

## Phase 2 · 01.01.2027

[Ergebnisse und Grenzen](phase2/Abschluss.md) · [740 Berichte](phase2/Berichte.md) · [Urteile](phase2/Kriterien.csv) · [530 Restfragen](phase2/Restfragen.csv) · [137 Empfehlungen](phase2/Wiederverwendung.md)

**Phase 2 zentral abgeschlossen.** 118 Änderungen angenommen. 3’896 Pfade und 1’068 Einheiten. 5’064 PASS, 3’048 FINDING, 530 BLOCKED und 238 N/A. [Schritt 7 bestanden](phase2/Schlusspruefung.md). 9 Pakete REVIEWED, 731 CROSS_CHECKED, 0 VERIFIED. Keine Betriebsfreigabe. Der gesonderte Auftrag für Phase 3 wurde erteilt.

### Wiedereinstieg

Die Querschnittsprüfung auf D ist abgeschlossen. Zuerst [Konsolidierung](phase2/Abschluss.md), [137 Vorschläge](phase2/Empfehlungen.csv) und [main-Delta](phase2/main-delta.csv) lesen. Bis zur Klärung der 18 P1-Fragen zu D2 keine Ausführungs- oder Identitätsverträge übernehmen. Der bestätigte P0 Q001 betrifft das Standardprofil an D. Keine Änderung der Prüfbasis ohne vollständigen Neuabgleich.

## Historischer Arbeitsstand vor der Konsolidierung

## Koordination · 01.01.2027 · Stand der verlinkten Commits

**Phase 2 · 740 Originalberichte zentral verfügbar.** [Paketübersicht mit Belegcommits und Nachträgen](phase2/Berichte.md). Im ersten Teil der [Konsolidierung](phase2/auftraege/Abschluss.md) wurden die 29 Stränge auf Paketebene zusammengeführt. 731 neue Berichte und 15 ergänzende Belege aus den festgehaltenen Lieferständen, neun zentrale Berichte aus A01–A02 unverändert. Kein Merge von Produktcode oder konkurrierenden Teilregistern.

**Historisch, durch den Beschluss aller 118 Abweichungen abgelöst.** Die Projektion weiter unten bleibt ein Vorschlag. Die 8’880 Originalurteile sind unverändert. Die Paket- und Dateizähler in progress.json und den zentralen CSV-Dateien bilden weiterhin den früheren Registerstand ab. Die Register werden erst nach den Entscheidungen synchronisiert. Die technische Gesamtfreigabe und Phase 3 bleiben offen.

### Zentrale QA der Nachträge · 01.01.2027

| Verbindlicher Lieferstand | geprüfter Commit | Umfang |
|---|---|---|
| [S6 R7 · d7303d80](https://github.com/datrab/kubeclaw/tree/d7303d80049cc7e9626f451986a0b894d1d4f4cf/docs/audit/phase2/parallel/S6) | [a7556b0d](https://github.com/datrab/kubeclaw/commit/a7556b0d510c92f9f56f2be3cc7751a3c55538b2) | 629 technische Schlüssel |
| [S7 R5 · 2e985bcc](https://github.com/datrab/kubeclaw/tree/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7) | [0c478472](https://github.com/datrab/kubeclaw/commit/0c478472b85fe54bbacf5a8110e3b20051a9c27d) | 731 Pakete, 137 Empfehlungen |
| [S8 R5 · e0f8cce7](https://github.com/datrab/kubeclaw/tree/e0f8cce74982a46c768cb21c37cccf79cd0bfcb5/docs/audit/phase2/parallel/S8) | [8118b4b5](https://github.com/datrab/kubeclaw/commit/8118b4b5c45059d76b5c35f1aa650b139a6eeeab) | A24, S6 R6 und S7 R4 |

Grundlage [a24a6902](https://github.com/datrab/kubeclaw/blob/a24a6902f498ff9bfe798a00855d035c4ad8a8ed/docs/audit/HANDOVER.md), D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9, main 09a8fe8d2d75a5148c74cba195b39fff7728d0c5 separat. Alle drei Abschlussvergleiche zeigen ausschliesslich Status oder Schlussurteil. S8 bezog sich auf die Vorgängerrunden von S6 und S7. Die aktuellen Runden sind hier gesondert abgeglichen.

- Über 29 status.json 731 eindeutige CROSS_CHECKED mit Gegenurteil plus neun zentrale Pakete. Fehlende Kriterienvektoren aus 86 Parallelberichten, zentrale Urteile aus neun Berichten gelesen. 3’896 verschiedene Inventarpfade, 1’068 Einheiten, 8’880 Originalbewertungen. Keine vollständige Wiederholung historischer Einzeltests.
- S7 deckt alle 731 Parallelpakete mit passenden Pfadzahlen, review.commit und ursprünglichen BLOCKED-Kriterien ab. 1’090 eindeutige zugeordnete IDs inklusive Q039 im Bestand nachgewiesen. Alle 117 früheren Empfehlungen textgleich erhalten, 20 ergänzt. 24 KEEP, 48 IMPROVE, 42 REFACTOR, 2 REWRITE, 6 bedingte REMOVE und 15 VERIFY. Keine Löschfreigabe.
- S8 erhält die 30 bisherigen Vorschläge unverändert. [R5-Register](https://github.com/datrab/kubeclaw/blob/e0f8cce74982a46c768cb21c37cccf79cd0bfcb5/docs/audit/phase2/parallel/S8/R5-Register.md) beim Import berücksichtigen. 32 neue A24-IDs und sieben paketübergreifende Verweise, Q013 bei P009, externe Schrift bei P012/K03. PRISM-SPIKE-BROWSER-PATH-001 einmal entscheiden. Lokale Browserkette nachgewiesen, visuelle Qualität separat. DELIVERY-E2E-001 weiterhin offen.
- Eigene Gegenprobe AC-S8-R5-P018-REPLACE bestätigt. Node 24.24.0, D-Blobs spikes/prism/puck-adapter/src/{domain,adapter}.ts unverändert. Wie in [R5-T02](https://github.com/datrab/kubeclaw/blob/e0f8cce74982a46c768cb21c37cccf79cd0bfcb5/docs/audit/phase2/parallel/S8/R5-T02.md) bei replace mit content new ohne tone nach projectDocument → actionToOperation → applyOperation → projectDocument weiterhin tone red bei Revision 1. Explizites green ergibt green. Getrennte Ursache neben move bei P018/K06 und K11 aufnehmen und Rundlauf in P019 absichern. Kein neues K-Urteil und keine Aussage zur aktiven Studio-UI.

**Rechenweg für die spätere Übernahme.** Alle 629 S6-Ausgangswerte passen zum Original. Aus S8 zuerst die 30 Vorschläge berücksichtigen. Gemeinsame Schlüssel nur einmal zählen. S6 R7 beantwortet sechs der 21 früheren S8-Fragen mit neuer Evidenz. Bei A18-P005, A17-P001, A18-P001 und A18-P006 jeweils K08 wieder PASS im geprüften Umfang. A22-P073/K08 von N/A auf PASS und A22-P077/K09 von N/A auf FINDING. K09 und K06 bei P077 sind dieselbe Ursache S6-R5-B02. Im lokalen Repair-Test mit einmaliger Verzögerung kann ein grüner Lauf zwei Commits erzeugen. Keine Hochrechnung auf den Produktivbetrieb.

| Stand | PASS | FINDING | BLOCKED | N/A |
|---|---:|---:|---:|---:|
| Original unverändert | 4996 | 3018 | 609 | 257 |
| S8 R5 ohne S6 R7 | 5059 | 3047 | 536 | 238 |
| Projektion mit S6 R7 | 5064 | 3048 | 530 | 238 |

Die letzte Zeile hat 118 vom Original abweichende Schlüssel. 529 offene S6-Fragen (32 P1, 103 P2, 116 P3, 278 P4) plus A01-P001/K08 separat. S6-Prioritäten sind Arbeitsprioritäten. Vor Vertragsübernahme insbesondere die 18 P1 aus D2 zur Ausführung und Identität klären. Nach der Konsolidierung unabhängige Schlussprüfung am festen Commit vor Freigabe der Querschnittsprüfung.

### Vorherige Kontrollrunde · vor den drei Nachträgen

### Zentrale QA der sieben Lieferungen · 01.01.2027

| Abschlussstand | geprüfter Commit | Umfang |
|---|---|---|
| [T01 · 64e1ad0e](https://github.com/datrab/kubeclaw/tree/64e1ad0ef0ee39dc1c141992921ba6a5a3650021/docs/audit/phase2/parallel/T01) | [1857fd1e](https://github.com/datrab/kubeclaw/commit/1857fd1e8f3b8aa542afdfa4d49b5c455b240a70) | 4 Pakete |
| [T02 · b0c55836](https://github.com/datrab/kubeclaw/tree/b0c55836bd580258af3afc18598ab5665f1d7392/docs/audit/phase2/parallel/T02) | [9df0f198](https://github.com/datrab/kubeclaw/commit/9df0f198f800c7367e35e5ed711b0eb6b31eb921) | 8 Pakete |
| [T03 · fb24a243](https://github.com/datrab/kubeclaw/tree/fb24a24369928a63d80d33abcccfc8428ceced4c/docs/audit/phase2/parallel/T03) | [cd444380](https://github.com/datrab/kubeclaw/commit/cd4443806cef79f9ea47e06da4216118e89f528b) | 7 Pakete |
| [T04 · 577afd2b](https://github.com/datrab/kubeclaw/tree/577afd2bf688f2f7ed1a233ccacdeb7363f49fdc/docs/audit/phase2/parallel/T04) | [69ee93aa](https://github.com/datrab/kubeclaw/commit/69ee93aaa43325810a7f840a03a6294ce39c6272) | 2 Pakete |
| [S6 · 4e717531](https://github.com/datrab/kubeclaw/tree/4e717531bbf2f88e8560b75c6e3d901874f074ba/docs/audit/phase2/parallel/S6) | [e90aa742](https://github.com/datrab/kubeclaw/commit/e90aa7426c7f4f6805df9b88c522312116f20d2c) | 35 P1 |
| [S7 · 79b9e537](https://github.com/datrab/kubeclaw/tree/79b9e537e9e365eb7050b7c4cd8342609d7020be/docs/audit/phase2/parallel/S7) | [2763dd4a](https://github.com/datrab/kubeclaw/commit/2763dd4aede82cd21df4bf211af382387e928262) | 710 Pakete |
| [S8 · 8f165054](https://github.com/datrab/kubeclaw/tree/8f16505426be521eb5fa94f9da2a1a77c0634be0/docs/audit/phase2/parallel/S8) | [0d41cd22](https://github.com/datrab/kubeclaw/commit/0d41cd22a20779cdc61b28f5a0b667064d3bb15f) | A23, Register und Nachprüfung |

Alle sieben Schlussvergleiche enthalten nur Status oder Schlussurteil. A24 umfasst 21 eindeutige Pakete, 54 Pfade, 15’523 Textzeilen, 22 Einheiten. Alle Berichte am jeweiligen Beleg- und Gegenprüfungscommit mit der Lieferung verglichen. Inventarpfade und OIDs sowie 252 Urteile abgeglichen. 158 PASS, 93 FINDING, 1 BLOCKED, keine N/A. 32 neue IDs (22 P2, 10 P3), noch nicht importiert. Keine Wiederholung aller technischen Teamläufe. Teamstände und zentrale Prüfungen getrennt behandeln.

**AC-Z-A24-011.** T02/P011/K11 zur Umwertung auf PASS vorgeschlagen. Isolierte D-Kopie des Mobile Editors, alle neun Dateien inkl. Lock an den Git-Blobs abgeglichen. Node 24.24.0, Playwright 1.66.0. Nach ENOTCACHED im Standardcache 157 Pakete über npm ci --offline --cache ./cache --ignore-scripts --no-audit --no-fund mit Kopie des T02-Caches installiert. T03-Browserverzeichnis kopiert. Chrome for Testing 160.0.8195.19, Shell 1259. PLAYWRIGHT_BROWSERS_PATH=$PWD/pw npm run verify unverändert zweimal ausgeführt. Typprüfung und 12/12 je Lauf erfolgreich, danach Port 4180 jeweils ECONNREFUSED. Je 15 AutoFrame-Warnungen zum Stylesheet. Keine visuelle Vollabnahme. PRISM-SPIKE-BROWSER-PATH-001 gemeinsam mit T03/P015 einmal entscheiden. S8 prüft die Umwertung unabhängig.

**Gegenproben an D mit Node 24.24.0.** AC-Z-PUCK, spikes/prism/puck-adapter/src/domain.ts, applyOperation mit Revision 0 und Stack-Baum root(a(b),c). node.move für a unter c an Index 0 erhält a und b. Unter b bleibt bei Revision 1 nur c, statt die Operation abzulehnen. Bestätigt T02-A24-P018-F01. AC-Z-L25, skills/prism/pipeline-adapter/index.ts, Baseline mit sha256 und 64 Einsen, Projekt demo, zwei compact-Ziele auf a und b. Bei verschiedenen IDs erhalten toBusterPlan und toForgeAssignments für M mit allen eindeutigen IDs beide Pfade. Bei zweimal one erhält Buster a und b, Forge nur b. Lokale Adapterbeobachtungen, keine Live-Aussage.

**S6–S8.** 605 S6-Schlüssel und 35 R6-Nachweise gegen R5 verglichen. Drei neue PASS und zwei FINDING, 30 der 35 noch offen. S7 hat 710 eindeutige Paketzuordnungen und 117 Empfehlungen, alle bisherigen 85 textgleich erhalten. S8 erhält 30 frühere Vorschläge und priorisiert 21 neue Nachweisfragen, davon acht P1. Die [fünf Bezugskorrekturen](https://github.com/datrab/kubeclaw/commit/7e985bc01cec083a72ea4b47e3dd6c520ff55cf6) aus [R4-Import](https://github.com/datrab/kubeclaw/blob/8f16505426be521eb5fa94f9da2a1a77c0634be0/docs/audit/phase2/parallel/S8/R4-Import.md) sind nach Abgleich der vier Originalberichte zentral eingetragen. Keine Änderung der K-Werte. Bei Konsolidierung gemeinsame nginx-Ursache, abgegrenzte Vergleiche und separate Fristfragen berücksichtigen.

**Rechnerischer Stand.** Original A01–A24 mit 4’996 PASS, 3’018 FINDING, 609 BLOCKED, 257 N/A. Bei Annahme der bisherigen Vorschläge 541 − 5 aus S6 R6 + 1 aus A24 = 537 BLOCKED. Mit AC-Z-A24-011 wären es 536 (5’059 PASS, 3’047 FINDING, 238 N/A). Unter den offenen Nachweisen sind 30 + 8 = 38 P1-Arbeitsprioritäten. Keine automatische Buchung. Die Browser- und Restore-Grenzen sowie die ausstehenden vollständigen Quellen- und Deklarationsprüfungen bleiben sichtbar.

Schritt 2 ist inzwischen abgeschlossen. Aktueller Stand und Folgeauftrag siehe oben.

### Vorherige Kontrollstände und Quellen bis A23

Phasen 0 und 1 abgeschlossen. Phase 2 läuft. Offen bleiben 3 Querschnitt, 4 Ende-zu-Ende und Wiederanlauf, 5 Gegenprüfung und 6 Zielbild mit priorisiertem Backlog. Phase 7 (Umbau) ist nicht freigegeben.

| Statusbeleg | Soll | Bestätigt | Gegenprüfung offen | In Arbeit | Offen | A10 | A11 | A12 | A13 | A14 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| [S1 · 4370f69c](https://github.com/datrab/kubeclaw/blob/4370f69cee6ab2cc60c94564cb58cd1fff3c3c16/docs/audit/phase2/parallel/S1/status.json) | 147 | 85 | 0 | 0 | 62 | 1/1 | 3/3 | 3/3 | 4/4 | 2/2 |
| [S2 · 6b644b6e](https://github.com/datrab/kubeclaw/blob/6b644b6e15077df8999b29751d6e81c62560f827/docs/audit/phase2/parallel/S2/status.json) | 153 | 87 | 0 | 0 | 66 | 1/1 | 4/4 | 3/3 | 3/3 | 2/2 |
| [S3 · 9c66b7ef](https://github.com/datrab/kubeclaw/blob/9c66b7efaf47949de257775dee3224b9e8411854/docs/audit/phase2/parallel/S3/status.json) | 152 | 85 | 0 | 0 | 67 | 1/1 | 4/4 | 3/3 | 4/4 | 2/2 |
| [S4 · 9f2a526f](https://github.com/datrab/kubeclaw/blob/9f2a526f53cba04455ff4ba2dcdb6202a7dd8ab0/docs/audit/phase2/parallel/S4/status.json) | 147 | 83 | 0 | 0 | 64 | 1/1 | 4/4 | 3/3 | 4/4 | 2/2 |
| [S5 · 80cc714b](https://github.com/datrab/kubeclaw/blob/80cc714b450ad4f40fc7961d9dec059f6cc9b333/docs/audit/phase2/parallel/S5/status.json) | 132 | 80 | 0 | 0 | 52 | 1/1 | 4/4 | 3/3 | 3/3 | 2/2 |
| Gesamt | 731 | 420 | 0 | 0 | 311 | 5/5 | 19/19 | 15/15 | 18/18 | 10/10 |

**A10–A14 abgeschlossen.** Alle 67 Berichte stimmen mit den Belegcommits überein. 573 Dateien, 59’443 Zeilen, 804 Kriterien mit 371 PASS, 375 FINDING, 38 BLOCKED und 20 N/A. Lokale Gegenproben auf D bestätigen zusätzlich S3-A13-P009-F01 und S5-A13-P016-F03. Bei tests=1 und failures=1 mit einem erfolgreichen Detailfall meldet der JUnit-Finalizer passed. Eine echte failure im Fall führt zu failed. Der Size-Budget-Provider meldet advisory ohne Regel einen bestandenen Check. Bei drei Bytes bestehen drei erlaubte Bytes und zwei scheitern. Keine Live-Ausführung.

### Zentrale Abschlussprüfung A22 bestanden

Die [Zuteilung T01–T10](phase2/auftraege/A22.md) ist für A22 verbindlich. Bei der späteren Konsolidierung die T-Berichte und Teilregister übernehmen und die offenen A22-Platzhalter auf S1–S5 ausnehmen. Alle 205 Vorgänger bleiben unverändert.

| Stand | Pakete | Gesamturteil | geprüfter Stand |
|---|---:|---|---|
| [T01 · 5060d88c](https://github.com/datrab/kubeclaw/blob/5060d88cfb6173c56e55f4929322778ed83cd47f/docs/audit/phase2/parallel/T01/status.json) | 16/16 | CROSS_CHECKED | [978276bf](https://github.com/datrab/kubeclaw/commit/978276bf454957cec21fad005cf8e29f9364125e) |
| [T02 · a199a547](https://github.com/datrab/kubeclaw/blob/a199a547b7ac12b9827a281c43b3e72a5d987108/docs/audit/phase2/parallel/T02/status.json) | 16/16 | CROSS_CHECKED | [5ae3207b](https://github.com/datrab/kubeclaw/commit/5ae3207b629f3ffed53d41794e1c2a4a161aeb09) |
| [T03 · 82f92442](https://github.com/datrab/kubeclaw/blob/82f924426cbdc99425db01cf7295c5a0c80981e8/docs/audit/phase2/parallel/T03/status.json) | 16/16 | CROSS_CHECKED | [db9b96ec](https://github.com/datrab/kubeclaw/commit/db9b96ec73cd1343b2787b9c34fbe873e865e677) |
| [T04 · 3434e0b4](https://github.com/datrab/kubeclaw/blob/3434e0b42a6b8949f011101ebb8ad80e5d1be715/docs/audit/phase2/parallel/T04/status.json) | 15/15 | CROSS_CHECKED | [fd766f76](https://github.com/datrab/kubeclaw/commit/fd766f7638cd5312b5e96518d94edbc60a30af8f) |
| [T05 · 724bc2d4](https://github.com/datrab/kubeclaw/blob/724bc2d464c5da4543f983a2624f27f32b7ef3f5/docs/audit/phase2/parallel/T05/status.json) | 16/16 | CROSS_CHECKED | [238257fc](https://github.com/datrab/kubeclaw/commit/238257fcd78ea4d5f282ccb583a6041f7d3c3f4d) |
| [T06 · e021e2f4](https://github.com/datrab/kubeclaw/blob/e021e2f4a5ea76602c8697ad3b40b1cecd4f8e28/docs/audit/phase2/parallel/T06/status.json) | 15/15 | CROSS_CHECKED | [82915eac](https://github.com/datrab/kubeclaw/commit/82915eac4a2224a37caff7ef4a0a8e2a72d328a5) |
| [T07 · 61f61f63](https://github.com/datrab/kubeclaw/blob/61f61f63e0d92313b5f3675cf8daa67c354ad0a2/docs/audit/phase2/parallel/T07/status.json) | 16/16 | CROSS_CHECKED | [4ef27a33](https://github.com/datrab/kubeclaw/commit/4ef27a33bbefab3e296f37f11d677ba9c7bccdf8) |
| [T08 · 0f28e69f](https://github.com/datrab/kubeclaw/blob/0f28e69ff0505fb99766a6c24d2298c401bd1ca4/docs/audit/phase2/parallel/T08/status.json) | 16/16 | CROSS_CHECKED | [272444ff](https://github.com/datrab/kubeclaw/commit/272444ff2fb82511224027aa5a7e9dfad6a84ef0) |
| [T09 · 6bdd3aa3](https://github.com/datrab/kubeclaw/blob/6bdd3aa388777b0e01221fbad93e1c76ec9e49c1/docs/audit/phase2/parallel/T09/status.json) | 15/15 | CROSS_CHECKED | [646495e6](https://github.com/datrab/kubeclaw/commit/646495e61cd1244b9bab4d6d52a587407261b7d9) |
| [T10 · 80946ff4](https://github.com/datrab/kubeclaw/blob/80946ff4434aaa157401b37d50a53047f7eb1a34/docs/audit/phase2/parallel/T10/status.json) | 16/16 | CROSS_CHECKED | [d13e595f](https://github.com/datrab/kubeclaw/commit/d13e595f92651131db5ebac21b7d6c4b528ec389) |

157 eindeutige Pakete, 848 Pfade und OIDs, 106’389 Zeilen, 160 Prüfeinheiten. Berichte und Register gegen Sollbestand abgeglichen. Alle 1’884 K-Werte und BLOCKED-Listen stimmen mit den Statusdateien überein. 1’115 PASS, 589 FINDING, 99 BLOCKED, 81 N/A. 255 eindeutige Befund-IDs (19 P1, 207 P2, 29 P3). Keine Änderungen der Berichte seit den 44 referenzierten Gruppenständen. Nach den Schlussprüfungen nur Status und bei T09 zusätzlich das Schlussprotokoll. Alle zehn Branches ändern ausschliesslich eigene Auditpfade.

**Offen bleibt DELIVERY-E2E-001.** Die zehn Teilregister betreffen denselben Vorgang. T02 führt konkrete Paketverweise im Feld audit_link. Bei der Konsolidierung als einen offenen Vorgang mit allen Nachweisen erhalten. Für die tatsächliche Auslieferung fehlt die durchgängige Verbindung von Freigabe, Image-Digest und beobachteter externer Wirkung derselben Revision.

**Gesamtstand A01–A23.** 8’628 Originalbewertungen (4’838 PASS, 2’925 FINDING, 608 BLOCKED, 257 N/A). Änderungsvorschläge aus S6 und S8 separat halten. 838 Registerzeilen der Parallelteams bis A22 plus 219 aus A23 sind keine Zählung unabhängiger Ursachen.

**S8-Prüfumfang.** 253 N/A in 158 Paketen, davon 172 Urteile in A01–A21 und 81 in A22. Nach Kriterien K09 109, K06 68, K08 45, K12 14, K07 10, K02 6 und K04 1. Bei A22-P022, P037 und P077 bestätigt der Quellabgleich an D synchrone Kindprozesse ohne eigenen Timeout. Bei A09-P010/K09 zusätzlich die rekursive Dateisuche und das vollständige Einlesen pro Datei gegen den tatsächlichen Aufrufer prüfen. Keine automatische Umwertung. AC-010-B an D lokal wiederholt. In einem temporären Verzeichnis mit unverändertem tests/package-boundary.test.mjs aus skills/nova/plugins/preflight-contract liefert node für leeres src und für src/a.ts mit export const OK = 1 jeweils ok und Exit 0, bei command.execute() Exit 1. Bestätigung des bestehenden Befunds, kein zusätzlicher Fehler und keine Aussage über den Gesamtbuild.

**Prüfauftrag S8 Runde 3 (abgeschlossen).** Alle 81 N/A-Urteile aus A22 und sämtliche bisherigen N/A aus A01–A21 einzeln an D gegen CHECKLIST.md prüfen. Ziel sind null unbegründete N/A. Je Paket und Kriterium die Nichtanwendbarkeit belegen oder eine Neubewertung mit Nachweis bzw. offener Nachweisfrage vorschlagen. Bei A22-P022, P037 und P077 insbesondere K09 prüfen. Fehlende Leistungsvorgaben allein rechtfertigen kein N/A. Wirksame Fristen im aufrufenden Runner, Abbruch und Bereinigung der Kindprozesse berücksichtigen. Sollmenge, Bestätigungen und Korrekturvorschläge im bestehenden S8-Verfahren unabhängig abgleichen. Originalurteile erhalten.

**T04 · Nachkontrolle auf Nova.** Vor dem Eingriff 27 Prozesse mit den beiden temporären Testpfaden in den Argumenten. Nach autorisiertem SIGTERM an das Gateway startete Kubernetes den Container kubeclaw einmal neu. Pod Running und alle drei Container Ready, beide Begleitcontainer unverändert bei null Neustarts. Danach keine Treffer für die beiden Pfade. Die Prüfung erfasst nur Prozesse mit sichtbarem Pfadbezug.

**QA-Stichproben an D.** T01-A22-P107-F01 bestätigt in der isolierten Originalfunktion. Ein negativer Check zusammen mit leerer Fehlerliste liefert Erfolg. T04-A22-P128-F01 per SHA-256 des Loaders bestätigt. Bei T07-A22-P106-F03 bestehen alle fünf Capture-Tests, während ein geteiltes UTF-8-Zeichen sechs statt zwei Bytes ergibt. T06-A22-P091-F02 an D mit synthetischen Eingaben bestätigt. Die Visual-Baseline akzeptiert 0 erwartete und 0 gelieferte Fälle, lehnt 1/0 ab und akzeptiert 1/1. T08-A22-P094-F02 an den isolierten Originalassertionen mit echtem Prozess-Timeout bestätigt. Bei fehlender Ausgabedatei bestehen sowohl Exit 1 als auch ETIMEDOUT mit Status null. Keine vollständige Wiederholung der Teamläufe.

**Befunde.** 583 Zeilen auf S1–S5 (P1 57, P2 384, P3 142). Davon 167 in A10–A14. Befund-IDs, Kriterien und Ursachen separat zählen.

### A23 · Zentrale Abschlussprüfung bestanden

[Auftrag und Paketzuordnung](https://github.com/datrab/kubeclaw/blob/335499849f334ece2cc4fdedddeca1f32778e30e/docs/audit/phase2/auftraege/A23.md). Für A23 ausschliesslich die nachstehenden A23-Stände übernehmen. Die gleichnamigen A22-Teamverzeichnisse separat lesen. Platzhalter auf S1–S5 ausschliessen.

| Stand | Pakete | Schlussurteil am Prüfcommit | Befund-IDs |
|---|---:|---|---:|
| [T01 · cafb877e](https://github.com/datrab/kubeclaw/blob/cafb877ee95a1617ef9c8cc67986527b7c462f9e/docs/audit/phase2/parallel/T01/status.json) | 1/1 | [CROSS_CHECKED](https://github.com/datrab/kubeclaw/commit/729687ae768bfc8748d509760bb132ffcf200c7e) | 5 |
| [T02 · 27f14409](https://github.com/datrab/kubeclaw/blob/27f144092c00602f197821f1381393ad71b03da5/docs/audit/phase2/parallel/T02/status.json) | 1/1 | [CROSS_CHECKED](https://github.com/datrab/kubeclaw/commit/c5d2e8b23ee9ee538a998a13d99fed2d3a8301af) | 5 |
| [T03 · aabd19ae](https://github.com/datrab/kubeclaw/blob/aabd19ae1b7386b4074f10f9bf5ba411a7edd759/docs/audit/phase2/parallel/T03/status.json) | 12/12 | [CROSS_CHECKED](https://github.com/datrab/kubeclaw/commit/4917000bdef82360b482ab695c40b6ff768a9a99) | 18 |
| [T04 · b936cf3c](https://github.com/datrab/kubeclaw/blob/b936cf3cc938d053e946346a7cbd5b14707a878e/docs/audit/phase2/parallel/T04/status.json) | 16/16 | [CROSS_CHECKED](https://github.com/datrab/kubeclaw/commit/793b2badc3e27180f266a92995db4aaa063e174d) | 24 |
| [T05 · b0fa0c38](https://github.com/datrab/kubeclaw/blob/b0fa0c38d7735aca464b93f331ae18ac07723c28/docs/audit/phase2/parallel/T05/status.json) | 17/17 | [CROSS_CHECKED](https://github.com/datrab/kubeclaw/commit/7e7431a8685ff0509b1aca82b0d71f3c2957adab) | 25 |
| [T06 · c4e84cb0](https://github.com/datrab/kubeclaw/blob/c4e84cb0046548cd0f0521ec2ed310b3b3bc7876/docs/audit/phase2/parallel/T06/status.json) | 17/17 | [CROSS_CHECKED](https://github.com/datrab/kubeclaw/commit/658f3b484986ee215823dbc035ae13bd9de3df0a) | 28 |
| [T07 · ffb23ec3](https://github.com/datrab/kubeclaw/blob/ffb23ec30a7d58f4798481310ef5f320f9540bd7/docs/audit/phase2/parallel/T07/status.json) | 18/18 | [CROSS_CHECKED](https://github.com/datrab/kubeclaw/commit/b93ae4eabec79d2e382634d04aa8c8ae0e5f857a) | 27 |
| [T08 · eb1a3cb1](https://github.com/datrab/kubeclaw/blob/eb1a3cb1daf091c195c2eaaf9ef84da32dcaa65b/docs/audit/phase2/parallel/T08/status.json) | 17/17 | [CROSS_CHECKED](https://github.com/datrab/kubeclaw/commit/ac58adb2277e8108fe851e8f6ec609605f8bf267) | 16 |
| [T09 · 270d6700](https://github.com/datrab/kubeclaw/blob/270d670089a5635299f8abbae214f6e33755a692/docs/audit/phase2/parallel/T09/status.json) | 17/17 | [CROSS_CHECKED](https://github.com/datrab/kubeclaw/commit/646f6ebaf49d832ed2851960cada262b040d89d7) | 38 |
| [T10 · d3dfa7e4](https://github.com/datrab/kubeclaw/blob/d3dfa7e4ffbf418bdc127cd8351ee93521b5e65d/docs/audit/phase2/parallel/T10/status.json) | 17/17 | [CROSS_CHECKED](https://github.com/datrab/kubeclaw/commit/867a14f44bf8ee97cd39e594e8b9677f156d5f93) | 33 |

**Prüfumfang.** 133 eindeutige Pakete, 457 Pfade und Inventar-OIDs, 602’851 Zeilen, 447 geplante Einheiten. 1’596 K-Urteile und Blockadelisten gegen die Berichte geprüft (896 PASS, 694 FINDING, 2 BLOCKED, 4 N/A). Seit den 38 Gruppenbelegen keine Änderung der zugehörigen Berichte, seit den zehn Schlussurteilen nur Status. Änderungen ausschliesslich in den eigenen Teamverzeichnissen. Die grossen Bereiche P041, P121, P098 sind mit 110, 68 und 32 Einheiten dokumentiert. Formale Vollprüfung und fachliche Stichproben, keine vollständige Wiederholung der technischen Läufe.

**Kritische Belege an D.** T05 P029, P051 und P064 betreffen den Umfang der PVC-Bereinigung und Exit 0 bei Abbruch, die konfigurierbare Aufbewahrung ohne Bestätigung sowie veraltete Angaben zur Wiederherstellung. In der isolierten Originalentscheidung aus run-retention.ts ohne Receipt ist die Löschung bei retain_days=2 ab Tag 2 fällig, im Standard ab Tag 14. Keine Daten gelöscht. Quellvergleich bestätigt die minütliche Sammlung, die Ablehnung des alten Journals beim Normalstart und die namespaceweite PVC-Auswahl. Keine Live-Probe. T02 unterscheidet bei agentRole korrekt die erneute lokale Bindung in der zweiten Helm-Hilfsfunktion.

**Register übernommen.** [Nachprüfung A01–A23](phase2/2.23.1.md) und [1’094 eindeutige IDs](findings.csv) einschliesslich Q039. Kein erneutes Anhängen der Teilregister. Beim Import der Berichte die ursprünglichen K-Werte behalten und Änderungen separat entscheiden. Die zentralen Paketzähler in progress.json sind noch auf A01–A02 begrenzt.

Die damalige A24-Pause wurde durch die Einzelaufträge aufgehoben. Aktueller Stand siehe zentrale QA oben.

### Zusatzprüfungen mit unterschiedlichen Bezugsständen

- [S6 · f3767543](https://github.com/datrab/kubeclaw/blob/f376754355866677ece29a72aae66fbeac23b7b2/docs/audit/phase2/parallel/S6/README.md) · Runde 5. 605 eindeutige Kriterien, 64 PASS und 18 FINDING vorgeschlagen, 523 offen (37 P1, 94 P2, 114 P3 und 278 P4). 33 zusätzliche Klärungen. D1–D6 im README. [Schlussurteil CROSS_CHECKED](https://github.com/datrab/kubeclaw/blob/f376754355866677ece29a72aae66fbeac23b7b2/docs/audit/phase2/parallel/S6/status.json). A01 separat.
- [S7 · c7e1a578](https://github.com/datrab/kubeclaw/blob/c7e1a578a24b25b354b1e780207fe8ce49a8fe7e/docs/audit/phase2/parallel/S7/schlussurteil.md) · Runde 3 CROSS_CHECKED. 577 Pakete, 838 Register-IDs, 85 Empfehlungen einschliesslich 23 neuer. Keine vorweggenommene Architekturentscheidung.
- [S8 · 2214391a](https://github.com/datrab/kubeclaw/blob/2214391a3875ddc1a72dd409f0f9e500cbe06a27/docs/audit/phase2/parallel/S8/R3-Schlusspruefung.md) · Runde 3 CROSS_CHECKED. Von 253 N/A sind 234 bestätigt, 17 als BLOCKED und zwei als FINDING vorgeschlagen. Insgesamt 30 eindeutige Änderungsvorschläge inklusive früherer Vorschläge. Mit S6 nach Paket und Kriterium abgleichen, nicht addieren. DELIVERY-E2E-001 bleibt ein offener Vorgang.

Für S6–S8 gelten weiterhin die eigenen Branches und Unterverzeichnisse, keine Änderungen an S1–S5. Zusatzprüfungen zählen keine weiteren Pakete. A09/A21 waren nicht Teil des ursprünglichen Zusatzumfangs.

**Aktualisierung je Kontrollrunde.** In datrab/kubeclaw main, audit/phase-0-fc0d0764 sowie audit/p2-7c07daa1-s1 bis -s8 und audit/p2-a22-t01 bis -t10 und audit/p2-a23-t01 bis -t10 auf konkrete SHAs auflösen. Produktbasis D und Auftragsbasis 7c07daa1 bleiben fest. Unter docs/audit/phase2/parallel/S{Nr}/ je Branch status.json und Teilregister lesen. Jede Soll-ID einmal zählen, erneute Nachprüfung abziehen, Änderungen gegenüber dem vorherigen Stand benennen. Vor Freigabe eines Folgegebiets review.commit, evidence_commit und unveränderte Berichte gegen die Sollmenge prüfen. Die Zähler beruhen auf Registerangaben. Bei Statusupdates nur die Koordination ersetzen, frühere Stände bleiben in Git.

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

