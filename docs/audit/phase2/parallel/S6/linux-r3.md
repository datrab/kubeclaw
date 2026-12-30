# S6 · Runde 3 · Linux-Gegenproben

Produkt D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`. Paket, Originalfrage, AC-Bezug und Belegcommit über die gleichnamige Zeile in results.csv. Die R3-Kürzel bezeichnen diese Ergänzungen. Keine pauschale Übernahmeentscheidung.

Ops-MCP, aktuelle Pods über namespace_overview ermittelt. Nova agent-nova-5c56968fc4-vf5fz (kubeclaw) liefert Node 24.24.0, npm 12.2.3, TypeScript 6.0.3, go1.27.5 linux/amd64, gofmt unter /usr/local/go/bin, Helm 3.22.2, shfmt 3.15.0, Python 3.13.5, Git 2.47.3 und Ajv 8.20.0. Buster agent-buster-7d9f5fd965-tqqbp (buster-v2-runtime) liefert Node 26.15.0, npm 12.2.3, Git 2.39.5 und Playwright 1.66.0. Die drei über PLAYWRIGHT_BROWSERS_PATH=/ms-playwright aufgelösten Browserpfade existierten. Kein erneuter Drei-Browser-Betriebstest. Geprüft über Versionsbefehle, command -v, Paketversion und fs.existsSync. Auf beiden kein psql, initdb, redis-server, docker oder podman im Suchpfad. Kein delegierter Testpool. Windows Node 24.24.0, Git 2.56.0.windows.4. Der python-Alias war bei meiner Prüfung nicht ausführbar.

Pro Pod neues mktemp -d, umask 077, env -i mit PATH, HOME und TMPDIR im temporären Verzeichnis, LANG=C.UTF-8, GOTOOLCHAIN=local, GOMAXPROCS=1, GOPROXY=off und Browserpfad. nice -n 15. Keine Live-Clients, produktiven Daten, Deployment- oder Pipeline-Aufrufe. Eingaben für Anwendungsproben synthetisch. Abruf https://codeload.github.com/datrab/kubeclaw/tar.gz/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9 in beide Arbeitsbereiche. Beide SHA-256-Prüfungen gegen fe38d5c6c8fce43ac99465e6e97e08d1b9b8157cd475185338a4c6063c1a20c4 bestanden. Für Wiederholung Archiv ab D mit --strip-components=1 nach src entpacken, im Folgenden grundsätzlich in src starten. Auf Nova keine Releasehistorie benötigt, nur releases/values. Buster verwendete skills, contracts, package.json, scripts, tests und tsconfig.base.json.

In der Kopie node_modules/@kubeclaw anlegen, für ajv, ajv-formats und js-yaml einzelne Links zu /opt/kubeclaw-tools/node_modules auf Nova bzw. /app/node_modules auf Buster. Nova ebenso für typescript. Für Workspace-Links mit node -e ausführen.

```js
let fs=require('fs'),path=require('path')
for(let p of fs.globSync(['skills/**/package.json','contracts/**/package.json'])){
 let n=JSON.parse(fs.readFileSync(p)).name
 if(n?.startsWith('@kubeclaw/')&&!fs.existsSync('node_modules/'+n))
  fs.symlinkSync(path.resolve(path.dirname(p)),'node_modules/'+n)
}
```

Die Blöcke einzeln ausführen. Jeder Ops-Aufruf blieb auf höchstens 27 s begrenzt, Ausgabe unter 65536 Bytes. Keine automatische Wiederholung von Zeitüberschreitungen. Der erste zu lange Übertragungsbefehl für die TLS-Probe ergab INVALID_ARGUMENT ohne angelegte Datei oder Log. Getrennte kürzere Dateiteile und Ausführung funktionierten.

## R3-N1 · A05-P005 K06/K08, A05-P006 K08/K10, A03-P012 K09

Nova. AC05-W2, AC05-N und AC12-D. Soll keine zweite Zulassung oder geänderte Auftragsidentität nach Unterbrechung. Ein zurückgelesenes Resultat muss an den ursprünglichen Versuch gebunden bleiben. Kein echter Worker gestartet.

```sh
f=tests/verification/reliability
node --test --test-name-pattern='^new-admission|^journal binds|^process archive' "$f/worker-native-journal.test.mts"
node --test --test-name-pattern='^V3 explicitly|^native contract' "$f/worker-native-contract.test.mts"
head -18 "$f/worker-native-journal.test.mts" > "$f/r3.mts"
```

Den folgenden Block an r3.mts anfügen. Dann `for n in save seal replay foreign; do node "$f/r3.mts" "$n" || echo $?; done`.

```ts
const n = process.argv[2], root=path.resolve('r3-attempt')
const j = new NativeAttemptJournal(root,limits)
const e = prismNativeAttempt('render',artifact,'admission-precondition')
if(n==='save') await fs.writeFile('r3-envelope',JSON.stringify(e))
const a=JSON.parse(await fs.readFile('r3-envelope','utf8'))
if(n==='foreign'){a.operation.values={...a.operation.values,unexpected:true};a.attemptSpecDigest=workerAttemptSpecDigest(a)}
try{await j.withAttempt(a,async c=>{
 console.log(n,c.newlyAccepted,!!(await j.readResult(a)))
 if(n==='save')process.exit(31)
 if(n==='seal'){await j.seal(a,interruptedNativeWorkerResult(a,new Date(c.acceptedAt),'TEST_NOT_LAUNCHED',null,true));process.exit(32)}
})}catch(err){console.log(err.message.slice(0,135))}
```

3/3 Originalfälle inkl. Konflikt, Quota und veränderter Ausgabe sowie 2/2 Vertragsfälle inkl. abgelehnter falscher Einheiten bestanden. Originaltest OID cfa5d6850458b25aa3abeb9cc4017c3d323bc0fb. Beobachtete Folge save true false, Exit 31. seal false false, Exit 32. replay false true, dann WORKER_NATIVE_JOURNAL_IDENTITY_CONFLICT. Ein erster ungeeigneter Vergleich mit String statt Operation scheiterte bereits an der Schemaform. Für den entscheidenden vierten Schritt anschliessend nur values verändert und Digest neu berechnet. Das Journal trägt zur Wiederverwendung bei. Weder Besitz nach einem echten Kernelabbruch noch Bindung an NRI oder Taskspitzen sind damit belegt.

## R3-N2 · A07-P002 K10 · AC2-A · Vorschlag PASS

Buster auf dem Node-Pin 26.15.0. Unter src/skills/common/plugins/state-store `node tests/live-function.test.ts && node tests/package-boundary.test.mjs`. Beide liefern ok=true. Live-Test prüft Wiederholung, Widerspruch, geordnete Lesefolge, 0600, Grenzfehler und Abbruch vor Wirkung. Der zweite Test prüft lediglich die Paketgrenze. OIDs für die beiden Tests und src/adapter.ts 932a0ffe3216ca331538e0b2eb3eb620a0eded2a, 737f1d8aacdf45d86e6ba3691156eff14beb0e7d und 1990f8fa83e544f7bde1fb9be604c28f55c61682.

```sh
# Ab Elternverzeichnis von src, unabhängiges Werkzeugverzeichnis
mkdir compiler; cd compiler; npm install --ignore-scripts --no-audit --no-fund --fetch-retries=0 --fetch-timeout=6500 --cache "$HOME/npm" typescript@6.0.3 @types/node@24.19.5 >../npm-log 2>&1 || { head -c 320 ../npm-log;exit 1; }; cd ../src; ln -s ../../compiler/node_modules/@types node_modules/@types; ln -s ../../compiler/node_modules/typescript node_modules/typescript; cd skills/common/plugins/state-store; node ../../../../node_modules/typescript/bin/tsc -v; node --max-old-space-size=256 ../../../../node_modules/typescript/bin/tsc --noEmit -p tsconfig.json > "$HOME/ts" 2>&1 && echo OK || echo $?; head -c 425 "$HOME/ts"
```

TS 6.0.3 und @types/node 24.19.5, Exit 0 ohne Diagnose. Zusatzprobe im Paket als r3.mjs mit `node r3.mjs write || echo $?; node r3.mjs replay; node r3.mjs again`. Soll ein bestätigter Eintrag nach Verlust der Antwort, identische Sequenz, keine weitere Anlage. Ist Exit 31 nach erstem Append, replay false 1 1, again false 1 1. Konflikt und Modus in beiden Prozessen bestätigt.

```js
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {pathToFileURL} from 'node:url'
const root=path.resolve('fixture3')
const { activate } = await import(pathToFileURL(path.resolve('src/adapter.ts')).href);
const adapter = activate({
  registration: {},
  config: { root, maxEntryBytes: 512 },
  async emit() {},
  async invoke() { throw new Error('unexpected dependency'); },
});
const attempt = { runId: 'run:test', stageId: 'stage:test', attemptId: 'attempt:test', attemptNumber: 1 };
const signal = new AbortController().signal;
const fenced = { fence: { assertCurrent() {} } };
const request = (capability, operation, idempotencyKey, payload = {}) => adapter.invoke({
  ...fenced,
  request: {
    requestId: `request:${idempotencyKey}`,
    idempotencyKey,
    attempt,
    capability,
    operation,
    resource: { type: 'state.namespace', canonicalId: 'plugin.test/run' },
    payload,
  },
  signal,
});


