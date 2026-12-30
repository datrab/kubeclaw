# Nachtrag zur ersten Gegenprüfung

D laut pins.json, Zuordnung in results.csv. Windows Node 24.24.0. Alle Dateien und Ausgaben in frischen isolierten D-Kopien. Keine echte Pipeline. Die erste unabhängige Prüfung an 98e54e18 bestätigte die damaligen zehn Vorschläge und verlangte ergänzende Prüfungen. Hier die fünf zusätzlich untersuchten Kriterien.

## A04-P012 K05 · AC412-B / S6-EVT · Vorschlag PASS

`node events.mjs`. Erwartet einen neuen Eventtyp über die existierende Leitung ohne Änderung der alten Partner. Ausserdem expliziter Wechsel des Frame-Kinds in einer Variante mit definierter Ablehnung beim alten Empfänger. Vier Paare aus echten Host-Sessions und Kindprozessen, je test.event und test.progress. Alle vier bisherigen Ereignisaufrufe und drei der vier progress-Aufrufe mit genau einem übereinstimmenden Empfang und ack. Nur neues Frame-Kind progress zum alten Host wie erwartet ISOLATION_PROTOCOL_INVALID_MESSAGE, null Emissionen. Acht bestätigte Prozessenden. Der bestehende event-Kanal reicht für neue fachliche Typen. Für ein neues Frame-Kind müssten beide Endpunkte abgestimmt werden. Kein Nachweis für Kernelisolation oder externe Aktivierung.

```js
import fs from 'node:fs'
import path from 'node:path'
import {spawn} from 'node:child_process'
import assert from 'node:assert/strict'
const dir='skills/common/plugin-runtime/foundation/isolation/'
for(let [a,b,from,to] of [['session.ts','next.ts',"message.kind === 'event'","(message.kind === 'event' || message.kind === 'progress')"],['child.mjs','next.mjs',"rpc('event',","rpc(type==='test.progress'?'progress':'event',"]]){
 const source=fs.readFileSync(dir+a,'utf8')
 assert.ok(source.includes(from));fs.writeFileSync(dir+b,source.replace(from,to))
}
fs.writeFileSync('event.mjs',"export async function execute(type,c){await c.emit(type,{}, {n:1});return 'ack'}")
for(let host of ['session.ts','next.ts'])for(let version of ['child.mjs','next.mjs'])for(let type of ['test.event','test.progress']){
 const {runIsolationSession}=await import('./'+dir+host)
 const child=spawn(process.execPath,[dir+version],{stdio:['pipe','pipe','pipe']})
 const calls=[]
 const ctx={contract:{artifacts:[]},async emit(t,i,p){calls.push([t,p.n])}}
 const run=runIsolationSession({child,context:ctx,wallTimeMs:2000,invocationMessage:{kind:'invoke',surface:'stage',modulePath:path.resolve('event.mjs'),exportName:'execute',argument:type,context:ctx.contract}})
 const stop=host==='session.ts'&&version==='next.mjs'&&type==='test.progress'
 if(stop){await assert.rejects(run,/ISOLATION_PROTOCOL_INVALID_MESSAGE/);assert.equal(calls.length,0)}
 else{assert.equal(await run,'ack');assert.deepEqual(calls,[[type,1]])}
 assert.ok(child.exitCode!==null||child.signalCode!==null)
 console.log(host,version,type,stop?'rejected':'ack')
}
```

## A04-P018 K09 · AC18-A / S6-SDK · BLOCKED

`node sdk2.mjs` im D-Root, TypeScript 6.0.3 im übergeordneten node_modules, @types/node 25.9.5 statt 24.19.5, Workspaces wie node.md. rss.cjs enthält `process.on('exit',()=>console.error(process.resourceUsage().maxRSS))`. Beide tsc-Aufrufe mit expliziter Typwahl statt unveränderter npm-Skripte. Erwartet je 14 Deklarationen und Maps aus beiden Arbeitsverzeichnissen. Jeweils 28 Dateien und identische Gesamtgrösse. Zahlen in ms, Peak KiB des Compilers, Datei- und Bytezahl. Leer bezieht sich nur auf dist. Keine Aussage zu kaltem OS-Cache. Auf Zielhost mit Pin und vereinbartem Zeit-/Speicherbudget wiederholen.

```text
root empty 1129.06 309100 28 61246
root warm 1104.73 309428 28 61246
workspace empty 1121.05 309088 28 61246
workspace warm 1109.28 308448 28 61246
```

