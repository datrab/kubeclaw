# Ergänzende technische Nachweise

D und Basis laut pins.json, Originalverweis über blocked.csv. Jeweils Node 24.24.0 Windows. Alle Skripte separat in einer leeren temporären Kopie der benötigten D-Pfade vom Repo-Root aus ausführen. Kein Produktpfad wird ausgeliefert. Die Testdateien sind ausschliesslich für Wegwerfkopien vorgesehen.

## A15-P001 K04 · S6-Codec · Vorschlag PASS

`node archive.mjs`. Soll historische unmarkierte und explizit markierte Referenzen mit demselben Inhalt am selben Prüfer korrekt lesen und vertauschte Markierungen bei unterschiedlicher Serialisierung ablehnen. Zusätzlich beide Archivprofile beim identischen Fixture verifizieren, einen Profilwechsel bei neu berechneter äusserer ID zurückweisen. Beide Positivpaare und alle sechs Ablehnungen bestätigt. Die Ausgaben zeigen zwei tatsächlich unterschiedliche Sortierungen. Damit bleiben beide Lesepfade für diese Eingaben begründet. Keine Entfernungsempfehlung. Architektur- und Archivcodecs sind getrennte Verträge. Keine locale-übergreifende Zusage, keine echte CAS-Dauerhaftigkeit, keine Bildprüfung. Das Fixture verwendet feste PNG-Bytes und Map statt pngjs und Speicherdienst.

```text
false {"a":3,"A":2,"z":1}
true {"A":2,"a":3,"z":1}
prism.baseline-archive.v1 sha256:c657b06d1db8ae1edd340c8a8b8de0aa33cdbacfd2a81453817fdfc74f9e3846
prism.baseline-archive.v2 sha256:976b1b11ef98032c828de8755a704864376721d5e036cdc472c2f7cb7b315375
```

```js
import {registerHooks} from 'node:module'
import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
const dir='skills/nova/plugins/prism-design/tests/'
const map={'@kubeclaw/plugin-sdk':'skills/common/plugin-runtime/sdk/src/index.ts','@kubeclaw/prism-contracts-v1':'contracts/prism/v1/src/index.ts','@kubeclaw/prism-contracts-v1/baseline-archive':'contracts/prism/v1/src/baseline-archive.ts','@kubeclaw/plugin-foundation/observability/durable-records':'double.mjs'}
registerHooks({resolve(s,c,next){return next(map[s]?new URL(map[s],import.meta.url).href:s,c)}})
import assert from 'node:assert/strict'
const {canonicalJson,portableJson,PORTABLE_JSON_ENCODING,sha256Text}=await import('@kubeclaw/plugin-sdk')
const {verifiedArchitectureValue}=await import('./skills/nova/plugins/prism-design/src/architecture.ts')
const {verifyBaselineArchive}=await import('./skills/nova/plugins/prism-design/src/archive.ts')
const {assembleBaselineArchive,BASELINE_V1,BASELINE_V2}=await import('@kubeclaw/prism-contracts-v1/baseline-archive')
const p='tests/verification/integration/fixtures/'
fs.writeFileSync(p+'sample.mts',fs.readFileSync(p+'prism-baseline-input.mts','utf8').replace(/  const \{ PNG \}[^]*?PNG.sync.write\(png\);/,"  const pngBytes=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aRZkAAAAASUVORK5CYII=','base64');"))
const {baselineInput,hash}=await import('./'+p+'sample.mts')
const cache=new Map()
const data=await baselineInput({put(b){let artifactId='artifact:'+hash(b);cache.set(artifactId,b);return {artifactId}},get(id){return cache.get(id)}})
const value={z:1,A:2,a:3}
assert.notEqual(canonicalJson(value),portableJson(value))
for(let tagged of [false,true]){
 const bytes=tagged?portableJson(value):canonicalJson(value)
 const digest=sha256Text(bytes),sizeBytes=Buffer.byteLength(bytes)
 const artifact={artifactId:'artifact:'+digest,namespace:'test.architecture',mediaType:'application/json',digest,sizeBytes,producer:{runId:'run:notification',stageId:'input',attemptId:'attempt:input',attemptNumber:1},...(tagged?{encoding:PORTABLE_JSON_ENCODING}:{})}
 const reply={artifact,value,digest,sizeBytes}
 assert.deepEqual(verifiedArchitectureValue(reply,artifact),value)
 const other={...artifact,encoding:PORTABLE_JSON_ENCODING}
 if(tagged)delete other.encoding
 assert.throws(()=>verifiedArchitectureValue(reply,other),/REFERENCE_INVALID/)
 assert.throws(()=>verifiedArchitectureValue({...reply,artifact:other},other),/PROOF_INVALID/)
 console.log(tagged,bytes)
}
for(let profile of [BASELINE_V1,BASELINE_V2]){
 const {bytes,bundleDigest}=assembleBaselineArchive({...data,profile})
 const wrap=b=>({artifactId:'artifact:'+hash(b),bundleDigest,archiveBase64:b.toString('base64')})
 const original=verifyBaselineArchive(wrap(bytes),bundleDigest,'project')
 assert.equal(original.archive.schema,profile)
 const copy=JSON.parse(bytes)
 copy.schema=profile===BASELINE_V1?BASELINE_V2:BASELINE_V1
 assert.throws(()=>verifyBaselineArchive(wrap(Buffer.from(JSON.stringify(copy))),bundleDigest,'project'),/MANIFEST_MISMATCH|INVALID/)
 console.log(profile,bundleDigest)
}
```

