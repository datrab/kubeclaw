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

## L09 · Alte Suite und lokale Typen

Das Setup führt trotz abgelöster Auswahl Kubernetes-Sonderregeln. Die lokale Node-Deklaration steht ausserhalb des aktiven TS-Projekts. Fehlende externe Leser sind damit nicht bewiesen.

Belege · S3-A09-P013-F02 · S5-A09-P014-F02 · S5-A09-P015-F01

D · `skills/nova/project_setup/progress-json.md:346-349` · `skills/nova/project_setup/tools/progress-scaffold-values.ts:53-54` · `skills/nova/project_setup/tools/progress-scaffold-discovery.ts:36-37,92-95,473-474` · `skills/nova/project_setup/tools/progress-scaffold-test-config.ts:62-90` · `skills/nova/project_setup/types/node-shim.d.ts:1-24` · `skills/nova/project_setup/tsconfig.json:1-13`

**REMOVE** · Zwei getrennte Kandidaten. Setup-Autoren prüfen alle CLI-Aufrufer und alten Beispiele gegen aktuelle Providerpläne. Typdatei erst bei null zusätzlichen tsconfig- oder Build-Lesern und gleichem Typcheck ohne Shim entfernen. Alte Selektoren erst nach vollständiger Umstellung streichen. Bisherige Autorenversion und alte Eingaben zurückholen.

## L10 · Gespeicherte Manifeste und tatsächliche Auswahl

Die Erzeugung schreibt drei Rollen selbst bei Übernahme. Der Leser bindet Pfad, Welle, Digest, Ressourcen, Images und Besitzer. Der kontinuierliche Generator kann ältere Rollenpfade behalten. Die Auswahl benennt ein Bundle, kein vollständiges Verzeichnis aller aktiven Argo-Quellen. Die Einzelbelege und Mengen folgen unten.

Belege · S2-A21-P011-F01 · S1-A21-P016-F01 · S2-A21-P019-F01 · S2-A21-P110-F01

D · `scripts/gitops-bundle.mjs:66-86,102-131` · `scripts/gitops.mjs:17-41` · `scripts/gitops-continuous.mjs:101-147,168-179` · `gitops/production/selection.json:1-3` · `gitops/production/apps/applications.yaml:67-77,103-113,139-149` · `scripts/gitops-rollback.mjs:14-50`

**KEEP** · Die konkreten Rollenbytes für aktive Anwendungen und freigegebene Rückkehrziele bleiben erforderlich. Ein späterer Helm-Lauf setzt alte Charts, Eingaben und Auswahlregeln voraus. Erst nach identischer Wiederherstellung, vollständigem Verbraucherabgleich und zugesagter Wiederherstellungszeit eine alte Materialisierung entlassen. Vorige v1-Verzeichnisse samt Quittungen bis dahin verfügbar halten.

## L11 · Kopien und Herkunftsketten

Die Gleichheit des gerenderten Inhalts entscheidet nicht über die Gleichheit der Quittung. Rollen können aus früheren Quellen stammen. Der Baseline-Leser trennt Code und Runtime. Weitere Quellenprüfung bleibt ausdrücklich erforderlich.

Belege · S2-A21-P011-F01 · S1-A21-P016-F01 · S4-A21-P007-F01

D · `scripts/gitops-buster-scope.mjs:9-16,53-89` · `scripts/updates/retained-baseline.mjs:4-13` · `scripts/updates/verify-release-source.mjs:12-21,50-72` · `scripts/gitops.mjs:17-23` · `releases/gitops/runtime-40000895109-1/bundle.receipt:18,21-33` · `releases/gitops/runtime-40014910703-1/bundle.receipt:18,21-33` · `releases/gitops/runtime-41227505980-1/bundle.receipt:18,72-96` · `releases/gitops/runtime-41229560345-1/bundle.receipt:18,72-96`

**VERIFY** · Zuerst prüfen, ob ein neuer Export bei identischer Rollenherkunft und identischen Bytes überhaupt nötig ist. Alternativ je neuer Quittung vorhandene unveränderliche Rollenpfade referenzieren. Das erfordert eine versionierte Pfadregel in Export, Leser, CI, Argo und Rücknahme. Nur bei null fehlenden Referenzen, gleicher Identität und messbar geringerem Checkout- oder Prüfaufwand umstellen. Kein zusätzlicher Dienst. Rückweg vollständiger v1-Export, keine unbegrenzte Doppelschreibung.

## L12 · Historische Helm-Autorität

Ein integrer historischer Snapshot liefert keine aktuelle Konfigurationsautorität. R2S5/A21-P109.md 29–37 trennt neun abweichende Profile von 187 betroffenen Feldbezügen. SPIRE direkt verwendet ohne Override 0.30.0. Längere Bezeichner können die Treffermenge erweitern. Der Inventarprozess und die aktive Auswahl sind getrennt zu prüfen.

