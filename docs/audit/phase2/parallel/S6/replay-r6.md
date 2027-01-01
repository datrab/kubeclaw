# S6 · Runde 6 · Übernahmegrenzen an D

Produkt ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. [A24](https://github.com/datrab/kubeclaw/blob/a09649f0bb7a7b241cfdf9aebb18ee832a473044/docs/audit/phase2/auftraege/A24.md) und [2.23.1](https://github.com/datrab/kubeclaw/blob/f5fa8ac18b980318d4815e17f649ef0a1da4c468/docs/audit/phase2/2.23.1.md). 37 offene P1 aus f3767543, davon A22-P134/K06 und A22-P138/K06 separat bei der Zentrale. Keine Übernahme von S8. Je Abschnitt gilt die genannte Gruppenprobe für alle Schlüssel, zusammen mit den verlinkten Original-ACs. Vorschläge vor zentralem Abgleich. Offene Nachweise sperren jeweils die angegebene Übernahme. Keine Live-Freigabe.

32 Pakete, 317 Dateien. Aus dem zentralen inventory.csv an f5fa8ac1 nach Paket ausgewählt, an D geladen, je Datei SHA-1 über Git-Blob mit Längenpräfix geprüft und Modus aus dem Inventar gesetzt. Keine Ausführung auf Nova. Prüfer A bearbeitet HOST, B POOLTEST und STREAM, Hauptagent BUILD, PG und LAB. Die isolierte Shell fiel nach den ersten Proben aus (Transportabbruch, Wiederverbindung nach 45 s gescheitert, Umgebung offline). GitHub und Quellprüfung blieben verfügbar. Auf einer frischen Instanz wurden die benötigten Teilauszüge erneut hergestellt. Unabgeschlossene Proben gelten nicht als Produktfehler.

## BUILD

Node 24.24.0, Git-Objektprüfung mit Python 3. Quellvergleich mit AC-012-A und [R4-N02](node-r4.md). Reproduktion mit grep -nE 'previousGate|maxConcurrency|maxTechnicalRetries|timeoutMs' skills/nova/project/compiler.ts und grep -nE 'parallel|dependencyTests|maxConcurrency' tests/verification/e2e/run-v2-production-pipeline.mts. Q004 bleibt der Bezug.

### A09-P012/K09 · D5 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/6ede772287310bad80f344f4cd357c08f2a55432/docs/audit/phase2/parallel/S1/A09-P012.md#L49) · AC-R6-A09-P012-K09

Voraussetzung — Vergleichbare Versuchsdaten und Budget

Abnahme — Gleich geformte Runs mit zwei unabhängigen und einem abhängigen Modul vergleichen, identische Revision, null Konflikte und Queuezeit, Retries und Spitzen-RSS im vereinbarten Budget.

Für a und b unabhängig, c nach b ergibt die in R4 in beiden Eingabefolgen gemessene Ordnung a,b,c an D dennoch die zusätzliche Kante test-a → Implementierung b. compiler.ts:62–67,171–190 übergibt immer das vorige Testgate und begrenzt zusätzlich auf einen Slot, 1 800 000 ms pro Versuch und einen technischen Retry. Ein höheres Slotlimit allein gibt b nicht frei. Der E2E-Pfad Z.186–192,594–604,740 wechselt Vorgänger und Limit zusammen und bindet HTTP an eine feste Topologie. Kein gleichartiges Vergleichspaar. In den zugeordneten Belegen fehlen Versuchspaare mit Queue, RSS und gemeinsam akzeptierten Schwellen. Ein Compiler-Mikrobenchmark misst weder Warteschlange noch Publikationskonflikte. Keine Lastprobe. D5 kann Revision und ausschliessliche Veröffentlichung bereits getrennt spezifizieren. Bis zur Messung keine Leistungszusage oder Übernahme der künstlichen Kante als Fachregel. Vor Wahl des Ausführungsmodells Grenzwerte festlegen, freigegebene Versuchsdaten gleicher Basis und Ressourcen für seriell und überlappend über Run, Attempt und Head paaren, Start minus Einreihung, Spitzen-RSS, Wiederholungen und Schreibkonflikte einschliesslich Wiederanlauf vergleichen.

## POOLTEST

AC-R6-POOL · D, Linux x86_64 6.18.64, UID/GID 1000, Node 24.24.0, npm 11.21.3 und GCC 14.2.0. I = skills/common/plugin-runtime/foundation/isolation, W = skills/worker/core/worker, B = skills/buster/engine/test-gates, T = tests/verification/contracts, R = tests/verification/reliability. /proc/self/cgroup zeigt 0::/, readFileSync auf /sys/fs/cgroup/cgroup.controllers und /proc/self/task/<eigene PID>/children jeweils ENOENT. /usr/bin/flock und /lib64 vorhanden. npm run plugin-system:sandbox:build (package.json Z151, scripts/build-plugin-sandbox.mjs Z5–25) erzeugt Binärdatei. I/plugin-sandbox 536870912 10 128 --read-root /usr /usr/bin/true stoppt mit Exit 70, open task children: No such file or directory (I/sandbox.c Z361–368), vor der Nutzlast. Kein Kernelersatz per Verzeichnis. Zusatzproben per node --input-type=module mit Direktimport aus D. Für alle Fälle erst bei Übernahme der nativen Ausführung auf isoliertem Linux mit lesbarer task/children-Sicht wiederholen. Für Gruppen getrennte leere delegierte Teilbäume mit cpu, memory, pids und cgroup.kill, kontrollierte Supervisor- und Testidentitäten sowie D-Workspace samt npm ci, Launcher und Sandbox verwenden. Keine pauschale Hostfreigabe.

### A04-P012/K08 · D2 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/f6d23355d29ab25e81c73f79fc5f1cec8154072d/docs/audit/phase2/parallel/S1/A04-P012.md) · AC-R6-A04-P012-K08

Voraussetzung — Eigener Linux-Testworker mit delegierter cgroup v2, procfs und erlaubten Signalen · Native Prozessgruppen, Ressourcen und beide Aufrufpfade

Abnahme — Im eigenen delegierten Pool liegt das Kind vor Arbeitsbeginn in der zugewiesenen Gruppe, ohne Zuweisung starten null Operationen

AC412-C → AC-R6-POOL-04. I/runner.ts Z29–46 und I/cgroup.ts Z18–35. invokeIsolated mit absolutem I als packageRoot, I/child.mjs als modulePath, execute/stage, argument {}, context.contract.lease.limits.memoryBytes 134217728. Ohne cgroupRoot ISOLATION_CGROUP_REQUIRED, mit absolutem normalem Arbeitsverzeichnis ISOLATION_CGROUP_ROOT_INVALID vor spawn. Kein positiver Eintritt. D2 im isolierten Worker beide Aufrufpfade und node T/check-plugin-system-v2-isolation-kernel.mjs ROOT UID GID ausführen. Erste Nutzlast muss eigene Mitgliedschaft bestätigen, verweigerte Zuweisung null Operationen. Bis dahin keine fremden Plugins im Controller.

### A05-P005/K06 · D1 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A05-P005.md) · AC-R6-A05-P005-K06

Voraussetzung — Eigener Linux-Testworker mit delegierter cgroup v2, procfs und erlaubten Signalen · Worker-Image, NRI und delegierte Kernelressourcen

Abnahme — Nach Unterbrechung zwischen Reservierung, Spawn und Archiv genau ein Besitzer, keine parallele Wirkung, Abschluss erst nach leerer Gruppe

AC-A05-P005-R2 → AC-R6-POOL-05a. W/native-resource-scope.ts Z15–28,105–118,151–169. NativeWorkerResourceScope.create mit absolutem normalem Testverzeichnis und {memoryBytes:268435456,tasks:2048} meldet WORKER_NATIVE_ROOT_INVALID. Kein Abbruch während echter Bindung messbar. Vor Übernahme KUBECLAW_WORKER_TEST_CGROUP_ROOT=ROOT npm run verify:worker-core:native-scope und zusätzliche Neustarts nach Reservierung, vor/nach Spawn und vor Archivierung mit derselben Versuchs-ID. Genau ein Besitzer, keine parallele Wirkung, finale Zähler und leere Gruppe vor Abschluss verlangen. D1 bei unklarem Besitz sperren und vor Retry abgleichen.

### A05-P005/K08 · D2 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A05-P005.md) · AC-R6-A05-P005-K08

Voraussetzung — Eigener Linux-Testworker mit delegierter cgroup v2, procfs und erlaubten Signalen · Worker-Image, NRI und delegierte Kernelressourcen

Abnahme — Passende Testidentität startet genau einen Prozess, abweichende Zuordnung keinen, Endzähler und Beleg betreffen denselben Versuch

AC-A05-P005-R2 → AC-R6-POOL-05b. cc -O2 -o worker-test W/native-worker-launcher.c, ./worker-test "$PWD" 1000 1000 /usr/bin/touch "$PWD/marker". Exit 125 WORKER_NATIVE_SUPERVISOR_IDENTITY_REQUIRED, Marker fehlt. Z46–83 verlangt Supervisor vor Eltern-, Scope- und ID-Prüfung, Gruppenbeitritt vor execv. Somit keine Aussage über spätere Entscheidungen. D2 nur bei Weiterverwendung im passenden Worker-Image mit NRI und Poolbindung gültige sowie abweichende Identität vergleichen. Genau ein bzw. kein Start und identische Versuchszuordnung von Endzählern und Beleg verlangen. Bis dahin keine Isolation durch den Launcher zusagen.

### A12-P004/K08 · D2 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/70d0292ab559fee5caa272f1f247af32a0a8b79f/docs/audit/phase2/parallel/S5/A12-P004.md#L24) · AC-R6-A12-P004-K08

Voraussetzung — Dedizierter Linux-Testworker mit delegierter cgroup und getrennten IDs

Abnahme — Zwei isolierte Testjobs und eine verweigerte Identität auswerten, getrennte Zuordnung und null Prozess- oder Verzeichnisreste verlangen.

AC04-A → AC-R6-POOL-12. B/browser-cgroup-readiness.ts Z9–44. browserCgroupDiagnostic(undefined) und mit absolutem Arbeitsverzeichnis liefern controlsAvailable=false und BROWSER_PLAYWRIGHT_CGROUP_UNAVAILABLE. Eine Bereitschaftsdiagnose prüft weder Jobtrennung noch Bereinigung. D2 erst bei Browserübernahme zwei gleichzeitige Testjobs im D-Image mit getrennten IDs und Markern plus verweigerte Identität starten. Je Job eigene Mitgliedschaft, kein Fremdzugriff, kein Start bei Ablehnung und nach Abbruch sowie Wiederaufnahme null PID- oder Verzeichnisreste fordern. Bis dahin keine gemeinsame Browserausführung.

### A22-P085/K08 · D2 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/081221d5c65bd3fcc224befcdd786eb80dbe2ebf/docs/audit/phase2/parallel/T01/A22-P085.md#L70) · AC-R6-A22-P085-K08

Voraussetzung — Dedizierter Linux-Runner mit task/children, Sandbox und D-Lesewurzeln

Abnahme — Originalprobe mit zugelassenem Start, verweigerten Operationen, korrekten Fehlercodes und ohne späte Marker abschliessen.

AC-085-3/4 → AC-R6-POOL-85. T/check-pipeline-direct-command-provider.mts Z7–40,46–98, B/direct-command-runtime.ts Z88–105,124–140. Der konfigurierte Launcher scheitert bereits mit true. Kein Beleg für erfolgreiche Argumentübergabe oder eine fachliche Verweigerung. D2 nach erfolgreicher Vorprobe node T/check-pipeline-direct-command-provider.mts mit D-Lesewurzeln ausführen. Positiven Start, getrennte Ausgaben, verweigerten Netzwerk- und Dateizugriff, COMMAND_TIMEOUT, COMMAND_OUTPUT_LIMIT_EXCEEDED und ADAPTER_CANCELLED sowie ausbleibende späte Marker prüfen. Freie Kommandos bis dahin aussetzen.

### A22-P147/K08 · D2 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/d5787f9e0c68b21fc429387b3103a07d8821136a/docs/audit/phase2/parallel/T02/A22-P147.md#L47) · AC-R6-A22-P147-K08

Voraussetzung — Delegierte cgroup v2, Pooldatei und Launcher

Abnahme — Delegierten Scope mit gültiger Identität aufnehmen, unerlaubte Zuordnung ablehnen und leeren Endzustand belegen.

AC-147-B → AC-R6-POOL-147. R/worker-native-scope-live.mts Z19–21,53–91,95–142. Kein echter Root, normaler Pfad durch W/native-resource-scope.ts Z15–28 abgewiesen, Launcher scheitert bereits an der Supervisorrolle (05b). D2 mit Pooldatei, Node-Identität und kompiliertem Launcher KUBECLAW_WORKER_TEST_CGROUP_ROOT=ROOT npm run verify:worker-core:native-scope (package.json Z131). Getrennte CPU-Zähler, UID/GID 1000, übereinstimmende Mitgliedschaft, Ablehnung von Replay und Fehlzuordnung sowie populated=false und dauerhaftes disposed prüfen. Keine gemeinsame Hostnutzung ableiten.

### A22-P093/K08 · D2 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/f923f8f5bb9f098f8ae95c079f60ced4de0be19d/docs/audit/phase2/parallel/T08/A22-P093.md#L42) · AC-R6-A22-P093-K08

Voraussetzung — Delegierter Kernel-Scope und vollständige Sandbox

Abnahme — Gate und isolation-kernel mit getrennten IDs, erlaubter Arbeit, dokumentierten Verweigerungen und null Restprozessen.

AC-93-0 → AC-R6-POOL-93. node T/check-plugin-system-v2-isolation-kernel.mjs ohne Argumente meldet blocked, Exit 2. Z12–21 nennt gleichzeitig fehlende proc-Kindsicht, fehlenden delegierten Root und notwendige Root-Rolle mit expliziten positiven IDs. Keine Wirkung der Abbruchfälle Z34–70 gemessen. D2 auf Wegwerfworker KUBECLAW_TEST_CGROUP_ROOT=ROOT npm run verify:plugin-system-v2 (package.json Z161, T08-A22-P093-F01 beachten) und Kernelprobe separat mit ROOT UID GID. Erlaubte Arbeit, definierte Ablehnungen und keine Restprozesse nach Timeout, Cancel oder Elternverlust belegen. Rollen bis dahin trennen.

### A22-P094/K08 · D2 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/f923f8f5bb9f098f8ae95c079f60ced4de0be19d/docs/audit/phase2/parallel/T08/A22-P094.md#L48) · AC-R6-A22-P094-K08

Voraussetzung — D-Launcher mit lesbarer Kindprozesssicht

Abnahme — provider-semantics-remediation mit null Kontakten bei Ablehnung und einem erlaubten Loopback-Aufruf, Ursachen getrennt.

AC-94-A → AC-R6-POOL-94. T/check-provider-semantics-remediation.mts Z10–18,32–40,50–65. Der Test zählt Kontakte, enthält nur fehlende Eingabe und zwei verweigerte Ziele. Der Launcherabbruch belegt keine Zielentscheidung. D2 vor Wiederverwendung node T/check-provider-semantics-remediation.mts nach erfolgreicher Sandboxprobe. Fehlende Referenz muss failed sein, api-flow und openapi je errored mit HTTP_REQUEST_ORIGIN_DENIED, jeweils null Kontakte. Zusätzlich in getrennter Testkopie einen gültigen Flow mit url: origin und Pfad / ausführen, genau eine bestätigte Loopback-Anfrage verlangen. Manifest bis dahin nicht als Laufzeitfreigabe werten.

## HOST

AC R6-H je Schlüssel, Primärberichte in source. Linux x86_64, Node 24.24.0, npm 11.21.3. Workspace-Links und sechs SHA512-geprüfte Tarballs aus package-lock.json (Ajv 8.20.0, ajv-formats 3.0.1, fast-uri 3.1.9, fast-deep-equal 3.1.3, json-schema-traverse 1.0.0, require-from-string 2.0.2). Fehlende Schema- und Importdateien aus D ergänzt. versions.json NODE_BASE als node-v26.15.0-linux-x64.tar.xz von nodejs.org gegen SHASUMS256.txt geprüft, ./node -v v26.15.0. /usr/bin/go kein Go-Compiler, go1.27.5.linux-amd64.tar.gz von go.dev gegen versions.json GO_SHA256_AMD64 geprüft, go version go1.27.5 linux/amd64. Keine Imagegleichheit. Erster Executor bei Anforderung der HTTP-Probe offline, Start unbekannt. Für die Wiederaufnahme Node-Pin und Integritäten auf frischem Executor erneut geprüft. Temporäre Prüfhüllen wie nachstehend, keine Originalskripte im Repo.

AC R6-H16 (A16-P001 und P002). ./node recv.mjs startet Loopback-HTTP auf Zufallsport. Pro Aufruf eigener ./node send.mjs mit activate aus skills/common/plugins/operator-messaging/src/adapter.ts, FileDurableRecordStore, echter flock, lokalem Fence und Testports für secrets.read und HTTP via fetch (3 s). Zwei Konfigurationen a/b mit eigenem Speicher und Ziel je Rolle. Run R, Stage S, deliveryId d-<Rolle>, je Versuch n neue IDs A<n> und k-<n>. operator.request publish, JSON type=test,message=1234 (32 Bytes, Grenze 32). GET /<Rolle>/status mit ID und SHA-256 des Bodys, POST erzeugt exklusiv gespeicherten Digest (wx, flush) und trennt Verbindung vor Antwort. Empfänger prüft Signatur und ID, GET liefert kubeclaw.operator-delivery.v1 mit Status absent oder accepted und messageId m-<Rolle>, bei bestehendem Eintrag nur nach vollständigem Digestvergleich. Je Rolle Fremdziel, Original, Wiederöffnung, Replay, 1235 und 12345. 12 Prozesse, zwei Empfängereffekte. Log je ID GET absent, POST, GET accepted mit Digestpräfix 379679e5, sonst kein HTTP. Je Speicher request.v2, failure.v1 possible und receipt.v1 accepted mit passender messageId. Kein Gateway, keine Registry und kein Observer.

### A07-P005/K08 · D1 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/5c12855cb83d7eb8deb21928759ca6fecb450de5/docs/audit/phase2/parallel/S5/A07-P005.md) · AC-R6-A07-P005-K08

Voraussetzung — Gepinnter Dienst oder Host mit synthetischen Rollen und eigenem Empfänger · Dateijournal, Sperren, Wiederanlauf und Last

Abnahme — Im Originaljournal genau eine zusätzliche Reparatur bei identischer Freigabe, null bei falschem Aussteller oder veraltetem Ledger, auch nach Neustart

BLOCKED · AC-A07-P005-T, skills/nova/core/lifecycle/{repair-authorization.ts:16–30,repair-budget.ts:27–56,86–95}. ./node repair.mjs auf 26.15.0. a mit fix:1, maximumOrchestratorOrders=1 und einem fix im Ledger, b fordert request_fix→a, Generation 1, R. pendingRepair, authorizedRepair mit gültigem Digest, Wait w und Aussteller x. Fremdes y ergibt REPAIR_AUTHORIZATION_ISSUER_INVALID. recordRepairOrder zweimal mit gleicher Freigabe ergibt Ledgerlänge 2 und 2, erneute Freigabe am alten Digest REPAIR_AUTHORIZATION_STALE. Speicherlogik als Regression nützlich. Mit Originalhost und FileJournal über Neustart je Ablehnung null und positiv genau eine Zusatzbuchung nachweisen. D1 bis dahin keine automatische Budgeterhöhung.

### A08-P003/K08 · D2 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/ffc289ed17b278959d7561546c7660ed1b345b5a/docs/audit/phase2/parallel/S3/A08-P003.md) · AC-R6-A08-P003-K08

Voraussetzung — Gepinnter Dienst oder Host mit synthetischen Rollen und eigenem Empfänger · Parallele Ausführung und echte Adapterbindung

Abnahme — Auf dem Pin führt eine gültige Anfrage zu einem POST mit vorangehendem Wait, ein fremdes Ziel oder ein falscher Issuer zu null weiteren POSTs

BLOCKED · AC8-C, skills/nova/core/execution/stage-executor.ts:54–147 und skills/nova/plugins/human-approval/tests/live-function.test.ts:195–230. Test verlangt gespeicherten Wait beim Empfang, einen POST, abweichenden Issuer ohne Zuwachs. Fremdziel zusätzlich nötig. Reproduktion im Plugin nach skills/common/plugin-runtime/foundation/registry/import-audit.ts:35–62 mit absolutem D-Pfad CHILD zu import-audit-child.mjs. env -i PATH="$PATH" "$NODE" --permission '--allow-fs-read=*' "$CHILD" "$PWD/src/stage.ts" execute. Node 26.15.0 bricht an CHILD:97 über Webstorage-Warnung mit REGISTRY_IMPORT_SIDE_EFFECT:process.nextTick vor dem Stageimport ab, 24.24.0 meldet REGISTRY_IMPORT_AUDIT_OK:execute. Bestätigt AC8-C, kein Beleg unerlaubter Stagewirkung. R6-H16 umgeht Registrierung. Mit D-Registry und Node 26.15.0 im Plugin node tests/live-function.test.ts plus abweichendes Operatorziel ausführen, Wait vor einzigem POST, beide Ablehnungen ohne Folgewirkung. D2 kein Versand allein aus aufgelöstem Grant.

### A16-P001/K08 · D2 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/abf09c0b102d916625615de3218240e937e4a622/docs/audit/phase2/parallel/S1/A16-P001.md) · AC-R6-A16-P001-K08

Voraussetzung — Gepinnter Dienst oder Host mit synthetischen Rollen und eigenem Empfänger · Operator, HTTP, Quittierung und Rollenidentitäten

Abnahme — Mit zwei echten Testrollen dieselbe Zielmatrix am Adapter prüfen, genau eine erlaubte Zustellung und null Zustellungen an gesperrte Ziele

BLOCKED · AC16-A/B, operator-messaging/src/{config.ts:51–107,adapter.ts:78–95}. R6-H16 je Rolle fremdes Ziel OPERATOR_TARGET_DENIED, 33 Bytes OPERATOR_PAYLOAD_SIZE_EXCEEDED, ein erlaubter Effekt bei 32. Zwei Konfigurationen ersetzen keine wirksamen Rollen. Mit zwei getrennten Registry-Identitäten dieselbe Matrix wiederholen, je erlaubtem Ziel eine Zustellung, fremd und Übergrösse null. D2 keine implizite Rollenfreigabe.

### A16-P002/K06 · D1 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/2413b7b038779f887be45f10b7e7133c0721adc8/docs/audit/phase2/parallel/S3/A16-P002.md) · AC-R6-A16-P002-K06

Voraussetzung — Gepinnter Dienst oder Host mit synthetischen Rollen und eigenem Empfänger · Operator, HTTP, Quittierung und Rollenidentitäten

Abnahme — Observer nach Senden vor Empfang der Antwort neu öffnen, kein zweiter POST ohne Statusabgleich und kein erledigter Checkpoint bei unklarer Wirkung

BLOCKED · AC16-L, operator-messaging/src/{delivery-records.ts:31–58,77–84,adapter.ts:39–63}. R6-H16 neuer Prozess mit GET vor erneutem Versand, kein zweiter POST. Kontrollierter Antwortverlust mit geschriebenem Fehler ist kein Absturz des Observers. Echten Observer vor Antwort stoppen, mit identischem Checkpoint neu starten. Kein erneuter POST ohne Abgleich, bei unklarem Status kein Abschluss. D1 ungeklärt dauerhaft behalten.

### A16-P002/K11 · D1 · PASS

[Original und AC](https://github.com/datrab/kubeclaw/blob/2413b7b038779f887be45f10b7e7133c0721adc8/docs/audit/phase2/parallel/S3/A16-P002.md) · AC-R6-A16-P002-K11

Voraussetzung — Gepinnter Dienst oder Host mit synthetischen Rollen und eigenem Empfänger · Operator, HTTP, Quittierung und Rollenidentitäten

Abnahme — Unabhängiger Testempfänger zählt genau eine Wirkung pro ID, Statusabfrage liefert denselben Digest, geänderte Nutzlast wird abgewiesen

PASS · AC16-L, operator-messaging/src/{receiver.ts:4–20,delivery-records.ts:31–46,adapter.ts:51–61}. R6-H16 erfüllt das lokale JSON-Empfängerkriterium für beide IDs. Je eine externe Wirkung trotz fetch failed, Status mit identischem Digest, Quittung und Replay in getrennten Prozessen bestätigt, Änderung auf 1235 mit DURABLE_RECORD_IDEMPOTENCY_CONFLICT ohne weiteren Empfang abgewiesen. D1 Statusabgleich und Empfängerdeduplizierung als Vertrag übernehmen. Keine Übertragung auf Discord, gleichzeitige Zustellungen oder Live-Betrieb.

### A16-P004/K08 · D2 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/9a3c3157d0cb6c9d21c17f1288b5045972fdecd5/docs/audit/phase2/parallel/S5/A16-P004.md) · AC-R6-A16-P004-K08

Voraussetzung — Gepinnter Dienst oder Host mit synthetischen Rollen und eigenem Empfänger · Operator, HTTP, Quittierung und Rollenidentitäten

Abnahme — Je zwei Rollen und Ziele über das Gateway, je erlaubtem Fall eine Quittung mit Run und Versuch, sonst keine Wirkung

BLOCKED · AC-A16-P004-B, skills/common/plugins/runtime-dispatch/src/{dispatch-adapter.ts:20–35,openclaw-adapter.ts:1–24}. Zielmap vor dispatch, keine wirksame Modelltrennung am gemeinsamen main belegt. Gateway-Doppel aus S5 reicht nicht. Mit autorisiertem isoliertem Gateway zwei Rollen × zwei Ziele vergleichen, je zulässigem Paar eine Quittung mit Run und Versuch, sonst keine Wirkung. D2 gemeinsame Identität nicht als Rollennachweis verwenden.

### A09-P006/K06 · D1 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/6ede772287310bad80f344f4cd357c08f2a55432/docs/audit/phase2/parallel/S1/A09-P006.md#L39) · AC-R6-A09-P006-K06

Voraussetzung — Persistenter Zustand und quittierender Testcontroller

Abnahme — Vor POST und nach verlorener Antwort abbrechen, je Fall ein eindeutiger Endentscheid, höchstens eine Wirkung und identisches Replay

BLOCKED · AC-006-C/G, skills/nova/plugins/demo-handoff/tests/controller-client.test.mts:11–33, handoff.test.mts:23–37,73–108. node --test skills/nova/plugins/demo-handoff/tests/controller-client.test.mts unter 24.24.0 nach Schema-Nachlieferung 1/1. TLS-Loopback mit temporärem Zertifikat, {} → received, hängender Body <1500 ms beendet, zu grosse Antwort abgelehnt, 16385 Byte Eingabe bzw. lokale Zugangsdaten und FIFO ohne weitere HTTP-Aufrufe. Kein Ready-CAS. Mit Go-Pin, Originalfristen, kompletter Registry und eigenem persistentem Controller handoff.test.mts ausführen und zusätzlich nach Intent vor POST sowie nach Wirkung vor Antwort unterbrechen. Je ein Endentscheid, maximal eine Wirkung und Replay mit identischer Quittung. D1 ungeklärt anzeigen, kein erneuter Versand oder Ready aus Transporterfolg.

### A09-P012/K08 · D2 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/6ede772287310bad80f344f4cd357c08f2a55432/docs/audit/phase2/parallel/S1/A09-P012.md#L48) · AC-R6-A09-P012-K08

Voraussetzung — Zwei Testrepos mit abgestuften Rechten

Abnahme — Identisches Projekt gegen zwei Testrepos prüfen, ein erlaubtes Ziel und null Änderungen am gesperrten

BLOCKED · AC-012-C, skills/nova/project/{legacy-import.ts:44–68,source.ts:42–65}. Lokale Pfadbindung und Übergabe an source-preflight im Code, lokale 1:1-Fixture laut S1 belegt keinen Grant. Zwei unterschiedlich autorisierte Testrepos mit identischem api/ui-Projekt und gleichem Import verwenden, Vorher/Nachher-Refs und Rollenentscheid vergleichen. Ein erlaubtes Ziel, null fremde Änderungen. D2 bis dahin nur lokale Konvertierung, keine Schreibfreigabe aus Pfadprüfung.

### A13-P014/K08 · D2 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/bf0e4133d475ce489a50d3bdbc5d6a6a62b0b92c/docs/audit/phase2/parallel/S1/A13-P014.md#L29) · AC-R6-A13-P014-K08

Voraussetzung — Bereinigte autorisierte Freigabebelege

Abnahme — Für denselben Testlauf zwei freigegebene Brokerprotokolle vergleichen, erlaubte Übergabe einmal und abgewiesene ohne Ausführung belegen.

BLOCKED · AC14-E, skills/buster/plugins/security-providers/src/{headers.js:102–103,kubernetes-runtime.js:39–55}. URL bzw. Namespace geht an context.invoke. Lokale Schemaabwehr und R6-H15 mit Testantwort belegen keine Brokerentscheidung. Bereinigte, autorisierte Brokerprotokolle desselben Testlaufs für erlaubtes und fremdes Ziel mit Empfängerzahl vergleichen. Genau eine erlaubte Übergabe, keine Ausführung nach Ablehnung. D2 Providerkonfiguration nicht zur Autorität machen.

### A13-P015/K06 · D5 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/6ff4cb682edd64000f4a19dc739c0c8ad279aef7/docs/audit/phase2/parallel/S3/A13-P015.md#L39) · AC-R6-A13-P015-K06

Voraussetzung — Synthetische Beobachtungen und persistente Lease

Abnahme — Zwei versionierte Beobachtungen derselben Lease zuordnen, ursprünglichen Digest behalten und Abweichung explizit melden.

BLOCKED · AC R6-H15, skills/buster/plugins/security-providers/src/kubernetes-runtime.js:5–23,39–56. ./node lease.mjs 1 und 2 unter 26.15.0. Wie AC-A13-P015-B mit kind: List und items: [] je LF, Lease l, Namespace n, Image i, identischem Manifestdigest, strict-v1 und leeren findings. Synthetische Antwort observedAt 2027-01-01T00:00:01Z bzw. 02Z und resultDigest SHA256 der Ziffer 1 bzw. 2. Je Prozess counts.passed=1 und zurückgegebener Digest 6b86b273… bzw. d4735e3a… ohne Vergleich. Kein Produktfehler aus isoliertem Mapper ableitbar. Mit persistenter Originallease wiederöffnen, ersten Digest erhalten und Wechsel ausdrücklich melden. D5 keine Gleichsetzung erneuter Messung mit Replay.

### A21-P002/K08 · D6 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/364b4e2bb2b27bf2378822f3a2f43e9fc5286e90/docs/audit/phase2/parallel/S5/A21-P002.md#L39) · AC-R6-A21-P002-K08

Voraussetzung — Installationsrechte und erfolgreicher Tokenbeleg

Abnahme — Bereinigte Belege einer erfolgreichen Tokenstufe im erlaubten Repo und abgelehnter Fremdfreigabe prüfen, null Freigaben ausserhalb des Ziels

BLOCKED · AC02-C/Q038, .github/workflows/dependency-updates.yaml:25–50. Vorprüfung der Konfiguration, owner und repositories begrenzen den Antrag, kein erfolgreicher Ausstellungsbeleg im Ausgangsbericht. Kein CI-Start. D6 vor Übernahme bereinigte Installationsrechte und Entscheide für eigenes und fremdes Repo derselben App vergleichen. Erfolgreiche Zielstufe und null Fremdfreigaben verlangen, bis dahin Automation ohne Freigabe belassen.

### A22-P109/K08 · D2 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/4fef00199b56ab32badad0f0a42955b65611849e/docs/audit/phase2/parallel/T06/A22-P109.md#L45) · AC-R6-A22-P109-K08

Voraussetzung — Bereinigte Testrollen- und Empfängerprotokolle

Abnahme — Erlaubtes und verweigertes Ziel mit identischer Eingabe, nur ein autorisierter Start und korrelierter Beleg.

BLOCKED · AC109-A, tests/verification/e2e/nova-http-production-preflight.mts:109–148. Positivpfad prüft Job-ID, Decision-Digest, Namespace und HTTP-Status. Kein verweigerter Gegenlauf daraus ableitbar. Keine Ops-Ausführung. D2 vor Übernahme autorisierte Testrollen- und Empfängerprotokolle für gleiche Eingabe mit erlaubtem und gesperrtem Ziel über Job-ID und Digest abgleichen, genau ein berechtigter Start. Keine Betriebsberechtigung aus erfolgreicher Graphprüfung.

## STREAM

AC-R6-STREAM · Node 24.24.0, npm 11.21.3, D. C = contracts/agent-observability/v1, O = skills/common/plugins/openclaw-agent-observer. node C/tests/validation.test.ts meldet ok. In O npm ci --offline --ignore-scripts --workspaces=false --no-audit --no-fund (3 Pakete), node scripts/sync-contract.mjs, node tests/live-function.test.ts (ok), node --test tests/remediation.test.ts (6/6). Erster Build in Teilkopie ohne tsconfig.base.json gescheitert, nach Ergänzung aus D mit node scripts/build.mjs --tsc node_modules/typescript/bin/tsc (6.0.3) dist/index.js erzeugt. Zusatzprobe in O per node mit tests/live-function.test.ts Z1–42,50–73 als Aufbau, Import dist/index.js statt src/index.ts. Nacheinander healthy.handleHook(hook,event,{}) und await healthy.flush() für session_start {sessionKey:'s'}, session_start {sessionKey:'t',prompt:A}, llm_input {prompt:B}, A und B verschiedene synthetische Strings. Je XADD Schlüssel und JSON des letzten Arguments sowie healthy.getStatus() auf Marker geprüft, danach healthy.stop(). Erst Aufzeichnungsclient. Nach Executor-Neustart D-Kopie erneut per Inventar geprüft, Offline-CI ENOTCACHED, npm ci ohne --offline erfolgreich. Redis 7.4.2 aus https://download.redis.io/releases/redis-7.4.2.tar.gz (SHA256 4ddebbf09061cbb589011786febdb34f29767dd7f89dbe712d2b68e808af6a1f), make -j4 MALLOC=libc OPTIMIZATION=-O1 BUILD_TLS=no redis-server redis-cli. Vergleichsversion, kein Beleg für das Bitnami-Image aus versions.json Z130–132. ioredis@6.1.1 gemäss versions.json Z325–326 per npm install --ignore-scripts in temporärem Präfix. Zweite Probe per NODE_PATH=<Präfix>/node_modules node mit denselben Hooks, je Runde neue Marker, echtem Default-Client statt redisClientFactory, leeres env, Loopback, eigener Redis-Port, Writer mit XADD, INFO und PING, kennwortgeschützte Testkonten, Redis --appendonly yes --appendfsync always --aclfile <Testregeln>. XRANGE - + jeweils über eigene Verbindungen. Bei 1500 ms Befehlsfrist und einem Control-Versuch im Kaltstart zweimal 0/3 geschrieben (zweiter Lauf mit Warnung Stream isn't writeable, Offline-Queue deaktiviert). O/src/redis-writer.ts Z25–41,192–222 erstellt den Client bei Bedarf und wiederholt nur control. Mit bis zu drei Control-Versuchen und 100 ms Basis und Maximum 3/3, nach vollständigem Redis- und Observer-Neustart nochmals 3/3. Keine Zusage für zuerst eintreffende Payloads.

### A03-P003/K08 · D4 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/35172db571da0169b6f9589049a714d4d71be6e7/docs/audit/phase2/parallel/S1/A03-P003.md) · AC-R6-A03-P003-K08

Voraussetzung — Isoliertes Redis mit zwei synthetischen Leserprofilen und getrennten Streams · Ereignislast, Queue und getrennte Leser mit Testrollen

Abnahme — Zwei synthetische Leser erhalten je Stream nur die freigegebenen Felder, null private Treffer im eingeschränkten Profil

AC33-B/D → AC-R6-STREAM-03. C/src/routing.ts Z15–31 trennt nach Typ. O/src/hook-normalizers.ts Z139–156 übernimmt Zusatzfelder, O/src/redis-writer.ts Z135–149,207–230 schreibt das vollständige Ereignis. Drei Aufrufe in Reihenfolge control ohne Marker, control mit A unter payload.source_fields.prompt, payload mit B unter payload.prompt. C/README.md Z19–29 behandelt Nutzdaten als privat. Damit scheidet der Streamname allein als Feldfilter aus.  Redis-Rohleser auf beiden Originalströmen sah beide Marker bei 2/1 Einträgen, nach Neustart 4/2. Diagnoseprofil nur auf separat gesetztem Testschlüssel diag mit state=up leseberechtigt (1 dann 2 Einträge), auf beiden Originalen jeweils NOPERM. Nach ACL SETUSER raw -xrange auch auf bestehender Verbindung zweimal NOPERM je Runde. Gegenprobe mit Queuegrenze 2 und nach den drei Hooks nochmals drei session_start mit verschiedenen sessionKey ohne Zwischenflush. Ein Control-Drop, 4/1 gespeichert. Diagnose mit zusätzlichem XRANGE-Recht nur für control sah nun A, payload weiter NOPERM. Kein Nachweis realer Preisgabe. BLOCKED für die eingeschränkte fachlich nutzbare Sicht, da vollständiges Sperren keine Betriebsereignisse liefert und der Kontrollschlüssel private Zusatzfelder enthalten kann. D4 beide Originalströme privat lassen, erst mit festgelegter Feldliste an echter Diagnoseprojektion je ID positive Betriebsfelder und null private Treffer auch im Replay verlangen.

### A17-P008/K08 · D4 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/f997e2fb5f67aa01a1732a9945b1b38734d92b1e/docs/audit/phase2/parallel/S1/A17-P008.md) · AC-R6-A17-P008-K08

Voraussetzung — Isoliertes Redis mit zwei synthetischen Leserprofilen und getrennten Streams · OpenClaw, Rollen und Redis-Neustart

Abnahme — Im Testgateway kommt der synthetische Marker nur beim berechtigten Rohdatenleser an, nicht beim Diagnoseprofil oder nach Entzug

AC A17-P008 C/E → AC-R6-STREAM-17. O/src/index.ts Z269–289 registriert status mit operator.read und selfTest mit operator.admin. Das lokale getStatus enthielt weder A noch B. O/tests/live-function.test.ts Z50–85 bestätigt einen aufgezeichneten Schreibvorgang.  In der Redis-Probe ebenfalls Status ohne Marker, Entzug siehe 03. Zusätzlich npm install --ignore-scripts --omit=optional openclaw@2026.12.17 (db01929, Hinweis fehlender nativer fs-safe-Unterstützung), eigenes HOME und State, Token, nur O per plugins.load.paths, plugins.allow und entries, Redis-Writer-Konfiguration wie oben. openclaw gateway run --bind loopback --port 18517 und gateway call kubeclaw.agentObserver.status bzw. selfTest --params mit synthetischer runId und sessionKey. Beide Exit 1. Start zunächst UNAVAILABLE, Laden von dist/index.js scheitert mit SpawnBrokerError listen EPERM an resource.sock, danach selfTest unknown method, 0 Kontrollzeilen. node:net createServer().listen(pfad) in zwei temporären Verzeichnissen bestätigt EPERM. Kein Rollenbeweis durch fehlende Methode. D4 Rohdaten sperren. Auf isoliertem Linux mit Unix-Sockets und vollständiger Gateway-Installation vor Übernahme dieselbe Probe wiederholen, read/admin trennen, mit und ohne Abo sowie nach Entzug und Neustart nur beim berechtigten Rohleser Marker erwarten.

## LAB

Linux x86_64, Node 24.24.0, Helm 3.22.2+g408a021, js-yaml 4.3.3, yaml 2.9.1. command -v für docker, podman, kind, k3s, kubectl, kubelet, buildctl, registry ohne Treffer. Kein Docker- oder containerd-Socket, CapEff 0, kein /dev/fuse. Auf frischer Instanz scheitert node:net beim Binden eines privaten Unix-Sockets mit EPERM. Loopback-TCP funktioniert. Helm lokal nach SHA256-Prüfung bereitgestellt. Kein freigegebener Controller-, CSI-, SPIFFE- oder Registry-Lauf mit Rollenprotokollen in den verknüpften Belegen. Ein lokaler Renderer oder API-Ersatz kann weder konkurrierende Schreibrechte noch die Durchsetzung einer fremden Identität messen. Live-Einstiege nur gelesen. Keine externe Lease, keine Ops, kein Clusteraufbau.

B = skills/buster/engine/test-gates, T = tests/verification/contracts. Zusatzproben per node lab.mts mit Direktimport aus B, Eingaben unten. Gemeinsamer Wiedereinstieg bei Wahl dieser Adapter in einem isolierten Testcluster mit zwei getrennten Identitäten, Testnamespace, festgelegten Controllerständen und korrelierten API-Entscheidungen. Nur für Volumeproben denselben CSI-Treiber wie das Ziel verwenden. Für Release und Bereinigung jeweils den Endzustand erneut lesen.

### A20-P004/K08 · D1 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/eb9e7226770a6588851e7a73b0fe3ea79a9fd48b/docs/audit/phase2/parallel/S5/A20-P004.md) · AC-R6-A20-P004-K08

Voraussetzung — Testnamespace mit ausgewählten Controllern, Rollen und Testvolumes · Isoliertes Plattformlabor mit wirksamen Controllern und Testidentitäten

Abnahme — Zwei gleichzeitig zugelassene Testinstanzen schreiben getrennt oder nur der aktuelle Besitzer kann schreiben, alter Besitzer nach Wechsel wirkungslos

charts/kubeclaw/values.yaml:129–130,285–290 verlangt eine Replik und ReadWriteOnce. Die Dateien spezifizieren keine Abweisung des alten Schreibers. Gegenprobe P118 prüft einen anderen Claim. D1 vor gemeinsamem State genau einen Besitzer oder getrennte Wurzeln vorsehen. Zwei synthetische Instanzen mit überlappender Ablösung auch auf demselben Knoten zulassen, getrennte Markerschreibungen vor und nach Besitzerwechsel auswerten. Kein aktiver Zweitschreiber aus den Defaults ableitbar.

### A20-P015/K11 · D3 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/32f0d5d3519443bb8e1ead5e93f7756e9d0ff6f8/docs/audit/phase2/parallel/S3/A20-P015.md) · AC-R6-A20-P015-K11

Voraussetzung — Testnamespace mit ausgewählten Controllern, Rollen und Testvolumes · Isoliertes Plattformlabor mit wirksamen Controllern und Testidentitäten

Abnahme — Antwort nach dauerhaftem Patch verlieren, danach identische Lease-UID, Generation und Entscheidung bei Nova lesen, genau ein Patch und eine Quittung

AC15-D/E. cmd/buster-namespace-controller/demo-product.go:213–223,284–297,313–332,420 bindet den Bescheid an ID und Digest und patcht mit resourceVersion. Der PG-Versuch A15-P018 verliert die Antwort eines Testempfängers. Er belegt weder die persistierte Lease noch Novas Rücklesung. D3 bei unbekanntem Ergebnis auf Statusabgleich warten. Im isolierten Nachbau nach erfolgreichem PATCH die Antwort verwerfen, Controller wieder öffnen und den Nova-Leser an der Kopie mit derselben UID und Generation prüfen, dann geänderte Nutzlast ablehnen. Keine Ausführung auf Nova.

### A12-P005/K08 · D2 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/932564017f192b1447e75cb29e2a4b758424bb74/docs/audit/phase2/parallel/S1/A12-P005.md#L42) · AC-R6-A12-P005-K08

Voraussetzung — Isolierte Identitäten, Policy und Zugriffsbeleg

Abnahme — Zwei Testidentitäten, korrekte und abgelaufene Lease, genau ein zulässiger Lesezugriff und null fremde Zugriffe.

B/generated-demo-credentials.ts:22–29,33–55 und kubernetes-fixture-runtime.ts:711–719,950,987. assertGeneratedCredentialLease mit übereinstimmenden Namen l/n/s, UID u, Bild i, Digest d, generate, credentialsAvailable, vollständiger Quellbindung und status.expiresAt im Jahr 2000 kehrt normal zurück. Nur metadata.uid ändern ergibt DEMO_CREDENTIAL_PROVENANCE_MISMATCH. Der Helfer prüft Herkunft. Zeitprüfungen in anderen Zweigen und eine lokale Ablehnung belegen keine API-Leseentscheidung. D2 Zugriff beim zuständigen Broker eng binden. Mit gültiger und abgelaufener Lease jeweils beide Subjekte testen und erfolgreiche Secret-Lesungen anhand der API-Belege zählen, ohne Inhalte zu sichern.

### A13-P004/K06 · D1 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/d58ded5045ffd3ec96de1102e8ceea256c2c9ca9/docs/audit/phase2/parallel/S5/A13-P004.md#L20) · AC-R6-A13-P004-K06

Voraussetzung — Autorisierte Wegwerfregistry und Buildfixture

Abnahme — In isolierter Registry Bestätigung nach Push unterbrechen, vor Wiederholung Digest und Tags abgleichen, genau einen freigegebenen Stand und keine unerklärten Reste verlangen.

skills/buster/plugins/container-build/src/provider.js:96–115 setzt den Attempt in die Ressourcen-ID. B/container-build-runtime.ts:112–153,226–257 erzeugt daraus einen Tag und prüft nach dem Push nach Digest. verifyContainerManifest mit lokalem Response-Adapter, 1024 Byte, SHA256 von {} und Antwort {} liefert Erfolg, [] meldet CONTAINER_BUILD_REGISTRY_DIGEST_MISMATCH, HTTP 404 meldet CONTAINER_BUILD_REGISTRY_READ_FAILED:404. Kein BuildKit-Push. Ein anderer Attempt kann einen anderen Tag erzeugen. D1 vor automatischer Wiederholung die alte Referenz abgleichen. Im Wegwerflabor echten BuildKit-Worker und leere Registry verwenden, Bestätigung hinter dem Registry-Commit verlieren, vor und nach Retry alle Tags, Manifestdigests und unfertigen Uploads vergleichen.

### A21-P118/K06 · D3 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/ba9f85ec3ff14529bf730c5ac83952aaf3fa1841/docs/audit/phase2/parallel/S1/A21-P118.md#L48) · AC-R6-A21-P118-K06

Voraussetzung — Isoliertes Testvolume mit Referenzbestand

Abnahme — RWOP und Abbruch mit synthetischem Bestand prüfen, kein zweiter Schreiber und Wiederherstellung exakt des letzten vollständigen Stands

AC-P118-G/N. scripts/render-registry-local.mjs:34,56–67 verlangt ReadWriteOncePod, setzt für GC die Replikzahl auf null. scripts/render-postgresql-recovery.mjs:113 verwendet separat ReadWriteOnce. node --test tests/verification/deployment/registry-local-storage.test.mjs nach Nachlieferung von yaml 2/2. Renderprüfung PostgreSQL 3/3 in P101. Kein wirksames Volume. D3 vor Rendererwahl den letzten vollständigen Stand definieren. Mit Referenzrevision und Prüfsummen im Test-CSI den zweiten Mount und eine Unterbrechung während der nächsten Sicherung provozieren. Wiederanbindung und Wiederherstellung müssen die vorige Gruppe exakt treffen.

### A22-P086/K08 · D2 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/ebb615e144ce6303dde37ffb24842adc28775f51/docs/audit/phase2/parallel/T03/A22-P086.md#L60) · AC-R6-A22-P086-K08

Voraussetzung — Freigegebene isolierte Controller- und Lease-Belege

Abnahme — Autorisierte Belege derselben Revision für eigenen Auftrag, abgelehnten Fremdzugriff und bestätigten Abbau vergleichen.

T/check-pipeline-kubernetes-fixture-live.mts:16–17,53–56,161–166,175–200 erzeugt reale Ressourcen. Ein abgelehnter Secret-Typ ist keine Ablehnung einer fremden Rolle. Löschaufrufe und Fehleraggregation zeigen das beabsichtigte Aufräumen. D2 keine gemeinsame Schreibrolle übernehmen. Beim Controller-Test denselben Auftrag mit eigenem und fremdem Subjekt vergleichen, bei Abbruch den Abbau fortsetzen und Lease sowie Namespace bis zur bestätigten Abwesenheit verfolgen.

### A22-P090/K08 · D2 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/ba861b3dfa78fbedfe74bc862d0bedefcd0cf9ea/docs/audit/phase2/parallel/T05/A22-P090.md#L45) · AC-R6-A22-P090-K08

Voraussetzung — Autorisierte Lease-Ereignisse mit Owner und Endzustand

Abnahme — Alte und neue Owner-ID vergleichen, alte Freigabe ohne Fremdwirkung abweisen und neue Lease nachweislich entfernen.

T/check-pipeline-tailscale-exposure-live.mts:4–22,25–37 bereitet eine Freigabe vor und ruft im finally release. Kein Vergleich zweier Besitzer. B/exposure-generation.ts:16–19,55–61 mit Generation 2, Status 2/Ready/new liefert generationObserved für old falsch, für new wahr. ownedReleaseAction(l,n,old) erzeugt zuerst einen JSON-Patch-Test auf den Eigentümer. Kein API-Vollzug. D2 externe Freigabe gesperrt lassen. Nach Übergabe erst die alte Freigabe zurücknehmen lassen, unveränderte neue Ressource nachlesen, dann als neuer Owner abbauen und nach Neustart Abwesenheit bestätigen.

### A22-P133/K08 · D2 · BLOCKED

[Original und AC](https://github.com/datrab/kubeclaw/blob/9e41b1f8fbae5094ceabe95121fd39edfb5a1bf4/docs/audit/phase2/parallel/T05/A22-P133.md#L40) · AC-R6-A22-P133-K08

Voraussetzung — Autorisierter isolierter Clusterbeleg mit Rollenentscheid

Abnahme — An gleicher Revision legitimen Zugriff und konkrete Ablehnung mit Run-ID belegen.

tests/verification/live/worker-trust-cluster-e2e.sh:92–103,146,182,190–199 verlangt im positiven Pfad HTTP 202. Der negative Verifier kann auch bei Transportausfall ohne erfolgreiche Antwort enden. Abgeschlossene Jobs allein identifizieren keine Policy-Entscheidung. D2 vor Wiederverwendung desselben Vertrauensmodells gültige und falsche Testidentität gegen ein nachweislich erreichbares Ziel vergleichen. Je Run-ID Identitätsausgabe, explizite Verweigerung und Empfängerwirkung korrelieren. Ausfall als unentschieden führen.

## PG

Linux x86_64, Node 24.24.0, pg 8.23.1. P = skills/prism, T = tests/verification/deployment. Leere getrennte Datenverzeichnisse mit initdb -U audit --locale=C, pg_ctl nur auf 127.0.0.1, kein Unix-Socket (EPERM). Nur synthetische Fixtures. Server @embedded-postgres/linux-x64 18.6.0-beta.19, 17.12.0-beta.19, 17.11.0-beta.19 und 17.10.0-beta.17. ICU-Links .60 auf mitgelieferte .60.2, libpq.so.5 auf .5.18 aus dem 18.6-Paket nach Symbolfehler des Systemclients. PGDG trixie postgresql-client-18 18.6-1.pgdg13+2 mit Index-SHA256. Für Prism nach anfänglich fehlendem vector die archivierte Erweiterung postgresql-18-pgvector 0.8.6-1.pgdg13+2 lokal in lib/postgresql und share/postgresql/extension ergänzt, extversion 0.8.6 abgefragt. Für native Rollen SCRAM ausser lokalem Testadmin. Frische Datenbanken je Serie. Kein Bitnami-Imagegleichheitsnachweis. Testserver nach Läufen beendet.

Helm 3.22.2, node --test für T/prism-backup.test.mts 13/13 (Datenbankprogramme dort Testdoppel) und T/postgresql-recovery-render.test.mjs 3/3 mit gelocktem PostgreSQL-Chart 18.12.34. Die folgenden SQL-Proben liefen separat mit echten Datenbanken. Neuinitialisierungen nach Import-, Rollen-, Client- oder Werkzeugkorrekturen sind keine zusätzlichen bestandenen Testfälle.

### A15-P017/K06 · D3 · FINDING

[Original und AC](https://github.com/datrab/kubeclaw/blob/bac5a8daadc9877812b48a3e705147d109628e7b/docs/audit/phase2/parallel/S1/A15-P017.md) · AC-R6-A15-P017-K06

Voraussetzung — Leere PostgreSQL-Instanz mit Originalerweiterungen und separatem Objektspeicher · Worker, native Testdatenbank und Kernelpool

Abnahme — In leerer Testdatenbank werden alle referenzierten Objekte mit richtigem Digest gelesen, eine fehlende Referenz verhindert Freigabe

FINDING · S6-R6-F01 · AC17-E / IFR-26-001. Die Kontrolle des Sicherungssatzes erkennt keine bereits an der Quelle fehlende, aber weiterhin referenzierte Datei. charts/prism/files/prism-backup.sh:47–81,100–137 inventarisiert vorhandene Dateien. database-proof:148–175 prüft drei Tabellen per count, ausdrücklich nur als Smoke. Das reicht nicht als D3-Freigabe.

Zusatzprobe nach der nativen Prism-Migration aus P065. In prism.project ein Projekt mit external_id demo anlegen. P/storage/artifacts.ts:39–66 ContentAddressedArtifactStore.put mit vier UTF-8-Bytes test. Zurückgegebene artifactId als preview_artifact_id einer vorgeschlagenen prism.direction dieses Projekts eintragen (P/storage/migrations/001_prism.sql:1–5,23–28). Getrennte BACKUP_ROOT je Fall, PGDATABASE=prism, ARTIFACT_ROOT absolut, Testimage mit Digest, Maximum 20 MB, Retention 80 MB, 60 s. Erst mit Objekt, dann bei unveränderter SQL-Referenz und vor dem Backup durch leeres Verzeichnis ersetzter Objektwurzel jeweils bash charts/prism/files/prism-backup.sh mit backup, verify und database-proof aufrufen. Je Gruppe zusätzlich createdb, pg_restore --exit-on-error --single-transaction auf leeres Ziel, artifacts separat kopieren und über Projektjoin jede Testreferenz erneut mit get lesen.

Beide Gruppen veröffentlicht und zweimal PRISM_DATABASE_RESTORE_SMOKE_PASSED. Positivfall liest test mit passendem SHA256 9f86d081…, Gegenfall identische Referenz und ENOENT. Kein durch Restore verursachter Verlust. Vor Übernahme Freigabe um anwendungsgebundene Referenzauflösung über alle relevanten Objektarten ergänzen, bei Lücke sperren, vorige vollständige Gruppe behalten. Danach dieselben Fälle plus weitere Referenzarten wiederholen.

### A15-P018/K06 · D3 · PASS

[Original und AC](https://github.com/datrab/kubeclaw/blob/bac5a8daadc9877812b48a3e705147d109628e7b/docs/audit/phase2/parallel/S1/A15-P018.md) · AC-R6-A15-P018-K06

Voraussetzung — Leere PostgreSQL-Instanz mit Originalerweiterungen und separatem Objektspeicher · Vollständige lokale Dienstkette, Dateisystem und Persistenz

Abnahme — Nach persistierter Wirkung und verlorener Antwort im realen Store genau ein applied, derselbe Beleg bei Replay und Ablehnung eines widersprechenden Bescheids

PASS · Zusatzprobe für den realen Store mit lokaler HTTPS-Gegenstelle. P/server/product-decisions.ts:9–41,56–76, P/storage/product-decisions.ts:6–29. Frisches Schema prism, Rolle prism_readonly ohne LOGIN, nur prism_runtime mit LOGIN und GRANT USAGE ON SCHEMA prism, Migration 015_product_decisions.sql. Erster Aufbau ohne LOGIN gab 403 vor dem Empfänger, korrigiert und frisch gestartet. node probe.mts verwendet Aufbau und extend-Eingabe aus P/tests/product-decisions.test.mts:15–23, Quittung Z.90–94 und productAuthorityHandler. Pro Abruf neue HTTP-Instanz und neuer Pool als prism_runtime. Lokaler TLS-Empfänger mit eigenem Testzertifikat gibt zunächst 404 auf status, schreibt nach decisions die gebundene Quittung mit flush in eine Datei und schliesst den Socket vor Antwort. Für recover aus Datei lesen.

POST /v1/product-decisions → 202 pending, POST /v1/product-decisions/{id}/recover → 200 applied, identische Eingabe → 200 mit identischem Beleg ohne weiteren Empfängeraufruf. Geänderter Grund mit derselben ID → 403 Konflikt, widersprechende Quittung mit geändertem state über recordProductReceipt abgelehnt. Ein Entscheidungs-POST, zwei Statusabfragen, eine Quittungszeile. Unabhängige Wiederholung zusätzlich mit Vergleich des empfangenen Envelope. D3 Statusabgleich und Bindung als Regression übernehmen. Keine reale Controllerwirkung, kein Prozessausfall während SQL-Commit, A20-P015/K11 bleibt getrennt.

### A22-P101/K06 · D3 · FINDING

[Original und AC](https://github.com/datrab/kubeclaw/blob/4fef00199b56ab32badad0f0a42955b65611849e/docs/audit/phase2/parallel/T06/A22-P101.md#L41) · AC-R6-A22-P101-K06

Voraussetzung — Wegwerfdatenbanken PostgreSQL 18.6 sowie 17→18 mit Helm

Abnahme — Original und Restore mit Projektbindung vergleichen, stale verwerfen und unvollständige Gruppe kennzeichnen.

FINDING · S6-R6-F02 · AC101-D. D3 kann eine Freigabe für beliebige 17er Quellen aus dem Versionsvergleich nicht ableiten. docs/use/postgresql-migration.md:20–25,75–93 wählt 18.6 als Ziel samt Clients. scripts/postgresql-recovery.sh:141–164 prüft Vorwärtsrichtung und Clientversionen, das getestete Paar 17.12 → 18.6 scheitert beim Einspielen.

node --test tests/verification/deployment/postgresql-recovery-native.mts:12–27,91–155 mit POSTGRES_NATIVE_SOURCE_URL und POSTGRES_NATIVE_DESTINATION_URL auf getrennte leere Loopback-Server, POSTGRES_NATIVE_CLIENT_BIN auf 18.6, LITELLM_NATIVE_PYTHON auf frisches Python 3.12.16 mit litellm[proxy] 1.101.0, PyNaCl, cryptography. Unvollständige Erstinstallation nach Platzfehler ersetzt. Originalmodul gemäss tests/fixtures/litellm-database/provenance.json SHA256 5a4eb0a8…ad2939d. POSTGRES_NATIVE_SOURCE_VERSION jeweils weglassen für 18.6 oder auf 170010, 170011, 170012 setzen. Ziel immer 18.6.

18.6, 17.10 und 17.11 je 1/1 mit 1012 Spalten und 217 Indizes, Eigentümer-Rollback, Anwendungsdaten, Schlüsseln, BACKUP_RPO_EXCEEDED nach 3601 s bei 3600 s Grenze und .incomplete- nach 1024-Byte-Limit. 17.12 dagegen 0/1. Vor dem erwarteten Rollenfehler in Z.123 scheitert die erste Tabelle an unrecognized parameter pg_attver. Minimalprobe ohne Anwendung mit CREATE TABLE test(id text), pg_dump -Fc -t test, pg_restore -f - und pg_restore --exit-on-error --single-transaction auf frisches 18.6-Ziel. Bei 17.12 enthält der Dump ALTER COLUMN id SET (pg_attver=…), Restore scheitert, null Tabellen test. Mit 17.11 kein solcher Eintrag, eine Tabelle. Keine Behauptung über andere Distributionen oder alle 17er Quellen.

Vor Migration exaktes Quell-, Client- und Zielpaar im Vorlauf prüfen, abgewiesene Kombination sperren, Quelle unverändert behalten und unterstützte Kombination erneut mit vollständigem Originaltest abnehmen. Keine Archivmanipulation. LiteLLM-Schema und Rollen ersetzen keine Prism-Projektbindung. Dafür gilt F01. Kein Cluster- oder Betriebsnachweis.

### A22-P065/K06 · D1 · PASS

[Original und AC](https://github.com/datrab/kubeclaw/blob/f923f8f5bb9f098f8ae95c079f60ced4de0be19d/docs/audit/phase2/parallel/T08/A22-P065.md#L62) · AC-R6-A22-P065-K06

Voraussetzung — Leeres PostgreSQL und isolierter Dispatch

Abnahme — Beide Crashgrenzen und Prism-Dispatch mit gleichem Schlüssel, genau eine Reservierung und eine passende Quittung.

PASS · AC-Prozess / R5-C7. PRISM_NATIVE_OPERATION_TEST_ADMIN_URL auf leeren Server, PRISM_NATIVE_OPERATION_TEST_DATABASE_URL auf prism als prism_runtime mit der Testkonfiguration aus P/tests/native/operation-journal.mts:19–27. npm run verify:prism:native-dispatch 2/2. Journal Z.31–102 mit acht Reservierungen, unabhängiger SQL-Verbindung vor SIGKILL und bindender Fehlerquittung. operation-http.mts:21–46 prüft Verbindungsverweigerung. node --test tests/verification/reliability/worker-native-journal.test.mts 6/6 inkl. Z.39–79. Diese Einzeltests nutzen verschiedene Schlüssel.

Zusatzprobe node combined.mts mit unveränderten Importen. P/control/native-operation.ts:12–29 viermal render, Eingabe {}, Schlüssel combined, Konfiguration wie operation-http mit eigenem Loopback-Port. Empfänger vergleicht jeden Body mit dem per Schlüssel gelesenen einzigen SQL-Attempt. POST 1 startet tests/fixtures/worker-journal-writer.mjs:5–19 im Modus accepted und beendet ihn nach durable per SIGKILL. POST 2 öffnet dieselbe Journalwurzel im neuen Prozess mit identischen Limits, verlangt newlyAccepted=false, versiegelt interruptedNativeWorkerResult mit ursprünglichem acceptedAt, TEST_NOT_LAUNCHED, null, true und wird nach seal ebenfalls per SIGKILL beendet. Jeweils HTTP-Verbindung vor Antwort getrennt. POST 3 liest dasselbe Ergebnis und den 37-Byte-Ausgabepräfix nach, liefert die Fehlerquittung. Vierter Aufruf aus SQL-Cache.

Ist zweimal fetch failed ohne Ergebnis, danach zweimal TEST_NOT_LAUNCHED mit demselben gebundenen Ergebnis, drei POST insgesamt, eine Reservierung, completed_at immer null. Unabhängig zusätzlich alle vier Hüllen und Präfix bytegenau verglichen. D1 für diese Fehlergrenzen übernehmen. Kein Nachweis erfolgreicher Nutzarbeit, echter Worker-Isolation oder einmaliger externer Wirkung.