## A15-P001 K06 · AC15-1-N / S6-R1 · FINDING S6-R01

`node resume.mjs`. Erwartung für dieselbe Lease, Eingabe und denselben Idempotenzschlüssel nach Unterbrechung ist Wiederverwendung der gespeicherten Warteanforderung. Zwei unabhängige Sequenzen. Abbruch direkt vor Publish (21) oder nach Erfassung des Aufrufs vor dessen Rückgabe (22). Jeweils Neustart eine Sekunde später, dann Kontrolllauf mit ursprünglicher Uhr. Spalten Modus, geprüfter Kindstatus, gespeicherte ID und kumulierte Publish-Aufrufe am Doppel.

```text
before 21 wait:ba9c736f19e7f60b7f6764adb0b7908c0a2b394e09b6c09863528c7f2bc86095 0
later 23 wait:ba9c736f19e7f60b7f6764adb0b7908c0a2b394e09b6c09863528c7f2bc86095 0
same 0 wait:ba9c736f19e7f60b7f6764adb0b7908c0a2b394e09b6c09863528c7f2bc86095 1
after 22 wait:ba9c736f19e7f60b7f6764adb0b7908c0a2b394e09b6c09863528c7f2bc86095 1
later 23 wait:ba9c736f19e7f60b7f6764adb0b7908c0a2b394e09b6c09863528c7f2bc86095 1
same 0 wait:ba9c736f19e7f60b7f6764adb0b7908c0a2b394e09b6c09863528c7f2bc86095 2
```

Beide späteren Versuche enden blocked mit prism_design.dispatch_failed und WAIT_IDEMPOTENCY_CONFLICT (23). Der erste Abbruch lässt damit weiterhin null Aufrufe. Bei gleicher Uhr jeweils wait (0). stage.ts erzeugt expiresAt aus Date.now, wait-store prüft beim Duplikat den gesamten Inhalt. Bereits bekannt ist die Abweisung geänderter Daten in A07-P003 AC7-B. Neu belegt ist das selbst erzeugte abweichende Datum nach Neustart der Stage beim gleichen Schlüssel. Wirkung auf echte Nova-Recovery bleibt offen. Test kontrolliert den Schlüssel, ersetzt DurableRecordStore durch eine lokale Eintragsdatei und zählt Aufrufe nach dem echten Nachrichtenparser. Zwei Aufrufe beweisen keine doppelte externe Wirkung. K07 und K12 bleiben offen. Vorschlag für spätere Prüfung ist die Wiederverwendung der ursprünglich bestätigten Frist bei gleichbleibender Identität.

