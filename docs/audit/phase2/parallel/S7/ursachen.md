# Gemeinsame Ursachen und Doppelimplementierungen

Revisionen gemäss [Fixständen](revisionen.csv). Jede ID führt über [Abdeckung](abdeckung.csv) zur Zeile in findings.csv und zum vollständigen gegengeprüften Bericht. Quellzeilen einschliesslich beider Grenzen. Die Empfehlung und ihr Abnahmetest sind Vorschläge.

## U01 · Ursache

Prism berechnet nur einmal einen Zeitverfall. Drei Meldungen zum selben Projektor, dazu eine Testlücke. Der Rohwert bleibt stabil, das an die Generierung übergebene Gewicht halbiert sich. Das widerspricht der dokumentierten Regel.

[S1-A15-P018-F01](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L19) · [S2-A15-P014-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L23) · [S4-A15-P004-F01](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L15) · [S5-A15-P027-F02](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L32)

D · [skills/prism/preferences/index.ts:72-88](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/preferences/index.ts#L72-L88) · [skills/prism/control/preference-snapshot.ts:19-23](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/control/preference-snapshot.ts#L19-L23) · [skills/prism/server/preference-prompt.mjs:1-6](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/server/preference-prompt.mjs#L1-L6) · [docs/decisions/prism.md:103-106](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/docs/decisions/prism.md#L103-L106) · [skills/prism/tests/preferences-generation.test.mts:21-33](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/tests/preferences-generation.test.mts#L21-L33)

**VERIFY** · Prism-Produktverantwortung entscheidet über Gewicht vor neuer Projektionsversion. Sonst ändern sich Entwürfe bei unveränderten Eingaben. Tag 0/180/360 gegen beschlossene Werte prüfen, historische Snapshots unverändert lesen. Vorige Version nur für neue Generationen reaktivieren.

## U02 · Ursache

Ein Generator hängt nach Vorprüfungen Zugänge an. Nur Nova prüft nochmals den Namen. Drei Perspektiven auf dieselbe Lücke, kein Beleg für ein doppeltes Objekt im ausgelieferten Satz.

[S1-A20-P033-F01](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L54) · [S2-A20-P029-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L66) · [S3-A20-P030-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L63)

D · [scripts/gitops-continuous.mjs:57-97,174-179](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/gitops-continuous.mjs#L57-L97) · [gitops/production/config.json:1-19](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/production/config.json#L1-L19)

**REFACTOR** · GitOps prüft den fertigen Satz vor Ausgabe einmal nach Zielidentität. Jede Reihenfolge und beide Schalter gegen vorhandene und neue Kinder testen. Lokale Prüfung erst bei null durchgelassenen Kollisionen und unverändertem Normalrender ablösen. Vorigen Satz samt Generator pinnen.

## U03 · Ursache

Plattform ohne Maximum, derselbe Wert im Start- und Shutdownpfad. 2147483648 ms schrumpfen in der Timerprobe auf 1 ms. HTTP hat eine eigene Eingabe und AbortSignal. Gleicher Grenzfall, getrennte Verträge.

[S3-A06-P003-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L29) · [S4-A06-P002-F03](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L20) · [S5-A04-P025-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L13)

D · [skills/common/plugin-runtime/foundation/config/platform.schema.json:95](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugin-runtime/foundation/config/platform.schema.json#L95) · [skills/nova/core/execution/engine-runtime.ts:84](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/engine-runtime.ts#L84) · [skills/nova/core/execution/adapter-startup.ts:102,146](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/adapter-startup.ts#L102) · [skills/nova/core/execution/adapter-support.ts:15-18](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/adapter-support.ts#L15-L18) · [skills/nova/core/execution/adapters.ts:79-82](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/adapters.ts#L79-L82) · [skills/common/plugins/network-http/schemas/config.schema.json:1](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/network-http/schemas/config.schema.json#L1) · [skills/common/plugins/network-http/src/adapter.ts:33,55-57,125](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/network-http/src/adapter.ts#L33)

**IMPROVE** · Core und HTTP prüfen vor Aktivierung. 0, 1, 2147483647, 2147483648 und 4294967296 gegen beide Timer testen. Erst nach Inventur aller Profile zu grosse Werte ablehnen, gültige Wartezeiten erhalten. Geprüftes altes Profil zurückspielen. Eine Jobfrist verhindert keinen vorzeitigen lokalen Timeout.

## U04 · Ursache

Die beiden Plugins verwenden dieselbe Fünf-Versuche-Regel. Jede Observer-Registrierung führt im jeweiligen Drain eine eigene Sperrmenge für betroffene Runs. Der Aufrufer verwirft das Drain-Ergebnis. Separat verwechselt der Host leeren Fehlertext mit Erfolg und zählt Checkpoint-Rekonstruktion als Lieferung.

[S2-A17-P005-F02](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L50) · [S3-A17-P010-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L39) · [S1-A17-P014-F01](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L38) · [S1-A17-P014-F02](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L39)

D · [skills/common/plugins/agent-observability/plugin.json:26-30,51-55](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/agent-observability/plugin.json#L26-L30) · [skills/common/plugins/telemetry-observer/plugin.json:45-49](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/telemetry-observer/plugin.json#L45-L49) · [skills/nova/core/telemetry/observers.ts:70-107](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/telemetry/observers.ts#L70-L107) · [skills/nova/core/execution/engine-runtime.ts:90-98](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/engine-runtime.ts#L90-L98)

**IMPROVE** · Nova behält getrennte Senken und Cursor wegen unabhängiger Zustellung. Typisiertes Ergebnis je Run, Event und Senke. Leerer Fehler darf nie quittieren. Nach fünf Fehlern E2 sperren, anderen Run bedienen, E1 kontrolliert abgleichen, erst dann E2. Beim Rückweg Freigabe stoppen und Cursor erhalten.

## U05 · Ursache

Produzent liefert sechs Zähler. Ops prüft sie nur bei vorhandenem Objekt. Erfolg ohne Evidenz und fehlendes Testorakel sind Implementierungs- und Testsicht desselben Vertrags.

[S2-A18-P018-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L45) · [S5-A18-P020-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L56)

D · [tools/ops-mcp/src/nova-command.txt:184-211](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/tools/ops-mcp/src/nova-command.txt#L184-L211) · [tools/ops-mcp/src/nova.mjs:46-54](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/tools/ops-mcp/src/nova.mjs#L46-L54) · [tools/ops-mcp/test/nova-control.test.mjs:1-190](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/tools/ops-mcp/test/nova-control.test.mjs#L1-L190)

**IMPROVE** · Ops verlangt bei erfolgreicher evidence-Aktion alle sechs Zähler. Status bleibt separat nutzbar. Fehlend, partiell, negativ und vollständig gegen feste Antworten testen. Alte Clients erst nach null falschen Erfolgen ablösen. Bei Inkompatibilität Evidenzfreigabe sperren, Nur-Lese-Status erhalten.

## U06 · Ursache

Ein irreführender Herkunftstext. Terraform wird aus Source gebaut. Zwei verschiedene Skripte brechen beim Go-Vergleich ohne Versionsdiagnose ab.

[S3-A19-P018-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L20) · [S4-A19-P023-F01](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L14) · [S3-A19-P018-F02](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L30) · [S4-A19-P023-F02](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L21)

D · [docker/runtime-binaries/README.md:3-6](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/docker/runtime-binaries/README.md#L3-L6) · [docker/Dockerfile.nova:20-24,201-202,219-226](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/docker/Dockerfile.nova#L20-L24) · [docker/nova-tools/terraform/build.sh:7-24](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/docker/nova-tools/terraform/build.sh#L7-L24) · [docker/runtime-binaries/build.sh:6](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/docker/runtime-binaries/build.sh#L6)

**IMPROVE** · Packaging trennt Binärherkunft und Archivprüfung. Beide Builds mit richtigem und falschem Pin prüfen. Erst bei je einer Meldung mit Soll, Ist und Pinquelle gemeinsame Diagnose übernehmen. Voriges Buildrezept samt Modulstand behalten.

## U07 · Ursache

Payload und Testsuite treffen dieselbe relative Envelope-Referenz. Eine aufgelöste Einzelprobe beweist keinen unveränderten Suite-Durchlauf.

[S3-A03-P019-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L4) · [S5-A03-P028-F03](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L10)

D · [contracts/telemetry/v1/tests/contracts.test.mjs:10-18](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/contracts/telemetry/v1/tests/contracts.test.mjs#L10-L18) · [contracts/telemetry/v1/payloads/agent.delivery.target.schema.json:1-25](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/contracts/telemetry/v1/payloads/agent.delivery.target.schema.json#L1-L25)

**IMPROVE** · Vertragsmaintainer registrieren die kanonischen Bezugspfade im Test. Alle Varianten ohne Hilfsalias kompilieren, fehlende Quelle muss weiter scheitern. Hilfsprobe erst bei grünem unverändertem TS/Go-Lauf entlassen, sonst alten Generator pinnen.

## U08 · Ursache

Zwei Berichte zur nachgebauten Ingestion-Fixture. Separat fordert Control die Bindung auch bei deaktiviertem Dienst. Der erfolgreiche native Render deckt diesen Fall nicht ab.

[S1-A20-P014-F03](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L57) · [S2-A20-P011-F02](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L56) · [S1-A20-P014-F01](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L55)

D · [tests/verification/deployment/prism-ingestion-resources.test.mjs:8-19](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/tests/verification/deployment/prism-ingestion-resources.test.mjs#L8-L19) · [tests/verification/deployment/prism-native-runtime.test.mjs:11-24](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/tests/verification/deployment/prism-native-runtime.test.mjs#L11-L24) · [charts/prism/templates/ingestion.yaml:1-5](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/prism/templates/ingestion.yaml#L1-L5) · [charts/prism/templates/workloads.yaml:115-117](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/prism/templates/workloads.yaml#L115-L117)

**REFACTOR** · Prism-Chart nutzt dieselbe native Fixture und eine Entscheidung für Dienst und Verbraucher. Aus ohne Schlüssel starten und Corpus-Anfrage als nicht verfügbar beantworten. Ein muss Quarantäne und Bindung nachweisen. Erst dann Hilfswerte entfernen. Zurück auf gepinntes vollständiges Profil.

## D01 · Doppelung

Die ersten zwei IDs betreffen denselben doppelten Adapterpfad. Drei weitere Tests kopieren das Muster. Der Cutover-Test setzt separat eine alte Codeposition voraus, obwohl der Adapter an delivery-records delegiert.

[S1-A16-P001-F03](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L32) · [S3-A16-P002-F02](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L35) · [S3-A04-P027-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L11) · [S4-A17-P011-F03](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L29) · [S5-A04-P025-F03](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L15) · [S4-A04-P013-F03](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L10)

D · [skills/common/plugins/operator-messaging/tests/package-boundary.test.mjs:10-19](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/operator-messaging/tests/package-boundary.test.mjs#L10-L19) · [skills/common/plugins/secret-resolver/tests/package-boundary.test.mjs:4-8](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/secret-resolver/tests/package-boundary.test.mjs#L4-L8) · [skills/common/plugins/network-http/tests/package-boundary.test.mjs:4-8](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/network-http/tests/package-boundary.test.mjs#L4-L8) · [skills/common/plugins/telemetry-store/tests/package-boundary.test.mjs:4-8](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/telemetry-store/tests/package-boundary.test.mjs#L4-L8) · [tests/verification/contracts/check-pipeline-observability-legacy-cutover.mjs:71-82](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/tests/verification/contracts/check-pipeline-observability-legacy-cutover.mjs#L71-L82) · [skills/common/plugins/operator-messaging/src/adapter.ts:5,39](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/operator-messaging/src/adapter.ts#L5) · [skills/common/plugins/operator-messaging/src/delivery-records.ts:35-50,60-72](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/operator-messaging/src/delivery-records.ts#L35-L50)

**REFACTOR** · Plugin-Tests wählen jede Quelle einmal. Adapterpflichten lokal belassen. Mutationen in Receiver und Projektion müssen scheitern. Texttest erst nach Reservation, Receipt, Fehler und Replay beider Versionen entfernen. Vorige Testversion als Diagnose behalten.

## D02 · Doppelung

Remote-Job prüft denselben Plan mehrfach. Ein Defekt erzeugt Pfade mit und ohne /plan. Der selbständige Planaufruf hat einen eigenen Verbraucher.

[S2-A03-P010-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L7)

D · [contracts/pipeline-test-gate/v1/src/validation.ts:149-160,182,259](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/contracts/pipeline-test-gate/v1/src/validation.ts#L149-L160)

**REFACTOR** · Test-Gate validiert je Eingang genau einmal mit passendem Präfix. AC10-A muss eine Meldung bei gleichem Annahmeurteil und unveränderter Digestprüfung liefern. Bei Diagnosebruch altes Vertragspaket aktivieren.

## D03 · Doppelung

Vorvergleich im Adapter konkurriert mit persistenter Entscheidung unter Sperre. Separat behandelt Nova die leere Versionsangabe beim Schreiben wie fehlend, beim Retry wie vorhanden.

[S2-A07-P002-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L38) · [S2-A07-P002-F03](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L40) · [S2-A07-P006-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L42)

D · [skills/common/plugins/state-store/src/adapter.ts:40-55,63-81](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/state-store/src/adapter.ts#L40-L55) · [skills/common/plugin-runtime/foundation/observability/durable-records.ts:76-106](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugin-runtime/foundation/observability/durable-records.ts#L76-L106) · [skills/nova/core/state/plugins.ts:82-96,113-116](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/state/plugins.ts#L82-L96)

**REFACTOR** · Store entscheidet atomar, Adapter prüft Hülle, Nova normalisiert vor beiden Wegen. Gegenfälle mit kleinerem Limit, Konkurrenz, Fremdversion, leerer und fehlender Version. Vorlesen erst bei gleichen Wiederholungsurteilen entfernen. Altes Paket nur bei gleicher Speicherform.

## D04 · Doppelung

Memory- und Dateisperre urteilen anders über TTL 0. Redis-Aktivierung und Schema weichen bei TTL und Port ab. Lockfrist und Transport-Deduplizierung haben unterschiedliche Zwecke.

[S4-A07-P004-F01](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L22) · [S2-A04-P026-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L16)

D · [skills/nova/core/effects/memory-locks.ts:10-26](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/effects/memory-locks.ts#L10-L26) · [skills/nova/core/effects/locks.ts:70-79,155-172](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/effects/locks.ts#L70-L79) · [skills/common/plugins/redis-transport/schemas/config.schema.json:1](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/redis-transport/schemas/config.schema.json#L1) · [skills/common/plugins/redis-transport/src/adapter.ts:23-46](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/redis-transport/src/adapter.ts#L23-L46)

**IMPROVE** · Je Vertrag gemeinsame Konformitätsfälle. Lock mit acquire, renew, Ablauf und Besitzerwechsel. Redis mit 999/1000 und 65535/65536. Erst bei identischen Entscheidungen pro Vertrag Doppelregeln entfernen, bisherige gültige Profile wiederherstellbar halten.

## D05 · Doppelung

Verschiedene ID-Räume. Doppelte Dokumentknoten verändern Referenzurteil, doppelte Ziel-ID liefert Forge einen anderen Pfad als die Visual-Prüfung akzeptiert. Separat genügt Studio beim Abschluss eine Richtung, der Wartepfad verlangt drei.

[S3-A03-P015-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L7) · [S5-A15-P013-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L20) · [S5-A15-P022-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L26)

D · [contracts/prism/v1/src/document-semantics.ts:22-27,83,125](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/contracts/prism/v1/src/document-semantics.ts#L22-L27) · [skills/prism/domain/index.ts:26-40](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/domain/index.ts#L26-L40) · [skills/prism/pipeline-adapter/index.ts:23-36,51-55](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/pipeline-adapter/index.ts#L23-L36) · [skills/prism/studio/design-round-client.ts:35-45](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/studio/design-round-client.ts#L35-L45) · [skills/prism/storage/index.ts:152](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/storage/index.ts#L152)

**REFACTOR** · Prism validiert Eindeutigkeit vor jeder Map lokal. Gemeinsames Abschlussprädikat pro Generation. Beide Reihenfolgen, 1/64/65 Ziele, 0–3 Richtungen und Fremdgeneration testen. Schlüssel bis bestätigtem Abschluss erhalten, unklare Altdaten isolieren, eindeutigen Snapshot laden.

## D06 · Doppelung

Kapazitätsregel prüft GET und Body, Handler nur URL. Der Claim-Test zählt auch andere Requests. Bootstrap und SQL-Bereitschaft haben verschiedene Voraussetzungen.

[S3-A15-P019-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L22) · [S3-A15-P025-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L23)

D · [skills/prism/server/worker-lifecycle.ts:45-50](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/server/worker-lifecycle.ts#L45-L50) · [skills/prism/server/worker-service.ts:28-34,74-85](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/server/worker-service.ts#L28-L34) · [charts/prism/templates/workloads.yaml:162-166](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/prism/templates/workloads.yaml#L162-L166) · [skills/prism/tests/agent-startup-readiness.test.mts:6-12](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/prism/tests/agent-startup-readiness.test.mts#L6-L12)

**KEEP** · Prism behält zwei Bereitschaftsstufen. SQL vor Migration als Startbedingung könnte den Erststart blockieren. Gemeinsame Routenerkennung separat prüfen. POST auf ready ohne SQL, GET mit genau einer Prüfung, Bootstrap 200 bei SQL 503 und Claim nur auf richtiger Route. Zusammenlegung erst bei bewiesenem unabhängigen Erststart, sonst bisheriges Chart.

## U09 · Fehler vor der Abnahme

Lesen und Dispatch können wie ungültige Agentenausgabe erscheinen, ein Schreibfehler wie eine ungültige Quelle. Handoff gibt dagegen fremde Meldungen weiter. Gleiche diagnostische Lücke, verschiedene Fehlerorte.

Belege · S2-A09-P001-F02 · S4-A09-P004-F02 · S5-A09-P009-F01 · S1-A09-P006-F01 · S3-A08-P003-F02

D · `skills/nova/plugins/architecture-validator/src/stage.ts:10-36` · `skills/nova/plugins/case-study/src/stage.ts:6-14` · `skills/nova/plugins/preflight-contract/src/source-stage.ts:20-40` · `skills/nova/plugins/demo-handoff/src/delivery.ts:5-9` · `skills/nova/plugins/demo-handoff/src/ready.ts:6-10`

**REFACTOR** · Jedes Plugin ordnet Lesen, Aufruf, Parse und Persistenz lokal zu. Operation, Run, Stage, Attempt, Wirkung und nächster Abgleich gehören in den gemeinsamen Fehlervertrag. Je Fehlerort kontrolliert scheitern lassen. Null fachliche Reparaturen allein wegen Infrastruktur. Bei unbekanntem Write bisherigen Versuch sperren, keine automatische Wiederholung.

## U10 · Drei P1 für einen verlorenen Rückweg

Die ersten drei IDs betreffen dieselbe fehlende Übergabe. Der Plan schreibt oder entfernt runtime-code.json bedingt. Die feste Stagingliste ignoriert den Pfad. R2S2/A21-P110.md 24–30 zeigt für 0e5427a9392396026003be5816637242021f4520 neun Planpfade, acht Änderungen, sieben übernommene Änderungen. Die Prüfung des Commits blockiert mit GITOPS_SELECTED_RECEIPT_MISMATCH. Kein Live-Fehlrollout. Andere Grenze in R2S2/A21-P019.md 34–36,47–48 ist Chartdrift trotz vorhandener Historie.

Belege · S3-A21-P003-F01 · S4-A21-P010-F01 · S2-A21-P110-F01 · S2-A21-P019-F01

D · `scripts/gitops-rollback.mjs:14-50` · `.github/workflows/rollback-runtime.yaml:32-39,47-64` · `scripts/gitops.mjs:37-59`

**REFACTOR** · Die Release-Verantwortlichen leiten den erlaubten Änderungs- und Löschsatz aus dem Plan ab. Den Vorschlagscommit ohne Arbeitsbaumreste verifizieren. Änderung, Wegfall und unveränderte Codeauswahl müssen exakt dem Plan entsprechen. Feste Liste erst danach entfernen. Bei Drift PR sperren, bisherige Auswahl erhalten.

## U11 · Übernommene Rollen und unempfindlicher Test

Vier neue IDs und der A20-Testbefund beziehen sich auf dieselbe Mutation. Bei Nova fehlt source bereits. Der Löschversuch ändert nichts. Anders der Betriebsleser, der für das übernommene Prism-Archiv den globalen Commit erwartet. P123 reproduziert die Bytes und meldet trotzdem K10 FINDING. Vergleich der Massstäbe unten.

Belege · S1-A21-P008-F02 · S4-A21-P010-F03 · S5-A21-P050-F01 · S3-A21-P121-F02 · S2-A20-P029-F02 · S4-A21-P007-F01

D · `tests/verification/deployment/gitops-buster-scope.test.mjs:60-67` · `releases/runtime-code.json:2-28` · `scripts/updates/runtime-components.mjs:33-36` · `scripts/updates/materialize-release.mjs:42-48` · `docs/use/maintenance.md:999-1017`

**IMPROVE** · Freigabetests müssen zuerst die wirksame Mutation beweisen. Die Betriebsprüfung löst explizite und geerbte Herkunft wie die Materialisierung auf. Beide mit falschem Archivstamm und falscher Revision prüfen. Erst nach echter Ablehnung alte Probe und abweichende Anleitung ersetzen. Frühere Quittungen unverändert lesen.

## U12 · Leere und fremde Erfolge

Die CI-Hilfslogik kann eine leere Ergebnismenge akzeptieren, der Quellencheck alle fehlenden Familien überspringen. Im Parallelitäts-Preflight genügt ein fremder Abschluss, beim Benachrichtiger ein Objekt. Ähnliche Fehlurteile an vier eigenständigen Grenzen. Kein Nachweis eines leeren produktiven Actions-Graphen.

Belege · S5-A21-P002-F01 · S2-A21-P120-F01 · S4-A21-P111-F01 · S4-A21-P111-F02 · S5-A21-P112-F01 · S2-A18-P018-F01 · Q005

D · `.github/workflows/pipeline-reliability.yaml:9-21` · `scripts/updates/verify-release-source.mjs:50-72` · `scripts/openclaw-concurrency-preflight.mjs:82-94,155-184` · `scripts/pipeline-light-openclaw-notify.sh:147-152`

**IMPROVE** · Jede Stufe führt erwartete IDs, Pflichtmenge und Ergebnis selbst. Nova darf Exit 0 eines Jobs nur mit korreliertem Effekt anerkennen. Leere Pflichtmenge, fremde ID, Abbruch und Fehlerobjekt sperren. Optionales Fehlen als übersprungen ausweisen. Erst bei vier negativen und passenden positiven Kontrollen alte Auswertung ablösen. Zuletzt bestätigte Freigabe behalten.

## U13 · Generierte SDK-Grenze

Der erneute Compilerimport nach Lockinstallation bestätigt den Versionskonflikt aus P02. Ein anderes Problem ist die sequentielle Ausgabe von Bild und Manifest. Eine teilweise publizierte Baseline kann nicht aus einem erfolgreichen Einzelwrite abgeleitet werden. Beim Helm-Inventar fehlt ein eigenes Prozessbudget.

Belege · S3-A21-P116-F01 · S4-A04-P002-F02 · S3-A21-P116-F02 · S3-A21-P116-F03

D · `package.json:219-221` · `scripts/generate-plugin-sdk-types.mjs:1-10` · `scripts/generate-real-e2e-visual-baseline.mjs:10-14` · `scripts/generate-local-helm-authorities.mjs:18-36`

**IMPROVE** · Buildteam prüft SDK aus sauberem Lock und erzeugt Baselines in isolierter Arbeitskopie. Erst beide Digests prüfen, dann gemeinsam freigeben. Unterbrechung nach Bild sowie Prozessabbruch müssen mit Phase und Ursache sichtbar bleiben. Vorige vollständige Baseline und Lock zurückholen.

## D07 · Kopierte Vertragsprüfungen

Die beiden validateBundle-Ausschnitte stimmen überein, ebenso die eingebettete Modulregel in zwei Preflight-Schemata. Zitatprüfung und Architektur-Enum sind dagegen verschiedene Fachregeln. R2S4/A09-P004.md 32 und R2S5/A09-P009.md 45.

Belege · S4-A09-P004-F03 · S5-A09-P009-F02 · S4-A09-P004-F01 · S2-A09-P001-F01

D · `skills/nova/plugins/case-study/src/protocol.ts:13-35` · `skills/nova/plugins/pipeline-review/src/protocol.ts:13-21` · `skills/nova/plugins/preflight-contract/schemas/input.schema.json:1-27` · `skills/nova/plugins/preflight-contract/schemas/source-input.schema.json:74-141` · `skills/nova/plugins/architecture-validator/src/protocol.ts:16-48` · `skills/nova/plugins/architecture-validator/src/output.ts:32-48`

**REFACTOR** · Je eine gemeinsame Bundle-Prüfung und Modulquelle mit generierter Einbettung. Fachstufen behalten ihre eigene Aussage. Beide Leser mit gültigen und fehlerhaften Bundles prüfen, falsche Zitate und Array statt Enum separat ablehnen. Kopien erst bei identischen Urteilen und unverändertem Laden entfernen. Beide Paketstände gemeinsam zurücksetzen.

## D08 · Grenztests und reale Buildmenge

D01 betraf doppelte Dateinamen. Hier sind flache Auswahl, feste Positionen und Textsuche bei leerer Menge oder Kommentaren die Ursache. Der Preflight-Timeout ist separat zu untersuchen.

Belege · S4-A09-P008-F01 · S4-A09-P008-F02 · S1-A09-P010-F01 · S5-A09-P009-F03 · S1-A16-P001-F03

D · `skills/nova/plugins/human-approval/tests/package-boundary.test.mjs:6-35` · `skills/nova/plugins/preflight-contract/tests/package-boundary.test.mjs:5-14` · `skills/nova/plugins/preflight-contract/tests/live-function.test.ts:1-30`

**IMPROVE** · Testverantwortliche gleichen Registrierungs-IDs und Buildquellen getrennt ab. Unterordner, zusätzliche Stage und leerer Baum müssen auffallen, Kommentar allein darf nicht scheitern. Start und Testzeit getrennt messen. Erst bei erkannten Mutationen alte Heuristik ablösen. Bis dahin vorige Probe als Diagnose behalten.

## D09 · Rollenlisten und Teilpublikation

Zehn Imagepositionen, drei Coderollen und vier Runtime-Values sind verschiedene Mengen. Mehrere Kataloge pflegen die Zuordnung. R2S4/A21-P119.md 33,45–47 zeigt drei Schreibaufrufe vor später Ablehnung im Double. Separat benötigt der Versionssync das vollständig generierte Ziel bereits beim Lesen.

Belege · S1-A21-P004-F01 · S1-A21-P004-F02 · S4-A21-P119-F01 · S4-A21-P119-F02 · S2-A21-P120-F02 · S2-A21-P006-F01

D · `scripts/updates/runtime-components.mjs:3-4` · `scripts/updates/release-images.mjs:22-32` · `scripts/updates/deployment-release.mjs:9-30` · `scripts/updates/materialize-release.mjs:20-54` · `scripts/updates/security-gate.mjs:7-9` · `scripts/scan-runtime-images.sh:112` · `scripts/versions.mjs:131-132,193-195`

**REFACTOR** · Release-Build beschreibt pro Rolle die benötigten Positionen einmal und prüft die gesamte Familie vor dem ersten produktiven Write. Pro fehlendem Slot null veröffentlichte Dateien, neues generiertes Ziel aus autoritativen Eingaben rekonstruierbar. Erst bei identischen Ausgaben aller Profile Kopien abbauen. Komplette vorige Familie wiederherstellen.

## D10 · Integrität und unabhängige Sollwerte

Ein Vergleich zweier identischer Rolleninputs erkennt keinen Rollentausch. Ein leeres Paar hat keine Positionen zu vergleichen. Fehlender Gruppenkontext erschwert die Diagnose. Die formale Prüfung der Action-Belegverweise ist separat von der Inhaltsidentität zu bewerten.

Belege · S1-A21-P008-F01 · S4-A21-P119-F04 · S3-A21-P121-F01 · S4-A21-P010-F02 · S5-A21-P020-F01 · S1-A21-P001-F01

D · `scripts/gitops.mjs:17-23` · `scripts/gitops-buster-scope.mjs:60-69` · `scripts/updates/deployment-release.mjs:51-69,121-138` · `scripts/check-action-pins.mjs:14-26`

**IMPROVE** · Release-Leser behalten die Byteprüfung und binden die erwarteten Rollen unabhängig an das ausgewählte Receipt. Leere, vertauschte und fehlende Positionen mit Pfad, Rolle und Revision ablehnen. Vor Entfernen des Selbstvergleichs auch echte unveränderte Auswahl akzeptieren. Bei Drift Publikation sperren, letzte belegte Familie behalten.

### Verschiedene Urteile über vergleichbare Bundles

R2S1/A21-P021.md 49–54, R2S3/A21-P022.md 35–38, R2S4/A21-P023.md 31–41, R2S2/A21-P024.md 47–52 und R2S5/A21-P025.md 43–48. K06 bewertet je nach Strang Restore am Ziel, Übergabe in den Commit oder lokalen Export. K08 trennt lokale Besitzerablehnung von effektiver Autorisierung. K09 beurteilt statische Archivdatei, deklarierte Containergrenzen oder realen Verbrauch. Ein positives Urteil in einer dieser Teilfragen lässt die übrigen offen. Bei K10 grenzt R2S1/A21-P008.md 22,53 den PASS auf den Inventarvergleich ein. R2S4/A21-P010.md 39 und R2S2/A21-P123.md 22,53 bewerten die unempfindliche Negativprobe aus U11. S7 übernimmt keine dieser Wertungen als umfassenden Erfolgsnachweis.

**S7-AC8** · D07. Die D-Ausschnitte von export function validateBundle bis vor function citations in beiden Protokollen sind jeweils 685 Zeichen lang und identisch. Nach rekursiver Sortierung der Objektschlüssel sind das vollständige input.schema.json:1–27 und der Teilbaum properties.contract.properties.modules.items aus source-input.schema.json:78–138 jeweils 629 Zeichen lang und gleich. V8-Quellvergleich durch compiler_r2, kein Laufnachweis für Parser oder fachliche Gleichheit der gesamten Stufen.

### S7-AC9 · Zweiter Importzyklus

Eigener D-Quellbefund zu L10 und D10 ohne zusätzliche Fremd-ID. AC6 mit derselben Auswahlregel für relative Importe auf die bisherigen 79 Quellen und 144 A09/A21-Dateien mit Endung .ts, .mts, .mjs, .js oder .cjs erweitert. 275 Kanten in [importe.csv](importe.csv), davon 135 innerhalb der ersten Gruppe. Zwei Kanten zwischen den Gruppen stammen aus skills/nova/plugins/demo-handoff/tests/handoff.test.mts:12–13. Der begrenzte Scan erfasst insbesondere keine SDK-Paketimporte.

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

## U14 · Signal, Transport und fachliche Ablehnung

**IMPROVE** · S6 D4/D6

**D und bestätigte Beobachtung.** S1 und S3 treffen dieselbe Signalgrenze. kill EACCES unterbricht das erwartete GIT_OUTPUT_LIMIT. Eigenständige Vertragsfrage bei Forge, completed plus blocked scheitert, blocked plus blocked kann mit leerem Grund bestehen. Im Compiler-Test genügen Abbruch und fehlende Ausgabe, im Dispatch-Test kann bereits assert.fail die erwartete Ablehnung liefern.

`skills/common/plugins/git-workspace/src/runner.ts:48–49,69–73` · `skills/nova/plugins/implementation-agent/src/protocol.ts:125–142` · `skills/nova/plugins/implementation-agent/src/stage.ts:75–79` · `tests/verification/contracts/check-project-compiler.mts:194` · `tests/verification/reliability/nova-dispatch-retained-authority.test.mjs:49–67,83–104`  
R3S1/A10-P001.md:13–17 S1-A10-P001-F01 · R3S3/A10-P002.md:45–47 S3-A10-P002-F03 · R3S2/A10-P004.md:10–14 S2-A10-P004-F01 · R3S4/A10-P003.md:20–22 S4-A10-P003-F02 · R3T08/A22-P094.md:33 T08-A22-P094-F02 · R3T03/A22-P139.md:38–50 T03-A22-P139-F01

**Vorschlag.** J10 und P06 brauchen getrennte Status für Prozess, Protokoll und Fachentscheidung. Verbotenen Callback zählen und Ablehnungsgrund prüfen, bei Transportfehler keine fachliche Reparatur starten. Schutz vor ready ohne Checks erhalten.

**Abnahme und Rückweg.** AC-P004-01/02 um die vollständige Statusmatrix und Parsefehler ergänzen, dann AC-94-B mit Timeout und PROJECT_TEXT_REQUIRED:review.agent sowie AC-139-3 mit Callbackzähler wiederholen. Nur benannte Ablehnung und null Aufrufe gelten. Alte untypisierte Resultate gesperrt anzeigen.

## U15 · Frische, Konsistenz und Bedeutung eines Testberichts

**REFACTOR** · S6 D4/D6

**D und bestätigte Beobachtung.** Direct-command weist Exit 1 und leere Pflichtberichte zurück, akzeptierte aber Alt-XML nach No-op. Davon unabhängig überstimmte ein grüner Fall failures=1. A22 prüft den Mischfall, lässt die Widerspruchslücke. Der Finalizer vereinigt failed und errored. Analog erreichte ein DA bei LF=2 und LH=1 das 100-Prozent-Budget.

`skills/buster/plugins/direct-command/src/provider.js:86–125,132–200` · `skills/buster/plugins/junit-report-adapter/src/adapter.js:195–200,218–263` · `skills/buster/engine/test-gates/report-finalizer.ts:16–37` · `skills/nova/core/test-gates/remote-result-authority.ts:120–125` · `skills/buster/plugins/coverage-budget/src/provider.js:14–38,80–96`  
R3S1/A13-P007.md:20 S1-A13-P007-F01 · R3S3/A13-P009.md:25–27 S3-A13-P009-F01 · R3S2/A12-P007.md:15–30 S2-A12-P007-F02 · R3T03/A22-P086.md:35 T03-A22-P086-F02 · R3S1/A13-P005.md:19–22 S1-A13-P005-F01

**Vorschlag.** Leeres Verzeichnis je Attempt beim Runner, Summenkontrolle vor Detailkappung im Adapter, getrennte Ursachen bei gleicher Ablehnung in Nova. Unabhängige Autoren erhalten Mischfall, dekodierte Meldung und Grenzwertvergleich 50/50 gegen 50/51.

**Abnahme und Rückweg.** AC137-B mit frischem, fehlendem und altem XML, AC86-C mit vier Fallarten, dann Summen manipulieren und AC135-C wiederholen. Null grüne Alt- oder Widerspruchsfälle. Bestehende Bytes lesend gegen beide Parser prüfen, bei Abweichung keine automatische Freigabe.

## U16 · Aktive Regel statt erfolgreicher Sonde

**KEEP** · S6 D6

**D und bestätigte Beobachtung.** Setup, Extraktion und Logout ermöglichen fachliche Negativtests. HTTP 500 bei Soll 500 besteht, bei Soll 200 scheitert es, ohne Erwartung kann es bestehen. Axe kennt befristete Ausnahmen, kann ohne ausgewertete Regel bestehen. Lint übersieht TRACE bzw. ungültiges GET. Der Laufzeitprovider akzeptiert Datum ohne Zeit und zählt ein astrales Zeichen falsch.

`skills/buster/plugins/api-flow/src/provider.js:53–78,103–122,127–150` · `skills/buster/plugins/axe/src/provider.js:79–112` · `skills/nova/plugins/lint/src/engine/openapi-tool.ts:27–51` · `skills/buster/plugins/openapi/src/provider.js:75–96`  
R3S2/A13-P002.md:21–25 S2-A13-P002-F01 · R3S2/A13-P003.md:17–23 S2-A13-P003-F01 · R3S2/A14-P007.md:20–28 S2-A14-P007-F01 · R3S3/A13-P012.md:25–27 S3-A13-P012-F01

**Vorschlag.** Die unabhängige Erwartung, genaue Ausnahme und fachliche Negativprobe erhalten. Eine pauschale 2xx-Regel verlöre Fehlerverträge. Strukturprüfung des Vertrags und Laufzeitprüfung der Antwort haben verschiedene Eingaben. Gemeinsame Testvektoren genügen, keine weitere Prüfinstanz.

**Abnahme und Rückweg.** AC02-A–C, AC03-A/B und AC07-A mit leerer Regelauswahl, TRACE und fehlender Erwartung wiederholen. Nur explorativ als Sonde zählen. Gegen date-time vollständigen UTC-Wert und reines Datum sowie 😀 mit maxLength 1 testen. Bis Parität am alten Dialekt festhalten und unklare Fälle sperren.

## U17 · Leere oder fremde Erfolge entlang der Abnahme

**REFACTOR** · S6 D4/D5/D6

**D und bestätigte Beobachtung.** U12 setzt sich fort. Ein negativer Capability-Check mit leerer Fehlerliste, null Matrixfälle, der erste fremde Import, leere Graphresultate und ein intern konsistenter Fremdlauf überwinden jeweils lokale Prüfungen. Kind-ID und eigener exit_code können einem grünen Prozess widersprechen. Prism akzeptiert PASS neben FAIL. Einzelne Proben ergeben keinen durchlaufenen grünen Gesamtpfad.

`tests/verification/e2e/check-real-e2e-capabilities.mjs:170–216` · `tests/verification/e2e/run-real-pipeline-e2e.mjs:1388–1419` · `tests/verification/e2e/run-real-pipeline-failure-matrix.mjs:620–683` · `tests/verification/e2e/audit-failure-matrix-contracts.mjs:294–345` · `tests/verification/e2e/nova-e2e-production-preflight.mts:10–11` · `tests/verification/e2e/nova-http-production-preflight.mts:145–148` · `tests/verification/e2e/real-run-evidence.mjs:138–179,304–397` · `tests/verification/live/prism-production-failures.mjs:16–17`  
R3T01/A22-P107.md:30–45 T01-A22-P107-F01 · R3T02/A22-P112.md:22–40 T02-A22-P112-F01 T02-A22-P112-F02 T02-A22-P112-F03 · R3T07/A22-P106.md:28–32 T07-A22-P106-F02 · R3T09/A22-P108.md:26 T09-A22-P108-F01 · R3T06/A22-P109.md:28–30 T06-A22-P109-F01 · R3T07/A22-P110.md:25–29 T07-A22-P110-F02 T07-A22-P110-F03 · R3T05/A22-P133.md:12–18 T05-A22-P133-F01 · R3T08/A22-P093.md:29–31 T08-A22-P093-F02 T08-A22-P093-F03

**Vorschlag.** Runner meldet beobachtete Fälle und Werkzeugpaare. Bericht ordnet Run, Revision, Job, Suite, Versuch, Tool und Baseline zu. Abnahme vergleicht separat autorisierte Pflichtmenge mit genau einem widerspruchsfreien Ergebnis je Schlüssel. JSON und Markdown aus derselben Auswahl. 401/403 und die gemeinsame Baseline für Defekt und Korrektur bewahren.

**Abnahme und Rückweg.** 92 Materialisierungen aus AC106-B und 46 registrierte Szenarien aus AC-112-A als Strukturproben ausweisen. Leere, doppelte, fremde, verlorene und umsortierte Ergebnisse sowie [PASS,FAIL] injizieren. Streng nur vollständige Übereinstimmung grün, explorativ Teilmenge mit Fehlstellen. Alte Ergebnisse lesbar lassen und aus Freigaben ausschliessen.

## U18 · Erwarteter Fehler und unabhängiger Abbau

**IMPROVE** · S6 D1/D2/D3

**D und bestätigte Beobachtung.** Erwarteter erster Git-Löschfehler plus erfolgreiche Folgelöschung kann ok ergeben, selbst wenn zusätzliche Bereinigung scheitert. Daneben wertet eine Lookup-Probe fehlende Sicht als Abwesenheit. Unterschiedliche Ursachen. Die schrittweisen Fehlerdaten und die zweite Löschkontrolle sind wertvoll.

`tests/verification/e2e/run-real-pipeline-e2e.mjs:202–296,315–411,1548–1559` · `tests/verification/contracts/check-pipeline-kubernetes-fixture-live.mts:133–162`  
R3T03/A22-P111.md:38–52 T03-A22-P111-F01 T03-A22-P111-F02 T03-A22-P111-F03 · R3T03/A22-P086.md:45 T03-A22-P086-F04 · R3T07/A22-P110.md:33 

**Vorschlag.** P10 um getrennte Quittungen für Szenario, Ressourcen und Sichtbarkeit ergänzen. Je Versuch eigenen Belegordner erhalten. Fehlender Zugriff bleibt unbekannt und verhindert Wiederbenutzung.

**Abnahme und Rückweg.** AC111-D je einmal mit Fehler an Cluster, Remote, Artefakt und Blocker wiederholen. AC86-E mit leerer gültiger Antwort, Treffer und Fehler. Nur bestätigte Abwesenheit aller Sollobjekte erlaubt Abschluss. Bis dahin bisherige Spuren aufbewahren und Abgleich statt automatischer Wiederholung.

## D11 · Gemeinsame Grenze für SDK, Build und Vertragsvektoren

**VERIFY** · S6 D4/D6

**D und bestätigte Beobachtung.** S5 und S4 erfassen denselben gesperrten Stage-Import trotz Plugin-Build. Separat scheitert Emit mit TS5011 trotz Typprüfung und sieben JS-Dateien. Zwei Protokolle mit je zwei statt vier Argumenten und fehlende Phase-5-Zuordnung verhindern Vertragsproben. Bei kompletter Discovery 21/21 Stage- und Adapter-IDs gegenüber 17/18 als Soll, keine Aussage zum ersten Laufzeitfehler.

`skills/nova/plugins/buster-quality-gate/src/stage.ts:1` · `skills/nova/plugins/buster-quality-gate/tsconfig.json:1–11` · `skills/nova/plugins/remote-test-gate/tsconfig.json:1–5` · `scripts/build-v2-plugins.mjs:7–39` · `tests/verification/contracts/check-plugin-system-v2-boundaries.mjs:179,215,572` · `tests/verification/contracts/check-plugin-agent-output-contracts.mts:149–154,195–197` · `tests/verification/contracts/check-plugin-system-v2-capability-security.mjs:26–29,60–63` · `tests/verification/contracts/check-plugin-system-v2-import-safety.mjs:21–32`  
R3S5/A12-P012.md:11–20 S5-A12-P012-F01 · R3S4/A12-P013.md:9–13 S4-A12-P013-F01 · R3S2/A12-P015.md:9–17 S2-A12-P015-F01 · R3T05/A22-P092.md:33–37 T05-A22-P092-F01 T05-A22-P092-F02 · R3T08/A22-P093.md:28 T08-A22-P093-F01

**Vorschlag.** U13/D08 um eine schmale öffentliche SDK-Grenze und separat genehmigte Identitätsliste erweitern. Ein Agent sollte für ein Plugin nur Manifest, Implementierung und Vertragsvektor anfassen. Prüfen, ob direkte Stage-Kopplung entfallen kann.

**Abnahme und Rückweg.** check, emit, import und activation am gleichen Artefakt ausführen. Typfehler, fs-Import, fremde ID und falsches Ziel müssen scheitern. SDK-Kontrolle und zwölf Worker-Verträge aus AC092-A erhalten. Erst bei gleichem Dateisatz und vollständiger Aktivierung umstellen, sonst Pin zurück.

## D12 · Ausnahmefrist und Bereinigung der Lint-Baseline

**REFACTOR** · S6 D4/D6

**D und bestätigte Beobachtung.** Q001 und fehlendes Pack betreffen die Projektion. Am 04.11.2026 lädt der Standard 31 Tools, eine Ausnahme und ein Pack. Am Folgetag greift Ablauf vor Packfehler. Ein veralteter Fingerprint verhindert unabhängig davon den Vollbericht für Prune. Zweite Zeitabfrage erschwert Replay.

`charts/kubeclaw/files/config/lint-baseline.json:9` · `charts/kubeclaw/files/config/lint-policy.json:10–16` · `skills/nova/plugins/lint/src/engine/policy.ts:234–254` · `skills/nova/plugins/lint/src/engine/lint-governance.ts:8–19` · `skills/nova/plugins/lint/src/engine/finding-fingerprints.ts:28–50` · `skills/nova/plugins/lint/src/engine/index.ts:120–134` · `scripts/lint-baseline-prune.mjs:13–40` · `scripts/lint-baseline-update.mjs:40–61`  
R3S1/A14-P001.md:16–18 S1-A14-P001-F01 · R3S4/A14-P002.md:11–17 S4-A14-P002-F01 S4-A14-P002-F02 · R3S2/A14-P007.md:22,28,37,39 S2-A14-P007-F02

**Vorschlag.** Eine freigegebene Eingaberevision je Policy, Pack, Baseline und Auswertungszeit an Lint und Chart übergeben. Vollständigen Diagnosebericht auch bei veraltetem Eintrag liefern, Freigabe getrennt sperren. Ablauf und Digestprüfung erhalten.

**Abnahme und Rückweg.** Beide Daten mit fehlendem, falschem und richtigem Pack sowie stale kombinieren. Keine stille Verlängerung, kein Update aus Teilbericht. Bei Fehler Originalbytes lesen und neue Bewertung bis Genehmigung aussetzen.

# Runde 4 · T07–T10 · Quellen und Prüfmechanismen

S7-AC16 an D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Pnnn bezeichnet A23-Pnnn mit den in abdeckung.csv ausgewiesenen Berichtszeilen. Die Original-AC dokumentieren Befehle, Werkzeugversionen, Inputs und D-Fundstellen. Eigene Wiederholung in U19 separat ausgewiesen. Abnahmekriterien sind Vorschläge.

## U19 · Aktiven Reader erhalten und Ausgabe unabhängig prüfen · IMPROVE

P003,129 und L26. .github/workflows/docs-checks.yaml:22–28 installiert Root und Reader getrennt, ruft check, test, build und check-artifact auf. package.json:195–203 enthält ausserdem status und serve. scripts/docs-reader/build.mjs:11–83 übernimmt Seiten und Assets. Erst die Negativprobe P003-N mit absichtlich verändertem Lock (markdown-it 15.0.2 statt 15.0.3) liefert EUSAGE. Eigene isolierte Installation mit npm ci --offline --ignore-scripts im Reader ergab 137 Pakete. Das beweist keinen vollständigen Root-Build.

Eigenprobe Node 24.24.0 nach Verlust der ersten temporären Umgebung. Der Root-Pin parse5 8.1.1 fehlte im neuen Offline-Cache (ENOTCACHED). Für die leere Schleife ausschliesslich Import Zeile 5 von scripts/docs-reader/check-artifact.mjs durch eine bei Aufruf werfende parse-Funktion ersetzt. node isolated.mjs empty mit reader-manifest.json, schemaVersion kubeclaw-reader-artifact.v1, outputs [] und pageCount 0 liefert vier Nullen und Erfolg. Bei 1 schlägt Zeile 45 fehl. P129-C belegt den Nullfall zusätzlich im Original. Keine HTML-Verarbeitung in der eigenen Probe.

Erhalten, weil der Reader Routen, lokale Links, Assets und reproduzierbare Ausgabe unabhängig von historischen Generatoren bereitstellt. R4C phase2/2.2.1.md AC24-L mit 166 Baseline-Routen und phase2/2.23.1.md AC-Q039 mit 213 Seiten, 81 Assets, 235 HTML-Dateien, 58669 lokalen Links, 350 Prüfsummen, 28 Diagrammen und 12 Suchfragen als Regression nutzen. 12/12 npm-Tests decken die separaten 27/103 Zusatztests nicht ab. Auch check-search, check-diagrams und check-source-links getrennt ausweisen.

Abnahme gegen unabhängige Sollpfade inklusive Startseite, nicht bloss eigene Anzahl. Fehlende Seite, leerer Bestand, ungültiges Fragment und unterbrochener Build dürfen letzte gute Ausgabe nicht ersetzen. Nach Neustart gleiche Digests, gerenderte Warnungen aus P21 und Routen prüfen. Einmalige Suchnormalisierung nur bei gleichem Rang und gemessenem Speicher- und Zeitvorteil übernehmen. Kein weiterer Dienst. Grenzen zu Browser und Historie in L26.

## U20 · Fehlercodes und Provider gemeinsam auffindbar machen · REFACTOR

P026,133. scripts/generate-buster-error-reference.mjs:16–34,1384,1424 scannt 76 Quellen, stoppt bei sechs unklassifizierten INVALID-Fällen vor dem Schreiben. 70 neue Codes fehlen der Referenz. scripts/generate-buster-provider-reference.mjs:191,300,307 erwartet fest 19 statt 20. Das sind verschiedene Fehler. Die erste Prüfung schützt die Erklärbarkeit, die zweite erkennt eine geänderte Auswahl, kann aber keine richtige Zusammensetzung garantieren.

Fachliche Erklärung am jeweiligen Feature halten. Aus registrierten IDs und ausführbaren Fehlerpfaden ableiten, gegen unabhängige erwartete Fähigkeiten testen. Gleiche Anzahl mit vertauschtem Provider, fehlende Diagnose und syntaktisch richtiger Pin mit falschem Inhalt müssen scheitern. Git-Aufruf befristen. Bei Abbruch alten vollständigen Stand behalten und aus frischem Checkout reproduzieren. Manuelle und externe Generatornutzer offen.

## U21 · Konfigurationsprüfung nach Auswahl · REFACTOR

P109,111,120,126,128. scripts/infrastructure-chart.mjs:15–32 verwendet den Infrastruktur-Lock, GitOps eigene Ziele. Die historische Vorprüfung blockiert schon vor Moduswahl. In P128 sind 22 Quellen geändert, vier Chartprojektionen abweichend. Ein Kommentar zählt fälschlich als Referenz, ein zitierter Schlüssel fehlt. P126 an scripts/docs-runtime-consumer-contracts.mjs:1424–1552 hat neun veraltete Rezeptbindungen. Derselbe Beleg wird wiederholt gehasht.

R4C phase2/2.23.1.md A23-P126-B trennt regulären Abbruch an busterNamespaceBroker.allowedPrefixes vom Wartungsmodus mit ENVIRONMENT_PRODUCER_HELPER_CUSTODY_UNQUALIFIED für Deployment und Backup. Geänderte Direktiven in _registry-clients.tpl und fehlendes Rezept für _backup-job.tpl. Die zwei Deklarationen sind damit nicht positiv geprüft. K11 bleibt im Ursprungsbestand BLOCKED.

Abnahme für direkte und GitOps-Auswahl inklusive Prism-Agent-Overlay. Je gewählter Quelle einmal Originalbytes vergleichen, Feldpfad mit YAML-Parser prüfen. Fremde Auswahl darf die Diagnose nicht verdecken. Nach Aktualisierung beider Bindungen vollständige Probe ohne Wartung, fehlenden Helper gezielt ablehnen. Zeitlimit und Neubeginn ohne Teilausgabe prüfen. Keine Vermutung über geladene Clusterwerte.

## U22 · Objektidentität vor Anreicherung · REFACTOR

P025,107,113,114,119,123. scripts/docs-api-product-scope.mjs:887,896–917 wählt Deployment. 245 Wiederholungen in 28 Feldbelegen. AC-119-B zeigt beim direkten Job-Selektor eine überschriebene Identität, beim Webhook dagegen Ablehnung. P107 prüft nachgelagert Vertragsgleichheit in scripts/docs-api-reference.mjs:175–182. P123 meldet 700 nicht direkt selektierbare Kontextpfade. Vier Operationsbelege in P025 zeigen auf falsche Zweige von scripts/deploy.sh:1153–1260. Eine gemeinsame Zählung würde diese unterschiedlichen Ursachen verdecken.

Identität vor Default und Anreicherung prüfen. Bei gleicher Version, Kind und Feld muss Wiederholung stabil sein. Konflikt ablehnen und Kontextpfade von Selektoren trennen. Null, leer und fehlend aus P107 erhalten. Aus P114 explizite Audience vor Default (demo-readiness.go:101–123) sowie Löschauftrag getrennt von beobachteter Abwesenheit behalten (main.go:1482–1492,1523ff). Fachliche Normalisierer für Kartenschlüssel und Löschoptionen getrennt lassen. Lint-Projektion separat gegen Policy prüfen. Keine Aussage über Serverrechte.

## D13 · Eine Versionsquelle je Auswahl · REFACTOR

P015,034,073,079,104,105,110. scripts/versions.mjs:167–211 liest versions.json und leitet unter anderem Runtime- und Ops-Ausgaben ab. P104 vergleicht 82/82 aktuelle Ausgaben bytegleich. Vom historischen 45er-Profil teilen 44 den Pfad, nur sechs den Inhalt. Aktualisieren des alten Hashes wäre keine Lösung. API-Minimum, Build-ARG, direktes Chart und GitOps-Ziel dürfen legitim verschieden sein. P079 nennt im Migrationsziel 18.6 gegenüber 18.7.0 im Chart.

Abnahme mit genau einer Versionsänderung pro zuständigem Manifest. Zweimal aus sauberem Stand ableiten und Differenz gegen erwartete Verbraucher prüfen. Explizites Override sichtbar und auf seine Auswahl begrenzt. SMB, Argo, fünf abweichende Helm-Bindungen und Runtime-/Ops-Werkzeuge gegen tatsächlich gewählte Quellen testen. Dokumentationsindex verweist auf Eigentümer statt zweiter Werteliste. Bei Teilfehler zusammengehörige alte Ausgaben bewahren. Laufende Version und Migrationsverträglichkeit offen.

## D14 · Offline-Eingänge und Erwerb · REFACTOR

P004–006,008,094–096,101,122. Der Offline-Lock hat einen eigenständigen Nutzen. P006 pullChart:128–140 und deriveArtifact:153–198 akzeptieren vier Originale und weisen abweichende CSI-Bytes ab. P004 lässt dagegen nach Abbruch eine partielle CRD-Map zurück. Der SPIRE-Direktdefault deckt nicht jede Auswahl. Go- und GOROOT-Pins, neun Observer-Quellen und die historische Zweckbindung weichen ab. P096 prüft den Modulcache je Rolle erneut.

Erwerb und reine Auswertung trennen. Hash von Archiv und gewähltem Member sowie Modus und Herkunft erhalten. Zuerst Version und benötigte Operation auswählen. Fehlender Empfang, unbekannte Rolle, Drift und Timeout getrennt diagnostizieren. Helm, tar und Go befristen, nach Signal aus leerem und warmem Zustand dieselben Ergebnisse verlangen. Keine unfertige Map veröffentlichen. Cache einmal je unveränderter Eingabemenge nur übernehmen, wenn Gegenprobe mit geänderten Bytes sicher stoppt und weniger Arbeit messbar ist. Kein Beleg für ungenutzte externe Archive.

## D15 · Vollständige Ausgabe statt paarweiser Teildateien · IMPROVE

P108,124,127. scripts/docs-common-error-catalogue.mjs:80–83 schreibt pro Seite. Zwei JSON-Eingänge fehlen. P108 zeigt einen Quellverweis ausserhalb der Projektwurzel trotz Katalogprüfung. P124 koppelt die Abnahme an eine feste Anweisungszahl und frühere Pfade. P127-B hinterlässt nach render-Fehler STOP zwei leere Dateien und beim zweiten Versuch SDK_REFERENCE_STAGE_OUTPUT_EXISTS. Bei einer Zeile mit abschliessendem LF akzeptiert P127-D Zeile 2 fälschlich.

Zusammengehörige Ausgaben vor Austausch vollständig prüfen. Eine gültige einzelne Zeile akzeptieren, Zeile 2 und fremde Quelle ablehnen. Beim Beispiel Operation statt Anzahl prüfen. Fehler zwischen beiden Dateien injizieren, vorherige Ausgabe muss lesbar bleiben, Wiederanlauf darf keine leeren Platzhalter übernehmen. Nur bei tatsächlich gemeinsamen Veröffentlichungsgrenzen zusammenfassen. Aktiver Statuscheck ersetzt keine SDK-Freigabe. Bedarf der alten Kompatibilitätsaufrufe offen.

## U23 · Transportvollständigkeit · IMPROVE

R5T01 A24-P002 beide Bereiche 1–3000 und 3001–5974 sowie P003 verify-transfer.py 7–23. Empfänger prüft Manifest, Tar und optional WIP. 582+594 eindeutige Mitglieder und 31’582’089 Nutzbytes sichern die Übertragung, neun vollständige und acht partielle Stände brauchen getrennte Kennzeichnung. Ein Set verwischt Duplikate, optimiertes Python überspringt assert. D10/L16/P23 ergänzen. Unabhängig gepinnte Pflichtlisten vor Entpacken explizit mit Anzahl, Pfaden, Grössen und Hashes vergleichen. Leere Liste, Duplikat, Kürzung und falscher WIP-Schalter müssen mit und ohne -O sperren und Pfad, Soll/Ist und nächsten Prüfschritt melden. Transport darf die redaktionelle Abnahme nie ersetzen.

## U24 · Review-Modus und Versionspaar · IMPROVE

R5T04 A24-P021 AC-03/04. Historische Pair-Fixture ohne Modus erreicht 2/4, mit passender Auswahl 4/4. Ein Tippfehler kann beim Fixture sechs Aufrufe im falschen Modus erzeugen. Auswahl wie im aktiven stage.ts 43–49,132–135 binden. Für Bundle/Report/Governor v1/v2/v1 und v2/v3/v2 jeweils Schema, Digest und konsumierte Summary prüfen. Unbekannten Modus vor Produktion und gemischte Versionen vor Abnahme sperren. P26 schützt das portable Ergebnis, keine stillschweigende Legacy-Wahl.

## D16 · Fristen für historische Testprozesse · REFACTOR

R5T04 A24-P020 F04 und P021 F03/04. Eltern der Compiler- und Review-Proben warten unbegrenzt oder vergeben summiert zu lange Teilfristen. Vollständige Laufdaten erschweren sichere Diagnose. Im jeweiligen Testaufruf das Restbudget des Elternprozesses weitergeben (P12/P17), keine zusätzliche Runner-Schicht. Hängendes Kind vor Fristende abbrechen und bereinigen, Timeout von fachlicher Ablehnung trennen. Nur Fall, Versuch, Komponente, Limit, Code, Wirkung und nächsten Schritt ausgeben. Prüfen, dass kein Kind verbleibt, der Beleg unvollständig bleibt und ein frischer Lauf erfolgreich ist.

## U25 · Mobile Wirkung je Schritt · REFACTOR

R5T02 A24-P013 AC-T02-013-A/B. tests/mobile.spec.mjs 3–53 kann kompensierende Aktionen übersehen. Statt derselben Endansicht nach Gegenbewegungen die unabhängige J32-Folge nach jeder Aktion an Frame und Reload beobachten. Services als tatsächlichen Text, reale Breite und mindestens 44 px Bedienhöhe messen. Bei 844×390 liegt y=700 ausserhalb. Swipe im sichtbaren Bereich mit positivem Scrollweg, unverändertem Dokument und erfolgreicher Folgeeingabe verlangen. Mausrad genügt dafür nicht. Aktive skills/prism/studio/tests/editor-interaction.spec.mjs 53–72,123–144,175ff für Touch-Abbruch und Reload separat erhalten.

## U26 · Persistenz statt Projektionsvergleich · IMPROVE

R5T02 A24-P019 AC019-B. 6/6 grün trotz gemeinsam entfernter Identitätsprüfung und unterdrücktem Status-Write. J33 allein würde verlorene Änderungen nicht entdecken. Beide Mutationen einzeln gegen unabhängige Erwartungen prüfen. ID- und Typwechsel müssen scheitern. Nach gültigem Write und Reload Degraded, Revision 2 und keine Puck-internen Daten verlangen. Bei fehlerhaftem zweiten Batch-Schritt unveränderten Ausgang lesen. Erst wenn jede Mutation ihren eigenen Test bricht, ist der Ersatz aussagekräftig.

### S7-AC19 · Gegenprobe zu L25 und J33

AC-Z-L25 auf D lokal wiederholt mit Node 24.24.0 und node --input-type=module. skills/prism/pipeline-adapter/index.ts 20–57, baselineDigest sha256: plus 64 Einsen, projectId demo, view v, state default, compact, exact. toBusterPlan und toForgeAssignments für M mit allen eindeutigen IDs. one/two liefern beide Pfade in Eingabereihenfolge. one/one liefert bei a,b für Buster a,b und Forge b, bei b,a entsprechend b,a und a. Die Map behält den letzten Wert. Vor beiden Plänen doppelte IDs sperren, bei gültigen Aufträgen Zielbindung je Modul und Gesamtmenge gegen freigegebene Baseline prüfen. Das ist ein anderer Fehler als J34. Keine gemeinsame generische Identitätsschicht und keine Aussage über einen realen Dispatch.

## U27 · Relevanz und Laufzeit getrennt messen · IMPROVE

R5T03 A24-P014 A–C, verify-local.mjs 38–86 und verify.mjs 55–115. Root erreicht nur PGlite. 50 lokale Abfragen mit Precision 1 ohne Recall. Nativ PostgreSQL 17.12 mit pgvector 0.8.0 zweimal je 125 Messungen, Recall@20 0,60 statt ≥0,80, Exit 1 trotz p95 31,92 bzw. 31,69 ms. Kategorie ist bereits Pflichtfilter und die Vektorsortierung liefert die Referenz für Hybrid. Das misst weder unabhängige fachliche Relevanz noch Verbesserung gegenüber Text. Bei 20 Zeilen sogar grün ohne gesperrte Fixtures.

Gemeinsame gelabelte Fälle, Mindestbesetzung inklusive Ablehnungen und Bewertungsregel, getrennte DB-Adapter. Text, Vektor und Hybrid gegen unabhängige Soll-IDs messen. 0 und 20 als unzureichend zurückweisen. Beim 10000er Vergleich Precision@10 ≥0,70, nativer Recall@20 ≥0,80, J35 und beide p95-Urteile gesondert ausgeben (250/251/300/301 ms testen, derzeit nur >300 wirksam). Engine, Korpus, Hardware, Soll/Ist und erste fehlende Messung nennen. Fehlender Serverlauf bleibt offen. Nur Wegwerf-DB, schema.sql 1–3 entfernt das Testschema vor BEGIN. Kein Restore- oder Infrastrukturentscheid.

## U28 · Beobachtbare Isolation · IMPROVE

R5T03 A24-P016 AC-SPEC und P015 AC-FLOW. tests/isolation.spec.mjs 1–52 belegt Textdarstellung, Auswahl, gesperrten Elternzugriff und unveränderte Elternadresse. Diese positiven und negativen Eigenschaften beim Wechsel zu Studio schützen. Der letzte Test variiert gleichzeitig Quelle und Inhalt. 3/3 grün belegen daher nicht jede benannte Ablehnung. location.origin benennt die Adresse, self.origin des isolierten Frames war null.

Im echten Frame wörtliche Darstellung und gültige Auswahl prüfen, Eltern-DOM, Speicher und Navigation getrennt beobachten. Für jede tatsächlich vereinbarte Regel nur einen Wert ändern, alte Frame-Quelle nach Wechsel berücksichtigen. Bei Ablehnung bleiben Auswahl, Ansicht und Dokument unverändert. Über eine anschliessende gültige Aktion Fortschritt statt blossen Zeitablauf prüfen. Je absichtlich entfernter Kontrolle muss der zugehörige Fall scheitern. Keine Übertragung der Demo-Beobachtung auf alle Browser.
