# S6 · Runde 3 · Journal, Scheduler und Quittungen

Ausgangspunkt [S6 Runde 2](https://github.com/datrab/kubeclaw/tree/8036044fd01cf08961d95aea6ed2e590e6ea1992/docs/audit/phase2/parallel/S6), Produkt D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`. Ursprungsberichte an den Belegcommits

[A07-P003](https://github.com/datrab/kubeclaw/blob/91ec408db940d0b024642d55f6a7680ebb8e81e9/docs/audit/phase2/parallel/S1/A07-P003.md) · [A07-P005](https://github.com/datrab/kubeclaw/blob/5c12855cb83d7eb8deb21928759ca6fecb450de5/docs/audit/phase2/parallel/S5/A07-P005.md) · [A07-P006](https://github.com/datrab/kubeclaw/blob/72d6ed414e54d71743883d6d3a8e106d95c5c375/docs/audit/phase2/parallel/S2/A07-P006.md) · [A08-P002](https://github.com/datrab/kubeclaw/blob/90508b2088bb14d36980b9f79ec5cb53d9dbb264/docs/audit/phase2/parallel/S5/A08-P002.md) · [A16-P001](https://github.com/datrab/kubeclaw/blob/abf09c0b102d916625615de3218240e937e4a622/docs/audit/phase2/parallel/S1/A16-P001.md) · [A16-P002](https://github.com/datrab/kubeclaw/blob/2413b7b038779f887be45f10b7e7133c0721adc8/docs/audit/phase2/parallel/S3/A16-P002.md)

Gezielte Gegenproben auf Windows mit Node 24.24.0, SQLite 3.54.1 und temporären Dateien. Keine echte Pipeline und keine externe Kommunikation. Alle aufgeführten Kriterien bleiben nach diesen Teilproben BLOCKED. P1 und P2 bezeichnen hier die Priorität des noch offenen Nachweises, keine Einstufung eines neu behaupteten Produktfehlers. P1 betrifft unklare Zustände nach Abbruch, möglichen doppelten Effekt oder die Bindung einer Entscheidung an einen berechtigten Absender. P2 betrifft die Ressourcenbemessung und Wiederholbarkeit unter dem Zielprofil. Für alle Proben gilt die R3-ID als zusätzliche AC-ID neben der im Original genannten.

Zur Reproduktion die angegebenen Skripte in eine neue isolierte D-Kopie legen. Wie in [node.md](node.md) das dortige link.mjs für die Workspace-Exporte verwenden und TEMP und TMP in die Kopie setzen. Befehl je Skript `node --import=./link.mjs NAME.mjs`. Ohne gesetzte Testvariablen beginnen. Bei den Operator- und Warteproben ersetzt ein prozesslokaler Import-Hook ausschliesslich die Linux-Sperre und Verzeichnis-Synchronisierung im Modul durable-delivery.ts. Die Dateioperationen und Datei-fsync bleiben aktiv. Diese Testschicht setzt einen einzelnen schreibenden Store pro Versuch voraus. Die Journalprobe verwendet eine separate SQLite-Sperre.

## R3-I01 · A07-P006/K09 A07-P006/K10

AC6-B. P1 für den Wiederanlauf unter konkurrierenden Schreibern, P2 für das Lastprofil. journal.mjs bestätigt zuerst FILE_MUTEX_ACQUIRE_FAILED mit dem unveränderten D-Lock. Nur für die folgende Zusatzprobe verwendet FileMutex.withLock eine SQLite-Schreibtransaktion als prozessübergreifende Sperre für dieses einzelne Journal.

Soll und Ist stimmen unter dieser Einschränkung überein. Zwei gleichzeitig gestartete Prozesse erzeugten je 16 Einträge, genau 32 unterschiedliche IDs und Sequenzen 1–32 in 262,43 ms einschliesslich Prozessstart. Exit 31 mitten im nächsten Datensatz. refresh stellte den ursprünglichen Inhalt bytegleich wieder her. Nach einem weiteren Kindabbruch mit Exit 32 nach append vor Rückkehr aus transact blieb der 33. Eintrag sichtbar. 6736 Bytes in 4,17 ms wieder geöffnet. Ein anschliessendes Zurücksetzen auf den alten Präfix ergab JOURNAL_REWIND_OR_DIVERGENCE. Keine Aussage über verlorene Datenträger-Schreibcaches. Für den Abschluss stehen die Originaltests mit Node 26.15.0, Linux-flock und lokalem Dateisystem sowie eine repräsentative Lastgrenze aus.

## R3-I02 · A07-P003/K09

AC7-B. P2. wait.mjs prüft die echte dateibasierte Warteliste mit zwei gleichzeitig lesenden Instanzen. Ziel ist die Übereinstimmung beider Leser, eine idempotente Wiederholung ohne neue Zeile, Konflikt bei geändertem Inhalt und ein expliziter Fehler bei vollem Bestand. 12 Lesepaare je Grösse. Berichtete Zeiten sind sechstkleinster Messwert und Maximum. Je Zeile sind die zwei Durchgänge getrennt angegeben.

| Einträge | Datei in Bytes | 6. Wert ms | Maximum ms | kumulative RSS-Spitze KiB |
|---:|---:|---:|---:|---:|
| 4 | 2236 | 5,48 / 5,97 | 7,15 / 7,70 | 89324 / 88996 |
| 16 | 8765 | 5,68 / 5,36 | 8,00 / 6,85 | 90920 / 90688 |
| 64 nach Neustart | 34925 | 6,99 / 7,80 | 9,12 / 8,68 | 91152 / 96472 |

**Fehlversuche und Abgrenzung.** Beide Erstläufe mit 64 Einträgen endeten vor Erreichen des Limits mit EPERM bei rename. Es blieben 55 bzw. 46 lesbare Einträge. Mit `node --import=./link.mjs recover.mjs wait-VERZEICHNIS` je unterbrochenem Verzeichnis wurde jeder vorhandene Schlüssel in einem frischen Prozess als bereits angelegt erkannt. Die fehlenden Schreibvorgänge wurden mit 60 ms Abstand ergänzt. Nur die letzte Tabellenzeile stammt aus diesen Folgeprozessen. Alle abgeschlossenen Grenzprüfungen ergaben DURABLE_RECORD_STORE_FULL und WAIT_IDEMPOTENCY_CONFLICT sowie einen bytegleichen Bestand. Die Ursache der Windows-Fehler ist ungeklärt. Der Abstand ist kein Produktvorschlag. Für die Freigabe sind ungedrosselte Schreibzugriffe auf dem Linux-Zielvolume, die vorgesehene Nutzlast, Parallelität und ein Zeit- und RAM-Budget erforderlich.

## R3-I03 · A07-P005/K08 A07-P005/K09

AC-S6-Repair. P1 für die Autorisierungsbindung, P2 für die Laufzeit. repair.mjs erzeugt eine Freigabeanforderung mit decisionWait und übergibt sie dateibasiert an einen getrennten Prozess. Erwartet sind die Ablehnung von fremdem Aussteller, abweichender Wait-ID, abweichendem Signaltyp und leerer Begründung sowie genau ein zusätzlicher Auftrag bei doppelter Aufzeichnung. Alle drei Varianten erfüllten dies. Die erneute Anwendung der vorherigen Freigabe ergab REPAIR_AUTHORIZATION_STALE.

| Zusätzliche Knoten | Erzeugung inkl. Datei ms | Bytes | RSS-Spitze Kind KiB |
|---:|---:|---:|---:|
| 16 | 6,98 | 2107 | 80524 |
| 128 | 1,85 | 7455 | 80396 |
| 512 | 5,01 | 26655 | 80516 |

Einzelmessungen im selben Elternprozess, keine Hochrechnung. Die Autorität ist ein Testwert. Offen sind der tatsächlich zugelassene Host-Aussteller, die vollständige Bindung an das Fortschrittsjournal und ein belastbares Betriebsbudget.

## R3-I04 · A08-P002/K09

AC1. P2. schedule.mjs verwendet ExecutionGraph, PipelineLoop und DecisionRecorder aus D mit drei synthetischen Stufen und kontrolliert freigegebenen Promises. C hängt nur von A ab. Das Limit 2 führte zu zwei gleichzeitig offenen Ausführungen. Nach Freigabe von A allein wurde weder A als erfolgreich protokolliert noch C gestartet. Erst nach B erreichten alle den Erfolgszustand. Bei Abbruch zwischen A und B bestätigte der kontrollierte Executor die laufenden A und B als erfolgreich. C blieb ungestartet und wurde cancelled, ebenso der Gesamtzustand. Abbruch vor Start führte zu null Aufrufen und vier cancelled-Zuständen. Bei Limit 1 war die gemessene Spitze 1 und alle Zustände erfolgreich. Die Tests belegen die Batch-Barriere bei kooperativ endenden Arbeiten. Reale Ressourcenfreigabe, Kostengrenzen, ein blockierter Adapter und der Zielprofilvergleich bleiben offen. Die Fixture prüft keine Rollenregistrierung.

## R3-I05 · A16-P001/K08 A16-P002/K06 A16-P002/K11

AC16-L. P1. ack.mjs führt drei Szenarien mit jeweils vier echten Node-Prozessen aus. Nur der lokale Operator-Adapter und seine Dateien sind Produktfunktionen. Der Testempfänger legt seine einzige Quittung mit exklusiver Dateierzeugung und fsync ab. Die Anfrage enthält eine stabile deliveryId und neue Versuchskennungen. Ein eingeschobener Prozess mit ausschliesslich konfiguriertem Ziel viewer wird für ops mit OPERATOR_TARGET_DENIED abgewiesen, ohne Aufruf des Testempfängers.

| Unterbrechung | Beobachtete Aufrufe des Empfängers | Nachfolgeverhalten |
|---|---|---|
| Nach Wirkung, vor Antwort, Exit 41 | GET, POST, GET | Digest und ID stimmen, m1 wird bestätigt und anschliessend lokal wiederverwendet |
| Gleiche Unterbrechung ohne Quittungsdienst | POST | Beide Wiederholungen ergeben OPERATOR_DELIVERY_UNRESOLVED |
| Abort unmittelbar nach Wirkung | GET, POST, GET | ADAPTER_CANCELLED, dann Empfangsabgleich und lokale Wiederverwendung |

Genau ein POST je Szenario. Das beweist keine globale Einmalzustellung. Der Konfigurationswechsel ersetzt keine getrennten authentifizierten Rollen. Erforderlich bleiben zwei reale Testidentitäten mit effektiver Registrierung, ein eigenständiger Testempfänger mit dem tatsächlichen Quittungsvertrag, ein Neustart der gesamten Observerkette und echte Dateisperren. Keine Anforderung für produktive Zugangsdaten.

## R3-I06 · A16-P001/K09 A16-P002/K09

AC16-L. P2. Der erste Versuch zählte die POST-Aufrufe ohne Zuordnung zum Auftrag. Die wiederholte Probe quota.mjs begrenzt das Journal auf vier Datensätze und hält beide Sendevorgänge am Testempfänger an. Vor dem Abbruch wurden die beiden POST-IDs first und second und die beiden zugehörigen offenen Reservierungen im Journal per Assertion nachgewiesen. Erst dann wurde first abgebrochen. Nach Freigabe und 40 ms zusätzlicher Wartezeit meldete first ADAPTER_CANCELLED und second Erfolg. Dauer zusammen 154,95 ms mit einer kumulativen RSS-Spitze von 88008 KiB. Bei 2299 Bytes blieben genau zwei Anfragen, eine Fehlermeldung für first, eine Quittung für second und keine offene Reservierung. Die dritte Anfrage scheiterte vor dem Versand mit DURABLE_RECORD_STORE_FULL und liess die Datei unverändert. Für die Zielabnahme fehlen ein realer Socketabbruch, gemessene Verbindungsfreigabe, Rollenlauf und ein vereinbartes Zeit- und Speicherbudget.

## Ausgeführte Skripte

### journal.mjs

```js
import fs from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import {spawn,spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {FileJournal} from './skills/nova/core/state/journal.ts'
import {FileMutex} from './skills/nova/core/state/file-mutex.ts'
const [mode,dir]=process.argv.slice(2)
const root=dir||fs.mkdtempSync('jr-'),file=root+'/events'
if(!mode)assert.throws(()=>new FileJournal(file),/FILE_MUTEX_ACQUIRE_FAILED/)
FileMutex.prototype.withLock=function(work){
 const db=new DatabaseSync(root+'/fence.db')
 try{db.exec('PRAGMA busy_timeout=5000; BEGIN IMMEDIATE');return work()}finally{db.close()}
}
const j=new FileJournal(file)
if(mode){
 if(mode==='tail')j.transact(()=>{fs.appendFileSync(file,'{"sequence":33');process.exit(31)})
 if(mode==='commit')j.transact((_,append)=>{append({id:'commit'});process.exit(32)})
 for(let i=0;i<16;i++)j.append({id:mode+i})
 process.exit(0)
}
const args=m=>['--import=./link.mjs','journal.mjs',m,root]
const start=performance.now()
await Promise.all(['a','b'].map(m=>new Promise((ok,fail)=>{
 const p=spawn(process.execPath,args(m),{stdio:'inherit'})
 p.on('exit',code=>code===0?ok():fail(Error('exit '+code)))
})))
const elapsed=performance.now()-start
const read=j.refresh()
assert.equal(new Set(read.map(x=>x.entry.id)).size,32)
assert.deepEqual(read.map(x=>x.sequence),Array.from({length:32},(_,i)=>i+1))
const old=fs.readFileSync(file)
assert.equal(spawnSync(process.execPath,args('tail')).status,31)
assert.equal(j.refresh().length,32)
assert.deepEqual(fs.readFileSync(file),old)
assert.equal(spawnSync(process.execPath,args('commit')).status,32)
assert.equal(j.refresh()[32].entry.id,'commit')
const t=performance.now();const count=new FileJournal(file).records().length
console.log(elapsed.toFixed(2),count,fs.statSync(file).size,(performance.now()-t).toFixed(2))
assert.equal(count,33)
fs.writeFileSync(file,old)
assert.throws(()=>j.refresh(),/JOURNAL_REWIND_OR_DIVERGENCE/)
console.log('rewind rejected')
```

### wait.mjs

```js
import {registerHooks} from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
registerHooks({load(u,c,n){
 const r=n(u,c)
 if(!u.endsWith('/foundation/observability/durable-delivery.ts'))return r
 return {...r,source:String(r.source).replace(/async function syncDirectory[^]*?\n}/,'async function syncDirectory(){}').replace(/async function acquireKernelLock[^]*?\n}/,'async function acquireKernelLock(){return async()=>{}}')}
}})
const {activate}=await import('./skills/common/plugins/wait-store/src/adapter.ts')
for(const n of [4,16,64]){
 const root=fs.mkdtempSync('wait-'),open=()=>activate({config:{root,maximumRecords:n}})
 const a=open()
 const call=(a,operation,i,text='fixture')=>a.invoke({signal:new AbortController().signal,fence:{assertCurrent(){}},request:{capability:'signal.wait',operation,idempotencyKey:'k'+i,payload:{kind:'signal',signalType:'test.answer',authorizedIssuer:{type:'operator',id:'alpha'},expiresAt:null,request:{text}}}})
 for(let i=0;i<n;i++)assert.equal((await call(a,'create',i)).created,true)
 const b=open()
 const file=root+'/records/store.json',full=fs.readFileSync(file)
 await assert.rejects(call(b,'create',n),/DURABLE_RECORD_STORE_FULL/)
 await assert.rejects(call(b,'create',0,'new'),/WAIT_IDEMPOTENCY_CONFLICT/)
 assert.equal((await call(b,'create',0)).created,false)
 assert.deepEqual(fs.readFileSync(file),full)
 const ms=[]
 for(let k=0;k<12;k++){
 const start=performance.now(),[x,y]=await Promise.all([call(a,'read',0),call(b,'read',0)])
 ms.push(performance.now()-start)
 assert.equal(x.waits.length,n);assert.deepEqual(x,y)
 }
 console.log(n,full.length,ms.sort((a,b)=>a-b)[5].toFixed(2),ms.at(-1).toFixed(2),process.resourceUsage().maxRSS)
}
```

### recover.mjs

```js
import {registerHooks} from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
registerHooks({load(u,c,n){
 const r=n(u,c)
 if(!u.endsWith('/foundation/observability/durable-delivery.ts'))return r
 return {...r,source:String(r.source).replace(/async function syncDirectory[^]*?\n}/,'async function syncDirectory(){}').replace(/async function acquireKernelLock[^]*?\n}/,'async function acquireKernelLock(){return async()=>{}}')}
}})
const {activate}=await import('./skills/common/plugins/wait-store/src/adapter.ts')
for(const n of [64]){
 const root=process.argv[2],open=()=>activate({config:{root,maximumRecords:n}})
 const a=open()
 const call=(a,operation,i,text='fixture')=>a.invoke({signal:new AbortController().signal,fence:{assertCurrent(){}},request:{capability:'signal.wait',operation,idempotencyKey:'k'+i,payload:{kind:'signal',signalType:'test.answer',authorizedIssuer:{type:'operator',id:'alpha'},expiresAt:null,request:{text}}}})
 const rows=(await call(a,'read',0)).waits.length;console.log('recovered',rows);for(let i=0;i<rows;i++)assert.equal((await call(a,'create',i)).created,false);for(let i=rows;i<n;i++){await new Promise(r=>setTimeout(r,60));assert.equal((await call(a,'create',i)).created,true)}
 const b=open()
 const file=root+'/records/store.json',full=fs.readFileSync(file)
 await assert.rejects(call(b,'create',n),/DURABLE_RECORD_STORE_FULL/)
 await assert.rejects(call(b,'create',0,'new'),/WAIT_IDEMPOTENCY_CONFLICT/)
 assert.equal((await call(b,'create',0)).created,false)
 assert.deepEqual(fs.readFileSync(file),full)
 const ms=[]
 for(let k=0;k<12;k++){
 const start=performance.now(),[x,y]=await Promise.all([call(a,'read',0),call(b,'read',0)])
 ms.push(performance.now()-start)
 assert.equal(x.waits.length,n);assert.deepEqual(x,y)
 }
 console.log(n,full.length,ms.sort((a,b)=>a-b)[5].toFixed(2),ms.at(-1).toFixed(2),process.resourceUsage().maxRSS)
}
```

### repair.mjs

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
 const r=spawnSync(process.execPath,['--import=./link.mjs','repair.mjs',file],{encoding:'utf8'})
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
 const approved=auth({})
 recordRepairOrder(states,approved);recordRepairOrder(states,approved)
 assert.equal(states.get('source').repairLedger.length,2)
 assert.throws(()=>auth({}),/REPAIR_AUTHORIZATION_STALE/)
 console.log(process.resourceUsage().maxRSS)
}
```

### schedule.mjs

```js
import {ExecutionGraph} from './skills/nova/core/execution/graph.ts'
import {PipelineLoop} from './skills/nova/core/execution/pipeline-loop.ts'
import assert from 'node:assert/strict'
import {setImmediate as tick} from 'node:timers/promises'
const stages=['a','b','c'].map(id=>({id,type:'test',dependsOn:id==='c'?['a']:[],config:{},execution:{maxAttempts:1,maxRemediationCycles:0,timeoutMs:1000}}))
for(const mode of ['normal','abort','pre','serial']){
 const controller=new AbortController(),log=[],gates=new Map(),active=new Set()
 const maxConcurrency=mode==='serial'?1:2
 let peak=0
 const loop=new PipelineLoop({
 graph:new ExecutionGraph(stages),options:{signal:controller.signal},maxConcurrency,overrides:new Set(),
 flush:async()=>{},append:(type,x)=>log.push(type+':'+(x.stageId||'')),checkpoints:{completedResult(){}},
 result:(_,status,states)=>[status,...Array.from(states.values(),x=>x.status)],
 executor:{async execute(_,state){
 const id=state.stageId;active.add(id);peak=Math.max(peak,active.size)
 if(id!=='c')await new Promise(ok=>gates.set(id,ok))
 active.delete(id)
 return {state:{...state,attemptsUsed:1,status:'succeeded'},action:{type:'complete'},result:{outcome:'success',artifacts:[]}}
 }}
 })
 if(mode==='pre')controller.abort()
 const result=loop.run({runId:'fixture'})
 await tick()
 if(mode!=='pre'){
 assert.equal(active.size,maxConcurrency)
 gates.get('a')();await tick()
 if(maxConcurrency===2)assert.ok(!log.includes('stage.succeeded:a')&&!log.includes('stage.started:c'))
 if(mode==='abort')controller.abort()
 gates.get('b')()
 }
 const final=await result
 assert.equal(peak,mode==='pre'?0:maxConcurrency)
 assert.deepEqual(final,mode==='pre'?Array(4).fill('cancelled'):mode==='abort'?['cancelled','succeeded','succeeded','cancelled']:Array(4).fill('succeeded'))
 if(mode==='abort'||mode==='pre')assert.ok(!log.includes('stage.started:c'))
 console.log(mode,peak,final)
}
```

### ack.mjs

```js
import {registerHooks} from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
registerHooks({load(u,c,n){
 const r=n(u,c)
 if(!u.endsWith('/foundation/observability/durable-delivery.ts'))return r
 return {...r,source:String(r.source).replace(/async function syncDirectory[^]*?\n}/,'async function syncDirectory(){}').replace(/async function acquireKernelLock[^]*?\n}/,'async function acquireKernelLock(){return async()=>{}}')}
}})
const {activate}=await import('./skills/common/plugins/operator-messaging/src/adapter.ts')
const [step,root,kind]=process.argv.slice(2)
if(!step){
 for(const name of ['receipt','blind','abort']){
 const d=fs.mkdtempSync('sender-')
 for(const phase of ['send','other','resume','again']){
 const p=spawnSync(process.execPath,['--import=./link.mjs','ack.mjs',phase,d,name],{encoding:'utf8'})
 assert.equal(p.status,phase==='send'&&name!=='abort'?41:0,p.stderr)
 }
 const calls=fs.readFileSync(d+'/trace','utf8').trim().split('\n')
 console.log(name,calls)
 assert.equal(calls.filter(x=>x.endsWith('POST')).length,1)
 assert.deepEqual(calls,name==='blind'?['send POST']:['send GET','send POST','resume GET'])
 }
}else{
 const controller=new AbortController(),role=step==='other'?'reader':'operator'
 const target={endpoint:'https://fixture.invalid/send',tokenSecret:'fixture',...(kind==='blind'?{}:{receiptEndpoint:'https://fixture.invalid/check'})}
 const endpoint=root+'/ledger'
 const net=async (cap,x)=>{
 if(cap==='secrets.read')return {value:'fixture-only'}
 assert.equal(cap,'network.http')
 assert.equal(role,'operator')
 const {method,body,headers}=x.payload
 fs.appendFileSync(root+'/trace',step+' '+method+'\n')
 if(method==='GET'){
 const params=new URL(x.resource.canonicalId).searchParams
 const exists=fs.existsSync(endpoint)
 const id=params.get('deliveryId'),hash=params.get('payloadDigest')
 if(exists)assert.deepEqual(JSON.parse(fs.readFileSync(endpoint)),[id,hash])
 return {status:200,body:{protocol:'kubeclaw.operator-delivery.v1',deliveryId:id,payloadDigest:hash,status:exists?'accepted':'absent',messageId:'m1'}}
 }
 const fd=fs.openSync(endpoint,'wx')
 fs.writeFileSync(fd,JSON.stringify([headers['idempotency-key'],createHash('sha256').update(JSON.stringify(body)).digest('hex')]))
 fs.fsyncSync(fd);fs.closeSync(fd)
 if(kind==='abort'){controller.abort();return {status:202,body:{messageId:'m1'}}}
 process.exit(41)
 }
 const a=activate({config:{deliveryRoot:path.resolve(root,'sender'),targets:{[role==='operator'?'ops':'viewer']:target}},invoke:net,invokeConfidential:net})
 await a.ready()
 const i=['send','other','resume','again'].indexOf(step)+1
 const request={capability:'operator.request',operation:'publish',resource:{type:'operator.target',canonicalId:'ops'},attempt:{runId:'run:test',stageId:'test',attemptId:'try:'+i,attemptNumber:i},deliveryId:'event:1',idempotencyKey:'post:'+i,payload:{type:'run.failed',message:'fixture'}}
 const go=()=>a.invoke({request,signal:controller.signal,fence:{assertCurrent(){}}})
 if(step==='other')await assert.rejects(go(),/OPERATOR_TARGET_DENIED/)
 else if(step==='send'&&kind==='abort')await assert.rejects(go(),/ADAPTER_CANCELLED/)
 else if(kind==='blind'&&step!=='send')await assert.rejects(go(),/OPERATOR_DELIVERY_UNRESOLVED/)
 else assert.equal((await go()).messageId,'m1')
 await a.shutdown()
}
```

### quota.mjs

```js
import {registerHooks} from 'node:module'
import fs from 'node:fs'
import path from 'node:path'
import {createHash} from 'node:crypto'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
registerHooks({load(u,c,n){
 const r=n(u,c)
 if(!u.endsWith('/foundation/observability/durable-delivery.ts'))return r
 return {...r,source:String(r.source).replace(/async function syncDirectory[^]*?\n}/,'async function syncDirectory(){}').replace(/async function acquireKernelLock[^]*?\n}/,'async function acquireKernelLock(){return async()=>{}}')}
}})
const {activate}=await import('./skills/common/plugins/operator-messaging/src/adapter.ts')
const root=fs.mkdtempSync('quota-')
const observed=new Set()
const gate=Promise.withResolvers()
let posts=0,peak=0,active=0
const net=async (cap,x)=>{
 if(cap==='secrets.read')return {value:'fixture-only'}
 assert.equal(x.payload.method,'POST')
 const id=x.payload.headers['idempotency-key']
 assert.ok(['first','second'].includes(id)&&!observed.has(id))
 observed.add(id)
 posts++;peak=Math.max(peak,++active)
 await gate.promise
 await new Promise(r=>setTimeout(r,40))
 active--;return {status:202,body:{messageId:'m'}}
}
const a=activate({config:{deliveryRoot:path.resolve(root,'sender'),maximumDeliveryRecords:4,targets:{ops:{endpoint:'https://fixture.invalid/send',tokenSecret:'fixture'}}},invoke:net})
const call=(id,signal)=>a.invoke({signal,fence:{assertCurrent(){}},request:{capability:'operator.request',operation:'publish',resource:{type:'operator.target',canonicalId:'ops'},attempt:{runId:'run:test',stageId:'a',attemptId:id,attemptNumber:1},deliveryId:id,idempotencyKey:id,payload:{type:'run.failed',message:'fixture'}}})
const first=new AbortController(),second=new AbortController()
const t=performance.now()
const jobs=[call('first',first.signal),call('second',second.signal)]
const done=Promise.allSettled(jobs)
for(let i=0;i<500&&observed.size<2;i++)await new Promise(r=>setTimeout(r,2))
assert.deepEqual(observed,new Set(['first','second']))
assert.equal(active,2)
const rows=()=>JSON.parse(fs.readFileSync(path.join(root,'sender/records/store.json'))).records.map(r=>r.payload)
const byType=s=>rows().filter(x=>x.schemaVersion==='notification-delivery-'+s)
assert.deepEqual(byType('reservation.v1').map(x=>x.attempt.attemptId).sort(),['first','second'])
first.abort()
gate.resolve()
const results=await done
console.log(results.map(x=>x.reason?.message||x.status),peak,posts,(performance.now()-t).toFixed(2))
assert.equal(results[0].reason.message,'ADAPTER_CANCELLED')
assert.equal(results[1].status,'fulfilled')
const file=path.join(root,'sender/records/store.json')
const full=fs.readFileSync(file)
await assert.rejects(call('third',second.signal),/DURABLE_RECORD_STORE_FULL/)
assert.deepEqual(fs.readFileSync(file),full)
assert.equal(posts,2)
assert.equal(active,0)
assert.equal(byType('reservation.v1').length,0)
assert.equal(byType('request.v2').length,2)
assert.deepEqual(byType('failure.v1').map(x=>x.attempt.attemptId),['first'])
assert.deepEqual(byType('receipt.v1').map(x=>x.attempt.attemptId),['second'])
console.log(full.length,JSON.parse(full).records.map(x=>x.payload.schemaVersion),process.resourceUsage().maxRSS)
await a.shutdown()
```

## Quellabgleich

19 lokale Git-Blob-IDs mit den GitHub-Quellen von D abgeglichen. Alle stimmten vor den im Bericht beschriebenen Laufzeit-Hooks überein. Die Liste bezieht sich auf die geprüften Dateien, nicht den vollständigen Abhängigkeitsbaum.

```text
7ada254d9be68d75068aef652c27b009facb183a skills/nova/core/state/journal.ts
fdb21bad9870a7aeca7791cd556dddd29bcaf003 skills/nova/core/state/file-mutex.ts
a0b5fb5bd66e6ea1fbc1cb0bcd013884ce8cbb96 skills/nova/core/state/json-value.ts
5a6dc9e642a4e38f305ce14921b4a10c14482aba skills/nova/core/execution/pipeline-loop.ts
002aeaaa928380736d8e10d3c816e2d2222d3cc1 skills/nova/core/execution/graph.ts
e90d68c5f4d39790aa95d1edfccd82ec59b4f9ca skills/nova/core/execution/graph-build.ts
2d6c86ddf09fc04957b6e37a3576e9fe4e06e3b4 skills/nova/core/execution/run-decisions.ts
df38667e64c2bba1578750a90cefb806a0e8a53e skills/common/plugins/wait-store/src/adapter.ts
5d8f3781def731adbfa96c065d2db750b767f325 skills/common/plugin-runtime/foundation/observability/durable-records.ts
af17eda18b8eb8d1eec0da37adc25cf359b449f7 skills/common/plugin-runtime/foundation/observability/durable-delivery.ts
4e932a74145c830fe9e6122b89a0f8b7c5a0c090 skills/common/plugin-runtime/foundation/observability/hash-journal.ts
d23551fcba09563de21fbeadb10f8ac090da531e skills/common/plugins/operator-messaging/src/adapter.ts
1eab1a28018df360b39088dfe01824a6a7fd5f0f skills/common/plugins/operator-messaging/src/delivery-records.ts
289191794120646161c2d48d9a897518df283055 skills/common/plugins/operator-messaging/src/receiver.ts
812219e708bc2f0ce8b547f7df6b9c4a2accaa36 skills/common/plugins/operator-messaging/src/delivery-projection.ts
564362d8f3a17d11bc490cef7c259392db44688d skills/common/plugins/operator-messaging/src/payload.ts
1aeb5b8bb4f9f970fdbef6a71dafd4b85844be11 skills/common/plugins/operator-messaging/src/config.ts
2475778b92f5b877b7aa26e6a53996e674ccd151 skills/common/plugins/operator-messaging/src/discord-receipt.ts
545322f8683cb768d624c20702446e8c01860b41 skills/common/plugins/operator-messaging/src/discord-payload.ts
```
