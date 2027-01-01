# Q4 · Rollen und Laufzeit

[16 Übergaben](R.json) mit K01–K12 in dieser Reihenfolge. Die fünf M-Prüfungen R08–R12 gelten nur für 09a8fe8d2d75a5148c74cba195b39fff7728d0c5. Alle übrigen gelten für D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Paket- und Objektangaben der Endpunkte stehen im JSON. M-added bedeutet neuer Pfad ohne D-Paket. Ergänzende Pfade über inventory.csv und bei M vorrangig phase2/main-delta.csv auflösen. AC-Q4-Rnn bezeichnet die lokale Gegenprobe. K-Aussagen betreffen den jeweiligen Teilvertrag. Ein PASS der Projektion lässt Betriebsfragen offen.

## Auswahl an D

Vorwärts über scripts/updates/materialize-release.mjs:20–50, releases/values, gitops/production/config.json und AX41 zum Render. Rückwärts von den Pod-Feldern und Umgebungslesern der in gitops/production/apps/applications.yaml:75,111,147 gewählten Ressourcen. Für Nova und Buster gelten unten Zeilen aus releases/gitops/runtime-52357462678-1/<Rolle>/resources.yaml. Für Prism entscheidet 52265382692-1. Aktuelle Prism-Renders sind Vergleichsdaten. Die Chart-Version 1.0.1 und appVersion 2026.12.17 in charts/kubeclaw/Chart.yaml:7–8 identifizieren keinen Imageinhalt.

| AC | Vergleich | Ergebnis und Grenze |
|---|---|---|
| R01 | my-values/nova-values.yaml:26 und buster-values.yaml:23 mit latest gegen materialisierte Digests | Nova mit abweichendem Tag behält 9977834d in allen fünf Image-Zeilen der Probe. Buster-Gateway hat 9027409f. Die Tags sind Entwicklungswerte. Der Release-Generator und der Helper prüfen unterschiedliche Grenzen. |
| R02–03 | Singleton und Token getrennt | Bei zwei Repliken stoppt nur Buster im getesteten Profil. Nova erzwingt dagegen automount=false auch mit gegenteiliger Eingabe. Zuerst D1 klären. |
| R04 | Gateway, Sidecar und Volumes | Nova:5854–5857 zeigt 16Gi Limit, 12Gi Anforderung. Buster:7111,7273–7277 zeigt 24Gi Limits, beim Sidecar 2Gi Anforderung. Rohes Helm mit zwei Values-Dateien belässt dort 8Gi. Der zusätzliche berechnete Parameter ist Teil der Auslieferung. |
| R05 | Registry-Rückweg | Aus ausgewähltem Buster-Deployment die Variable KUBECLAW_REGISTRY_CONFIG des buster-v2-runtime lesen und JSON.parse an registryClientConfig aus scripts/registry-client-config.mjs:98–105 übergeben. Laufzeitreferenz registry-local.kubeclaw.svc.cluster.local:5001, bei leerem endpoint Invalid URL. Weder dauerhafte Speicherung noch TLS durch den Labormodus belegt. |
| R06 und R15 | Shell und Startkompatibilität | Die AX41-Projektion ersetzt den Startbefehl. Die temporäre Umschreibung betrifft nur chown, die Token-Vorprüfung bleibt. docker/buster-runtime-entrypoint.sh:193–197 wählt im generierten buster-remote-plan-runtime.v1 nach Peer. Kein Image wurde gestartet. |

### Rollen und Gegenrichtung

R07, R13, R14 und R16 lassen sich am E2E-Einstieg tests/verification/e2e/run-v2-production-pipeline.mts trennen. Zeilen 47–52 priorisieren AGENT_ROLE vor AGENT_NAME vor nova. Eine vorhandene leere Variable wird nach trim abgelehnt. Zeilen 209–254 lesen für Nova das lokale Gateway und für Buster zwei Routen samt Adapterprüfung. Zeilen 373–395 ordnen Buster einem separaten Gateway mit terminalOnly zu. Forge und Echo teilen mit dem Architect den Nova-Endpunkt, agentId main, collectorMode und eine Controller-Sessionvorgabe aus Zeilen 104–123. Die Rollen unterscheiden sich in Zielen und Arbeitsverzeichnisbindung. Die vier Zuweisungen in Zeilen 296,301,309,343 übernehmen dieselbe Liste zulässiger Ziele aus 247–254. Das ist der geprüfte Harness, keine Vollständigkeitsbehauptung über externe Installationen.