```js
import fs from 'node:fs'
import assert from 'node:assert/strict'
import path from 'node:path'
import {spawnSync} from 'node:child_process'
const sdk='skills/common/plugin-runtime/sdk',tsc=path.resolve('../node_modules/typescript/lib/_tsc.js')
for(let mode of ['root','workspace']){
 const dir=sdk+'/dist'
 if(fs.existsSync(dir))fs.renameSync(dir,dir+'-prior-'+mode)
 for(let state of ['empty','warm']){
 const t=performance.now()
 const r=spawnSync(process.execPath,['--require',path.resolve('rss.cjs'),tsc,'-p',mode==='root'?sdk+'/tsconfig.build.json':'tsconfig.build.json','--types','node'],{cwd:mode==='root'?'.':sdk,encoding:'utf8'})
 let elapsed=performance.now()-t
 if(r.status)throw Error(r.stdout.slice(0,450)+r.stderr.slice(0,350))
 const files=fs.readdirSync(dir,{recursive:true}).filter(f=>fs.statSync(dir+'/'+f).isFile())
 console.log(mode,state,elapsed.toFixed(2),r.stderr.trim(),files.length,files.reduce((n,f)=>n+fs.statSync(dir+'/'+f).size,0))
 assert.equal(files.length,28)
 }
}
```

## A17-P004 K06/K10 · PCR-OBS-002 / S6-J · BLOCKED

`node --import ./link.mjs journal.mjs` mit dem Hook aus node.md. Fünf Kindprozesse für die originale inspectRun-Projektion, synthetische Journale. Zunächst beide Sperrgründe EXTERNAL_EFFECT_UNCERTAIN und OBSERVER_DELIVERY_PENDING. Nach 15 Bytes der Folgezeile Abbruch 24, nächster Leser lehnt mit JOURNAL_INCOMPLETE ab. Testfixture schreibt die vollständige Zeile. Nur die ausstehende Observer-Quittung bleibt von den zwei Gründen übrig. Nach Quittung und erneutem Lesen beide weg. RUN_RETIREMENT_AUTHORIZATION_MISSING und RUN_SNAPSHOT_MISSING bleiben immer erhalten. Keine automatische Reparatur, keine Entsorgung, kein vollständiger Writer-/Receipt-Test. Erwartete Zustände per Assertion bestätigt.

```js
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {Inventory,digest} from './scripts/observability-retirement/files.mjs'
import {inspectRun} from './scripts/observability-retirement/journals.mjs'
const root=path.resolve('retirement-fixture')
function row(entry,prior=null){
 let x={sequence:prior?2:1,previousHash:prior?.hash??null,entry}
 return {...x,hash:digest(Buffer.from(JSON.stringify(x)))}
}
const file=name=>path.join(root,name+'.jsonl')
const line=x=>JSON.stringify(x)+'\n'
const a=row({type:'requested',request:{idempotencyKey:'k'}}),b=row({type:'completed',receipt:{idempotencyKey:'k'}},a)
const c=row({deliveryId:'d',status:'pending'}),d=row({deliveryId:'d',status:'completed'},c)
function read(){
 let i=new Inventory();i.root(root,'nova-run')
 const result=inspectRun(i,root,'r')
 assert.ok(result.journals.every(x=>x.disposition==='retain'))
 return i.blockers.map(x=>x.code).sort()
}
if(!process.argv[2]){
 fs.mkdirSync(root)
 fs.writeFileSync(file('events'),line(row({schemaVersion:'lifecycle-event.v2',identity:{runId:'r'},type:'run.succeeded'})))
 fs.writeFileSync(file('effects'),line(a));fs.writeFileSync(file('observer-deliveries'),line(c))
 for(let step of ['pending','cut','effect','both','again']){
 let x=spawnSync(process.execPath,['--import','./link.mjs','journal.mjs',step],{encoding:'utf8'})
 console.log(step,x.status,x.stdout.trim());if(x.status!==(step==='cut'?24:0))throw Error(x.stderr)
 }
}else{
 const step=process.argv[2]
 if(step==='cut'){fs.appendFileSync(file('effects'),line(b).slice(0,15));process.exit(24)}
 if(step==='effect'){
 assert.throws(read,/JOURNAL_INCOMPLETE/)
 fs.writeFileSync(file('effects'),line(a)+line(b))
 }
 if(step==='both')fs.appendFileSync(file('observer-deliveries'),line(d))
 const codes=read()
 assert.equal(codes.includes('EXTERNAL_EFFECT_UNCERTAIN'),step==='pending')
 assert.equal(codes.includes('OBSERVER_DELIVERY_PENDING'),['pending','effect'].includes(step))
 assert.ok(codes.includes('RUN_RETIREMENT_AUTHORIZATION_MISSING'))
 assert.ok(codes.includes('RUN_SNAPSHOT_MISSING'))
 console.log(codes.join(','))
}
```

