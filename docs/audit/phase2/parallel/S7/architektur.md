# Architekturwidersprüche und Wiederverwendung für Jobs

Revisionen gemäss [Fixständen](revisionen.csv). Jede ID führt über [Abdeckung](abdeckung.csv) zur Zeile in findings.csv und zum vollständigen gegengeprüften Bericht. Quellzeilen einschliesslich beider Grenzen. Die Empfehlung und ihr Abnahmetest sind Vorschläge.

## J01 · Graph und Parallelität

S5/A08-P002.md 26–29,43–47 prüft den Pin vor Resume. S3/A08-P003.md 10–15,29 erreicht über die direkte API nach Mutation Peak 2 bei Snapshot 1. Der Loop wartet auf das Batch. Separat begrenzt der Transport einen formal grösseren Plan über Grant-Schlüssel.

[S3-A08-P003-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L52) · [S2-A03-P009-F02](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L30)

D · [skills/nova/core/execution/engine-run.ts:21-33](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/engine-run.ts#L21-L33) · [skills/nova/core/execution/runner.ts:52-61,72](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/runner.ts#L52-L61) · [skills/nova/core/execution/graph.ts:50-54](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/graph.ts#L50-L54) · [skills/nova/core/execution/pipeline-loop.ts:23-32,86-102](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/pipeline-loop.ts#L23-L32) · [skills/nova/core/test-gates/remote-dispatch.ts:35-38](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/test-gates/remote-dispatch.ts#L35-L38) · [contracts/pipeline-test-gate/v1/schemas/pipeline-test-gate.v1.schema.json:748-753,1599-1604](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/contracts/pipeline-test-gate/v1/schemas/pipeline-test-gate.v1.schema.json#L748-L753)

**KEEP** · Nova muss erfüllte Abhängigkeiten, reine Reparaturziele und Rückwege kennen. Job-Parallelität kennt diese Regeln nicht. Breite ausschliesslich vom Pin nehmen. Dynamische Erweiterung nur als validierte neue Graphrevision. Vor Wegfall der zweiten Lesestelle bei 1→2 Peak ≤1, null Frühstarts, identische Rückwege und 1024/1025-Kontrolle vor Dispatch. Vorigen Runner nur für dessen fixierte Runs verwenden.

## J02 · Abbruch und Lebensdauer

Frühe Ablehnung von Promise.all kann die Schreibsperre vor dem Ende eines Geschwisters freigeben. Umgekehrt kann Startbereinigung trotz Abbruch warten. Regulärer Shutdown besitzt eine andere Wartegrenze.

[S5-A08-P002-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L58) · [S4-A08-P001-F01](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L50)

D · [skills/nova/core/execution/pipeline-loop.ts:23-32](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/pipeline-loop.ts#L23-L32) · [skills/nova/core/execution/run-mutation.ts:7-20](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/run-mutation.ts#L7-L20) · [skills/nova/core/execution/adapter-startup.ts:145-165](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/adapter-startup.ts#L145-L165) · [skills/nova/core/execution/adapters.ts:79-82](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/adapters.ts#L79-L82)

**REFACTOR** · Nova stoppt neue Starts, fordert Abbruch an und gleicht laufende Versuche einzeln innerhalb einer Frist ab. Unklarheit dauerhaft sperren. A wirft, B langsam oder ignoriert Abort, danach Neustart. Keine überlappenden Wiederholungen, jede ID terminal oder gesperrt. Job-Deadline begrenzt nur die Ausführung. Zurück auf seriell erst nach Abgleich.

## J03 · Ergebnis und Retry

Nach Sync simulierte Störung führt zu passed und retry. Ein Fence-Fehler nach Rückkehr kann als failed gespeichert werden. Getrennte Catch-Grenzen, keine nachgewiesene doppelte externe Wirkung. Recovery sperrt bereits bestimmte unklare Effekte.

[S3-A08-P003-F02](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L53) · [S4-A07-P004-F02](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L23)

D · [skills/nova/core/execution/stage-executor.ts:42-52,124-131](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/stage-executor.ts#L42-L52) · [skills/nova/core/effects/durable-invocation.ts:113-117,131-140](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/effects/durable-invocation.ts#L113-L117) · [skills/nova/core/execution/adapters.ts:61-64](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/adapters.ts#L61-L64) · [skills/nova/core/execution/effect-recovery.ts:8-29](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/effect-recovery.ts#L8-L29)

**REFACTOR** · Nova trennt Fachfehler, Infrastruktur und Journalfehler. Vor Wiederholung Quittung gegen Run, Stage, Attempt und Job-UID abgleichen. Anfangs kein automatischer Job-Retry bei externen Effekten. Verlust vor und nach Commit testen. Maximal ein Endurteil je Versuch und kein Neuaufruf bei unbekanntem Ausgang. Bei Regression manuell gesperrter Abgleich.

## J04 · Live und Replay

Live sortiert Reparaturen hinter Geschwister. Replay entscheidet früher. S5/A07-P005.md 17 zeigt im synthetischen Präfix für c pending → succeeded mit alten Fakten → pending. Separater S7-Quellbefund ohne eigene Fremd-ID ist der gegenseitige Wertimport von repairRequest und recordRepairOrder. Kausalität offen.

[S5-A07-P005-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L43)

D · [skills/nova/core/execution/pipeline-loop.ts:26-32](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/execution/pipeline-loop.ts#L26-L32) · [skills/nova/core/lifecycle/recovery-state.ts:50-70,128-155](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/lifecycle/recovery-state.ts#L50-L70) · [skills/nova/core/lifecycle/remediation.ts:3,15-44](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/lifecycle/remediation.ts#L3) · [skills/nova/core/lifecycle/repair-budget.ts:3,33-39,86-95](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/lifecycle/repair-budget.ts#L3)

**REFACTOR** · Lifecycle besitzt eine Regel für die Gültigkeit nach Reparatur. Reine Request-Konstruktion von der Ledger-Mutation trennen, damit eine neue Reparaturart keinen zweiten Ablauf braucht. Jedes Präfix und beide Endreihenfolgen gegen Live prüfen. Zyklus beseitigt und null alte Fakten nach Invalidierung vor Umschaltung. Originaljournal behalten und bei Abweichung Replay sperren.

## J05 · Native Worker

Lokale Reservierung und spätere Bindung sind getrennt. 520 Bytes genügen im synthetischen Fall nur für den ersten Write, 4096 für beide. Separat verliert Flush Diagnose. Quittung, Recovery und Summenbudget gehen über einen Podstatus hinaus.

[S3-A05-P006-F01](https://github.com/datrab/kubeclaw/blob/7a43560939e6c5a4e120ba54b2857d4cba663ab7/docs/audit/phase2/parallel/S3/findings.csv#L26) · [S5-A05-P005-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L21)

D · [skills/worker/core/worker/native-attempt-executor.ts:21-44,53-59](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/worker/core/worker/native-attempt-executor.ts#L21-L44) · [skills/worker/core/worker/native-worker-process.ts:71-77](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/worker/core/worker/native-worker-process.ts#L71-L77) · [skills/worker/core/worker/native-worker-ownership.ts:221-250](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/worker/core/worker/native-worker-ownership.ts#L221-L250) · [skills/worker/core/worker/resource-reservations.ts:25-35](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/worker/core/worker/resource-reservations.ts#L25-L35) · [skills/worker/core/worker/ownership-store.ts:157-169](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/worker/core/worker/ownership-store.ts#L157-L169) · [skills/worker/core/worker/native-process-output.ts:15-25](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/worker/core/worker/native-process-output.ts#L15-L25) · [skills/worker/core/worker/native-output-spool.ts:50-66](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/worker/core/worker/native-output-spool.ts#L50-L66) · [skills/worker/core/worker/native-worker-process.ts:132-137](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/worker/core/worker/native-worker-process.ts#L132-L137)

**VERIFY** · Worker-Team vergleicht kurzlebigen Job je freigegebenem Versuch mit nativem Start. Requests, Limits und Deadline für Podressourcen nutzen. Vor Wechsel Endzähler, Taskgrenzen, Quittung oder Sperre nach Prozessverlust nachweisen. Vor Entfernung null native Aufrufer, offene Claims oder unverrechnete Starts. Nur neue Versuche zurück auf nativ, laufende beim Besitzer beenden.

## J06 · Singleton und Skalierung

Nova und Prism-Agent lassen sich in der Renderprobe dreifach mit denselben Claimnamen erzeugen. Buster mit Runtimepersistenz hat eine eigene Grenze. Kein Nachweis aktiver Mehrfachschreiber.

[S5-A20-P004-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L60)

D · [charts/kubeclaw/values.yaml:129-130](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/kubeclaw/values.yaml#L129-L130) · [charts/kubeclaw/templates/deployment.yaml:13-15,1742-1757](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/kubeclaw/templates/deployment.yaml#L13-L15) · [charts/kubeclaw/templates/buster-runtime-pvc.yaml:1-3](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/kubeclaw/templates/buster-runtime-pvc.yaml#L1-L3)

**IMPROVE** · Chart-Verantwortliche trennen zustandsbehafteten Schreiber von Jobbreite. 0, 2 und 3 im Singletonmodus ablehnen, 1 und Neustart ohne Doppelbesitz prüfen. Begrenzung erst bei erwiesenem unabhängigem Besitz aufheben. Rückweg eine Replik und bisherige Claims.

## J07 · Besitz und Cleanup

Unklare Ingress-Reservierung nach 503 sperrt erneuten POST. Der andere Pfad liest zurück, verliert dabei die POST-Ursache. Namespace-Poll serialisiert andere Leases. Wiederholte Reads bei unverändertem Status sind ein separates Kostenproblem.

[S5-A20-P016-F01](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L61) · [S2-A20-P017-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L61) · [S5-A20-P016-F03](https://github.com/datrab/kubeclaw/blob/0eb914af0182792f49654017bdc41a372ae88d59/docs/audit/phase2/parallel/S5/findings.csv#L63) · [S2-A20-P017-F02](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L62)

D · [cmd/buster-namespace-controller/exposure-generation.go:34-65](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/cmd/buster-namespace-controller/exposure-generation.go#L34-L65) · [cmd/buster-namespace-controller/demo-readiness-lifecycle.go:87-99,164-185](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/cmd/buster-namespace-controller/demo-readiness-lifecycle.go#L87-L99) · [cmd/buster-namespace-controller/test-secrets-store.go:52-68,138-155](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/cmd/buster-namespace-controller/test-secrets-store.go#L52-L68) · [cmd/buster-namespace-controller/main.go:231-260,1523-1538](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/cmd/buster-namespace-controller/main.go#L231-L260)

**KEEP** · Der Controller muss Besitz, Generation und Löschung der externen Ressourcen bestätigen. Job-TTL räumt diese Verantwortung nicht ab. Cleanup neu einplanen, aktuelle Prüfung vor Mutation erhalten. 503 vor und nach Speicherung mit Neustart und Fremdbesitz, null Doppelwrites, B vor zweitem Poll von A, weniger als 23 Reads bei sechs Kindern, 404 als Löschbeleg. Vorigen Poll mit gesperrten ungeklärten Vorgängen reaktivieren.

## J08 · Abnahme

Coverage-Lücke und Testfehler können request_fix teilen. Evaluator fasst skipped, advisory_failure und passed zusammen. Ein abgeschlossener Versuch mit übersprungenem Outcome kann in der Gegenprobe als bestanden erscheinen. Unabhängiges Beispiel für Exit 0 ohne Zielerreichung ist abgelaufenes Enrollment.

[Q003](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L4) · [Q005](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L5) · [S2-A03-P009-F01](https://github.com/datrab/kubeclaw/blob/e7b13662719dfd6237e6f4fdffc4e0bf082f8730/docs/audit/phase2/parallel/S2/findings.csv#L6) · [S4-A20-P023-F03](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L48)

D · [contracts/pipeline-test-gate/v1/src/gate-decision.ts:40-50,85-97,115-120](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/contracts/pipeline-test-gate/v1/src/gate-decision.ts#L40-L50) · [contracts/pipeline-test-gate/v1/src/coverage.ts:98-112](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/contracts/pipeline-test-gate/v1/src/coverage.ts#L98-L112) · [skills/nova/core/test-gates/remote-result-authority.ts:72-80,152-161](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/nova/core/test-gates/remote-result-authority.ts#L72-L80) · [gitops/platform/familyclaw-initialization/telegram-enrollment.yaml:37-45,65](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/platform/familyclaw-initialization/telegram-enrollment.yaml#L37-L45) · [gitops/platform/familyclaw-initialization/telegram-enrollment.mjs:66-79](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/gitops/platform/familyclaw-initialization/telegram-enrollment.mjs#L66-L79)

**IMPROVE** · Nova bindet Pflicht-AC, Revision und Ergebnis. Forge liefert Implementierung, Echo beurteilt Änderungen, Buster prüft unabhängig. Reasoning nur bei fachlicher Mehrdeutigkeit. Fehlende Evidenz nicht als Codefehler zurückgeben. Bei passed, failed, skipped, advisory, leer und expired nur echte Pflichtwirkung freigeben. Alte boolesche Sicht erst ohne entscheidende Leser entfernen. Bei Regression Freigabe stoppen und Rohbelege erhalten.

## J09 · Dispatch

Die Queue hängt am Kontext, pro Signal entsteht eine neue Hülle. Startabstand, Session-Wiederanschluss und Rollenziele liegen auf unterschiedlichen Ebenen. Der E2E-Grantfall umfasst sechs Ziele und belegt keine produktive Rollenzuordnung.

[S4-A16-P005-F01](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L24) · [S4-A16-P005-F02](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L25) · [S4-A16-P005-F03](https://github.com/datrab/kubeclaw/blob/b6f796f0040ed0263b8e4c2c9cf5a0809389b1b3/docs/audit/phase2/parallel/S4/findings.csv#L40)

D · [skills/common/plugins/runtime-dispatch/src/openclaw.ts:185-243,270,282-300](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/runtime-dispatch/src/openclaw.ts#L185-L243) · [skills/common/plugins/runtime-dispatch/src/openclaw-cleanup.ts:7-14](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/runtime-dispatch/src/openclaw-cleanup.ts#L7-L14) · [skills/common/plugins/runtime-dispatch/src/openclaw-session.ts:73-93,123-131,150-159](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/skills/common/plugins/runtime-dispatch/src/openclaw-session.ts#L73-L93) · [tests/verification/e2e/run-v2-production-pipeline.mts:92-124,241-401](https://github.com/datrab/kubeclaw/blob/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/tests/verification/e2e/run-v2-production-pipeline.mts#L92-L124)

**REFACTOR** · Dispatch verwaltet Startabstand je Controller, Nova das Gesamtbudget. Je Rolle nur vereinbarte Ziele. Ein langsamer Controller darf einen zweiten nicht anhalten. Vor Ersatz durch Job-Admission gemeinsame und getrennte Controller, Abbruch und fremdes Ergebnis testen. Null Unterschreitungen und keine Abnahme fremder Identität. Bei Rücknahme neue Starts drosseln und bestehende Sessions abgleichen.

## J10 · Graphbildung und Dateibesitz

J01 und P01 beginnen schon vor der Laufzeit. Der Compiler prüft Besitzpräfixe und Anforderungsbezüge, sortiert Module stabil und verbindet die nächste Implementierung mit dem vorherigen Test. Die Breite ist 1. Der HTTP-Testgraph kann unabhängige Module hinter der vorigen Forge einordnen. Beide Wege publizieren über einen gemeinsamen Stand. Die Abgabe verlangt dagegen den Endstand je Modul. Q004, R2S1/A09-P012.md 24–32,56.

Belege · S3-A08-P003-F01 · S2-A03-P004-F01

D · `skills/nova/project/compiler.ts:56-85,89-150,180-192` · `skills/nova/project/coverage.ts:41-66` · `tests/verification/e2e/run-v2-production-pipeline.mts:181-192,594-657` · `contracts/delivery-manifest/v3/src/index.ts:126-135`

**REFACTOR** · Nova plant harte Verträge, Schreibkonflikte einschliesslich gemeinsamer Lockfiles und Publikationsfolge getrennt. Erst Prüfungen unveränderlicher Modulstände in eigenen Jobs überlappen. Forge schreibt, Echo und Buster prüfen separat mit vorab festgelegten AC und unabhängig entwickelten Tests. Spezialgraph erst bei gleicher HTTP-Abnahme, eindeutigem Integrationsdigest und null Starts vor erfüllten Kanten abbauen. Bei Konflikten neue Runs seriell starten.

## J11 · Reparatur nach Finalprüfung

R2S1/A09-P012.md 31,57 meldet bei injiziertem request_fix für Blueprint und drei Finalstufen achtmal STAGE_REMEDIATION_UNDECLARED in Erstentscheidung und Replay. test-api besitzt einen Rückweg. Q014. Davon getrennt ersetzt Sync fehlende Arrays durch leere. Preflight kann früher ablehnen. Kein realer Fehlerlauf belegt.

Belege · S3-A09-P003-F01 · Q003 · S5-A07-P005-F01

D · `skills/nova/project/compiler.ts:73-85` · `skills/nova/project/coverage.ts:44-56` · `skills/nova/project/source.ts:49-65` · `skills/nova/plugins/blueprint-sync/src/stage.ts:27-28,56-59` · `skills/nova/core/lifecycle/reducer.ts:86-89` · `skills/nova/core/lifecycle/recovery-state.ts:50-70`

**IMPROVE** · Nova validiert zulässige Rückwege vor Dispatch. Fehlende Pflichtbelege blockieren. Nur bei fachlich mehrdeutigem Ziel entscheidet ein Reviewer, niemals automatisch das letzte Modul. Alle acht Varianten plus fehlende und leere Arrays gegen Erstlauf und Replay prüfen. Bei Abweichung Journal sperren, vorherigen Graph samt Leser behalten.

## J12 · Projektfreigabe und Wiederanlauf

Ein bestandener Bericht mit nicht blockierenden Findings führt in den Freigabepfad. Blocking wird zuvor abgewiesen. Bei Findings erfordert approved einen Grund, den das generische Beispiel nicht erläutert. Erneute Berechnung von expiresAt verändert die Anfrage. Nach simulierter Publikationsstörung scheitert gleicher Schlüssel am Vergleich, neuer Schlüssel erzeugt zweiten Wait. Direkte Adapterprobe R2S3/A09-P007.md 28, kein Beleg automatischer Wiederholung. J03 betrifft die andere Seite des Commits.

Belege · S3-A09-P007-F01 · S3-A09-P007-F02 · S1-A07-P003-F01 · S3-A08-P003-F02

D · `skills/nova/project/source.ts:49-65` · `skills/nova/plugins/human-approval/src/architecture-approval.ts:51-60,87-98,113-133` · `skills/nova/plugins/human-approval/README.md:23-48` · `skills/nova/plugins/human-approval/src/stage.ts:19-54` · `skills/common/plugins/wait-store/src/adapter.ts:213-222`

**REFACTOR** · Nova liest bestehenden Wait samt Frist, Version und Entscheid wieder und gleicht Publikation ab. Kein Job-Retry darf einen zweiten Entscheid auslösen. Erst nach Antwortverlust und Neustart genau ein Wait und ein gültiger Entscheid oder explizite Sperre. Bei Regression ursprünglichen Schlüssel und manuelle Klärung erhalten.

## J13 · Projektimport und Graphänderung

Die Scaffold-Prüfung baut Modul- und Gate-Mengen pro Modul neu auf. Das Scaffold akzeptiert im Test Selbstkante und fehlende Reihenfolge. Der Compiler weist die Selbstkante ab. Import verlangt Version 1 und neue Run-ID, verwirft Laufzeitstatus. Resume prüft gespeicherte Modi und den Graph. Q010/Q011, R2S1/A09-P012.md 26,32,58 und R2S5/A09-P014.md 39–40. Historischer Leser und Neulauf haben verschiedene Verbraucher.

Belege · S3-A09-P013-F01 · S5-A09-P014-F01 · S5-A09-P014-F03 · S5-A09-P014-F04 · S3-A08-P003-F01

D · `skills/nova/project_setup/tools/progress-scaffold-validation.ts:70-83,111-118,154-174` · `skills/nova/project/compiler.ts:137-150` · `skills/nova/project/legacy-import.ts:26-43,48-74` · `skills/nova/project/cli.ts:14-16,33-37` · `skills/nova/project/recovery.ts:36-51` · `skills/nova/project_setup/progress-json.md:28-47` · `skills/nova/core/execution/engine-run.ts:21-33`

**KEEP** · Die beiden Mengen können je Eingabe einmal gebildet werden, sofern identische Diagnosen erhalten bleiben. Der versionierte Resume-Leser erhält bestehende Runs. Übernahme fremder Laufzeitdaten beim Import würde diese Garantie aufheben. Neue Graphversion nur mit explizit weiterverwendbaren, invalidierten und laufenden Versuchen zulassen. Selbstkante, Nullmodul, geänderte Kante und Neustart prüfen. Decoder erst nach null fortsetzbaren Altständen und Archiv-Restore entfernen. Vorherigen Leser mit Originalsnapshots zurückspielen.

### S7-AC7 · Gegenprobe zur Planung

Zu J10, Q004 und S3-A08-P003-F01. D skills/nova/project/compiler.ts:137–150 in V8 ohne Typangaben und Non-null-Assertion. Zwei Maps mit ui,api und api,ui ohne Kanten. Erwartete und tatsächliche Reihenfolge beide Male api,ui. api mit Abhängigkeit api liefert PROJECT_DEPENDENCY_CYCLE, mit unknown PROJECT_DEPENDENCY_UNKNOWN:unknown. Das beweist die Sortierung. Die serielle Verkettung entsteht anschliessend in Zeilen 180–190.

Zusätzliche Grenzprobe zu J10 ohne neue Fremd-ID. D skills/nova/project/compiler.ts:116–118 begrenzt Module auf 128. skills/nova/project/source.ts:37–42 vereinigt Pflichtdateien und FORGE.md, skills/common/plugin-runtime/sdk/src/review-subject.ts:26–35 erlaubt 128 eindeutige Pfade. Isolierte V8-Probe des Compilerprüfers mit m0 bis m126 bzw. m127 ohne Substeps, jeweils ohne und mit arch.md. Ist 127, 128, 128, REVIEW_SOURCE_INVALID, wie nach Pfadgrenze erwartet. Kein vollständiger Projektlauf. **IMPROVE** · Vor Planung effektive Pfadzahl ausweisen. Erst nach Prüfung von Duplikaten, Substeps und 127/128/129 Pfaden bisherige generische Diagnose ablösen. Grenze beibehalten und keine Pfade abschneiden.

## J14 · Arbeitsstand vor einem Merge

**KEEP** · S6 D1/D3/D5

**D und bestätigte Beobachtung.** Forge braucht geschützte Quellbytes und einen eindeutig zugeordneten Rückweg. Fremder Attempt und falsche Bytes scheiterten ohne Änderung, beim gebundenen Merge stimmte der zweite Elternteil. Das zweite remove scheiterte. Beim lokalen Worker führte Antwortverlust nach Write trotz drei erlaubter Versuche zu einem Dispatch, Journalreferenz und null Removes.

`skills/common/plugins/git-workspace/src/operations.ts:12–48,75–113` · `skills/common/plugins/git-workspace/src/review-source.ts:6–40` · `skills/common/plugins/git-workspace/src/workspace-ownership.ts:22–34` · `skills/nova/plugins/implementation-agent/src/stage.ts:13–79,95–150`  
R3S1/A10-P001.md:16–17 S1-A10-P001-F02 · R3S4/A10-P003.md:20–22 S4-A10-P003-F02

**Vorschlag.** Lease, Parent, Digest und separate Cleanup-Quittung über jeden Wechsel des Ausführungsorts erhalten. Sonst kann eine Wiederholung einen fremden Stand übernehmen. J07/J10 um die Unterscheidung zwischen Merge und Freigabe des Arbeitsplatzes ergänzen.

**Abnahme und Rückweg.** AC04/05 und AC1003-B/R mit vertauschtem Owner, HEAD und verlorenem ACK wiederholen. Höchstens eine Wirkung, keine Freigabe ohne Quittung. Alte Zuordnung bis null offene Besitzer lesbar halten, bei Drift Arbeitsplatz sperren und am Journal abgleichen.

## J15 · Echo erneut prüfen ohne erneuten Modellaufruf

**KEEP** · S6 D5/D6

**D und bestätigte Beobachtung.** Beim Repository-Audit mit Adaptern folgte auf einen Dispatch ein Cachetreffer ohne weiteren Dispatch. Geänderter Inhalt und falsche Baselinegrösse wurden zurückgewiesen. Explizit leere Pfadauswahl kann bestehen. AC1108-R liefert mit bewusst abweichendem Executor zuerst last, beim Resume first aus dem Checkpoint. Beide Stränge beobachten die Differenz, Produktionshäufigkeit unbekannt.

`skills/nova/plugins/review/src/repository-audit-stage.ts:584–614,654–680` · `skills/nova/plugins/review/src/review-content-cache.ts:40–49,82–118,141–189`  
R3S1/A11-P007.md:16–17 S1-A11-P007-F01 S1-A11-P007-F03 · R3S4/A11-P008.md:22 S4-A11-P008-F01 · R3S5/A11-P016.md:33,47–65 S5-A11-P016-F03

**Vorschlag.** Gebundene Prüfung als Teil von J04 erhalten. Eine erneute Modellantwort wäre kein reproduzierbarer Abgleich. Quelle, ausgewählte Pfade, Policy, Protokoll und Laufzeit gemeinsam binden. Den endgültigen Befund mit der gespeicherten Antwort vergleichen.

**Abnahme und Rückweg.** repository-audit-stage und revalidation aus AC02/03 mit Zähladapter, leerem Scope, Inhaltswechsel und divergierender Rückgabe prüfen. Identisch genau ein Treffer, sonst keine Freigabe. Alte Belege isoliert erhalten, abweichende Revision neu prüfen.

## J16 · Urteil je Anforderung

**REFACTOR** · S6 D6

**D und bestätigte Beobachtung.** Echo unterscheidet fremde Quellen als incomplete. Ohne Vorschlag führen satisfied, unverified und violated zu leeren Folgen. Bei gleichem Fingerprint kann die erste sortierte Job-ID den Widerspruch entscheiden. Beim Dispatch mit maxRetries=1 ergaben unresolved einen und simuliertes unavailable zwei Aufrufe.

`skills/nova/plugins/review/src/scalable-review-verification.ts:142–167,179–195,364–389` · `skills/nova/plugins/review/src/scalable-review-execution.ts:28–50` · `skills/nova/plugins/review/src/review-verdict-policy.ts:29–52`  
R3S2/A11-P013.md:26–32 S2-A11-P013-F01 S2-A11-P013-F02 · R3S1/A11-P018.md:9–11 

**Vorschlag.** Nova braucht vor dem Reduzieren ein Urteil pro Pflichtanforderung. Belegprüfung, Scope und begrenzte Eskalation erhalten. Vorschlagserzeugung und Entscheidung trennen, damit eine neue Prüfrolle keine fremde Prioritätsliste ändern muss.

**Abnahme und Rückweg.** AC13-1 bis 3 und AC01–03 mit beiden ID-Reihenfolgen als feste Eingaben wiederholen. Widerspruch und fehlende Quelle sperren immer, unresolved einmal, unavailable bis zwei Versuche. Altprojektion bis Parität lesbar, bei Konflikt keine Übernahme.

## J17 · Pflichttest vor Testagent

**KEEP** · S6 D4/D5/D6

**D und bestätigte Beobachtung.** Buster liefert an Nova. Im Stage-Double schreibt passed zweimal, bei deaktiviertem Agenten ohne Dispatch, sonst mit einem. failed und cancelled schreiben einmal ohne Dispatch, fremder Run gar nicht. completed mit leerem Pflicht-JUnit scheitert. Ein vorgeschaltetes skipped kann ohne geplante Begründung zum Gesamterfolg beitragen.

`skills/nova/plugins/buster-quality-gate/src/stage.ts:14–70` · `skills/nova/core/test-gates/remote-result-authority.ts:70–81,140–189` · `skills/buster/engine/test-gates/runner.ts:494–538,1469–1513`  
R3S5/A12-P012.md:11–18,28–37 S5-A12-P012-F02 · R3S3/A12-P010.md:32–33,60–69,91–92 S3-A12-P010-F01 · R3S2/A12-P008.md:19 

**Vorschlag.** Bericht vor Reasoning und eindeutige Pflicht-ID bewahren. Ein Modell kann fehlende Ausführung nicht beglaubigen. Unabhängige Testautoren fixieren Plan, Belegtypen und zulässige Ausnahmen vor Implementierung. Nova prüft Ausnahmen gegen die Planrevision. Opt-out allein beweist kein Replay.

**Abnahme und Rückweg.** AC12-B und AC08-B mit null, einem und doppeltem x, Skip ohne Grund, nur Skips und errored jeweils blocking/advisory. Keine unbelegte Pflichtlücke grün. Nach erstem Write und nach Dispatch abbrechen, bestätigte Bytes ohne Modell erneut auswerten. Bei unklarer Quittung Altbericht nur anzeigen und sperren.

## J18 · Versand, Arbeit und dauerhafte Ablage

**REFACTOR** · S6 D1/D3

**D und bestätigte Beobachtung.** Früher Reject kann die Fixture eines späten Tasks verfehlen. Fehler beim Speichern nach Arbeit und Fehler nach dauerhafter Ablage haben verschiedene Wiederanlaufpunkte. Beim 404-Double erschien GET, POST, POST, POST. Das belegt keine mehrfach ausgeführte Arbeit.

`skills/buster/engine/test-gates/runner.ts:865–899,1045–1052,1613–1620,1640–1668,1703–1712,1847–1863` · `skills/nova/core/test-gates/dispatch-operation.ts:38–54` · `skills/nova/core/test-gates/remote-dispatch-store.ts:1–152`  
R3S2/A12-P008.md:13–21 S2-A12-P008-F01 S2-A12-P008-F02 · R3S3/A12-P010.md:48–71 S3-A12-P010-F02

**Vorschlag.** J03/J09 konkretisieren. Buster wartet laufende Tasks vor Cleanup ab und quittiert das gespeicherte Ergebnis. Nova gleicht stabile ID, Digest und Journal vor Neuversand ab. Ein zusätzlicher Scheduler würde die fehlende Quittung nicht ersetzen.

**Abnahme und Rückweg.** Zwei Tasks, einer spät, einer reject, Speicherfehler vor und nach Commit, verlorenes ACK. Null vergessene Fixtures, je Schlüssel eine Wirkung oder explizit unklar. Nur neue Läufe umstellen, bei Abweichung alten Stand für neue Läufe nutzen. Retention bleibt offen.

## J19 · Fixture nach Absturz wiederfinden

**KEEP** · S6 D2/D3

**D und bestätigte Beobachtung.** Fünf Journaltests decken unter anderem SIGKILL, konkurrierende Reservierung und Recovery ab. Ohne Besitznachweis drohen verwaiste Ressourcen. Readiness akzeptierte passed plus Fehlzähler. Der frühe Pod-Pfad meldete bei a und b das angeforderte a. Spätere Kontrollen begrenzen die Aussage. Query-Timeout kann als failed erscheinen.

`skills/buster/engine/test-gates/native-fixture-journal.ts:83–95,159–164` · `skills/buster/engine/test-gates/native-fixture-state.ts:67–71` · `skills/buster/engine/test-gates/kubernetes-fixture-runtime.ts:851–884` · `skills/buster/engine/test-gates/kubernetes-runtime-security.ts:145–168` · `skills/buster/plugins/kubernetes-fixture/src/provider.js:157–177`  
R3S4/A12-P006.md:20–30 S4-A12-P006-F01 · R3S1/A12-P005.md:24–25 S1-A12-P005-F01 · R3S2/A13-P010.md:20–24 S2-A13-P010-F01

**Vorschlag.** Reservierung, Quoten und Wiederöffnung unabhängig vom Backend sichern. Bei Buster beobachtete Identität getrennt von Soll und Lease ausgeben, technische Störung vom fachlichen Fehlschlag unterscheiden. Setup ohne Testfälle gesondert spezifizieren.

**Abnahme und Rückweg.** AC1206-J, AC125-A/B und AC13-10A–C mit Lease-Wechsel und widersprüchlichen Summen nach Reopen kombinieren. Keine fremde Identität und kein grüner Fehlzähler. Altes Journal bis erfolgreichem Restore behalten, unklare Lease sperren. Kein realer Clusterbeleg.

## J20 · Revisionsfeste Modulprüfung

**KEEP** · S6 D5/D6

**D und bestätigte Beobachtung.** Lint prüfte Commit a trotz Arbeitsdatei b, räumte nach Throw auf und erkannte Rück- und Selbstkante unabhängig von der Reihenfolge. Das schützt parallele Änderungen vor Verwechslung. Beim Hadolint-Double blieb ein Objekt statt Array ohne Befund. Einen leeren Toolbericht akzeptierte die direkte Stage trotz strengerem Validator.

`skills/nova/plugins/lint/src/candidate.ts:7–27` · `skills/nova/plugins/lint/src/engine/architecture-tools.ts:20–119` · `skills/nova/plugins/lint/src/engine/container-yaml-tools.ts:12–62` · `skills/nova/plugins/lint/src/stage.ts:29–54,83–102`  
R3S2/A14-P005.md:20–28 S2-A14-P005-F01 · R3S3/A14-P009.md:28–52 S3-A14-P009-F01

**Vorschlag.** Kandidat und Zyklenerkennung für Modulgrenzen bewahren. Adapter prüft Form, Nova vor dem Schreiben Digest, anwendbare Werkzeuge und Vollständigkeit. Keine Aussage über tatsächlich vorhandene Produktzyklen.

**Abnahme und Rückweg.** AC05-C mit a→b, Rückkante und Selbstkante permutieren. Gültiges leeres Array zulassen, Objekt, fremden Digest und fehlendes Pflichtwerkzeug sperren. Gleiche Fixtures vor Wechsel gegen beide Versionen laufen lassen, bei Drift alten Prüfstand pinnen und Freigabe halten.

# Runde 4 · T04–T06 · S7-AC14

D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Prüfer B hat die 50 A23-Berichte und 164 Blob-IDs mit GitHub fetch_file geprüft. Pnnn verweist auf den kompletten Bericht und dessen AC am Fixstand R4T04–06 einschliesslich Eingaben, Werkzeugen und D-Zeilen. Die Laufwerte sind übernommene Gegenproben. Die Abnahmekriterien sind offen.

## J21 · Reproduzierbarer Graph · KEEP

P043, Q008 als historischer Kontext. skills/nova/core/execution/engine-snapshots.ts:19–31,68–121 und graph-build.ts. Bei umgekehrter Modulfolge sind 13 Stages tiefengleich, unbekannte Kante und Zyklus scheitern. Andere ID führt zu RECOVERY_PIPELINE_ID_MISMATCH, zweiter Write zu RUN_ALREADY_EXISTS. Ohne diese Bindung könnte ein Neustart Arbeit gegen einen veränderten Plan freigeben.

Abnahme mit Nova als Orchestrator. Alten Versuch nach Neustart exakt rekonstruieren. Als Hypothese für P15 eine Folgeversion mit Vorgänger-Digest und zusätzlichem unabhängigen Modul prüfen. Nur abhängige Belege neu verlangen, bei veraltetem Vorgänger oder Zyklus alte Version aktiv lassen. Reale Graphänderung während eines Laufs bleibt unbelegt.

## J22 · Bedienvertrag und Datenbesitz · IMPROVE

P029,045,048,081,082. scripts/deploy.sh:533–550,2763–2777,2804–2835,2858–3066. 39 Dispatcher-Namen stimmen. P029 F03 (P1) zeigt dennoch bei anderer Eingabe als yes bzw. destroy einen Abbruch mit Exit 0. Die Rest-PVC-Auswahl umfasst den Namespace und kann fremde Daten betreffen. Siehe auch S5-A21-P108-F01. 348 gemeinsame, 132 alte und drei neue Skripte begrenzen die Verlässlichkeit statischer Listen.

Vor Ausführung Ziel, Besitzer und Sicherung zeigen. Mit fremdem PVC im selben Namespace muss dieses erhalten bleiben. Abbruch maschinenlesbar und ohne Wirkung, nach Unterbrechung Bestand vor Wiederholung abgleichen. CLI am effektiven Rollenpin inklusive Prism-Schalter, Fixture-Ausnahme und Overwrite gegen Manifest prüfen. Keine echte Löschung ausgeführt. Externe Aliasnutzer vor Entfernung ermitteln.

## J23 · Aufbewahrung bis zur Übernahme · IMPROVE

P051 und P064 je F01 (P1), P074,060. skills/buster/engine/test-gates/run-retention.ts:20–30,64–80,117,150 und run-records.ts:19–45, skills/nova/core/test-gates/remote-result-import.ts:229–260. AC-T05-051 zeigt ohne ACK bei retain_days=2 bereits an Tag 2 Löschung gegenüber Tag 14 im Standard. Geschützte Jobs bleiben. Das alte store.json verfehlt die Ablage jobs/<SHA256(jobId)>/run.ndjson samt results. Ein verspäteter Import kann den Beleg verlieren.

AC-T05-064 und D remote-plan-runtime.ts:52–53 im Buster-Testgate starten die Sammlung sofort und alle 60 Sekunden. run-retention.ts:124–154 legt vor dem Entfernen eine dauerhafte Quittung an und prüft beim Wiederanlauf auch fehlende Header. Daher vor konsistentem Snapshot Schreiber und Sammlung anhalten, jobs samt results und receipts zusammen sichern. Beim Restore eine nach Headerverlust unterbrochene Löschung nur bei Fälligkeit, Ruhe und fehlendem Schutz idempotent fortsetzen. Quittung und Replayfenster prüfen, kein doppelter Import.

Journal je Job und ACK erst nach vollständigem Import bewahren. Vertrag für Ablauf ohne ACK ausdrücklich festlegen. Abnahme per isoliertem Restore vor ACK, vollständige Ergebnisbytes und Digests vergleichen, Konflikt 409, fehlenden Plan oder Stage ohne Quittung beantworten. ACK und späteres 410 zeitlich getrennt belegen. Beim Neustart startup-status vom schreibenden startup trennen (charts/kubeclaw/templates/deployment.yaml:833–846,977–1010). Keine reale Wiederherstellung nachgewiesen.

## J24 · Zustellgrenzen für Beobachter · KEEP

P010,023,039,071. skills/nova/core/telemetry/observers.ts:51–108, core/execution/pipeline-loop.ts:49,142 und run-decisions.ts:77,100,126 unter skills/nova, skills/common/plugins/telemetry-observer/plugin.json:11–42. 31 statt 27 Abos, 27 statt 13 Eingangstypen. run.resumed und stage.scheduled haben Produzenten, run.waiting und run.paused sind im Kern nicht belegt. Ein Typ allein rechtfertigt keine Zustellzusage.

Bewahren, weil optionale Diagnose ausfallen darf und verpflichtende Zustellung die Freigabe beeinflusst. Abnahme mit und ohne Observer, Grant und Redaktion prüfen. best_effort isoliert den Ausfall, required sperrt. Bei Sequenzkonflikt stoppen. Nach Checkpoint keine Doppelzustellung, verlorene Projektion ohne erneute Fachaktion aufbauen. Keine globale Exactly-once-Garantie.

## J25 · Ausführbares Plugin-Beispiel · IMPROVE

P014,016,017,021,047,078. Q009 als historische Lint-Anweisung. skills/buster/plugins/container-build/plugin.json:32–56 deklariert zusätzlich image-manifest. skills/common/plugin-runtime/sdk/src/runtime-agent-task.ts:14–27 unterscheidet terminalOnly ohne Datei von atomarer Ausgabe. 1024 × é akzeptiert, 1025 abgelehnt. Die Beispiele können dadurch trotz erfolgreichem Standardfall eine aktive Variante verlieren.

Abnahme minimal-stage per npm test einschliesslich requested_failure (2/2). Handler ohne optionalen Observer betreiben. Ungültige Ein- oder Ausgabe ablehnen, Rollenprobe befristen. Nach Neustart keine Teildatei als Antwort akzeptieren. Tatsächliche externe Plugin-Nutzung offen.

## J26 · Rollen und wirksame Zugriffswege · IMPROVE

P049,065,067,068,072,080. gitops/production/prism-control-access/resources.yaml:11–22 erlaubt Nova zu Control TCP 8443. packaging/runtime/roles/buster.json:32 ordnet command-runner Buster zu. skills/worker/core/worker/trust.ts:20–51 und P072-J (44/44 lokal) tragen die Peer-Prüfung. Falscher Peer und abgelaufener Claim dürfen keine Annahme auslösen, Neustart keine zweite. Ops-Auswahl aus Chart und Modellversion aus aktivem Pin prüfen. Reale Erreichbarkeit bleibt offen.

Prism separat testen. skills/prism/storage/index.ts:25–61 enthält 19 statt 17 Migrationen. studio/app.tsx:360–362,723,836,939 aus P080 zeigt die Bediengrenze. Chat allein darf weder Präferenz noch Freigabe erzeugen. Explizit speichern und Sitzung nach Neustart prüfen. Keine Gleichsetzung mit der offenen Präferenzentscheidung.

## J27 · Überholte Pflichtrezepte · REMOVE

P002,009,019,032,033,050,056,089–091. Nur die Verpflichtung zu alten AP08- und Generatorrezepten streichen, wenn alle aktuellen Leser erfasst sind. 0/6 AP08-npm-Einstiege und fehlende Quellen bei Q021. .github/workflows/docs-checks.yaml:18–28 über package.json:195–203 zu scripts/docs-reader/build.mjs:11–52,66–70 übernimmt auch Evidenz als Bestand. Ein erfolgreicher Build belegt keine Regeneration.

Dokumentationsverantwortliche prüfen vorab CI, manuelle Nutzung und externe Aufrufer. Ohne altes Ledger müssen Reader, Assets, Diagnose für fremde jobId aus dispatch-operation.ts:13 (P032), negative Parserfälle, Buster-Vorlage und drei passende Abschnitte aus scripts/docs-product-pipeline-reference.mjs:143–162 reproduzierbar bleiben. Bei Lücken historischem Pin folgen und Ablösung aussetzen. Q039 separat prüfen.

## J28 · Offline-Herkunft · REFACTOR

P007,092,093,097,099,100,103,125. scripts/docs-generate.mjs:259,546–553 nur ohne currentSelected. scripts/docs-api-documentation-role-custody.mjs:11876–11894,32755–32769,32812–32832 zeigt 181/345 gleiche Zweckinputs, 136 negative und 28 Fehler. scripts/docs-api-schema-authorities.mjs:107–137 liefert nach Helm-SIGTERM beim Folgeaufruf MISSING ohne erneute Prüfung.

Je Version und Feature eine geprüfte Quelle. Digest, Modus und Mehrfachpfade gegen unabhängige Erwartung prüfen. Parserfrist und Signal getrennt melden, alle Abweichungen sammeln. Erst vollständige Prüfung cachen. Nach Unterbrechung muss der Zweitlauf dem frischen Lauf entsprechen. Externe Wiederverwendung des historischen Generators offen.

## J29 · Empfänger und Fundstelle · REFACTOR

P115–118. scripts/docs-api-product-scope.mjs:880–928 und scripts/docs-kubernetes-core-receiver-contracts.mjs:2129–2133. P115-D liefert ohne zweite Expansion denselben SHA256-Anfang fb93c108. P118 findet drei überlange Bereiche und 73 Wiederholungen. Doppelte Expansion erschwert die Zuordnung zur Quelle.

Abnahme je Version, Kind und Pfad. Typwechsel auch bei bekanntem Go-Typ verwerfen. Null von fehlend unterscheiden, wiederholte Anreicherung bytegleich und Quellbereich exakt. Reale Serverannahme separat prüfen.

## J30 · Eindeutige Statusverweise · IMPROVE

P131,132. scripts/docs-status.mjs:25–105,108–169. Fremde Abhängigkeit abgelehnt, Integrations-ID gleich Original zugelassen, P0 auf P3 unsichtbar und gleiche Titel kollidieren. Am alten Pfad 0/15 Tests, nur in angepasster Wegwerfkopie 15/15. Die aktive Projektion kann dadurch einen anderen Eintrag zeigen.

IDs und Anker global eindeutig, Priorität einmal pflegen. Gleiche Titel mit getrennten IDs darstellen. Widersprüchliche Disposition vor Veröffentlichung sperren, nach Neustart identisch neu rendern. Unveränderten Testpfad vor Übernahme bestätigen.

## J31 · Gespeicherte Graphsemantik · KEEP

R5T04 A24-P020 AC-03–06. skills/nova/project/cli.ts 33–36 wählt für neue Kompilierung v3, compiler.ts 156–161 hat einen Legacy-Default, recovery.ts 37–51 folgt dem gespeicherten Graphen. Erhalten werden diese Revisionsbindung und Ablehnungen. Erneutes Kompilieren beim Resume könnte andere Pflichten einfügen. Sechs Vorgängerfälle und zwölf Kombinationen am historischen Vergleich prüfen (Vor-v3 84e849db6453ee73e41425cf4ac3c82e0b7c6004 und Proof f3ddec16b5a1c2787e956b5bc9d1556281660831 ausserhalb D, genaue Artefakte AC-03).

J21/L24 ergänzen. Nach Defaultwechsel gespeicherte Bytes und Reihenfolge vergleichen, unbekannte Selektoren sperren, ungültiger Summary-Modus vor jedem Read stoppen. Erster Versuch darf ohne Basis beginnen, Remediation ohne zertifizierte Baseline muss stoppen. Erst nach Migration oder Abschluss aller alten Läufe und erprobter Rückkehr den alten Leser aus der aktiven Auswahl lösen. Kein alter Default für neue Läufe.

## J32 · Bedienung ohne Drag · IMPROVE

R5T02 A24-P012 AC-T02-012-A. Mobile src/main.tsx 52–109 und Browser-Fixture konsumieren lokale Liste und Zähler. Feldbearbeitung und explizite Aktionen auch im kompakten Studio mitführen. Ein reiner Drag-Test verlöre diese Alternative. H=heading, S=status, B=button-1, S2=Kopie. Einfügen, Kopieren, hoch, runter, letztes löschen muss HSB → HSBS2 → SHBS2 → HSBS2 → HSB liefern. Nach Reload erneut einfügen erzeugt heute zweimal button-1. Identität aus dem gespeicherten Dokument sichern. Nach Einfügen, Herunterschieben und Löschen fehlt S. Hoch darf HB und Revision nicht ändern (heute BH). Defektes JSON sichtbar und ohne Überschreiben zurückweisen, nach bestätigter Speicherung neu laden. Kein zweiter Speicher neben Studio.

## J33 · Identität an der Editorgrenze · KEEP

R5T02 A24-P018 AC018-A/C und P019 AC019-A, tests/adapter.test.ts 26–83. Beim Zonenwechsel bleiben title, status und grid als IDs erhalten, die Kopie erhält eine frische Kind-ID. Freies setData und Identitäts- oder Typwechsel bei replace ablehnen. Reine UI-Aktionen ohne Dokumentoperation belassen. Sonst verlören gespeicherte Referenzen ihren Bezug. Diese Fälle als Vertrag an der aktiven Slot-Projektion wiederholen, zusätzlich Referenzen und Views nach Kopie und Reload vergleichen. Der Spike hat einen synthetischen Vitest-Verbraucher. Die Invarianten rechtfertigen keine Übernahme seines Baum-Editors.

## J34 · Baumänderung beim Dokumentbesitzer · REFACTOR

R5T02 A24-P018 F01–03. src/adapter.ts 13–42,78–99 und domain.ts 54–96 teilen verschachtelte Werte bzw. bearbeiten Topologie selbst. Studio hat bereits app.tsx 772–808 → projection.ts 18–45 und puck-adapter.ts 194–287 → domain/index.ts 36–58,68–112 mit Nachfahrensperre und duplicate.ts 53–68. Adapter auf Übersetzung begrenzen, gültige Operationen und Batch-Atomarität dort am aktiven Domain-Vertrag prüfen. Keine zweite Baumlogik. Belegte IDs einmal pro Kopie sammeln und neue ergänzen, Aufwand bei wachsendem Baum messen. Vorteil noch Hypothese.

S7-AC18 · AC-Z-PUCK an D wiederholt. Node 24.24.0, node --input-type=module, applyOperation aus spikes/prism/puck-adapter/src/domain.ts:54ff. Je frische Stack-Knoten mit leeren props und children, root(a(b),c), Revision 0, node.move für a an Index 0. Nach c wie erwartet c(a(b)) unter root. Nach b statt Ablehnung nur c unter root, beide Male Revision 1. Für Nachfahren, ungültigen Index oder doppelte Kind-ID keine neue Revision zulassen. Ändern projizierter verschachtelter Props darf Quelle nicht verändern. Kein Nachweis desselben Fehlers im Studio.

## J35 · Ausschluss vor Rangbildung · KEEP

R5T03 A24-P014 A/C. schema.sql 35–70 filtert vor Text- und Vektorrang, führt Treffer zusammen und löst Gleichstand über ID. Nach Neustart der Testdatenbank 9710 von 10000, keine der 290 gesperrten Zeilen. Diese Eigenschaft ist auch bei einem schnellen, aber ungenauen Ranking wertvoll. Ein nachträglicher Filter könnte erlaubte Treffer aus dem Top-K verdrängen. Im Produkt führt GET /v1/corpus/search über skills/prism/server/control-server.ts 865–905 zu corpus/index.ts 150–249. Andere Tabellen, ts_rank statt ts_rank_cd, Modellbindung im Hybridpfad und nachgelagerte Auswahl. Keine parallele SQL-Funktion übernehmen.

Unabhängige Sollmenge mit stärker gewichteten gesperrten, abgelaufenen und veralteten Revisionen prüfen. Text und Hybrid müssen vor und nach Neustart nur zulässige eindeutige IDs liefern, Modell und Metadaten berücksichtigen, Gleichstände bei unveränderten Präferenzen stabil halten. Ohne Vektor eigenen Textfall prüfen. Aktive Familienauswahl separat abnehmen. Der Spike belegt keine Produktleistung und entscheidet U01 nicht.

## J36 · Preview an den aktiven Vertrag binden · REFACTOR

R5T03 A24-P007/015/016. package.json 29 startet über Playwright die Demo auf 4173/4174. server.mjs 10–48 prüft die beiden Nachrichtenrichtungen unterschiedlich. AC-A24-P015-FLOW zeigt A,B,A bei stets Sequenz 1, wirkungsloses Reset und Anzeige eines unbekannten Typs mit 8204 Nutzlastzeichen. Der aktive Empfänger skills/prism/studio/app.tsx 109–119,812–817 bindet dagegen die Quelle an das aktuelle Frame und verarbeitet Auswahl und Aktionen über preview-selection.ts und flows.ts mit srcDoc. Den Demo-Kanal nicht als zusätzlichen Produktvertrag einführen.

Die zuständige Studio-Funktion soll Auswahl und erlaubte Zustandswechsel mit eigenem Eingabevertrag testen. Nur falls der Demo-Ladekanal weiter benötigt wird, je Sitzung streng steigende Folge, tatsächliches Reset und Typ-/Grössengrenze beider Richtungen verlangen. Danach gültige Folgeaktion genau einmal sichtbar. Sonst nur die relevanten Fälle U28 übertragen. Bis Parität und aktualisiertem Root-Aufruf bleibt die Demo rückholbare Referenz. Offene Frage ist die nötige Reihenfolge bei Ansichtswechsel im Studio.