Belege · S5-A21-P109-F01 · S5-A21-P109-F02 · S5-A21-P109-F03 · S2-A21-P110-F04 · S3-A21-P116-F04

D · `scripts/external-helm-authority-snapshots.json:1-118,8735-8745,11316-11326` · `scripts/external-helm-authority-snapshots.sha256:1` · `scripts/generate-local-helm-authorities.mjs:18-36,874-900` · `scripts/deploy.sh:94-95,1105-1113` · `gitops/platform/bootstrap/spire.yaml:10-22`

**REFACTOR** · Plattform leitet Bindungen je Profil aus der effektiven Auswahl ab. Statische Feldtabelle nur als datierten Nachweis behalten. Alle 15 Profile vergleichen und ähnlich benannte Felder gezielt ausschliessen. Alte Projektion erst nach reproduzierbarem Inventar ohne unerklärte Differenzen stilllegen. Vorherigen Snapshot mit damaliger Quelle lesbar halten.

## L13 · Historische Werkzeuge

Branch-Bereiniger benötigt ein historisches Inventar. Dem Paritätsbericht fehlen Eingaben. Die separate Kopierabnahme scheitert laut R2S5/A21-P107.md 53–57 an früheren Pins für Builder und Rollenbesitz. Das beweist keinen defekten Laufzeitbuild.

Belege · S5-A21-P107-F01 · S5-A21-P112-F03 · S5-A21-P107-F03

D · `scripts/cleanup-consolidated-branches.py:18-28` · `scripts/pipeline-unit-parity-report.mjs:1-22` · `scripts/docs-runtime-bundle-copy-custody.mjs:32-54` · `scripts/build-runtime-role-bundle.mjs:225-259`

**VERIFY** · Repository-Verantwortliche prüfen npm-Einstiege, CI und externe Aufrufer. Einmalwerkzeuge erst bei null aktiven Verbrauchern und archiviertem Nachweis aus dem aktuellen Ablauf nehmen. Kopierabnahme mit positivem und negativem Orakel für D neu qualifizieren, keine blosse Aktualisierung der Pins. Historische Prüfung nur am passenden Commit wiederherstellen.

## S7-AC10 · Wie viel Releasehistorie ist erforderlich?

**Datenbasis.** BASIS docs/audit/inventory.csv 921–1328, pro D-Datei Paket, OID, Bytes und Zeilen. In [abdeckung.csv](abdeckung.csv) stehen die 102 Quittungspfade mit Bereichen und den jeweils drei Digestzeilen. Der Manifestpfad ist groups[].path plus /resources.yaml. Jede Rolle steht hier für eine Auslieferungsgruppe. Sie kann mehrere Helm-Releases umfassen. Referenzen L10, L11, U10 und U11.

| Gegenstand | Pfade | verschiedene Git-Blobs | Zeilen über alle Pfade |
|---|---:|---:|---:|
| Buster | 102 | 84 | 745 612 |
| Nova | 102 | 68 | 610 927 |
| Prism | 102 | 58 | 833 764 |
| resources.yaml gesamt | 306 | 210 | 2 190 303 |
| bundle.receipt | 102 | 102 | 85 340 |

**Eigene Vollprobe.** Jede der 306 Dateien über GitHub an D als UTF-8 gelesen, Blob-ID mit dem Inventar verglichen, SHA-256 in V8 neu berechnet und gegen den zugehörigen manifestDigest geprüft. Kontrolle abc ergab ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad. Reproduzierbar an einem unveränderten D-Baum mit git show D:Pfad als binärem Eingang für sha256sum, ohne Zeilenumwandlung. Soll je Pfad genau ein Treffer, Ist 306/306. 210 verschiedene Digests zu 210 OIDs. Das bestätigt Inhaltsgleichheit zu den Quittungen. Signatur, Pullbarkeit, Helm-Reproduktion und Restore sind getrennte Prüfungen.

**Redundanz.** Eine Datei je OID ergibt 1 490 133 Zeilen und 54 183 705 Bytes gegenüber 79 832 543 Bytes im vollständigen Renderbestand. 96 zusätzliche Pfade entsprechen 700 170 Zeilen und 25 648 838 Bytes im ausgecheckten Baum. Daraus folgt keine gleich grosse Ersparnis in Git-Packs. Es bleiben 100 verschiedene Dreiergruppen der Rollen-Digests. Die Paare A21-P045/P046 und P065/P066 haben je gleiche Rollenbytes, aber unterschiedliche receipt.code.commit und receipt.code.sourceRunId bei jeweils gleichem receipt.sourceRunId (L11, jeweils auch Zeilen 4–21 der vier Quittungen). Selbst vollständige Rendergleichheit rechtfertigt keinen Verlust der Herkunft.

