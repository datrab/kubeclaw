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

## P14 · Freigabe und unveränderte Wiederaufnahme

**KEEP** · S6 D1/D3/D5/D6

**D und bestätigte Beobachtung.** Reader und Writer ermitteln den Entscheidungsort separat. Die dateibasierte Wait-Schnittstelle erlaubt konkurrierende Entscheider, genau eine Veröffentlichung und keinen Übertrag auf neue Wait-ID. Die Plugin-Fixture unter Node 24 liefert nach Signal bzw. Markerabbruch eine Wiederaufnahme, beim Checkpoint ein artifact.created. Unter Node 26 scheitert im ersten Befehl die Aktivierung vor der Stage, beim zweiten bleibt die Ursache offen. FileJournal und Loopback belegen begrenzte Versuche und Abgleich nach ACK-Verlust. Ein bloss gleicher Ereignistyp im gemeinsamen Journal genügt lokal einer anderen Probe.

`tests/verification/e2e/approval-operator.test.mts:1–138` · `tests/verification/e2e/approval-operator.mts:88–91,181–197` · `tests/verification/e2e/approval-decision-store.mts:4–15` · `tests/fixtures/plugin-system-v2/resume-plugin/checkpoint.js:1–46` · `tests/fixtures/plugin-system-v2/resume-plugin/dist/stage.js:1–19` · `tests/verification/reliability/observer-recovery.test.mts:1–85` · `tests/verification/reliability/operator-delivery.test.mts:1–123` · `tests/verification/contracts/check-plugin-system-v2-phase6.mjs:212–220,313–324`  
R3T07/A22-P106.md:28 T07-A22-P106-F01 · R3T02/A22-P074.md:37–41 T02-A22-P074-F01 T02-A22-P074-F02 · R3T04/A22-P140.md:26–34 T04-A22-P140-F02 · R3T01/A22-P073.md:39 T01-A22-P073-F01

**Vorschlag.** P08/J12 um unveränderliche Entscheidung pro Wait und Empfängerbeleg je Effekt ergänzen. Das erhält Freigaben über Neustarts und verhindert Neubewertung durch einen Agenten. Alte Entscheidungen als Historie, Diagnose aus dem Kindprozess separat bewahren.

**Abnahme und Rückweg.** AC106-A und AC074-1 mit parallelem approve/deny, zweitem Signal, altem Event und SIGKILL am Marker. Genau eine Entscheidung, Versuche 1 und 2, ein Effekt am richtigen Run. Bei fehlendem ACK am Empfänger nachlesen. Bei unbekannter Wirkung keine neue Zustellung, letzte bestätigte Revision öffnen.

## P15 · Änderung während einer laufenden Prüfung

**VERIFY** · S6 D1/D5/D6

**D und bestätigte Beobachtung.** Die Checkpoint-Proben bestehen im beschreibbaren Temp. Fremder oder terminal gescheiterter Lauf kann dennoch pre-forge erfüllen. Geordnete vollständige Ereignispaare funktionieren, auch ein einzelnes Ereignis kann genügen. Zwei echte Requirements bleiben unter Umkehr digestgleich, Entfernen ändert den Digest. Falscher Producer, Grösse oder Digest blockiert. Das belegt keine dynamische Umplanung.

`tests/verification/e2e/checkpoints.mjs:126–129,313–342,368–417,509,539,651` · `tests/verification/e2e/scenario-proof.mts:184–200` · `skills/nova/plugins/review/src/review-bundle-parser.ts:139–160` · `skills/nova/plugins/review/tests/review-bundle-snapshot.unit.test.mjs:1–77`  
R3T01/A22-P107.md:32,47–65,99 T01-A22-P107-F02 · R3T02/A22-P112.md:40,52 T02-A22-P112-F03 · R3T06/A22-P109.md:28–30 T06-A22-P109-F01 · R3S5/A11-P016.md:32,45,78 S5-A11-P016-F01 · R3S2/A11-P019.md:20–26 S2-A11-P019-F01

**Vorschlag.** J01/J10–J13 als Hypothese prüfen. Nova könnte eine neue Revision mit Elternbezug anlegen oder Änderungen bis zum Folgelauf zurückstellen. Parallelität nur für disjunkte Schreibmengen. Testautor versioniert Erwartungen unabhängig. Bei Änderung an Quelle, Tool oder Soll verlieren nur nachweislich abhängige Belege ihre Gültigkeit. Bei unklarer Abhängigkeit vollständig neu prüfen.

