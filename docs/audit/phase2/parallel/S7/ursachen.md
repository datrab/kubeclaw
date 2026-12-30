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