**Heutige Verbraucher.** Die D-Auswahl runtime-52357462678-1 gilt für die Erzeugung. In den Argo-Quellen zeigen Buster und Nova auf P123, Prism auf P101 runtime-52265382692-1. P101 Zeile 324 und P123 Zeile 329 haben denselben Prism-Digest 185ba7b9… und beide Dateien die OID 85de4cff… . Der Pfaderhalt prüft bei gleicher Rolle und Repository beide Dateien byteweise (scripts/gitops-continuous.mjs:101–121). Dies ist die gewünschte Git-Konfiguration, keine Beobachtung laufender Pods.

**Übernommene Inhalte.** 102 Quittungen mit Code, 69 mit imageSources, 14 mit retainedBaseline auf acht vorhandene Basisverzeichnisse. Die Spalte Basisreferenz_D enthält Zeile und Ziel. Beispiel A21-P010 → P016 → P058 → P057 → P056 → P055 → P054 → P053 → P045. Diese Kette beschreibt Herkunft. Der Leser in scripts/updates/retained-baseline.mjs:4–13 liest eine unmittelbare Basis. Eine rekursive Laufzeitabhängigkeit ist hiermit nicht belegt.

**Reproduzierbarkeit.** Die gegengeprüften Exporte R2S2/A21-P123.md 20–24 und R2S1/A21-P101.md 18–20 treffen den gespeicherten Stand. R2S1/A21-P016.md 18–20 brauchte eine Mischprobe mit 40 neuen Prism-Dokumenten, neun übernommenen Agent-Dokumenten und übernommener Nova-Gruppe. Das ist kein Nachweis des ursprünglichen Befehls. R2S2/A21-P011.md 20–24 zeigt die weitere Grenze bei eingefrorenen Rollen. Ein pauschaler Neuaufbau aus den aktuellen Values wäre unbelegt.

**Aufbewahrung und Rücknahme.** .github/workflows/publish-image-receipts.yaml:49–61 bewahrt Imagequittungen als Release über die CI-Artefaktfrist hinaus. Daraus folgt keine Frist für gerenderte Dateien. scripts/gitops-rollback.mjs:14–50 erlaubt previous über die erste Elternlinie oder einen expliziten Vorfahren mit abweichender Auswahl. Er prüft Scope und unveränderte Quittung samt drei Manifesten in HEAD. scripts/gitops.mjs:34–41 prüft zusätzlich den Chart. Ein früherer Stand ist kein Gesundheitsnachweis. Weder ein verbindliches Zeitfenster noch die Zahl der weiterhin zugesagten Ziele ist aus diesen Verträgen ableitbar.

**Offene Entscheidung zu L10/L11.** Vor einer Bereinigung muss der Betreiber das Rückkehrfenster und seine externen Nachweispflichten festlegen. Je Ziel sind aktive und manuelle Pfade, Baselines, Codearchive, Images, Chartstand, Datenkompatibilität und Restore-Dauer gegen eine isolierte Wiederherstellung zu prüfen. Auch ein nicht aktuell gewählter Pfad bleibt bis zur Klärung geschützt. Erst die Differenz zum vollständig belegten Bedarf ist ein möglicher Entfernungskandidat. Kein Manifest wurde entfernt.

## L14 · Zweiten Resolver für Review-Verzeichnisse ablösen

**REMOVE** · S6 D1/D3

**D und bestätigte Beobachtung.** Core und Skripte suchen denselben Run. v2 hat Vorrang, bei r:x und r_x entscheidet ein 28-Byte-Journal richtig. Nur Core mit explizitem Limit 16 verweigert. Fehlendes Journal sperrt, defektes oder übergrosses kann zu v2 führen. Heartbeat kann trotz neuer Samples veraltet sein.

`tests/verification/contracts/check-nova-run-root.mts:1–19` · `scripts/lib/repository-review-run-root.mjs:8–65` · `skills/nova/core/execution/run-root.ts:8–76` · `scripts/supervise-repository-review.mjs:210–217,247` · `scripts/repository-review-status.mjs:55–75,117,152` · `scripts/lib/repository-review-supervisor-heartbeat.mjs:47–70`  
R3S5/A11-P002.md:7–17,28 S5-A11-P002-F01 S5-A11-P002-F02 S5-A11-P002-F03 · R3T02/A22-P083.md:32 

**Vorschlag.** Ausschliesslich die Skriptkopie zur Entfernung vormerken. Ein gemeinsamer Resolver mit explizitem Budget für Status, Supervisor und Core reduziert doppelte Pflege. IDs und Journalzugriff erhalten. Samples nach Run, Attempt und Sequenz abgleichen, nie allein zur Übernahme nutzen.

