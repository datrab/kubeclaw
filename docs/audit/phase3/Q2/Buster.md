# Q2 · Buster und fachliche Abnahme

Audit 226fa30102ef3cfbda5de83f013ca83aad1663d9, D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Separater Vergleich 09a8fe8d2d75a5148c74cba195b39fff7728d0c5. [Verträge und Gegenproben](Buster.json). Keine Betriebsfreigabe.

## AC Q2-B-HTTP · Zwei verschiedene Anfragen

Im HTTP-Diamond verlangt die kumulative Policy für playwright zwei verschiedene Backend-IDs. Vorwärts (tests/verification/e2e/) liefern http-diamond.mjs:3–19 und real-run-workspace.mjs:1362–1364 Aufgaben und Prüfkörper. run-v2-production-pipeline.mts:60–75,602–641 übergibt die Aufgabe je Modul an Forge und bindet den Modul-Buster an dessen Ausgabe. Bei Parallelität kann bereits der vorige Forge die Abhängigkeit erfüllen. Modul-Echo folgt den Modul-Bustern und sieht die auf Quellanforderungen reduzierte Policy (644–666). Final-Buster erhält die kumulative Policy, Final-Echo folgt und bekommt den Verweis auf die Gate-Entscheidung (654–657,702–732). Ein request_fix des Finalpfads verweist auf das letzte Forge-Modul, auch bei früherer Ursache (Q007, Zuständigkeit Q1). Keine Beobachtung eines Modellurteils.

Rückwärts verlangt coverage-result.ts:51–53 mindestens einen und ausschliesslich positive Checks. coverage.ts:97–111 wertet die Wirkung des Knotens aus. fixture-coverage.mjs:22,47–60 bindet die Anforderung an playwright. real-run-workspace.mjs:1048–1051 fordert keine einzelnen Testtitel. 1155–1163 prüft zunächst den Marker, http-diamond.mjs:22–43 prüft zusätzlich HTTP, DOM und Identitätswechsel. Ein einziger erfolgreicher Marker kann den Knoten erfüllen, wenn der zweite Fall übersprungen wird. Dies ist eine neue **Q2-Beobachtung zum Zusammenspiel** von S4-A13-P013-F01, J08, J17 und U12. Sie ist vom Skip eines ganzen Knotens (S3-A12-P010-F01) zu trennen. Der fest vorgegebene D-Prüfkörper enthält beide Tests ohne Skip.

### Lokale Gegenprobe

Node 24.24.0, Playwright 1.66.0. Der Download des zugehörigen Browsers 160 scheiterte. Ersatz Chromium 158.0.8127.0 aus @sparticuz/chromium. Erster Konfigurationsstart mit .js scheiterte im ESM-Projekt vor Testbeginn, .cjs korrigierte die Testumgebung. Die Tabelle zeigt echte Browserergebnisse mit lokaler Antwortsimulation und die danach isoliert aufgerufenen D-Funktionen provider().execute und decideResult. Soll für dieses AC ist allein die erste Zeile grün.

| Antwort und Prüfung | Exit | positiv/negativ/skip | Gate wie ohne Titelliste | Gate mit Pflichttitel |
|---|---:|---|---|---|
| verschieden, D | 0 | 2/0/0 | passed | passed |
| gleich, D | 1 | 1/1/0 | failed | failed |
| gleich, zweite Prüfung skip | 0 | 1/0/1 | passed | failed |
| gleich, zweite Prüfung erwartet Fehler | 0 | 2/0/0 | passed | passed |

Alle acht Coverage-Ergebnisse ohne Fehler in gateCoverageResultErrors. Ein erwarteter Fehler ist eine gültige Playwright-Konvention. Die fehlerhafte Zuordnung entsteht, wenn damit eine positive fachliche Zusage belegt wird. Das Projektergebnis, die Zahl ausgeführter Tests und die Erfüllung eines AC sind getrennte Aussagen. Testfehler oder falsche Erwartung am unabhängigen Referenzziel prüfen, Transportausfall als Ausführungsproblem klären. Erst bei gültiger Suite, richtigem Ziel und reproduzierbar falscher Antwort an Forge zurückgeben.

**Grenze.** Kontrollierte Änderung nur in der Testkopie. Der Capability-Rückgabewert trägt synthetische Metadaten. Die übrigen Knoten sind als erfolgreich gesetzt. Kein vollständiges Remoteobjekt, Worker, Rechte-, Import-, Echo- oder Liefernachweis. Ein grünes Teilgate ist demonstriert. Hieraus folgt keine beobachtete erfolgreiche Gesamtpipeline. Ohne Modell wiederholbar sind die Browserassertion, Auswertung und Coverage-Projektion. Gleicher Testcode auf verändertem Kandidaten verlangt neue Ausführung. Ändert sich die Zusage, zuerst ihre Bindung neu prüfen. Der Positionsindex in der Fall-ID ist kein stabiler Verlaufsbeleg.

