# Q4 · Freigabe, Auswahl und Betriebsgrenzen

[G01–25](G.json) und [G26–34](Leser.json) enthalten Gegenproben, Kriterien und nächste Tests. D und M siehe [Start](Start.md). Alle folgenden Ausführungen lokal, ohne Registry-, Cluster- oder Deployment-Aufruf. Die Git-Fixtures haben eigene Commit-IDs. D hat exakt den Git-Baum ed0a3973006d3eae9af490a58d2c426bcb603e4b. Für M alle 39 geänderten Blobs aus phase2/main-delta.csv einschliesslich zehn hinzugefügter Dateien eingesetzt, beide OID-Spalten kontrolliert. Vergleich der Auswahl, keine Rekonstruktion des ursprünglichen Workflowverlaufs.

## Was die Freigabe tatsächlich erreicht

Der automatische Weg prüft das auslösende Repository, erfolgreichen Lauf und Ereignis, liest über select-runtime-deployment.mjs die bisherige Auswahl und prüft die erlaubte Reichweite. Ein Buster-only-Export setzt unveränderte andere Rollen inklusive effektiver Herkunft voraus (runtime-publication-scope.mjs:55–73). Änderungen gemeinsamer Eingaben verlangen den vollen Weg. Der Workflow auto-promote-runtime.yaml:56–72 verifiziert, materialisiert, exportiert, committet zuerst releases und dann gitops/production, prüft den Commit und pusht direkt auf main. promote-runtime.yaml:135–165,181–200 enthält zusätzlich den manuellen Weg mit getrennten Publikationszweigen. Die PR-Anweisung allein erklärt die automatische Änderung nicht. Keine Aussage über die extern erteilte Genehmigung oder die effektiven Branchregeln.

[Auswahl](Auswahl.csv) nennt je Stand zehn Image- und drei Codequellen mit Versuch und Fundzeilen in den von Argo referenzierten Dateien. Leere Vorkommen sind bei Ingestion durch G10 erklärt. Das Nova-Image kommt aus Lauf 52012369645, der Code auf D aus 52357462678. Gleiches gilt für das Buster-Gateway. Die Buster-Runtime stammt im Unterschied dazu aus 52357462678. Der Vergleich M ändert genau zwei Image-Slots und zwei Codearchive. Die gemeinsame Commitzeile in den generierten Values ist keine verlässliche Komponentenidentität. Prism behält den Code aus 52265382692 auch bei geändertem Manifest in M. Weder Arbeitsbaum-D noch die neue Auswahldatei beweisen, welche Binärdatei im Container lief.

[Archiv](Archiv.csv) enthält je historischem Export drei Zeilen. Ordnername nach Q4-G04- unter releases/gitops, darin bundle.receipt und je Rolle resources.yaml. OIDs und SHA256 aus den Originalbytes. phase1_path kennzeichnet an D nachgeprüfte Einträge von phase1/releases.csv. selection und argo gelten für die 306 D-Zeilen an D und die letzten drei zusätzlichen Zeilen an M. Die Auswahl von M ersetzt alle drei Argo-Pfade. Für jedes Manifest wurden group.path und SHA256 geprüft, für die sechs tatsächlich referenzierten Dateien zusätzlich Bytegleichheit mit selection/role. Die 102 historischen Bundles sind weder 102 unabhängige Ursachen noch 102 nachweislich rückspielbare Zustände. G04 betrifft Integrität, G05 die davon unabhängige Slotprüfung. Gemeinsame Ursachen U10 und U11 über Paketgrenzen verfolgen.

## Reproduktion

Node 24.24.0, Helm 3.22.2, js-yaml 4.3.3, yaml 2.9.1. In einer wegwerfbaren Kopie von D mit lokaler Git-Historie, Helm im PATH und aufgelösten Modulen. Alle Pfade ab Repositorywurzel. Keine echten Zugangsdaten.

```bash
node --test tests/verification/deployment/{gitops-continuous,gitops-release,gitops-buster-scope,gitops-adoption-shape,release-configuration,deployment-release,release-images,code-release}.test.mjs
node scripts/argocd-self-management.mjs --check
node scripts/generate-knip-config.mjs --check
node tests/verification/contracts/check-production-receipt-attestation.mjs
```