**Abnahme und Rückweg.** AC083-09 mit langen und ungültigen IDs sowie Kollision als Regression erhalten. AC2-B mit Kollision, 16/28/262181 Bytes, fehlenden und defekten Einträgen über beide CLI und Recovery. Unklar sperrt. Erst nach Entscheidungsparität, bestandenem Restore, null ungeklärten Läufen und null Direktimporten Kopie entfernen. Bei Abweichung auf gepinnten Leser und schreibgeschützten Snapshot zurück.

## L15 · Produktive Altjournalbereinigung und historische Testdaten

**VERIFY** · S6 D2/D3/D5

**D und bestätigte Beobachtung.** Der Buster-Schalter ist verdrahtet. Eine fehlerhafte leere Liste kann die Datensatzprüfung vor unlink umgehen, keine beobachtete Löschung. Dagegen erhalten historische Profile wertvolle Ablehnungen gegen Registry-Wechsel. Falsche Länge fiel auf, fünf gleiche Provenienzeinträge bestanden. Unicode verhält sich je Locale verschieden.

`tests/verification/reliability/retained-runtime-fixtures.test.mjs:1–21` · `skills/buster/engine/test-gates/discard-legacy-journal.ts:37–48,105–134` · `skills/buster/engine/test-gates/production.ts:216–221` · `my-values/buster-values.yaml:98–99` · `tests/verification/reliability/runtime-dispatch-native-profile.test.mjs:45–68` · `tests/verification/reliability/fixtures/legacy-transport-profile/provenance.json:1–7` · `tests/fixtures/runtime-regressions/provenance.json:1–41`  
R3S5/A12-P004.md:19–26,37–73 S5-A12-P004-F01 · R3T07/A22-P143.md:9,40  · R3T03/A22-P157.md:16–33 T03-A22-P157-F01 · R3T05/A22-P154.md:9–13 T05-A22-P154-F01 · R3T03/A22-P079.md:21–27 T03-A22-P079-F01

**Vorschlag.** Altdaten vor jeder Bereinigung strikt parsen und zuordnen. Regressionsdaten als passive Vektoren behalten. Ein aktiver Kompatibilitätszweig braucht einen nachgewiesenen Leser.

**Abnahme und Rückweg.** AC04-B ohne Löschung mit defekten Kommas, AC79-A/B mit vertauschtem, fehlendem und wiederholtem Blob sowie AC154-B in en/sv. Exakte Menge aus Revision, Pfad, Blob und Schema verlangen. Vor Ausstieg null offene Snapshots und belegter Restore, bei Drift Originalbytes zurück und Bereinigung sperren.

## L16 · Verwaiste Baselines und selbstbestätigende Parität

**REWRITE** · S6 D6

**D und bestätigte Beobachtung.** 22 fehlende Architekturpfade in Traceability, fünf zusätzliche Erstlesequellen bei HTTP/E2E und vier blockierte Unit/Visual-Reader betreffen die Herkunft. Zählungen nicht addieren. Separat bestehen leere Ersatzdaten oder fehlende Beweise. Beim Ledger scheitert der einzelne Verlust, gemeinsamer Verlust kann bestehen. Der strengere Migrationspfad setzt weitere Eingaben voraus.

`tests/verification/contracts/check-pipeline-test-gate-traceability.mjs:4–27` · `tests/verification/contracts/check-pipeline-e2e-baseline.mjs:1–4` · `tests/verification/contracts/check-pipeline-unit-parity-ledger.mjs:1–57` · `tests/verification/contracts/check-pipeline-visual-parity.mts:1–5` · `scripts/check-suite-parity-ledger.mjs:10–18,40–47,69` · `scripts/check-suite-migration-workflow.mjs:155–180`  
R3T01/A22-P085.md:20–26 T01-A22-P085-F01 T01-A22-P085-F02 · R3T05/A22-P090.md:19–25 T05-A22-P090-F01 T05-A22-P090-F02 · R3T06/A22-P091.md:27–29 T06-A22-P091-F01 T06-A22-P091-F02 · R3T05/A22-P008.md:14–20 T05-A22-P008-F01 T05-A22-P008-F02 T05-A22-P008-F03 · R3T03/A22-P086.md:31–35 T03-A22-P086-F01

**Vorschlag.** Nur den Paritätsentscheid neu formulieren. Die frühere Referenz und die beobachtete Auswahl können zusammen verschwinden, ein weiterer Dateiexistenztest löst das nicht. Unabhängig freigegebene Fall-IDs und Erwartungen vor dem Build versionieren, Runner liefert Ist. Schema- und Providerproben separat erhalten.

**Abnahme und Rückweg.** AC008-A–D und AC091-1–3 mit Soll A, A samt Proof, fehlendem Proof, doppeltem A, 0/0 und fehlender Quelle. Nur der belegte Fall besteht. Alle npm-Leser erst nach vollständiger Zuordnung wechseln. Bei Differenz Originalledger zur Diagnose, kein automatisches Erzeugen leerer Baselines.

