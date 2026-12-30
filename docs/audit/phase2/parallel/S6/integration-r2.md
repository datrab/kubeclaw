# S6 · Runde 2 · Lokale Integrations- und Wiederanlaufprüfungen

D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9` in isolierter Teilkopie. Windows, Node 24.24.0, Ajv 8.20.0 und ajv-formats 3.0.1. Workspace-Auflösung über link.mjs aus [node.md](node.md), NODE_OPTIONS=--import=./link.mjs. TEMP und TMP zeigen in die Wegwerfkopie. Keine echten Pipeline-Läufe oder produktiven Ziele. Die Kopfzeile benennt Paket und Kriterium, die R2-ID ist die zusätzliche lokale AC-ID. Weitere Berichtsfelder aus [blocked.csv](blocked.csv) gelten je Schlüssel.

Erneute Umgebungsprüfung mit `Get-Command go,bash,docker,psql,redis-server,node` findet nur Node. Git-MSYS `sh.exe --version` endet erneut mit NtCreateDirectoryObject 0xC0000022. `curl.exe -IsS --max-time 6 https://go.dev/dl/` ergibt DNS-Fehler 6. Keine Übertragung von Windows-Befunden auf Linux.

## R2-I01 · A17-P002/K10 A17-P004/K10

BLOCKED. [S2 AC4](https://github.com/datrab/kubeclaw/blob/0b6ad06917a2528ce27c2cf438328756374551a5/docs/audit/phase2/parallel/S2/A17-P002.md) und [S5 T](https://github.com/datrab/kubeclaw/blob/2b34dd91474e5634086fca64a72bd6597e171a82/docs/audit/phase2/parallel/S5/A17-P004.md). Originalfälle ohne Start einer Pipeline. Ziel ist Erkennung von Änderungen, explizite Grenzen des Altbestands und diagnostische CLI-Ausgabe.

```powershell
node --test --test-name-pattern="^filesystem snapshot|^legacy roots|^root and nested|^original legacy resolver|^actual CLI identifies|^actual CLI preserves" tests/verification/reliability/observability-retirement-plan.test.mjs
node --test --test-name-pattern='^original legacy resolver' tests/verification/reliability/observability-retirement-plan.test.mjs
```

4/6 bestanden. Dateisnapshot und nachträgliche Dateien erkannt, beide CLI-Fälle mit begrenzter Diagnose bestanden. Zwei Abbrüche wegen EPERM symlink Z. 180 und 203. Der zweite ist einzeln reproduziert, nach funktionierender 16-Byte-Grenze, Ablehnung von 0 und Annahme mit exakt passender Länge. Bei den drei weiteren Projektionsdateien war bereits der Vorlauf mit Testfilter durch fehlende Buster-/Worker- und Operator-Module in der Teilkopie unvollständig. Die Originalfälle mit echten Pipeline-Aufrufen bleiben ausgenommen. Für die offenen Grenzen auf Linux mit vollständigem Workspace, Symlink- und Lockunterstützung sowie zulässigen Test-Fixtures wiederholen.

## R2-I02 · A17-P002/K06 A17-P002/K10 A17-P004/K06

BLOCKED. S2 AC4 und S5 T wie R2-I01. Die Probe betrifft die gemeinsame Speichergrenze, keine vollständige Operator- oder Nova-Projektion. Originaltest mit `node --test --test-name-pattern='^exact retirement|^original v1' tests/verification/reliability/telemetry-retirement.test.mjs` ergibt zweimal EPERM fsync an durable-delivery.ts:128. Mit der unten vollständig gezeigten seriellen Testschicht 2/2 bestanden. Exakte Grössenbilanz für sechs Längen, erneute Öffnung sowie Erhalt des Legacy-Records bei Wiederholung. Die Testschicht ersetzt ausschliesslich im Speicher dieses Prozesses die Verzeichnis-Synchronisierung und den Linux-Kernellock und setzt zwei definierte Prozessabbrüche. Dateisynchronisierung, Umbenennung, Aufräumlogik und Store bleiben aktiv.

Zusatzprobe mit 5000 x-Zeichen. Erwartet sind ein unveränderter Ursprungszustand vor Umbenennung und nach Umbenennung eine einzige wirksame Freigabe. Kindprozess vor rename mit 31 beendet, 5367 Bytes unverändert, ein Record, nach erneutem Lesen kein temporärer Rest. Zweiter Prozess nach rename mit 32 beendet, 725 Bytes, null Records, ein Tombstone und eine Quittung. Erneute Autorisierung genau einmal mit leerer Auswahl, newlyRetired=false und ursprüngliche Differenz 4642 Bytes. Anderer Akteur ergibt DURABLE_RETIREMENT_CONFLICT, abgelehnte Wiederholung DENIED. Beide lassen den Store bytegleich. Kein Nachweis für konkurrierende Writer, Linux-Kernel, Stromausfall oder CLI-Bilanz. Originalfälle unter Linux mit echten Locks und Verzeichnis-fsync erneut ausführen.

```powershell
node --import=./hook.mjs --test --test-name-pattern='^exact retirement|^original v1' tests/verification/reliability/telemetry-retirement.test.mjs; node --import=./hook.mjs crash.mjs
```

### hook.mjs

```js
import {registerHooks} from 'node:module'
registerHooks({load(url,ctx,next){
 const r=next(url,ctx)
 if(!url.endsWith('/foundation/observability/durable-delivery.ts'))return r
 const s=String(r.source)
 return {...r,source:s.replace(/async function syncDirectory[^]*?\n}/,'async function syncDirectory(){}').replace(/async function acquireKernelLock[^]*?\n}/,'async function acquireKernelLock(){return async()=>{}}').replace('await fs.rename(temporary, file);',`if(process.env.S6STOP==='before')process.exit(31)
 await fs.rename(temporary, file);
 if(process.env.S6STOP==='after')process.exit(32)`)}
}})
```

### crash.mjs

```js
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
import {FileDurableRecordStore} from './skills/common/plugin-runtime/foundation/observability/durable-records.ts'
const dir=process.argv[2]||fs.mkdtempSync('r2-')
const store=new FileDurableRecordStore(dir,{maximumRecords:4,maximumBytes:100000,maximumRecordBytes:20000})
const file=dir+'/records/store.json'
const intent=()=>JSON.parse(fs.readFileSync(dir+'/intent'))
if(process.argv[2]){
 await store.retire(intent(),async()=>{})
 throw Error('stop missed')
}
const payload={text:'x'.repeat(5000)}
const {record}=await store.append('stream','key',payload,'run:a')
fs.writeFileSync(dir+'/intent',JSON.stringify({operationId:'retire',actor:'operator',owner:'run:a',stream:'stream',records:[{idempotencyKey:'key',payloadDigest:record.payloadDigest}],evidence:{}}))
const original=fs.readFileSync(file)
for(const phase of ['before','after']){
 const r=spawnSync(process.execPath,['--import=./hook.mjs','crash.mjs',dir],{env:{...process.env,S6STOP:phase},encoding:'utf8'})
 assert.equal(r.status,phase==='before'?31:32,r.stderr)
 if(phase==='before'){
 assert.deepEqual(fs.readFileSync(file),original)
 assert.equal((await store.read('stream')).length,1)
 assert.equal(fs.readdirSync(dir+'/records').filter(x=>x.endsWith('.tmp')).length,0)
 }
}
const committed=fs.readFileSync(file)
const data=JSON.parse(committed)
assert.deepEqual([data.records.length,data.tombstones.length,data.retirements.length],[0,1,1])
let auth=0
const receipt=await store.retire(intent(),async rows=>{auth++;assert.equal(rows.length,0)})
assert.equal(auth,1);assert.equal(receipt.newlyRetired,false)
assert.equal(receipt.releasedBytes,original.length-committed.length)
await assert.rejects(store.retire({...intent(),actor:'second'},async()=>{}),/DURABLE_RETIREMENT_CONFLICT/)
await assert.rejects(store.retire(intent(),async()=>{throw Error('DENIED')}),/DENIED/)
assert.deepEqual(fs.readFileSync(file),committed)
console.log(original.length,committed.length,receipt.releasedBytes,receipt.newlyRetired)
```

## R2-I03 · A15-P018/K03 A15-P018/K06 A15-P018/K10

BLOCKED. [S1 AC18-C](https://github.com/datrab/kubeclaw/blob/bac5a8daadc9877812b48a3e705147d109628e7b/docs/audit/phase2/parallel/S1/A15-P018.md). Originaltests mit `node --test --test-concurrency=1 skills/prism/tests/*.test.m*` in einer Kopie mit ausschliesslich folgenden Testdateien.

```text
skills/prism/tests/control-decisions.test.mts
skills/prism/tests/control-server-config.test.mts
skills/prism/tests/internal-auth.test.mts
skills/prism/tests/preference-bridge.test.mjs
skills/prism/tests/preferences-generation.test.mts
skills/prism/tests/product-decisions.test.mts
skills/prism/tests/studio-proxy.test.mts
skills/prism/tests/worker-shutdown-boundaries.test.mts
```

Fünf bestandene Fälle. Drei Control-Konfigurationsfälle bestätigten Defaults, fehlende Pflichtwerte und Isolation gegen nachträgliche Änderungen. Präferenzübergabe aus festem Snapshot und Weiterleitung aller Set-Cookie-Header ebenfalls bestanden. Fünf Importabbrüche auf Dateiebene. control-decisions, internal-auth, preferences-generation und product-decisions melden ERR_MODULE_NOT_FOUND für @electric-sql/pglite, worker-shutdown-boundaries für pg. Abrufversuch `curl.exe -IsS --max-time 5 https://registry.npmjs.org/pg/` DNS-Fehler 6. Für den Wiederanlauf pg 8.23.1, @electric-sql/pglite 0.6.3 und @electric-sql/pglite-pgvector 0.1.3 laut D bereitstellen. Keine einzelne nicht gestartete Assertion als Produktfehler zählen.

Zusatzprobe `node decision.mjs` mit Node 24.24.0 und SQLite 3.54.1. Die D-Funktionen reconcile, receiptFor und recordProductReceipt laufen mit einem lokal exponierten Export, vereinfachtem SQLite-Adapter für die beiden DB-Operationen und einem kontrollierten Controller. Eingabe ist eine synthetisch bereits erfasste Entscheidung accept. Soll ist nach einer verlorenen Antwort ein Statusabgleich ohne erneute Entscheidung, eine einzige passende lokale Quittung und Ablehnung einer abweichenden Quittung. Vier getrennte Prozesse. Der erste beobachtet nach Status und lokaler Annahme mit verlorener Antwort pending und nur den Controllerdatensatz. Der zweite erreicht applied durch genau einen Statusabruf und schreibt die passende Quittung. Der dritte liefert applied ohne Controlleraufruf. Der vierte erkennt den widersprüchlichen Beleg mit product receipt conflicts with durable audit. Die gespeicherten Quittungen bleiben identisch. Das belegt das Verhalten des Abgleichs. Echte Signatur, TLS, SQL-Dialekt, Initialpersistenz der Entscheidung, konkurrierende Inserts und PostgreSQL sind damit offen.

### decision.mjs

```js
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
 if(url.endsWith('/server/product-controller.ts'))return {...r,source:'export class ProductControllerError extends Error {}\nexport const productController=(...args)=>globalThis.local(...args)'}
 if(url.endsWith('/server/product-decisions.ts'))return {...r,source:String(r.source)+'\nexport {reconcile}'}
 return r
 }})
 const {reconcile}=await import('./skills/prism/server/product-decisions.ts')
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
 globalThis.local=async(_,path,body)=>{
 calls.push(path.split('/').pop())
 if(path.endsWith('/status')){assert.equal(body.decisionId,'id');if(read('remote'))return read('remote');throw Error('MISSING')}
 assert.deepEqual(body,envelope)
 db.prepare('INSERT INTO remote VALUES(?,?)').run('id',JSON.stringify(receipt));throw Error('REPLY_LOST')
 }
 if(mode==='conflict')await assert.rejects(recordProductReceipt(api,'id',{...receipt,state:'different'}),/conflicts with durable audit/)
 else {
 const r=await reconcile(api,{},stored)
 assert.equal(r.state,mode==='lost'?'pending':'applied')
 if(mode!=='lost')assert.deepEqual(r.receipt,receipt)
 }
 assert.deepEqual(calls,mode==='lost'?['status','decisions']:mode==='recover'?['status']:[])
 assert.deepEqual(read('remote'),receipt);assert.deepEqual(read('local'),mode==='lost'?null:receipt)
 console.log(calls,Boolean(read('remote')),Boolean(read('local')))
 db.close()
}
```

## R2-I04 · A07-P002/K10

BLOCKED. [S2 AC2-A](https://github.com/datrab/kubeclaw/blob/f3b2a2d66d1b34c68519973242d09da29626dfe9/docs/audit/phase2/parallel/S2/A07-P002.md). Originale Paketgrenze bestanden. Funktionstest nativ EPERM fsync Z. 128. Mit hook.mjs gelingen Erstschreiben, Wiederholung, Ablehnung eines widersprüchlichen Schlüssels und Lesen der Sequenz 1/2. Z. 47 bricht mit 438 statt 384 ab, also Windows-Modus 0666 statt POSIX 0600. Nachgelagerte Assertions im Originaltest damit unerreicht. Keine Linux-Freigabe. Für die Zusatzprobe im Paketverzeichnis die folgende Datei state.mjs ablegen.

```powershell
Set-Location skills/common/plugins/state-store; $env:NODE_OPTIONS='--import=../../../../link.mjs'; node tests/package-boundary.test.mjs; node tests/live-function.test.ts; node --import=../../../../hook.mjs tests/live-function.test.ts
node state.mjs
```

Soll ist genau ein sichtbarer Eintrag nach Wiederholung über einen Prozessneustart. Drei echte Kindprozesse mit identischem Adapter und Originalfixture bis vor try. Vor rename Exit 31 ohne store.json, nach rename Exit 32 mit store.json, Wiederholung Exit 0 mit appended=false und Sequenz 1. Abweichender Wert ergibt STATE_IDEMPOTENCY_CONFLICT, danach weiterhin ein Eintrag. Grenzen von R2-I02 gelten. Auf Linux im Zielprofil Node 26.15.0 mit vollständigen Berechtigungs- und Lockprüfungen nachholen.

```js
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
const test=fs.readFileSync('tests/live-function.test.ts','utf8')
const init=test.slice(test.indexOf('const { activate }'),test.indexOf('try {'))
const root=fs.mkdtempSync('s6-state-')
for(const step of ['before','after','retry']){
 const body=`import assert from 'node:assert/strict'
 import fs from 'node:fs'
 import path from 'node:path'
 import {pathToFileURL} from 'node:url'
 const root='${root}'
 ${init}
 await adapter.ready()
 const res=await request('state.append','append','append:one',{status:'started'})
 assert.equal(res.appended,false)
 assert.equal(res.entry.sequence,1)
 await assert.rejects(request('state.append','append','append:one',{status:'other'}),/STATE_IDEMPOTENCY_CONFLICT/)
 assert.equal((await request('state.read','read','read:one')).entries.length,1)
 await adapter.shutdown()`
 const r=spawnSync(process.execPath,['--import=../../../../hook.mjs','--input-type=module','-e',body],{env:{...process.env,S6STOP:step},encoding:'utf8'})
 assert.equal(r.status,{before:31,after:32,retry:0}[step],r.stderr)
 console.log(step,r.status,fs.existsSync(root+'/records/store.json'))
}
```

## R2-I05 · A05-P005/K06 A05-P005/K09

BLOCKED. [S5 AC01/02](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A05-P005.md). Aus Wurzel der D-Kopie, NODE_OPTIONS wieder wie eingangs. Ursprünglich fehlende lokale Prism-Verträge, Schemas und Fixture worker-journal-writer.mjs ergänzt. Massgeblich ist der letzte gemeinsame Lauf.

```powershell
node --test --test-concurrency=1 tests/verification/reliability/native-process-launches.test.mts tests/verification/reliability/native-process-cancellation.test.mts tests/verification/reliability/worker-native-journal.test.mts tests/verification/reliability/worker-native-contract.test.mts tests/verification/reliability/worker-native-observation.test.mts
node spool.mjs
$env:SERIAL='1'
node spool.mjs
```

20 Originalfälle, 9 bestanden, 11 Fehler, keine Skips. Launches 5/5 inklusive vier paralleler Prozesse, erneuter Drain, Startverweigerung, fehlendes Programm, Exit 7, Kontrollkanal und Timergrenzen. Cancellation 1/3, falsche Limits abgewiesen, kooperativer Prozess beendet durch SIGTERM statt Exit 0, bei unkooperativem Prozess forced=false statt true. Journal 0/6, process.getuid fehlt und der letzte konkurrierende Writer beendet sich vor Annahme. Contract 2/3 und Observation 1/3. V1/V3-Verträge und Ablehnung gewöhnlicher Verzeichnisse bestätigt. Für den Rest fehlen /proc/self/cgroup und /sys. Das Windows-Signalverhalten belegt keine Abweichung unter Linux.

Zusatzprobe spool.mjs. Soll ist Erhalt der vier bereits quittierten Bytes nach Prozessende ohne close und Ablehnung der Überschreitung. Original bricht mit WORKER_OUTPUT_SPOOL_CREATE_FAILED durch EPERM Verzeichnis-fsync ab. Mit ausschliesslich für diese Probe ersetzter Verzeichnissynchronisierung bleiben Dateischreiben und Datei-fsync aktiv. Nach Exit 39 ergeben sich stdout ab und stderr cd, je zwei Bytes, auch nach Mutation des Eingabepuffers. Das fünfte Byte wird mit SPOOL_LIMIT abgewiesen. Lesen unter Budget 3 ergibt SPOOL_FILE_INVALID, Wiederanlage EEXIST, anschliessend identische Bytes und Digests. Keine Aussage zu Stromverlust oder Kernelreservierung. Auf delegiertem Linux-Scope mit unterbrochenem Writer und Journal erneut prüfen, tatsächliche Drain-Zeit und Archivquittung erfassen.

```js
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
import {spawnSync} from 'node:child_process'
import {registerHooks} from 'node:module'
if(process.env.SERIAL==='1')registerHooks({load(u,c,n){
 const r=n(u,c)
 return u.endsWith('/native-output-spool.ts')?{...r,source:String(r.source).replace(/async function syncDirectories[^]*?\n}/,'async function syncDirectories(){}')}:r
}})
const {NativeWorkerOutputSpool:Spool,readNativeWorkerOutput:read}=await import('./skills/worker/core/worker/native-output-spool.ts')
const root=process.argv[2]||resolve(fs.mkdtempSync('out-'),'spool')
if(process.argv[2]){
 const spool=await Spool.create(root,4)
 const b=Buffer.from('ab')
 const one=spool.append('stdout',b);b.fill(0)
 await Promise.all([one,spool.append('stderr',Buffer.from('cd'))])
 await assert.rejects(spool.append('stdout',Buffer.from('e')),/SPOOL_LIMIT/)
 await spool.flush()
 process.exit(39)
}
const p=spawnSync(process.execPath,['spool.mjs',root],{encoding:'utf8'})
assert.equal(p.status,39,p.stderr)
const r=await read(root,4)
assert.equal(r.stdout.bytes.toString(),'ab')
assert.equal(r.stderr.bytes.toString(),'cd')
await assert.rejects(read(root,3),/SPOOL_FILE_INVALID/)
await assert.rejects(Spool.create(root,4),{code:'EEXIST'})
assert.deepEqual(await read(root,4),r)
console.log('reopen',r.stdout.sizeBytes,r.stderr.sizeBytes)
```

## R2-I06 · A04-P015/K10 A04-P015/K11 A04-P023/K06

BLOCKED. [S3 AC15-L](https://github.com/datrab/kubeclaw/blob/c70c6397fed03c2e9d1dda4f66a98ce98df39798/docs/audit/phase2/parallel/S3/A04-P015.md) und [S1 AC23-A/L](https://github.com/datrab/kubeclaw/blob/f6d23355d29ab25e81c73f79fc5f1cec8154072d/docs/audit/phase2/parallel/S1/A04-P023.md). Vier Originalbefehle aus der D-Kopie.

```powershell
Remove-Item Env:NODE_OPTIONS
node --import=./link.mjs skills/buster/engine/test-gates/tests/process-input.test.ts
node --import=./link.mjs skills/buster/engine/test-gates/tests/process-input-lifecycle.test.ts
Set-Location skills/common/plugins/command-runner
$env:TEMP=(Get-Location).Path
$env:TMP=$env:TEMP
node tests/package-boundary.test.mjs
node --import=../../../../link.mjs tests/live-function.test.ts
```

process-input meldet bei 8 MiB an einen schliessenden Prozess PIPE_TEST_STDIN_FAILED mit write EOF statt EPIPE oder ECONNRESET. Die isolierte Wiederholung bestätigt EOF. Die vier nachfolgenden Assertions separat erfolgreich. Dafür im selben Testordner input-tail.ts aus dem Original bis vor das erste await assert.rejects und ab const after erstellen, in der Ausgabe checks: 5 auf 4 anpassen. Aus der Wurzel `node --import=./link.mjs skills/buster/engine/test-gates/tests/input-tail.ts` ausführen. Der nachfolgende Prozess liefert host-survived, 50 ms ergeben TIMEOUT, Abort ergibt CANCELLED mit identischer Ursache, 2048 Bytes bei Limit 1024 ergeben OUTPUT_LIMIT. Die ursprüngliche Fünferserie bleibt rot. Lifecycle erwartet IDENTITY_UNAVAILABLE und scheitert vorher an ENOENT für /proc/self/status. Keine erneute Ausführung der auf Linux-Prozessgruppen und /proc angewiesenen Nachfahren-Tests unter Windows. Die Übergabe des Fehlers bei offener Pipe muss auf Linux wiederholt werden.

Command Runner bestätigt die Paketgrenze. Der vollständige Funktionstest scheitert an COMMAND_OUTPUT_LIMIT_EXCEEDED beim Ausgeben des langen Arbeitsverzeichnisses unter dem 128-Byte-Limit. Zusatzprobe im Paket als `node --import=../../../../link.mjs extra.mjs` mit TEMP und TMP am temporären Kopiestamm. Echte Kindprozesse liefern wie erwartet ok, 129 Bytes werden abgewiesen. Erst nach Bereitschaft des dritten Prozesses wird shutdown eingeleitet. Bei Rückgabe liegt exitCode=null mit SIGTERM vor, ein Folgeauftrag wird mit ADAPTER_SHUTTING_DOWN abgewiesen. Das Kind reagiert auf TERM, anders als die spätere Linux-Fixture des Originals. Keine Aussage zu SIGKILL-Eskalation, Gruppenbereinigung oder dauerhafter Quittierung.

```js
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
const src=fs.readFileSync('tests/live-function.test.ts','utf8')
const body=src.slice(src.indexOf('const temporary'),src.indexOf('const adapter = createAdapter();'))
const {activate}=await import('./src/adapter.ts')
const {CommandRunner}=await import('./src/runner.ts')
const load=new Function('fs','path','os','activate','CommandRunner',body.replace(/^const \{ (activate|CommandRunner) \} = await .*$/gm,'')+'\nreturn {createAdapter,run,temporary}')
const {createAdapter,run,temporary}=load(fs,path,await import('node:os'),activate,CommandRunner)
const a=createAdapter()
await a.ready()
const out=await run(a,['-e','process.stdout.write("ok")'])
assert.equal(out.stdout,'ok')
await assert.rejects(run(a,['-e','process.stdout.write("x".repeat(129))']),/COMMAND_OUTPUT_LIMIT_EXCEEDED/)
const marker=path.join(temporary,'ready')
const pending=run(a,['-e',`require('node:fs').writeFileSync(${JSON.stringify(marker)},'1');setTimeout(()=>{},1500)`])
for(let i=0;i<100&&!fs.existsSync(marker);i++)await new Promise(r=>setTimeout(r,10))
assert.ok(fs.existsSync(marker))
await a.shutdown(new AbortController().signal)
const r=await pending
assert.equal(r.exitCode,null);assert.ok(r.signal)
await assert.rejects(run(a,[]),/ADAPTER_SHUTTING_DOWN/)
console.log(out.stdout,r.signal,'refused')
```

## R2-I07 · A17-P002/K06 A17-P002/K10 A17-P004/K06 A17-P004/K10 A07-P002/K10 A05-P005/K06 A05-P005/K09 A15-P018/K10

Linux-Nachtrag zu R2-I01–05 mit denselben Sollwerten, Eingaben, Berichtspfaden und Belegcommits. Die früheren Windows-Grenzen bleiben als Versuchshistorie erhalten. Alle genannten Kriterien bleiben in dieser Lieferung BLOCKED, die folgenden Teilnachweise sind neu.

Ausführung im ausdrücklich autorisierten temporären Nova-Arbeitsverzeichnis. Keine Dienst- oder Datenzugriffe. D-Archiv selektiv extrahiert, 22 Git-Blob-IDs per git hash-object gegen das jeweilige GitHub-Objekt auf D verglichen, 22 Übereinstimmungen. Node 24.24.0, Ajv 8.20.0 und ajv-formats 3.0.1 aus dem schreibgeschützten Werkzeugbestand. Kein pg oder @electric-sql im obersten Werkzeugverzeichnis. Isolierte Shell mit env -i, PATH=/usr/local/bin:/usr/bin:/bin, HOME, TMP und TMPDIR im temporären Ordner, umask 077. Kein Windows-Auflösungshook. Für Wiederholung in einer frischen isolierten Kopie mit dem gleichen Werkzeugbestand die folgenden Pfade aus D extrahieren, je Ordner mit der Wurzelpräfixlänge eins. Keine bereits benutzte Arbeitskopie verwenden.

```sh
P=kubeclaw-ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9; tar xzf ../D.tgz --strip-components=1 --no-same-owner "$P/package.json" "$P/contracts" "$P/skills/common/plugin-runtime" "$P/skills/common/plugins/state-store" "$P/skills/common/plugins/telemetry-store" "$P/skills/worker/core" "$P/skills/nova/core" "$P/skills/prism" "$P/skills/buster/engine" "$P/scripts/observability-retirement" "$P/scripts/observability-retirement-plan.mjs" "$P/scripts/retire-telemetry.mjs" "$P/tests/verification/reliability" "$P/tests/fixtures/native-cancellation-child.mts" "$P/tests/fixtures/worker-journal-writer.mjs"; mkdir -p node_modules/@kubeclaw; ln -s /opt/kubeclaw-tools/node_modules/ajv node_modules/ajv; ln -s /opt/kubeclaw-tools/node_modules/ajv-formats node_modules/ajv-formats; node --input-type=commonjs <<'JS'
const fs=require('fs'),path=require('path')
for(const f of fs.globSync(['skills/**/package.json','contracts/**/package.json'])){
 const p=JSON.parse(fs.readFileSync(f));if(p.name?.startsWith('@kubeclaw/'))fs.symlinkSync(path.resolve(path.dirname(f)),'node_modules/'+p.name)
}
console.log(require('ajv/package.json').version,require('ajv-formats/package.json').version)
JS
command -v git; ls node_modules/@kubeclaw
```

**Abgeschlossene Originaltests.** Der erste Planerbefehl aus R2-I01 unter Linux mit timeout 15s bestand 6/6 in 3749,68 ms, einschliesslich beider zuvor durch symlink blockierten Fälle. Der erste Telemetrie-Befehl aus R2-I02 ohne Hook mit timeout 15s bestand 2/2 in 726,15 ms. Drei datenbankfreie Prism-Dateien bestanden 5/5 in 444,91 ms mit `timeout 8s node --test --test-concurrency=1 skills/prism/tests/control-server-config.test.mts skills/prism/tests/studio-proxy.test.mts skills/prism/tests/preference-bridge.test.mjs`. Keine vollständige Projektions-, SQL- oder Pipeline-Abnahme.

**Nicht auswertbare Serie.** Der folgende getrennte Sammelaufruf mit 30-Sekunden-Grenze lieferte keine verwertbare Antwort. Wegen unklaren Abschlusses nicht wiederholt, keine Teilzählung oder Aussage über die Ursache. Einzutragen bleibt ein neuer kontrollierter Einzellauf nach Klärung des Ausführungsstatus.

```sh
cd skills/common/plugins/state-store; node tests/package-boundary.test.mjs; node tests/live-function.test.ts; cd "$HOME"; node --test --test-concurrency=1 tests/verification/reliability/worker-native-journal.test.mts tests/verification/reliability/native-process-launches.test.mts tests/verification/reliability/native-process-cancellation.test.mts
```

**Drei zusätzliche Gegenproben.** Dieselben crash.mjs und spool.mjs wie oben, ohne SERIAL, unter Linux mit aktivem flock und echter Datei- und Verzeichnis-Synchronisierung. Für den Abbruch in den Testprozessen gilt diese Linux-Variante von hook.mjs. Nur der Abbruchpunkt wird hinzugefügt.

```js
import {registerHooks} from 'node:module'
registerHooks({load(url,ctx,next){
 const r=next(url,ctx)
 if(!url.endsWith('/foundation/observability/durable-delivery.ts'))return r
 const s=String(r.source)
 return {...r,source:s.replace('await fs.rename(temporary, file);',`if(process.env.S6STOP==='before')process.exit(31)
 await fs.rename(temporary, file);
 if(process.env.S6STOP==='after')process.exit(32)`)}
}})
```

1. `timeout 8s node --import=./hook.mjs crash.mjs` bestätigt vor und nach rename die gesamte Assertionsfolge von R2-I02. 5367 → 725 Bytes, 4642 Bytes freigegeben, newlyRetired=false beim erneuten Abruf. Die Quittung ist nach Prozessverlust stabil. Kein vollständiger CLI- und Projektionsnachweis.
2. `timeout 8s node spool.mjs` bestätigt 2+2 Bytes einschliesslich aller Negativkontrollen von R2-I05. Kein Ersatz für den Versuch mit delegiertem Kernelpool.
3. Im State-Store-Paket `timeout 8s node state.mjs` mit zusätzlichem `assert.equal(fs.statSync(root+'/records/store.json').mode&0o777,0o600)` vor assert.equal(res.appended,false) im Kindprozess von R2-I04. Ausgaben before 31 false, after 32 true, retry 0 true. Reales Linux-Dateisystem, Modus 0600, genau ein Eintrag und Konflikt korrekt erkannt. Die Gesamtserie AC2-A auf Node 26.15.0 fehlt.

Der eigene temporäre Linux-Ordner wurde nach Pfadprüfung entfernt und seine Abwesenheit bestätigt.

### Geprüfte Git-Objekte

```text
cfa5d6850458b25aa3abeb9cc4017c3d323bc0fb tests/verification/reliability/worker-native-journal.test.mts
ecdb3eed0c00b4b847d95ced51db0d2a1cf6e069 tests/verification/reliability/native-process-launches.test.mts
f5024e901b25e61eeb1ddf6e97cce6ec004602d3 tests/verification/reliability/native-process-cancellation.test.mts
616692be78013cd69118a593527903994819b156 tests/verification/reliability/observability-retirement-plan.test.mjs
833057411c5b1794f075e51cc1cd297d5d2084db tests/verification/reliability/telemetry-retirement.test.mjs
249d8411f608b9d1b40cc469253f3e27d1e3c529 skills/prism/tests/control-decisions.test.mts
c252f53d9abc03109716e45206f2bb843af4a60f skills/prism/tests/control-server-config.test.mts
0b6036afd77e8046b93d05756834697079135517 skills/prism/tests/internal-auth.test.mts
9bd76ac3409ad42c630b76e19a7a69ca152f8798 skills/prism/tests/preference-bridge.test.mjs
e04effd1ce3dadbc3fd95fe337f3f06191930f71 skills/prism/tests/preferences-generation.test.mts
f45af62263ad645a02cf8cb7987d81326102909a skills/prism/tests/product-decisions.test.mts
c6ba5b7f7808619200e8eff89acab89e2d38f4a0 skills/prism/tests/studio-proxy.test.mts
098fd0b0a89ce392d78fc304838e97c80afa516f skills/prism/tests/worker-shutdown-boundaries.test.mts
932a0ffe3216ca331538e0b2eb3eb620a0eded2a skills/common/plugins/state-store/tests/live-function.test.ts
737f1d8aacdf45d86e6ba3691156eff14beb0e7d skills/common/plugins/state-store/tests/package-boundary.test.mjs
af17eda18b8eb8d1eec0da37adc25cf359b449f7 skills/common/plugin-runtime/foundation/observability/durable-delivery.ts
5d8f3781def731adbfa96c065d2db750b767f325 skills/common/plugin-runtime/foundation/observability/durable-records.ts
a895b0ad1b17ec99b4119ff930bc953e7077ec3e skills/worker/core/worker/native-output-spool.ts
1990f8fa83e544f7bde1fb9be604c28f55c61682 skills/common/plugins/state-store/src/adapter.ts
31a10ce78a4494f75cd0847a96ef17bc6c2fb823 skills/worker/core/worker/native-attempt-journal.ts
90e1f76babf996874f6fa043c89065eea71c320a skills/worker/core/worker/native-process-launches.ts
505a9a40906a2c9fbd462a02b5e3e1531ea2b2dd skills/worker/core/worker/native-process-cancellation.ts
```