**Abnahme und Rückweg.** Graph A und B unabhängig, C liest beide. Während Wait B ändern. Alte Entscheidung darf C neu nicht öffnen. A nur bei identischem Gesamtschlüssel wiederverwenden, B und C neu, Publikation bei Dateikollision sperren. Beide Ereignisse je Versuch fordern. Unveränderten Lauf mit eingefrorenem Bericht, Testdaten, Uhr und Tools zweimal ohne Modell reduzieren. Gleicher Entscheidungsdigest und null Dispatches. Bei Drift neue Revision isolieren, alte Historie nur lesend öffnen.

## P16 · Tatsächlich ausgeführte CI-Fälle

**IMPROVE** · S6 D4/D6

**D und bestätigte Beobachtung.** Die Dateiauswahl erkennt Zuordnung, eine echte falsche Erwartung wird rot. Skip-only kann zugleich Exit 0 und Timing-Erfolg liefern. Beim Summary-Double bestehen falsche Phasen und Digests ohne gespeicherte Datei, Prozessfehler fällt auf. Bei den simulierten Deployment-Zweigen bleibt derselbe Endtext trotz fehlender Werkzeuge erreichbar. Importierte Tests verändern die Fallzahl.

`scripts/reliability-tests.mjs:31–50` · `.github/workflows/pipeline-reliability.yaml:23–69` · `tests/verification/reliability/demo-credential-source.test.mjs:1–19` · `tests/verification/reliability/review-semantic-summary.test.mjs:1–35` · `tests/verification/deployment/check-deployment-truth.mjs:944–945,1142–1159,1225–1233`  
R3T10/A22-P137.md:28–38 T10-A22-P137-F01 · R3T02/A22-P147.md:34–50 T02-A22-P147-F01 · R3T03/A22-P139.md:24–38 T03-A22-P139-F01 · R3T10/A22-P144.md:36–40 T10-A22-P144-F01 T10-A22-P144-F02 · R3T04/A22-P140.md:24–32 T04-A22-P140-F01 T04-A22-P140-F02 · R3T05/A22-P098.md:20–28 T05-A22-P098-F01 T05-A22-P098-F02

**Vorschlag.** CI misst Dauer und Prozessstatus. Der unabhängige Prüfer gleicht aktive Fall-IDs, Version, erwartete Phase und tatsächlich gelesene Artefakte ab. Render, Schema und übersprungene Schritte einzeln melden. Explorativ fehlende Werkzeuge kennzeichnen, streng Pflichtlücken sperren.

**Abnahme und Rückweg.** AC-A22-P137-01/02 mit unverändertem, mutiertem, leerem und übersprungenem Test. AC-A22-P144-02 mit falschem JSON und AC-098b mit beiden, einem und keinem Tool. Nur vollständige gültige Belege akzeptieren. Bisherige Timingdaten lesbar halten, bei Drift automatische Freigabe aussetzen.

## P17 · Diagnose trotz Abbruch und begrenzter Ausgabe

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

## P18 · Wirksame Eingaben · IMPROVE

P020,030,037,042,077. AC-042-A in tests/verification/e2e/support/platform-config.ts:183–196 ergibt für run_id=base und overrides.run_id=over den Wert over. Unbekannter Pfad scheitert. scripts/deploy.sh:118,1415 reicht dagegen auch bad an Helm weiter. 457 eindeutige feste ENV-Namen in der Tabelle belegen weder fünf dynamische Stellen noch die Vollständigkeit des Readers. Das ist bei J23 entscheidend.

Eigene Probe per node probe.mjs. docker/buster-runtime-entrypoint.sh:200–204 als Objektliteral mit isoliertem process.env auswerten. skills/buster/engine/test-gates/run-retention.ts:20–31 ohne export mit node:module stripTypeScriptTypes und Function laden. retentionPolicy auf retention anwenden. BUSTER_V2_RETENTION_MODE fehlt → delete_after_delivery, retain_days mit BUSTER_V2_RETENTION_DAYS 2 und 14 akzeptiert, 15 und Modus bad → BUSTER_RETENTION_INVALID. BUSTER_V2_DISCARD_LEGACY_JOURNAL=1 ergibt jeweils true im Eingabeobjekt. Kein Journalzugriff.

Abnahme je Feature mit Herkunft, Scope und Vorrang für Default, Chart, Release und Override. Ungültige Dauer vor Aufruf melden. Fehlende Pflichtwerte für aktivierten Observer abweisen, ohne Observer Grundfunktion erhalten. Nach Neustart identische Auswahl. Keine Rohwerte vertraulicher Eingaben. Knip- und Codex-Hinweise nur am tatsächlich gewählten Stand prüfen. Live-ENV bleibt offen.