const mode=process.argv[2]
await adapter.ready()
const res=await request('state.append','append','append:one',{status:'started'})
assert.equal(res.appended,mode==='write')
assert.equal(res.entry.sequence,1)
if(mode==='write')process.exit(31)
await assert.rejects(request('state.append','append','append:one',{status:'other'}),/STATE_IDEMPOTENCY_CONFLICT/)
const r=await request('state.read','read','check')
assert.deepEqual(r.entries.map(e=>e.value),[{status:'started'}])
assert.equal(fs.statSync(path.join(root,'records','store.json')).mode&511,384)
console.log(mode,res.appended,res.entry.sequence,r.entries.length)
await adapter.shutdown()
```

Kein Ersatz des Datei-Stores oder von fsync und Locks. Wie im Original ist das Fence-Objekt eine Testvorgabe. Der Vorschlag gilt nur für die Testbarkeit dieses Adapters und seinen erneuten Zugriff, nicht für den Besitz des Hosts oder die Sicherheit des gesamten Workflows.

## R3-N3 · A04-P011 K06/K10 · AC11-D

Nova. Der Abbruch nach dem ersten Rename wird deterministisch durch Selbstaustritt ausgelöst, ohne Signale an fremde Prozesse. Erwartet alter Commitzeiger, keine Annahme des Mischstands, anschliessend vollständige neue Generation. Alle vier Zustandsassertionen bestanden, 1157 ms Testzeit. Der Eingriff ändert den Testprozess. Er ersetzt nicht den noch fehlenden SIGKILL-Fall aus Runde 2.

```sh
cd src; f=tests/skills/nova/project_setup; head -26 "$f/scaffold-publication.test.mjs" > "$f/pair3.mjs"
cat >exit3.mjs <<'EOF'
import fs from 'node:fs/promises'
const rename=fs.rename
fs.rename=async(...args)=>{const r=await rename(...args);if(args[1].endsWith('/.swarm/progress.json'))process.exit(45);return r}
EOF
cat >>"$f/pair3.mjs" <<'EOF'
test('interrupted rename',()=>fixture(async({swarm,args,run,value,save})=>{
 const pointer=path.join(swarm,'.scaffold-publication/current.json'),committed=fs.readFileSync(pointer)
 value.description='Second generation';save()
 const child=spawn(process.execPath,['--import=./exit3.mjs',...args,'--apply'],{stdio:'inherit'})
 const [code]=await once(child,'close');assert.equal(code,45)
 assert.deepEqual(fs.readFileSync(pointer),committed)
 assert.throws(()=>scope(swarm),/TEST_PLAN_PIPELINE_INVALID/)
 assert.equal(readPublishedPair(swarm,names,false)[0].description,'Published first')
 run('--apply');assert.equal(readPublishedPair(swarm,names)[0].description,'Second generation');assert.equal(scope(swarm).project,'demo')
}))
EOF
node --test "$f/pair3.mjs" > "$HOME/pair" 2>&1 || :
```

## R3-N4 · A17-P008 K06/K08, A03-P003 K08 · AC17-08-A/E

Nova. Im Verzeichnis skills/common/plugins/openclaw-agent-observer nach `node scripts/sync-contract.mjs` die Originalkontrollen `node --test --test-name-pattern='^actual observer preserves|^queue rejection' tests/remediation.test.ts` ausführen. 2/2 bestanden. Dann `head -18 tests/remediation.test.ts >tests/r3.ts`, folgenden Block anfügen und `node tests/r3.ts` in zwei getrennten Prozessen aufrufen.

```ts
const o=observer()
try{
 for(let i=0;i<2;i++)o.instance.handleHook('llm_output',{runId:'r',modelCallId:'a',response:'first'})
 await o.instance.flush()
 const ev=JSON.parse(String(o.writes[0].at(-1)))
 console.log(o.writes.length,ev.identity,ev.payload.response)
}finally{await o.instance.stop()}
```

Soll gleiche Eingabe im Prozess einmal ausgeben und klären, ob der Schutz den Prozess überlebt. Jeweils ein XADD-Aufruf am Recording-Client mit run_id r, model_call_id a und response first. Bei zwei Starts zwei Aufrufe für dieselbe fachliche Identität. Keine Aussage über tatsächliche doppelte Redis-Einträge oder fremde Leserechte. Falls der Strom nur Diagnostik trägt, genügt möglicherweise eine sichtbare Deduplizierung beim Leser. Für verbindliche Zustellung eine dauerhafte Identität am Empfänger nachweisen. Der Test verwendet ausschliesslich erfundene Inhalte.

## R3-N5 · A08-P003/K08, A16-P001/K08, A16-P004/K08

Soll je eine autorisierte Anfrage erst nach registriertem Wait, null neue Sends bei abweichendem Ziel oder Aussteller. Buster mit Originalaufbau bis zur Registrierung bricht bereits beim Laden mit REGISTRY_IMPORT_SIDE_EFFECT:process.nextTick (import-audit-child.mjs:97) ab, auch mit --no-experimental-webstorage im Elternprozess. Keine Schlussfolgerung zur Ursache.

```sh
cd src/skills/nova/plugins/human-approval; head -124 tests/live-function.test.ts > r3.mjs; cat >>r3.mjs <<'EOF'
 try{ console.log('adapters',typeof adapters.invoke); }finally{await adapters.shutdown()}
}
try{await run('probe',{})}finally{server.close()}
EOF
node r3.mjs >"$HOME/ap" 2>&1 && echo OK || echo $?; head -c 540 "$HOME/ap"
grep -nE 'operator.request|execute|capabilit|allowed|target' src/*.ts|head -16
ls ../../../../skills/common/plugin-runtime/foundation/ |head
```

Nova, aktivierte Human-Approval-Stage, lokaler HTTP-Empfänger, Kontext und Wait-Store. Keine Graphenausführung.

```sh
cd src/skills/nova/plugins/human-approval; head -124 tests/live-function.test.ts >check.mjs; cat >>check.mjs <<'EOF'
const {createPluginInvocationContext}=await import('../../core/execution/context.ts')
const {RevocableLease}=await import('../../core/execution/lease.ts')
try{
 for(const [ix,target,issuerId] of [[1,'release-operators','operator:release'],[2,'other','operator:release'],[3,'release-operators','operator:other']]){
 let attempt={runId:'r'+ix,stageId:'approval',attemptId:'a'+ix,attemptNumber:1}
 let owner=granted.snapshot.stages.get('kubeclaw.decision.human-approval')
 let lease={schemaVersion:'invocation-lease.v2',leaseId:'l'+ix,attempt,registration:owner.provenance,status:'active',grants:[...granted.grants.get('kubeclaw.human-approval:approval')],limits:{wallTimeMs:10000,memoryBytes:536870912,cpuMillis:10000},issuedAt:new Date().toISOString(),expiresAt:new Date(Date.now()+10000).toISOString()}
 let input={summary:'S6 R3'},seq=0
 const ctx=createPluginInvocationContext({schemaVersion:'plugin-context.v2',lease,config:{target,issuerId,timeoutMinutes:5},input,guidance:{decision:'pending'},artifacts:[]},new RevocableLease(lease,()=>new Date()),{invoke:async(_,cap,operation,resource,payload)=>adapters.invoke(cap,attempt,'test:'+ix+':'+(++seq),{operation,resource,payload},new AbortController().signal)},{append:async()=>{}})
 let outcome
 try{outcome=(await activated.stages.get('kubeclaw.decision.human-approval').execute(input,ctx,new AbortController().signal )).outcome}catch(e){outcome=e.message.slice(0,170)}
 assert.equal(received.length,1);assert.equal(received[0].waitsAtReceipt.length,1);assert.equal(storedWaits().length,ix===1?1:2)
 if(ix===1)assert.equal(outcome,'wait');else assert.match(outcome,/^CAPABILITY_RESOURCE_DENIED/)
 console.log(ix,outcome,seq,received.length,fs.existsSync(waitStorePath)?storedWaits().length:0)
 }
}finally{await adapters.shutdown()}
}
try{await run('r3',{})}finally{server.close()}
EOF
node check.mjs > "$HOME/s" 2>&1 || :; head -c 590 "$HOME/s"
```


```text
1 wait 2 1 1
2 CAPABILITY_RESOURCE_DENIED:operator.request:other 1 1 2
3 CAPABILITY_RESOURCE_DENIED:signal.wait:operator:other 0 1 2
```

Spalten Fall, Ergebnis, Sequenzzähler, kumulierte Anfragen und Wait-Bestand. Keine zusätzliche Zustellung. Beim falschen Ziel entstand vor der Ablehnung ein zusätzlicher Wait. Ob der Host diesen später aufräumt bleibt offen. Vor Registrierung entscheiden oder Abbruch nachvollziehbar abschliessen. Kein Nachweis des ganzen registrierten Graphen am Zielpin oder echter Empfängerrollen. Buster separat mit node --test tests/verification/reliability/runtime-dispatch-profile-independent.test.mjs 1/1. Geschlossenes Profil ignoriert historische Modellschlüssel auf dem Übertragungsweg und bei Replay. Kein Gateway-Rollentest.

## R3-N6 · A15-P018/K03,K05,K06,K10 und A20-P015/K11

Nova, OpenSSL 3.5.10. Soll nach Verlust der Rückmeldung eine Rücklesung ohne zweite Entscheidung, widersprüchliche Quittung nicht übernehmen. Originaler HTTPS-Client, reconcile nur im Arbeitsspeicher exportiert. SQLite als Testdouble für die Abfragen und dauerhafter Zähler der Gegenseite. Die vier Aufrufe sind getrennte Prozesse.

```sh
cd src; openssl req -x509 -newkey ec -pkeyopt ec_paramgen_curve:prime256v1 -nodes -days 1 -keyout key.pem -out test.pem -subj /CN=localhost -addext subjectAltName=IP:127.0.0.1 >/dev/null 2>&1; echo fixture > test.txt; cat >decision.mjs <<'END'

import {DatabaseSync} from 'node:sqlite'
import {registerHooks} from 'node:module'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import fs from 'node:fs'
const mode=process.argv[2]
if(!mode){
 const dir=fs.mkdtempSync('fixture-')
 for(const step of ['lost','recover','repeat','conflict']){
 const p=spawnSync(process.execPath,['decision.mjs',step,dir],{encoding:'utf8'})
 assert.equal(p.status,0,p.stderr);console.log(step,p.stdout.trim())
 }
}else{
 registerHooks({load(url,c,next){
 const r=next(url,c)
 if(url.endsWith('/server/product-decisions.ts'))return {...r,source:String(r.source)+'\nexport {reconcile}'}
 return r
 }})
 const {reconcile,receiptFor}=await import('./skills/prism/server/product-decisions.ts')
 const {recordProductReceipt}=await import('./skills/prism/storage/product-decisions.ts')
 const db=new DatabaseSync(process.argv[3]+'/case.db')
 db.exec('CREATE TABLE IF NOT EXISTS remote(id TEXT PRIMARY KEY,body TEXT); CREATE TABLE IF NOT EXISTS local(id TEXT PRIMARY KEY,body TEXT)')
 const payload={leaseName:'l',leaseUID:'u',readyDigest:'d',generation:1,issuer:'i',expectedExpiry:'2026-12-01T00:00:00Z'}
 const envelope={payload:Buffer.from(JSON.stringify(payload)).toString('base64')}
 const read=t=>JSON.parse(db.prepare('SELECT body FROM '+t+' WHERE id=?').get('id')?.body??'null')
 const stored={decision_id:'id',payload_digest:'digest',actor_id:'actor',intent:{action:'accept',subject:payload},envelope,receipt:read('local')}
 const receipt={schemaVersion:'demo-product-decision-receipt.v1',decisionId:'id',payloadDigest:'digest',action:'accept',leaseName:'l',leaseUID:'u',readyDigest:'d',generation:1,actorId:'actor',issuer:'i',previousExpiry:payload.expectedExpiry,state:'accepted',envelope,expiresAt:payload.expectedExpiry,appliedAt:'2026-11-20T00:00:00Z'}
 const api={async query(sql,[id,value]){
 assert.equal(id,'id')
 if(sql.startsWith('INSERT INTO prism.product_decision_receipt'))db.prepare('INSERT OR IGNORE INTO local VALUES(?,?)').run(id,value)
 else assert.match(sql,/^SELECT d/);return {rows:[{...stored,receipt:read('local')}]}
 }}
 const calls=[]
 assert.deepEqual(receiptFor(stored,receipt),receipt)
 for (let v of [{...receipt,schemaVersion:'demo-product-decision-receipt.v2'},{...receipt,generation:2},{...receipt,extra:'new'}])assert.throws(()=>receiptFor(stored,v))
 const {createServer}=await import('node:https')
 const server=createServer({key:fs.readFileSync('key.pem'),cert:fs.readFileSync('test.pem')},async(req,res)=>{
 let b='';for await(let c of req)b+=c
 try{let v=await globalThis.local({},req.url,JSON.parse(b));res.end(JSON.stringify(v))}
 catch(e){if(e.message==='REPLY_LOST')res.destroy();else{res.writeHead(404);res.end('DEMO_PRODUCT_MISSING')}}
 })
 await new Promise(r=>server.listen(0,'127.0.0.1',r))
 const cfg={controller:'https://127.0.0.1:'+server.address().port,caFile:'test.pem',tokenFile:'test.txt'}
 globalThis.local=async(_,path,body)=>{
 calls.push(path.split('/').pop())
 if(path.endsWith('/status')){assert.equal(body.decisionId,'id');if(read('remote'))return read('remote');throw Error('MISSING')}
 assert.deepEqual(body,envelope)
 db.prepare('INSERT INTO remote VALUES(?,?)').run('id',JSON.stringify(receipt));throw Error('REPLY_LOST')
 }
 if(mode==='conflict')await assert.rejects(recordProductReceipt(api,'id',{...receipt,state:'different'}),/conflicts with durable audit/)
 else {
 const r=await reconcile(api,cfg,stored)
 assert.equal(r.state,mode==='lost'?'pending':'applied')
 if(mode!=='lost')assert.deepEqual(r.receipt,receipt)
 }
 assert.deepEqual(calls,mode==='lost'?['status','decisions']:mode==='recover'?['status']:[])
 assert.deepEqual(read('remote'),receipt);assert.deepEqual(read('local'),mode==='lost'?null:receipt)
 console.log(calls,Boolean(read('remote')),Boolean(read('local')))
 server.close();db.close()
}

END
node decision.mjs > "$HOME/dt" 2>&1 || :;head -c 605 "$HOME/dt"; git hash-object skills/prism/server/product-decisions.ts skills/prism/server/product-controller.ts;openssl version
```


```text
lost [ 'status', 'decisions' ] true false
recover [ 'status' ] true true
repeat [] true true
conflict [] true true
1d55a6141909ca161bb447ff6f62169f001efdaa
c1e8bc9b980360f9545f0c930ce2008b73f7e05a
OpenSSL 3.5.10 1 Dec 2026 (Library: OpenSSL 3.5.10 1 Dec 2026)
```

Remote vor lokaler Bestätigung vorhanden. Bei recover nur status, danach keine neue Mutation. Abweichende Form und Generation im Test abgelehnt. Zusätzlich node --test skills/nova/plugins/demo-handoff/tests/controller-client.test.mts 1/1. Kein echter PostgreSQL-Restart, kein vollständiger neuer Quittungstyp und kein atomarer Kubernetes-Patch mit Nova-Rücklesung. Siehe auch N12.

## R3-N7 · A20-P004/K08

Nova. Lässt das Rendern einen zweiten Schreiber überhaupt zu? 

```sh
for n in 1 3; do helm template agent-nova charts/kubeclaw -n kubeclaw -f releases/values/nova.yaml --set replicaCount=$n >../nova$n; grep -E 'replicas:|claimName:|type: Recreate' ../nova$n | head -8;done
```

Sowohl 1 als auch 3 Repliken gerendert, Recreate, unveränderte Claims agent-nova-config und agent-nova-workspace. Recreate ist kein Beleg für exklusiven Zugriff gleichzeitig gestarteter Repliken. Kein Start, Mount oder Schreibversuch.

## R3-N8 · A15-P017/K06, A15-P020/K09,K10, A15-P027/K11 und Prism-Kosten

Buster. Als cas.mjs mit node cas.mjs und danach node cas.mjs read starten. Je zwei identische Schreibaufrufe müssen dieselbe ID liefern. In separater Kopie müssen beschädigte und fehlende Daten als solche erkennbar und anschliessend vollständig wiederherstellbar sein.

```js
import {ContentAddressedArtifactStore as Store} from './skills/prism/storage/artifacts.ts'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const w=new Store('working'),r=new Store('restored')
if(!process.argv[2]){
 for(const n of [1,65536,1048576]){
 const bytes=Buffer.alloc(n,7),t=performance.now()
 const [a,b]=await Promise.all([w.put(bytes),w.put(bytes)])
 assert.deepEqual(a,b)
 console.log(n,+(performance.now()-t).toFixed(2),process.resourceUsage().maxRSS)
 fs.appendFileSync('refs',a.artifactId+'\n')
 }
 fs.cpSync('working','restored',{recursive:true})
}else{
 const ids=fs.readFileSync('refs','utf8').trim().split('\n')
 const files=fs.readdirSync('restored',{recursive:true}).filter(x=>x.includes('/'))
 assert.equal(files.length,3)
 for(let id of ids)assert.deepEqual(await r.get(id),await w.get(id))
 const hash=ids[1].split(':')[2],f='restored/'+hash.slice(0,2)+'/'+hash
 fs.writeFileSync(f,'other')
 await assert.rejects(r.get(ids[1]),/PRISM_ARTIFACT_CORRUPT/)
 fs.unlinkSync(f)
 await assert.rejects(r.get(ids[1]),/ENOENT/)
 assert.equal((await r.put(await w.get(ids[1]))).artifactId,ids[1])
 assert.deepEqual(await r.get(ids[1]),await w.get(ids[1]))
 console.log('3 of 3, corrupt, missing, restored',process.resourceUsage().maxRSS)
}
```


```text
1 28.7 71056
65536 18.47 71056
1048576 36.14 73872
3 of 3, corrupt, missing, restored 71560
```

Bytes, ms, Prozess-Maximum KiB. Keine Transaktion mit SQL, keine Aussage über die Dauerhaftigkeit nach Hostverlust.

A15-P004 (nur Projektion), P007, P008, P010, P014, P015 jeweils K09. In contracts/prism/v1 node scripts/generate-validators.mjs, dann in skills/prism als cost.mjs mit node cost.mjs. Erwartet unabhängige IDs, vollständige Ausgabe, keine Doppelzählung.

```js
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {directionSignature} from './directions/index.ts'
import {duplicateSubtree} from './domain/duplicate.ts'
import {evaluate} from './evaluation/index.ts'
import {renderNode} from './renderer/index.ts'
import {projectPreferences} from './preferences/index.ts'
const orig=JSON.parse(fs.readFileSync('../../contracts/prism/v1/fixtures/minimal-web.json'))
for(const n of [1,8,32]){
 const d=structuredClone(orig),r=d.views.home.root
 r.children=Array.from({length:n},(_,i)=>({...r.children[0],id:'title-'+i}))
 const evt=Array.from({length:n},(_,i)=>({schema:'prism.preference-event.v1',userId:'user-one',context:{domain:'dashboard'},source:'explicit',learningScope:'personal',occurredAt:'2026-08-21T00:00:00Z',eventId:'event-'+i,action:'selected',traits:['dense']}))
 let t=performance.now(),ts=[]
 const take=()=>{ts.push(+(performance.now()-t).toFixed(3));t=performance.now()}
 const sig=directionSignature(d);take()
 const copy=duplicateSubtree(d,r,'copy');take()
 const status=evaluate(d).status;take()
 const html=renderNode(r);take()
 const pr=Object.values(projectPreferences([...evt,...evt],Date.parse(evt[0].occurredAt)))[0];take()
 assert.equal(copy.children.length,n);assert.equal(new Set(copy.children.map(x=>x.id)).size,n)
 assert.equal(pr.positive.length,n)
 assert.equal(html.split('Deployments').length-1,n)
 console.log(n,sig.length,status,html.length,ts,process.resourceUsage().maxRSS)
}
```


```text
1 71 needs-attention 183 [ 9.324, 0.363, 0.478, 0.801, 1.428 ] 86824
8 71 needs-attention 673 [ 0.137, 0.1, 0.06, 0.119, 1.01 ] 86952
32 71 needs-attention 2375 [ 0.271, 0.29, 0.096, 0.283, 2.627 ] 88232
ℹ tests 29
ℹ suites 0
ℹ pass 29
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 898.065322
```

Zeilen mit Anzahl, Signaturlänge, Bewertungsstatus, HTML-Länge, ms für Signatur, Kopie, Bewertung, HTML, Präferenzen sowie Peak-RSS KiB. Testzähler aus node --test --test-concurrency=1 tests/domain.test.mts tests/quality.test.mts tests/directions.test.mts tests/renderer.test.mts tests/preview-assets.test.mts. Kleine Einzelproben ohne Last, Eingabetiefe und SQL-Historie offen. Keine Ableitung eines Budgets.

## R3-N9 · A07-P005/K08,K09

Nova, node repair.mjs. Stale muss scheitern, akzeptiertes Signal nach Wiederöffnung einmal im Originaljournal erscheinen.

```js
import {pendingRepair,recordRepairOrder} from './skills/nova/core/lifecycle/repair-budget.ts'
import {authorizedRepair} from './skills/nova/core/lifecycle/repair-authorization.ts'
import {decisionWait} from './skills/nova/core/lifecycle/wait-request.ts'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
const [path]=process.argv.slice(2)
if(!path){
const root=fs.mkdtempSync('auth-')
for(const n of [16,128,512]){
 const stages=[{id:'source',execution:{repairBudget:{categories:{lint:1},maximumOrchestratorOrders:1}},dependsOn:[]},{id:'lint',execution:{repairCategory:'lint'},on:{request_fix:'source'},dependsOn:['source']},...Array.from({length:n},(_,i)=>({id:'s'+i,dependsOn:[i%2?'source':'lint']}))]
 const states=new Map([['source',{repairLedger:[{category:'lint',id:'prev'}]}]])
 const state={stageId:'lint',attemptNumber:2,remediationCyclesUsed:2}
 const t=performance.now()
 const pending=pendingRepair(stages,states,stages[1],state,{outcome:'request_fix'},'run')
 assert.equal(pending.request.invalidatedStageIds.length,n+1)
 const wait=decisionWait({state,action:{type:'request_repair_authorization',pending}},'run','nova')
 const file=root+'/req'+n
 fs.writeFileSync(file,JSON.stringify({stages,state,pending,wait,ledger:states.get('source')}))
 const ms=performance.now()-t
 const r=spawnSync(process.execPath,['repair.mjs',file],{encoding:'utf8'})
 assert.equal(r.status,0,r.stderr)
 console.log(n,ms.toFixed(2),fs.statSync(file).size,r.stdout.trim())
}
}else{
 const {stages,state,pending,wait,ledger}=JSON.parse(fs.readFileSync(path))
 const states=new Map([['source',ledger]])
 const signal={waitId:wait.waitId,signalType:wait.signalType,signalId:'one',issuer:wait.authorizedIssuer,payload:{repairAuthorization:{pendingDigest:pending.digest,reason:'fixture'}}}
 const auth=changes=>authorizedRepair(stages,states,{...state,pendingRepair:pending,wait},{...signal,...changes})
 for(const change of [{waitId:'stale'},{issuer:{type:'orchestrator',id:'second'}},{signalType:'other'}])assert.throws(()=>auth(change),/REPAIR_AUTHORIZATION_ISSUER_INVALID/)
 assert.throws(()=>auth({payload:{repairAuthorization:{pendingDigest:pending.digest,reason:' '}}}),/REPAIR_AUTHORIZATION_INVALID/)
 const {FileJournal}=await import('./skills/nova/core/state/journal.ts')
 const log=new FileJournal(path+'.log')
 assert.equal(log.records().length,0)
 const approved=auth({})
 log.append({signal,approved})
 recordRepairOrder(states,approved);recordRepairOrder(states,approved)
 assert.equal(states.get('source').repairLedger.length,2)
 assert.throws(()=>auth({}),/REPAIR_AUTHORIZATION_STALE/)
 const entry=new FileJournal(path+'.log').records()
 assert.equal(entry.length,1);assert.deepEqual(entry[0].entry.signal,signal)
 console.log('entries',entry.length,process.resourceUsage().maxRSS)
}
```


```text
16 9.56 2107 entries 1 93256
128 1.96 7455 entries 1 92920
512 8.90 26655 entries 1 93688
```

Jeweils ein Eintrag. Kein Nachweis des wirklichen Host-Ausstellers oder einer Obergrenze unter Konkurrenz.

## R3-N10 · Ergänzende Originalfälle

- A18-P016/K07,K11 Nova `node --test --test-name-pattern='old windows|lost events|exact pod|stderr and nonzero' tools/ops-mcp/test/hubble.test.mjs` 4/4. Verlust und Fehler erkennbar im Double. Kein Hubble-CLI/Relay im Test.
- A04-P015/K10,K11 Buster in skills/buster/engine/test-gates/tests `head -8 process-input.test.ts >pipe3.ts && node pipe3.ts`. 8 MiB an schliessendes Kind ergeben erwartete Pipe-Ablehnung, danach host-survived. Nur dieser Ausschnitt. Kein Signaltest nach früherem kill EACCES.
- A04-P017/K09 Buster `node --test tests/verification/reliability/registry-schema-isolation.test.mjs` 2/2. A04-P027 und A07-P003 jeweils K09, je in skills/common/plugins/secret-resolver bzw. wait-store `node tests/live-function.test.ts && node tests/package-boundary.test.mjs` je 2/2. Funktions- und Abgrenzungstests, kein Kostenprofil.

## R3-N11 · A15-P024/K09

Buster Chromium 160.0.8195.19. D-Modul mit Node-Typentfernung, lokale HTTP-Quelle. Soll gültigen Digest akzeptieren, ungültigen ablehnen und bei übergrosser Deklaration die Verbindung vor Testabbau beenden. Zweiter Block nach Rückkehr ins Elternverzeichnis starten.

```sh
cd src; cat >stream.mjs <<'EOF'
import { chromium } from '/app/node_modules/playwright/index.mjs'
import {stripTypeScriptTypes} from 'node:module'
import {readFileSync} from 'node:fs'
import {createServer} from 'node:http'
import {once} from 'node:events'
const js=stripTypeScriptTypes(readFileSync('skills/prism/studio/preview-assets.ts','utf8'))
let over=false
const server=createServer((q,r)=>{
 if(q.url==='/'){r.setHeader('Content-Type','text/html');return r.end('<html></html>')}
 if(q.url==='/asset.js'){r.setHeader('Content-Type','text/javascript');return r.end(js)}
 if(!q.url.startsWith('/v1/')){r.writeHead(404);return r.end()}
 if(!over)return r.end('abc')
 let t=performance.now(),n=0
 r.writeHead(200,{'Content-Length':6000001});r.flushHeaders()
 const timer=setInterval(()=>{if(n>=131072)return clearInterval(timer);r.write(Buffer.alloc(4096));n+=4096},10)
 r.on('close',()=>{clearInterval(timer);console.log('close',n,(performance.now()-t).toFixed(1))})
})
server.listen(0,'127.0.0.1');await once(server,'listening')
let b
try{
 b=await chromium.launch({headless:true});console.log(b.version())
 const page=await b.newPage()
 await page.goto('http://127.0.0.1:'+server.address().port+'/')
 for(over of [false,true]) console.log(await page.evaluate(async()=>{
 const {loadPreviewAssets}=await import('/asset.js')
 try{return (await loadPreviewAssets({assets:{x:{kind:'image',mediaType:'image/png',artifact:'artifact:sha256:'+'a'.repeat(64)}}},new AbortController().signal)).x.src}
 catch(e){return e.message}
 }))
 await new Promise(r=>setTimeout(r,800));console.log('teardown')
}finally{await b?.close();server.closeAllConnections();server.close()}
EOF
node stream.mjs
```


```sh
cd src; sed "s/'a'.repeat(64)/'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad'/" stream.mjs >valid.mjs;node valid.mjs
```


```text
160.0.8195.19
PRISM_PREVIEW_ASSET_INTEGRITY_FAILED:x
PRISM_PREVIEW_ASSET_SIZE_EXCEEDED
close 16384 43.6
teardown
160.0.8195.19
data:image/png;base64,YWJj
PRISM_PREVIEW_ASSET_SIZE_EXCEEDED
close 0 1.8
teardown
```

close erfasst serverseitig geschriebene Bytes und ms seit Anfrage, keine Empfangsbestätigung. 800 ms Beobachtungsfenster ist kein Zielwert. Keine Bilddekodierung, kein vollständiges Studio, kein RSS- oder Lasturteil.

## R3-N12 · A20-P006/K10 · Vorschlag PASS

Nova. R2-H2 verlangt fünf Node-Dateien inklusive Registry-HTTPS und fünf Envoy-Verbrauchern sowie den separaten Controller-Lifecycle. Anfangs js-yaml 5.6.0 ohne Default-Export und yaml nicht verlinkt. Drei Pakete aus dem D-Lock mit Integritätsvergleich in der eigenen Kopie bereitgestellt. Danach einzeln Trust 3/3 und Registry 5/5. Im Sammellauf noch 13 Erfolge und ein Overlay-Dateiabbruch wegen des übergeordneten Links zu 5.6.0. Nur temporären Link auf die Lock-Version umgestellt. Befehle einzeln ab Elternverzeichnis, je identisches HOME und TMPDIR.

```sh
cd src; mkdir -p tests/verification/node_modules; for n in js-yaml yaml argparse;do node -e 'let {resolved,integrity}=require("./package-lock.json").packages["node_modules/"+process.argv[1]];if(!resolved.startsWith("https://registry.npmjs.org/")) throw Error(); console.log(resolved,integrity)' "$n" >../pin; read url digest <../pin; curl -fsS --max-time 4 "$url" -o ../pkg; test "sha512-$(openssl dgst -sha512 -binary ../pkg | openssl base64 -A)" = "$digest";mkdir tests/verification/node_modules/$n;tar xzf ../pkg --strip-components=1 -C tests/verification/node_modules/$n; done
```

```sh
cd src; for f in worker-trust-readiness registry-client-config;do node --test tests/verification/deployment/$f.test.mjs >../$f 2>&1 && echo ok || echo fail; grep -E '✖|Error:|^ℹ' ../$f|cut -c1-180|head -15; done
```

```sh
cd src; node --test --test-concurrency=1 $(for f in worker-trust-readiness registry-client-config ax41-buster-overlay archviewer-policy-provider buster-configuration-scope;do echo tests/verification/deployment/$f.test.mjs;done) >../allh 2>&1 && echo OK || echo fail;grep -E 'ℹ|✖|Error:' ../allh|head -15;sed -n '201,208p' cmd/buster-namespace-controller/demo-product_test.go;sed -n '19,27p' cmd/buster-namespace-controller/demo-producer-interop_test.go
```

```sh
cd src; test -L node_modules/js-yaml; test "$(readlink node_modules/js-yaml)" = /opt/kubeclaw-tools/node_modules/js-yaml; ln -sfn ../tests/verification/node_modules/js-yaml node_modules/js-yaml; node --test --test-concurrency=1 $(for f in worker-trust-readiness registry-client-config ax41-buster-overlay archviewer-policy-provider buster-configuration-scope;do echo tests/verification/deployment/$f.test.mjs;done) >../allh 2>&1 && echo OK || echo fail;grep -E 'ℹ|✖|Error:' ../allh|head -15;sed -n '201,208p' cmd/buster-namespace-controller/demo-product_test.go;sed -n '19,27p' cmd/buster-namespace-controller/demo-producer-interop_test.go
```

```sh
cd src; export CGO_ENABLED=0; go build -p 1 -mod=readonly fmt os context encoding/json
```

```sh
cd src; export CGO_ENABLED=0; go build -p 1 -mod=readonly crypto/tls net/http/httptest testing
```

```sh
cd src; export CGO_ENABLED=0 GOFLAGS=-p=1; go test -count=1 -parallel 1 -v ./cmd/buster-namespace-controller >../finalgo 2>&1 && echo OK || echo fail;grep -c '^--- PASS' ../finalgo;tail -3 ../finalgo;grep -nE 'PRODUCT_TS_EXPORTER|return|exec.Command' cmd/buster-namespace-controller/demo-product_test.go|grep -B2 -A3 EXPORTER;grep -nE 'exec|spawn|test\(' skills/nova/plugins/demo-handoff/tests/handoff.test.mts|head
```

js-yaml 4.3.3, yaml 2.9.1, argparse 2.0.1. Node 24.24.0 statt früherem 26.15.0. 15/15 ohne Skip in 3014.61554 ms, unzulässiger Policy-Provider erwartungsgemäss abgewiesen. Go 1.27.5 gegenüber go.mod Sprachstand 1.22. CPU auf eine Go-Ausführung beschränkt, kein Moduldownload. 75 Top-Level PASS ohne SKIP, ok in 2.258 s. Vorlauf ohne vet 75 in 2.238 s, nicht addiert. Der reguläre TestProductDecisionCASRecoveryAndLifecycle erfasst auch uncertain_response_recovers_atomically_without_second_apply mit Test-API. TestProductTypeScriptInterop ruft den TS-Exporter auf (Teilbeleg A15-P027/K11). TestNovaDemoHandoffProducerInterop ohne Eingabebundle testet nur den Originalhandler. Build-Tag native_product verlangt eine separate Loopback-Kubernetes-API. Weder dieser Modus noch eine Pipeline wurden gestartet. Für A20-P015/K11 bleibt die reale Speichergrenze offen. Für A20-P032/K10 fehlt weiterhin der vollständige Exportvergleich.

Nachzählung N12 ab src mit `grep -cE '^[[:space:]]*--- SKIP' ../finalgo` ergibt 0.

## R3-N13 · A03-P005 und A03-P006 K09 · AC36-D

Nova. Go 1.27.5 (go.mod 1.24), TS direkt mit Node 24.24.0, Ajv 8.20.0. In eigener Kopie mit privatem HOME einschliesslich Go-Cache. Go-Standardbibliothek aus N12. Einmal explizit Standardproxy für das im Modul fixierte Paket (json-canonicalization 19d51d7fe467), go mod verify meldete all modules verified. Ab Elternverzeichnis je Block. Beide Leser müssen dieselben kanonischen Bytes bis 10000 akzeptieren und 10001 ablehnen. Erste Kontrolle mit nicht kanonischer Feldreihenfolge scheiterte erwartungsgemäss bei TS in allen fünf Fällen, bei Go im ersten Fall mit wire JSON is not RFC 8785 canonical. Erst die zweite Messung erreicht die Mengenschranke.

```sh
cd src/contracts/pipeline-observability/v1/go;grep '^export' ../src/validation.ts |cut -c1-145;GOPROXY=https://proxy.golang.org go mod download && go mod verify
```


```sh
cd src/contracts/pipeline-observability/v1/go
cat >cost_test.go <<'EOF'
package observabilityv1
import ("testing";"os";"time";"fmt";"syscall")
func TestR3(t *testing.T){
 for _,n:=range []int{100,1000,3000,10000,10001}{
 b,e:=os.ReadFile(fmt.Sprint(n));if e!=nil{t.Fatal(e)}
 start:=time.Now()
 _,e=DecodeObservabilityCompletenessStrict(b)
 d:=time.Since(start)
 var u syscall.Rusage;syscall.Getrusage(0,&u)
 fmt.Println(n,e==nil,d,u.Maxrss)
 if (e==nil)!=(n<=10000){t.Fatal(e)}
 }
}
EOF
cat >cost.mjs <<'EOF'
import fs from 'node:fs'
import {decodePipelineObservabilityContract as decode} from '../src/validation.ts'
for(let n of [100,1000,3000,10000,10001]){
 let arr=Array.from({length:n},(_,i)=>'c'+i)
 let b=Buffer.from(JSON.stringify({schemaVersion:'observability-completeness.v1',pipelineRunId:'r',state:'complete',requiredClosureIds:arr,admittedClosureIds:arr,missingClosureIds:[],missingRanges:[],unresolvedItems:[],evaluatedAt:'2026-01-01T00:00:00Z'}))
 fs.writeFileSync(''+n,b)
 let t=performance.now(),ok=true
 try{decode('observabilityCompleteness',b)}catch(e){ok=false; console.log(e.message.slice(0,100))}
 console.log(n,ok,(performance.now()-t).toFixed(3),process.resourceUsage().maxRSS)
}
EOF
node cost.mjs && CGO_ENABLED=0 go test -p 1 -run '^TestR3$' -count=1 -v .
```


```sh
cd src;grep -cE '^[[:space:]]*--- SKIP' ../finalgo || :;cd contracts/pipeline-observability/v1/go;sed -i 's/as decode}/as decode,canonicalJson}/;s/JSON.stringify(/canonicalJson(/' cost.mjs;node cost.mjs && CGO_ENABLED=0 go test -p 1 -run '^TestR3$' -count=1 -v .
```


```text
0
100 true 35.794 89084
1000 true 12.764 91772
3000 true 71.544 91772
10000 true 815.664 94176
OBSERVABILITY_CONTRACT_INVALID:observabilityCompleteness:/requiredClosureIds must NOT have more than
10001 false 533.167 95472
=== RUN   TestR3
100 true 248.987µs 25904
1000 true 1.194441ms 25904
3000 true 3.607464ms 25904
10000 true 12.149397ms 25904
10001 false 6.761586ms 25904
--- PASS: TestR3 (0.02s)
PASS
ok  	kubeclaw.dev/pipeline-observability/go	0.027s
```

Erste Zeile Skip-Zähler N12. Spalten Anzahl, akzeptiert, Zeit (Node ms, Go mit Einheit), bisheriger maximaler Prozess-RSS KiB. Gleiche vollständige Listen required/admitted ohne Lücken. Einzelwerte inkl. Erstinitialisierung, kein Leistungsverhältnis für andere Daten oder parallele Arbeit, keine Jobgrenze vereinbart. Geteilte Konformitätsvektoren vor Wiederverwendung beibehalten. 