## L17 · Quellpin der Evidence Discovery

**VERIFY** · S6 D4/D6

**D und bestätigte Beobachtung.** T02 und T04 treffen denselben Loader, sieben von acht Quellen stimmen. Nach einzelner Pinänderung in Kopie neun von neun unter Node 26. Unter 24 grüner Driftfall und vier erkannte Mutationen, aber zwei rote YAML-Marker im Teilprotokoll. Kein Nachweis einer Ursache in der Node-Version.

`tests/verification/helpers/observed-evidence-discovery.mjs:9–68` · `tests/verification/integration/evidence-discovery-adapter.test.mts:22–121` · `skills/buster/engine/test-gates/provider-loader.ts:1–35`  
R3T02/A22-P127.md:19–28 T02-A22-P127-F01 · R3T04/A22-P128.md:11–29 T04-A22-P128-F01

**Vorschlag.** Buster verantwortet Loader, unabhängige Abnahme den erwarteten Stand. Nicht automatisch aus dem aktuellen Quelltext genehmigen. Erkennung tatsächlicher Byteänderung erhalten.

**Abnahme und Rückweg.** Je Version kalt und warm YAML/JSON × selected/error × vollständig/Verlust. Capture vor Store mit ausgelieferten Bytes vergleichen und bis Prozessende mutieren. Erst bei erklärten Markern und allen korrekten Ablehnungen Pin freigeben. Bis dahin alten Sollwert erhalten.

## L18 · Toolchain und Testversionen

**REFACTOR** · S6 D4/D6

**D und bestätigte Beobachtung.** Test erwartet kubectl 1.35.6 gegenüber 1.35.12 in der Versionsquelle. Go 1.27.5 ergab bei gleichem CLI-Quellhash einen anderen Binärhash als der Pin. Separat entwertet optimiertes Python Assertions in zwei Prüfungen, darunter 31 gemeldete Erfolge trotz Mutation.

`versions.json:13,27,30` · `scripts/tests/buster-authored-unknown-field.test.mjs:24,39–40,60–61` · `scripts/docs-prepare-go-parsers.mjs:16–29` · `scripts/docs-prepared-go-parsers.mjs:1–30` · `scripts/tests/docs_cli_go_test.py:1–27` · `scripts/tests/docs_cli_python_test.py:1–30`  
R3T01/A22-P015.md:10–16 T01-A22-P015-F01 T01-A22-P015-F02 T01-A22-P015-F03 · R3T04/A22-P026.md:28–30 T04-A22-P026-F01 · R3T04/A22-P028.md:17–21 T04-A22-P028-F01 T04-A22-P028-F02 · R3T10/A22-P029.md:7–16 T10-A22-P029-F01

**Vorschlag.** D09 um Plattform und Toolchain je Buildquittung ergänzen. Gemeinsames Versionssoll, unabhängig genehmigte Ausgabe. Syntaxauswertung ohne Quellausführung und Negativfälle unbekannter Felder erhalten. Prüfungen brauchen explizite Fehler und Fristen.

**Abnahme und Rückweg.** AC026-B zweimal sauber pro Plattform bauen, Version und Hash einzeln ändern. AC028 und AC-029-M normal und optimiert mit falscher Erwartung ausführen. Kein grüner Mutant. Bei Drift auf belegtes Versionspaar zurück und neue Artefakte sperren.

# Runde 4 · T01–T03 · S7-AC13

D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Pnnn bezeichnet A23-Pnnn am jeweiligen HANDOVER-Pin aus f5fa8ac1. Die angegebenen Paket-AC samt Werkzeugständen, Pfaden und Zeilen sind Teil des Belegs. Prüfer A verglich D mit GitHub fetch_file und isolierte zwei Funktionskörper in V8 (Version nicht ausgewiesen, ohne export bzw. TS-Typen). Alle weiteren Läufe stammen aus den Paketberichten. Abnahme bezeichnet einen Vorschlag für den Neubau.

## L19 · Effektive Konfiguration · IMPROVE

P041/P121 F01–02, AC41-02ff und AC121. Neun vermeintlich inaktive Blätter erreichen das Bundle, das Limit beträgt dort 24 statt 8 Gi. Eine reine Hashkontrolle übersieht 27 falsche Empfänger. Je Datei verschieben sich 13 ENV-Einträge um vier Stellen. charts/kubeclaw/templates/_helpers.tpl:6,17 bindet die Rolle. Die Anzeige muss daher Release, Rolle, Overlay und wirksame Quelle ausweisen.

Gegenprobe an scripts/buster-resource-overlay.mjs:8–22 mit busterResourceArgument({}, {}) ergibt leer. Bei Basis [{}, {name:'buster-v2-runtime'}] und je 1 CPU/2Gi für requests und limits wird extraContainers[1].resources adressiert. Doppelte Treffer oder leere Ersatzliste ergeben BUSTER_RESOURCE_CONTAINER_REQUIRED. Abnahme mit vertauschter Reihenfolge wiederholen, pro Rolle bis ins Manifest verfolgen, fremde Rolle sperren. Kein Nachweis geladener Clusterwerte.