## P19 · Fixture und Transportbudget · KEEP

P022,024,038,061. Die Steuerung pro Ziel verhindert, dass ein gültiges Speicherbudget automatisch jeden Versand zulässt. AC-024-B in skills/common/plugins/transport-publisher/src/adapter.ts:13–39,64–93 und schemas/config.schema.json:30–34. Default 262144 Bytes, maximal 1048576, ohne Zielmap kein Start. 1048577 und unbekanntes Feld abgewiesen. Die Fixture begrenzt zusätzlich mit dem Aufrufbudget. Ein einheitlicher Fehler würde den Aufräumstatus verlieren (kubernetes-fixture-runtime.ts:858–884, provider.js:158–177).

Abnahme mit zwei unabhängigen Zielen knapp unter und über ihrer Grenze, auch nach Neustart. Alle vier fehlenden Optionen aus P022 über das geladene Schema prüfen, insbesondere fullStack ohne Bildinventar. Bei Readiness-Timeout Rückgabe und Cleanup-Indikator gegenüber geworfenem Fehler unterscheiden. retain, erfolgreiche Freigabe und negative Quittung getrennt prüfen. Keine echte Ressourcenfreigabe belegt.

## P20 · Terminal- und Dateiantwort · KEEP

P012,044,046,018. Der aktive Dispatcher benötigt beide Modi. skills/common/plugin-runtime/sdk/src/runtime-agent-task.ts:14–27 und AC P046-C. buildRuntimeAgentTask({},'r.json',{terminalOnly:false}) fordert atomare Datei, true untersagt sie. 2049 ASCII-Bytes scheitern auch im Terminalzweig. Das zweistellige Beispiel bleibt gültig. Ohne diese Trennung könnte ein Agent auf eine verbotene Datei warten. Ein neu generierter Katalog allein hilft nicht, 16/21 SDK-Tests bestehen.

Abnahme beider Varianten gegen denselben schmalen Vertrag. Keine alte Datei nach Neustart als neue Antwort anerkennen. Vor selektiver Aktivierung paketweite Importprüfung beibehalten, image-manifest und buildkit getrennt registrieren, optionalen Observer weglassen können. Externe SDK- und dynamische Verbraucher vor einer Reduktion ermitteln. Kein Nachweis realer Hostzustellung.

## P21 · Unterbrechung vor dem nächsten Versuch · IMPROVE

P062,069,076,086. skills/nova/core/execution/engine-run.ts:21–29,57–70 stoppt vor dem Adapter. Eine Effektquittung allein heilt einen unterbrochenen Versuch nicht. scripts/recover-openclaw-audit-input.mjs liefert in P076 bei verbliebener .raw.recovering zweimal EEXIST trotz unauffälligem Trockentest. Im Reader fehlen zwei Wiederanlaufhinweise. Die zusätzliche Projektion ab openclaw-agent-events/src/adapter.ts:78 muss von der fachlichen Wirkung unterscheidbar bleiben.

Abnahme durch Unterbrechung nach Empfang und vor Abschluss. Run, Attempt, Effekt und Digest abgleichen, unbekannten Ausgang ohne neue Ausführung melden. Warten im Beispiel befristen. Beim lokalen Recovery konkurrierenden Schreiber ausschliessen, Original und Restbytes erhalten und vor neuem Versuch prüfen. Diagnose und Folgeschritt im gerenderten HTML wiederfinden. Reale Absturzsicherheit offen.

## P22 · Aussagekraft der Beispielabnahme · IMPROVE

P083–085,087,057. Eigene Probe per node probe.mjs. docs/use/workflows/examples/compiled-project-verification.mjs:15–18 mit Function('assert','definition','run','id','artifacts',text), node:assert/strict und id demo. Drei erfolgreiche Stages test-app, final-test und final-lint mit je einem zugeordneten Artefakt. Zwei test-gate-decision.v2 mit state passed, runId demo und je einem passed-Knoten bestehen. Fehlende Entscheidung und fehlgeschlagener Knoten scheitern. Leere Knotenlisten oder zwei Entscheidungen von test-app bei neutralem Artefakt von final-test bestehen unerwartet. Nur Inhaltsprüfung, ohne Store und Journal.

