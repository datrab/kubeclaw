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

## P07 · Abgabe und optionale Demo

Summary prüft Coverage und Revision, übernimmt aber die Schreibantwort typisiert. Wiederholte Lektüre ist nicht vollständig im selben Zähler. Wie beim Demo-Kandidaten fehlt die Trennung fehlender und mehrdeutiger Nachweise. Zukünftiger Beginn kann die Ready-Prüfung passieren. R2S4/A09-P011.md 22 betrifft einen kontrollierten Ersatz.

Belege · S4-A09-P011-F01 · S4-A09-P011-F02 · S4-A09-P011-F03 · S2-A09-P005-F01 · S1-A09-P006-F02 · S2-A03-P004-F01

D · `skills/nova/plugins/project-summary/src/summary.ts:95-115,131-164` · `skills/nova/plugins/project-summary/src/stage.ts:12-18` · `skills/nova/plugins/demo-handoff/src/candidate.ts:1-14` · `skills/nova/plugins/demo-handoff/src/protocol.ts:19-29` · `skills/nova/plugins/demo-handoff/src/controller-client.ts:35-41` · `skills/nova/project/demo.ts:33-45`

**IMPROVE** · Abgabe bindet Digest und Identität an die Quittung, rechnet alle Lesevorgänge an. Demo bleibt optional und prüft eigene Zeitgrenze. Ohne Demo kein Handoff. Fremder, doppelter, fehlender oder zu weit zukünftiger Beleg darf keine Freigabe bewirken. Bei Unsicherheit alten Leser behalten und Publikation sperren.

## P08 · Automatik und manuelle Freigabe

Automatische Promotion erzeugt zwei lokale Commits und einen direkten Push. Manueller Runtime-Weg verwendet einen PR. Ops besitzt einen eigenen Publikationsweg. Die vorgelagerte Auswahl ist revisionsgebundene Eingabe der Prüfung. Zwei Commits belegen keine zwei Deployments.

Belege · S2-A21-P110-F03 · S5-A21-P002-F02 · S3-A21-P003-F02

D · `.github/workflows/auto-promote-runtime.yaml:43-72` · `.github/workflows/promote-runtime.yaml:132-165,174-204` · `.github/workflows/publish-image-receipts.yaml:58-61` · `scripts/gitops.mjs:44-59`

**KEEP** · Die Auswahl vor prepare erhält eine unabhängig lesbare Revision. Gemeinsame Vorbereitung kann doppelte Dateilisten ersetzen, die Freigabemodi bleiben getrennt. Erst bei gleichen Dateisätzen je Scope und korrekt abgeglichenem konkurrierendem main vereinheitlichen. Bei Antwortverlust Tag, Run, Attempt, Zielcommit und Inhalt abgleichen. Ohne Bestätigung keine erneute Publikation.

## P09 · Argo-Übergabe und Zugriffskinder

U02 prüfte Namen. Die manuelle Registrierung benötigt zusätzlich eine passende Syncart. Nach der manuellen Transformation angehängte Zugangs-Apps behalten automated. R2S2/A21-P117.md 12–18 zeigt im Testprofil REGISTRATION_CHILD_AUTOSYNC_DENIED nach sechs GET. Haushaltsobjekte gelangen ebenfalls in die Auswahl.

Belege · S2-A21-P117-F01 · S2-A21-P117-F02 · S2-A20-P029-F01 · S3-A20-P030-F01 · S1-A20-P033-F01

D · `gitops/production/config.json:5-6,18` · `scripts/gitops-continuous.mjs:57-97,150-179` · `scripts/install/register-runtime-argo.mjs:14-54`

**REFACTOR** · GitOps prüft den endgültigen Satz vor dem ersten API-Zugriff auf Namen, Eigentümer und Modus. Manuell ohne automatische Kinder, kein fremdes Objekt, gesonderte Übernahmeprobe. Erst dann alte Auswahlfilter aufgeben. Bei unbekannter Antwort zuerst den letzten bestätigten Zustand lesen, bisherige Registrierung erhalten.

## P10 · Wiederherstellung und Besitz

R2S5/A21-P108.md 19 belegt im Double die Auswahl aller übrigen Claims im Namespace einschliesslich fremdem Bestand. Preflight prüft beim Template nur Ordinal 0. Historienhelfer hat ein festes Ziel. Zwei einzelne atomare Helm-Upgrades bilden keinen gemeinsamen Prism-Rückweg. Kein produktiver Eingriff.

Belege · S5-A21-P108-F01 · S5-A21-P108-F02 · S5-A21-P108-F03 · S5-A21-P114-F02 · S5-A20-P004-F01