53 Fälle in den acht Dateien. Erstlauf 51 bestanden, ein fehlendes yaml-Paket und G09. Nach Bereitstellung des Lock-Pins beide betroffenen Testdateien nochmals ausgeführt (13/14). Zusammen 52 unterschiedliche Erfolge, G09 weiter rot. Kein zweiter kompletter Lauf. Zusätzlich gitops-health.test.mjs mit liblua5.4.so.0 via Python ctypes, LUA_BIN=python und LUA_ARGS mit dem lokalen Wrapper. Dieser setzt arg[1] auf den Lua-Pfad und bildet Lua 5.1 setfenv(f,e) auf debug.setupvalue(f,1,e) ab. Die unveränderten Testfälle und Anwendung bestanden lokal, keine Prüfung der Argo-Laufzeit. Der Attestierungstest bestand separat. Die beiden Generatorchecks waren sauber. G34 zusätzlich an M. G03 lokale D-Selbstprobe ist von der historischen Aussage in maintenance.md:569–574 zu unterscheiden. Der GitHub-Vergleich fd3bc48d gegen D enthält nur Auswahl- und Releasepfade, kein geändertes knip.json. Kein Nachweis aller historischen Chart- und OCI-Quellen.

**G08 Zusatzprobe.** In einem temporären Repository D committen, danach M als zweiten Commit. Mit den jeweiligen Produktdateien an beiden Spitzen folgenden Check aufrufen.

```bash
bundle=$(node -p "require('./gitops/production/selection.json').directory")
node scripts/gitops-continuous.mjs check "$bundle" https://github.com/datrab/kubeclaw.git "$(git rev-parse HEAD)"
```

Beide erfolgreich. Dann lokal node scripts/gitops-rollback.mjs https://github.com/datrab/kubeclaw.git previous ausführen. Plan wählt runtime-52357462678-1. Ausschliesslich die in rollback-runtime.yaml:56 genannte git-add-Liste lokal stagen. git diff --name-only zeigt genau releases/runtime-code.json. Nach lokalem Commit und Neulesen von bundle scheitert obiger Check mit GITOPS_SELECTED_RECEIPT_MISMATCH. Nach zusätzlichem lokalen Commit dieser einen Datei besteht derselbe Check. Bestätigt die Stagingursache an dieser Kombination. Frühere externe Verifikationsschritte, Workflow-Rechte, historischer Chartwechsel und tatsächlicher Sync sind separat zu prüfen. Rücknahme einer App-Auswahl stellt keine Datenbank wieder her. Kein automatischer Wechsel auf einen angeblich gesunden Vorgänger.

Die weiteren isolierten Funktionsaufrufe aus G01–05, G12 und G23 sind in [Proben](Proben.md) enthalten. G25 wurde an den M-Lesern gegen den kompletten M-Render geprüft. G29 verwendet nach node skills/common/plugins/openclaw-agent-observer/scripts/sync-contract.mjs die Konfiguration aus den Renderzeilen 526–537 als Objekt. Phase 1 Kapitel 8 wird damit für die Auswahl neu verankert. Ob Hooks aktiviert sind und Redis bestätigt, gehört zu Q5.

## Präzisierungen nach Gegenprüfung

- G12 K08 und K09 beschreiben den Generator. Dem gewählten GitOps-Deployment fehlt der RWOP-Mount.
- G15 K09 hat zusätzlich 60 Sekunden Timeout je kubectl-Aufruf und 8 MiB Ausgabebudget laut register-runtime-argo.mjs:29–30. Der initiale D-Stand hat runtimeAutoSync=true. Bei false bliebe der separate Konflikt der beiden Access-Apps.
- G23 K08 beschreibt allein die fehlende automatische Verlängerung. Urheber, Berechtigung und tatsächliche Genehmigung sind extern offen. Der Dateitest sperrt ab 05.11.2026. Er beweist keinen Ausfall aller Profile.
- G07 und G28 gehen als Dokumentationsabgleich an Q6. G28 verweist auf Dockerfile.nova:18,128–129,189,196,228. Der lokale Hashvergleich beweist keine Identität des im Image selbst gebauten shfmt.