Abnahme mit unabhängiger Sollmenge aus dem Auftrag. Pro Pflichtstage genau eine passende nichtleere Entscheidung aus demselben Versuch. Originalbytes, Graph und Journalende aus Zeilen 9–14 erhalten. Buster prüft fachliches Ergebnis unabhängig von Forge und Echo. Direkte Serviceprobe in check-pipeline-remote-plan-runtime.mts:220–262 separat vom HTTP-Fall ausweisen. Nach Abbruch nur fehlende Wirkung nachholen. Gemeinsame Projektvorbereitung einmal pflegen, Unterschiede bei Reparatur und Basisrevision erhalten. Erst unveränderte Basis, dann gezielte Mutation und Rückkehr mit 0/1/0 prüfen. Veraltetes docs/site-Muster und CLI-Prompt dürfen keine Endlosschleife steuern. Gesamtdurchlauf offen.

## P23 · Historische Freigaben · VERIFY

P052,054,055,058,059,053. acceptance.md:90–108 verlangt elf unabhängig signierte Nachfolger. Der beschriebene API-Weg wird abgelehnt. Historische Auszüge ohne Attestierung und Nachweis für null Mocks/Emulatoren lassen sich nicht als Originale bestätigen. Ein lesbarer Status oder eine mehrdeutige Promotion Rule kann sonst eine Freigabe vortäuschen.

Vor Übernahme Herkunft, Zeit, Geltungsbereich und Signatur gegen Originale prüfen. Fehlender Eingang muss unbekannt bleiben, veränderte Bytes scheitern. Nach Wiederaufnahme denselben Nachfolger gegen denselben Stand prüfen. Vorhandene historische Belege behalten, ohne Originale keine Produktionszusage. Statusprojektion J30 getrennt testen.

## P24 · Einstieg und Diagnose · IMPROVE

P001,011,013,031,036,070,075. package.json:195–203 bietet kein docs:check:generated. P011 erwartet 22 fehlende Architekturdateien. Ein als Testmodul funktionierendes Beispiel beweist keinen Real-E2E-Einstieg. Historische Ports, Tracker, Compilerangaben und Digestrezepte können Agenten zum falschen Ziel führen.

Abnahme aus leerer Arbeitskopie mit effektiver Toolchain. Den aktuellen FamilyClaw-Initialisierungsweg bis zur Ausgabekonfiguration verfolgen, Studio-Service und Zielport am ausgewählten Manifest prüfen. Fehlende Voraussetzung vor Schreibzugriff mit Pfad, Version und nächster Prüfung melden. Nach Korrektur aus gleichem Stand fortsetzen. Alte Bridge erst nach Zuordnung ihrer Regressionen und Prüfung externer Verweise aus dem aktiven Handbuch nehmen. Erreichbarkeit externer Tracker und realer Dienste offen.

## P25 · Manifest bis zur tatsächlichen Gate-Wirkung · IMPROVE

R5T04 A24-P020 AC-02/04/05. Registrierte Summary schreibt über ArtifactStore und Journal, Remote Test Gate liest die Übergabe. Die historische Textprüfung im Child 187 verkennt bei cs-CZ blocked mit DELIVERY_MANIFEST_INVALID nach einem Read. Der englische Pfad hat zwei Reads. V2-Byteintegrität und portable v3-Gleichheit getrennt abnehmen. Vor Vergleich Import und vollständige Fixture verlangen. Pro Locale Status, Code, Owner, Digest, Receipt, Read-Folge und persistierten Endzustand prüfen. Fehlende oder widersprüchliche Belege dürfen kein accepted vortäuschen.

Gegenprobe zu P22/U17. Drei Paritätsfälle bestanden selbst bei zwei stets zustimmenden Prüfern. Leere Coverage und Überlänge explizit ablehnen, Grenzen 128/129 sowie unzulässige Artefakt-/Semantikkombination ohne Stage in Typ- und Laufprüfung testen. Für den Folgeversuch zwei tatsächlich unterschiedliche Locales, genau den zertifizierten Vorgängerpfad, Tag und erwarteten Wert vorgeben. Zwei gleiche Fehlwerte müssen scheitern.

## P26 · Reproduzierbare Review-Evidenz · KEEP

R5T04 A24-P021 AC-02/04/05. Vom Git-Fixture über registriertes Review zur Summary bleiben zulässige Legacy-Bytes, Prüfung ohne Getter und die Trennung von Fachinhalt und Versuch wichtig. Sonst könnte ein stabiler Befund beim Wiederholen als anderer Inhalt gelten oder ein alter Report dem neuen Versuch zugerechnet werden. Mit fester Git-Zeit gate, lean, audit je en-US und cs-CZ wiederholen. Sechs portable lokale POSTs, sechs reproduzierbare Bundles, je Versuch eigener Report mit passender attemptId. Nicht zugelassener Agent muss vor dem ersten POST stoppen. Das lokale Gegenstück belegt keine Modellqualität. U24 regelt die explizite Auswahl.
