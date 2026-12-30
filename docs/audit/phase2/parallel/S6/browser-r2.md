# Buster und Prism · Runde 2

D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`. Zugriff ausschliesslich per ops_agent_exec, mit leeren Umgebungen für die Anwendungen (env -i, PATH, isolierte HOME, TMPDIR, XDG_CACHE_HOME, LANG=C.UTF-8, nice 14), kein Kube-Kontext. Abruf über https://codeload.github.com/datrab/kubeclaw/tar.gz/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9 auf Nova und Buster, je 37’576’713 Bytes, SHA-256 fe38d5c6c8fce43ac99465e6e97e08d1b9b8157cd475185338a4c6063c1a20c4. Nur temporäre Verzeichnisse, keine Änderung laufender Dienste. Die Prüfungen referenzieren die Zeilen in results.csv über Paket und Kriterium. Soll und Ursache der jeweiligen ursprünglichen Sperre stehen dort mit Belegcommit. Alle Zeitangaben sind Einzelbeobachtungen.

agent-buster-7d9f5fd965-tqqbp / buster-v2-runtime. Node 26.15.0, npm 12.2.3, Playwright 1.66.0, PLAYWRIGHT_BROWSERS_PATH=/ms-playwright, Chromium 160.0.8195.19 Headless Shell 1259, pngjs 7.0.0, Ajv 8.20.0, ajv-formats 3.0.1. WebKit 27.2 zeigte per setContent die Testüberschrift. Firefox 1586 startete, aber newPage scheiterte mit Target crashed. Keines der Chromium-Ergebnisse gilt für Firefox oder WebKit.

## R2-P1 · A15-P009 K03/K08/K10/K12 PASS, K09 BLOCKED · AC09-A/C

In Kopie 1 die vier Pakete playwright, pngjs, ajv und ajv-formats aus /app/node_modules je als Symlink unter eigenem node_modules einbinden. Workspace-Links ergänzen (fehlende worker-core und plugin-foundation verhinderten zuerst den Import). Alle acht Engine-Blob-IDs per git hash-object gegen D bestätigt. Reproduktion ab Wurzel mit den verlinkten Workspace-Paketen.

```sh
mkdir -p node_modules/@kubeclaw
node -e 'let fs=require("fs"),path=require("path");for(let p of fs.globSync(["skills/**/package.json","contracts/**/package.json"])){let n=JSON.parse(fs.readFileSync(p)).name;if(n?.startsWith("@kubeclaw/")&&!fs.existsSync("node_modules/"+n))fs.symlinkSync(path.resolve(path.dirname(p)),"node_modules/"+n)}'
(cd contracts/prism/v1 && node scripts/generate-validators.mjs)
node --test --test-concurrency=1 skills/prism/tests/engine-cache.test.mts skills/prism/tests/engine.test.mts skills/prism/tests/provider-cancellation.test.mts
node pid.mjs
```

Drei Teilaufrufe 8+7+2 erfolgreich einschliesslich Abbruch nach TLS-Headern. Soll bei capture=true für home/default/wide mit minimal-web das vollständige Ergebnis aus renderOperation, gültiges PNG, korrekte Überschrift, getrennte Zustände, Abbruch mit erkennbarem Fehler und genau ein Schliessvorgang. Ist in zwei Durchläufen jeweils PNG 1440×1000, 11609 Bytes dekodiert, heading Deployments Level 1, keine Heuristikbefunde. en-US, UTC, reduced. 458 bzw. 278 ms bis nach Dekodierung. Node-MaxRSS 166176 bzw. 163748 KiB, ohne Browserkinder. In zwei echten Kontexten ein bzw. null synthetische Cookies. Nach echtem close absichtlich ausgelöster Fehler zweimal als PRISM_BROWSER_CLOSE_FAILED sichtbar, ein Aufruf, Browser getrennt. Zweiter Lauf ergänzte die PID-Zählung. Je drei beim Start erfasste Nachkommen, nach regulärem Ende und Abbruch jeweils null davon vorhanden. Keine Behauptung zur Erfassung späterer Nachkommen. K03 schliesst die offene Browserkante zusätzlich zu AC09-B/D im Original. K08 umfasst die hier geprüfte Zustandstrennung und die Replay-Gegenprobe aus AC09-A. K12 betrifft die dokumentierte Zuständigkeit des Owners. Keine Aussage zur Worker-Isolation im Kernel.

K09 bleibt offen. Das native Verfahren integration/engine-capture-retention.mts verlangt --max-retained-growth-bytes, mindestens 16 je Fenster, 8 Warmups und einen Same-Key-Aufruf, standardmässig 105 Aufnahmen. Maximum 2 aktiv, 4 abgeschlossen und 128 KiB Cache sind keine Grenze für den Browser-RSS. Kein Lastversuch auf dem Betriebsrechner.

### pid.mjs

```js
import {chromium} from 'playwright'
const original=chromium.launch.bind(chromium)
const seen=[]
function children(p=process.pid){
 try {return fs.readFileSync('/proc/'+p+'/task/'+p+'/children','utf8').trim().split(/ +/).filter(Boolean).flatMap(x=>[x,...children(x)])} catch{return []}
}
chromium.launch=async opts=>{const c=await original(opts);seen.push(...children());return c}
async function gone(label){
 for(let j=0;j<30 && seen.some(p=>fs.existsSync('/proc/'+p));j++)await new Promise(r=>setTimeout(r,50))
 console.log(label,seen.length,seen.filter(p=>fs.existsSync('/proc/'+p)).length)
 assert.ok(seen.length>0);assert.ok(seen.every(p=>!fs.existsSync('/proc/'+p)));seen.length=0
}
import {renderOperation} from './skills/prism/engine/render-operation.ts'
import {openOwnedBrowser} from './skills/prism/engine/browser-capture.ts'
import {PNG} from 'pngjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const d=JSON.parse(fs.readFileSync('contracts/prism/v1/fixtures/minimal-web.json'))
let i={view:'home',state:'default',viewport:'wide',capture:true}
let t=performance.now(),{output:o}=await renderOperation(d,i)
let b=Buffer.from(o.screenshotBase64,'base64'),p=PNG.sync.read(b)
console.log(p.width,p.height,b.length,o.ariaSnapshot?.slice(0,130),o.renderer,o.accessibilityFindings,Math.round(performance.now()-t),process.resourceUsage().maxRSS)
assert.ok(o.ariaSnapshot.length && p.width && p.height)
await gone("normal");let a=new AbortController(),{browser,close}=await openOwnedBrowser(a.signal)
let [x,y]=await Promise.all([browser.newContext(),browser.newContext()])
await x.addCookies([{name:'test',value:'one',url:'https://example.invalid'}])
assert.equal((await x.cookies()).length,1);assert.equal((await y.cookies()).length,0)
let count=0,fn=browser.close.bind(browser);browser.close=async()=>{count++;await fn();throw Error('synthetic close')}
a.abort()
for(let j=0;j<2;j++) await assert.rejects(close,/PRISM_BROWSER_CLOSE_FAILED/)
assert.equal(count,1);assert.ok(!browser.isConnected());console.log('isolation close ok')
await gone("abort")
```

## R2-P2 · A15-P022 K08, A15-P023 K08/K10 PASS · AC01, AC23-R3, AC28-R1

Kopie 2 mit skills, contracts, package.json, package-lock.json, tsconfig.base.json. Projektinstallation in diesem Ordner per npm ci mit eigenem Cache, ohne Lifecycle-Skripte. npm warnte über fehlende temporäre Cache-Dateien, Exit 0 mit 185 Paketen. Vite 8.4.2 baute Studio in 656 ms, grösster JS-Chunk 1141.41 kB, gzip 288.82 kB. Warnung über 500 kB bleibt. App-OID 1a70cfa32fe32fd1091ec870359c649637f9e726. Lokaler HTTP-Server, echter temporärer ContentAddressedArtifactStore des Tests, ausschliesslich synthetische Projekte.

```sh
npm ci --ignore-scripts --no-audit --no-fund --fetch-retries=0 --fetch-timeout=8000 --maxsockets=3 --workspace skills/prism
cd skills/prism
npm run build:studio
node --test tests/studio-roundtrip.test.mts tests/preview-assets.test.mts
pw=../../node_modules/.bin/playwright
$pw test --config studio/playwright-remediation.mjs remediation.spec.mjs project-status.spec.mjs --reporter=line
$pw test --config studio/playwright-remediation.mjs interaction-feedback.spec.mjs --reporter=line
$pw test --config studio/playwright-remediation.mjs editor-interaction.spec.mjs --grep-invert 'touch phone' --reporter=line
$pw test --config studio/playwright-remediation.mjs editor-interaction.spec.mjs --grep 'touch phone' --reporter=line
```

37/37 Node und 9+11+8+8 = 36/36 Chromium, je ein Worker, 6.7/12.5/4.8/5.0 s. Erwartete und beobachtete Gegenfälle umfassen 403, Digest, Übergrösse, abgelehntes Speichern, abgebrochene Touch-Geste, Reload ohne erneutes POST und Vergleich aller drei Layouts. Die verifizierte Vorschau lädt das Einzelpixel. K10 A15-P022 bleibt wegen der im Original geforderten DB-Kette offen.

Im Anschluss nur in der Wegwerfkopie folgenden Test an studio/tests/remediation.spec.mjs anhängen und mit `$pw test --config studio/playwright-remediation.mjs -g 'S6 pair'` ausführen. In 712 ms bestanden. Identische Navigationsnachrichten aus zwei echten Vorschaufenstern kommen an. Das zweite lässt die Darstellung unverändert auf 1/2. Erst das gebundene Fenster erzeugt Second page. Prüfung der UI-Zustände, keine Aussage zur Speicherung durch Control.

```js
test('S6 pair',async({page})=>{
 mode='normal';await page.goto(origin+'/?document=demo&mode=edit')
 await page.getByRole('button',{name:'Preview',exact:true}).click()
 const p='iframe[title="Isolated prototype preview"]'
 const frame=page.frameLocator(p)
 await expect(frame.getByRole('heading',{name:'Deployments'})).toBeVisible()
 await page.evaluate(p=>{
  window.msgs=[]
  const orig=document.querySelector(p),second=orig.cloneNode(true)
  second.title='Second fixture';document.body.append(second)
  addEventListener('message',e=>{if(e.data?.schema==='prism.action.v1')msgs.push([e.source===orig.contentWindow,e.data.action,e.data.nodeId])})
 },p)
 await page.frameLocator('iframe[title="Second fixture"]').getByRole('button',{name:'Next',exact:true}).click({force:true})
 await expect.poll(()=>page.evaluate(()=>msgs)).toEqual([[false,'forward','pages']])
 await expect(frame.getByRole('heading',{name:'Deployments'})).toBeVisible()
 await expect(frame.getByRole('navigation',{name:'Pagination'})).toContainText('1 / 2')
 await page.locator('iframe[title="Second fixture"]').evaluate(el=>el.remove())
 await frame.getByRole('button',{name:'Next',exact:true}).click()
 await expect(frame.getByRole('heading',{name:'Second page'})).toBeVisible()
 expect(await page.evaluate(()=>msgs)).toEqual([[false,'forward','pages'],[true,'forward','pages']])
})
```

## R2-P3 · A15-P024 K09, A15-P022 K08 · AC24-T / AC01

Kopie 1, `node stream.mjs`, produktive Funktion loadPreviewAssets nach Entfernen der Typen und des Export-Modifikators im Chromium-Fenster. Payload synthetisch, kein Bilddekodierungstest. Erwartet aktive Stornierung bei Überschreitung der 6000000 Bytes vor Serverabbau, kontrollierte Ablehnung falscher Antworten und korrekter Positivwert. Ist wie folgt.

```
(Use `node --trace-warnings ...` to show where the warning was created)
header [ 'PRISM_PREVIEW_ASSET_SIZE_EXCEEDED', 10, 10000000, 10000000 ]
chunk [ 'PRISM_PREVIEW_ASSET_SIZE_EXCEEDED', 204, 10000000, 10000000 ]
deny [ 'PRISM_PREVIEW_ASSET_LOAD_FAILED:403', 3, 10000000, 10000000 ]
corrupt [ 'PRISM_PREVIEW_ASSET_INTEGRITY_FAILED:x', 5, 10000000, 10000000 ]
ok YWFh
[
  { mode: 'header', n: 196608, at: 9, finished: false },
  { mode: 'chunk', n: 6000001, at: 204, finished: false },
  { mode: 'deny', n: 3, at: 0, finished: true },
  { mode: 'corrupt', n: 3, at: 0, finished: true },
  { mode: 'ok', n: 3, at: 0, finished: true }
] 136540