Aus Nova:5733 den Wert von KUBECLAW_CAPABILITY_PROVIDERS mit tests/verification/e2e/provider-catalog.mjs:8–60 über parseCapabilityProviders und resolveProviderCapability lesen. runtime.dispatch ergibt für Buster agent-buster:18789, für Prism 127.0.0.1:28080, für Forge und Echo jeweils CAPABILITY_PROVIDER_NOT_FOUND. test.plan.execute ergibt für Buster 127.0.0.1:28891. Das Fehlen lokaler Rollen im Remote-Katalog ist erwartbar. Die ausgewählte Stage-Konfiguration bleibt massgeblich. Eine Deutung als fehlende Forge-/Echo-Funktion wäre falsch. my-values/nova-values.yaml:196–197,224–226 ist durch charts/kubeclaw/templates/configmap-workspace.yaml:1 deaktiviert. Der Adapter openclaw.ts:231–242 sendet thread=false. Separate Gateway-Schlüssel im Setup belegen keine getrennten Deployments. DELIVERY-ROLES-001 bleibt mit AC165-G offen.

R16 im Parser targetsFrom mit targets.forge und endpoint http://localhost:1234, tokenSecret test als symbolischem Namen, runtime subagent, model test, cwd und repositoryRoot /tmp, resultPathPrefix result. Nur agentId zwischen main, bad! und fehlend wechseln. Ergebnis main, codex, codex. Keine Session und kein Gateway-Aufruf. Die konkrete main-Controllerbindung würde beim Fallback am Präfix scheitern.

## Getrennter Vergleich M

R08–R12 wurden von der AX41-Auswahl und getrennt vom Leser für Job, DNS und Ressourcen zurückverfolgt. In releases/gitops/runtime-52406064124-1/buster/resources.yaml:7305–7314,7393–7394,7543–7552 stehen gleichzeitig Job-Image, alter Cgroup-Mount und ProxyGroup. Die Variable für die Host-Cgroup beweist keine Nutzung. Der Entrypoint setzt im Jobmodus den internen Pfad leer. Ein Wegfall des Host-Pools wäre vor Prüfung aller Verbraucher verfrüht.

**Q4-M-R09.** Nach angenommener Job-Erstellung ohne verwertbare Antwort geht die Kontrolle in runSuite nicht durch das spätere finally. Der Job wartet möglicherweise auf Eingabe. Die aktive Frist und TTL 120 Sekunden nach Ende sind getrennte Sicherungen. Ein weiterer Aufruf vergibt eine neue UUID. Daraus folgt kein Beleg für eine doppelte Suite. Bei bestätigter Erstellung kann ein gescheitertes delete eine früher gefangene Ergebnisursache verdecken. Q5 sollte vor Wiederholung Versuch, Job-UID, Pod, Import, Complete und erfolgte Löschung getrennt abgleichen. Der Teilnachweis zu PCR-BUSTER-ENGINE-004 reicht nicht für Quieszenz.

Bei R12 sind 1500m eine Rate, 900000 ms CPU ein Verbrauchsbudget. Die Messung im Worker bleibt erforderlich. Für PCR-BUSTER-ENGINE-001 bei kleinerem Auftragsbudget als Pod-Limit auch die gemessene Nutzung des Workers und die Weitergabe an den Runner prüfen. R10 und R11 verlangen beim Besitzerwechsel ein neues Lesen von Condition und DNS sowie öffentliche TLS-Identität. Kein Ready aus dem Helm-Hinweis in NOTES.txt:5 ableiten, siehe S4-A20-P006-F04.