Zusätzlich aus den vier Originaltestdateien lokale Fälle ohne Pipeline gewählt. PowerShell im temporären D-Root.

```powershell
$env:TMP=$PWD.Path; $env:TEMP=$PWD.Path; $env:NODE_OPTIONS='--import='+([uri](Resolve-Path link.mjs).Path).AbsoluteUri; node --test --test-reporter=tap --test-name-pattern="^(original registry parser|finite canonical profile|new original snapshot|profile is bound|generation is deterministic|filesystem snapshot|legacy roots promoted|actual CLI identifies)" tests/verification/reliability/runtime-session-cleanup.test.mts tests/verification/reliability/runtime-dispatch-profile.test.mjs tests/verification/reliability/forge-workspace.test.mts tests/verification/reliability/observability-retirement-plan.test.mjs
```

Erwartet fünf Funktionsproben ausserhalb des Profiltests sowie drei Profilfälle. Workspace-Generation, Snapshotänderung, neue Dateien, ungültiger CLI-Scope und widersprüchliche Registry-Aliasse bestanden. Profiltest schon beim Import von tiktoken aus openclaw.ts abgebrochen. Kein Ersatz des Tokenizers. npm-Bezug scheiterte an DNS. Weitere T-Fälle benötigen POSIX-Dateisystem, zum Teil echte Läufe ausserhalb dieses Auftrags. Mit vollständigem Lockbestand und gespeicherten lokalen Testjournalen ohne Live-Pipeline wiederholen.

## A19-P033 K05 · AC33-E / S6-PKG · BLOCKED

`node plugin.mjs` mit D-Rollen, allen erfassten Paket- und Pluginmanifesten, Entrypoints und originalen Buildskripten. Soll Ausgangsbestand 48 Plugins, inkonsistente Eigentümerauswahl abgewiesen, nach Nova-Ergänzung 49, Rücknahme wieder 48. Tatsächlich 48 → erwartete Inkonsistenz → 49 → 48. Rollen- und Ownership-Datei bytegleich zurückgelesen. Vollständige Bundles für Nova und Buster sollten den Beitrag nur für Nova enthalten. Beide Aufrufe scheiterten vor der Bündelung an plugin isolation launcher is not built. Linux-Build von scripts/build-plugin-sandbox.mjs und echte Bundleprüfung je Rolle nachholen. Die Auswahlprüfung führt den synthetischen Observer nicht aus.

```js
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
const read=f=>fs.readFileSync(f,'utf8'),role='packaging/runtime/roles/nova.json',own='packaging/runtime/package-ownership.json',dir='skills/common/plugins/s6-example'
const check=(expected=true)=>{
 const r=spawnSync(process.execPath,['scripts/check-runtime-role-manifests.mjs'],{encoding:'utf8'})
 if(expected){assert.equal(r.status,0,r.stderr);console.log(r.stdout.trim())}
 else{assert.notEqual(r.status,0);assert.match(r.stderr,/role manifests disagree.*s6-example/);console.log('mismatch rejected')}
}
check()
assert.ok(!fs.existsSync(dir))
const original=read(own),before=read(role),id='kubeclaw.s6-example'
fs.mkdirSync(dir)
try{
 const manifest={id,apiVersion:'pipeline-plugin-v2',packageVersion:'1.0.0',stages:[],observers:[{id:'sample',module:'observer.mjs',export:'observe',subscriptions:['run.created'],requiredCapabilities:[]}],adapters:[]}
 fs.writeFileSync(dir+'/plugin.json',JSON.stringify(manifest))
 fs.writeFileSync(dir+'/observer.mjs','export function observe(){return 42}')
 const o=JSON.parse(original);o.sharedPlugins['s6-example']=['nova'];fs.writeFileSync(own,JSON.stringify(o));check(false)
 const m=JSON.parse(before);m.plugins.push(id);fs.writeFileSync(role,JSON.stringify(m));check()
 for(let name of ['nova','buster']){
 const r=spawnSync(process.execPath,['scripts/build-runtime-role-bundle.mjs',name,'out-'+name,'ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9','v2','2026-12-30T00:00:00Z'],{encoding:'utf8'})
 assert.match(r.stderr,/plugin isolation launcher is not built/);console.log(name,'launcher missing')
 }
}finally{
 fs.writeFileSync(role,before);fs.writeFileSync(own,original)
 fs.unlinkSync(dir+'/observer.mjs');fs.unlinkSync(dir+'/plugin.json');fs.rmdirSync(dir)
}
check();assert.equal(read(own),original);assert.equal(read(role),before)
```