### Reproduktion im frischen D-Arbeitsverzeichnis mit installierten D-Abhängigkeiten

In tmp/probe ablegen, Browserpfad an die lokale Installation anpassen. Vor jedem Durchlauf frische Evidenzordner. Die Zeilen für Marker und Proof direkt von D lesen. In der zusätzlichen Kontrollprobe zu AC107-3 ergibt die negative Prüfung ohne failures false und mit explizit leerem Array true.

```js
// prepare.mjs
import fs from 'node:fs';
import {browserProof} from '../../tests/verification/e2e/http-diamond.mjs';
const marker=fs.readFileSync('../../tests/verification/e2e/real-run-workspace.mjs','utf8').split('\n')[1161].trim().slice(1,-2)
fs.writeFileSync('browser.spec.ts',`import {test,expect} from '@playwright/test';
test.beforeEach(async({page})=>{
 let i=0;
 await page.route('http://fixture.invalid/**',route=>{
 let p=new URL(route.request().url()).pathname;
 if(p==='/api/status') return route.fulfill({json:{requestId:String(process.env.VAR==='ok'?++i:1).repeat(32)}});
 return route.fulfill({contentType:'text/html',body:p==='/'?'<head><link rel="alternate" href="/status.html"></head><body>REAL_E2E_NGINX_OK</body>':'<button id="refresh" onclick="update()">go</button><output id="request-id"></output><script>async function update(){document.querySelector("output").textContent=(await (await fetch("/api/status")).json()).requestId} update()</script>'})
 })
})
`+marker+'\n'+browserProof)
```

```js
// browser.config.cjs
module.exports={workers:1, timeout:7000,expect:{timeout:1200},use:{baseURL:'http://fixture.invalid',launchOptions:{executablePath:'/tmp/chromium'}}};
```

```js
// br.mjs
import {decideResult} from '../../skills/nova/core/test-gates/remote-result-authority.ts';
import {fixtureCoverage} from '../../tests/verification/e2e/fixture-coverage.mjs';
import {gateCoverageResultErrors} from '@kubeclaw/pipeline-test-gate-contract';
import {provider} from '../../skills/buster/plugins/playwright/src/provider.js';
import fs from 'node:fs';
import {readReusedCapabilityProbeResult as probe} from '../../tests/verification/e2e/check-real-e2e-capabilities.mjs';
process.env.REAL_E2E_HTTP_DIAMOND="1"
const policy=fixtureCoverage('scoped','a'.repeat(40),[{moduleId:'01-nginx',ownedPaths:['src/a']}],'cumulative');
const nodes=policy.requiredChecks.flatMap(c=>c.nodeIds.map(id=>({id,kind:'test',variation:{},skipReason:null,mode:'blocking',provider:{contractId:'kubeclaw.'+id+'@1'}})));
const job={jobId:'j',pipelineStageId:'final-buster',plan:{planDigest:'sha256:'+'1'.repeat(64),planId:'p',runId:'r',nodes,coverage:{policy,excludedNodeIds:[]}},sourceSnapshot:{revision:'c'.repeat(40),tree:'b'.repeat(40),archiveContentDigest:'sha256:'+'2'.repeat(64)}};
for(const name of ['ok','fail','skip','xfail'])for(const req of [false,true]){
const report=JSON.parse(fs.readFileSync('browser-'+name+'.json'));const folder='br-'+name+req;fs.mkdirSync(folder,{recursive:true});
const title=report.suites[0].title+' > deployed frontend presents successive backend request IDs';
const p=await provider().execute({configuration:{values:{projectDirectory:'.',configFile:'browser.config.cjs',url:'http://localhost',requiredTests:req?[title]:[]}},inputs:[],mode:'blocking',limits:{processes:6,artifactFiles:2,artifactBytes:100000},workspace:{repository:'.',evidence:folder}},{workspaceRoot:process.cwd(),invoke:async()=>({schemaVersion:'browser-playwright-result.v1',targetOrigin:'http://localhost',workers:1,artifacts:[],resources:{enforcement:'sampled'},exitCode:name==='fail'?1:0,report})});
const result={nodes:nodes.map(n=>({nodeId:n.id,state:'completed',outcome:n.id==='playwright'?p.outcome:'passed',finalAttemptId:n.id})),attempts:nodes.map(n=>({nodeId:n.id,attemptId:n.id,reports:[]})),cleanupErrors:[],resultDigest:'sha256:'+'3'.repeat(64)};
const d=decideResult(job,result);console.log(name,req,p.summary,d.state,gateCoverageResultErrors(d.coverage));
}
for(const failures of [undefined,[]])console.log('caps',probe({REAL_E2E_CAPABILITY_PROBE_RESULT_JSON:JSON.stringify({ok:true,checks:[{ok:false}],failures})}).ok);
```

