# 137 Empfehlungen für die Wiederverwendung

Die Abschnitte übernehmen die Begründungen und Abnahmen aus [S7 R5](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/README.md). Jede Überschrift führt zum unveränderten Abschnitt am Lieferstand. Frühere K-Werte und Teststände darin sind historisch. [Heutige Urteile](Kriterien.csv) und [offene Nachweise](Restfragen.csv) haben Vorrang. [Zuordnung](Empfehlungen.csv) enthält getrennt die S7-Bezüge und ergänzenden Prüfkontext. Die sechs REMOVE sind bedingt. Keine Umsetzung freigegeben.

## [D01 · Die ersten zwei IDs betreffen denselben doppelten Adapterpfad](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L85-L93) · REFACTOR

Die ersten zwei IDs betreffen denselben doppelten Adapterpfad. Drei weitere Tests kopieren das Muster. Der Cutover-Test setzt separat eine alte Codeposition voraus, obwohl der Adapter an delivery-records delegiert.

[S1-A16-P001-F03](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L32) · [S3-A16-P002-F02](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L35) · [S3-A04-P027-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L11) · [S4-A17-P011-F03](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L29) · [S5-A04-P025-F03](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L15) · [S4-A04-P013-F03](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L10)

D · [skills/common/plugins/operator-messaging/tests/package-boundary.test.mjs:10-19](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/operator-messaging/tests/package-boundary.test.mjs#L10-L19) · [skills/common/plugins/secret-resolver/tests/package-boundary.test.mjs:4-8](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/secret-resolver/tests/package-boundary.test.mjs#L4-L8) · [skills/common/plugins/network-http/tests/package-boundary.test.mjs:4-8](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/network-http/tests/package-boundary.test.mjs#L4-L8) · [skills/common/plugins/telemetry-store/tests/package-boundary.test.mjs:4-8](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/telemetry-store/tests/package-boundary.test.mjs#L4-L8) · [tests/verification/contracts/check-pipeline-observability-legacy-cutover.mjs:71-82](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/tests/verification/contracts/check-pipeline-observability-legacy-cutover.mjs#L71-L82) · [skills/common/plugins/operator-messaging/src/adapter.ts:5,39](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/operator-messaging/src/adapter.ts#L5) · [skills/common/plugins/operator-messaging/src/delivery-records.ts:35-50,60-72](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/operator-messaging/src/delivery-records.ts#L35-L50)

**REFACTOR** · Plugin-Tests wählen jede Quelle einmal. Adapterpflichten lokal belassen. Mutationen in Receiver und Projektion müssen scheitern. Texttest erst nach Reservation, Receipt, Fehler und Replay beider Versionen entfernen. Vorige Testversion als Diagnose behalten.

## [D02 · Remote-Job prüft denselben Plan mehrfach](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L95-L103) · REFACTOR

Remote-Job prüft denselben Plan mehrfach. Ein Defekt erzeugt Pfade mit und ohne /plan. Der selbständige Planaufruf hat einen eigenen Verbraucher.

[S2-A03-P010-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L7)

D · [contracts/pipeline-test-gate/v1/src/validation.ts:149-160,182,259](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/contracts/pipeline-test-gate/v1/src/validation.ts#L149-L160)

**REFACTOR** · Test-Gate validiert je Eingang genau einmal mit passendem Präfix. AC10-A muss eine Meldung bei gleichem Annahmeurteil und unveränderter Digestprüfung liefern. Bei Diagnosebruch altes Vertragspaket aktivieren.

## [D03 · Vorvergleich im Adapter konkurriert mit persistenter Entscheidung unter Sperre](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L105-L113) · REFACTOR

Vorvergleich im Adapter konkurriert mit persistenter Entscheidung unter Sperre. Separat behandelt Nova die leere Versionsangabe beim Schreiben wie fehlend, beim Retry wie vorhanden.

[S2-A07-P002-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L38) · [S2-A07-P002-F03](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L40) · [S2-A07-P006-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L42)

D · [skills/common/plugins/state-store/src/adapter.ts:40-55,63-81](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/state-store/src/adapter.ts#L40-L55) · [skills/common/plugin-runtime/foundation/observability/durable-records.ts:76-106](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugin-runtime/foundation/observability/durable-records.ts#L76-L106) · [skills/nova/core/state/plugins.ts:82-96,113-116](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/state/plugins.ts#L82-L96)

**REFACTOR** · Store entscheidet atomar, Adapter prüft Hülle, Nova normalisiert vor beiden Wegen. Gegenfälle mit kleinerem Limit, Konkurrenz, Fremdversion, leerer und fehlender Version. Vorlesen erst bei gleichen Wiederholungsurteilen entfernen. Altes Paket nur bei gleicher Speicherform.

## [D04 · Memory- und Dateisperre urteilen anders über TTL 0](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L115-L123) · IMPROVE

Memory- und Dateisperre urteilen anders über TTL 0. Redis-Aktivierung und Schema weichen bei TTL und Port ab. Lockfrist und Transport-Deduplizierung haben unterschiedliche Zwecke.

[S4-A07-P004-F01](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L22) · [S2-A04-P026-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L16)

D · [skills/nova/core/effects/memory-locks.ts:10-26](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/effects/memory-locks.ts#L10-L26) · [skills/nova/core/effects/locks.ts:70-79,155-172](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/effects/locks.ts#L70-L79) · [skills/common/plugins/redis-transport/schemas/config.schema.json:1](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/redis-transport/schemas/config.schema.json#L1) · [skills/common/plugins/redis-transport/src/adapter.ts:23-46](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/redis-transport/src/adapter.ts#L23-L46)

**IMPROVE** · Je Vertrag gemeinsame Konformitätsfälle. Lock mit acquire, renew, Ablauf und Besitzerwechsel. Redis mit 999/1000 und 65535/65536. Erst bei identischen Entscheidungen pro Vertrag Doppelregeln entfernen, bisherige gültige Profile wiederherstellbar halten.

## [D05 · Verschiedene ID-Räume](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L125-L133) · REFACTOR

Verschiedene ID-Räume. Doppelte Dokumentknoten verändern Referenzurteil, doppelte Ziel-ID liefert Forge einen anderen Pfad als die Visual-Prüfung akzeptiert. Separat genügt Studio beim Abschluss eine Richtung, der Wartepfad verlangt drei.

[S3-A03-P015-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L7) · [S5-A15-P013-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L20) · [S5-A15-P022-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L26)

D · [contracts/prism/v1/src/document-semantics.ts:22-27,83,125](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/contracts/prism/v1/src/document-semantics.ts#L22-L27) · [skills/prism/domain/index.ts:26-40](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/domain/index.ts#L26-L40) · [skills/prism/pipeline-adapter/index.ts:23-36,51-55](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/pipeline-adapter/index.ts#L23-L36) · [skills/prism/studio/design-round-client.ts:35-45](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/studio/design-round-client.ts#L35-L45) · [skills/prism/storage/index.ts:152](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/storage/index.ts#L152)

**REFACTOR** · Prism validiert Eindeutigkeit vor jeder Map lokal. Gemeinsames Abschlussprädikat pro Generation. Beide Reihenfolgen, 1/64/65 Ziele, 0–3 Richtungen und Fremdgeneration testen. Schlüssel bis bestätigtem Abschluss erhalten, unklare Altdaten isolieren, eindeutigen Snapshot laden.

## [D06 · Kapazitätsregel prüft GET und Body, Handler nur URL](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L135-L143) · KEEP

Kapazitätsregel prüft GET und Body, Handler nur URL. Der Claim-Test zählt auch andere Requests. Bootstrap und SQL-Bereitschaft haben verschiedene Voraussetzungen.

[S3-A15-P019-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L22) · [S3-A15-P025-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L23)

D · [skills/prism/server/worker-lifecycle.ts:45-50](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/server/worker-lifecycle.ts#L45-L50) · [skills/prism/server/worker-service.ts:28-34,74-85](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/server/worker-service.ts#L28-L34) · [charts/prism/templates/workloads.yaml:162-166](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/prism/templates/workloads.yaml#L162-L166) · [skills/prism/tests/agent-startup-readiness.test.mts:6-12](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/tests/agent-startup-readiness.test.mts#L6-L12)

**KEEP** · Prism behält zwei Bereitschaftsstufen. SQL vor Migration als Startbedingung könnte den Erststart blockieren. Gemeinsame Routenerkennung separat prüfen. POST auf ready ohne SQL, GET mit genau einer Prüfung, Bootstrap 200 bei SQL 503 und Claim nur auf richtiger Route. Zusammenlegung erst bei bewiesenem unabhängigen Erststart, sonst bisheriges Chart.

## [D07 · Kopierte Vertragsprüfungen](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L195-L203) · REFACTOR

Die beiden validateBundle-Ausschnitte stimmen überein, ebenso die eingebettete Modulregel in zwei Preflight-Schemata. Zitatprüfung und Architektur-Enum sind dagegen verschiedene Fachregeln. R2S4/A09-P004.md 32 und R2S5/A09-P009.md 45.

Belege · S4-A09-P004-F03 · S5-A09-P009-F02 · S4-A09-P004-F01 · S2-A09-P001-F01

D · `skills/nova/plugins/case-study/src/protocol.ts:13-35` · `skills/nova/plugins/pipeline-review/src/protocol.ts:13-21` · `skills/nova/plugins/preflight-contract/schemas/input.schema.json:1-27` · `skills/nova/plugins/preflight-contract/schemas/source-input.schema.json:74-141` · `skills/nova/plugins/architecture-validator/src/protocol.ts:16-48` · `skills/nova/plugins/architecture-validator/src/output.ts:32-48`

**REFACTOR** · Je eine gemeinsame Bundle-Prüfung und Modulquelle mit generierter Einbettung. Fachstufen behalten ihre eigene Aussage. Beide Leser mit gültigen und fehlerhaften Bundles prüfen, falsche Zitate und Array statt Enum separat ablehnen. Kopien erst bei identischen Urteilen und unverändertem Laden entfernen. Beide Paketstände gemeinsam zurücksetzen.

## [D08 · Grenztests und reale Buildmenge](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L205-L213) · IMPROVE

D01 betraf doppelte Dateinamen. Hier sind flache Auswahl, feste Positionen und Textsuche bei leerer Menge oder Kommentaren die Ursache. Der Preflight-Timeout ist separat zu untersuchen.

Belege · S4-A09-P008-F01 · S4-A09-P008-F02 · S1-A09-P010-F01 · S5-A09-P009-F03 · S1-A16-P001-F03

D · `skills/nova/plugins/human-approval/tests/package-boundary.test.mjs:6-35` · `skills/nova/plugins/preflight-contract/tests/package-boundary.test.mjs:5-14` · `skills/nova/plugins/preflight-contract/tests/live-function.test.ts:1-30`

**IMPROVE** · Testverantwortliche gleichen Registrierungs-IDs und Buildquellen getrennt ab. Unterordner, zusätzliche Stage und leerer Baum müssen auffallen, Kommentar allein darf nicht scheitern. Start und Testzeit getrennt messen. Erst bei erkannten Mutationen alte Heuristik ablösen. Bis dahin vorige Probe als Diagnose behalten.

## [D09 · Rollenlisten und Teilpublikation](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L215-L223) · REFACTOR

Zehn Imagepositionen, drei Coderollen und vier Runtime-Values sind verschiedene Mengen. Mehrere Kataloge pflegen die Zuordnung. R2S4/A21-P119.md 33,45–47 zeigt drei Schreibaufrufe vor später Ablehnung im Double. Separat benötigt der Versionssync das vollständig generierte Ziel bereits beim Lesen.

Belege · S1-A21-P004-F01 · S1-A21-P004-F02 · S4-A21-P119-F01 · S4-A21-P119-F02 · S2-A21-P120-F02 · S2-A21-P006-F01

D · `scripts/updates/runtime-components.mjs:3-4` · `scripts/updates/release-images.mjs:22-32` · `scripts/updates/deployment-release.mjs:9-30` · `scripts/updates/materialize-release.mjs:20-54` · `scripts/updates/security-gate.mjs:7-9` · `scripts/scan-runtime-images.sh:112` · `scripts/versions.mjs:131-132,193-195`

**REFACTOR** · Release-Build beschreibt pro Rolle die benötigten Positionen einmal und prüft die gesamte Familie vor dem ersten produktiven Write. Pro fehlendem Slot null veröffentlichte Dateien, neues generiertes Ziel aus autoritativen Eingaben rekonstruierbar. Erst bei identischen Ausgaben aller Profile Kopien abbauen. Komplette vorige Familie wiederherstellen.

## [D10 · Integrität und unabhängige Sollwerte](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L225-L260) · IMPROVE

Ein Vergleich zweier identischer Rolleninputs erkennt keinen Rollentausch. Ein leeres Paar hat keine Positionen zu vergleichen. Fehlender Gruppenkontext erschwert die Diagnose. Die formale Prüfung der Action-Belegverweise ist separat von der Inhaltsidentität zu bewerten.

Belege · S1-A21-P008-F01 · S4-A21-P119-F04 · S3-A21-P121-F01 · S4-A21-P010-F02 · S5-A21-P020-F01 · S1-A21-P001-F01

D · `scripts/gitops.mjs:17-23` · `scripts/gitops-buster-scope.mjs:60-69` · `scripts/updates/deployment-release.mjs:51-69,121-138` · `scripts/check-action-pins.mjs:14-26`

**IMPROVE** · Release-Leser behalten die Byteprüfung und binden die erwarteten Rollen unabhängig an das ausgewählte Receipt. Leere, vertauschte und fehlende Positionen mit Pfad, Rolle und Revision ablehnen. Vor Entfernen des Selbstvergleichs auch echte unveränderte Auswahl akzeptieren. Bei Drift Publikation sperren, letzte belegte Familie behalten.

### Verschiedene Urteile über vergleichbare Bundles

R2S1/A21-P021.md 49–54, R2S3/A21-P022.md 35–38, R2S4/A21-P023.md 31–41, R2S2/A21-P024.md 47–52 und R2S5/A21-P025.md 43–48. K06 bewertet je nach Strang Restore am Ziel, Übergabe in den Commit oder lokalen Export. K08 trennt lokale Besitzerablehnung von effektiver Autorisierung. K09 beurteilt statische Archivdatei, deklarierte Containergrenzen oder realen Verbrauch. Ein positives Urteil in einer dieser Teilfragen lässt die übrigen offen. Bei K10 grenzt R2S1/A21-P008.md 22,53 den PASS auf den Inventarvergleich ein. R2S4/A21-P010.md 39 und R2S2/A21-P123.md 22,53 bewerten die unempfindliche Negativprobe aus U11. S7 übernimmt keine dieser Wertungen als umfassenden Erfolgsnachweis.

**S7-AC8** · D07. Die D-Ausschnitte von export function validateBundle bis vor function citations in beiden Protokollen sind jeweils 685 Zeichen lang und identisch. Nach rekursiver Sortierung der Objektschlüssel sind das vollständige input.schema.json:1–27 und der Teilbaum properties.contract.properties.modules.items aus source-input.schema.json:78–138 jeweils 629 Zeichen lang und gleich. V8-Quellvergleich durch compiler_r2, kein Laufnachweis für Parser oder fachliche Gleichheit der gesamten Stufen.

### S7-AC9 · Zweiter Importzyklus

Eigener D-Quellbefund zu L10 und D10 ohne zusätzliche Fremd-ID. AC6 mit derselben Auswahlregel für relative Importe auf die bisherigen 79 Quellen und 144 A09/A21-Dateien mit Endung .ts, .mts, .mjs, .js oder .cjs erweitert. 275 Kanten in [importe.csv](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/importe.csv), davon 135 innerhalb der ersten Gruppe. Zwei Kanten zwischen den Gruppen stammen aus skills/nova/plugins/demo-handoff/tests/handoff.test.mts:12–13. Der begrenzte Scan erfasst insbesondere keine SDK-Paketimporte.

Zusätzlich zu J04 importiert scripts/gitops-bundle.mjs:7,104–120 die Übernahmeregel aus scripts/gitops-buster-scope.mjs. Der Scope importiert in Zeile 7 Digest, Namen und Inventar aus dem Exporter und nutzt diese in Zeilen 60–69,86–89. Der wechselseitige Import koppelt den Rollenentscheid an die Prüfung. Kein beobachteter Startfehler.

**REFACTOR** · Die vorhandenen reinen Inventarfunktionen in ein gemeinsam importiertes Modul im selben Build verschieben. Export und Übernahme behalten ihre unterschiedlichen Eingaben. Vor Entfernen der Rückkante identische Quittungen bei Voll- und Teilrender, Ablehnung falscher Besitzer und keine neue zyklische Kante nachweisen. Beide bisherigen Skripte gemeinsam zurückspielen.

### S7-AC11 · Abgleich des Rücknahmeplans mit der Workflowliste

U10, dieselben drei P1-IDs. D scripts/gitops-rollback.mjs:44–50 als Funktionskörper im V8-Isolat. read gibt nur den angeforderten Pfad zurück. generated enthält die drei Schlüssel aus scripts/gitops-continuous.mjs:176–179. Alle Schlüssel von files und remove gegen die acht Argumente nach git add aus .github/workflows/rollback-runtime.yaml:56 vergleichen. Erwartung ist eine vollständige Liste einschliesslich möglicher Löschungen.

| Code im Ausgang | Code im Ziel | Planpfade | Fehlende Stagingpfade |
|---|---|---:|---|
| ja | ja | 9 | releases/runtime-code.json |
| nein | ja | 9 | releases/runtime-code.json |
| ja | nein | 9 | releases/runtime-code.json (Entfernung) |
| nein | nein | 8 | keine |

Der Pfadunterschied ist nur bei tatsächlich geändertem Inhalt oder Entfernung wirksam. Die Fälle ohne Code sind synthetische Vertragsproben, alle 102 untersuchten D-Quittungen führen Code. Keine Git-Schreiboperation und kein Nachweis eines ausgeführten Rollbacks. Der konkrete Commitvergleich aus R2S2/A21-P110.md 24–30 bleibt separat.

## [D11 · Gemeinsame Grenze für SDK, Build und Vertragsvektoren](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L327-L338) · VERIFY

**VERIFY** · S6 D4/D6

**D und bestätigte Beobachtung.** S5 und S4 erfassen denselben gesperrten Stage-Import trotz Plugin-Build. Separat scheitert Emit mit TS5011 trotz Typprüfung und sieben JS-Dateien. Zwei Protokolle mit je zwei statt vier Argumenten und fehlende Phase-5-Zuordnung verhindern Vertragsproben. Bei kompletter Discovery 21/21 Stage- und Adapter-IDs gegenüber 17/18 als Soll, keine Aussage zum ersten Laufzeitfehler.

`skills/nova/plugins/buster-quality-gate/src/stage.ts:1` · `skills/nova/plugins/buster-quality-gate/tsconfig.json:1–11` · `skills/nova/plugins/remote-test-gate/tsconfig.json:1–5` · `scripts/build-v2-plugins.mjs:7–39` · `tests/verification/contracts/check-plugin-system-v2-boundaries.mjs:179,215,572` · `tests/verification/contracts/check-plugin-agent-output-contracts.mts:149–154,195–197` · `tests/verification/contracts/check-plugin-system-v2-capability-security.mjs:26–29,60–63` · `tests/verification/contracts/check-plugin-system-v2-import-safety.mjs:21–32`  
R3S5/A12-P012.md:11–20 S5-A12-P012-F01 · R3S4/A12-P013.md:9–13 S4-A12-P013-F01 · R3S2/A12-P015.md:9–17 S2-A12-P015-F01 · R3T05/A22-P092.md:33–37 T05-A22-P092-F01 T05-A22-P092-F02 · R3T08/A22-P093.md:28 T08-A22-P093-F01

**Vorschlag.** U13/D08 um eine schmale öffentliche SDK-Grenze und separat genehmigte Identitätsliste erweitern. Ein Agent sollte für ein Plugin nur Manifest, Implementierung und Vertragsvektor anfassen. Prüfen, ob direkte Stage-Kopplung entfallen kann.

**Abnahme und Rückweg.** check, emit, import und activation am gleichen Artefakt ausführen. Typfehler, fs-Import, fremde ID und falsches Ziel müssen scheitern. SDK-Kontrolle und zwölf Worker-Verträge aus AC092-A erhalten. Erst bei gleichem Dateisatz und vollständiger Aktivierung umstellen, sonst Pin zurück.

## [D12 · Ausnahmefrist und Bereinigung der Lint-Baseline](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L340-L355) · REFACTOR

**REFACTOR** · S6 D4/D6

**D und bestätigte Beobachtung.** Q001 und fehlendes Pack betreffen die Projektion. Am 04.11.2026 lädt der Standard 31 Tools, eine Ausnahme und ein Pack. Am Folgetag greift Ablauf vor Packfehler. Ein veralteter Fingerprint verhindert unabhängig davon den Vollbericht für Prune. Zweite Zeitabfrage erschwert Replay.

`charts/kubeclaw/files/config/lint-baseline.json:9` · `charts/kubeclaw/files/config/lint-policy.json:10–16` · `skills/nova/plugins/lint/src/engine/policy.ts:234–254` · `skills/nova/plugins/lint/src/engine/lint-governance.ts:8–19` · `skills/nova/plugins/lint/src/engine/finding-fingerprints.ts:28–50` · `skills/nova/plugins/lint/src/engine/index.ts:120–134` · `scripts/lint-baseline-prune.mjs:13–40` · `scripts/lint-baseline-update.mjs:40–61`  
R3S1/A14-P001.md:16–18 S1-A14-P001-F01 · R3S4/A14-P002.md:11–17 S4-A14-P002-F01 S4-A14-P002-F02 · R3S2/A14-P007.md:22,28,37,39 S2-A14-P007-F02

**Vorschlag.** Eine freigegebene Eingaberevision je Policy, Pack, Baseline und Auswertungszeit an Lint und Chart übergeben. Vollständigen Diagnosebericht auch bei veraltetem Eintrag liefern, Freigabe getrennt sperren. Ablauf und Digestprüfung erhalten.

**Abnahme und Rückweg.** Beide Daten mit fehlendem, falschem und richtigem Pack sowie stale kombinieren. Keine stille Verlängerung, kein Update aus Teilbericht. Bei Fehler Originalbytes lesen und neue Bewertung bis Genehmigung aussetzen.

# Runde 4 · T07–T10 · Quellen und Prüfmechanismen

S7-AC16 an D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Pnnn bezeichnet A23-Pnnn mit den in abdeckung.csv ausgewiesenen Berichtszeilen. Die Original-AC dokumentieren Befehle, Werkzeugversionen, Inputs und D-Fundstellen. Eigene Wiederholung in U19 separat ausgewiesen. Abnahmekriterien sind Vorschläge.

## [D13 · Eine Versionsquelle je Auswahl](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L387-L391) · REFACTOR

P015,034,073,079,104,105,110. scripts/versions.mjs:167–211 liest versions.json und leitet unter anderem Runtime- und Ops-Ausgaben ab. P104 vergleicht 82/82 aktuelle Ausgaben bytegleich. Vom historischen 45er-Profil teilen 44 den Pfad, nur sechs den Inhalt. Aktualisieren des alten Hashes wäre keine Lösung. API-Minimum, Build-ARG, direktes Chart und GitOps-Ziel dürfen legitim verschieden sein. P079 nennt im Migrationsziel 18.6 gegenüber 18.7.0 im Chart.

Abnahme mit genau einer Versionsänderung pro zuständigem Manifest. Zweimal aus sauberem Stand ableiten und Differenz gegen erwartete Verbraucher prüfen. Explizites Override sichtbar und auf seine Auswahl begrenzt. SMB, Argo, fünf abweichende Helm-Bindungen und Runtime-/Ops-Werkzeuge gegen tatsächlich gewählte Quellen testen. Dokumentationsindex verweist auf Eigentümer statt zweiter Werteliste. Bei Teilfehler zusammengehörige alte Ausgaben bewahren. Laufende Version und Migrationsverträglichkeit offen.

## [D14 · Offline-Eingänge und Erwerb](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L393-L397) · REFACTOR

P004–006,008,094–096,101,122. Der Offline-Lock hat einen eigenständigen Nutzen. P006 pullChart:128–140 und deriveArtifact:153–198 akzeptieren vier Originale und weisen abweichende CSI-Bytes ab. P004 lässt dagegen nach Abbruch eine partielle CRD-Map zurück. Der SPIRE-Direktdefault deckt nicht jede Auswahl. Go- und GOROOT-Pins, neun Observer-Quellen und die historische Zweckbindung weichen ab. P096 prüft den Modulcache je Rolle erneut.

Erwerb und reine Auswertung trennen. Hash von Archiv und gewähltem Member sowie Modus und Herkunft erhalten. Zuerst Version und benötigte Operation auswählen. Fehlender Empfang, unbekannte Rolle, Drift und Timeout getrennt diagnostizieren. Helm, tar und Go befristen, nach Signal aus leerem und warmem Zustand dieselben Ergebnisse verlangen. Keine unfertige Map veröffentlichen. Cache einmal je unveränderter Eingabemenge nur übernehmen, wenn Gegenprobe mit geänderten Bytes sicher stoppt und weniger Arbeit messbar ist. Kein Beleg für ungenutzte externe Archive.

## [D15 · Vollständige Ausgabe statt paarweiser Teildateien](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L399-L403) · IMPROVE

P108,124,127. scripts/docs-common-error-catalogue.mjs:80–83 schreibt pro Seite. Zwei JSON-Eingänge fehlen. P108 zeigt einen Quellverweis ausserhalb der Projektwurzel trotz Katalogprüfung. P124 koppelt die Abnahme an eine feste Anweisungszahl und frühere Pfade. P127-B hinterlässt nach render-Fehler STOP zwei leere Dateien und beim zweiten Versuch SDK_REFERENCE_STAGE_OUTPUT_EXISTS. Bei einer Zeile mit abschliessendem LF akzeptiert P127-D Zeile 2 fälschlich.

Zusammengehörige Ausgaben vor Austausch vollständig prüfen. Eine gültige einzelne Zeile akzeptieren, Zeile 2 und fremde Quelle ablehnen. Beim Beispiel Operation statt Anzahl prüfen. Fehler zwischen beiden Dateien injizieren, vorherige Ausgabe muss lesbar bleiben, Wiederanlauf darf keine leeren Platzhalter übernehmen. Nur bei tatsächlich gemeinsamen Veröffentlichungsgrenzen zusammenfassen. Aktiver Statuscheck ersetzt keine SDK-Freigabe. Bedarf der alten Kompatibilitätsaufrufe offen.

## [D16 · Fristen für historische Testprozesse](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L413-L415) · REFACTOR

R5T04 A24-P020 F04 und P021 F03/04. Eltern der Compiler- und Review-Proben warten unbegrenzt oder vergeben summiert zu lange Teilfristen. Vollständige Laufdaten erschweren sichere Diagnose. Im jeweiligen Testaufruf das Restbudget des Elternprozesses weitergeben (P12/P17), keine zusätzliche Runner-Schicht. Hängendes Kind vor Fristende abbrechen und bereinigen, Timeout von fachlicher Ablehnung trennen. Nur Fall, Versuch, Komponente, Limit, Code, Wirkung und nächsten Schritt ausgeben. Prüfen, dass kein Kind verbleibt, der Beleg unvollständig bleibt und ein frischer Lauf erfolgreich ist.

## [J01 · Graph und Parallelität](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L5-L13) · KEEP

S5/A08-P002.md 26–29,43–47 prüft den Pin vor Resume. S3/A08-P003.md 10–15,29 erreicht über die direkte API nach Mutation Peak 2 bei Snapshot 1. Der Loop wartet auf das Batch. Separat begrenzt der Transport einen formal grösseren Plan über Grant-Schlüssel.

[S3-A08-P003-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L52) · [S2-A03-P009-F02](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L30)

D · [skills/nova/core/execution/engine-run.ts:21-33](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/engine-run.ts#L21-L33) · [skills/nova/core/execution/runner.ts:52-61,72](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/runner.ts#L52-L61) · [skills/nova/core/execution/graph.ts:50-54](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/graph.ts#L50-L54) · [skills/nova/core/execution/pipeline-loop.ts:23-32,86-102](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/pipeline-loop.ts#L23-L32) · [skills/nova/core/test-gates/remote-dispatch.ts:35-38](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/test-gates/remote-dispatch.ts#L35-L38) · [contracts/pipeline-test-gate/v1/schemas/pipeline-test-gate.v1.schema.json:748-753,1599-1604](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/contracts/pipeline-test-gate/v1/schemas/pipeline-test-gate.v1.schema.json#L748-L753)

**KEEP** · Nova muss erfüllte Abhängigkeiten, reine Reparaturziele und Rückwege kennen. Job-Parallelität kennt diese Regeln nicht. Breite ausschliesslich vom Pin nehmen. Dynamische Erweiterung nur als validierte neue Graphrevision. Vor Wegfall der zweiten Lesestelle bei 1→2 Peak ≤1, null Frühstarts, identische Rückwege und 1024/1025-Kontrolle vor Dispatch. Vorigen Runner nur für dessen fixierte Runs verwenden.

## [J02 · Abbruch und Lebensdauer](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L15-L23) · REFACTOR

Frühe Ablehnung von Promise.all kann die Schreibsperre vor dem Ende eines Geschwisters freigeben. Umgekehrt kann Startbereinigung trotz Abbruch warten. Regulärer Shutdown besitzt eine andere Wartegrenze.

[S5-A08-P002-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L58) · [S4-A08-P001-F01](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L50)

D · [skills/nova/core/execution/pipeline-loop.ts:23-32](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/pipeline-loop.ts#L23-L32) · [skills/nova/core/execution/run-mutation.ts:7-20](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/run-mutation.ts#L7-L20) · [skills/nova/core/execution/adapter-startup.ts:145-165](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/adapter-startup.ts#L145-L165) · [skills/nova/core/execution/adapters.ts:79-82](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/adapters.ts#L79-L82)

**REFACTOR** · Nova stoppt neue Starts, fordert Abbruch an und gleicht laufende Versuche einzeln innerhalb einer Frist ab. Unklarheit dauerhaft sperren. A wirft, B langsam oder ignoriert Abort, danach Neustart. Keine überlappenden Wiederholungen, jede ID terminal oder gesperrt. Job-Deadline begrenzt nur die Ausführung. Zurück auf seriell erst nach Abgleich.

## [J03 · Ergebnis und Retry](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L25-L33) · REFACTOR

Nach Sync simulierte Störung führt zu passed und retry. Ein Fence-Fehler nach Rückkehr kann als failed gespeichert werden. Getrennte Catch-Grenzen, keine nachgewiesene doppelte externe Wirkung. Recovery sperrt bereits bestimmte unklare Effekte.

[S3-A08-P003-F02](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L53) · [S4-A07-P004-F02](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L23)

D · [skills/nova/core/execution/stage-executor.ts:42-52,124-131](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/stage-executor.ts#L42-L52) · [skills/nova/core/effects/durable-invocation.ts:113-117,131-140](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/effects/durable-invocation.ts#L113-L117) · [skills/nova/core/execution/adapters.ts:61-64](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/adapters.ts#L61-L64) · [skills/nova/core/execution/effect-recovery.ts:8-29](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/effect-recovery.ts#L8-L29)

**REFACTOR** · Nova trennt Fachfehler, Infrastruktur und Journalfehler. Vor Wiederholung Quittung gegen Run, Stage, Attempt und Job-UID abgleichen. Anfangs kein automatischer Job-Retry bei externen Effekten. Verlust vor und nach Commit testen. Maximal ein Endurteil je Versuch und kein Neuaufruf bei unbekanntem Ausgang. Bei Regression manuell gesperrter Abgleich.

## [J04 · Live und Replay](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L35-L43) · REFACTOR

Live sortiert Reparaturen hinter Geschwister. Replay entscheidet früher. S5/A07-P005.md 17 zeigt im synthetischen Präfix für c pending → succeeded mit alten Fakten → pending. Separater S7-Quellbefund ohne eigene Fremd-ID ist der gegenseitige Wertimport von repairRequest und recordRepairOrder. Kausalität offen.

[S5-A07-P005-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L43)

D · [skills/nova/core/execution/pipeline-loop.ts:26-32](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/pipeline-loop.ts#L26-L32) · [skills/nova/core/lifecycle/recovery-state.ts:50-70,128-155](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/lifecycle/recovery-state.ts#L50-L70) · [skills/nova/core/lifecycle/remediation.ts:3,15-44](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/lifecycle/remediation.ts#L3) · [skills/nova/core/lifecycle/repair-budget.ts:3,33-39,86-95](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/lifecycle/repair-budget.ts#L3)

**REFACTOR** · Lifecycle besitzt eine Regel für die Gültigkeit nach Reparatur. Reine Request-Konstruktion von der Ledger-Mutation trennen, damit eine neue Reparaturart keinen zweiten Ablauf braucht. Jedes Präfix und beide Endreihenfolgen gegen Live prüfen. Zyklus beseitigt und null alte Fakten nach Invalidierung vor Umschaltung. Originaljournal behalten und bei Abweichung Replay sperren.

## [J05 · Native Worker](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L45-L53) · VERIFY

Lokale Reservierung und spätere Bindung sind getrennt. 520 Bytes genügen im synthetischen Fall nur für den ersten Write, 4096 für beide. Separat verliert Flush Diagnose. Quittung, Recovery und Summenbudget gehen über einen Podstatus hinaus.

[S3-A05-P006-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L26) · [S5-A05-P005-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L21)

D · [skills/worker/core/worker/native-attempt-executor.ts:21-44,53-59](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/worker/core/worker/native-attempt-executor.ts#L21-L44) · [skills/worker/core/worker/native-worker-process.ts:71-77](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/worker/core/worker/native-worker-process.ts#L71-L77) · [skills/worker/core/worker/native-worker-ownership.ts:221-250](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/worker/core/worker/native-worker-ownership.ts#L221-L250) · [skills/worker/core/worker/resource-reservations.ts:25-35](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/worker/core/worker/resource-reservations.ts#L25-L35) · [skills/worker/core/worker/ownership-store.ts:157-169](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/worker/core/worker/ownership-store.ts#L157-L169) · [skills/worker/core/worker/native-process-output.ts:15-25](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/worker/core/worker/native-process-output.ts#L15-L25) · [skills/worker/core/worker/native-output-spool.ts:50-66](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/worker/core/worker/native-output-spool.ts#L50-L66) · [skills/worker/core/worker/native-worker-process.ts:132-137](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/worker/core/worker/native-worker-process.ts#L132-L137)

**VERIFY** · Worker-Team vergleicht kurzlebigen Job je freigegebenem Versuch mit nativem Start. Requests, Limits und Deadline für Podressourcen nutzen. Vor Wechsel Endzähler, Taskgrenzen, Quittung oder Sperre nach Prozessverlust nachweisen. Vor Entfernung null native Aufrufer, offene Claims oder unverrechnete Starts. Nur neue Versuche zurück auf nativ, laufende beim Besitzer beenden.

## [J06 · Singleton und Skalierung](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L55-L63) · IMPROVE

Nova und Prism-Agent lassen sich in der Renderprobe dreifach mit denselben Claimnamen erzeugen. Buster mit Runtimepersistenz hat eine eigene Grenze. Kein Nachweis aktiver Mehrfachschreiber.

[S5-A20-P004-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L60)

D · [charts/kubeclaw/values.yaml:129-130](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/kubeclaw/values.yaml#L129-L130) · [charts/kubeclaw/templates/deployment.yaml:13-15,1742-1757](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/kubeclaw/templates/deployment.yaml#L13-L15) · [charts/kubeclaw/templates/buster-runtime-pvc.yaml:1-3](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/kubeclaw/templates/buster-runtime-pvc.yaml#L1-L3)

**IMPROVE** · Chart-Verantwortliche trennen zustandsbehafteten Schreiber von Jobbreite. 0, 2 und 3 im Singletonmodus ablehnen, 1 und Neustart ohne Doppelbesitz prüfen. Begrenzung erst bei erwiesenem unabhängigem Besitz aufheben. Rückweg eine Replik und bisherige Claims.

## [J07 · Besitz und Cleanup](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L65-L73) · KEEP

Unklare Ingress-Reservierung nach 503 sperrt erneuten POST. Der andere Pfad liest zurück, verliert dabei die POST-Ursache. Namespace-Poll serialisiert andere Leases. Wiederholte Reads bei unverändertem Status sind ein separates Kostenproblem.

[S5-A20-P016-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L61) · [S2-A20-P017-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L61) · [S5-A20-P016-F03](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L63) · [S2-A20-P017-F02](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L62)

D · [cmd/buster-namespace-controller/exposure-generation.go:34-65](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/cmd/buster-namespace-controller/exposure-generation.go#L34-L65) · [cmd/buster-namespace-controller/demo-readiness-lifecycle.go:87-99,164-185](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/cmd/buster-namespace-controller/demo-readiness-lifecycle.go#L87-L99) · [cmd/buster-namespace-controller/test-secrets-store.go:52-68,138-155](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/cmd/buster-namespace-controller/test-secrets-store.go#L52-L68) · [cmd/buster-namespace-controller/main.go:231-260,1523-1538](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/cmd/buster-namespace-controller/main.go#L231-L260)

**KEEP** · Der Controller muss Besitz, Generation und Löschung der externen Ressourcen bestätigen. Job-TTL räumt diese Verantwortung nicht ab. Cleanup neu einplanen, aktuelle Prüfung vor Mutation erhalten. 503 vor und nach Speicherung mit Neustart und Fremdbesitz, null Doppelwrites, B vor zweitem Poll von A, weniger als 23 Reads bei sechs Kindern, 404 als Löschbeleg. Vorigen Poll mit gesperrten ungeklärten Vorgängen reaktivieren.

## [J08 · Abnahme](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L75-L83) · IMPROVE

Coverage-Lücke und Testfehler können request_fix teilen. Evaluator fasst skipped, advisory_failure und passed zusammen. Ein abgeschlossener Versuch mit übersprungenem Outcome kann in der Gegenprobe als bestanden erscheinen. Unabhängiges Beispiel für Exit 0 ohne Zielerreichung ist abgelaufenes Enrollment.

[Q003](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L4) · [Q005](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L5) · [S2-A03-P009-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L6) · [S4-A20-P023-F03](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L48)

D · [contracts/pipeline-test-gate/v1/src/gate-decision.ts:40-50,85-97,115-120](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/contracts/pipeline-test-gate/v1/src/gate-decision.ts#L40-L50) · [contracts/pipeline-test-gate/v1/src/coverage.ts:98-112](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/contracts/pipeline-test-gate/v1/src/coverage.ts#L98-L112) · [skills/nova/core/test-gates/remote-result-authority.ts:72-80,152-161](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/test-gates/remote-result-authority.ts#L72-L80) · [gitops/platform/familyclaw-initialization/telegram-enrollment.yaml:37-45,65](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/platform/familyclaw-initialization/telegram-enrollment.yaml#L37-L45) · [gitops/platform/familyclaw-initialization/telegram-enrollment.mjs:66-79](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/platform/familyclaw-initialization/telegram-enrollment.mjs#L66-L79)

**IMPROVE** · Nova bindet Pflicht-AC, Revision und Ergebnis. Forge liefert Implementierung, Echo beurteilt Änderungen, Buster prüft unabhängig. Reasoning nur bei fachlicher Mehrdeutigkeit. Fehlende Evidenz nicht als Codefehler zurückgeben. Bei passed, failed, skipped, advisory, leer und expired nur echte Pflichtwirkung freigeben. Alte boolesche Sicht erst ohne entscheidende Leser entfernen. Bei Regression Freigabe stoppen und Rohbelege erhalten.

## [J09 · Dispatch](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L85-L93) · REFACTOR

Die Queue hängt am Kontext, pro Signal entsteht eine neue Hülle. Startabstand, Session-Wiederanschluss und Rollenziele liegen auf unterschiedlichen Ebenen. Der E2E-Grantfall umfasst sechs Ziele und belegt keine produktive Rollenzuordnung.

[S4-A16-P005-F01](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L24) · [S4-A16-P005-F02](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L25) · [S4-A16-P005-F03](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L40)

D · [skills/common/plugins/runtime-dispatch/src/openclaw.ts:185-243,270,282-300](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/runtime-dispatch/src/openclaw.ts#L185-L243) · [skills/common/plugins/runtime-dispatch/src/openclaw-cleanup.ts:7-14](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/runtime-dispatch/src/openclaw-cleanup.ts#L7-L14) · [skills/common/plugins/runtime-dispatch/src/openclaw-session.ts:73-93,123-131,150-159](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/runtime-dispatch/src/openclaw-session.ts#L73-L93) · [tests/verification/e2e/run-v2-production-pipeline.mts:92-124,241-401](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/tests/verification/e2e/run-v2-production-pipeline.mts#L92-L124)

**REFACTOR** · Dispatch verwaltet Startabstand je Controller, Nova das Gesamtbudget. Je Rolle nur vereinbarte Ziele. Ein langsamer Controller darf einen zweiten nicht anhalten. Vor Ersatz durch Job-Admission gemeinsame und getrennte Controller, Abbruch und fremdes Ergebnis testen. Null Unterschreitungen und keine Abnahme fremder Identität. Bei Rücknahme neue Starts drosseln und bestehende Sessions abgleichen.

## [J10 · Graphbildung und Dateibesitz](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L95-L103) · REFACTOR

J01 und P01 beginnen schon vor der Laufzeit. Der Compiler prüft Besitzpräfixe und Anforderungsbezüge, sortiert Module stabil und verbindet die nächste Implementierung mit dem vorherigen Test. Die Breite ist 1. Der HTTP-Testgraph kann unabhängige Module hinter der vorigen Forge einordnen. Beide Wege publizieren über einen gemeinsamen Stand. Die Abgabe verlangt dagegen den Endstand je Modul. Q004, R2S1/A09-P012.md 24–32,56.

Belege · S3-A08-P003-F01 · S2-A03-P004-F01

D · `skills/nova/project/compiler.ts:56-85,89-150,180-192` · `skills/nova/project/coverage.ts:41-66` · `tests/verification/e2e/run-v2-production-pipeline.mts:181-192,594-657` · `contracts/delivery-manifest/v3/src/index.ts:126-135`

**REFACTOR** · Nova plant harte Verträge, Schreibkonflikte einschliesslich gemeinsamer Lockfiles und Publikationsfolge getrennt. Erst Prüfungen unveränderlicher Modulstände in eigenen Jobs überlappen. Forge schreibt, Echo und Buster prüfen separat mit vorab festgelegten AC und unabhängig entwickelten Tests. Spezialgraph erst bei gleicher HTTP-Abnahme, eindeutigem Integrationsdigest und null Starts vor erfüllten Kanten abbauen. Bei Konflikten neue Runs seriell starten.

## [J11 · Reparatur nach Finalprüfung](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L105-L113) · IMPROVE

R2S1/A09-P012.md 31,57 meldet bei injiziertem request_fix für Blueprint und drei Finalstufen achtmal STAGE_REMEDIATION_UNDECLARED in Erstentscheidung und Replay. test-api besitzt einen Rückweg. Q014. Davon getrennt ersetzt Sync fehlende Arrays durch leere. Preflight kann früher ablehnen. Kein realer Fehlerlauf belegt.

Belege · S3-A09-P003-F01 · Q003 · S5-A07-P005-F01

D · `skills/nova/project/compiler.ts:73-85` · `skills/nova/project/coverage.ts:44-56` · `skills/nova/project/source.ts:49-65` · `skills/nova/plugins/blueprint-sync/src/stage.ts:27-28,56-59` · `skills/nova/core/lifecycle/reducer.ts:86-89` · `skills/nova/core/lifecycle/recovery-state.ts:50-70`

**IMPROVE** · Nova validiert zulässige Rückwege vor Dispatch. Fehlende Pflichtbelege blockieren. Nur bei fachlich mehrdeutigem Ziel entscheidet ein Reviewer, niemals automatisch das letzte Modul. Alle acht Varianten plus fehlende und leere Arrays gegen Erstlauf und Replay prüfen. Bei Abweichung Journal sperren, vorherigen Graph samt Leser behalten.

## [J12 · Projektfreigabe und Wiederanlauf](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L115-L123) · REFACTOR

Ein bestandener Bericht mit nicht blockierenden Findings führt in den Freigabepfad. Blocking wird zuvor abgewiesen. Bei Findings erfordert approved einen Grund, den das generische Beispiel nicht erläutert. Erneute Berechnung von expiresAt verändert die Anfrage. Nach simulierter Publikationsstörung scheitert gleicher Schlüssel am Vergleich, neuer Schlüssel erzeugt zweiten Wait. Direkte Adapterprobe R2S3/A09-P007.md 28, kein Beleg automatischer Wiederholung. J03 betrifft die andere Seite des Commits.

Belege · S3-A09-P007-F01 · S3-A09-P007-F02 · S1-A07-P003-F01 · S3-A08-P003-F02

D · `skills/nova/project/source.ts:49-65` · `skills/nova/plugins/human-approval/src/architecture-approval.ts:51-60,87-98,113-133` · `skills/nova/plugins/human-approval/README.md:23-48` · `skills/nova/plugins/human-approval/src/stage.ts:19-54` · `skills/common/plugins/wait-store/src/adapter.ts:213-222`

**REFACTOR** · Nova liest bestehenden Wait samt Frist, Version und Entscheid wieder und gleicht Publikation ab. Kein Job-Retry darf einen zweiten Entscheid auslösen. Erst nach Antwortverlust und Neustart genau ein Wait und ein gültiger Entscheid oder explizite Sperre. Bei Regression ursprünglichen Schlüssel und manuelle Klärung erhalten.

## [J13 · Projektimport und Graphänderung](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L125-L139) · KEEP

Die Scaffold-Prüfung baut Modul- und Gate-Mengen pro Modul neu auf. Das Scaffold akzeptiert im Test Selbstkante und fehlende Reihenfolge. Der Compiler weist die Selbstkante ab. Import verlangt Version 1 und neue Run-ID, verwirft Laufzeitstatus. Resume prüft gespeicherte Modi und den Graph. Q010/Q011, R2S1/A09-P012.md 26,32,58 und R2S5/A09-P014.md 39–40. Historischer Leser und Neulauf haben verschiedene Verbraucher.

Belege · S3-A09-P013-F01 · S5-A09-P014-F01 · S5-A09-P014-F03 · S5-A09-P014-F04 · S3-A08-P003-F01

D · `skills/nova/project_setup/tools/progress-scaffold-validation.ts:70-83,111-118,154-174` · `skills/nova/project/compiler.ts:137-150` · `skills/nova/project/legacy-import.ts:26-43,48-74` · `skills/nova/project/cli.ts:14-16,33-37` · `skills/nova/project/recovery.ts:36-51` · `skills/nova/project_setup/progress-json.md:28-47` · `skills/nova/core/execution/engine-run.ts:21-33`

**KEEP** · Die beiden Mengen können je Eingabe einmal gebildet werden, sofern identische Diagnosen erhalten bleiben. Der versionierte Resume-Leser erhält bestehende Runs. Übernahme fremder Laufzeitdaten beim Import würde diese Garantie aufheben. Neue Graphversion nur mit explizit weiterverwendbaren, invalidierten und laufenden Versuchen zulassen. Selbstkante, Nullmodul, geänderte Kante und Neustart prüfen. Decoder erst nach null fortsetzbaren Altständen und Archiv-Restore entfernen. Vorherigen Leser mit Originalsnapshots zurückspielen.

### S7-AC7 · Gegenprobe zur Planung

Zu J10, Q004 und S3-A08-P003-F01. D skills/nova/project/compiler.ts:137–150 in V8 ohne Typangaben und Non-null-Assertion. Zwei Maps mit ui,api und api,ui ohne Kanten. Erwartete und tatsächliche Reihenfolge beide Male api,ui. api mit Abhängigkeit api liefert PROJECT_DEPENDENCY_CYCLE, mit unknown PROJECT_DEPENDENCY_UNKNOWN:unknown. Das beweist die Sortierung. Die serielle Verkettung entsteht anschliessend in Zeilen 180–190.

Zusätzliche Grenzprobe zu J10 ohne neue Fremd-ID. D skills/nova/project/compiler.ts:116–118 begrenzt Module auf 128. skills/nova/project/source.ts:37–42 vereinigt Pflichtdateien und FORGE.md, skills/common/plugin-runtime/sdk/src/review-subject.ts:26–35 erlaubt 128 eindeutige Pfade. Isolierte V8-Probe des Compilerprüfers mit m0 bis m126 bzw. m127 ohne Substeps, jeweils ohne und mit arch.md. Ist 127, 128, 128, REVIEW_SOURCE_INVALID, wie nach Pfadgrenze erwartet. Kein vollständiger Projektlauf. **IMPROVE** · Vor Planung effektive Pfadzahl ausweisen. Erst nach Prüfung von Duplikaten, Substeps und 127/128/129 Pfaden bisherige generische Diagnose ablösen. Grenze beibehalten und keine Pfade abschneiden.

## [J14 · Arbeitsstand vor einem Merge](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L141-L152) · KEEP

**KEEP** · S6 D1/D3/D5

**D und bestätigte Beobachtung.** Forge braucht geschützte Quellbytes und einen eindeutig zugeordneten Rückweg. Fremder Attempt und falsche Bytes scheiterten ohne Änderung, beim gebundenen Merge stimmte der zweite Elternteil. Das zweite remove scheiterte. Beim lokalen Worker führte Antwortverlust nach Write trotz drei erlaubter Versuche zu einem Dispatch, Journalreferenz und null Removes.

`skills/common/plugins/git-workspace/src/operations.ts:12–48,75–113` · `skills/common/plugins/git-workspace/src/review-source.ts:6–40` · `skills/common/plugins/git-workspace/src/workspace-ownership.ts:22–34` · `skills/nova/plugins/implementation-agent/src/stage.ts:13–79,95–150`  
R3S1/A10-P001.md:16–17 S1-A10-P001-F02 · R3S4/A10-P003.md:20–22 S4-A10-P003-F02

**Vorschlag.** Lease, Parent, Digest und separate Cleanup-Quittung über jeden Wechsel des Ausführungsorts erhalten. Sonst kann eine Wiederholung einen fremden Stand übernehmen. J07/J10 um die Unterscheidung zwischen Merge und Freigabe des Arbeitsplatzes ergänzen.

**Abnahme und Rückweg.** AC04/05 und AC1003-B/R mit vertauschtem Owner, HEAD und verlorenem ACK wiederholen. Höchstens eine Wirkung, keine Freigabe ohne Quittung. Alte Zuordnung bis null offene Besitzer lesbar halten, bei Drift Arbeitsplatz sperren und am Journal abgleichen.

## [J15 · Echo erneut prüfen ohne erneuten Modellaufruf](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L154-L165) · KEEP

**KEEP** · S6 D5/D6

**D und bestätigte Beobachtung.** Beim Repository-Audit mit Adaptern folgte auf einen Dispatch ein Cachetreffer ohne weiteren Dispatch. Geänderter Inhalt und falsche Baselinegrösse wurden zurückgewiesen. Explizit leere Pfadauswahl kann bestehen. AC1108-R liefert mit bewusst abweichendem Executor zuerst last, beim Resume first aus dem Checkpoint. Beide Stränge beobachten die Differenz, Produktionshäufigkeit unbekannt.

`skills/nova/plugins/review/src/repository-audit-stage.ts:584–614,654–680` · `skills/nova/plugins/review/src/review-content-cache.ts:40–49,82–118,141–189`  
R3S1/A11-P007.md:16–17 S1-A11-P007-F01 S1-A11-P007-F03 · R3S4/A11-P008.md:22 S4-A11-P008-F01 · R3S5/A11-P016.md:33,47–65 S5-A11-P016-F03

**Vorschlag.** Gebundene Prüfung als Teil von J04 erhalten. Eine erneute Modellantwort wäre kein reproduzierbarer Abgleich. Quelle, ausgewählte Pfade, Policy, Protokoll und Laufzeit gemeinsam binden. Den endgültigen Befund mit der gespeicherten Antwort vergleichen.

**Abnahme und Rückweg.** repository-audit-stage und revalidation aus AC02/03 mit Zähladapter, leerem Scope, Inhaltswechsel und divergierender Rückgabe prüfen. Identisch genau ein Treffer, sonst keine Freigabe. Alte Belege isoliert erhalten, abweichende Revision neu prüfen.

## [J16 · Urteil je Anforderung](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L167-L178) · REFACTOR

**REFACTOR** · S6 D6

**D und bestätigte Beobachtung.** Echo unterscheidet fremde Quellen als incomplete. Ohne Vorschlag führen satisfied, unverified und violated zu leeren Folgen. Bei gleichem Fingerprint kann die erste sortierte Job-ID den Widerspruch entscheiden. Beim Dispatch mit maxRetries=1 ergaben unresolved einen und simuliertes unavailable zwei Aufrufe.

`skills/nova/plugins/review/src/scalable-review-verification.ts:142–167,179–195,364–389` · `skills/nova/plugins/review/src/scalable-review-execution.ts:28–50` · `skills/nova/plugins/review/src/review-verdict-policy.ts:29–52`  
R3S2/A11-P013.md:26–32 S2-A11-P013-F01 S2-A11-P013-F02 · R3S1/A11-P018.md:9–11 

**Vorschlag.** Nova braucht vor dem Reduzieren ein Urteil pro Pflichtanforderung. Belegprüfung, Scope und begrenzte Eskalation erhalten. Vorschlagserzeugung und Entscheidung trennen, damit eine neue Prüfrolle keine fremde Prioritätsliste ändern muss.

**Abnahme und Rückweg.** AC13-1 bis 3 und AC01–03 mit beiden ID-Reihenfolgen als feste Eingaben wiederholen. Widerspruch und fehlende Quelle sperren immer, unresolved einmal, unavailable bis zwei Versuche. Altprojektion bis Parität lesbar, bei Konflikt keine Übernahme.

## [J17 · Pflichttest vor Testagent](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L180-L191) · KEEP

**KEEP** · S6 D4/D5/D6

**D und bestätigte Beobachtung.** Buster liefert an Nova. Im Stage-Double schreibt passed zweimal, bei deaktiviertem Agenten ohne Dispatch, sonst mit einem. failed und cancelled schreiben einmal ohne Dispatch, fremder Run gar nicht. completed mit leerem Pflicht-JUnit scheitert. Ein vorgeschaltetes skipped kann ohne geplante Begründung zum Gesamterfolg beitragen.

`skills/nova/plugins/buster-quality-gate/src/stage.ts:14–70` · `skills/nova/core/test-gates/remote-result-authority.ts:70–81,140–189` · `skills/buster/engine/test-gates/runner.ts:494–538,1469–1513`  
R3S5/A12-P012.md:11–18,28–37 S5-A12-P012-F02 · R3S3/A12-P010.md:32–33,60–69,91–92 S3-A12-P010-F01 · R3S2/A12-P008.md:19 

**Vorschlag.** Bericht vor Reasoning und eindeutige Pflicht-ID bewahren. Ein Modell kann fehlende Ausführung nicht beglaubigen. Unabhängige Testautoren fixieren Plan, Belegtypen und zulässige Ausnahmen vor Implementierung. Nova prüft Ausnahmen gegen die Planrevision. Opt-out allein beweist kein Replay.

**Abnahme und Rückweg.** AC12-B und AC08-B mit null, einem und doppeltem x, Skip ohne Grund, nur Skips und errored jeweils blocking/advisory. Keine unbelegte Pflichtlücke grün. Nach erstem Write und nach Dispatch abbrechen, bestätigte Bytes ohne Modell erneut auswerten. Bei unklarer Quittung Altbericht nur anzeigen und sperren.

## [J18 · Versand, Arbeit und dauerhafte Ablage](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L193-L204) · REFACTOR

**REFACTOR** · S6 D1/D3

**D und bestätigte Beobachtung.** Früher Reject kann die Fixture eines späten Tasks verfehlen. Fehler beim Speichern nach Arbeit und Fehler nach dauerhafter Ablage haben verschiedene Wiederanlaufpunkte. Beim 404-Double erschien GET, POST, POST, POST. Das belegt keine mehrfach ausgeführte Arbeit.

`skills/buster/engine/test-gates/runner.ts:865–899,1045–1052,1613–1620,1640–1668,1703–1712,1847–1863` · `skills/nova/core/test-gates/dispatch-operation.ts:38–54` · `skills/nova/core/test-gates/remote-dispatch-store.ts:1–152`  
R3S2/A12-P008.md:13–21 S2-A12-P008-F01 S2-A12-P008-F02 · R3S3/A12-P010.md:48–71 S3-A12-P010-F02

**Vorschlag.** J03/J09 konkretisieren. Buster wartet laufende Tasks vor Cleanup ab und quittiert das gespeicherte Ergebnis. Nova gleicht stabile ID, Digest und Journal vor Neuversand ab. Ein zusätzlicher Scheduler würde die fehlende Quittung nicht ersetzen.

**Abnahme und Rückweg.** Zwei Tasks, einer spät, einer reject, Speicherfehler vor und nach Commit, verlorenes ACK. Null vergessene Fixtures, je Schlüssel eine Wirkung oder explizit unklar. Nur neue Läufe umstellen, bei Abweichung alten Stand für neue Läufe nutzen. Retention bleibt offen.

## [J19 · Fixture nach Absturz wiederfinden](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L206-L217) · KEEP

**KEEP** · S6 D2/D3

**D und bestätigte Beobachtung.** Fünf Journaltests decken unter anderem SIGKILL, konkurrierende Reservierung und Recovery ab. Ohne Besitznachweis drohen verwaiste Ressourcen. Readiness akzeptierte passed plus Fehlzähler. Der frühe Pod-Pfad meldete bei a und b das angeforderte a. Spätere Kontrollen begrenzen die Aussage. Query-Timeout kann als failed erscheinen.

`skills/buster/engine/test-gates/native-fixture-journal.ts:83–95,159–164` · `skills/buster/engine/test-gates/native-fixture-state.ts:67–71` · `skills/buster/engine/test-gates/kubernetes-fixture-runtime.ts:851–884` · `skills/buster/engine/test-gates/kubernetes-runtime-security.ts:145–168` · `skills/buster/plugins/kubernetes-fixture/src/provider.js:157–177`  
R3S4/A12-P006.md:20–30 S4-A12-P006-F01 · R3S1/A12-P005.md:24–25 S1-A12-P005-F01 · R3S2/A13-P010.md:20–24 S2-A13-P010-F01

**Vorschlag.** Reservierung, Quoten und Wiederöffnung unabhängig vom Backend sichern. Bei Buster beobachtete Identität getrennt von Soll und Lease ausgeben, technische Störung vom fachlichen Fehlschlag unterscheiden. Setup ohne Testfälle gesondert spezifizieren.

**Abnahme und Rückweg.** AC1206-J, AC125-A/B und AC13-10A–C mit Lease-Wechsel und widersprüchlichen Summen nach Reopen kombinieren. Keine fremde Identität und kein grüner Fehlzähler. Altes Journal bis erfolgreichem Restore behalten, unklare Lease sperren. Kein realer Clusterbeleg.

## [J20 · Revisionsfeste Modulprüfung](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L219-L234) · KEEP

**KEEP** · S6 D5/D6

**D und bestätigte Beobachtung.** Lint prüfte Commit a trotz Arbeitsdatei b, räumte nach Throw auf und erkannte Rück- und Selbstkante unabhängig von der Reihenfolge. Das schützt parallele Änderungen vor Verwechslung. Beim Hadolint-Double blieb ein Objekt statt Array ohne Befund. Einen leeren Toolbericht akzeptierte die direkte Stage trotz strengerem Validator.

`skills/nova/plugins/lint/src/candidate.ts:7–27` · `skills/nova/plugins/lint/src/engine/architecture-tools.ts:20–119` · `skills/nova/plugins/lint/src/engine/container-yaml-tools.ts:12–62` · `skills/nova/plugins/lint/src/stage.ts:29–54,83–102`  
R3S2/A14-P005.md:20–28 S2-A14-P005-F01 · R3S3/A14-P009.md:28–52 S3-A14-P009-F01

**Vorschlag.** Kandidat und Zyklenerkennung für Modulgrenzen bewahren. Adapter prüft Form, Nova vor dem Schreiben Digest, anwendbare Werkzeuge und Vollständigkeit. Keine Aussage über tatsächlich vorhandene Produktzyklen.

**Abnahme und Rückweg.** AC05-C mit a→b, Rückkante und Selbstkante permutieren. Gültiges leeres Array zulassen, Objekt, fremden Digest und fehlendes Pflichtwerkzeug sperren. Gleiche Fixtures vor Wechsel gegen beide Versionen laufen lassen, bei Drift alten Prüfstand pinnen und Freigabe halten.

# Runde 4 · T04–T06 · S7-AC14

D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Prüfer B hat die 50 A23-Berichte und 164 Blob-IDs mit GitHub fetch_file geprüft. Pnnn verweist auf den kompletten Bericht und dessen AC am Fixstand R4T04–06 einschliesslich Eingaben, Werkzeugen und D-Zeilen. Die Laufwerte sind übernommene Gegenproben. Die Abnahmekriterien sind offen.

## [J21 · Reproduzierbarer Graph](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L236-L240) · KEEP

P043, Q008 als historischer Kontext. skills/nova/core/execution/engine-snapshots.ts:19–31,68–121 und graph-build.ts. Bei umgekehrter Modulfolge sind 13 Stages tiefengleich, unbekannte Kante und Zyklus scheitern. Andere ID führt zu RECOVERY_PIPELINE_ID_MISMATCH, zweiter Write zu RUN_ALREADY_EXISTS. Ohne diese Bindung könnte ein Neustart Arbeit gegen einen veränderten Plan freigeben.

Abnahme mit Nova als Orchestrator. Alten Versuch nach Neustart exakt rekonstruieren. Als Hypothese für P15 eine Folgeversion mit Vorgänger-Digest und zusätzlichem unabhängigen Modul prüfen. Nur abhängige Belege neu verlangen, bei veraltetem Vorgänger oder Zyklus alte Version aktiv lassen. Reale Graphänderung während eines Laufs bleibt unbelegt.

## [J22 · Bedienvertrag und Datenbesitz](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L242-L246) · IMPROVE

P029,045,048,081,082. scripts/deploy.sh:533–550,2763–2777,2804–2835,2858–3066. 39 Dispatcher-Namen stimmen. P029 F03 (P1) zeigt dennoch bei anderer Eingabe als yes bzw. destroy einen Abbruch mit Exit 0. Die Rest-PVC-Auswahl umfasst den Namespace und kann fremde Daten betreffen. Siehe auch S5-A21-P108-F01. 348 gemeinsame, 132 alte und drei neue Skripte begrenzen die Verlässlichkeit statischer Listen.

Vor Ausführung Ziel, Besitzer und Sicherung zeigen. Mit fremdem PVC im selben Namespace muss dieses erhalten bleiben. Abbruch maschinenlesbar und ohne Wirkung, nach Unterbrechung Bestand vor Wiederholung abgleichen. CLI am effektiven Rollenpin inklusive Prism-Schalter, Fixture-Ausnahme und Overwrite gegen Manifest prüfen. Keine echte Löschung ausgeführt. Externe Aliasnutzer vor Entfernung ermitteln.

## [J23 · Aufbewahrung bis zur Übernahme](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L248-L254) · IMPROVE

P051 und P064 je F01 (P1), P074,060. skills/buster/engine/test-gates/run-retention.ts:20–30,64–80,117,150 und run-records.ts:19–45, skills/nova/core/test-gates/remote-result-import.ts:229–260. AC-T05-051 zeigt ohne ACK bei retain_days=2 bereits an Tag 2 Löschung gegenüber Tag 14 im Standard. Geschützte Jobs bleiben. Das alte store.json verfehlt die Ablage jobs/<SHA256(jobId)>/run.ndjson samt results. Ein verspäteter Import kann den Beleg verlieren.

AC-T05-064 und D remote-plan-runtime.ts:52–53 im Buster-Testgate starten die Sammlung sofort und alle 60 Sekunden. run-retention.ts:124–154 legt vor dem Entfernen eine dauerhafte Quittung an und prüft beim Wiederanlauf auch fehlende Header. Daher vor konsistentem Snapshot Schreiber und Sammlung anhalten, jobs samt results und receipts zusammen sichern. Beim Restore eine nach Headerverlust unterbrochene Löschung nur bei Fälligkeit, Ruhe und fehlendem Schutz idempotent fortsetzen. Quittung und Replayfenster prüfen, kein doppelter Import.

Journal je Job und ACK erst nach vollständigem Import bewahren. Vertrag für Ablauf ohne ACK ausdrücklich festlegen. Abnahme per isoliertem Restore vor ACK, vollständige Ergebnisbytes und Digests vergleichen, Konflikt 409, fehlenden Plan oder Stage ohne Quittung beantworten. ACK und späteres 410 zeitlich getrennt belegen. Beim Neustart startup-status vom schreibenden startup trennen (charts/kubeclaw/templates/deployment.yaml:833–846,977–1010). Keine reale Wiederherstellung nachgewiesen.

## [J24 · Zustellgrenzen für Beobachter](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L256-L260) · KEEP

P010,023,039,071. skills/nova/core/telemetry/observers.ts:51–108, core/execution/pipeline-loop.ts:49,142 und run-decisions.ts:77,100,126 unter skills/nova, skills/common/plugins/telemetry-observer/plugin.json:11–42. 31 statt 27 Abos, 27 statt 13 Eingangstypen. run.resumed und stage.scheduled haben Produzenten, run.waiting und run.paused sind im Kern nicht belegt. Ein Typ allein rechtfertigt keine Zustellzusage.

Bewahren, weil optionale Diagnose ausfallen darf und verpflichtende Zustellung die Freigabe beeinflusst. Abnahme mit und ohne Observer, Grant und Redaktion prüfen. best_effort isoliert den Ausfall, required sperrt. Bei Sequenzkonflikt stoppen. Nach Checkpoint keine Doppelzustellung, verlorene Projektion ohne erneute Fachaktion aufbauen. Keine globale Exactly-once-Garantie.

## [J25 · Ausführbares Plugin-Beispiel](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L262-L266) · IMPROVE

P014,016,017,021,047,078. Q009 als historische Lint-Anweisung. skills/buster/plugins/container-build/plugin.json:32–56 deklariert zusätzlich image-manifest. skills/common/plugin-runtime/sdk/src/runtime-agent-task.ts:14–27 unterscheidet terminalOnly ohne Datei von atomarer Ausgabe. 1024 × é akzeptiert, 1025 abgelehnt. Die Beispiele können dadurch trotz erfolgreichem Standardfall eine aktive Variante verlieren.

Abnahme minimal-stage per npm test einschliesslich requested_failure (2/2). Handler ohne optionalen Observer betreiben. Ungültige Ein- oder Ausgabe ablehnen, Rollenprobe befristen. Nach Neustart keine Teildatei als Antwort akzeptieren. Tatsächliche externe Plugin-Nutzung offen.

## [J26 · Rollen und wirksame Zugriffswege](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L268-L272) · IMPROVE

P049,065,067,068,072,080. gitops/production/prism-control-access/resources.yaml:11–22 erlaubt Nova zu Control TCP 8443. packaging/runtime/roles/buster.json:32 ordnet command-runner Buster zu. skills/worker/core/worker/trust.ts:20–51 und P072-J (44/44 lokal) tragen die Peer-Prüfung. Falscher Peer und abgelaufener Claim dürfen keine Annahme auslösen, Neustart keine zweite. Ops-Auswahl aus Chart und Modellversion aus aktivem Pin prüfen. Reale Erreichbarkeit bleibt offen.

Prism separat testen. skills/prism/storage/index.ts:25–61 enthält 19 statt 17 Migrationen. studio/app.tsx:360–362,723,836,939 aus P080 zeigt die Bediengrenze. Chat allein darf weder Präferenz noch Freigabe erzeugen. Explizit speichern und Sitzung nach Neustart prüfen. Keine Gleichsetzung mit der offenen Präferenzentscheidung.

## [J27 · Überholte Pflichtrezepte](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L274-L278) · REMOVE

P002,009,019,032,033,050,056,089–091. Nur die Verpflichtung zu alten AP08- und Generatorrezepten streichen, wenn alle aktuellen Leser erfasst sind. 0/6 AP08-npm-Einstiege und fehlende Quellen bei Q021. .github/workflows/docs-checks.yaml:18–28 über package.json:195–203 zu scripts/docs-reader/build.mjs:11–52,66–70 übernimmt auch Evidenz als Bestand. Ein erfolgreicher Build belegt keine Regeneration.

Dokumentationsverantwortliche prüfen vorab CI, manuelle Nutzung und externe Aufrufer. Ohne altes Ledger müssen Reader, Assets, Diagnose für fremde jobId aus dispatch-operation.ts:13 (P032), negative Parserfälle, Buster-Vorlage und drei passende Abschnitte aus scripts/docs-product-pipeline-reference.mjs:143–162 reproduzierbar bleiben. Bei Lücken historischem Pin folgen und Ablösung aussetzen. Q039 separat prüfen.

## [J28 · Offline-Herkunft](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L280-L284) · REFACTOR

P007,092,093,097,099,100,103,125. scripts/docs-generate.mjs:259,546–553 nur ohne currentSelected. scripts/docs-api-documentation-role-custody.mjs:11876–11894,32755–32769,32812–32832 zeigt 181/345 gleiche Zweckinputs, 136 negative und 28 Fehler. scripts/docs-api-schema-authorities.mjs:107–137 liefert nach Helm-SIGTERM beim Folgeaufruf MISSING ohne erneute Prüfung.

Je Version und Feature eine geprüfte Quelle. Digest, Modus und Mehrfachpfade gegen unabhängige Erwartung prüfen. Parserfrist und Signal getrennt melden, alle Abweichungen sammeln. Erst vollständige Prüfung cachen. Nach Unterbrechung muss der Zweitlauf dem frischen Lauf entsprechen. Externe Wiederverwendung des historischen Generators offen.

## [J29 · Empfänger und Fundstelle](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L286-L290) · REFACTOR

P115–118. scripts/docs-api-product-scope.mjs:880–928 und scripts/docs-kubernetes-core-receiver-contracts.mjs:2129–2133. P115-D liefert ohne zweite Expansion denselben SHA256-Anfang fb93c108. P118 findet drei überlange Bereiche und 73 Wiederholungen. Doppelte Expansion erschwert die Zuordnung zur Quelle.

Abnahme je Version, Kind und Pfad. Typwechsel auch bei bekanntem Go-Typ verwerfen. Null von fehlend unterscheiden, wiederholte Anreicherung bytegleich und Quellbereich exakt. Reale Serverannahme separat prüfen.

## [J30 · Eindeutige Statusverweise](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L292-L296) · IMPROVE

P131,132. scripts/docs-status.mjs:25–105,108–169. Fremde Abhängigkeit abgelehnt, Integrations-ID gleich Original zugelassen, P0 auf P3 unsichtbar und gleiche Titel kollidieren. Am alten Pfad 0/15 Tests, nur in angepasster Wegwerfkopie 15/15. Die aktive Projektion kann dadurch einen anderen Eintrag zeigen.

IDs und Anker global eindeutig, Priorität einmal pflegen. Gleiche Titel mit getrennten IDs darstellen. Widersprüchliche Disposition vor Veröffentlichung sperren, nach Neustart identisch neu rendern. Unveränderten Testpfad vor Übernahme bestätigen.

## [J31 · Gespeicherte Graphsemantik](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L298-L302) · KEEP

R5T04 A24-P020 AC-03–06. skills/nova/project/cli.ts 33–36 wählt für neue Kompilierung v3, compiler.ts 156–161 hat einen Legacy-Default, recovery.ts 37–51 folgt dem gespeicherten Graphen. Erhalten werden diese Revisionsbindung und Ablehnungen. Erneutes Kompilieren beim Resume könnte andere Pflichten einfügen. Sechs Vorgängerfälle und zwölf Kombinationen am historischen Vergleich prüfen (Vor-v3 84e849db6453ee73e41425cf4ac3c82e0b7c6004 und Proof f3ddec16b5a1c2787e956b5bc9d1556281660831 ausserhalb D, genaue Artefakte AC-03).

J21/L24 ergänzen. Nach Defaultwechsel gespeicherte Bytes und Reihenfolge vergleichen, unbekannte Selektoren sperren, ungültiger Summary-Modus vor jedem Read stoppen. Erster Versuch darf ohne Basis beginnen, Remediation ohne zertifizierte Baseline muss stoppen. Erst nach Migration oder Abschluss aller alten Läufe und erprobter Rückkehr den alten Leser aus der aktiven Auswahl lösen. Kein alter Default für neue Läufe.

## [J32 · Bedienung ohne Drag](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L304-L306) · IMPROVE

R5T02 A24-P012 AC-T02-012-A. Mobile src/main.tsx 52–109 und Browser-Fixture konsumieren lokale Liste und Zähler. Feldbearbeitung und explizite Aktionen auch im kompakten Studio mitführen. Ein reiner Drag-Test verlöre diese Alternative. H=heading, S=status, B=button-1, S2=Kopie. Einfügen, Kopieren, hoch, runter, letztes löschen muss HSB → HSBS2 → SHBS2 → HSBS2 → HSB liefern. Nach Reload erneut einfügen erzeugt heute zweimal button-1. Identität aus dem gespeicherten Dokument sichern. Nach Einfügen, Herunterschieben und Löschen fehlt S. Hoch darf HB und Revision nicht ändern (heute BH). Defektes JSON sichtbar und ohne Überschreiben zurückweisen, nach bestätigter Speicherung neu laden. Kein zweiter Speicher neben Studio.

## [J33 · Identität an der Editorgrenze](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L308-L310) · KEEP

R5T02 A24-P018 AC018-A/C und P019 AC019-A, tests/adapter.test.ts 26–83. Beim Zonenwechsel bleiben title, status und grid als IDs erhalten, die Kopie erhält eine frische Kind-ID. Freies setData und Identitäts- oder Typwechsel bei replace ablehnen. Reine UI-Aktionen ohne Dokumentoperation belassen. Sonst verlören gespeicherte Referenzen ihren Bezug. Diese Fälle als Vertrag an der aktiven Slot-Projektion wiederholen, zusätzlich Referenzen und Views nach Kopie und Reload vergleichen. Der Spike hat einen synthetischen Vitest-Verbraucher. Die Invarianten rechtfertigen keine Übernahme seines Baum-Editors.

## [J34 · Baumänderung beim Dokumentbesitzer](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L312-L316) · REFACTOR

R5T02 A24-P018 F01–03. src/adapter.ts 13–42,78–99 und domain.ts 54–96 teilen verschachtelte Werte bzw. bearbeiten Topologie selbst. Studio hat bereits app.tsx 772–808 → projection.ts 18–45 und puck-adapter.ts 194–287 → domain/index.ts 36–58,68–112 mit Nachfahrensperre und duplicate.ts 53–68. Adapter auf Übersetzung begrenzen, gültige Operationen und Batch-Atomarität dort am aktiven Domain-Vertrag prüfen. Keine zweite Baumlogik. Belegte IDs einmal pro Kopie sammeln und neue ergänzen, Aufwand bei wachsendem Baum messen. Vorteil noch Hypothese.

S7-AC18 · AC-Z-PUCK an D wiederholt. Node 24.24.0, node --input-type=module, applyOperation aus spikes/prism/puck-adapter/src/domain.ts:54ff. Je frische Stack-Knoten mit leeren props und children, root(a(b),c), Revision 0, node.move für a an Index 0. Nach c wie erwartet c(a(b)) unter root. Nach b statt Ablehnung nur c unter root, beide Male Revision 1. Für Nachfahren, ungültigen Index oder doppelte Kind-ID keine neue Revision zulassen. Ändern projizierter verschachtelter Props darf Quelle nicht verändern. Kein Nachweis desselben Fehlers im Studio.

## [J35 · Ausschluss vor Rangbildung](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L318-L322) · KEEP

R5T03 A24-P014 A/C. schema.sql 35–70 filtert vor Text- und Vektorrang, führt Treffer zusammen und löst Gleichstand über ID. Nach Neustart der Testdatenbank 9710 von 10000, keine der 290 gesperrten Zeilen. Diese Eigenschaft ist auch bei einem schnellen, aber ungenauen Ranking wertvoll. Ein nachträglicher Filter könnte erlaubte Treffer aus dem Top-K verdrängen. Im Produkt führt GET /v1/corpus/search über skills/prism/server/control-server.ts 865–905 zu corpus/index.ts 150–249. Andere Tabellen, ts_rank statt ts_rank_cd, Modellbindung im Hybridpfad und nachgelagerte Auswahl. Keine parallele SQL-Funktion übernehmen.

Unabhängige Sollmenge mit stärker gewichteten gesperrten, abgelaufenen und veralteten Revisionen prüfen. Text und Hybrid müssen vor und nach Neustart nur zulässige eindeutige IDs liefern, Modell und Metadaten berücksichtigen, Gleichstände bei unveränderten Präferenzen stabil halten. Ohne Vektor eigenen Textfall prüfen. Aktive Familienauswahl separat abnehmen. Der Spike belegt keine Produktleistung und entscheidet U01 nicht.

## [J36 · Preview an den aktiven Vertrag binden](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/architektur.md#L324-L328) · REFACTOR

R5T03 A24-P007/015/016. package.json 29 startet über Playwright die Demo auf 4173/4174. server.mjs 10–48 prüft die beiden Nachrichtenrichtungen unterschiedlich. AC-A24-P015-FLOW zeigt A,B,A bei stets Sequenz 1, wirkungsloses Reset und Anzeige eines unbekannten Typs mit 8204 Nutzlastzeichen. Der aktive Empfänger skills/prism/studio/app.tsx 109–119,812–817 bindet dagegen die Quelle an das aktuelle Frame und verarbeitet Auswahl und Aktionen über preview-selection.ts und flows.ts mit srcDoc. Den Demo-Kanal nicht als zusätzlichen Produktvertrag einführen.

Die zuständige Studio-Funktion soll Auswahl und erlaubte Zustandswechsel mit eigenem Eingabevertrag testen. Nur falls der Demo-Ladekanal weiter benötigt wird, je Sitzung streng steigende Folge, tatsächliches Reset und Typ-/Grössengrenze beider Richtungen verlangen. Danach gültige Folgeaktion genau einmal sichtbar. Sonst nur die relevanten Fälle U28 übertragen. Bis Parität und aktualisiertem Root-Aufruf bleibt die Demo rückholbare Referenz. Offene Frage ist die nötige Reihenfolge bei Ansichtswechsel im Studio.

## [L01 · Start und Rollen](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L5-L13) · REFACTOR

Quelle und erzeugte Fassade prüfen den Start getrennt. Alias kann ohne CLI mit Code 0 enden. Der Migrationshinweis erklärt die Rollenauswahl nicht. Rollenprüfungen belegen weder jeden exportierten Einstieg noch die erwartete externe Vertragsversion. Mutationen, kein nachgewiesener defekter Produktionsstart.

[S5-A06-P001-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L35) · [S5-A06-P001-F02](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L36) · [S3-A04-P028-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L12) · [S3-A19-P034-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L21) · [S1-A19-P033-F01](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L17)

D · [skills/nova/pipeline.ts:9-13](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/pipeline.ts#L9-L13) · [scripts/build-runtime-role-bundle.mjs:225-238](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/build-runtime-role-bundle.mjs#L225-L238) · [skills/nova/plugins/README.nova.md:3-8](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/plugins/README.nova.md#L3-L8) · [packaging/runtime/roles/nova.json:4-9,26-60](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/packaging/runtime/roles/nova.json#L4-L9) · [scripts/check-runtime-role-manifests.mjs:26-29,96-102,127-172](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/check-runtime-role-manifests.mjs#L26-L29) · [packaging/runtime/external-capabilities.json:3-17](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/packaging/runtime/external-capabilities.json#L3-L17)

**REFACTOR** · Packaging bündelt Startentscheidung, behält Rollenauswahl für unterschiedliche Images. Drei Rollen bauen und importieren, Direktstart und Alias je einmal, Import null Starts. Fehlender Export und unknown.v99 müssen bei vereinbartem Vertrag scheitern. Erst dann alte Fassade entfernen, vorige Bundles pinnen.

## [L02 · Auftragsformate](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L15-L23) · REMOVE

Das Envelope-Paket hat keine zugewiesene Laufzeitrolle. Seine geschlossene Feldliste passt nicht zum Forge-Auftrag über das SDK. Stabile Serialisierung hat einen eigenen Nutzen. Kein Beweis fehlender externer Leser.

[S2-A16-P003-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L35) · [S2-A16-P003-F03](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L37)

D · [skills/common/plugins/prompt-contract/src/index.ts:125-153](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/prompt-contract/src/index.ts#L125-L153) · [packaging/runtime/package-ownership.json:64](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/packaging/runtime/package-ownership.json#L64) · [skills/nova/plugins/implementation-agent/src/protocol.ts:40-58](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/plugins/implementation-agent/src/protocol.ts#L40-L58) · [skills/common/plugin-runtime/sdk/src/runtime-agent-task.ts:1-28](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugin-runtime/sdk/src/runtime-agent-task.ts#L1-L28)

**REMOVE** · Nur Kandidat für das unzugewiesene Envelope-Format. SDK-Besitzer prüft Exporte, dynamische Imports, Builds, Docs und externe Nutzer vor Freigabe. Erst bei null Verbrauchern und identischen Forge-Erst- und Reparaturaufträgen Format samt alten Beispielen entfernen. Bei Bedarf versioniertes Paket zurückholen. Kein paralleler Übersetzer.

## [L03 · Rollenanweisung](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L25-L33) · IMPROVE

BASIS findings.csv 7 und 18 sind Hypothesen. S5/A20-P034.md 21,27 bestätigt die Einordnung. Das deaktivierte Workspace-Profil nennt drei Fehler und Threadbindung. Core nutzt zielabhängige Budgets, der betrachtete Spawn sendet thread=false. Eigene Baustelle beim Wiederanschluss ist die Ersetzung fehlender Modellbeobachtung durch Sollwerte.

BASIS Q006 (Hypothese) · BASIS Q017 (Hypothese) · [S4-A16-P005-F02](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L25)

D · [my-values/nova-values.yaml:196-197,214,224](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/my-values/nova-values.yaml#L196-L197) · [charts/kubeclaw/templates/deployment.yaml:1317-1322,1764-1769](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/kubeclaw/templates/deployment.yaml#L1317-L1322) · [skills/nova/project/compiler.ts:55-65](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/project/compiler.ts#L55-L65) · [skills/nova/core/lifecycle/repair-budget.ts:48-80](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/lifecycle/repair-budget.ts#L48-L80) · [skills/common/plugins/runtime-dispatch/src/openclaw.ts:225-236,296-300](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/runtime-dispatch/src/openclaw.ts#L225-L236) · [skills/common/plugins/runtime-dispatch/src/openclaw-session.ts:73-93,123-131,150-159](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/runtime-dispatch/src/openclaw-session.ts#L73-L93)

**IMPROVE** · Nova verlinkt die Budgetentscheidung im Rollentext, Dispatch meldet erwartet und beobachtet getrennt. Aktivierte und deaktivierte Render sowie Erststart, Resume mit fehlender, gleicher und anderer Identität prüfen. Alte Texte erst nach Abgleich aller Profile streichen. Bei Rollback Workspace aus und unklare Sessions gesperrt lassen.

## [L04 · Mischbestand](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L35-L43) · REFACTOR

Sobald Jobjournale vorhanden sind, übergeht die Inventur das ältere Store-Format. Der Mischtest verliert einen alten uncertain-Eintrag, eine weitere Sperre bleibt bestehen. Reale Mischdaten offen.

[S5-A17-P004-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L45)

D · [scripts/observability-retirement/stores.mjs:151-169](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/observability-retirement/stores.mjs#L151-L169)

**REFACTOR** · Observability sperrt Mischbestände bis zum ID- und Digestvergleich. Alt, neu, beide und inkonsistente Duplikate nach Restore zählen. Leser erst bei null Altjobs und vollständiger Wiederherstellung entfernen. Beide Archive und gesperrte Inventur als Rückweg.

## [L05 · Build-Overlays](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L45-L53) · VERIFY

Das gh-Lockpaar stimmt laut Archivvergleich mit dem gepinnten Upstream überein. Anleitung und Smoke sichern den Versionswechsel nicht ab. Die beiden Helm-Builds unterscheiden sich hingegen im Modulgraphen.

[S1-A18-P009-F01](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L27) · [S1-A18-P009-F02](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L28) · [S1-A18-P009-F03](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L29) · [S5-A18-P002-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L40) · [S5-A18-P002-F02](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L41) · [S5-A18-P003-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L42) · [S5-A18-P003-F02](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L51)

D · [ops/pod/Dockerfile:7-21,39-58,74-77](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/ops/pod/Dockerfile#L7-L21) · [ops/pod/gh-build/README.md:4-10](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/ops/pod/gh-build/README.md#L4-L10) · [ops/pod/gh-build/go.mod:3-5,173](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/ops/pod/gh-build/go.mod#L3-L5) · [ops/pod/gh-build/go.sum:1-611](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/ops/pod/gh-build/go.sum#L1-L611) · [ops/pod/test-image.sh:15-24](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/ops/pod/test-image.sh#L15-L24) · [docker/runtime-binaries/build.sh:18-21](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/docker/runtime-binaries/build.sh#L18-L21) · [docker/runtime-binaries/helm/go.mod:108](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/docker/runtime-binaries/helm/go.mod#L108) · [ops/pod/helm-build/go.mod:44](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/ops/pod/helm-build/go.mod#L44)

**VERIFY** · Ops vergleicht Offline-Graph, fertige Images, gh-Version und Smoke aller Verbraucher. Erst bei Gleichheit COPY und beide gh-Dateien gemeinsam löschen. Helm mit gleichen Charts gegen jede Kubernetes-Zielversion vergleichen, verschiedene Profile bei beabsichtigter Semantik behalten. Vorige Images und Locks wiederherstellen.

## [L06 · Betriebszuständigkeit](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L55-L63) · REFACTOR

Bootstrap und Argo adressieren LiteLLM mit unterschiedlichen Images, Probes und Konfigurationsbindungen. Beim Mirror existieren Anleitung und Installationsweg neben Argo. Gleichzeitige Writes sind nicht belegt.

[S5-A20-P025-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L69) · [S5-A20-P025-F02](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L73) · [S3-A20-P036-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L60)

D · [gitops/platform/litellm/resources.yaml:1-80](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/platform/litellm/resources.yaml#L1-L80) · [my-values/infra/litellm-deployment.yaml:1-60](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/my-values/infra/litellm-deployment.yaml#L1-L60) · [scripts/deploy.sh:82-90,1145-1170](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/deploy.sh#L82-L90) · [my-values/infra/registry-mirror.yaml:10](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/my-values/infra/registry-mirror.yaml#L10)

**REFACTOR** · Plattformteam legt je Objekt den Übergabezeitpunkt fest. Bootstrap nach Adoption sperren. Erst bei einem Schreiber, erfolgreicher Modellroute nach Konfigurationswechsel und leerem Wiederholungsdiff alten Apply streichen. Zur Rücknahme zuerst Sync anhalten, dann vorheriges Manifest samt Konfiguration nutzen.

## [L07 · Registry](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L65-L73) · VERIFY

Der alternative Lab-Renderer verweigert den Wechsel von flüchtigem Bestand auf PVC ohne Migration. Im Argo-Satz fehlt diese Persistenz. Der Test des GC-Pfads gilt nur für das Labor. Buster referenziert den Dienst.

[S1-A20-P027-F01](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L50) · [S3-A20-P036-F02](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L61)

D · [gitops/platform/registry-local/resources.yaml:1-53](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/platform/registry-local/resources.yaml#L1-L53) · [my-values/infra/registry-local.yaml:6-17,87-90](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/my-values/infra/registry-local.yaml#L6-L17) · [scripts/render-registry-local.mjs:21-80](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/render-registry-local.mjs#L21-L80) · [scripts/deploy.sh:1175-1198](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/deploy.sh#L1175-L1198) · [gitops/production/overlays/buster-ax41.yaml:60-66](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/production/overlays/buster-ax41.yaml#L60-L66)

**VERIFY** · Buster und Plattform klären Wiederherstellbarkeit der Images. Vor Verzicht auf lokale Registry alle Builds, Pulls, Offline-Fälle und GC prüfen. Null exklusive Konsumenten und erfolgreiche Wiederbeschaffung jedes benötigten Digests nach Podverlust, sonst behalten. Vorige Route und gesicherte Inhalte zurückspielen.

## [L08 · Test und Laufzeit](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L75-L83) · IMPROVE

Outbox verarbeitet ein falsch typisiertes ACK als Bestätigung. Separat akzeptiert die lokale Effektprüfung auch vertauschte oder mehrfache Einträge. Weder ein Jobabschluss noch die Sicht eines Lesers ersetzt den ursprünglichen Nachweis.

[S4-A04-P013-F01](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L8) · [S2-A07-P006-F02](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L43)

D · [skills/common/plugin-runtime/foundation/observability/durable-delivery.ts:111-123,366,394-397,406,432-435](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugin-runtime/foundation/observability/durable-delivery.ts#L111-L123) · [skills/nova/core/state/read-run-evidence.ts:61-230](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/state/read-run-evidence.ts#L61-L230)

**IMPROVE** · Foundation prüft Hülle vor Mutation, Nova Ereignisfolge vor Projektion. Ungültiges ACK muss Record erhalten. Vertauschung und Duplikat müssen eindeutig diagnostiziert werden. Alte Decoder erst nach erfolgreichem Replay aller Bestandsversionen entfernen. Bei Fehler Journal unverändert sperren.

## [L09 · Alte Suite und lokale Typen](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L85-L93) · REMOVE

Das Setup führt trotz abgelöster Auswahl Kubernetes-Sonderregeln. Die lokale Node-Deklaration steht ausserhalb des aktiven TS-Projekts. Fehlende externe Leser sind damit nicht bewiesen.

Belege · S3-A09-P013-F02 · S5-A09-P014-F02 · S5-A09-P015-F01

D · `skills/nova/project_setup/progress-json.md:346-349` · `skills/nova/project_setup/tools/progress-scaffold-values.ts:53-54` · `skills/nova/project_setup/tools/progress-scaffold-discovery.ts:36-37,92-95,473-474` · `skills/nova/project_setup/tools/progress-scaffold-test-config.ts:62-90` · `skills/nova/project_setup/types/node-shim.d.ts:1-24` · `skills/nova/project_setup/tsconfig.json:1-13`

**REMOVE** · Zwei getrennte Kandidaten. Setup-Autoren prüfen alle CLI-Aufrufer und alten Beispiele gegen aktuelle Providerpläne. Typdatei erst bei null zusätzlichen tsconfig- oder Build-Lesern und gleichem Typcheck ohne Shim entfernen. Alte Selektoren erst nach vollständiger Umstellung streichen. Bisherige Autorenversion und alte Eingaben zurückholen.

## [L10 · Gespeicherte Manifeste und tatsächliche Auswahl](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L95-L103) · KEEP

Die Erzeugung schreibt drei Rollen selbst bei Übernahme. Der Leser bindet Pfad, Welle, Digest, Ressourcen, Images und Besitzer. Der kontinuierliche Generator kann ältere Rollenpfade behalten. Die Auswahl benennt ein Bundle, kein vollständiges Verzeichnis aller aktiven Argo-Quellen. Die Einzelbelege und Mengen folgen unten.

Belege · S2-A21-P011-F01 · S1-A21-P016-F01 · S2-A21-P019-F01 · S2-A21-P110-F01

D · `scripts/gitops-bundle.mjs:66-86,102-131` · `scripts/gitops.mjs:17-41` · `scripts/gitops-continuous.mjs:101-147,168-179` · `gitops/production/selection.json:1-3` · `gitops/production/apps/applications.yaml:67-77,103-113,139-149` · `scripts/gitops-rollback.mjs:14-50`

**KEEP** · Die konkreten Rollenbytes für aktive Anwendungen und freigegebene Rückkehrziele bleiben erforderlich. Ein späterer Helm-Lauf setzt alte Charts, Eingaben und Auswahlregeln voraus. Erst nach identischer Wiederherstellung, vollständigem Verbraucherabgleich und zugesagter Wiederherstellungszeit eine alte Materialisierung entlassen. Vorige v1-Verzeichnisse samt Quittungen bis dahin verfügbar halten.

## [L11 · Kopien und Herkunftsketten](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L105-L113) · VERIFY

Die Gleichheit des gerenderten Inhalts entscheidet nicht über die Gleichheit der Quittung. Rollen können aus früheren Quellen stammen. Der Baseline-Leser trennt Code und Runtime. Weitere Quellenprüfung bleibt ausdrücklich erforderlich.

Belege · S2-A21-P011-F01 · S1-A21-P016-F01 · S4-A21-P007-F01

D · `scripts/gitops-buster-scope.mjs:9-16,53-89` · `scripts/updates/retained-baseline.mjs:4-13` · `scripts/updates/verify-release-source.mjs:12-21,50-72` · `scripts/gitops.mjs:17-23` · `releases/gitops/runtime-40000895109-1/bundle.receipt:18,21-33` · `releases/gitops/runtime-40014910703-1/bundle.receipt:18,21-33` · `releases/gitops/runtime-41227505980-1/bundle.receipt:18,72-96` · `releases/gitops/runtime-41229560345-1/bundle.receipt:18,72-96`

**VERIFY** · Zuerst prüfen, ob ein neuer Export bei identischer Rollenherkunft und identischen Bytes überhaupt nötig ist. Alternativ je neuer Quittung vorhandene unveränderliche Rollenpfade referenzieren. Das erfordert eine versionierte Pfadregel in Export, Leser, CI, Argo und Rücknahme. Nur bei null fehlenden Referenzen, gleicher Identität und messbar geringerem Checkout- oder Prüfaufwand umstellen. Kein zusätzlicher Dienst. Rückweg vollständiger v1-Export, keine unbegrenzte Doppelschreibung.

## [L12 · Historische Helm-Autorität](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L115-L123) · REFACTOR

Ein integrer historischer Snapshot liefert keine aktuelle Konfigurationsautorität. R2S5/A21-P109.md 29–37 trennt neun abweichende Profile von 187 betroffenen Feldbezügen. SPIRE direkt verwendet ohne Override 0.30.0. Längere Bezeichner können die Treffermenge erweitern. Der Inventarprozess und die aktive Auswahl sind getrennt zu prüfen.

Belege · S5-A21-P109-F01 · S5-A21-P109-F02 · S5-A21-P109-F03 · S2-A21-P110-F04 · S3-A21-P116-F04

D · `scripts/external-helm-authority-snapshots.json:1-118,8735-8745,11316-11326` · `scripts/external-helm-authority-snapshots.sha256:1` · `scripts/generate-local-helm-authorities.mjs:18-36,874-900` · `scripts/deploy.sh:94-95,1105-1113` · `gitops/platform/bootstrap/spire.yaml:10-22`

**REFACTOR** · Plattform leitet Bindungen je Profil aus der effektiven Auswahl ab. Statische Feldtabelle nur als datierten Nachweis behalten. Alle 15 Profile vergleichen und ähnlich benannte Felder gezielt ausschliessen. Alte Projektion erst nach reproduzierbarem Inventar ohne unerklärte Differenzen stilllegen. Vorherigen Snapshot mit damaliger Quelle lesbar halten.

## [L13 · Historische Werkzeuge](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L125-L133) · VERIFY

Branch-Bereiniger benötigt ein historisches Inventar. Dem Paritätsbericht fehlen Eingaben. Die separate Kopierabnahme scheitert laut R2S5/A21-P107.md 53–57 an früheren Pins für Builder und Rollenbesitz. Das beweist keinen defekten Laufzeitbuild.

Belege · S5-A21-P107-F01 · S5-A21-P112-F03 · S5-A21-P107-F03

D · `scripts/cleanup-consolidated-branches.py:18-28` · `scripts/pipeline-unit-parity-report.mjs:1-22` · `scripts/docs-runtime-bundle-copy-custody.mjs:32-54` · `scripts/build-runtime-role-bundle.mjs:225-259`

**VERIFY** · Repository-Verantwortliche prüfen npm-Einstiege, CI und externe Aufrufer. Einmalwerkzeuge erst bei null aktiven Verbrauchern und archiviertem Nachweis aus dem aktuellen Ablauf nehmen. Kopierabnahme mit positivem und negativem Orakel für D neu qualifizieren, keine blosse Aktualisierung der Pins. Historische Prüfung nur am passenden Commit wiederherstellen.

## [L14 · Zweiten Resolver für Review-Verzeichnisse ablösen](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L161-L172) · REMOVE

**REMOVE** · S6 D1/D3

**D und bestätigte Beobachtung.** Core und Skripte suchen denselben Run. v2 hat Vorrang, bei r:x und r_x entscheidet ein 28-Byte-Journal richtig. Nur Core mit explizitem Limit 16 verweigert. Fehlendes Journal sperrt, defektes oder übergrosses kann zu v2 führen. Heartbeat kann trotz neuer Samples veraltet sein.

`tests/verification/contracts/check-nova-run-root.mts:1–19` · `scripts/lib/repository-review-run-root.mjs:8–65` · `skills/nova/core/execution/run-root.ts:8–76` · `scripts/supervise-repository-review.mjs:210–217,247` · `scripts/repository-review-status.mjs:55–75,117,152` · `scripts/lib/repository-review-supervisor-heartbeat.mjs:47–70`  
R3S5/A11-P002.md:7–17,28 S5-A11-P002-F01 S5-A11-P002-F02 S5-A11-P002-F03 · R3T02/A22-P083.md:32 

**Vorschlag.** Ausschliesslich die Skriptkopie zur Entfernung vormerken. Ein gemeinsamer Resolver mit explizitem Budget für Status, Supervisor und Core reduziert doppelte Pflege. IDs und Journalzugriff erhalten. Samples nach Run, Attempt und Sequenz abgleichen, nie allein zur Übernahme nutzen.

**Abnahme und Rückweg.** AC083-09 mit langen und ungültigen IDs sowie Kollision als Regression erhalten. AC2-B mit Kollision, 16/28/262181 Bytes, fehlenden und defekten Einträgen über beide CLI und Recovery. Unklar sperrt. Erst nach Entscheidungsparität, bestandenem Restore, null ungeklärten Läufen und null Direktimporten Kopie entfernen. Bei Abweichung auf gepinnten Leser und schreibgeschützten Snapshot zurück.

## [L15 · Produktive Altjournalbereinigung und historische Testdaten](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L174-L185) · VERIFY

**VERIFY** · S6 D2/D3/D5

**D und bestätigte Beobachtung.** Der Buster-Schalter ist verdrahtet. Eine fehlerhafte leere Liste kann die Datensatzprüfung vor unlink umgehen, keine beobachtete Löschung. Dagegen erhalten historische Profile wertvolle Ablehnungen gegen Registry-Wechsel. Falsche Länge fiel auf, fünf gleiche Provenienzeinträge bestanden. Unicode verhält sich je Locale verschieden.

`tests/verification/reliability/retained-runtime-fixtures.test.mjs:1–21` · `skills/buster/engine/test-gates/discard-legacy-journal.ts:37–48,105–134` · `skills/buster/engine/test-gates/production.ts:216–221` · `my-values/buster-values.yaml:98–99` · `tests/verification/reliability/runtime-dispatch-native-profile.test.mjs:45–68` · `tests/verification/reliability/fixtures/legacy-transport-profile/provenance.json:1–7` · `tests/fixtures/runtime-regressions/provenance.json:1–41`  
R3S5/A12-P004.md:19–26,37–73 S5-A12-P004-F01 · R3T07/A22-P143.md:9,40  · R3T03/A22-P157.md:16–33 T03-A22-P157-F01 · R3T05/A22-P154.md:9–13 T05-A22-P154-F01 · R3T03/A22-P079.md:21–27 T03-A22-P079-F01

**Vorschlag.** Altdaten vor jeder Bereinigung strikt parsen und zuordnen. Regressionsdaten als passive Vektoren behalten. Ein aktiver Kompatibilitätszweig braucht einen nachgewiesenen Leser.

**Abnahme und Rückweg.** AC04-B ohne Löschung mit defekten Kommas, AC79-A/B mit vertauschtem, fehlendem und wiederholtem Blob sowie AC154-B in en/sv. Exakte Menge aus Revision, Pfad, Blob und Schema verlangen. Vor Ausstieg null offene Snapshots und belegter Restore, bei Drift Originalbytes zurück und Bereinigung sperren.

## [L16 · Verwaiste Baselines und selbstbestätigende Parität](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L187-L198) · REWRITE

**REWRITE** · S6 D6

**D und bestätigte Beobachtung.** 22 fehlende Architekturpfade in Traceability, fünf zusätzliche Erstlesequellen bei HTTP/E2E und vier blockierte Unit/Visual-Reader betreffen die Herkunft. Zählungen nicht addieren. Separat bestehen leere Ersatzdaten oder fehlende Beweise. Beim Ledger scheitert der einzelne Verlust, gemeinsamer Verlust kann bestehen. Der strengere Migrationspfad setzt weitere Eingaben voraus.

`tests/verification/contracts/check-pipeline-test-gate-traceability.mjs:4–27` · `tests/verification/contracts/check-pipeline-e2e-baseline.mjs:1–4` · `tests/verification/contracts/check-pipeline-unit-parity-ledger.mjs:1–57` · `tests/verification/contracts/check-pipeline-visual-parity.mts:1–5` · `scripts/check-suite-parity-ledger.mjs:10–18,40–47,69` · `scripts/check-suite-migration-workflow.mjs:155–180`  
R3T01/A22-P085.md:20–26 T01-A22-P085-F01 T01-A22-P085-F02 · R3T05/A22-P090.md:19–25 T05-A22-P090-F01 T05-A22-P090-F02 · R3T06/A22-P091.md:27–29 T06-A22-P091-F01 T06-A22-P091-F02 · R3T05/A22-P008.md:14–20 T05-A22-P008-F01 T05-A22-P008-F02 T05-A22-P008-F03 · R3T03/A22-P086.md:31–35 T03-A22-P086-F01

**Vorschlag.** Nur den Paritätsentscheid neu formulieren. Die frühere Referenz und die beobachtete Auswahl können zusammen verschwinden, ein weiterer Dateiexistenztest löst das nicht. Unabhängig freigegebene Fall-IDs und Erwartungen vor dem Build versionieren, Runner liefert Ist. Schema- und Providerproben separat erhalten.

**Abnahme und Rückweg.** AC008-A–D und AC091-1–3 mit Soll A, A samt Proof, fehlendem Proof, doppeltem A, 0/0 und fehlender Quelle. Nur der belegte Fall besteht. Alle npm-Leser erst nach vollständiger Zuordnung wechseln. Bei Differenz Originalledger zur Diagnose, kein automatisches Erzeugen leerer Baselines.

## [L17 · Quellpin der Evidence Discovery](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L200-L211) · VERIFY

**VERIFY** · S6 D4/D6

**D und bestätigte Beobachtung.** T02 und T04 treffen denselben Loader, sieben von acht Quellen stimmen. Nach einzelner Pinänderung in Kopie neun von neun unter Node 26. Unter 24 grüner Driftfall und vier erkannte Mutationen, aber zwei rote YAML-Marker im Teilprotokoll. Kein Nachweis einer Ursache in der Node-Version.

`tests/verification/helpers/observed-evidence-discovery.mjs:9–68` · `tests/verification/integration/evidence-discovery-adapter.test.mts:22–121` · `skills/buster/engine/test-gates/provider-loader.ts:1–35`  
R3T02/A22-P127.md:19–28 T02-A22-P127-F01 · R3T04/A22-P128.md:11–29 T04-A22-P128-F01

**Vorschlag.** Buster verantwortet Loader, unabhängige Abnahme den erwarteten Stand. Nicht automatisch aus dem aktuellen Quelltext genehmigen. Erkennung tatsächlicher Byteänderung erhalten.

**Abnahme und Rückweg.** Je Version kalt und warm YAML/JSON × selected/error × vollständig/Verlust. Capture vor Store mit ausgelieferten Bytes vergleichen und bis Prozessende mutieren. Erst bei erklärten Markern und allen korrekten Ablehnungen Pin freigeben. Bis dahin alten Sollwert erhalten.

## [L18 · Toolchain und Testversionen](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L213-L228) · REFACTOR

**REFACTOR** · S6 D4/D6

**D und bestätigte Beobachtung.** Test erwartet kubectl 1.35.6 gegenüber 1.35.12 in der Versionsquelle. Go 1.27.5 ergab bei gleichem CLI-Quellhash einen anderen Binärhash als der Pin. Separat entwertet optimiertes Python Assertions in zwei Prüfungen, darunter 31 gemeldete Erfolge trotz Mutation.

`versions.json:13,27,30` · `scripts/tests/buster-authored-unknown-field.test.mjs:24,39–40,60–61` · `scripts/docs-prepare-go-parsers.mjs:16–29` · `scripts/docs-prepared-go-parsers.mjs:1–30` · `scripts/tests/docs_cli_go_test.py:1–27` · `scripts/tests/docs_cli_python_test.py:1–30`  
R3T01/A22-P015.md:10–16 T01-A22-P015-F01 T01-A22-P015-F02 T01-A22-P015-F03 · R3T04/A22-P026.md:28–30 T04-A22-P026-F01 · R3T04/A22-P028.md:17–21 T04-A22-P028-F01 T04-A22-P028-F02 · R3T10/A22-P029.md:7–16 T10-A22-P029-F01

**Vorschlag.** D09 um Plattform und Toolchain je Buildquittung ergänzen. Gemeinsames Versionssoll, unabhängig genehmigte Ausgabe. Syntaxauswertung ohne Quellausführung und Negativfälle unbekannter Felder erhalten. Prüfungen brauchen explizite Fehler und Fristen.

**Abnahme und Rückweg.** AC026-B zweimal sauber pro Plattform bauen, Version und Hash einzeln ändern. AC028 und AC-029-M normal und optimiert mit falscher Erwartung ausführen. Kein grüner Mutant. Bei Drift auf belegtes Versionspaar zurück und neue Artefakte sperren.

# Runde 4 · T01–T03 · S7-AC13

D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Pnnn bezeichnet A23-Pnnn am jeweiligen HANDOVER-Pin aus f5fa8ac1. Die angegebenen Paket-AC samt Werkzeugständen, Pfaden und Zeilen sind Teil des Belegs. Prüfer A verglich D mit GitHub fetch_file und isolierte zwei Funktionskörper in V8 (Version nicht ausgewiesen, ohne export bzw. TS-Typen). Alle weiteren Läufe stammen aus den Paketberichten. Abnahme bezeichnet einen Vorschlag für den Neubau.

## [L19 · Effektive Konfiguration](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L230-L234) · IMPROVE

P041/P121 F01–02, AC41-02ff und AC121. Neun vermeintlich inaktive Blätter erreichen das Bundle, das Limit beträgt dort 24 statt 8 Gi. Eine reine Hashkontrolle übersieht 27 falsche Empfänger. Je Datei verschieben sich 13 ENV-Einträge um vier Stellen. charts/kubeclaw/templates/_helpers.tpl:6,17 bindet die Rolle. Die Anzeige muss daher Release, Rolle, Overlay und wirksame Quelle ausweisen.

Gegenprobe an scripts/buster-resource-overlay.mjs:8–22 mit busterResourceArgument({}, {}) ergibt leer. Bei Basis [{}, {name:'buster-v2-runtime'}] und je 1 CPU/2Gi für requests und limits wird extraContainers[1].resources adressiert. Doppelte Treffer oder leere Ersatzliste ergeben BUSTER_RESOURCE_CONTAINER_REQUIRED. Abnahme mit vertauschter Reihenfolge wiederholen, pro Rolle bis ins Manifest verfolgen, fremde Rolle sperren. Kein Nachweis geladener Clusterwerte.

## [L20 · Zirkuläre Volltextpflege](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L236-L240) · REMOVE

Nur die Pflicht zur Rückspeisung der eigenen Ausgabe, P041/P121 F03–05, P035. scripts/generate-local-helm-authorities.mjs:18–30,987 liest und schreibt dasselbe JSON. Historische Map und Inventar fehlen. AC121 misst bei 1797 Zuordnungen kalt 61153 ms und warm 11,66 ms. Der Warmwert deckt keinen frischen Checkout ab. Wiederverwendbar bleiben fachliche Annotationen, Quellen und negative Regressionen.

Vor Wegfall durch Dokumentationsverantwortliche Guide-, manuelle, dynamische und externe Aufrufe abgleichen. Aus getrennten Annotationen und aktuellen Eingängen zweimal dieselbe deduplizierte Sicht erzeugen. Kindprozess befristen, Abbruch muss letzte gute Sicht und Fehler mit Feld, Leser, Soll und Ist erhalten. Reader erneut bauen. Bis zur Parität alten Pin separat reproduzierbar halten, bei Abweichung dorthin zurück, keine automatische Ersatzquelle.

## [L21 · Nachweis einer API-Operation](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L242-L246) · REWRITE

P098 F01–02, P102, P106 F03–04. scripts/docs-api-output-discovery.mjs:267–289,750–807,5840 und scripts/docs-api-top-level-script-purpose.mjs:205–211 koppeln die Auswahl an den alten Publikationsgraphen. 0/95 Befehle stimmen, neun Pfade fehlen, 194/194 Fälle stoppen vor Auswahl, 3/21 Zwecktests bestehen. Positionskorrekturen lösen diese Vorbedingung nicht. scripts/docs-check-refs.mjs:19 begrenzt die Wartezeit nicht.

Nur für benötigte Operationen einen Nachweis vom Produzenten bis zum Empfänger je Feature entwerfen. Eine geänderte Operation muss ihr Ziel sperren, fremde Observerdrift separat melden. Leere Pflichtmenge und falschen Linktyp ablehnen. Nach Git-Timeout sauber neu lesen. Alte Positiv- und Negativfälle parallel in der Wegwerfkopie vergleichen, bei Lücken Entwurf verwerfen. Bedarf aller 494 Rollen und externer Gebrauch bleiben offen.

## [L22 · Registrierung ohne zusätzliche Rechte](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L248-L252) · KEEP

P027 F02, P028, P040. skills/buster/plugins/container-build/plugin.json:32–56 und src/image-manifest.js:26–56 im selben Paket. 20 Provider und 68 Registrierungen gegenüber 19 und 67. Ein Rückschluss allein aus Berechtigungen verliert image-manifest. JUnit ist nur über reportAdapters sichtbar. Der konkrete Nutzen ist ein prüfbares Artefakt ohne Erweiterung der Rechte.

AC-A23-P028-3 als Regression übernehmen. Digest, Seed und Budget prüfen, checked-deployment.yaml und artifact-1 exklusiv erzeugen. Falscher Seed oder überschrittenes Limit darf keinen Erfolg erzeugen. Wiederholung überschreibt nichts, frischer Arbeitsraum ergibt gleichen Digest. Deployment und externer Verbrauch bleiben offen.

## [L23 · Lease-Felder und Betriebsregeln](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L254-L258) · REFACTOR

P027 F01/03, P106 F01–02, P112, P088. scripts/docs-buster-authored-unknown-field-contracts.mjs:77 bindet 1.34.11/1.35.6 gegenüber versions.json:27,73 mit 1.34.13/1.35.12. AC-P106-S zählt 150/183 mit Maps, P027 meldet 22 Lücken ohne Maperweiterung. AC-P112-J prüft Policy 121/121 und Binding 100/100. Statusgenerierung belegt keine Admission. deploy-cilium.sh:33–54 installiert das TCP/8080-Beispiel nicht.

Versionsbezug einmal lesen, Schemaauswahl und Betriebsregeln getrennt testen. Gleichnamige direkte und verschachtelte Felder, Map- und Secretpfade unterscheiden, entfernten Pfad nennen. Nach Neustart identisches Ergebnis. Beispiel mit passender App beidseitig und UDP als Gegenfall testen. Retention separat in P18. Tatsächliche Isolation und Clientreaktion offen.

## [L24 · Dauerhafte Effektquittung](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L260-L264) · KEEP

P063 F01, P066 F02. skills/nova/core/effects/durable-invocation.ts:69–158 und skills/nova/core/test-gates/remote-result-import.ts:105–113,226–261. Nova bindet den Effekt nach Fence, der Adapter liefert das Ergebnis. Diese Trennung schützt vor zweiter Ausführung nach verlorener Antwort. AC-P066-J begrenzt Reparatur auf ein unvollständiges Journalende.

Abnahme bei fehlendem Fence ohne Erfolg, bei unbekanntem Ausgang ohne Recovery-Beleg gesperrt. ACK-Ausfall nach Import mit denselben Digests erneut quittieren, ohne erneut zu importieren. Fremde Bindung und beschädigte Mitte ablehnen. Zustand des Versuchs vor Adapterstart beachten. Keine Garantie genau einmaliger externer Wirkung.

## [L25 · Gleiche Projektziele für Forge und Buster](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L266-L270) · IMPROVE

P063 F02, P066 F01/03. skills/prism/pipeline-adapter/index.ts:15–57. V8-Gegenprobe mit sha256 und 64 Einsen sowie zweimal Ziel one mit Pfaden a,b ergibt bei toBusterPlan beide Pfade, bei toForgeAssignments(M,[one]) nur b. AC-A23-P063-3 zeigt auch den wirkungslosen Projektwechsel. Dadurch kann die Abnahme einen anderen Umfang als die Umsetzung verwenden.

Vor Verzweigung doppelte IDs und fremdes Projekt ablehnen. Dieselbe Projekt-, Ziel- und Digestbindung nach Wiederaufnahme verlangen. Forge erhält nur lesende Vorgaben, Buster prüft unabhängig auch wide=1440. AC-P066-P/H/O mit verschachteltem artifact-Digest und wait, alter flacher Form als Negativfall sowie registrierten Chat- und Terminalvarianten erhalten. Hostzustellung offen.

## [L26 · Externe Quellziele](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L272-L276) · VERIFY

P130 und zentral Q039. scripts/docs-reader/source-links.mjs:7–20 verlangt für GitHub blob/tree 40 Hexstellen. AC-P130-B/C prüft drei Fixtures, 404 und über 64 MiB, einmaliges Lesen pro Objekt. Die zusätzliche Prüfung gehört nicht zum Ablauf in .github/workflows/docs-checks.yaml:23–28. AC-Q039 in phase2/2.23.1.md findet unter 21060 Zielen drei abgewiesene Tags, davon zwei containerd-Ziele und ein mehrfach verlinktes Argo-CD-Ziel. 20996 syntaktisch akzeptiert und 61 ausserhalb des Filters.

Jede Revision fachlich zuordnen und mit Historie, Zielbytes und Fragmenten erneut prüfen. Abbruch muss unbesuchte Ziele ausweisen. Nach erneutem Abruf gleiche Zuordnung verlangen. Fehlende Historie und Chromium 158 statt 160 begrenzen den Nachweis. P129/K11 bleibt ursprünglich BLOCKED. Ein Abbruch allein belegt keine Zielvollständigkeit.

## [L27 · Cloud-Einstieg von PR13](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L278-L282) · REMOVE

Bedingt nur den alten Arbeitsauftrag und die doppelte Auslieferung aus dem normalen Einstieg lösen. R5T01 A24-P001 AC-A/C und P004 AC-03 belegen manuelle Leser über CLOUD-PROMPT 1–7 und README 9–23. Der heutige Reader braucht diesen Weg nach bisherigem Abgleich nicht. Workspace-Kopien und externe Leser bleiben möglich. Zwei Anleitungen riskieren Arbeit auf einer falschen Basis. J27 und U19 schützen weiter die fachliche Endprüfung.

Docs-Verantwortliche müssen Links, Paketierung, externe Übergaben und CI bestätigen, einen frischen Agenten zum gültigen Reader führen und L28 aus dem fixierten Archiv wiederholen. Erst nach Parität und Freigabe aus dem Einstieg nehmen. Bei fehlendem Leser oder Restore altes Paket samt Anleitung aus D wieder einbinden. Keine historische Quelle löschen.

## [L28 · Umkehrbare Teilübergabe](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L284-L286) · KEEP

R5T01 A24-P001 AC-B und P004 AC-02/04. Der manuelle Empfänger kann unfertige Änderungen gezielt wiederherstellen. Auf 0ed7480ee0aee25a61acaa6cca9d559d58a735ed stimmen 14+2 Zielhashes, Rücknahme hinterlässt leeren Diff, erneutes Anwenden gelingt. Diesen Rundlauf als Regression sichern, sonst würde eine scheinbar vollständige Übernahme Zwischenarbeit verlieren. Der heutige Auftrag garantiert keine Vorprüfung. Vor Schreibzugriff Basis, unberührten Ausgang und U23 prüfen. Falsche Basis D, bereits angewendetes Paket oder abweichender Hash müssen ohne Teiländerung stoppen. Bei Abbruch nur aus geprüfter Kopie neu beginnen. Kein Produktions-Restorebeleg.

## [L29 · Reproduzierbare Prism-Prüfkette](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L288-L292) · IMPROVE

R5T02 A24-P005/008 AC-A–C, P011 AC-T02-011-A, P017 F01. scripts/bootstrap-prism-tests.sh 5–8 installiert pro Prefix. package.json 28–41 ruft Puck, Mobile, Preview und Retrieval per && vor den Produktprüfungen auf. Mobile und Puck weichen bei 33/180 und 30/171 gemeinsamen Pfaden vom Root-Lock ab. Ein Root-Install könnte andere Versionen prüfen. L18/D13 auf gemeinsame Sollversionen anwenden, die eigenständigen Lockauflösungen bis nachgewiesener Parität erhalten. In sauberer Kopie mit Dev-Abhängigkeiten Manifest direkt gegen Lock-Wurzel prüfen (ci allein übersieht Metadaten), Digestfehler ablehnen, wiederherstellen, auf Vergleichsplattform 157 bzw. 173 installierte Pakete nachweisen. Puck tsconfig 12–16 um TSX-Testabdeckung ergänzen. Ungültige Zuweisung muss TS2322 vor Vitest liefern, leere Suite scheitern. Nach Abbruch Folgestufen als unausgeführt ausweisen.

PRISM-SPIKE-BROWSER-PATH-001 einmal mit T04-A23-P080-F02 behandeln. Beide Locks wählen Playwright 1.66.0 und Shell 1259. R5C HANDOVER AC-Z-A24-011 schliesst die konkrete lokale Nachweislücke nach CDN 403 mit Cache, identischen neun D-Blobs und Chrome 160.0.8195.19. Zweimal 12/12 nach Typprüfung, Port 4180 danach frei. Je 15 AutoFrame-Warnungen. P011/K11 bleibt ursprünglich BLOCKED, PASS nur vorgeschlagen. R5T03 P015 AC-BROWSER separat 3/3 auch nach Portkonflikt und Neustart. Weder Entfernung des 1228-Pfads noch diese Läufe belegen visuelle Parität oder Studio-Abnahme. Für Wiederholung beide Locks, Browserrevision und freigegebene Ports einzeln belegen.

## [L30 · Ein Byte im Rollenpaket](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L294-L296) · VERIFY

R5T03 A24-P009 AC-A, Q013. skills/prism/tmp:1 ist LF. Keine direkte Verwendung in den geprüften Quellen, aber Rollenbesitz und scripts/build-runtime-role-bundle.mjs 141–165,240–259 führen zur Verzeichnisauswahl. Der isolierte Kopierlauf enthält 136 Dateien, Entfernen verletzt die Konsistenzprüfung und ändert bei Neuauswahl mit 135 Dateien den Digest. Ganze Docker-Kopien, selektive Images und Ausschlussregeln getrennt prüfen. Die Bedeutung für externe Leser ist offen. Prism-Packaging soll beide vollständigen Bundles einschliesslich Manifest, Inhalt und Start vergleichen, externe Abnehmer bestätigen und Rückkehr zum alten Digest mit Originalblob erproben. L10 bleibt gültig. Weder Grösse noch fehlende Textreferenz begründen REMOVE.

## [L31 · Einstieg und unabhängige Testinstallationen](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/legacy.md#L298-L302) · IMPROVE

R5T03 A24-P006 A–C, P007 LOCK und P010 A–C. spikes/prism/README.md 1–12 erklärt nur Puck. Ein neuer Agent könnte die restlichen Prüfungen verlieren. scripts/bootstrap-prism-tests.sh 4–8 mit eigenem temporärem NPM_CONFIG_CACHE, anschliessender Bereinigung und L29 als reproduzierbaren Einstieg dokumentieren. Vier Lock-Wurzeln, 20 Deklarationen, davon zwei Bereiche für PGlite und Vektor-Erweiterung. Versionen aus den Locks verwenden. Mit npm ci und npm ls --all 16 Retrieval-Knoten einschliesslich pg 8.23.1 und PGlite 0.6.3, Preview-Kette 1.66.0 prüfen. Ohne Dev-Installation bleibt pg ladbar, lokaler Teil oder Playwright fehlen. Defekten Digest ablehnen, Original wiederherstellen und Installation wiederholen. ENOTCACHED unterscheidbar von EINTEGRITY melden. Die Root-Kette bleibt Verbraucher, bis die fachlichen Fälle in Studio und Corpus gleichwertig laufen.

S7-AC20 · D package.json 29, Node 24.24.0 und Bash 5.2.37. In isolierter Kopie node --input-type=module, scripts["verify:prism:spikes"] aus JSON per spawnSync an bash -c übergeben, davor Shellfunktion npm mit Ausgabe von $4 und return 7 nur beim gewählten Prefix. Soll und Ist ohne Fehler vier Aufrufe in L29-Reihenfolge, bei Preview drei, bei Puck einer. Exit 0/7/7. Nach Fehler zuerst betroffenes Paket, dann ganze Kette wiederholen. Prüft ausschliesslich Verkettung.

## [P01 · Revisionsbindung](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L5-L13) · VERIFY

Summary transportiert Modulstände, Manifest fordert für alle den Endstand. Früher blockierte Implementierungen können die erneute Auflösung desselben Subjekts verhindern. Forge und SDK unterscheiden sich zudem bei Revisionslängen. Drei eigene Entscheidungen über dieselbe Übergabekette.

[S2-A03-P004-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L2) · [S2-A04-P019-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L20) · [S2-A04-P019-F02](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L21)

D · [contracts/delivery-manifest/v3/src/index.ts:126-135](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/contracts/delivery-manifest/v3/src/index.ts#L126-L135) · [skills/nova/plugins/project-summary/src/summary.ts:130-164](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/plugins/project-summary/src/summary.ts#L130-L164) · [skills/common/plugin-runtime/sdk/src/source-approval.ts:73-96](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugin-runtime/sdk/src/source-approval.ts#L73-L96) · [skills/nova/plugins/implementation-agent/src/stage.ts:26,53-58,115-150](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/plugins/implementation-agent/src/stage.ts#L26)

**VERIFY** · Projektabgabe muss zuerst Modul- und Integrationsstand fachlich zuordnen. Zwei verschiedene Modulstände plus Endstand, blockiert gefolgt von ready und 40/64 Zeichen gegen Forge, Echo und Manifest testen. Keine stillen Umbindungen alter Evidenz. Nur versioniert umstellen, bei Abweichung alten Leser erhalten und Abgabe sperren.

## [P02 · Build und Registrierung](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L15-L23) · IMPROVE

Vier verschiedene Gründe für unvollständige Nachweise. Geänderte TS-Ausgabe ohne explizite Wurzel, fehlende Inventarziele, erzwungene YAML-Version und globale Wertabfrage unter Node 26. Der letzte Fall endet vor dem Approval-Dispatch und beweist keinen Stage-Fehler.

[S3-A04-P005-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L13) · [S3-A04-P006-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L16) · [S4-A04-P002-F02](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L13) · [S3-A08-P003-F03](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L54)

D · [scripts/build-v2-plugins.mjs:23-36](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/build-v2-plugins.mjs#L23-L36) · [package.json:51-52,162,219-221](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/package.json#L51-L52) · [scripts/plugin-system-inventory.mjs:6,172-189](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/plugin-system-inventory.mjs#L6) · [scripts/generate-plugin-sdk-types.mjs:1-10](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/generate-plugin-sdk-types.mjs#L1-L10) · [skills/common/plugin-runtime/foundation/registry/import-audit-child.mjs:90-100](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugin-runtime/foundation/registry/import-audit-child.mjs#L90-L100) · [skills/nova/plugins/human-approval/tests/live-function.test.ts:224-230](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/plugins/human-approval/tests/live-function.test.ts#L224-L230)

**IMPROVE** · Build-Verantwortliche trennen Erzeugung, Driftprüfung und Importprüfung. Saubere D-Kopie mit gepinnten Abhängigkeiten gegen Vorbefüllung vergleichen. Erst bei reproduzierbarer Ausgabe, erkannter Mutation und bestätigtem Approval-Endzustand Hilfswege aufgeben. Vorigen Lock und Report behalten, fehlerhafte Stufe sichtbar lassen.

## [P03 · Reservierung](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L25-L33) · REFACTOR

Analog zu J05, aber andere Daten. Artifact-Store schreibt Metadaten vor dem Blob. Auch dauerhaft zu grosse Inhalte können Recordplätze belegen. Eine wiederholbare Absicht ist bei flüchtigem Fehler sinnvoll.

[S3-A07-P001-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L31) · [S3-A05-P006-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L26)

D · [skills/common/plugins/artifact-store/src/adapter.ts:140-175](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/artifact-store/src/adapter.ts#L140-L175) · [skills/worker/core/worker/ownership-store.ts:157-169](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/worker/core/worker/ownership-store.ts#L157-L169)

**REFACTOR** · Artifact-Store trennt unerfüllbare Grösse vor Reservierung vom vorübergehenden Fehler danach. Mit zwei Schlüsseln keine dauerhaft unmöglichen Einträge und nach transientem Fehler genau ein lesbarer Blob. Bestehende Absichten vor Bereinigung abgleichen, alten Store mit Snapshot zurückholen.

## [P04 · Erreichbarkeit](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L35-L43) · VERIFY

Der Test-Runner braucht neben Control auch Agent-Dispatch. Der Chart beschreibt im geprüften Pfad keinen passenden ausgehenden Weg. Render und lokaler Selbsttest sind kein Laufnachweis.

[S2-A20-P013-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L58)

D · [charts/prism/templates/networkpolicy.yaml:97-107,172-180](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/prism/templates/networkpolicy.yaml#L97-L107) · [scripts/deploy.sh:1891-1920](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/deploy.sh#L1891-L1920) · [tests/verification/live/prism-nova-production-e2e.mjs:15,65](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/tests/verification/live/prism-nova-production-e2e.mjs#L15) · [charts/prism/templates/configmap-worker-trust.yaml:212-244](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/prism/templates/configmap-worker-trust.yaml#L212-L244)

**VERIFY** · Prism-Betreiber prüft die effektive Gesamtkonfiguration isoliert mit Testidentitäten. Genau der vereinbarte Dispatch liefert korrelierte Antwort, nicht vorgesehene Ziele bleiben gesperrt. Vor Erreichen beider Kriterien keinen Runner ersetzen. Voriges Chart zurückspielen.

## [P05 · Sync und Übergabe](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L45-L53) · IMPROVE

Manuelle Übergabehinweise sind nicht auf alle Kinder übertragbar. Der Parent hat prune aus, das gezeigte Kind an. Das ist eine eigene Entscheidung pro Anwendung und kein Beleg laufender Synchronisation.

[S3-A20-P018-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L55) · [S1-A20-P019-F01](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L48) · [S5-A20-P020-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L66)

D · [gitops/platform/README.md:42-44](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/platform/README.md#L42-L44) · [gitops/platform/platform.yaml:15-24](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/platform/platform.yaml#L15-L24) · [gitops/platform/bootstrap/familyclaw-repository.yaml:16-27](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/platform/bootstrap/familyclaw-repository.yaml#L16-L27) · [gitops/platform/bootstrap/familyclaw-initialization-project.yaml:10](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/platform/bootstrap/familyclaw-initialization-project.yaml#L10) · [gitops/platform/bootstrap/familyclaw-initialization.yaml:20-22](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/platform/bootstrap/familyclaw-initialization.yaml#L20-L22) · [gitops/platform/bootstrap/nova-argocd-access.yaml:22-24](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/platform/bootstrap/nova-argocd-access.yaml#L22-L24)

**IMPROVE** · GitOps dokumentiert pro Kind Quelle, Automatik und Löschverhalten aus dem Manifest. Neue Anwendung muss ohne Übernahme von Parent-Annahmen korrekt erscheinen. Alte Sammelanweisung erst bei vollständigem Abgleich aller Kinder entfernen. Bei Drift Übergabe pausieren und vorige Manifestrevision nutzen.

## [P06 · Antwortprüfung](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L55-L63) · REFACTOR

Der Chart-Client korreliert SSE und JSON unterschiedlich. Eine fremde ID kann im JSON-Fall durchgehen. Getrennt davon kann die Fachprojektion aus U05 selbst bei richtiger ID unvollständig sein.

[S4-A20-P005-F02](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L64) · [S2-A18-P018-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L45)

D · [charts/kubeclaw/files/ops-mcp/client.mjs:21-25](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/kubeclaw/files/ops-mcp/client.mjs#L21-L25) · [tools/ops-mcp/src/nova.mjs:46-54](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/tools/ops-mcp/src/nova.mjs#L46-L54)

**REFACTOR** · MCP-Client prüft nach Transportdekodierung einheitlich ID und Ergebnis, Ops danach die Fachfelder. Beide Transporte mit richtiger, falscher und fehlender ID sowie fehlendem Ergebnis prüfen. Erst bei null Fremdzuordnungen doppelte Regeln entfernen. Bei Rücknahme unklare Antworten blockieren.

## [P07 · Abgabe und optionale Demo](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L65-L73) · IMPROVE

Summary prüft Coverage und Revision, übernimmt aber die Schreibantwort typisiert. Wiederholte Lektüre ist nicht vollständig im selben Zähler. Wie beim Demo-Kandidaten fehlt die Trennung fehlender und mehrdeutiger Nachweise. Zukünftiger Beginn kann die Ready-Prüfung passieren. R2S4/A09-P011.md 22 betrifft einen kontrollierten Ersatz.

Belege · S4-A09-P011-F01 · S4-A09-P011-F02 · S4-A09-P011-F03 · S2-A09-P005-F01 · S1-A09-P006-F02 · S2-A03-P004-F01

D · `skills/nova/plugins/project-summary/src/summary.ts:95-115,131-164` · `skills/nova/plugins/project-summary/src/stage.ts:12-18` · `skills/nova/plugins/demo-handoff/src/candidate.ts:1-14` · `skills/nova/plugins/demo-handoff/src/protocol.ts:19-29` · `skills/nova/plugins/demo-handoff/src/controller-client.ts:35-41` · `skills/nova/project/demo.ts:33-45`

**IMPROVE** · Abgabe bindet Digest und Identität an die Quittung, rechnet alle Lesevorgänge an. Demo bleibt optional und prüft eigene Zeitgrenze. Ohne Demo kein Handoff. Fremder, doppelter, fehlender oder zu weit zukünftiger Beleg darf keine Freigabe bewirken. Bei Unsicherheit alten Leser behalten und Publikation sperren.

## [P08 · Automatik und manuelle Freigabe](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L75-L83) · KEEP

Automatische Promotion erzeugt zwei lokale Commits und einen direkten Push. Manueller Runtime-Weg verwendet einen PR. Ops besitzt einen eigenen Publikationsweg. Die vorgelagerte Auswahl ist revisionsgebundene Eingabe der Prüfung. Zwei Commits belegen keine zwei Deployments.

Belege · S2-A21-P110-F03 · S5-A21-P002-F02 · S3-A21-P003-F02

D · `.github/workflows/auto-promote-runtime.yaml:43-72` · `.github/workflows/promote-runtime.yaml:132-165,174-204` · `.github/workflows/publish-image-receipts.yaml:58-61` · `scripts/gitops.mjs:44-59`

**KEEP** · Die Auswahl vor prepare erhält eine unabhängig lesbare Revision. Gemeinsame Vorbereitung kann doppelte Dateilisten ersetzen, die Freigabemodi bleiben getrennt. Erst bei gleichen Dateisätzen je Scope und korrekt abgeglichenem konkurrierendem main vereinheitlichen. Bei Antwortverlust Tag, Run, Attempt, Zielcommit und Inhalt abgleichen. Ohne Bestätigung keine erneute Publikation.

## [P09 · Argo-Übergabe und Zugriffskinder](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L85-L93) · REFACTOR

U02 prüfte Namen. Die manuelle Registrierung benötigt zusätzlich eine passende Syncart. Nach der manuellen Transformation angehängte Zugangs-Apps behalten automated. R2S2/A21-P117.md 12–18 zeigt im Testprofil REGISTRATION_CHILD_AUTOSYNC_DENIED nach sechs GET. Haushaltsobjekte gelangen ebenfalls in die Auswahl.

Belege · S2-A21-P117-F01 · S2-A21-P117-F02 · S2-A20-P029-F01 · S3-A20-P030-F01 · S1-A20-P033-F01

D · `gitops/production/config.json:5-6,18` · `scripts/gitops-continuous.mjs:57-97,150-179` · `scripts/install/register-runtime-argo.mjs:14-54`

**REFACTOR** · GitOps prüft den endgültigen Satz vor dem ersten API-Zugriff auf Namen, Eigentümer und Modus. Manuell ohne automatische Kinder, kein fremdes Objekt, gesonderte Übernahmeprobe. Erst dann alte Auswahlfilter aufgeben. Bei unbekannter Antwort zuerst den letzten bestätigten Zustand lesen, bisherige Registrierung erhalten.

## [P10 · Wiederherstellung und Besitz](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L95-L103) · REFACTOR

R2S5/A21-P108.md 19 belegt im Double die Auswahl aller übrigen Claims im Namespace einschliesslich fremdem Bestand. Preflight prüft beim Template nur Ordinal 0. Historienhelfer hat ein festes Ziel. Zwei einzelne atomare Helm-Upgrades bilden keinen gemeinsamen Prism-Rückweg. Kein produktiver Eingriff.

Belege · S5-A21-P108-F01 · S5-A21-P108-F02 · S5-A21-P108-F03 · S5-A21-P114-F02 · S5-A20-P004-F01

D · `scripts/deploy.sh:1750-1776,2764-2777,2794-2806` · `scripts/stateful-release-preflight.mjs:38-49,83-89` · `scripts/configure-prism-job-cleanup.sh:1-16`

**REFACTOR** · Installer und Plattform ordnen Claims je Eigentümer und Ordinal zu. Ungeklärter Besitz sperrt Abbau. Fremder Claim bleibt erhalten, zweiter fehlender Claim stoppt Mehrreplikafall, Ausfall beim zweiten Upgrade verlangt konsistenten Versions- und Datenabgleich beider Rollen. Alte Bereinigung erst nach isoliertem Restore-Test ablösen. Rückweg letzte kompatible Versionen samt gesicherter Daten.

## [P11 · LiteLLM und tatsächliche Bindung](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L105-L113) · IMPROVE

L06 und der neue Rendererbefund betreffen dieselbe Sollwertkonkurrenz. Ein vorhandenes Volume beweist keinen Mount. Analog zählt die Netzprojektion einen Eigentümer ohne Eingangsregel. Das sind getrennte Prüfobjekte.

Belege · S1-A21-P118-F01 · S1-A21-P118-F02 · S1-A21-P118-F03 · S5-A20-P025-F02

D · `scripts/render-litellm-deployment.mjs:1-22` · `gitops/platform/litellm/resources.yaml:1-80` · `scripts/deploy.sh:1145-1160` · `scripts/render-stateful-network-policies.mjs:42-58`

**IMPROVE** · Plattform prüft im gewählten Profil Zielcontainer, Mount und tatsächliche Regel. Fehlender Mount oder leere Regel darf keinen positiven Zähler erzeugen. Zweiten Schreiber erst nach fehlerfreiem Route-Test und identischer Konfigurationsbindung stilllegen. Rückweg vorherige wirksame Konfiguration mit genau einem Schreiber.

## [P12 · Laufzeitbudgets und Lastverteilung](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L115-L123) · IMPROVE

Der Gewichtsimport bewahrt nicht die vollständige Messidentität. Stufenvertrag, Scan und direkte Helm-Aufrufe besitzen unterschiedliche äussere Grenzen. Ein Overlay kann Anforderungen oberhalb des Limits erzeugen. Keine Messung ausgeführter Agent-Jobs.

Belege · S3-A21-P115-F01 · S3-A21-P115-F02 · S2-A21-P110-F02 · S2-A21-P120-F03 · S4-A21-P119-F03 · S5-A21-P107-F02

D · `scripts/ci/update-reliability-weights.mjs:1-20` · `scripts/ci/stage-contracts.mjs:15-23` · `scripts/gitops-continuous.mjs:168-179` · `scripts/updates/scan-releases.mjs:17-26` · `scripts/updates/deployment-release.mjs:42-50,195-204` · `scripts/buster-resource-overlay.mjs:1-27`

**IMPROVE** · CI bindet Gewichte an Commit, Testmenge, Run und Versuch. Nova plant neue Jobs mit festen Grenzen und prüft Requests gegen Limits. Prozessfrist innerhalb der Jobfrist mit Signal, Ursache und abgebrochener Phase. Fehlende Messung, Hänger und zu grosse Anforderung müssen erkennbar sein. Erst bei vergleichbaren Messreihen Gewichte wechseln. Voriges validiertes Profil zurücknehmen.

## [P13 · Quittung und tatsächliche Wirkung](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L125-L133) · IMPROVE

Die Deklaration lässt eine ausgewertete Option aus. Die Signiereingabe verdichtet Ablehnungen. Ein erfolgreicher npm-Aufruf genügt für changed ohne Nachlesen. Der Image-Leser behandelt den Doppelpunkt eines einzelnen Tags wie eine Registry-Angabe. Der Migrationshinweis lässt eine erforderliche Bestätigung aus. Getrennte Ursachen mit gemeinsamem Prüfprinzip.

Belege · S1-A21-P113-F01 · S1-A21-P113-F02 · S5-A21-P114-F01 · S5-A21-P112-F02 · S4-A21-P111-F03

D · `scripts/production-receipt-attestation.d.mts:1-22` · `scripts/production-receipt-attestation.mjs:68-77,221-228` · `scripts/sync-codex-lock.mjs:12-19` · `scripts/platform-surface-source-discovery.mjs:1039-1042,1154` · `scripts/migrate-kubeclaw-network-policies-to-cilium.sh:74-91`

**IMPROVE** · Je Besitzer Wirkung am Ausgang prüfen. Typ- und Laufzeitoption abgleichen, Ablehnungen mit stabilem Grund ausgeben, Lock erneut lesen, kurze und qualifizierte Images getrennt testen und dokumentierte Voraussetzungen prüfen. Altprüfungen erst bei erfolgreichen Gegenfällen ersetzen. Bei Drift bisherigen geprüften Stand beibehalten und Übergabe anhalten.

## [P14 · Freigabe und unveränderte Wiederaufnahme](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L135-L146) · KEEP

**KEEP** · S6 D1/D3/D5/D6

**D und bestätigte Beobachtung.** Reader und Writer ermitteln den Entscheidungsort separat. Die dateibasierte Wait-Schnittstelle erlaubt konkurrierende Entscheider, genau eine Veröffentlichung und keinen Übertrag auf neue Wait-ID. Die Plugin-Fixture unter Node 24 liefert nach Signal bzw. Markerabbruch eine Wiederaufnahme, beim Checkpoint ein artifact.created. Unter Node 26 scheitert im ersten Befehl die Aktivierung vor der Stage, beim zweiten bleibt die Ursache offen. FileJournal und Loopback belegen begrenzte Versuche und Abgleich nach ACK-Verlust. Ein bloss gleicher Ereignistyp im gemeinsamen Journal genügt lokal einer anderen Probe.

`tests/verification/e2e/approval-operator.test.mts:1–138` · `tests/verification/e2e/approval-operator.mts:88–91,181–197` · `tests/verification/e2e/approval-decision-store.mts:4–15` · `tests/fixtures/plugin-system-v2/resume-plugin/checkpoint.js:1–46` · `tests/fixtures/plugin-system-v2/resume-plugin/dist/stage.js:1–19` · `tests/verification/reliability/observer-recovery.test.mts:1–85` · `tests/verification/reliability/operator-delivery.test.mts:1–123` · `tests/verification/contracts/check-plugin-system-v2-phase6.mjs:212–220,313–324`  
R3T07/A22-P106.md:28 T07-A22-P106-F01 · R3T02/A22-P074.md:37–41 T02-A22-P074-F01 T02-A22-P074-F02 · R3T04/A22-P140.md:26–34 T04-A22-P140-F02 · R3T01/A22-P073.md:39 T01-A22-P073-F01

**Vorschlag.** P08/J12 um unveränderliche Entscheidung pro Wait und Empfängerbeleg je Effekt ergänzen. Das erhält Freigaben über Neustarts und verhindert Neubewertung durch einen Agenten. Alte Entscheidungen als Historie, Diagnose aus dem Kindprozess separat bewahren.

**Abnahme und Rückweg.** AC106-A und AC074-1 mit parallelem approve/deny, zweitem Signal, altem Event und SIGKILL am Marker. Genau eine Entscheidung, Versuche 1 und 2, ein Effekt am richtigen Run. Bei fehlendem ACK am Empfänger nachlesen. Bei unbekannter Wirkung keine neue Zustellung, letzte bestätigte Revision öffnen.

## [P15 · Änderung während einer laufenden Prüfung](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L148-L159) · VERIFY

**VERIFY** · S6 D1/D5/D6

**D und bestätigte Beobachtung.** Die Checkpoint-Proben bestehen im beschreibbaren Temp. Fremder oder terminal gescheiterter Lauf kann dennoch pre-forge erfüllen. Geordnete vollständige Ereignispaare funktionieren, auch ein einzelnes Ereignis kann genügen. Zwei echte Requirements bleiben unter Umkehr digestgleich, Entfernen ändert den Digest. Falscher Producer, Grösse oder Digest blockiert. Das belegt keine dynamische Umplanung.

`tests/verification/e2e/checkpoints.mjs:126–129,313–342,368–417,509,539,651` · `tests/verification/e2e/scenario-proof.mts:184–200` · `skills/nova/plugins/review/src/review-bundle-parser.ts:139–160` · `skills/nova/plugins/review/tests/review-bundle-snapshot.unit.test.mjs:1–77`  
R3T01/A22-P107.md:32,47–65,99 T01-A22-P107-F02 · R3T02/A22-P112.md:40,52 T02-A22-P112-F03 · R3T06/A22-P109.md:28–30 T06-A22-P109-F01 · R3S5/A11-P016.md:32,45,78 S5-A11-P016-F01 · R3S2/A11-P019.md:20–26 S2-A11-P019-F01

**Vorschlag.** J01/J10–J13 als Hypothese prüfen. Nova könnte eine neue Revision mit Elternbezug anlegen oder Änderungen bis zum Folgelauf zurückstellen. Parallelität nur für disjunkte Schreibmengen. Testautor versioniert Erwartungen unabhängig. Bei Änderung an Quelle, Tool oder Soll verlieren nur nachweislich abhängige Belege ihre Gültigkeit. Bei unklarer Abhängigkeit vollständig neu prüfen.

**Abnahme und Rückweg.** Graph A und B unabhängig, C liest beide. Während Wait B ändern. Alte Entscheidung darf C neu nicht öffnen. A nur bei identischem Gesamtschlüssel wiederverwenden, B und C neu, Publikation bei Dateikollision sperren. Beide Ereignisse je Versuch fordern. Unveränderten Lauf mit eingefrorenem Bericht, Testdaten, Uhr und Tools zweimal ohne Modell reduzieren. Gleicher Entscheidungsdigest und null Dispatches. Bei Drift neue Revision isolieren, alte Historie nur lesend öffnen.

## [P16 · Tatsächlich ausgeführte CI-Fälle](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L161-L172) · IMPROVE

**IMPROVE** · S6 D4/D6

**D und bestätigte Beobachtung.** Die Dateiauswahl erkennt Zuordnung, eine echte falsche Erwartung wird rot. Skip-only kann zugleich Exit 0 und Timing-Erfolg liefern. Beim Summary-Double bestehen falsche Phasen und Digests ohne gespeicherte Datei, Prozessfehler fällt auf. Bei den simulierten Deployment-Zweigen bleibt derselbe Endtext trotz fehlender Werkzeuge erreichbar. Importierte Tests verändern die Fallzahl.

`scripts/reliability-tests.mjs:31–50` · `.github/workflows/pipeline-reliability.yaml:23–69` · `tests/verification/reliability/demo-credential-source.test.mjs:1–19` · `tests/verification/reliability/review-semantic-summary.test.mjs:1–35` · `tests/verification/deployment/check-deployment-truth.mjs:944–945,1142–1159,1225–1233`  
R3T10/A22-P137.md:28–38 T10-A22-P137-F01 · R3T02/A22-P147.md:34–50 T02-A22-P147-F01 · R3T03/A22-P139.md:24–38 T03-A22-P139-F01 · R3T10/A22-P144.md:36–40 T10-A22-P144-F01 T10-A22-P144-F02 · R3T04/A22-P140.md:24–32 T04-A22-P140-F01 T04-A22-P140-F02 · R3T05/A22-P098.md:20–28 T05-A22-P098-F01 T05-A22-P098-F02

**Vorschlag.** CI misst Dauer und Prozessstatus. Der unabhängige Prüfer gleicht aktive Fall-IDs, Version, erwartete Phase und tatsächlich gelesene Artefakte ab. Render, Schema und übersprungene Schritte einzeln melden. Explorativ fehlende Werkzeuge kennzeichnen, streng Pflichtlücken sperren.

**Abnahme und Rückweg.** AC-A22-P137-01/02 mit unverändertem, mutiertem, leerem und übersprungenem Test. AC-A22-P144-02 mit falschem JSON und AC-098b mit beiden, einem und keinem Tool. Nur vollständige gültige Belege akzeptieren. Bisherige Timingdaten lesbar halten, bei Drift automatische Freigabe aussetzen.

## [P17 · Diagnose trotz Abbruch und begrenzter Ausgabe](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L174-L198) · IMPROVE

**IMPROVE** · S6 D1/D4

**D und bestätigte Beobachtung.** Die Erfassung begrenzt Diagnoseauszüge und kann vollständige Ausgabe separat schreiben. Ein geteiltes UTF-8-Zeichen verfälscht Zähler und Text. Vier echte Kinder wurden in der Windows-Probe vor Bereitschaft abgeräumt. Die Linux-cgroup-Grenze bleibt offen. Axe und Visual verteilen geordnet mit unterschiedlichen Abbruchgrenzen. Lighthouse kann Chrome-Logs anhängen. Der Abhängigkeitsprozess transportiert Grösse, Digest und Code, Heartbeat allein ist kein Wirkungsnachweis.

`tests/verification/e2e/bounded-output-capture.mjs:9–30,75–100,160–171` · `tests/verification/reliability/native-process-launches.test.mts:6–50` · `skills/buster/engine/test-gates/dependency-process.ts:55–71` · `skills/buster/engine/test-gates/browser-lighthouse-runtime.ts:206–215` · `skills/buster/engine/test-gates/browser-axe-runtime.ts:103–109` · `skills/buster/engine/test-gates/browser-visual-runtime.ts:99–105,164`  
R3T07/A22-P106.md:28–32 T07-A22-P106-F03 · R3T03/A22-P139.md:36–38  · R3T02/A22-P147.md:34 T02-A22-P147-F01 · R3S5/A12-P004.md:20–23 S5-A12-P004-F02 S5-A12-P004-F03 · R3S5/A11-P002.md:17 S5-A11-P002-F03

**Vorschlag.** Nur die geordnete Verteilung teilen und Abbruch vor Browserstart explizit prüfen. Bytezahl vor Dekodierung erfassen, Decoder je Stream fortführen. Für Nova und Betreiber Run, Graphrevision, Modul, Attempt, Sequenz, Trace, Frist, Exit/Signal, Wirkung, Abbau und Belegverweis korrelieren. Rollenbezogene Auszüge, keine Rohprompts. Vorhandenes Journal nutzen. Kein zusätzlicher Dienst allein für diese Zuordnung.

**Abnahme und Rückweg.** AC106-C an jeder Bytegrenze sowie AC-139-2 mit Startabbruch, fehlendem Programm und ungültigem Timer wiederholen. Zwei Bytes, gleiches ä, kein verlorener Kindprozess und keine Diagnose als Erfolg. Bei Drift Originalbeleg geschützt halten und Starts im betroffenen Adapter sperren.

### S7-AC12 · Eigene lokale Grenzproben zu P14, P17, U14 und U17

D, Linux x64, Node 24.24.0, jeweils leeres temporäres Verzeichnis. Keine Nova-, Modell- oder Clusteraufrufe. Alle nachstehenden relativen E2E-Pfade liegen unter tests/verification/e2e/. Befund-IDs und Berichtzeilen stehen bei den genannten Empfehlungen.

- P14 · approval-operator.mts, approval-decision-store.mts und approval-operator.test.mts unverändert zusammen kopieren. Mit lokalem TMPDIR und `node --test approval-operator.test.mts` sechs von sechs bestanden. Genau eine unveränderliche Entscheidung beim Rennen, neuer Wait übernimmt sie nicht. Die veränderliche Suchdatei allein entscheidet nicht.
- P17 · bounded-output-capture.mjs und zugehörige .test.mjs mit `node --test bounded-output-capture.test.mjs` fünf von fünf bestanden. Je neues createStreamCapture(), per appendStreamCapture einmal Buffer.from('ä') beziehungsweise nacheinander Buffer.from([195]) und Buffer.from([164]) übergeben. bytes/tail sollten identisch sein. Ist 2 und ä gegenüber 6 und zwei Ersatzzeichen.
- U17 · audit-failure-matrix-contracts.mjs Zeilen 294–345 unverändert in Node ESM, `auditFailureMatrixContracts({suites:[],rootDir:'fixture'})` liefert ok true, cases und failures leer. Durch explizite Argumente und leere Schleife keine weiteren Funktionen nötig. Nur Funktionsgrenze, kein CLI- oder Live-Lauf.
- U14 · tests/verification/contracts/check-project-compiler.mts Zeile 194 ab assert.notEqual mit node:assert/strict und nicht vorhandenem Ausgabepfad. Statt Compiler ein lokales Node-Kind mit `setTimeout(()=>{},2000)` via spawnSync und timeout 100 ms. Beide Assertions bestanden trotz status null, ETIMEDOUT und SIGTERM. Isolierter Test des Orakels, kein Abbruch im realen Compiler nachgewiesen.

# Runde 4 · T07–T10 · Funktionsübergaben

S7-AC15 an D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Pnnn bezeichnet den jeweiligen A23-Bericht mit AC, Originalzeilen und Werkzeugen gemäss abdeckung.csv. Eigene lokale Proben unter Node 24.24.0 in isolierter Kopie. Weitere Laufwerte sind Belege der T-Teams. Die Abnahmekriterien beschreiben noch zu prüfende Anforderungen.

## [P18 · Wirksame Eingaben](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L200-L206) · IMPROVE

P020,030,037,042,077. AC-042-A in tests/verification/e2e/support/platform-config.ts:183–196 ergibt für run_id=base und overrides.run_id=over den Wert over. Unbekannter Pfad scheitert. scripts/deploy.sh:118,1415 reicht dagegen auch bad an Helm weiter. 457 eindeutige feste ENV-Namen in der Tabelle belegen weder fünf dynamische Stellen noch die Vollständigkeit des Readers. Das ist bei J23 entscheidend.

Eigene Probe per node probe.mjs. docker/buster-runtime-entrypoint.sh:200–204 als Objektliteral mit isoliertem process.env auswerten. skills/buster/engine/test-gates/run-retention.ts:20–31 ohne export mit node:module stripTypeScriptTypes und Function laden. retentionPolicy auf retention anwenden. BUSTER_V2_RETENTION_MODE fehlt → delete_after_delivery, retain_days mit BUSTER_V2_RETENTION_DAYS 2 und 14 akzeptiert, 15 und Modus bad → BUSTER_RETENTION_INVALID. BUSTER_V2_DISCARD_LEGACY_JOURNAL=1 ergibt jeweils true im Eingabeobjekt. Kein Journalzugriff.

Abnahme je Feature mit Herkunft, Scope und Vorrang für Default, Chart, Release und Override. Ungültige Dauer vor Aufruf melden. Fehlende Pflichtwerte für aktivierten Observer abweisen, ohne Observer Grundfunktion erhalten. Nach Neustart identische Auswahl. Keine Rohwerte vertraulicher Eingaben. Knip- und Codex-Hinweise nur am tatsächlich gewählten Stand prüfen. Live-ENV bleibt offen.

## [P19 · Fixture und Transportbudget](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L208-L212) · KEEP

P022,024,038,061. Die Steuerung pro Ziel verhindert, dass ein gültiges Speicherbudget automatisch jeden Versand zulässt. AC-024-B in skills/common/plugins/transport-publisher/src/adapter.ts:13–39,64–93 und schemas/config.schema.json:30–34. Default 262144 Bytes, maximal 1048576, ohne Zielmap kein Start. 1048577 und unbekanntes Feld abgewiesen. Die Fixture begrenzt zusätzlich mit dem Aufrufbudget. Ein einheitlicher Fehler würde den Aufräumstatus verlieren (kubernetes-fixture-runtime.ts:858–884, provider.js:158–177).

Abnahme mit zwei unabhängigen Zielen knapp unter und über ihrer Grenze, auch nach Neustart. Alle vier fehlenden Optionen aus P022 über das geladene Schema prüfen, insbesondere fullStack ohne Bildinventar. Bei Readiness-Timeout Rückgabe und Cleanup-Indikator gegenüber geworfenem Fehler unterscheiden. retain, erfolgreiche Freigabe und negative Quittung getrennt prüfen. Keine echte Ressourcenfreigabe belegt.

## [P20 · Terminal- und Dateiantwort](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L214-L218) · KEEP

P012,044,046,018. Der aktive Dispatcher benötigt beide Modi. skills/common/plugin-runtime/sdk/src/runtime-agent-task.ts:14–27 und AC P046-C. buildRuntimeAgentTask({},'r.json',{terminalOnly:false}) fordert atomare Datei, true untersagt sie. 2049 ASCII-Bytes scheitern auch im Terminalzweig. Das zweistellige Beispiel bleibt gültig. Ohne diese Trennung könnte ein Agent auf eine verbotene Datei warten. Ein neu generierter Katalog allein hilft nicht, 16/21 SDK-Tests bestehen.

Abnahme beider Varianten gegen denselben schmalen Vertrag. Keine alte Datei nach Neustart als neue Antwort anerkennen. Vor selektiver Aktivierung paketweite Importprüfung beibehalten, image-manifest und buildkit getrennt registrieren, optionalen Observer weglassen können. Externe SDK- und dynamische Verbraucher vor einer Reduktion ermitteln. Kein Nachweis realer Hostzustellung.

## [P21 · Unterbrechung vor dem nächsten Versuch](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L220-L224) · IMPROVE

P062,069,076,086. skills/nova/core/execution/engine-run.ts:21–29,57–70 stoppt vor dem Adapter. Eine Effektquittung allein heilt einen unterbrochenen Versuch nicht. scripts/recover-openclaw-audit-input.mjs liefert in P076 bei verbliebener .raw.recovering zweimal EEXIST trotz unauffälligem Trockentest. Im Reader fehlen zwei Wiederanlaufhinweise. Die zusätzliche Projektion ab openclaw-agent-events/src/adapter.ts:78 muss von der fachlichen Wirkung unterscheidbar bleiben.

Abnahme durch Unterbrechung nach Empfang und vor Abschluss. Run, Attempt, Effekt und Digest abgleichen, unbekannten Ausgang ohne neue Ausführung melden. Warten im Beispiel befristen. Beim lokalen Recovery konkurrierenden Schreiber ausschliessen, Original und Restbytes erhalten und vor neuem Versuch prüfen. Diagnose und Folgeschritt im gerenderten HTML wiederfinden. Reale Absturzsicherheit offen.

## [P22 · Aussagekraft der Beispielabnahme](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L226-L230) · IMPROVE

P083–085,087,057. Eigene Probe per node probe.mjs. docs/use/workflows/examples/compiled-project-verification.mjs:15–18 mit Function('assert','definition','run','id','artifacts',text), node:assert/strict und id demo. Drei erfolgreiche Stages test-app, final-test und final-lint mit je einem zugeordneten Artefakt. Zwei test-gate-decision.v2 mit state passed, runId demo und je einem passed-Knoten bestehen. Fehlende Entscheidung und fehlgeschlagener Knoten scheitern. Leere Knotenlisten oder zwei Entscheidungen von test-app bei neutralem Artefakt von final-test bestehen unerwartet. Nur Inhaltsprüfung, ohne Store und Journal.

Abnahme mit unabhängiger Sollmenge aus dem Auftrag. Pro Pflichtstage genau eine passende nichtleere Entscheidung aus demselben Versuch. Originalbytes, Graph und Journalende aus Zeilen 9–14 erhalten. Buster prüft fachliches Ergebnis unabhängig von Forge und Echo. Direkte Serviceprobe in check-pipeline-remote-plan-runtime.mts:220–262 separat vom HTTP-Fall ausweisen. Nach Abbruch nur fehlende Wirkung nachholen. Gemeinsame Projektvorbereitung einmal pflegen, Unterschiede bei Reparatur und Basisrevision erhalten. Erst unveränderte Basis, dann gezielte Mutation und Rückkehr mit 0/1/0 prüfen. Veraltetes docs/site-Muster und CLI-Prompt dürfen keine Endlosschleife steuern. Gesamtdurchlauf offen.

## [P23 · Historische Freigaben](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L232-L236) · VERIFY

P052,054,055,058,059,053. acceptance.md:90–108 verlangt elf unabhängig signierte Nachfolger. Der beschriebene API-Weg wird abgelehnt. Historische Auszüge ohne Attestierung und Nachweis für null Mocks/Emulatoren lassen sich nicht als Originale bestätigen. Ein lesbarer Status oder eine mehrdeutige Promotion Rule kann sonst eine Freigabe vortäuschen.

Vor Übernahme Herkunft, Zeit, Geltungsbereich und Signatur gegen Originale prüfen. Fehlender Eingang muss unbekannt bleiben, veränderte Bytes scheitern. Nach Wiederaufnahme denselben Nachfolger gegen denselben Stand prüfen. Vorhandene historische Belege behalten, ohne Originale keine Produktionszusage. Statusprojektion J30 getrennt testen.

## [P24 · Einstieg und Diagnose](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L238-L242) · IMPROVE

P001,011,013,031,036,070,075. package.json:195–203 bietet kein docs:check:generated. P011 erwartet 22 fehlende Architekturdateien. Ein als Testmodul funktionierendes Beispiel beweist keinen Real-E2E-Einstieg. Historische Ports, Tracker, Compilerangaben und Digestrezepte können Agenten zum falschen Ziel führen.

Abnahme aus leerer Arbeitskopie mit effektiver Toolchain. Den aktuellen FamilyClaw-Initialisierungsweg bis zur Ausgabekonfiguration verfolgen, Studio-Service und Zielport am ausgewählten Manifest prüfen. Fehlende Voraussetzung vor Schreibzugriff mit Pfad, Version und nächster Prüfung melden. Nach Korrektur aus gleichem Stand fortsetzen. Alte Bridge erst nach Zuordnung ihrer Regressionen und Prüfung externer Verweise aus dem aktiven Handbuch nehmen. Erreichbarkeit externer Tracker und realer Dienste offen.

## [P25 · Manifest bis zur tatsächlichen Gate-Wirkung](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L244-L248) · IMPROVE

R5T04 A24-P020 AC-02/04/05. Registrierte Summary schreibt über ArtifactStore und Journal, Remote Test Gate liest die Übergabe. Die historische Textprüfung im Child 187 verkennt bei cs-CZ blocked mit DELIVERY_MANIFEST_INVALID nach einem Read. Der englische Pfad hat zwei Reads. V2-Byteintegrität und portable v3-Gleichheit getrennt abnehmen. Vor Vergleich Import und vollständige Fixture verlangen. Pro Locale Status, Code, Owner, Digest, Receipt, Read-Folge und persistierten Endzustand prüfen. Fehlende oder widersprüchliche Belege dürfen kein accepted vortäuschen.

Gegenprobe zu P22/U17. Drei Paritätsfälle bestanden selbst bei zwei stets zustimmenden Prüfern. Leere Coverage und Überlänge explizit ablehnen, Grenzen 128/129 sowie unzulässige Artefakt-/Semantikkombination ohne Stage in Typ- und Laufprüfung testen. Für den Folgeversuch zwei tatsächlich unterschiedliche Locales, genau den zertifizierten Vorgängerpfad, Tag und erwarteten Wert vorgeben. Zwei gleiche Fehlwerte müssen scheitern.

## [P26 · Reproduzierbare Review-Evidenz](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/uebergaben.md#L250-L252) · KEEP

R5T04 A24-P021 AC-02/04/05. Vom Git-Fixture über registriertes Review zur Summary bleiben zulässige Legacy-Bytes, Prüfung ohne Getter und die Trennung von Fachinhalt und Versuch wichtig. Sonst könnte ein stabiler Befund beim Wiederholen als anderer Inhalt gelten oder ein alter Report dem neuen Versuch zugerechnet werden. Mit fester Git-Zeit gate, lean, audit je en-US und cs-CZ wiederholen. Sechs portable lokale POSTs, sechs reproduzierbare Bundles, je Versuch eigener Report mit passender attemptId. Nicht zugelassener Agent muss vor dem ersten POST stoppen. Das lokale Gegenstück belegt keine Modellqualität. U24 regelt die explizite Auswahl.

## [U01 · Prism berechnet nur einmal einen Zeitverfall](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L5-L13) · VERIFY

Prism berechnet nur einmal einen Zeitverfall. Drei Meldungen zum selben Projektor, dazu eine Testlücke. Der Rohwert bleibt stabil, das an die Generierung übergebene Gewicht halbiert sich. Das widerspricht der dokumentierten Regel.

[S1-A15-P018-F01](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L19) · [S2-A15-P014-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L23) · [S4-A15-P004-F01](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L15) · [S5-A15-P027-F02](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L32)

D · [skills/prism/preferences/index.ts:72-88](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/preferences/index.ts#L72-L88) · [skills/prism/control/preference-snapshot.ts:19-23](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/control/preference-snapshot.ts#L19-L23) · [skills/prism/server/preference-prompt.mjs:1-6](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/server/preference-prompt.mjs#L1-L6) · [docs/decisions/prism.md:103-106](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/docs/decisions/prism.md#L103-L106) · [skills/prism/tests/preferences-generation.test.mts:21-33](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/tests/preferences-generation.test.mts#L21-L33)

**VERIFY** · Prism-Produktverantwortung entscheidet über Gewicht vor neuer Projektionsversion. Sonst ändern sich Entwürfe bei unveränderten Eingaben. Tag 0/180/360 gegen beschlossene Werte prüfen, historische Snapshots unverändert lesen. Vorige Version nur für neue Generationen reaktivieren.

## [U02 · Ein Generator hängt nach Vorprüfungen Zugänge an](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L15-L23) · REFACTOR

Ein Generator hängt nach Vorprüfungen Zugänge an. Nur Nova prüft nochmals den Namen. Drei Perspektiven auf dieselbe Lücke, kein Beleg für ein doppeltes Objekt im ausgelieferten Satz.

[S1-A20-P033-F01](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L54) · [S2-A20-P029-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L66) · [S3-A20-P030-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L63)

D · [scripts/gitops-continuous.mjs:57-97,174-179](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/gitops-continuous.mjs#L57-L97) · [gitops/production/config.json:1-19](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/production/config.json#L1-L19)

**REFACTOR** · GitOps prüft den fertigen Satz vor Ausgabe einmal nach Zielidentität. Jede Reihenfolge und beide Schalter gegen vorhandene und neue Kinder testen. Lokale Prüfung erst bei null durchgelassenen Kollisionen und unverändertem Normalrender ablösen. Vorigen Satz samt Generator pinnen.

## [U03 · Plattform ohne Maximum, derselbe Wert im Start- und Shutdownpfad](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L25-L33) · IMPROVE

Plattform ohne Maximum, derselbe Wert im Start- und Shutdownpfad. 2147483648 ms schrumpfen in der Timerprobe auf 1 ms. HTTP hat eine eigene Eingabe und AbortSignal. Gleicher Grenzfall, getrennte Verträge.

[S3-A06-P003-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L29) · [S4-A06-P002-F03](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L20) · [S5-A04-P025-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L13)

D · [skills/common/plugin-runtime/foundation/config/platform.schema.json:95](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugin-runtime/foundation/config/platform.schema.json#L95) · [skills/nova/core/execution/engine-runtime.ts:84](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/engine-runtime.ts#L84) · [skills/nova/core/execution/adapter-startup.ts:102,146](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/adapter-startup.ts#L102) · [skills/nova/core/execution/adapter-support.ts:15-18](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/adapter-support.ts#L15-L18) · [skills/nova/core/execution/adapters.ts:79-82](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/adapters.ts#L79-L82) · [skills/common/plugins/network-http/schemas/config.schema.json:1](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/network-http/schemas/config.schema.json#L1) · [skills/common/plugins/network-http/src/adapter.ts:33,55-57,125](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/network-http/src/adapter.ts#L33)

**IMPROVE** · Core und HTTP prüfen vor Aktivierung. 0, 1, 2147483647, 2147483648 und 4294967296 gegen beide Timer testen. Erst nach Inventur aller Profile zu grosse Werte ablehnen, gültige Wartezeiten erhalten. Geprüftes altes Profil zurückspielen. Eine Jobfrist verhindert keinen vorzeitigen lokalen Timeout.

## [U04 · Die beiden Plugins verwenden dieselbe Fünf-Versuche-Regel](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L35-L43) · IMPROVE

Die beiden Plugins verwenden dieselbe Fünf-Versuche-Regel. Jede Observer-Registrierung führt im jeweiligen Drain eine eigene Sperrmenge für betroffene Runs. Der Aufrufer verwirft das Drain-Ergebnis. Separat verwechselt der Host leeren Fehlertext mit Erfolg und zählt Checkpoint-Rekonstruktion als Lieferung.

[S2-A17-P005-F02](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L50) · [S3-A17-P010-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L39) · [S1-A17-P014-F01](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L38) · [S1-A17-P014-F02](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L39)

D · [skills/common/plugins/agent-observability/plugin.json:26-30,51-55](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/agent-observability/plugin.json#L26-L30) · [skills/common/plugins/telemetry-observer/plugin.json:45-49](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/telemetry-observer/plugin.json#L45-L49) · [skills/nova/core/telemetry/observers.ts:70-107](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/telemetry/observers.ts#L70-L107) · [skills/nova/core/execution/engine-runtime.ts:90-98](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/engine-runtime.ts#L90-L98)

**IMPROVE** · Nova behält getrennte Senken und Cursor wegen unabhängiger Zustellung. Typisiertes Ergebnis je Run, Event und Senke. Leerer Fehler darf nie quittieren. Nach fünf Fehlern E2 sperren, anderen Run bedienen, E1 kontrolliert abgleichen, erst dann E2. Beim Rückweg Freigabe stoppen und Cursor erhalten.

## [U05 · Produzent liefert sechs Zähler](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L45-L53) · IMPROVE

Produzent liefert sechs Zähler. Ops prüft sie nur bei vorhandenem Objekt. Erfolg ohne Evidenz und fehlendes Testorakel sind Implementierungs- und Testsicht desselben Vertrags.

[S2-A18-P018-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L45) · [S5-A18-P020-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L56)

D · [tools/ops-mcp/src/nova-command.txt:184-211](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/tools/ops-mcp/src/nova-command.txt#L184-L211) · [tools/ops-mcp/src/nova.mjs:46-54](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/tools/ops-mcp/src/nova.mjs#L46-L54) · [tools/ops-mcp/test/nova-control.test.mjs:1-190](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/tools/ops-mcp/test/nova-control.test.mjs#L1-L190)

**IMPROVE** · Ops verlangt bei erfolgreicher evidence-Aktion alle sechs Zähler. Status bleibt separat nutzbar. Fehlend, partiell, negativ und vollständig gegen feste Antworten testen. Alte Clients erst nach null falschen Erfolgen ablösen. Bei Inkompatibilität Evidenzfreigabe sperren, Nur-Lese-Status erhalten.

## [U06 · Ein irreführender Herkunftstext](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L55-L63) · IMPROVE

Ein irreführender Herkunftstext. Terraform wird aus Source gebaut. Zwei verschiedene Skripte brechen beim Go-Vergleich ohne Versionsdiagnose ab.

[S3-A19-P018-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L20) · [S4-A19-P023-F01](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L14) · [S3-A19-P018-F02](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L30) · [S4-A19-P023-F02](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L21)

D · [docker/runtime-binaries/README.md:3-6](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/docker/runtime-binaries/README.md#L3-L6) · [docker/Dockerfile.nova:20-24,201-202,219-226](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/docker/Dockerfile.nova#L20-L24) · [docker/nova-tools/terraform/build.sh:7-24](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/docker/nova-tools/terraform/build.sh#L7-L24) · [docker/runtime-binaries/build.sh:6](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/docker/runtime-binaries/build.sh#L6)

**IMPROVE** · Packaging trennt Binärherkunft und Archivprüfung. Beide Builds mit richtigem und falschem Pin prüfen. Erst bei je einer Meldung mit Soll, Ist und Pinquelle gemeinsame Diagnose übernehmen. Voriges Buildrezept samt Modulstand behalten.

## [U07 · Payload und Testsuite treffen dieselbe relative Envelope-Referenz](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L65-L73) · IMPROVE

Payload und Testsuite treffen dieselbe relative Envelope-Referenz. Eine aufgelöste Einzelprobe beweist keinen unveränderten Suite-Durchlauf.

[S3-A03-P019-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L4) · [S5-A03-P028-F03](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L10)

D · [contracts/telemetry/v1/tests/contracts.test.mjs:10-18](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/contracts/telemetry/v1/tests/contracts.test.mjs#L10-L18) · [contracts/telemetry/v1/payloads/agent.delivery.target.schema.json:1-25](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/contracts/telemetry/v1/payloads/agent.delivery.target.schema.json#L1-L25)

**IMPROVE** · Vertragsmaintainer registrieren die kanonischen Bezugspfade im Test. Alle Varianten ohne Hilfsalias kompilieren, fehlende Quelle muss weiter scheitern. Hilfsprobe erst bei grünem unverändertem TS/Go-Lauf entlassen, sonst alten Generator pinnen.

## [U08 · Zwei Berichte zur nachgebauten Ingestion-Fixture](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L75-L83) · REFACTOR

Zwei Berichte zur nachgebauten Ingestion-Fixture. Separat fordert Control die Bindung auch bei deaktiviertem Dienst. Der erfolgreiche native Render deckt diesen Fall nicht ab.

[S1-A20-P014-F03](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L57) · [S2-A20-P011-F02](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L56) · [S1-A20-P014-F01](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L55)

D · [tests/verification/deployment/prism-ingestion-resources.test.mjs:8-19](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/tests/verification/deployment/prism-ingestion-resources.test.mjs#L8-L19) · [tests/verification/deployment/prism-native-runtime.test.mjs:11-24](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/tests/verification/deployment/prism-native-runtime.test.mjs#L11-L24) · [charts/prism/templates/ingestion.yaml:1-5](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/prism/templates/ingestion.yaml#L1-L5) · [charts/prism/templates/workloads.yaml:115-117](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/prism/templates/workloads.yaml#L115-L117)

**REFACTOR** · Prism-Chart nutzt dieselbe native Fixture und eine Entscheidung für Dienst und Verbraucher. Aus ohne Schlüssel starten und Corpus-Anfrage als nicht verfügbar beantworten. Ein muss Quarantäne und Bindung nachweisen. Erst dann Hilfswerte entfernen. Zurück auf gepinntes vollständiges Profil.

## [U09 · Fehler vor der Abnahme](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L145-L153) · REFACTOR

Lesen und Dispatch können wie ungültige Agentenausgabe erscheinen, ein Schreibfehler wie eine ungültige Quelle. Handoff gibt dagegen fremde Meldungen weiter. Gleiche diagnostische Lücke, verschiedene Fehlerorte.

Belege · S2-A09-P001-F02 · S4-A09-P004-F02 · S5-A09-P009-F01 · S1-A09-P006-F01 · S3-A08-P003-F02

D · `skills/nova/plugins/architecture-validator/src/stage.ts:10-36` · `skills/nova/plugins/case-study/src/stage.ts:6-14` · `skills/nova/plugins/preflight-contract/src/source-stage.ts:20-40` · `skills/nova/plugins/demo-handoff/src/delivery.ts:5-9` · `skills/nova/plugins/demo-handoff/src/ready.ts:6-10`

**REFACTOR** · Jedes Plugin ordnet Lesen, Aufruf, Parse und Persistenz lokal zu. Operation, Run, Stage, Attempt, Wirkung und nächster Abgleich gehören in den gemeinsamen Fehlervertrag. Je Fehlerort kontrolliert scheitern lassen. Null fachliche Reparaturen allein wegen Infrastruktur. Bei unbekanntem Write bisherigen Versuch sperren, keine automatische Wiederholung.

## [U10 · Drei P1 für einen verlorenen Rückweg](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L155-L163) · REFACTOR

Die ersten drei IDs betreffen dieselbe fehlende Übergabe. Der Plan schreibt oder entfernt runtime-code.json bedingt. Die feste Stagingliste ignoriert den Pfad. R2S2/A21-P110.md 24–30 zeigt für 0e5427a9392396026003be5816637242021f4520 neun Planpfade, acht Änderungen, sieben übernommene Änderungen. Die Prüfung des Commits blockiert mit GITOPS_SELECTED_RECEIPT_MISMATCH. Kein Live-Fehlrollout. Andere Grenze in R2S2/A21-P019.md 34–36,47–48 ist Chartdrift trotz vorhandener Historie.

Belege · S3-A21-P003-F01 · S4-A21-P010-F01 · S2-A21-P110-F01 · S2-A21-P019-F01

D · `scripts/gitops-rollback.mjs:14-50` · `.github/workflows/rollback-runtime.yaml:32-39,47-64` · `scripts/gitops.mjs:37-59`

**REFACTOR** · Die Release-Verantwortlichen leiten den erlaubten Änderungs- und Löschsatz aus dem Plan ab. Den Vorschlagscommit ohne Arbeitsbaumreste verifizieren. Änderung, Wegfall und unveränderte Codeauswahl müssen exakt dem Plan entsprechen. Feste Liste erst danach entfernen. Bei Drift PR sperren, bisherige Auswahl erhalten.

## [U11 · Übernommene Rollen und unempfindlicher Test](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L165-L173) · IMPROVE

Vier neue IDs und der A20-Testbefund beziehen sich auf dieselbe Mutation. Bei Nova fehlt source bereits. Der Löschversuch ändert nichts. Anders der Betriebsleser, der für das übernommene Prism-Archiv den globalen Commit erwartet. P123 reproduziert die Bytes und meldet trotzdem K10 FINDING. Vergleich der Massstäbe unten.

Belege · S1-A21-P008-F02 · S4-A21-P010-F03 · S5-A21-P050-F01 · S3-A21-P121-F02 · S2-A20-P029-F02 · S4-A21-P007-F01

D · `tests/verification/deployment/gitops-buster-scope.test.mjs:60-67` · `releases/runtime-code.json:2-28` · `scripts/updates/runtime-components.mjs:33-36` · `scripts/updates/materialize-release.mjs:42-48` · `docs/use/maintenance.md:999-1017`

**IMPROVE** · Freigabetests müssen zuerst die wirksame Mutation beweisen. Die Betriebsprüfung löst explizite und geerbte Herkunft wie die Materialisierung auf. Beide mit falschem Archivstamm und falscher Revision prüfen. Erst nach echter Ablehnung alte Probe und abweichende Anleitung ersetzen. Frühere Quittungen unverändert lesen.

## [U12 · Leere und fremde Erfolge](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L175-L183) · IMPROVE

Die CI-Hilfslogik kann eine leere Ergebnismenge akzeptieren, der Quellencheck alle fehlenden Familien überspringen. Im Parallelitäts-Preflight genügt ein fremder Abschluss, beim Benachrichtiger ein Objekt. Ähnliche Fehlurteile an vier eigenständigen Grenzen. Kein Nachweis eines leeren produktiven Actions-Graphen.

Belege · S5-A21-P002-F01 · S2-A21-P120-F01 · S4-A21-P111-F01 · S4-A21-P111-F02 · S5-A21-P112-F01 · S2-A18-P018-F01 · Q005

D · `.github/workflows/pipeline-reliability.yaml:9-21` · `scripts/updates/verify-release-source.mjs:50-72` · `scripts/openclaw-concurrency-preflight.mjs:82-94,155-184` · `scripts/pipeline-light-openclaw-notify.sh:147-152`

**IMPROVE** · Jede Stufe führt erwartete IDs, Pflichtmenge und Ergebnis selbst. Nova darf Exit 0 eines Jobs nur mit korreliertem Effekt anerkennen. Leere Pflichtmenge, fremde ID, Abbruch und Fehlerobjekt sperren. Optionales Fehlen als übersprungen ausweisen. Erst bei vier negativen und passenden positiven Kontrollen alte Auswertung ablösen. Zuletzt bestätigte Freigabe behalten.

## [U13 · Generierte SDK-Grenze](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L185-L193) · IMPROVE

Der erneute Compilerimport nach Lockinstallation bestätigt den Versionskonflikt aus P02. Ein anderes Problem ist die sequentielle Ausgabe von Bild und Manifest. Eine teilweise publizierte Baseline kann nicht aus einem erfolgreichen Einzelwrite abgeleitet werden. Beim Helm-Inventar fehlt ein eigenes Prozessbudget.

Belege · S3-A21-P116-F01 · S4-A04-P002-F02 · S3-A21-P116-F02 · S3-A21-P116-F03

D · `package.json:219-221` · `scripts/generate-plugin-sdk-types.mjs:1-10` · `scripts/generate-real-e2e-visual-baseline.mjs:10-14` · `scripts/generate-local-helm-authorities.mjs:18-36`

**IMPROVE** · Buildteam prüft SDK aus sauberem Lock und erzeugt Baselines in isolierter Arbeitskopie. Erst beide Digests prüfen, dann gemeinsam freigeben. Unterbrechung nach Bild sowie Prozessabbruch müssen mit Phase und Ursache sichtbar bleiben. Vorige vollständige Baseline und Lock zurückholen.

## [U14 · Signal, Transport und fachliche Ablehnung](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L262-L273) · IMPROVE

**IMPROVE** · S6 D4/D6

**D und bestätigte Beobachtung.** S1 und S3 treffen dieselbe Signalgrenze. kill EACCES unterbricht das erwartete GIT_OUTPUT_LIMIT. Eigenständige Vertragsfrage bei Forge, completed plus blocked scheitert, blocked plus blocked kann mit leerem Grund bestehen. Im Compiler-Test genügen Abbruch und fehlende Ausgabe, im Dispatch-Test kann bereits assert.fail die erwartete Ablehnung liefern.

`skills/common/plugins/git-workspace/src/runner.ts:48–49,69–73` · `skills/nova/plugins/implementation-agent/src/protocol.ts:125–142` · `skills/nova/plugins/implementation-agent/src/stage.ts:75–79` · `tests/verification/contracts/check-project-compiler.mts:194` · `tests/verification/reliability/nova-dispatch-retained-authority.test.mjs:49–67,83–104`  
R3S1/A10-P001.md:13–17 S1-A10-P001-F01 · R3S3/A10-P002.md:45–47 S3-A10-P002-F03 · R3S2/A10-P004.md:10–14 S2-A10-P004-F01 · R3S4/A10-P003.md:20–22 S4-A10-P003-F02 · R3T08/A22-P094.md:33 T08-A22-P094-F02 · R3T03/A22-P139.md:38–50 T03-A22-P139-F01

**Vorschlag.** J10 und P06 brauchen getrennte Status für Prozess, Protokoll und Fachentscheidung. Verbotenen Callback zählen und Ablehnungsgrund prüfen, bei Transportfehler keine fachliche Reparatur starten. Schutz vor ready ohne Checks erhalten.

**Abnahme und Rückweg.** AC-P004-01/02 um die vollständige Statusmatrix und Parsefehler ergänzen, dann AC-94-B mit Timeout und PROJECT_TEXT_REQUIRED:review.agent sowie AC-139-3 mit Callbackzähler wiederholen. Nur benannte Ablehnung und null Aufrufe gelten. Alte untypisierte Resultate gesperrt anzeigen.

## [U15 · Frische, Konsistenz und Bedeutung eines Testberichts](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L275-L286) · REFACTOR

**REFACTOR** · S6 D4/D6

**D und bestätigte Beobachtung.** Direct-command weist Exit 1 und leere Pflichtberichte zurück, akzeptierte aber Alt-XML nach No-op. Davon unabhängig überstimmte ein grüner Fall failures=1. A22 prüft den Mischfall, lässt die Widerspruchslücke. Der Finalizer vereinigt failed und errored. Analog erreichte ein DA bei LF=2 und LH=1 das 100-Prozent-Budget.

`skills/buster/plugins/direct-command/src/provider.js:86–125,132–200` · `skills/buster/plugins/junit-report-adapter/src/adapter.js:195–200,218–263` · `skills/buster/engine/test-gates/report-finalizer.ts:16–37` · `skills/nova/core/test-gates/remote-result-authority.ts:120–125` · `skills/buster/plugins/coverage-budget/src/provider.js:14–38,80–96`  
R3S1/A13-P007.md:20 S1-A13-P007-F01 · R3S3/A13-P009.md:25–27 S3-A13-P009-F01 · R3S2/A12-P007.md:15–30 S2-A12-P007-F02 · R3T03/A22-P086.md:35 T03-A22-P086-F02 · R3S1/A13-P005.md:19–22 S1-A13-P005-F01

**Vorschlag.** Leeres Verzeichnis je Attempt beim Runner, Summenkontrolle vor Detailkappung im Adapter, getrennte Ursachen bei gleicher Ablehnung in Nova. Unabhängige Autoren erhalten Mischfall, dekodierte Meldung und Grenzwertvergleich 50/50 gegen 50/51.

**Abnahme und Rückweg.** AC137-B mit frischem, fehlendem und altem XML, AC86-C mit vier Fallarten, dann Summen manipulieren und AC135-C wiederholen. Null grüne Alt- oder Widerspruchsfälle. Bestehende Bytes lesend gegen beide Parser prüfen, bei Abweichung keine automatische Freigabe.

## [U16 · Aktive Regel statt erfolgreicher Sonde](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L288-L299) · KEEP

**KEEP** · S6 D6

**D und bestätigte Beobachtung.** Setup, Extraktion und Logout ermöglichen fachliche Negativtests. HTTP 500 bei Soll 500 besteht, bei Soll 200 scheitert es, ohne Erwartung kann es bestehen. Axe kennt befristete Ausnahmen, kann ohne ausgewertete Regel bestehen. Lint übersieht TRACE bzw. ungültiges GET. Der Laufzeitprovider akzeptiert Datum ohne Zeit und zählt ein astrales Zeichen falsch.

`skills/buster/plugins/api-flow/src/provider.js:53–78,103–122,127–150` · `skills/buster/plugins/axe/src/provider.js:79–112` · `skills/nova/plugins/lint/src/engine/openapi-tool.ts:27–51` · `skills/buster/plugins/openapi/src/provider.js:75–96`  
R3S2/A13-P002.md:21–25 S2-A13-P002-F01 · R3S2/A13-P003.md:17–23 S2-A13-P003-F01 · R3S2/A14-P007.md:20–28 S2-A14-P007-F01 · R3S3/A13-P012.md:25–27 S3-A13-P012-F01

**Vorschlag.** Die unabhängige Erwartung, genaue Ausnahme und fachliche Negativprobe erhalten. Eine pauschale 2xx-Regel verlöre Fehlerverträge. Strukturprüfung des Vertrags und Laufzeitprüfung der Antwort haben verschiedene Eingaben. Gemeinsame Testvektoren genügen, keine weitere Prüfinstanz.

**Abnahme und Rückweg.** AC02-A–C, AC03-A/B und AC07-A mit leerer Regelauswahl, TRACE und fehlender Erwartung wiederholen. Nur explorativ als Sonde zählen. Gegen date-time vollständigen UTC-Wert und reines Datum sowie 😀 mit maxLength 1 testen. Bis Parität am alten Dialekt festhalten und unklare Fälle sperren.

## [U17 · Leere oder fremde Erfolge entlang der Abnahme](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L301-L312) · REFACTOR

**REFACTOR** · S6 D4/D5/D6

**D und bestätigte Beobachtung.** U12 setzt sich fort. Ein negativer Capability-Check mit leerer Fehlerliste, null Matrixfälle, der erste fremde Import, leere Graphresultate und ein intern konsistenter Fremdlauf überwinden jeweils lokale Prüfungen. Kind-ID und eigener exit_code können einem grünen Prozess widersprechen. Prism akzeptiert PASS neben FAIL. Einzelne Proben ergeben keinen durchlaufenen grünen Gesamtpfad.

`tests/verification/e2e/check-real-e2e-capabilities.mjs:170–216` · `tests/verification/e2e/run-real-pipeline-e2e.mjs:1388–1419` · `tests/verification/e2e/run-real-pipeline-failure-matrix.mjs:620–683` · `tests/verification/e2e/audit-failure-matrix-contracts.mjs:294–345` · `tests/verification/e2e/nova-e2e-production-preflight.mts:10–11` · `tests/verification/e2e/nova-http-production-preflight.mts:145–148` · `tests/verification/e2e/real-run-evidence.mjs:138–179,304–397` · `tests/verification/live/prism-production-failures.mjs:16–17`  
R3T01/A22-P107.md:30–45 T01-A22-P107-F01 · R3T02/A22-P112.md:22–40 T02-A22-P112-F01 T02-A22-P112-F02 T02-A22-P112-F03 · R3T07/A22-P106.md:28–32 T07-A22-P106-F02 · R3T09/A22-P108.md:26 T09-A22-P108-F01 · R3T06/A22-P109.md:28–30 T06-A22-P109-F01 · R3T07/A22-P110.md:25–29 T07-A22-P110-F02 T07-A22-P110-F03 · R3T05/A22-P133.md:12–18 T05-A22-P133-F01 · R3T08/A22-P093.md:29–31 T08-A22-P093-F02 T08-A22-P093-F03

**Vorschlag.** Runner meldet beobachtete Fälle und Werkzeugpaare. Bericht ordnet Run, Revision, Job, Suite, Versuch, Tool und Baseline zu. Abnahme vergleicht separat autorisierte Pflichtmenge mit genau einem widerspruchsfreien Ergebnis je Schlüssel. JSON und Markdown aus derselben Auswahl. 401/403 und die gemeinsame Baseline für Defekt und Korrektur bewahren.

**Abnahme und Rückweg.** 92 Materialisierungen aus AC106-B und 46 registrierte Szenarien aus AC-112-A als Strukturproben ausweisen. Leere, doppelte, fremde, verlorene und umsortierte Ergebnisse sowie [PASS,FAIL] injizieren. Streng nur vollständige Übereinstimmung grün, explorativ Teilmenge mit Fehlstellen. Alte Ergebnisse lesbar lassen und aus Freigaben ausschliessen.

## [U18 · Erwarteter Fehler und unabhängiger Abbau](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L314-L325) · IMPROVE

**IMPROVE** · S6 D1/D2/D3

**D und bestätigte Beobachtung.** Erwarteter erster Git-Löschfehler plus erfolgreiche Folgelöschung kann ok ergeben, selbst wenn zusätzliche Bereinigung scheitert. Daneben wertet eine Lookup-Probe fehlende Sicht als Abwesenheit. Unterschiedliche Ursachen. Die schrittweisen Fehlerdaten und die zweite Löschkontrolle sind wertvoll.

`tests/verification/e2e/run-real-pipeline-e2e.mjs:202–296,315–411,1548–1559` · `tests/verification/contracts/check-pipeline-kubernetes-fixture-live.mts:133–162`  
R3T03/A22-P111.md:38–52 T03-A22-P111-F01 T03-A22-P111-F02 T03-A22-P111-F03 · R3T03/A22-P086.md:45 T03-A22-P086-F04 · R3T07/A22-P110.md:33 

**Vorschlag.** P10 um getrennte Quittungen für Szenario, Ressourcen und Sichtbarkeit ergänzen. Je Versuch eigenen Belegordner erhalten. Fehlender Zugriff bleibt unbekannt und verhindert Wiederbenutzung.

**Abnahme und Rückweg.** AC111-D je einmal mit Fehler an Cluster, Remote, Artefakt und Blocker wiederholen. AC86-E mit leerer gültiger Antwort, Treffer und Fehler. Nur bestätigte Abwesenheit aller Sollobjekte erlaubt Abschluss. Bis dahin bisherige Spuren aufbewahren und Abgleich statt automatischer Wiederholung.

## [U19 · Aktiven Reader erhalten und Ausgabe unabhängig prüfen](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L357-L365) · IMPROVE

P003,129 und L26. .github/workflows/docs-checks.yaml:22–28 installiert Root und Reader getrennt, ruft check, test, build und check-artifact auf. package.json:195–203 enthält ausserdem status und serve. scripts/docs-reader/build.mjs:11–83 übernimmt Seiten und Assets. Erst die Negativprobe P003-N mit absichtlich verändertem Lock (markdown-it 15.0.2 statt 15.0.3) liefert EUSAGE. Eigene isolierte Installation mit npm ci --offline --ignore-scripts im Reader ergab 137 Pakete. Das beweist keinen vollständigen Root-Build.

Eigenprobe Node 24.24.0 nach Verlust der ersten temporären Umgebung. Der Root-Pin parse5 8.1.1 fehlte im neuen Offline-Cache (ENOTCACHED). Für die leere Schleife ausschliesslich Import Zeile 5 von scripts/docs-reader/check-artifact.mjs durch eine bei Aufruf werfende parse-Funktion ersetzt. node isolated.mjs empty mit reader-manifest.json, schemaVersion kubeclaw-reader-artifact.v1, outputs [] und pageCount 0 liefert vier Nullen und Erfolg. Bei 1 schlägt Zeile 45 fehl. P129-C belegt den Nullfall zusätzlich im Original. Keine HTML-Verarbeitung in der eigenen Probe.

Erhalten, weil der Reader Routen, lokale Links, Assets und reproduzierbare Ausgabe unabhängig von historischen Generatoren bereitstellt. R4C phase2/2.2.1.md AC24-L mit 166 Baseline-Routen und phase2/2.23.1.md AC-Q039 mit 213 Seiten, 81 Assets, 235 HTML-Dateien, 58669 lokalen Links, 350 Prüfsummen, 28 Diagrammen und 12 Suchfragen als Regression nutzen. 12/12 npm-Tests decken die separaten 27/103 Zusatztests nicht ab. Auch check-search, check-diagrams und check-source-links getrennt ausweisen.

Abnahme gegen unabhängige Sollpfade inklusive Startseite, nicht bloss eigene Anzahl. Fehlende Seite, leerer Bestand, ungültiges Fragment und unterbrochener Build dürfen letzte gute Ausgabe nicht ersetzen. Nach Neustart gleiche Digests, gerenderte Warnungen aus P21 und Routen prüfen. Einmalige Suchnormalisierung nur bei gleichem Rang und gemessenem Speicher- und Zeitvorteil übernehmen. Kein weiterer Dienst. Grenzen zu Browser und Historie in L26.

## [U20 · Fehlercodes und Provider gemeinsam auffindbar machen](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L367-L371) · REFACTOR

P026,133. scripts/generate-buster-error-reference.mjs:16–34,1384,1424 scannt 76 Quellen, stoppt bei sechs unklassifizierten INVALID-Fällen vor dem Schreiben. 70 neue Codes fehlen der Referenz. scripts/generate-buster-provider-reference.mjs:191,300,307 erwartet fest 19 statt 20. Das sind verschiedene Fehler. Die erste Prüfung schützt die Erklärbarkeit, die zweite erkennt eine geänderte Auswahl, kann aber keine richtige Zusammensetzung garantieren.

Fachliche Erklärung am jeweiligen Feature halten. Aus registrierten IDs und ausführbaren Fehlerpfaden ableiten, gegen unabhängige erwartete Fähigkeiten testen. Gleiche Anzahl mit vertauschtem Provider, fehlende Diagnose und syntaktisch richtiger Pin mit falschem Inhalt müssen scheitern. Git-Aufruf befristen. Bei Abbruch alten vollständigen Stand behalten und aus frischem Checkout reproduzieren. Manuelle und externe Generatornutzer offen.

## [U21 · Konfigurationsprüfung nach Auswahl](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L373-L379) · REFACTOR

P109,111,120,126,128. scripts/infrastructure-chart.mjs:15–32 verwendet den Infrastruktur-Lock, GitOps eigene Ziele. Die historische Vorprüfung blockiert schon vor Moduswahl. In P128 sind 22 Quellen geändert, vier Chartprojektionen abweichend. Ein Kommentar zählt fälschlich als Referenz, ein zitierter Schlüssel fehlt. P126 an scripts/docs-runtime-consumer-contracts.mjs:1424–1552 hat neun veraltete Rezeptbindungen. Derselbe Beleg wird wiederholt gehasht.

R4C phase2/2.23.1.md A23-P126-B trennt regulären Abbruch an busterNamespaceBroker.allowedPrefixes vom Wartungsmodus mit ENVIRONMENT_PRODUCER_HELPER_CUSTODY_UNQUALIFIED für Deployment und Backup. Geänderte Direktiven in _registry-clients.tpl und fehlendes Rezept für _backup-job.tpl. Die zwei Deklarationen sind damit nicht positiv geprüft. K11 bleibt im Ursprungsbestand BLOCKED.

Abnahme für direkte und GitOps-Auswahl inklusive Prism-Agent-Overlay. Je gewählter Quelle einmal Originalbytes vergleichen, Feldpfad mit YAML-Parser prüfen. Fremde Auswahl darf die Diagnose nicht verdecken. Nach Aktualisierung beider Bindungen vollständige Probe ohne Wartung, fehlenden Helper gezielt ablehnen. Zeitlimit und Neubeginn ohne Teilausgabe prüfen. Keine Vermutung über geladene Clusterwerte.

## [U22 · Objektidentität vor Anreicherung](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L381-L385) · REFACTOR

P025,107,113,114,119,123. scripts/docs-api-product-scope.mjs:887,896–917 wählt Deployment. 245 Wiederholungen in 28 Feldbelegen. AC-119-B zeigt beim direkten Job-Selektor eine überschriebene Identität, beim Webhook dagegen Ablehnung. P107 prüft nachgelagert Vertragsgleichheit in scripts/docs-api-reference.mjs:175–182. P123 meldet 700 nicht direkt selektierbare Kontextpfade. Vier Operationsbelege in P025 zeigen auf falsche Zweige von scripts/deploy.sh:1153–1260. Eine gemeinsame Zählung würde diese unterschiedlichen Ursachen verdecken.

Identität vor Default und Anreicherung prüfen. Bei gleicher Version, Kind und Feld muss Wiederholung stabil sein. Konflikt ablehnen und Kontextpfade von Selektoren trennen. Null, leer und fehlend aus P107 erhalten. Aus P114 explizite Audience vor Default (demo-readiness.go:101–123) sowie Löschauftrag getrennt von beobachteter Abwesenheit behalten (main.go:1482–1492,1523ff). Fachliche Normalisierer für Kartenschlüssel und Löschoptionen getrennt lassen. Lint-Projektion separat gegen Policy prüfen. Keine Aussage über Serverrechte.

## [U23 · Transportvollständigkeit](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L405-L407) · IMPROVE

R5T01 A24-P002 beide Bereiche 1–3000 und 3001–5974 sowie P003 verify-transfer.py 7–23. Empfänger prüft Manifest, Tar und optional WIP. 582+594 eindeutige Mitglieder und 31’582’089 Nutzbytes sichern die Übertragung, neun vollständige und acht partielle Stände brauchen getrennte Kennzeichnung. Ein Set verwischt Duplikate, optimiertes Python überspringt assert. D10/L16/P23 ergänzen. Unabhängig gepinnte Pflichtlisten vor Entpacken explizit mit Anzahl, Pfaden, Grössen und Hashes vergleichen. Leere Liste, Duplikat, Kürzung und falscher WIP-Schalter müssen mit und ohne -O sperren und Pfad, Soll/Ist und nächsten Prüfschritt melden. Transport darf die redaktionelle Abnahme nie ersetzen.

## [U24 · Review-Modus und Versionspaar](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L409-L411) · IMPROVE

R5T04 A24-P021 AC-03/04. Historische Pair-Fixture ohne Modus erreicht 2/4, mit passender Auswahl 4/4. Ein Tippfehler kann beim Fixture sechs Aufrufe im falschen Modus erzeugen. Auswahl wie im aktiven stage.ts 43–49,132–135 binden. Für Bundle/Report/Governor v1/v2/v1 und v2/v3/v2 jeweils Schema, Digest und konsumierte Summary prüfen. Unbekannten Modus vor Produktion und gemischte Versionen vor Abnahme sperren. P26 schützt das portable Ergebnis, keine stillschweigende Legacy-Wahl.

## [U25 · Mobile Wirkung je Schritt](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L417-L419) · REFACTOR

R5T02 A24-P013 AC-T02-013-A/B. tests/mobile.spec.mjs 3–53 kann kompensierende Aktionen übersehen. Statt derselben Endansicht nach Gegenbewegungen die unabhängige J32-Folge nach jeder Aktion an Frame und Reload beobachten. Services als tatsächlichen Text, reale Breite und mindestens 44 px Bedienhöhe messen. Bei 844×390 liegt y=700 ausserhalb. Swipe im sichtbaren Bereich mit positivem Scrollweg, unverändertem Dokument und erfolgreicher Folgeeingabe verlangen. Mausrad genügt dafür nicht. Aktive skills/prism/studio/tests/editor-interaction.spec.mjs 53–72,123–144,175ff für Touch-Abbruch und Reload separat erhalten.

## [U26 · Persistenz statt Projektionsvergleich](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L421-L427) · IMPROVE

R5T02 A24-P019 AC019-B. 6/6 grün trotz gemeinsam entfernter Identitätsprüfung und unterdrücktem Status-Write. J33 allein würde verlorene Änderungen nicht entdecken. Beide Mutationen einzeln gegen unabhängige Erwartungen prüfen. ID- und Typwechsel müssen scheitern. Nach gültigem Write und Reload Degraded, Revision 2 und keine Puck-internen Daten verlangen. Bei fehlerhaftem zweiten Batch-Schritt unveränderten Ausgang lesen. Erst wenn jede Mutation ihren eigenen Test bricht, ist der Ersatz aussagekräftig.

### S7-AC19 · Gegenprobe zu L25 und J33

AC-Z-L25 auf D lokal wiederholt mit Node 24.24.0 und node --input-type=module. skills/prism/pipeline-adapter/index.ts 20–57, baselineDigest sha256: plus 64 Einsen, projectId demo, view v, state default, compact, exact. toBusterPlan und toForgeAssignments für M mit allen eindeutigen IDs. one/two liefern beide Pfade in Eingabereihenfolge. one/one liefert bei a,b für Buster a,b und Forge b, bei b,a entsprechend b,a und a. Die Map behält den letzten Wert. Vor beiden Plänen doppelte IDs sperren, bei gültigen Aufträgen Zielbindung je Modul und Gesamtmenge gegen freigegebene Baseline prüfen. Das ist ein anderer Fehler als J34. Keine gemeinsame generische Identitätsschicht und keine Aussage über einen realen Dispatch.

## [U27 · Relevanz und Laufzeit getrennt messen](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L429-L433) · IMPROVE

R5T03 A24-P014 A–C, verify-local.mjs 38–86 und verify.mjs 55–115. Root erreicht nur PGlite. 50 lokale Abfragen mit Precision 1 ohne Recall. Nativ PostgreSQL 17.12 mit pgvector 0.8.0 zweimal je 125 Messungen, Recall@20 0,60 statt ≥0,80, Exit 1 trotz p95 31,92 bzw. 31,69 ms. Kategorie ist bereits Pflichtfilter und die Vektorsortierung liefert die Referenz für Hybrid. Das misst weder unabhängige fachliche Relevanz noch Verbesserung gegenüber Text. Bei 20 Zeilen sogar grün ohne gesperrte Fixtures.

Gemeinsame gelabelte Fälle, Mindestbesetzung inklusive Ablehnungen und Bewertungsregel, getrennte DB-Adapter. Text, Vektor und Hybrid gegen unabhängige Soll-IDs messen. 0 und 20 als unzureichend zurückweisen. Beim 10000er Vergleich Precision@10 ≥0,70, nativer Recall@20 ≥0,80, J35 und beide p95-Urteile gesondert ausgeben (250/251/300/301 ms testen, derzeit nur >300 wirksam). Engine, Korpus, Hardware, Soll/Ist und erste fehlende Messung nennen. Fehlender Serverlauf bleibt offen. Nur Wegwerf-DB, schema.sql 1–3 entfernt das Testschema vor BEGIN. Kein Restore- oder Infrastrukturentscheid.

## [U28 · Beobachtbare Isolation](https://github.com/datrab/kubeclaw/blob/2e985bcc31e97eba3d21ee7c4d3df2bbcdf9ffc9/docs/audit/phase2/parallel/S7/ursachen.md#L435-L439) · IMPROVE

R5T03 A24-P016 AC-SPEC und P015 AC-FLOW. tests/isolation.spec.mjs 1–52 belegt Textdarstellung, Auswahl, gesperrten Elternzugriff und unveränderte Elternadresse. Diese positiven und negativen Eigenschaften beim Wechsel zu Studio schützen. Der letzte Test variiert gleichzeitig Quelle und Inhalt. 3/3 grün belegen daher nicht jede benannte Ablehnung. location.origin benennt die Adresse, self.origin des isolierten Frames war null.

Im echten Frame wörtliche Darstellung und gültige Auswahl prüfen, Eltern-DOM, Speicher und Navigation getrennt beobachten. Für jede tatsächlich vereinbarte Regel nur einen Wert ändern, alte Frame-Quelle nach Wechsel berücksichtigen. Bei Ablehnung bleiben Auswahl, Ansicht und Dokument unverändert. Über eine anschliessende gültige Aktion Fortschritt statt blossen Zeitablauf prüfen. Je absichtlich entfernter Kontrolle muss der zugehörige Fall scheitern. Keine Übertragung der Demo-Beobachtung auf alle Browser.
