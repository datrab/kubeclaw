# Legacy, Migration und wirksame Auswahl

Revisionen gemäss [Fixständen](revisionen.csv). Jede ID führt über [Abdeckung](abdeckung.csv) zur Zeile in findings.csv und zum vollständigen gegengeprüften Bericht. Quellzeilen einschliesslich beider Grenzen. Die Empfehlung und ihr Abnahmetest sind Vorschläge.

## L01 · Start und Rollen

Quelle und erzeugte Fassade prüfen den Start getrennt. Alias kann ohne CLI mit Code 0 enden. Der Migrationshinweis erklärt die Rollenauswahl nicht. Rollenprüfungen belegen weder jeden exportierten Einstieg noch die erwartete externe Vertragsversion. Mutationen, kein nachgewiesener defekter Produktionsstart.

[S5-A06-P001-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L35) · [S5-A06-P001-F02](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L36) · [S3-A04-P028-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L12) · [S3-A19-P034-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L21) · [S1-A19-P033-F01](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L17)

D · [skills/nova/pipeline.ts:9-13](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/pipeline.ts#L9-L13) · [scripts/build-runtime-role-bundle.mjs:225-238](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/build-runtime-role-bundle.mjs#L225-L238) · [skills/nova/plugins/README.nova.md:3-8](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/plugins/README.nova.md#L3-L8) · [packaging/runtime/roles/nova.json:4-9,26-60](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/packaging/runtime/roles/nova.json#L4-L9) · [scripts/check-runtime-role-manifests.mjs:26-29,96-102,127-172](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/check-runtime-role-manifests.mjs#L26-L29) · [packaging/runtime/external-capabilities.json:3-17](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/packaging/runtime/external-capabilities.json#L3-L17)

**REFACTOR** · Packaging bündelt Startentscheidung, behält Rollenauswahl für unterschiedliche Images. Drei Rollen bauen und importieren, Direktstart und Alias je einmal, Import null Starts. Fehlender Export und unknown.v99 müssen bei vereinbartem Vertrag scheitern. Erst dann alte Fassade entfernen, vorige Bundles pinnen.

## L02 · Auftragsformate

Das Envelope-Paket hat keine zugewiesene Laufzeitrolle. Seine geschlossene Feldliste passt nicht zum Forge-Auftrag über das SDK. Stabile Serialisierung hat einen eigenen Nutzen. Kein Beweis fehlender externer Leser.

[S2-A16-P003-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L35) · [S2-A16-P003-F03](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L37)

D · [skills/common/plugins/prompt-contract/src/index.ts:125-153](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/prompt-contract/src/index.ts#L125-L153) · [packaging/runtime/package-ownership.json:64](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/packaging/runtime/package-ownership.json#L64) · [skills/nova/plugins/implementation-agent/src/protocol.ts:40-58](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/plugins/implementation-agent/src/protocol.ts#L40-L58) · [skills/common/plugin-runtime/sdk/src/runtime-agent-task.ts:1-28](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugin-runtime/sdk/src/runtime-agent-task.ts#L1-L28)

**REMOVE** · Nur Kandidat für das unzugewiesene Envelope-Format. SDK-Besitzer prüft Exporte, dynamische Imports, Builds, Docs und externe Nutzer vor Freigabe. Erst bei null Verbrauchern und identischen Forge-Erst- und Reparaturaufträgen Format samt alten Beispielen entfernen. Bei Bedarf versioniertes Paket zurückholen. Kein paralleler Übersetzer.

## L03 · Rollenanweisung

BASIS findings.csv 7 und 18 sind Hypothesen. S5/A20-P034.md 21,27 bestätigt die Einordnung. Das deaktivierte Workspace-Profil nennt drei Fehler und Threadbindung. Core nutzt zielabhängige Budgets, der betrachtete Spawn sendet thread=false. Eigene Baustelle beim Wiederanschluss ist die Ersetzung fehlender Modellbeobachtung durch Sollwerte.

BASIS Q006 (Hypothese) · BASIS Q017 (Hypothese) · [S4-A16-P005-F02](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L25)

D · [my-values/nova-values.yaml:196-197,214,224](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/my-values/nova-values.yaml#L196-L197) · [charts/kubeclaw/templates/deployment.yaml:1317-1322,1764-1769](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/kubeclaw/templates/deployment.yaml#L1317-L1322) · [skills/nova/project/compiler.ts:55-65](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/project/compiler.ts#L55-L65) · [skills/nova/core/lifecycle/repair-budget.ts:48-80](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/lifecycle/repair-budget.ts#L48-L80) · [skills/common/plugins/runtime-dispatch/src/openclaw.ts:225-236,296-300](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/runtime-dispatch/src/openclaw.ts#L225-L236) · [skills/common/plugins/runtime-dispatch/src/openclaw-session.ts:73-93,123-131,150-159](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/runtime-dispatch/src/openclaw-session.ts#L73-L93)

**IMPROVE** · Nova verlinkt die Budgetentscheidung im Rollentext, Dispatch meldet erwartet und beobachtet getrennt. Aktivierte und deaktivierte Render sowie Erststart, Resume mit fehlender, gleicher und anderer Identität prüfen. Alte Texte erst nach Abgleich aller Profile streichen. Bei Rollback Workspace aus und unklare Sessions gesperrt lassen.

## L04 · Mischbestand

Sobald Jobjournale vorhanden sind, übergeht die Inventur das ältere Store-Format. Der Mischtest verliert einen alten uncertain-Eintrag, eine weitere Sperre bleibt bestehen. Reale Mischdaten offen.

[S5-A17-P004-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L45)

D · [scripts/observability-retirement/stores.mjs:151-169](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/observability-retirement/stores.mjs#L151-L169)

**REFACTOR** · Observability sperrt Mischbestände bis zum ID- und Digestvergleich. Alt, neu, beide und inkonsistente Duplikate nach Restore zählen. Leser erst bei null Altjobs und vollständiger Wiederherstellung entfernen. Beide Archive und gesperrte Inventur als Rückweg.

## L05 · Build-Overlays

Das gh-Lockpaar stimmt laut Archivvergleich mit dem gepinnten Upstream überein. Anleitung und Smoke sichern den Versionswechsel nicht ab. Die beiden Helm-Builds unterscheiden sich hingegen im Modulgraphen.

[S1-A18-P009-F01](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L27) · [S1-A18-P009-F02](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L28) · [S1-A18-P009-F03](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L29) · [S5-A18-P002-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L40) · [S5-A18-P002-F02](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L41) · [S5-A18-P003-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L42) · [S5-A18-P003-F02](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L51)

D · [ops/pod/Dockerfile:7-21,39-58,74-77](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/ops/pod/Dockerfile#L7-L21) · [ops/pod/gh-build/README.md:4-10](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/ops/pod/gh-build/README.md#L4-L10) · [ops/pod/gh-build/go.mod:3-5,173](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/ops/pod/gh-build/go.mod#L3-L5) · [ops/pod/gh-build/go.sum:1-611](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/ops/pod/gh-build/go.sum#L1-L611) · [ops/pod/test-image.sh:15-24](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/ops/pod/test-image.sh#L15-L24) · [docker/runtime-binaries/build.sh:18-21](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/docker/runtime-binaries/build.sh#L18-L21) · [docker/runtime-binaries/helm/go.mod:108](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/docker/runtime-binaries/helm/go.mod#L108) · [ops/pod/helm-build/go.mod:44](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/ops/pod/helm-build/go.mod#L44)

**VERIFY** · Ops vergleicht Offline-Graph, fertige Images, gh-Version und Smoke aller Verbraucher. Erst bei Gleichheit COPY und beide gh-Dateien gemeinsam löschen. Helm mit gleichen Charts gegen jede Kubernetes-Zielversion vergleichen, verschiedene Profile bei beabsichtigter Semantik behalten. Vorige Images und Locks wiederherstellen.

## L06 · Betriebszuständigkeit

Bootstrap und Argo adressieren LiteLLM mit unterschiedlichen Images, Probes und Konfigurationsbindungen. Beim Mirror existieren Anleitung und Installationsweg neben Argo. Gleichzeitige Writes sind nicht belegt.

[S5-A20-P025-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L69) · [S5-A20-P025-F02](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L73) · [S3-A20-P036-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L60)

D · [gitops/platform/litellm/resources.yaml:1-80](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/platform/litellm/resources.yaml#L1-L80) · [my-values/infra/litellm-deployment.yaml:1-60](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/my-values/infra/litellm-deployment.yaml#L1-L60) · [scripts/deploy.sh:82-90,1145-1170](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/deploy.sh#L82-L90) · [my-values/infra/registry-mirror.yaml:10](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/my-values/infra/registry-mirror.yaml#L10)

**REFACTOR** · Plattformteam legt je Objekt den Übergabezeitpunkt fest. Bootstrap nach Adoption sperren. Erst bei einem Schreiber, erfolgreicher Modellroute nach Konfigurationswechsel und leerem Wiederholungsdiff alten Apply streichen. Zur Rücknahme zuerst Sync anhalten, dann vorheriges Manifest samt Konfiguration nutzen.

## L07 · Registry

Der alternative Lab-Renderer verweigert den Wechsel von flüchtigem Bestand auf PVC ohne Migration. Im Argo-Satz fehlt diese Persistenz. Der Test des GC-Pfads gilt nur für das Labor. Buster referenziert den Dienst.

[S1-A20-P027-F01](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L50) · [S3-A20-P036-F02](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L61)

D · [gitops/platform/registry-local/resources.yaml:1-53](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/platform/registry-local/resources.yaml#L1-L53) · [my-values/infra/registry-local.yaml:6-17,87-90](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/my-values/infra/registry-local.yaml#L6-L17) · [scripts/render-registry-local.mjs:21-80](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/render-registry-local.mjs#L21-L80) · [scripts/deploy.sh:1175-1198](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/deploy.sh#L1175-L1198) · [gitops/production/overlays/buster-ax41.yaml:60-66](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/production/overlays/buster-ax41.yaml#L60-L66)

**VERIFY** · Buster und Plattform klären Wiederherstellbarkeit der Images. Vor Verzicht auf lokale Registry alle Builds, Pulls, Offline-Fälle und GC prüfen. Null exklusive Konsumenten und erfolgreiche Wiederbeschaffung jedes benötigten Digests nach Podverlust, sonst behalten. Vorige Route und gesicherte Inhalte zurückspielen.

## L08 · Test und Laufzeit

Outbox verarbeitet ein falsch typisiertes ACK als Bestätigung. Separat akzeptiert die lokale Effektprüfung auch vertauschte oder mehrfache Einträge. Weder ein Jobabschluss noch die Sicht eines Lesers ersetzt den ursprünglichen Nachweis.

[S4-A04-P013-F01](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L8) · [S2-A07-P006-F02](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L43)

D · [skills/common/plugin-runtime/foundation/observability/durable-delivery.ts:111-123,366,394-397,406,432-435](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugin-runtime/foundation/observability/durable-delivery.ts#L111-L123) · [skills/nova/core/state/read-run-evidence.ts:61-230](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/state/read-run-evidence.ts#L61-L230)

**IMPROVE** · Foundation prüft Hülle vor Mutation, Nova Ereignisfolge vor Projektion. Ungültiges ACK muss Record erhalten. Vertauschung und Duplikat müssen eindeutig diagnostiziert werden. Alte Decoder erst nach erfolgreichem Replay aller Bestandsversionen entfernen. Bei Fehler Journal unverändert sperren.