```js
import {registerHooks} from 'node:module'
import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
const dir='skills/nova/plugins/prism-design/tests/'
const map={'@kubeclaw/plugin-sdk':'skills/common/plugin-runtime/sdk/src/index.ts','@kubeclaw/prism-contracts-v1':'contracts/prism/v1/src/index.ts','@kubeclaw/prism-contracts-v1/baseline-archive':'contracts/prism/v1/src/baseline-archive.ts','@kubeclaw/plugin-foundation/observability/durable-records':'double.mjs'}
registerHooks({resolve(s,c,next){return next(map[s]?new URL(map[s],import.meta.url).href:s,c)}})
if(!process.argv[2])fs.writeFileSync('double.mjs',`import fs from 'node:fs'
export class FileDurableRecordStore {
 read(){return fs.existsSync('rows.json')?JSON.parse(fs.readFileSync('rows.json')):[]}
 append(_,idempotencyKey,payload){
 const record={idempotencyKey,payload,sequence:1,committedAt:'2026-12-30T09:00:00.000Z'}
 fs.writeFileSync('rows.json',JSON.stringify([record]),{flag:'wx'})
 return {record,appended:true}
 }}`)
let mode=process.argv[2]
if(!mode){
 const src=fs.readFileSync(dir+'notification.test.ts','utf8')
 fs.writeFileSync(dir+'audit.ts',src.replace("assert.equal(result.outcome,'wait');", "if(process.argv[2]==='later'){assert.equal(result.outcome,'blocked');assert.equal(result.reason.message,'WAIT_IDEMPOTENCY_CONFLICT');assert.equal(result.reason.code,'prism_design.dispatch_failed');process.exit(23)}assert.equal(result.outcome,'wait');").replace(/  if\(capability==='signal.wait'\).*/, "  if(capability==='signal.wait')return globalThis.wait(request);").replace('notified=true;', 'globalThis.publish(payload);notified=true;'))
 for(let point of ['before','after']){
 for(let f of ['rows.json','calls.txt'])if(fs.existsSync(f))fs.unlinkSync(f)
 for(let step of [point,'later','same']){
 const r=spawnSync(process.execPath,['resume.mjs',step],{encoding:'utf8'})
 if(r.status!==({before:21,after:22,later:23,same:0})[step])throw Error(r.stderr+' '+r.stdout)
 console.log(step,r.status,JSON.parse(fs.readFileSync('rows.json'))[0].payload.wait.waitId,fs.existsSync('calls.txt')?fs.readFileSync('calls.txt','utf8').trim().split('\n').length:0)
 }}
}else{
 Date.now=()=>Date.parse('2026-12-30T09:00:00.000Z')+(mode==='later'?1000:0)
 const {activate}=await import('./skills/common/plugins/wait-store/src/adapter.ts')
 const a=activate({config:{root:'./isolated'}});await a.ready()
 globalThis.wait=async request=>{
 const value=await a.invoke({request:{...request,capability:'signal.wait',idempotencyKey:'probe'},signal:new AbortController().signal,confidential:true})
 if(mode==='before')process.exit(21)
 return value}
 globalThis.publish=p=>{fs.appendFileSync('calls.txt',p.waitId+'\n');if(mode==='after')process.exit(22)}
 await import('./'+dir+'audit.ts')
}
```

## A03-P002, A03-P014, A03-P015 jeweils K09 · AC-002-V / AC-DT-Prism / S6-L1 · BLOCKED

`node load.mjs`. Acht parallel gestartete Prozesse, zwei pro Profil. normal und wide sollen die Fixture mit Originalbaum und mit 500 Geschwistern akzeptieren, depth die verschachtelte Eingabe ablehnen. errors soll bei allen 19 generierten Funktionen je 500 fremde Felder ablehnen. Alle Assertions erfüllt. 12’100 Fehlereinträge insgesamt pro Fehlerdurchgang. Je Zeile Profil, verstrichene ms seit Fork-Aufruf bis Nachricht, first mit erster Prüfzeit in ms oder warm mit Median und nearest-rank-p95 in ms über 40 weitere Durchgänge, maxRSS KiB und Fehlerzahl. Erste Nachrichten enthalten Modulstart und IPC in der zweiten Spalte. Zwei unabhängige Stichproben pro Profil, keine Zuordnung nach Ausgabereihenfolge. Keine universelle Höchstlast, insbesondere keine maximale Override-Kette. Auf vereinbartem Zielprofil mit Budget und Patchvarianten wiederholen.

```text
normal 248 first 3.69
normal 291 warm 0.205 5.333 76440 0
errors 269 first 9.02
depth 255 first 2.20
wide 295 first 10.82
normal 314 first 16.67
wide 312 first 25.42
normal 329 warm 0.157 1.093 76216 0
errors 312 warm 0.527 1.656 94056 12100
depth 309 warm 0.721 2.931 76832 0
errors 363 first 9.70
errors 393 warm 0.471 1.489 93996 12100
depth 453 first 8.13
wide 507 warm 4.476 8.850 77932 0
depth 481 warm 0.587 1.055 77356 0
wide 511 warm 4.770 10.748 78084 0
```

