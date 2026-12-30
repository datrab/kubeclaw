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
