# S6 · Runde 6 · Übernahmegrenzen an D

Produkt ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. [A24](https://github.com/datrab/kubeclaw/blob/a09649f0bb7a7b241cfdf9aebb18ee832a473044/docs/audit/phase2/auftraege/A24.md) und [2.23.1](https://github.com/datrab/kubeclaw/blob/f5fa8ac18b980318d4815e17f649ef0a1da4c468/docs/audit/phase2/2.23.1.md). 37 offene P1 aus f3767543, davon A22-P134/K06 und A22-P138/K06 separat bei der Zentrale. Keine Übernahme von S8. Je Abschnitt gilt die genannte Gruppenprobe für alle Schlüssel, zusammen mit den verlinkten Original-ACs. Vorschläge vor zentralem Abgleich. Offene Nachweise sperren jeweils die angegebene Übernahme. Keine Live-Freigabe.

32 Pakete, 317 Dateien. Aus dem zentralen inventory.csv an f5fa8ac1 nach Paket ausgewählt, an D geladen, je Datei SHA-1 über Git-Blob mit Längenpräfix geprüft und Modus aus dem Inventar gesetzt. Keine Ausführung auf Nova. Prüfer A bearbeitet HOST, B POOLTEST und STREAM, Hauptagent BUILD, PG und LAB. Die isolierte Shell fiel nach den ersten Proben aus (Transportabbruch, Wiederverbindung nach 45 s gescheitert, Umgebung offline). GitHub und Quellprüfung blieben verfügbar. Unabgeschlossene Proben gelten nicht als Produktfehler.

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