```sh
node prepare.mjs
sed "s/^test('deployed/test.skip('deployed/" browser.spec.ts >skip.spec.ts
sed "s/^test('deployed/test.fail('deployed/" browser.spec.ts >xfail.spec.ts
for VAR in ok fail skip xfail; do
  spec=browser
  case "$VAR" in skip|xfail) spec="$VAR";; esac
  VAR="$VAR" ../../node_modules/.bin/playwright test "$spec.spec.ts" -c browser.config.cjs --reporter=json >"browser-$VAR.json"
  echo "$VAR $?"
done
node br.mjs
```

Bestand separat ausgeführt, jeweils aus dem Repository-Verzeichnis. D mit node --test tests/verification/e2e/fixture-coverage.test.mjs 1/1 (Git-Basis und Resume), node --test skills/buster/engine/test-gates/tests/*.ts 4/4 (lokale Transport-, Lifecycle- und Workspace-Tests), node skills/buster/plugins/junit-report-adapter/tests/adapter.test.mjs ok (Parser). Auf dem separaten main-Pin node --test tests/verification/reliability/playwright-job.test.mts 3/3 (Fixture, Manifest, Dateistrom). Keine dieser Bestandsprüfungen entscheidet das ID-Kriterium.

## Betrieb und Wiederverwendung

D startet den Playwright-Prozess über den Sandboxpfad in Buster. Das belegt keine konkrete aktive Host-Pool-Zuweisung. Der main-Pin bietet zusätzlich einen Job je Suite bei konfiguriertem Image. Chart aus, AX41-Overlay an. Der Job verlangt eine passende Deployment-Fixture. Ein bisher erlaubtes reines URL-Ziel ist nicht austauschbar. Der Worker liest Projektdateien ohne Git- und Abhängigkeitsbaum. Seine Laufzeitabhängigkeiten und Budgets separat belegen. Wartezeit bis complete und Löschen sind verschiedene Schranken. Zwischen create und bestätigter UID fehlt im lokalen finally die sichere Zuordnung bei Antwortverlust. Q5 muss vor erneuter Wirkung den Besitzer abgleichen. Keine Entfernung alter Worker vor Drain, dokumentiertem Rückweg und Vergleich identischer Suiten, einschliesslich externer Nutzer und laufender Leases.

Für das geplante Modell Nova → Forge-, Echo-, Buster- und Test-Jobs bleibt die Zuordnung eine Option. Nova bindet den Auftrag, Forge liefert Änderungen und Unit-Belege, Echo vergleicht unabhängig, Buster bewertet die separaten Testresultate. Ein Job je Testfall ist aus diesen Daten nicht begründbar. KISS und YAGNI sprechen für eine Suite je isolierbarem Vertrag, DRY für eine verbindliche Liste positiver Pflichtfälle, SOLID für getrennte Zuständigkeit von Transport, Fachprüfung und Freigabe. Spec Driven Development verlangt eine Negativkontrolle je Zusage vor der Übernahme. Die HTTP-Prüfung mit zwei Antworten und der Git-Basistest sind erhaltenswert. Die Verifikation der tatsächlichen Fallausführung darf nicht vom geprüften Produkt abhängen.

Phase 4 zuerst zwei gleichzeitig lesende Tests einer Fixture, einen verspäteten Leser und einen Abbruch nach Remoteablage vor Quittung kombinieren. Erwartet genau eine fachliche Wirkung, keine vorzeitige Freigabe der Lease, vollständige Belegkette und begrenzte Kosten je Versuch. Danach denselben Kandidaten mit geänderter Policy und alte Ergebnisse gegen den neuen Versuch prüfen. Kein altes Grün, keine automatische Modellwiederholung bei blossem Transportverlust. P1 D2 und DELIVERY-E2E-001 bleiben offen. Phase 5 klärt insbesondere die Semantik erwarteter Fehler, historischer Journale und der Zielwahl. Phase 6 vergleicht Erhalt von Prüfungen und Trennung der Ausführung anhand Laufzeit, Fehlentscheidungen und Ressourcen. Keine Architekturentscheidung.