## Reproduktion

Isolierte D-Kopie mit 3896 geprüften Git-Blob-IDs. Für M die 39 geänderten oder neuen Dateien über GitHub geladen und gegen blob_main abgeglichen. Helm 3.22.2, Node 24.24.0, Go 1.27.5. Nach anfänglich fehlendem ws die lokalen Pakete ws 8.23.2, js-yaml 4.3.3 und argparse 2.0.1 entsprechend dem Lock verwendet. Go nach Unterbrechung begrenzt neu ausgeführt. Keine Installation oder Anfrage an einen Cluster.

```bash
helm template agent-nova charts/kubeclaw -n kubeclaw -f releases/values/nova.yaml -f gitops/production/overlays/nova-ax41.yaml
arg=$(node scripts/buster-resource-overlay.mjs releases/values/buster.yaml gitops/production/overlays/buster-ax41.yaml)
helm template agent-buster charts/kubeclaw -n kubeclaw -f releases/values/buster.yaml -f gitops/production/overlays/buster-ax41.yaml --set-json "$arg"
node --test tests/verification/deployment/ax41-buster-overlay.test.mjs tests/verification/reliability/http-authority.test.mts
# Nur M
node --test tests/verification/reliability/playwright-job.test.mts
GOMAXPROCS=2 GOPROXY=off go test -p 1 -count=1 -v ./cmd/buster-namespace-controller
```

Der zweite Befehl erzeugt den Parameter. In der ursprünglichen Matrix ohne diesen Zusatz für beide Revisionen jeweils vier Rollen mit und ohne Overlay geprüft. Für prism-agent den Release-Namen agent-prism, für prism den Namen prism mit charts/prism verwenden. Ohne Overlay scheitern Buster an registry.endpoint und Prism an worker.native.nodeName, namespace und policyDigest. Nova und Prism-Agent rendern. Mit Overlay rendern alle vier. Kein Bytegleichheitsurteil über das gesamte GitOps-Bundle. Der Bestandstest führt den Buster-Render mit berechnetem Parameter aus. D 4/4, M 5/5, dazu M 3/3 Playwright und 76 bestandene Go-Tests auf oberster Ebene.

Zusatzproben jeweils einzeln mit --set. R01 image.tag=other oder image.digest=wrong. R02 replicaCount=2. R03 serviceAccount.automount=true. R13/R14 agentRole=forge bzw. echo bei Nova führt zum SPIFFE-Rollenfehler. R04 in lokaler Kopie der Release-Values extraVolumes um einen Eintrag mit name test-vol und emptyDir {} erweitern. Mit unverändertem Overlay fehlt er im Render. R06 nur die ersten sechs Zeilen per head -6 an sh mit synthetischem BUSTER_TRUSTED_PEER_SPIFFE_ID und leerem BUSTER_V2_TOKEN geben. Status 2, mit Dummywert 0. M ohne Broker bei aktivem Job stoppt. busterPlaywrightJob=false lässt Preview erhalten. busterPreviewEgress.enabled=false lässt Job-Image stehen.

## Entscheidungsgrenzen

Als Vorschlag für Phase 6 je Regel eine Quelle. Build-Pins über versions.json, freigegebene Imageidentitäten über das Receipt, Standortwerte über das ausgewählte Overlay, Rollenziele über den Stage-Vertrag. Generierte Values und Render bleiben überprüfbare Projektionen. DRY bei Volume-Listen, KISS bei gemeinsamen Helfern, YAGNI gegen zusätzliche Rollen-Deployments allein wegen vorhandener Schlüssel. SOLID trennt Auswahl, Ausführung und Wirkungskontrolle. Spec Driven Development verlangt vor einer Änderung einen negativen Test je unzulässiger Auswahl und einen positiven Rückweg. Betriebskosten mit und ohne Host-Pool, Preview-Repliken und Job-Startlatenz unter identischer Last vergleichen. Keine Lösch- oder Architekturgenehmigung.