```

n zählt an write übergebene Bytes, keine TCP-Bestätigung. at in ms bis close am Server. Bei übergrossem Header nach 196608 Bytes geschlossen, ohne Längenangabe nach 6000001, beide vor Serverabbau und ohne end. Die vier identischen Heap-Anzeigen pro Fehlertyp sind zu grob für ein Speicherurteil. 136540 KiB ist Node-MaxRSS. Abbruchbudget und Browserpeak bleiben offen.

```js
import http from 'node:http'
import fs from 'node:fs'
import {stripTypeScriptTypes} from 'node:module'
import {createHash} from 'node:crypto'
import {chromium} from 'playwright'
let code=stripTypeScriptTypes(fs.readFileSync('skills/prism/studio/preview-assets.ts','utf8')).replace('export async','async')
let mode,records=[]
const server=http.createServer((q,r)=>{
 if(q.url==='/'){r.setHeader('Content-Type','text/html');return r.end('<title>fixture</title>')}
 if(!q.url.startsWith('/v1/')){r.writeHead(404);return r.end()}
 let start=performance.now(),rec={mode,n:0};records.push(rec)
 let h=mode==='header'?{'Content-Length':6000001}:{}
 r.writeHead(mode==='deny'?403:200,h)
 let limit=mode==='chunk'?6000001:mode==='header'?6000001:3
 function send(){if(r.destroyed)return
 let n=Math.min(32768,limit-rec.n);r.write(Buffer.alloc(n,97));rec.n+=n
 if(rec.n<limit)setTimeout(send,1);else if(mode!=='chunk')r.end()}
 r.on('close',()=>{rec.at=Math.round(performance.now()-start);rec.finished=r.writableFinished})
 send()
})
await new Promise(r=>server.listen(0,'127.0.0.1',r))
let b=await chromium.launch({headless:true})
try{
 let p=await b.newPage();await p.goto('http://127.0.0.1:'+server.address().port)
 await p.addScriptTag({content:code})
 let digest=createHash('sha256').update('aaa').digest('hex')
 for(mode of ['header','chunk','deny','corrupt','ok']){
 console.log(mode,await p.evaluate(async h=>{let t=performance.now(),a=performance.memory?.usedJSHeapSize
 try{return (await loadPreviewAssets({assets:{x:{kind:'image',mediaType:'image/png',artifact:'artifact:sha256:'+h}}},new AbortController().signal)).x.src.slice(-4)}
 catch(e){return [e.message,Math.round(performance.now()-t),a,performance.memory?.usedJSHeapSize]}},mode==='corrupt'?'0'.repeat(64):digest))
 await new Promise(r=>setTimeout(r,100))}
 console.log(records,process.resourceUsage().maxRSS)
}finally{await b.close();server.closeAllConnections();server.close()}
```

## R2-P4 · Laufzeit und Übergaben · A15-P002/004/006/007/008/010/014/015/018/019/022/023/027/029

K09 soweit vorhanden, für P019 K08/K10 und P029 K07/K08/K10/K11 nur die lokalen Funktionskanten. In Kopie 2 unter skills/prism. Soll pro Originaldatei Exit 0 mit unveränderten Assertions, für Messungen kein neues Limit. Name, Exit, pass, fail, ms und grösster im 10-ms-Raster erfasster VmHWM in KiB. Erster Lauf umfasst beim Speicher nur den Testkoordinator, zweiter Lauf über single.mjs mit direktem Testprozess. Keine Addition von Wiederholungen, keine verlässliche Messung ganzer Prozessbäume. 

```sh
cat >meter.mjs <<'EOF'
import {spawn} from 'node:child_process'
import fs from 'node:fs'
for(let name of process.argv.slice(2)){
 let t=performance.now(),out='',max=0
 const p=spawn(process.execPath,['--test','--test-concurrency=1','tests/'+name+'.test.mts'])
 const m=setInterval(()=>{try{max=Math.max(max,+fs.readFileSync('/proc/'+p.pid+'/status','utf8').match(/VmHWM:\s+(\d+)/)[1])}catch{}},10)
 for(let s of [p.stdout,p.stderr])s.on('data',d=>out+=d)
 const code=await new Promise(r=>p.on('close',r));clearInterval(m)
 console.log(name,code,out.match(/pass (\d+)/)?.[1],out.match(/fail (\d+)/)?.[1],Math.round(performance.now()-t),max,code?out.split('\n').find(x=>x.includes('Error'))?.slice(0,115):'')
}
EOF
node meter.mjs domain directions quality corpus renderer renderer-remediation preferences-generation studio-adapter studio-flows element-operations design-round-client agent-revision-client
sed "s/'--test','--test-concurrency=1',//" meter.mjs >single.mjs
node single.mjs domain directions quality renderer renderer-remediation studio-adapter studio-flows element-operations design-round-client
node single.mjs worker-ingress-capacity worker-shutdown-boundaries worker-cancellation agent-resource-contract product-decisions
node --test --test-concurrency=1 tests/worker-readiness.test.mts tests/worker-service.test.mts
```

```
domain 0 12 0 185 56444 
directions 0 4 0 163 56448 
quality 0 5 0 168 56216 
corpus 0 4 0 5774 55860 
renderer 0 7 0 162 56488 
renderer-remediation 0 2 0 484 56332 
preferences-generation 0 2 0 2802 56460 
studio-adapter 0 9 0 164 56484 
studio-flows 0 2 0 150 56724 
element-operations 0 4 0 155 56700 
design-round-client 0 2 0 211 56360 
agent-revision-client 0 1 0 2745 56112 