## L20 · Zirkuläre Volltextpflege · REMOVE

Nur die Pflicht zur Rückspeisung der eigenen Ausgabe, P041/P121 F03–05, P035. scripts/generate-local-helm-authorities.mjs:18–30,987 liest und schreibt dasselbe JSON. Historische Map und Inventar fehlen. AC121 misst bei 1797 Zuordnungen kalt 61153 ms und warm 11,66 ms. Der Warmwert deckt keinen frischen Checkout ab. Wiederverwendbar bleiben fachliche Annotationen, Quellen und negative Regressionen.

Vor Wegfall durch Dokumentationsverantwortliche Guide-, manuelle, dynamische und externe Aufrufe abgleichen. Aus getrennten Annotationen und aktuellen Eingängen zweimal dieselbe deduplizierte Sicht erzeugen. Kindprozess befristen, Abbruch muss letzte gute Sicht und Fehler mit Feld, Leser, Soll und Ist erhalten. Reader erneut bauen. Bis zur Parität alten Pin separat reproduzierbar halten, bei Abweichung dorthin zurück, keine automatische Ersatzquelle.

## L21 · Nachweis einer API-Operation · REWRITE

P098 F01–02, P102, P106 F03–04. scripts/docs-api-output-discovery.mjs:267–289,750–807,5840 und scripts/docs-api-top-level-script-purpose.mjs:205–211 koppeln die Auswahl an den alten Publikationsgraphen. 0/95 Befehle stimmen, neun Pfade fehlen, 194/194 Fälle stoppen vor Auswahl, 3/21 Zwecktests bestehen. Positionskorrekturen lösen diese Vorbedingung nicht. scripts/docs-check-refs.mjs:19 begrenzt die Wartezeit nicht.

Nur für benötigte Operationen einen Nachweis vom Produzenten bis zum Empfänger je Feature entwerfen. Eine geänderte Operation muss ihr Ziel sperren, fremde Observerdrift separat melden. Leere Pflichtmenge und falschen Linktyp ablehnen. Nach Git-Timeout sauber neu lesen. Alte Positiv- und Negativfälle parallel in der Wegwerfkopie vergleichen, bei Lücken Entwurf verwerfen. Bedarf aller 494 Rollen und externer Gebrauch bleiben offen.

## L22 · Registrierung ohne zusätzliche Rechte · KEEP

P027 F02, P028, P040. skills/buster/plugins/container-build/plugin.json:32–56 und src/image-manifest.js:26–56 im selben Paket. 20 Provider und 68 Registrierungen gegenüber 19 und 67. Ein Rückschluss allein aus Berechtigungen verliert image-manifest. JUnit ist nur über reportAdapters sichtbar. Der konkrete Nutzen ist ein prüfbares Artefakt ohne Erweiterung der Rechte.

AC-A23-P028-3 als Regression übernehmen. Digest, Seed und Budget prüfen, checked-deployment.yaml und artifact-1 exklusiv erzeugen. Falscher Seed oder überschrittenes Limit darf keinen Erfolg erzeugen. Wiederholung überschreibt nichts, frischer Arbeitsraum ergibt gleichen Digest. Deployment und externer Verbrauch bleiben offen.

## L23 · Lease-Felder und Betriebsregeln · REFACTOR

P027 F01/03, P106 F01–02, P112, P088. scripts/docs-buster-authored-unknown-field-contracts.mjs:77 bindet 1.34.11/1.35.6 gegenüber versions.json:27,73 mit 1.34.13/1.35.12. AC-P106-S zählt 150/183 mit Maps, P027 meldet 22 Lücken ohne Maperweiterung. AC-P112-J prüft Policy 121/121 und Binding 100/100. Statusgenerierung belegt keine Admission. deploy-cilium.sh:33–54 installiert das TCP/8080-Beispiel nicht.

Versionsbezug einmal lesen, Schemaauswahl und Betriebsregeln getrennt testen. Gleichnamige direkte und verschachtelte Felder, Map- und Secretpfade unterscheiden, entfernten Pfad nennen. Nach Neustart identisches Ergebnis. Beispiel mit passender App beidseitig und UDP als Gegenfall testen. Retention separat in P18. Tatsächliche Isolation und Clientreaktion offen.

## L24 · Dauerhafte Effektquittung · KEEP

P063 F01, P066 F02. skills/nova/core/effects/durable-invocation.ts:69–158 und skills/nova/core/test-gates/remote-result-import.ts:105–113,226–261. Nova bindet den Effekt nach Fence, der Adapter liefert das Ergebnis. Diese Trennung schützt vor zweiter Ausführung nach verlorener Antwort. AC-P066-J begrenzt Reparatur auf ein unvollständiges Journalende.

