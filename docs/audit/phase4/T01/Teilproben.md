# T01 · Ergänzende Gegenproben an D

## E03 · Veraltete Projektion nach Reparatur

Node 24.24.0, im D-Root je `LC_ALL=en_US.UTF-8 timeout 20 node --input-type=module < replay` und `LC_ALL=cs_CZ.UTF-8 timeout 20 node --input-type=module < replay`. Eingabe replay wie folgt. ExecutionGraph mit unabhängigen IDs ch,d,h, Typ test.<id>, leerem input und config, maxAttempts 4, maxRemediationCycles 2, timeoutMs 1000. snapshot('t01',2) hat beide Male sha256:4f64e0b25f38bbd9f0e7f82ba5f79fd38858a0e85ad94768cf5c5dc7e388096e. ready mit zwei leeren Sets bietet ch,d,h bzw. d,h,ch an. Gleicher Snapshot garantiert keine identische erste Zweiergruppe. Das betrifft die Auswahl vor Dispatch. Der Modellcache ist eine andere Messstelle.

Für den zweiten Graphen p mit Breite 2 sind b und c Kinder von a, d ist unabhängig. b.on.request_fix zeigt auf a. In lifecycle-event.v2 zuerst a und d mit stage.succeeded, attemptsUsed 1 und facts.revision keep, dann für b und c je stage.started und attempt.created Nummer 1. Je Präfix eine neue strukturierte Kopie an recoverStageStates(definition,records,runId,'nova') übergeben. Jeweils result in attempt.completed für b mit request_fix und Grund quality sowie für c mit passed und facts.revision old. Anschliessend stage.succeeded von c, stage.waiting von b mit repairRequest(stages,'b','a',1,resultB), dann verspätet denselben Erfolg von c zuführen.

| Run | erstes Ende | zweites Ende | Projektion c | Reparatur projiziert | verspätetes c |
|---|---|---|---|---|---|
| t01-bc | c pending | pending | succeeded old | pending | succeeded old |
| t01-cb | c succeeded old | pending | succeeded old | pending | succeeded old |

Bei beiden Folgen bleibt d auf succeeded keep. Die beobachtete Versuchsnummer von b und c bleibt 1. Nach Reparatur ist a pending, b waiting. Die alte Projektion kann c wieder gültig erscheinen lassen. Das ist ein Befund am Zustandsleser bei synthetischen Präfixen. Der Live-Pfad sortiert Reparaturen zuletzt. Weder eine externe Fehlfreigabe noch ein tatsächlich verspäteter Worker sind damit nachgewiesen. Regression für den Neubau ab jeder Entwertung bis zur neuen Generation nur frische Fakten akzeptieren, d erhalten und b/c vor Zusammenführung erneut nachweisen.

## E04 · Unbeantwortete Anforderung und widersprechende Quellen

Unter skills/nova/plugins/review mit Node 24.24.0 `timeout 30 node --input-type=module < echo`. Eingabe echo nutzt die Deklarationen aus tests/scalable-review-verification.unit.test.mjs Z. 1–26 mit Import relativ zum Plugin. Ein Quelljob component:slice-1 und eine Pflichtanforderung component.correctness. parseEchoReviewOutput vor preflightScalableReviewResults. Bei leerem proposedFindings, inspectedEvidence mit reviewed-source und satisfied mit Nachweis, unverified ohne eigenen Nachweis sowie violated mit Nachweis akzeptiert der Parser jeweils den Bericht. Alle drei Ausgaben haben 0 Vorschläge, 0 Integritätsprobleme und 0 unvollständige Jobs. Ohne Resultat steht dagegen genau der Job unter incompleteJobs. Damit bleibt eine offene Anforderung aus dem Eingang im Ergebnis ungezählt. Kein Beleg einer tatsächlichen Nutzerantwort.

Zweiter Job component:slice-2 mit relatedIds [slice-2] und Digest c×64 zusätzlich zum ersten mit b×64. Identisches Finding an a.ts:1, buildScalableVerificationJobs mit Policy d×64 (je sha256). Je Verifikation korrekter Bundle-, Policy- und ProposalSet-Digest sowie Evidenz, dann reduceScalableReview einmal direkt und einmal nach JSON-Rundlauf in umgekehrter Eingabereihenfolge. confirmed/rejected ergibt 1/0, rejected/confirmed 0/1 und zweimal insufficient_evidence 0/1. Jedes Mal duplicateCount 1, keine unvollständigen Jobs und keine offenen Vorschläge. Der Digest bleibt je Paar beim Replay gleich. Die Zuordnung zu den IDs entscheidet, die Ankunftsreihenfolge ist unerheblich. Bei Konflikt beide Quellen und den Klärungsbedarf bewahren. Keine Aussage über zwei tatsächlich ausgeführte Modelle.
