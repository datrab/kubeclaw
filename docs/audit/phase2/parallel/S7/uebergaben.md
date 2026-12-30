# Weitere kritische Übergaben

Revisionen gemäss [Fixständen](revisionen.csv). Jede ID führt über [Abdeckung](abdeckung.csv) zur Zeile in findings.csv und zum vollständigen gegengeprüften Bericht. Quellzeilen einschliesslich beider Grenzen. Die Empfehlung und ihr Abnahmetest sind Vorschläge.

## P01 · Revisionsbindung

Summary transportiert Modulstände, Manifest fordert für alle den Endstand. Früher blockierte Implementierungen können die erneute Auflösung desselben Subjekts verhindern. Forge und SDK unterscheiden sich zudem bei Revisionslängen. Drei eigene Entscheidungen über dieselbe Übergabekette.

[S2-A03-P004-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L2) · [S2-A04-P019-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L20) · [S2-A04-P019-F02](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L21)

D · [contracts/delivery-manifest/v3/src/index.ts:126-135](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/contracts/delivery-manifest/v3/src/index.ts#L126-L135) · [skills/nova/plugins/project-summary/src/summary.ts:130-164](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/plugins/project-summary/src/summary.ts#L130-L164) · [skills/common/plugin-runtime/sdk/src/source-approval.ts:73-96](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugin-runtime/sdk/src/source-approval.ts#L73-L96) · [skills/nova/plugins/implementation-agent/src/stage.ts:26,53-58,115-150](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/plugins/implementation-agent/src/stage.ts#L26)

**VERIFY** · Projektabgabe muss zuerst Modul- und Integrationsstand fachlich zuordnen. Zwei verschiedene Modulstände plus Endstand, blockiert gefolgt von ready und 40/64 Zeichen gegen Forge, Echo und Manifest testen. Keine stillen Umbindungen alter Evidenz. Nur versioniert umstellen, bei Abweichung alten Leser erhalten und Abgabe sperren.

## P02 · Build und Registrierung

Vier verschiedene Gründe für unvollständige Nachweise. Geänderte TS-Ausgabe ohne explizite Wurzel, fehlende Inventarziele, erzwungene YAML-Version und globale Wertabfrage unter Node 26. Der letzte Fall endet vor dem Approval-Dispatch und beweist keinen Stage-Fehler.

[S3-A04-P005-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L13) · [S3-A04-P006-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L16) · [S4-A04-P002-F02](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L13) · [S3-A08-P003-F03](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L54)

D · [scripts/build-v2-plugins.mjs:23-36](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/build-v2-plugins.mjs#L23-L36) · [package.json:51-52,162,219-221](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/package.json#L51-L52) · [scripts/plugin-system-inventory.mjs:6,172-189](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/plugin-system-inventory.mjs#L6) · [scripts/generate-plugin-sdk-types.mjs:1-10](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/generate-plugin-sdk-types.mjs#L1-L10) · [skills/common/plugin-runtime/foundation/registry/import-audit-child.mjs:90-100](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugin-runtime/foundation/registry/import-audit-child.mjs#L90-L100) · [skills/nova/plugins/human-approval/tests/live-function.test.ts:224-230](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/plugins/human-approval/tests/live-function.test.ts#L224-L230)

**IMPROVE** · Build-Verantwortliche trennen Erzeugung, Driftprüfung und Importprüfung. Saubere D-Kopie mit gepinnten Abhängigkeiten gegen Vorbefüllung vergleichen. Erst bei reproduzierbarer Ausgabe, erkannter Mutation und bestätigtem Approval-Endzustand Hilfswege aufgeben. Vorigen Lock und Report behalten, fehlerhafte Stufe sichtbar lassen.

## P03 · Reservierung

Analog zu J05, aber andere Daten. Artifact-Store schreibt Metadaten vor dem Blob. Auch dauerhaft zu grosse Inhalte können Recordplätze belegen. Eine wiederholbare Absicht ist bei flüchtigem Fehler sinnvoll.

[S3-A07-P001-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L31) · [S3-A05-P006-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L26)

D · [skills/common/plugins/artifact-store/src/adapter.ts:140-175](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/artifact-store/src/adapter.ts#L140-L175) · [skills/worker/core/worker/ownership-store.ts:157-169](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/worker/core/worker/ownership-store.ts#L157-L169)

**REFACTOR** · Artifact-Store trennt unerfüllbare Grösse vor Reservierung vom vorübergehenden Fehler danach. Mit zwei Schlüsseln keine dauerhaft unmöglichen Einträge und nach transientem Fehler genau ein lesbarer Blob. Bestehende Absichten vor Bereinigung abgleichen, alten Store mit Snapshot zurückholen.

## P04 · Erreichbarkeit

Der Test-Runner braucht neben Control auch Agent-Dispatch. Der Chart beschreibt im geprüften Pfad keinen passenden ausgehenden Weg. Render und lokaler Selbsttest sind kein Laufnachweis.

[S2-A20-P013-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L58)

D · [charts/prism/templates/networkpolicy.yaml:97-107,172-180](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/prism/templates/networkpolicy.yaml#L97-L107) · [scripts/deploy.sh:1891-1920](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/scripts/deploy.sh#L1891-L1920) · [tests/verification/live/prism-nova-production-e2e.mjs:15,65](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/tests/verification/live/prism-nova-production-e2e.mjs#L15) · [charts/prism/templates/configmap-worker-trust.yaml:212-244](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/prism/templates/configmap-worker-trust.yaml#L212-L244)

**VERIFY** · Prism-Betreiber prüft die effektive Gesamtkonfiguration isoliert mit Testidentitäten. Genau der vereinbarte Dispatch liefert korrelierte Antwort, nicht vorgesehene Ziele bleiben gesperrt. Vor Erreichen beider Kriterien keinen Runner ersetzen. Voriges Chart zurückspielen.

## P05 · Sync und Übergabe

Manuelle Übergabehinweise sind nicht auf alle Kinder übertragbar. Der Parent hat prune aus, das gezeigte Kind an. Das ist eine eigene Entscheidung pro Anwendung und kein Beleg laufender Synchronisation.

[S3-A20-P018-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L55) · [S1-A20-P019-F01](https://github.com/datrab/kubeclaw/blob/d8647aa2d02e4afdd4bd628e86e64c4c9f7c085a/docs/audit/phase2/parallel/S1/findings.csv#L48) · [S5-A20-P020-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L66)

D · [gitops/platform/README.md:42-44](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/platform/README.md#L42-L44) · [gitops/platform/platform.yaml:15-24](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/platform/platform.yaml#L15-L24) · [gitops/platform/bootstrap/familyclaw-repository.yaml:16-27](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/platform/bootstrap/familyclaw-repository.yaml#L16-L27) · [gitops/platform/bootstrap/familyclaw-initialization-project.yaml:10](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/platform/bootstrap/familyclaw-initialization-project.yaml#L10) · [gitops/platform/bootstrap/familyclaw-initialization.yaml:20-22](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/platform/bootstrap/familyclaw-initialization.yaml#L20-L22) · [gitops/platform/bootstrap/nova-argocd-access.yaml:22-24](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/platform/bootstrap/nova-argocd-access.yaml#L22-L24)

**IMPROVE** · GitOps dokumentiert pro Kind Quelle, Automatik und Löschverhalten aus dem Manifest. Neue Anwendung muss ohne Übernahme von Parent-Annahmen korrekt erscheinen. Alte Sammelanweisung erst bei vollständigem Abgleich aller Kinder entfernen. Bei Drift Übergabe pausieren und vorige Manifestrevision nutzen.

## P06 · Antwortprüfung

Der Chart-Client korreliert SSE und JSON unterschiedlich. Eine fremde ID kann im JSON-Fall durchgehen. Getrennt davon kann die Fachprojektion aus U05 selbst bei richtiger ID unvollständig sein.

[S4-A20-P005-F02](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L64) · [S2-A18-P018-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L45)

D · [charts/kubeclaw/files/ops-mcp/client.mjs:21-25](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/kubeclaw/files/ops-mcp/client.mjs#L21-L25) · [tools/ops-mcp/src/nova.mjs:46-54](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/tools/ops-mcp/src/nova.mjs#L46-L54)

**REFACTOR** · MCP-Client prüft nach Transportdekodierung einheitlich ID und Ergebnis, Ops danach die Fachfelder. Beide Transporte mit richtiger, falscher und fehlender ID sowie fehlendem Ergebnis prüfen. Erst bei null Fremdzuordnungen doppelte Regeln entfernen. Bei Rücknahme unklare Antworten blockieren.