Abnahme bei fehlendem Fence ohne Erfolg, bei unbekanntem Ausgang ohne Recovery-Beleg gesperrt. ACK-Ausfall nach Import mit denselben Digests erneut quittieren, ohne erneut zu importieren. Fremde Bindung und beschädigte Mitte ablehnen. Zustand des Versuchs vor Adapterstart beachten. Keine Garantie genau einmaliger externer Wirkung.

## L25 · Gleiche Projektziele für Forge und Buster · IMPROVE

P063 F02, P066 F01/03. skills/prism/pipeline-adapter/index.ts:15–57. V8-Gegenprobe mit sha256 und 64 Einsen sowie zweimal Ziel one mit Pfaden a,b ergibt bei toBusterPlan beide Pfade, bei toForgeAssignments(M,[one]) nur b. AC-A23-P063-3 zeigt auch den wirkungslosen Projektwechsel. Dadurch kann die Abnahme einen anderen Umfang als die Umsetzung verwenden.

Vor Verzweigung doppelte IDs und fremdes Projekt ablehnen. Dieselbe Projekt-, Ziel- und Digestbindung nach Wiederaufnahme verlangen. Forge erhält nur lesende Vorgaben, Buster prüft unabhängig auch wide=1440. AC-P066-P/H/O mit verschachteltem artifact-Digest und wait, alter flacher Form als Negativfall sowie registrierten Chat- und Terminalvarianten erhalten. Hostzustellung offen.

## L26 · Externe Quellziele · VERIFY

P130 und zentral Q039. scripts/docs-reader/source-links.mjs:7–20 verlangt für GitHub blob/tree 40 Hexstellen. AC-P130-B/C prüft drei Fixtures, 404 und über 64 MiB, einmaliges Lesen pro Objekt. Die zusätzliche Prüfung gehört nicht zum Ablauf in .github/workflows/docs-checks.yaml:23–28. AC-Q039 in phase2/2.23.1.md findet unter 21060 Zielen drei abgewiesene Tags, davon zwei containerd-Ziele und ein mehrfach verlinktes Argo-CD-Ziel. 20996 syntaktisch akzeptiert und 61 ausserhalb des Filters.

Jede Revision fachlich zuordnen und mit Historie, Zielbytes und Fragmenten erneut prüfen. Abbruch muss unbesuchte Ziele ausweisen. Nach erneutem Abruf gleiche Zuordnung verlangen. Fehlende Historie und Chromium 158 statt 160 begrenzen den Nachweis. P129/K11 bleibt ursprünglich BLOCKED. Ein Abbruch allein belegt keine Zielvollständigkeit.

## L27 · Cloud-Einstieg von PR13 · REMOVE

Bedingt nur den alten Arbeitsauftrag und die doppelte Auslieferung aus dem normalen Einstieg lösen. R5T01 A24-P001 AC-A/C und P004 AC-03 belegen manuelle Leser über CLOUD-PROMPT 1–7 und README 9–23. Der heutige Reader braucht diesen Weg nach bisherigem Abgleich nicht. Workspace-Kopien und externe Leser bleiben möglich. Zwei Anleitungen riskieren Arbeit auf einer falschen Basis. J27 und U19 schützen weiter die fachliche Endprüfung.

Docs-Verantwortliche müssen Links, Paketierung, externe Übergaben und CI bestätigen, einen frischen Agenten zum gültigen Reader führen und L28 aus dem fixierten Archiv wiederholen. Erst nach Parität und Freigabe aus dem Einstieg nehmen. Bei fehlendem Leser oder Restore altes Paket samt Anleitung aus D wieder einbinden. Keine historische Quelle löschen.

## L28 · Umkehrbare Teilübergabe · KEEP

R5T01 A24-P001 AC-B und P004 AC-02/04. Der manuelle Empfänger kann unfertige Änderungen gezielt wiederherstellen. Auf 0ed7480ee0aee25a61acaa6cca9d559d58a735ed stimmen 14+2 Zielhashes, Rücknahme hinterlässt leeren Diff, erneutes Anwenden gelingt. Diesen Rundlauf als Regression sichern, sonst würde eine scheinbar vollständige Übernahme Zwischenarbeit verlieren. Der heutige Auftrag garantiert keine Vorprüfung. Vor Schreibzugriff Basis, unberührten Ausgang und U23 prüfen. Falsche Basis D, bereits angewendetes Paket oder abweichender Hash müssen ohne Teiländerung stoppen. Bei Abbruch nur aus geprüfter Kopie neu beginnen. Kein Produktions-Restorebeleg.

## L29 · Reproduzierbare Prism-Prüfkette · IMPROVE

