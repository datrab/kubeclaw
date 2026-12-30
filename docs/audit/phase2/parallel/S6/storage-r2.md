# S6 · Ergänzende Speicher- und Integrationstests

D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`. Isolierte Windows-Teilkopie. Node 24.24.0, SQLite 3.54.1 über node:sqlite. Eingangsberichte mit Belegcommit

[A15-P017](https://github.com/datrab/kubeclaw/blob/bac5a8daadc9877812b48a3e705147d109628e7b/docs/audit/phase2/parallel/S1/A15-P017.md) · [A15-P018](https://github.com/datrab/kubeclaw/blob/bac5a8daadc9877812b48a3e705147d109628e7b/docs/audit/phase2/parallel/S1/A15-P018.md) · [A15-P019](https://github.com/datrab/kubeclaw/blob/de674790e0633028d6ff40bc02f67e216e8b142e/docs/audit/phase2/parallel/S3/A15-P019.md) · [A15-P020](https://github.com/datrab/kubeclaw/blob/de674790e0633028d6ff40bc02f67e216e8b142e/docs/audit/phase2/parallel/S3/A15-P020.md) · [A15-P021](https://github.com/datrab/kubeclaw/blob/adf179fba4245c7abbdf6a96b0bd27f67a91c151/docs/audit/phase2/parallel/S5/A15-P021.md) · [A16-P002](https://github.com/datrab/kubeclaw/blob/2413b7b038779f887be45f10b7e7133c0721adc8/docs/audit/phase2/parallel/S3/A16-P002.md)

Alle folgenden Nachweise lassen die jeweilige Gesamtbewertung BLOCKED. Keine Prüfung an Produktivdaten. Für die Reproduktion immer eine neue Wegwerfkopie verwenden, mit TEMP und TMP in der Kopie wie in [integration-r2.md](integration-r2.md). Diese Datei enthält nur ergänzende Proben, kein separates Ergebnisregister.

`Get-Command pg_ctl,initdb,postgres,psql` findet keinen Befehl. Beide Windows-Standardinstallationspfade für PostgreSQL fehlen. Weder im verfügbaren Paketbestand dieser Runde noch im D-Testordner standen PGlite und pg zur Verfügung. Die fünf entsprechenden Importfehler sind unter R2-I03 dokumentiert. Kein Downloadversuch in diesem Zusatzlauf. SQLite dient der gezielten Prüfung einzelner transaktionaler und dateibezogener Wirkungen. Für PostgreSQL-Transaktionen mit echten Migrationen, Erweiterung vector, Rollen und advisory locks braucht es weiterhin eine isolierte PostgreSQL-Instanz in passender Version.

## R2-S01 · A15-P017/K06 A15-P020/K10 A15-P021/K06 A15-P021/K07

AC17-E, AC20-D und S5-Nachprüfung. Zusatzprobe `node migration.mjs`. Der Originalrumpf von migrate aus skills/prism/storage/index.ts wird mit den zwei benötigten Imports in einer separaten Testdatei direkt neben den 19 unveränderten Migrationsdateien geladen. Der Testadapter protokolliert die Sperranfrage, simuliert den Owner und führt die Transaktionen sowie das Namensjournal in einer echten SQLite-Datei aus. Anstelle der PostgreSQL-DDL protokolliert er je Datei eine Prüfsumme in derselben Transaktion.

Soll ist eine vollständig zurückgerollte Transaktion vor dem nächsten Prozess, keine Doppelanwendung und Erhalt der Fehlerursache. Fünf neue Prozesse. Fehlender Owner ergibt 0 angewendete Dateien, ROLLBACK und RELEASE. Fehler in Datei 017 gibt den injizierten Code 23000 und fixture_failure unverändert ohne Dateinamen weiter, beide Tabellen bleiben leer. Der dritte Prozess endet nach dem 17. simulierten Effekt vor seiner Journaleintragung mit 71, ohne expliziten Rollback. Der vierte Prozess öffnet beide Tabellen leer und bestätigt 19 Dateien in lexikographischer Reihenfolge. Der fünfte öffnet 19/19 und führt keine Datei erneut aus. Keine Aussage über tatsächliche Datenkonvertierung, serverseitige Fehlertexte, Versionsprüfung, Sperrwirkung, Parallelität oder PG-Restore.

```js
import {DatabaseSync} from 'node:sqlite'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
import {createHash} from 'node:crypto'
const mode=process.argv[2],root=process.argv[3]||fs.mkdtempSync('migration-')
if(!mode){
 for(const step of ['owner','fail','crash','retry','reopen']){
 const r=spawnSync(process.execPath,['migration.mjs',step,root],{encoding:'utf8'})
 assert.equal(r.status,step==='crash'?71:0,r.stderr)
 console.log(step,r.status,r.stdout.trim())
 }
}else{
 const file='skills/prism/storage/index.ts'
 const src=fs.readFileSync(file,'utf8')
 fs.writeFileSync('skills/prism/storage/s6-migrate.ts',"import {readFile,readdir} from 'node:fs/promises'\n"+src.slice(src.indexOf('export async function migrate('),src.indexOf('export { ContentAddressedArtifactStore')))
 const {migrate}=await import('./skills/prism/storage/s6-migrate.ts')
 const db=new DatabaseSync(root+'/local.sqlite')
 db.exec('CREATE TABLE IF NOT EXISTS ledger(name TEXT PRIMARY KEY); CREATE TABLE IF NOT EXISTS effects(hash TEXT)')
 const count=t=>db.prepare('SELECT COUNT(*) n FROM '+t).get().n
 assert.equal(count('ledger'),mode==='reopen'?19:0)
 assert.equal(count('effects'),mode==='reopen'?19:0)
 const events=[]
 let n=0
 const mock={query:async(sql,args)=>{
 if(['BEGIN','COMMIT','ROLLBACK'].includes(sql)){db.exec(sql);events.push(sql)}
 else if(sql.startsWith('SELECT pg_advisory'))events.push('LOCK_REQUEST')
 else if(sql.startsWith('SELECT n.nspname'))return {rows:mode==='owner'?[]:[{}]}
 else if(sql.startsWith('CREATE TABLE')){}
 else if(sql.startsWith('SELECT name'))return {rows:db.prepare('SELECT name FROM ledger WHERE name=?').all(args[0])}
 else if(sql.startsWith('INSERT INTO prism.schema_migration'))db.prepare('INSERT INTO ledger VALUES(?)').run(args[0])
 else throw Error('unexpected query')
 return {rows:[]}
 },exec:async sql=>{
 const hash=createHash('sha256').update(sql).digest('hex')
 db.prepare('INSERT INTO effects VALUES(?)').run(hash)
 if(++n===17){
 if(mode==='fail')throw Object.assign(Error('fixture_failure'),{code:'23000'})
 if(mode==='crash')process.exit(71)
 }
 },release:()=>events.push('RELEASE')}
 const go=()=>migrate({connect:async()=>mock},{infrastructure:'preprovisioned'})
 if(mode==='owner')await assert.rejects(go,/bootstrap is missing/)
 else if(mode==='fail')await assert.rejects(go,e=>e.code==='23000'&&e.message==='fixture_failure')
 else await go()
 const ok=['retry','reopen'].includes(mode)
 assert.deepEqual(events,['BEGIN','LOCK_REQUEST',ok?'COMMIT':'ROLLBACK','RELEASE'])
 assert.equal(n,mode==='fail'?17:mode==='retry'?19:0)
 for(const t of ['ledger','effects'])assert.equal(count(t),ok?19:0)
 const names=fs.readdirSync('skills/prism/storage/migrations').filter(x=>x.endsWith('.sql')).sort()
 if(ok)assert.deepEqual(db.prepare('SELECT name FROM ledger ORDER BY rowid').all().map(x=>x.name),names)
 console.log(n,count('ledger'),events.join(','))
 db.close()
}
```

## R2-S02 · A15-P018/K09 A15-P019/K10

AC18-C und AC19-X. Zusatzprobe `node nonce.mjs` mit der Originalklasse WorkerNonceDatabase, nur der pg-Poolimport ist in einer eigenen Testkopie durch einen kontrollierten Adapter ersetzt. Die Bereitschaftsabfrage läuft gegen eine SQLite-Tabelle. Soll ist die Freigabe nach vier belegten Plätzen und nach Abbruch. Vier absichtlich angehaltene Abfragen führten zur Ablehnung der fünften mit ADMISSION_LIMIT. Nach Auflösung waren alle vier erfolgreich. Ein vorab abgebrochener Aufruf ergab REQUEST_CANCELLED und verwarf den Client. Die Folgeabfrage gelang. Freigabefolge false, false, false, false, true, false und null offene Clients. Keine Messung der tatsächlichen Pool-, Netzwerk- oder HTTP-Shutdown-Zeit, kein Launcher-Versuch. Mit pg und isoliertem Kernelpool nachholen.

```js
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
const dir=fs.mkdtempSync('nonce-')
const db=new DatabaseSync(dir+'/fixture.db')
db.exec("ATTACH DATABASE ':memory:' AS prism;CREATE TABLE prism.worker_request_nonce(id TEXT)")
const events=[],release=[],wait=[]
let pause=true
globalThis.FixturePool=class{
 totalCount=0;waitingCount=0;on(){}
 async connect(){
 this.totalCount++
 return {query:async sql=>{if(pause)await new Promise(r=>wait.push(r));return db.prepare(sql).all()},
 release:discard=>{this.totalCount--;release.push(discard)},end:async()=>{},connection:{stream:{destroy(){}}}}
 }
 async end(){db.close()}
}
const path='skills/prism/server/'
fs.writeFileSync(path+'probe.ts',fs.readFileSync(path+'worker-readiness.ts','utf8').replace('import { Pool } from "pg";','const Pool=globalThis.FixturePool'))
const {WorkerNonceDatabase}=await import('./'+path+'probe.ts')
const nonce=new WorkerNonceDatabase('local',750,e=>events.push(e))
const pending=Array.from({length:4},()=>nonce.check())
await new Promise(r=>setImmediate(r))
assert.equal(wait.length,4)
await assert.rejects(nonce.check(),/PRISM_NONCE_DATABASE_UNAVAILABLE/)
assert.equal(events[0].code,'ADMISSION_LIMIT')
pause=false;wait.forEach(r=>r());await Promise.all(pending)
const abort=new AbortController();abort.abort()
await assert.rejects(nonce.check(abort.signal),/PRISM_NONCE_DATABASE_UNAVAILABLE/)
assert.equal(events[1].code,'REQUEST_CANCELLED')
await nonce.check()
assert.deepEqual(release,[false,false,false,false,true,false])
assert.equal(nonce.openConnections,0)
console.log(events.map(e=>e.code),release,nonce.openConnections)
await nonce.close()
```

## R2-S03 · A15-P020/K09 A15-P020/K10

AC20-A/D. Zusatzprobe `node read-objects.mjs`. Eine Referenz mit Digest für 1 MiB identischer Bytes wird in einer SQLite-Datei hinterlegt und nach dem Schliessen erneut gelesen. Die Testdatei wird direkt im erwarteten Inhaltsverzeichnis angelegt. Ausführung über das unveränderte ContentAddressedArtifactStore.get. Erwartet und erreicht sind ENOENT vor Wiederherstellung, bytegleicher Inhalt nach Kopie und PRISM_ARTIFACT_CORRUPT bei nachträglicher Ersetzung. Ein einzelner Messdurchgang je Leserzahl, kumulative RSS-Spitze des Prozesses, kein Budgetentscheid.

| Gleichzeitige Leser | Dauer gesamt ms | Spitzen-RSS KiB |
|---:|---:|---:|
| 1 | 2,38 | 78292 |
| 4 | 4,31 | 82024 |
| 8 | 9,38 | 90264 |

Kein Test des Schreibpfads, keiner SQL-Historiengrenze oder PostgreSQL-Wiederherstellung. Freigegebene Lastgrenzen und Retention bleiben offen.

```js
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {createHash} from 'node:crypto'
import path from 'node:path'
const root=fs.mkdtempSync('artifact-check-')
const db=new DatabaseSync(root+'/refs.db')
db.exec('create table refs(id text primary key, digest text)')
const bytes=Buffer.alloc(1<<20,31)
const hex=createHash('sha256').update(bytes).digest('hex')
const id='artifact:sha256:'+hex
const src=root+'/source',dest=root+'/restored'
const location=d=>path.join(d,hex.slice(0,2),hex)
fs.mkdirSync(path.dirname(location(src)),{recursive:true})
fs.writeFileSync(location(src),bytes)
db.prepare('insert into refs values(?,?)').run(id,hex);db.close()
const reopened=new DatabaseSync(root+'/refs.db')
const entry=reopened.prepare('select * from refs').get()
const {ContentAddressedArtifactStore}=await import('./skills/prism/storage/artifacts.ts')
const store=new ContentAddressedArtifactStore(dest)
await assert.rejects(store.get(entry.id),{code:'ENOENT'})
fs.mkdirSync(path.dirname(location(dest)),{recursive:true})
fs.copyFileSync(location(src),location(dest))
for(const n of [1,4,8]){
 const t=performance.now()
 const copies=await Promise.all(Array.from({length:n},()=>store.get(entry.id)))
 const ms=performance.now()-t
 assert.ok(copies.every(c=>bytes.equals(c)))
 console.log(n,ms.toFixed(2),process.resourceUsage().maxRSS)
}
fs.writeFileSync(location(dest),Buffer.from('wrong'))
await assert.rejects(store.get(entry.id),/PRISM_ARTIFACT_CORRUPT/)
reopened.close()
```

## R2-S04 · A16-P002/K06 A16-P002/K09 A16-P002/K11

AC16-L. Originaldatei tests/verification/reliability/operator-delivery.test.mts. Lokale Teilkopie mit Core, SDK und Foundation, Verträgen, Ajv 8.20.0 und ajv-formats 3.0.1. Unter skills/common/plugins wurden notification-observer, operator-messaging, network-http und secret-resolver aus D geladen. InstallationRoots für Nova und Buster im Versuch leer. Kein echter Pipeline-Lauf.

Rohversuch mit `node --test --test-timeout=5000 tests/verification/reliability/operator-delivery.test.mts` vor Anlage der leeren Installationswurzeln mit fünf Fehlern und offenem Listener abgebrochen. Nach Anlage der Wurzeln blockierte der Registrierungs-Importtest mit ERR_UNSUPPORTED_NODE_MODULES_TYPE_STRIPPING. Windows verweigerte die Junction mit EPERM. forward.mjs legt deshalb in der isolierten Kopie reine JavaScript-Reexports der D-Workspace-Module an. Der ursprüngliche Importtest und die fünf Testkörper bleiben unverändert.

Mit den seriellen Sperrdoppeln und regulärem HTTP aus dem Test 1/5 grün. Die einzige bestandene negative Probe invalid_contract belegt hier keine erfolgreiche Protokollprüfung. Der isolierte Kontrollabruf beim lokalen Testserver scheitert mit fetch failed EACCES. Bei lost_ack liefert der Beobachter EFFECT_OUTCOME_UNRESOLVED und delivered=0 vor einer bestätigten Übertragung. Kein Beweis eines Produktfehlers. Entsprechend keine Aussage über Socketende oder konkurrierende Sendungen.

Die Gegenprobe führt dieselben fünf Originaltestkörper mit einer reinen Arbeitsspeicher-Attrappe aus, ohne Sockets oder Übertragung. Die Anfragen gehen direkt an die Listenerfunktion der Fixture. Der unabhängige Dateibeleg des Testempfängers, tatsächliche Observer- und Adapterrekonstruktion, Journale, Quittungsleser und Kontrollassertionen bleiben erhalten. **5/5 bestanden**, keine Skips. Der zusätzliche Durchlauf belegt die Zustandslogik unter serieller Verarbeitung. Kein Ersatz für echte Socketfehler, konkurrierende Prozesse oder Neustart der Maschine.

| Eingabe | POST Soll/Ist | Effekte Soll/Ist | Checkpoints Soll/Ist |
|---|---:|---:|---:|
| transient | 2/2 | 1/1 | 1/1 |
| lost_ack | 1/1 | 1/1 | 1/1 |
| permanent | 5/5 | 0/0 | 0/0 |
| unresolved | 1/1 | 1/1 | 0/0 |
| invalid_contract | 0/0 | 0/0 | 0/0 |

Die Testfälle prüfen jeweils eine stabile deliveryId, unterschiedliche effectId der ersten zwei Versuche, nach erneuter Aktivierung keine weitere Zustellung und keine zusätzliche Anfrage. Bei unresolved entstand ein externer Testeffekt ohne bestätigte Quittung. Der Sender meldete OPERATOR_DELIVERY_UNRESOLVED. Im Zielprofil mit realem Loopback, unveränderten Locks und separatem Empfänger wiederholen.

Reproduktion mit link.mjs und serial.mjs aus [node.md](node.md), Windows-hook.mjs aus R2-I02 ohne gesetztes S6STOP. Für diese Probe wird NODE_OPTIONS=--import=./link.mjs gesetzt. Die zweite Ausführung benötigt kein force-exit. Die Reihenfolge der Aufrufe ist wie folgt.

```powershell
node forward.mjs
node --import=./serial.mjs --import=./hook.mjs --test --test-force-exit --test-isolation=none tests/verification/reliability/operator-delivery.test.mts
node --import=./serial.mjs --import=./hook.mjs --import=./inmemory.mjs --test --test-isolation=none tests/verification/reliability/operator-delivery.test.mts
```

### forward.mjs

```js
import fs from 'node:fs'
import path from 'node:path'
for(const target of ['skills','contracts'])for(const dir of ['skills/common/plugin-runtime/foundation','skills/common/plugin-runtime/sdk','contracts/pipeline-observability/v1','contracts/pipeline-worker-core/v1','contracts/pipeline-test-gate/v1']){
 const pkg=JSON.parse(fs.readFileSync(dir+'/package.json'))
 const destination=path.resolve(target+'/node_modules',pkg.name)
 fs.mkdirSync(destination,{recursive:true})
 const map={}
 for(let [k,v] of Object.entries(typeof pkg.exports==='string'?{'.':pkg.exports}:pkg.exports)){
 if(typeof v!=='string')v=v.import||v.default
 if(!v)continue
 if(v.includes('*')){
 for(const file of fs.globSync(v,{cwd:dir})){
 const rel='./'+file.replaceAll('\\','/')
 const name=rel.slice(v.indexOf('*'),rel.length-v.split('*')[1].length)
 const key='forward'+Object.keys(map).length+'.mjs'
 fs.writeFileSync(path.join(destination,key),'export * from '+JSON.stringify(path.relative(destination,path.resolve(dir,rel)).replaceAll('\\','/')))
 map[k.replace('*',name)]='./'+key
 }
 continue
 }
 const key='forward'+Object.keys(map).length+'.mjs'
 fs.writeFileSync(path.join(destination,key),'export * from '+JSON.stringify(path.relative(destination,path.resolve(dir,v)).replaceAll('\\','/')))
 map[k]='./'+key
 }
 fs.writeFileSync(path.join(destination,'package.json'),JSON.stringify({type:'module',name:pkg.name,exports:map}))
}
```

### inmemory.mjs

```js
import http from 'node:http'
import {EventEmitter} from 'node:events'
import {Readable} from 'node:stream'
let handler
http.createServer=fn=>{
 handler=fn
 const s=new EventEmitter()
 s.listen=()=>queueMicrotask(()=>s.emit('listening'))
 s.address=()=>({port:17777})
 s.close=done=>done()
 return s
}
globalThis.fetch=(url,{method,body,headers})=>new Promise((resolve,reject)=>{
 const u=new URL(url)
 if(u.origin!=='http://127.0.0.1:17777')throw Error('fixture only')
 const req=Readable.from(body?[Buffer.from(body)]:[])
 Object.assign(req,{url:u.pathname+u.search,method,headers,socket:{destroy(){reject(Error('lost response'))}}})
 let status,h
 handler(req,{writeHead(n,v){status=n;h=v},end(bytes){resolve(new Response(bytes,{status,headers:h}))}})
})
```