domain 0 12 0 120 86524 
directions 0 4 0 96 75952 
quality 0 5 0 113 87964 
renderer 0 7 0 109 85648 
renderer-remediation 0 2 0 413 149012 
studio-adapter 0 9 0 111 86136 
studio-flows 0 2 0 111 83596 
element-operations 0 4 0 110 85320 
design-round-client 0 2 0 153 97248 

worker-ingress-capacity 0 1 0 119 82356 
worker-shutdown-boundaries 0 3 0 627 99308 
worker-cancellation 0 4 0 674 180956 
agent-resource-contract 0 5 0 1659 115384 
product-decisions 0 4 0 5450 920688 

```

Separat pro Einstieg `node --input-type=module -e 'let t=performance.now();await import(process.argv[1]);console.log(performance.now()-t,process.resourceUsage().maxRSS)' ./domain/index.ts` und ./runtime.ts gemäss package.json. Anfängliches ./index.ts fehlt. Domain 57.17 ms und 79620 KiB gegenüber Runtime 342.52 ms und 146400 KiB, je ein Prozess. product-decisions erreichte 920688 KiB, kein Rückschluss auf das Produkt im Leerlauf. Keine Laststeigerung. Worker-Readiness und Service 7 bestanden in 920.68 ms, 1 übersprungen mit REAL_POSTGRES_DATABASE_REQUIRED. Verbindung abgelehnt wie erwartet, lokaler Artefaktservice akzeptiert gültige Operation und lehnt falsche Daten ab. Keine native DB- oder Worker-Pool-Abnahme.
