# S8 Runde 4 · Prüfung des Imports

AC-S8-REG. **Bestand vollständig, Bezugskorrekturen erforderlich.** Keine Änderung der Register oder der Originalbewertungen. Produkt D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Stand f5fa8ac18b980318d4815e17f649ef0a1da4c468 unter docs/audit. Vorimport 8965bc38c250505a55c8cd897a794650fa1e9d7d. Keine Vermischung mit main oder Folgearbeiten.

## Reproduktion

GitHub fetch_file je HANDOVER-Pin, Python 3.12.16 csv.DictReader und unabhängige JS-V8-Auswertung (Hostversion nicht exponiert). Nach Ausfall des temporären Dateisystems alle 710 Berichte nochmals direkt vom Connector gelesen. Pro Status nur CROSS_CHECKED, A22/A23 aus T-Teams. Nachstehend vollständige Quellzählung für phase2/parallel/{Team}/findings.csv.

- S1 4370f69cee6ab2cc60c94564cb58cd1fff3c3c16 · 107
- S2 6b644b6e15077df8999b29751d6e81c62560f827 · 101
- S3 9c66b7efaf47949de257775dee3224b9e8411854 · 112
- S4 9f2a526f53cba04455ff4ba2dcdb6202a7dd8ab0 · 123
- S5 80cc714b450ad4f40fc7961d9dec059f6cc9b333 · 140
- 22T01 5060d88cfb6173c56e55f4929322778ed83cd47f · 26
- 22T02 a199a547b7ac12b9827a281c43b3e72a5d987108 · 29
- 22T03 82f924426cbdc99425db01cf7295c5a0c80981e8 · 22
- 22T04 3434e0b42a6b8949f011101ebb8ad80e5d1be715 · 24
- 22T05 724bc2d464c5da4543f983a2624f27f32b7ef3f5 · 22
- 22T06 e021e2f4a5ea76602c8697ad3b40b1cecd4f8e28 · 23
- 22T07 61f61f63e0d92313b5f3675cf8daa67c354ad0a2 · 33
- 22T08 0f28e69ff0505fb99766a6c24d2298c401bd1ca4 · 34
- 22T09 6bdd3aa388777b0e01221fbad93e1c76ec9e49c1 · 22
- 22T10 80946ff4434aaa157401b37d50a53047f7eb1a34 · 20
- 23T01 cafb877ee95a1617ef9c8cc67986527b7c462f9e · 5
- 23T02 27f144092c00602f197821f1381393ad71b03da5 · 5
- 23T03 aabd19ae1b7386b4074f10f9bf5ba411a7edd759 · 18
- 23T04 b936cf3cc938d053e946346a7cbd5b14707a878e · 24
- 23T05 b0fa0c38d7735aca464b93f331ae18ac07723c28 · 25
- 23T06 c4e84cb0046548cd0f0521ec2ed310b3b3bc7876 · 28
- 23T07 ffb23ec30a7d58f4798481310ef5f320f9540bd7 · 27
- 23T08 eb1a3cb1daf091c195c2eaaf9ef84da32dcaa65b · 16
- 23T09 270d670089a5635299f8abbae214f6e33755a692 · 38
- 23T10 d3dfa7e4ffbf418bdc127cd8351ee93521b5e65d · 33

38 + 1057 − 2 + Q039 = 1094 eindeutige IDs. 16 Spalten, jedes Paket/Pfad-Paar gegen inventory.csv. Alle 1057 Berichtspins passend. Bei den Parallelzeilen änderten sich nur evidence, estimate (123), source (16), package (8), priority (1). 137 ausserhalb S/M/L inkl. 14 bereits TBD, Originalwerte erhalten. Alle 16 ursprünglichen T07-Fundstellen in evidence wiedergefunden, source jetzt D. Prioritäten P0/1/2/3 = 1/85/761/247. T03-A23-P106-F04 von P4 zu P3 vertretbar, scripts/docs-check-refs.mjs:19 historischer lokaler Git-Aufruf ohne Frist. Bei Reaktivierung auch Z304,344 prüfen. Priorität ist keine Reproduktionsstufe.

Die acht Verschiebungen sind als Pfadbesitz richtig. Bei K-Zählung stets ursprüngliches Paket des Berichts benutzen.