R5T02 A24-P005/008 AC-A–C, P011 AC-T02-011-A, P017 F01. scripts/bootstrap-prism-tests.sh 5–8 installiert pro Prefix. package.json 28–41 ruft Puck, Mobile, Preview und Retrieval per && vor den Produktprüfungen auf. Mobile und Puck weichen bei 33/180 und 30/171 gemeinsamen Pfaden vom Root-Lock ab. Ein Root-Install könnte andere Versionen prüfen. L18/D13 auf gemeinsame Sollversionen anwenden, die eigenständigen Lockauflösungen bis nachgewiesener Parität erhalten. In sauberer Kopie mit Dev-Abhängigkeiten Manifest direkt gegen Lock-Wurzel prüfen (ci allein übersieht Metadaten), Digestfehler ablehnen, wiederherstellen, auf Vergleichsplattform 157 bzw. 173 installierte Pakete nachweisen. Puck tsconfig 12–16 um TSX-Testabdeckung ergänzen. Ungültige Zuweisung muss TS2322 vor Vitest liefern, leere Suite scheitern. Nach Abbruch Folgestufen als unausgeführt ausweisen.

PRISM-SPIKE-BROWSER-PATH-001 einmal mit T04-A23-P080-F02 behandeln. Beide Locks wählen Playwright 1.66.0 und Shell 1259. R5C HANDOVER AC-Z-A24-011 schliesst die konkrete lokale Nachweislücke nach CDN 403 mit Cache, identischen neun D-Blobs und Chrome 160.0.8195.19. Zweimal 12/12 nach Typprüfung, Port 4180 danach frei. Je 15 AutoFrame-Warnungen. P011/K11 bleibt ursprünglich BLOCKED, PASS nur vorgeschlagen. R5T03 P015 AC-BROWSER separat 3/3 auch nach Portkonflikt und Neustart. Weder Entfernung des 1228-Pfads noch diese Läufe belegen visuelle Parität oder Studio-Abnahme. Für Wiederholung beide Locks, Browserrevision und freigegebene Ports einzeln belegen.

## L30 · Ein Byte im Rollenpaket · VERIFY

R5T03 A24-P009 AC-A, Q013. skills/prism/tmp:1 ist LF. Keine direkte Verwendung in den geprüften Quellen, aber Rollenbesitz und scripts/build-runtime-role-bundle.mjs 141–165,240–259 führen zur Verzeichnisauswahl. Der isolierte Kopierlauf enthält 136 Dateien, Entfernen verletzt die Konsistenzprüfung und ändert bei Neuauswahl mit 135 Dateien den Digest. Ganze Docker-Kopien, selektive Images und Ausschlussregeln getrennt prüfen. Die Bedeutung für externe Leser ist offen. Prism-Packaging soll beide vollständigen Bundles einschliesslich Manifest, Inhalt und Start vergleichen, externe Abnehmer bestätigen und Rückkehr zum alten Digest mit Originalblob erproben. L10 bleibt gültig. Weder Grösse noch fehlende Textreferenz begründen REMOVE.

## L31 · Einstieg und unabhängige Testinstallationen · IMPROVE

R5T03 A24-P006 A–C, P007 LOCK und P010 A–C. spikes/prism/README.md 1–12 erklärt nur Puck. Ein neuer Agent könnte die restlichen Prüfungen verlieren. scripts/bootstrap-prism-tests.sh 4–8 mit eigenem temporärem NPM_CONFIG_CACHE, anschliessender Bereinigung und L29 als reproduzierbaren Einstieg dokumentieren. Vier Lock-Wurzeln, 20 Deklarationen, davon zwei Bereiche für PGlite und Vektor-Erweiterung. Versionen aus den Locks verwenden. Mit npm ci und npm ls --all 16 Retrieval-Knoten einschliesslich pg 8.23.1 und PGlite 0.6.3, Preview-Kette 1.66.0 prüfen. Ohne Dev-Installation bleibt pg ladbar, lokaler Teil oder Playwright fehlen. Defekten Digest ablehnen, Original wiederherstellen und Installation wiederholen. ENOTCACHED unterscheidbar von EINTEGRITY melden. Die Root-Kette bleibt Verbraucher, bis die fachlichen Fälle in Studio und Corpus gleichwertig laufen.

S7-AC20 · D package.json 29, Node 24.24.0 und Bash 5.2.37. In isolierter Kopie node --input-type=module, scripts["verify:prism:spikes"] aus JSON per spawnSync an bash -c übergeben, davor Shellfunktion npm mit Ausgabe von $4 und return 7 nur beim gewählten Prefix. Soll und Ist ohne Fehler vier Aufrufe in L29-Reihenfolge, bei Preview drei, bei Puck einer. Exit 0/7/7. Nach Fehler zuerst betroffenes Paket, dann ganze Kette wiederholen. Prüft ausschliesslich Verkettung.
