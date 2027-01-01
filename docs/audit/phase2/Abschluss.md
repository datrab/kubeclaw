# Phase 2 · Konsolidierung vom 1. Januar 2027

Die [740 Originalberichte](Berichte.md) bleiben unverändert. Die [8’880 aktuellen Urteile](Kriterien.csv) enthalten alle [118 beschlossenen Änderungen](Entscheidungsvorlage.md) in 88 Paketen. Ein PASS gilt nur für den beobachteten Vertrag an D. 731 Pakete haben eine unabhängige Gegenprüfung, neun sind REVIEWED. Kein vollständiger Betriebsnachweis.

| Stand | PASS | FINDING | BLOCKED | N/A |
|---|---:|---:|---:|---:|
| Original | 4’996 | 3’018 | 609 | 257 |
| Beschluss | 5’064 | 3’048 | 530 | 238 |

## Nachvollziehen eines Urteils

In Kriterien.csv bilden package und criterion den Schlüssel. Die ursprüngliche Begründung steht im gleichnamigen Paketbericht, auch bei den 238 verbleibenden N/A. Die nummerierten Belege sind Datensätze ab 1 ohne Kopfzeile in [S6 R7](https://github.com/datrab/kubeclaw/blob/d7303d80049cc7e9626f451986a0b894d1d4f4cf/docs/audit/phase2/parallel/S6/results.csv) und [S8 R5](https://github.com/datrab/kubeclaw/blob/e0f8cce74982a46c768cb21c37cccf79cd0bfcb5/docs/audit/phase2/parallel/S8/Abweichungen.csv). Dort führen reference und s6_evidence bzw. Nachweis zur Einzelprobe. Prüfgrenzen und ursprüngliche Restfragen bleiben erhalten. Bei A08-P002, A22-P129, P130 und P141 wiederholt der Bericht dasselbe Urteil im Text. Pro Schlüssel zählt nur ein Wert.

S6 deckt 608 ursprünglich blockierte Kriterien und 21 S8-Rückfragen ab. Bei 23 gemeinsamen Schlüsseln stimmen 17 Entscheidungen überein. Sechs neuere Belege ersetzen ältere Vorbehalte. Vier K08 bleiben PASS, A22-P073/K08 wird PASS und A22-P077/K09 FINDING. Massgeblich ist der [R7-Nachweis](https://github.com/datrab/kubeclaw/blob/d7303d80049cc7e9626f451986a0b894d1d4f4cf/docs/audit/phase2/parallel/S6/replay-r7.md). Die vier bestätigten PASS erhöhen den Änderungszähler nicht.

## Befunde und Grenzen

[1’147 Registereinträge](../findings.csv) ergeben sich aus 1’094 vorhandenen IDs, 32 A24-IDs, 15 zusätzlichen S6-Einträgen und Q040–Q045. Das ist keine Zahl unabhängiger Ursachen. Das Feld check benennt den Prüfbezug am Ursprung. Verbindlich für die Zuordnung zum berichtenden Paket sind findings, issues und context in Kriterien.csv. Ein Pfad kann einem anderen Paket gehören. Kontext zählt nicht als weitere Ursache. Bei Altbelegen bezeichnen phase2/parallel-Pfade den Quellbranch am angegebenen Pin. Die 39 [Vorgänge](../issue-links.csv) behalten ihren externen Quellstatus.

- [S8 R4](https://github.com/datrab/kubeclaw/blob/e0f8cce74982a46c768cb21c37cccf79cd0bfcb5/docs/audit/phase2/parallel/S8/R4-Import.md) und [R5](https://github.com/datrab/kubeclaw/blob/e0f8cce74982a46c768cb21c37cccf79cd0bfcb5/docs/audit/phase2/parallel/S8/R5-Register.md) ergänzen die Paketgrenzen. T10-A22-P117-F01 und T07-A22-P119-F01 beschreiben gemeinsam den fehlenden Selektorvergleich. Beide Quellen bleiben erhalten. Q043 und Q044 trennen fehlende Prozessfristen vom früheren Abbruch Q021. Q042 beschreibt deaktivierten Text.
- Vier Zellen bei A15-P013 führen zu Q040. S6-R5-B02 verbindet Abbruch und Fristüberschreitung im lokalen Repair-Test. Ein grüner zweiter Versuch kann zwei Commits hinterlassen. Die lesbare Referenz K11 beweist keine einmalige Wirkung. S6-R4-F02 bündelt beide Adapterbelege. S6-R5-C02 ergänzt einen bereits beanstandeten Test. [R5](https://github.com/datrab/kubeclaw/blob/d7303d80049cc7e9626f451986a0b894d1d4f4cf/docs/audit/phase2/parallel/S6/replay-r5.md)
- [Restore](https://github.com/datrab/kubeclaw/blob/d7303d80049cc7e9626f451986a0b894d1d4f4cf/docs/audit/phase2/parallel/S6/replay-r6.md) muss jede Objektbindung nachweisen. Die bereits vor dem Backup fehlende Datei blieb trotz positivem SQL-Test unentdeckt. IFR-26-001 verbindet die Probe mit dem Smoke-Test. Bei PostgreSQL das konkrete Quell- und Zielpaar prüfen. S6-R6-F01 ist wegen der möglichen Fehlfreigabe als P1 priorisiert. Prioritäten neuer Befunde sind Arbeitseinschätzungen.
- [Mobile Editor](https://github.com/datrab/kubeclaw/blob/e0f8cce74982a46c768cb21c37cccf79cd0bfcb5/docs/audit/phase2/parallel/S8/R5-T02.md) und [Preview](https://github.com/datrab/kubeclaw/blob/e0f8cce74982a46c768cb21c37cccf79cd0bfcb5/docs/audit/phase2/parallel/S8/R5-T03.md) belegen den lokalen Browserpfad. PRISM-SPIKE-BROWSER-PATH-001 ist lokal beantwortet. A24-P012/K03 lädt Inter extern über Puck 0.24.2. Schrift, Layout und Touch separat prüfen. Q045 betrifft replace im Spike. Weggelassenes tone bleibt erhalten. A24-P019 braucht dafür einen eigenen Rundlauf. Die aktive Studio-Oberfläche ist damit nicht bewertet. DELIVERY-E2E-001 bleibt offen.
- A23-P126/K11 benötigt nach Reparatur beide Eingänge und 273 Schlüssel. A23-P129/K11 verweist einmal auf Q039. Nach vollständigem Pinning alle Quellziele mit Historie prüfen.

## Verwendung beim Neubau

[137 Empfehlungen](Wiederverwendung.md) und [Zuordnung](Empfehlungen.csv) bewahren die Begründungen von [S7](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/README.md). S7_findings übernimmt die expliziten Fachbezüge aus [zuordnung.csv](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/zuordnung.csv). Einzelbelege ohne Empfehlung bleiben im Register. additional_context ergänzt die Gegenprüfung. blocked_in_packages erfasst alle offenen Zellen der zugeordneten Pakete. Welche davon die Übernahme tatsächlich verhindern, ist am jeweiligen Vertrag zu entscheiden.

| Spannung | Erhalten | Vor einer Entscheidung nachweisen |
|---|---|---|
| J01, J13, J21, J31 und P15 | Deterministische Reihenfolge und Wiederanlauf aus gespeicherter Revision | Änderungen als Folgeversion prüfen. Keine laufenden Versuche still auf einen neuen Graphen umstellen. |
| J07, J19, L24 und P25 | Besitzer, Generation und dauerhafte Quittung | Nach Abbruch Empfängerzustand vor Wiederholung lesen. Job-Ende beweist keine externe Bereinigung. |
| J32–J36, U26 und L29 | Tastaturbedienung, stabile Identität, Rechtefilter vor Rangbildung | Persistenz nach replace und move trennen. SQL-Relevanz, visuelle Wirkung und Isolation jeweils am tatsächlichen Leser testen. |
| L16, L21 und J27 | Fachliche Ablehnungsfälle und gültige Ausgangsdaten | Selbstbestätigung und veraltete Pflichtrezepte erst nach unabhängiger Sollprüfung ablösen. |
| L02, L09, L14, L20, L27 und J27 | Bestehende Verbraucher und Rückweg | Alle sechs REMOVE bleiben bedingt. L30 bleibt VERIFY, weil sogar eine LF-Datei die Paketauswahl beeinflusst. |

24 KEEP, 48 IMPROVE, 42 REFACTOR, 2 REWRITE, 6 bedingte REMOVE und 15 VERIFY sind Vorschläge. KEEP gilt für die beschriebene Eigenschaft. Keine Architektur-, Lösch- oder Migrationsentscheidung.

## Offene Nachweise

Die [530 Restfragen](Restfragen.csv) enthalten Ziel, Voraussetzung, Abnahme, Auswirkung und Wiedereinstieg. 529 S6-Fragen mit 32 P1, 103 P2, 116 P3, 278 P4 plus [A01-P001/K08](2.2.1.md) separat. Leere decision bedeutet keine Zuordnung zu D1–D6. Die [Arbeitspriorität](https://github.com/datrab/kubeclaw/blob/d7303d80049cc7e9626f451986a0b894d1d4f4cf/docs/audit/phase2/parallel/S6/README.md) beschreibt den Prüfbedarf und ist unabhängig von der Befundpriorität.

| P1 | Anzahl | Vor Übernahme klären |
|---|---:|---|
| D2 | 18 | Ausführungsidentität, Rollen, tatsächliche Ablehnung und Ressourcenbudget am Ziel |
| D1 | 6 | Abbruch, Übernahme von Besitz und Abgleich vor erneuter Wirkung |
| D5 | 3 | Parallelitätskosten und Bindung an Lease, Commit und Originalmanifest |
| D3 | 2 | Patchquittung und exklusiver Writer mit Restore |
| D4 | 2 | Feldauswahl, Rollenentzug und vertrauliche Zusatzfelder |
| D6 | 1 | Berechtigtes und fremdes Installationsziel |

## Getrennter Vergleich mit main

[GitHub-Vergleich](https://github.com/datrab/kubeclaw/compare/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9...09a8fe8d2d75a5148c74cba195b39fff7728d0c5) und [39 Pfade mit Blob-IDs](main-delta.csv). Vier zusätzliche Commits, 29 Änderungen und zehn neue Dateien. Alle 29 Ausgangsobjekte gegen D und alle 39 Zielobjekte gegen die gelieferten Blob-IDs geprüft. Keine Umbuchung auf D.

- production.ts wählt bei gesetztem Job-Image den Job-Pfad. Browserlauf und Ressourcenabrechnung haben damit andere Grenzen. In charts/kubeclaw/values.yaml bleiben busterPlaywrightJob und busterPreviewEgress standardmässig aus. Das AX41-Overlay aktiviert beide. Vor Wiederverwendung Job-Ende, Ergebnisimport, Abbruch, Ressourcenmessung und Aufräumen am ausgewählten Deployment prüfen.
- Der Namespace-Controller verwaltet Preview-Routen je Lease. HTTP-Auswahl, DNS-Ziel und öffentliche TLS-Identität zusammen mit der Löschung beim Besitzerwechsel prüfen. Die neuen Testquellen prüfen unter anderem Fixture-Auswahl und Lebenszyklus. Kein Clusterlauf in dieser Konsolidierung.
- Generator, GitOps-Auswahl, Laufzeitabbilder und gerenderte Rollen haben sich mitgeändert. Den ausgewählten Digest bis zur beobachteten Wirkung verfolgen. Ein neues Receipt allein schliesst DELIVERY-E2E-001 nicht.

[Reproduzierbare Prüfung](../README.md) · [Übergabe](../HANDOVER.md)