- S1-A21-P004-F01 → A21-P119 · scripts/updates/materialize-release.mjs
- S1-A21-P004-F02 → A21-P119 · scripts/updates/materialize-release.mjs
- S1-A21-P008-F01 → A21-P110 · scripts/gitops.mjs
- S1-A21-P008-F02 → A22-P100 · tests/verification/deployment/gitops-buster-scope.test.mjs
- S2-A19-P015-F02 → A21-P113 · scripts/runtime-tool-locks.mjs
- S2-A19-P005-F01 → A19-P023 · docker/runtime-binaries/build.sh
- S5-A19-P021-F01 → A22-P103 · tests/verification/deployment/semgrep-security-patch_test.py
- S5-A13-P016-F01 → A01-P001 · package.json

Q003 und Q005 je einmal mit S2 A03-P009 AC09-C vereint. Vorbeleg phase1/5.md und Reproduktion an demselben Pfad. contracts/pipeline-test-gate/v1/src/gate-decision.ts:46–47 zeigt request_fix bei failed, Z119 die boolesche Projektion von skipped und advisory_failure. Zwei verschiedene Entscheidungen. S2-A03-P009-F01 betrifft die Erfüllung der Pflicht, Q005 die Darstellung. Getrennt lassen. Q039 einmal zusätzlich, siehe technische Prüfung.

## Kriterium für Kriterium

Je Bericht K01–12 aus Zeilenanfang oder kompakter Kette extrahieren, einschliesslich aller zwölf Werte auf einer Zeile. Von 2894 parallelen FINDING sind 1927 durch gleichpaketige Original-check-Tokens gedeckt. Mengendifferenz aus (Berichtspaket,K) gegen (Originalpaket,check) = 967, davon 97 A23. 965 eindeutige Schlüssel nach „ · Bezug “ in evidence, zwei ausschliesslich über IFR-26-001 in issue-links.csv und Bericht. 39 der 965 mit mehreren IDs. Für die 927 Zeilen mit Q- oder F-Nummer die längste Referenz zuerst lesen. Volle ID erhalten, Pnnn-Fxx im Gebiet des Berichts auflösen, nur isoliertes Fxx lokal. Mengenvergleich mit allen importierten IDs je Schlüssel ergibt 923 syntaktisch gleiche, drei falsche und eine teilweise Zuordnung.

|Bericht und Zeile|Im Import|Korrekturvorschlag mit Grund|
|---|---|---|
|A03-P007/K10 L16|S2-A03-P007-F01|Ersetzen durch S2-A03-P011-F01. TS2591 vor AC-E, kein README-Pfad.|
|A03-P007/K11 L17|S2-A03-P007-F01|Ersetzen durch S2-A03-P009-F01. Pflichtknoten skipped in AC09-C.|
|A03-P008/K10 L16|S2-A03-P008-F01|Behalten und S2-A03-P011-F01 für Compiler vor Planprobe ergänzen.|
|A23-P071/K04 L31|T05-A23-P071-F01|Ersetzen durch T05-A23-P023-F01. Wiederholte Katalogauslassung, Hostverarbeitung ausdrücklich begründet.|
|A17-P012/K11 L31,39|S4-A17-P012-F01|Erhalten und S4-A17-P012-F04 ergänzen. Abbruch nach POST und scheiternde Stage-ID/Abbrucherwartung sind zwei Belege.|

## 40 Kontextentscheidungen

Zeilen beziehen sich auf das Original am HANDOVER-Pin. Bei Sammelzeilen nennt die letzte Spalte zusätzlich den Einzelbeleg. Bezüge in diesem Umfang bestätigt, einschliesslich der oben verlangten Ergänzung. IFR-26-001 bleibt Vorgang, F01 desselben Pakets beschreibt nur die Sperrdiagnose.