D · `scripts/deploy.sh:1750-1776,2764-2777,2794-2806` · `scripts/stateful-release-preflight.mjs:38-49,83-89` · `scripts/configure-prism-job-cleanup.sh:1-16`

**REFACTOR** · Installer und Plattform ordnen Claims je Eigentümer und Ordinal zu. Ungeklärter Besitz sperrt Abbau. Fremder Claim bleibt erhalten, zweiter fehlender Claim stoppt Mehrreplikafall, Ausfall beim zweiten Upgrade verlangt konsistenten Versions- und Datenabgleich beider Rollen. Alte Bereinigung erst nach isoliertem Restore-Test ablösen. Rückweg letzte kompatible Versionen samt gesicherter Daten.

## P11 · LiteLLM und tatsächliche Bindung

L06 und der neue Rendererbefund betreffen dieselbe Sollwertkonkurrenz. Ein vorhandenes Volume beweist keinen Mount. Analog zählt die Netzprojektion einen Eigentümer ohne Eingangsregel. Das sind getrennte Prüfobjekte.

Belege · S1-A21-P118-F01 · S1-A21-P118-F02 · S1-A21-P118-F03 · S5-A20-P025-F02

D · `scripts/render-litellm-deployment.mjs:1-22` · `gitops/platform/litellm/resources.yaml:1-80` · `scripts/deploy.sh:1145-1160` · `scripts/render-stateful-network-policies.mjs:42-58`

**IMPROVE** · Plattform prüft im gewählten Profil Zielcontainer, Mount und tatsächliche Regel. Fehlender Mount oder leere Regel darf keinen positiven Zähler erzeugen. Zweiten Schreiber erst nach fehlerfreiem Route-Test und identischer Konfigurationsbindung stilllegen. Rückweg vorherige wirksame Konfiguration mit genau einem Schreiber.

## P12 · Laufzeitbudgets und Lastverteilung

Der Gewichtsimport bewahrt nicht die vollständige Messidentität. Stufenvertrag, Scan und direkte Helm-Aufrufe besitzen unterschiedliche äussere Grenzen. Ein Overlay kann Anforderungen oberhalb des Limits erzeugen. Keine Messung ausgeführter Agent-Jobs.

Belege · S3-A21-P115-F01 · S3-A21-P115-F02 · S2-A21-P110-F02 · S2-A21-P120-F03 · S4-A21-P119-F03 · S5-A21-P107-F02

D · `scripts/ci/update-reliability-weights.mjs:1-20` · `scripts/ci/stage-contracts.mjs:15-23` · `scripts/gitops-continuous.mjs:168-179` · `scripts/updates/scan-releases.mjs:17-26` · `scripts/updates/deployment-release.mjs:42-50,195-204` · `scripts/buster-resource-overlay.mjs:1-27`

**IMPROVE** · CI bindet Gewichte an Commit, Testmenge, Run und Versuch. Nova plant neue Jobs mit festen Grenzen und prüft Requests gegen Limits. Prozessfrist innerhalb der Jobfrist mit Signal, Ursache und abgebrochener Phase. Fehlende Messung, Hänger und zu grosse Anforderung müssen erkennbar sein. Erst bei vergleichbaren Messreihen Gewichte wechseln. Voriges validiertes Profil zurücknehmen.

## P13 · Quittung und tatsächliche Wirkung

Die Deklaration lässt eine ausgewertete Option aus. Die Signiereingabe verdichtet Ablehnungen. Ein erfolgreicher npm-Aufruf genügt für changed ohne Nachlesen. Der Image-Leser behandelt den Doppelpunkt eines einzelnen Tags wie eine Registry-Angabe. Der Migrationshinweis lässt eine erforderliche Bestätigung aus. Getrennte Ursachen mit gemeinsamem Prüfprinzip.

Belege · S1-A21-P113-F01 · S1-A21-P113-F02 · S5-A21-P114-F01 · S5-A21-P112-F02 · S4-A21-P111-F03

D · `scripts/production-receipt-attestation.d.mts:1-22` · `scripts/production-receipt-attestation.mjs:68-77,221-228` · `scripts/sync-codex-lock.mjs:12-19` · `scripts/platform-surface-source-discovery.mjs:1039-1042,1154` · `scripts/migrate-kubeclaw-network-policies-to-cilium.sh:74-91`

**IMPROVE** · Je Besitzer Wirkung am Ausgang prüfen. Typ- und Laufzeitoption abgleichen, Ablehnungen mit stabilem Grund ausgeben, Lock erneut lesen, kurze und qualifizierte Images getrennt testen und dokumentierte Voraussetzungen prüfen. Altprüfungen erst bei erfolgreichen Gegenfällen ersetzen. Bei Drift bisherigen geprüften Stand beibehalten und Übergabe anhalten.