```js
import {fork} from 'node:child_process'
import fs from 'node:fs'
import assert from 'node:assert/strict'
if(!process.send){
 await Promise.all(['normal','wide','errors','depth'].flatMap(mode=>[1,2].map(()=>new Promise((resolve,reject)=>{
 const start=performance.now(),p=fork('load.mjs',[mode])
 p.on('message',x=>console.log(mode,Math.round(performance.now()-start),...x))
 p.on('exit',c=>c?reject(Error(String(c))):resolve())
 }))))
}else{
 const mode=process.argv[2]
 const {validatePrism}=await import('./contracts/prism/v1/src/index.ts')
 const all=Object.values(await import('./contracts/prism/v1/src/validators.generated.mjs'))
 assert.equal(all.length,19)
 const doc=JSON.parse(fs.readFileSync('contracts/prism/v1/fixtures/minimal-web.json'))
 if(mode==='wide')doc.views.home.root.children=Array.from({length:500},(_,i)=>({...doc.views.home.root.children[0],id:'id'+i}))
 const invalid=Object.fromEntries(Array.from({length:500},(_,i)=>['extra'+i,0]))
 if(mode==='depth')for(let i=0;i<260;i++)doc.views.home.root={...doc.views.home.root,children:[doc.views.home.root]}
 let times=[],errors=0
 for(let j=0;j<41;j++){
 const t=performance.now()
 if(mode==='errors'){errors=0;for(let f of all){assert.equal(f(invalid),false);errors+=f.errors.length}}
 else if(mode==='depth')assert.throws(()=>validatePrism('designDocument',doc),/DEPTH/)
 else validatePrism('designDocument',doc)
 times.push(performance.now()-t)
 if(!j)process.send(['first',times[0].toFixed(2)])
 }
 times.shift();times.sort((a,b)=>a-b)
 process.send(['warm',((times[19]+times[20])/2).toFixed(3),times[37].toFixed(3),process.resourceUsage().maxRSS,errors])
}
```

## A16-P002 K09 · AC16-L / S6-HTTP · BLOCKED

`node socket.mjs` mit dem echten HTTP-Adapter. Erwartet drei offene lokale POSTs, ein ADAPTER_CANCELLED und zwei NETWORK_TIMEOUT nach 1000 ms sowie drei serverseitige Enden vor Abbau. Erster Versuch fetch failed, identische Wiederholung mit zusätzlicher cause.code-Ausgabe EACCES vor der ersten erfolgreichen Antwort. Damit fehlt bereits die lokale Transportvoraussetzung. Keine Bewertung der Abbruchsemantik. Mit erlaubtem Loopback wiederholen und anschliessend im vollständigen Operator-Test die Übergabe bis ACK prüfen.

```js
import {activate} from './skills/common/plugins/network-http/src/adapter.ts'
import http from 'node:http'
import {once} from 'node:events'
import assert from 'node:assert/strict'
let active=0,peak=0,closed=0,start
const server=http.createServer((req,res)=>{
 req.resume();peak=Math.max(peak,++active)
 res.on('close',()=>{active--;closed++;console.log('close',req.url,Math.round(performance.now()-start),res.writableFinished)})
 res.writeHead(200);res.write('wait')
 if(active===3)controller.abort()
})
const controller=new AbortController()
server.listen(0,'127.0.0.1')
await once(server,'listening')
const origin='http://127.0.0.1:'+server.address().port
const a=activate({config:{allowedOrigins:[origin],allowedMethods:['POST'],timeoutMs:1000}})
start=performance.now()
try{
 const r=await Promise.allSettled(['a','b','c'].map(id=>a.invoke({request:{capability:'network.http',operation:'request',resource:{canonicalId:origin+'/'+id},payload:{method:'POST',body:{id}}},signal:id==='a'?controller.signal:new AbortController().signal,fence:{assertCurrent(){}}})))
 for(let i=0;i<3;i++){console.log(r[i].reason?.cause?.code,r[i].reason?.message);assert.equal(r[i].reason?.message,i?'NETWORK_TIMEOUT':'ADAPTER_CANCELLED')}
 for(let i=0;i<100&&closed<3;i++)await new Promise(f=>setTimeout(f,10))
 console.log({peak,closed,active})
 assert.equal(closed,3);assert.equal(peak,3)
}finally{server.close();server.closeAllConnections()}
```