|Schlüssel|Zeile|Bezug im Bestand|Prüfgrund|
|---|---:|---|---|
|A03-P005/K04|42|S1-A03-P006-F01|Closure nur einseitig|
|A03-P005/K06|44|S1-A03-P006-F01|Closure zugleich fehlend|
|A03-P006/K04|33|S1-A03-P006-F01|manuelle Relation|
|A03-P006/K07|36|S1-A03-P006-F01|leere Fehlerliste|
|A03-P006/K11|40|S1-A03-P006-F01|widersprüchliche Sicht|
|A11-P013/K12|49|S2-A11-P013-F01, S2-A11-P013-F02|README gegen beide Informationsverluste|
|A16-P005/K05|15|S4-A16-P005-F01|Limiter je Aufruf L35|
|A16-P005/K10|15|S4-A16-P005-F01, S4-A16-P005-F02|beide Testlücken L41|
|A16-P005/K12|15|S4-A16-P005-F01|Startabstand L35|
|A16-P005/K02|15|S4-A16-P005-F02|Sessionauswahl L37|
|A16-P005/K04|15|S4-A16-P005-F02|Wiederanschluss L37|
|A16-P005/K06|15|S4-A16-P005-F02|Wiederaufnahme L37|
|A16-P005/K07|15|S4-A16-P005-F02|Modellabweichung L37|
|A17-P011/K05|17|S4-A17-P011-F01|leerer Record L33|
|A17-P012/K07|19|S4-A17-P012-F01|Antwortverlust L29/39|
|A17-P012/K11|19|S4-A17-P012-F01|F04 zusätzlich L31, F01 L39|
|A18-P006/K05|9|S4-A18-P006-F01|Go-Direktive L25|
|A18-P007/K05|16|S4-A18-P007-F01|Teildaten L34, Toolnamen separat|
|A18-P007/K06|16|S4-A18-P007-F02|alte Datei nach Abbruch L34|
|A18-P013/K04|20|S4-A18-P013-F02|gemeinsame CLI-Regeln L42|
|A18-P013/K05|20|S4-A18-P013-F02|abweichende Diagnose L42|
|A18-P021/K07|9|S4-A18-P021-F01|Refresh-Diagnose L27, Ablauf separat|
|A18-P013/K11|20|S4-A18-P013-F03|Bestandstest L32|
|A17-P003/K10|30|S5-A03-P028-F03|Ajv verhindert Einstieg|
|A17-P003/K12|32|S5-A03-P028-F03|Ajv sperrt Anleitung|
|A20-P004/K02|23|S5-A20-P004-F01|CLI überschreibt|
|A20-P004/K04|25|S5-A20-P004-F01|rollenabhängige Ausnahme|
|A20-P004/K05|26|S5-A20-P004-F01|neue Rolle|
|A20-P004/K07|28|S5-A20-P004-F01|Replikdiagnose|
|A20-P004/K09|30|S5-A20-P004-F01|Podkosten|
|A20-P020/K05|36|S5-A20-P020-F01|Sync-Ausnahme|
|A20-P022/K02|22|S5-A20-P022-F01|Versionsquellen|
|A20-P022/K05|25|S5-A20-P022-F01|Versionspflege|
|A20-P025/K05|23|S5-A20-P025-F01|Modellwechsel|
|A20-P025/K06|24|S5-A20-P025-F01|Recreate|
|A20-P025/K07|25|S5-A20-P025-F01|fehlendes Signal|
|A20-P034/K04|34|S5-A20-P034-F01|Listenüberschreibung|
|A12-P008/K12|57|S5-A12-P012-F01|AC08-H Import|
|A20-P012/K06|41|IFR-26-001|AC-012-B verwaiste Referenz|
|A20-P012/K11|46|IFR-26-001|AC-012-B Smoke begrenzt|

## Ursachen und Doppelzählung

- Ein Texttreffer ist kein Ursachennachweis. Bei A22-P024/K10 ist Q032 primär, Q027/028/030/034/037 separat. A09-P012/K06 und K12 betreffen Q014, Q010 bzw. Q010/Q011 sind Abgrenzungen. A22-P090/K07 und K11 betreffen F02 bzw. F01, Q005 separat. A11-P006/K10 lokales F01, S4-A11-P015-F01 separat. A03-P026/K12 S5-A03-P028-F03, Q003/005 beim Entscheider lassen. A22-P074/K03 S5-A08-P002-F02, S4-A18-P013-F04 nur Vergleich.
- A20-P034/K12 grenzt Q006/017 ab. Deaktivierte Thread-Vorlage als Dokumentationsabweichung separat ausweisen, keine aktive Fehlsteuerung ableiten. A23-P089/K09 L36 und P091/K09 L46 brauchen eigene Zuordnung der Prozessfristen neben Q021, siehe R4-A23.md. Keine zusätzliche K-Zelle zählen.
- Vergleich der Betreffzeilen und Pfade sowie fachlicher Gegenvergleich. T07-A22-P119-F01 und T10-A22-P117-F01 sind eine gemeinsame Selektor-Prüflücke trotz verschiedener Pfade. tests/verification/e2e/fixtures/nginx-project/scripts/verify-fixture.mjs:103–112 prüft Ports, kein Labelabgleich. Beide IDs für Herkunft behalten, im Ursachenbild einmal zählen. Gegenprobe mit passendem und abweichendem Selektor bei identischen Ports verlangen.
- P012/P044 fehlender Provider und P029/P108 PVC-Reichweite mit getrennten Restursachen siehe R4-A23.md. 1094 ist die ID-Zahl. Weder Textvergleich noch dieselbe Datei beweisen vollständige semantische Eindeutigkeit. Kein pauschales Löschen oder Addieren von Verweisen.
