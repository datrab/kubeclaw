# T05 · Wiederanlauf und Nachweis der Wirkung

Auftragsbasis f0c1c4f74045ee3a5eb5708f36b1b0ce6ff1f94a, leerer T05-Pfad, D ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9. Keine Starts der Pipeline. Lokal L nur an Wegwerfkopien, K ohne freigegebenes Controller- oder Speicherlabor, B nur vorhandene Belege. Kontrolllauf, Störprobe und Rückprüfung getrennt vergeben. Die Hauptprüfung umfasst u.a. beide folgenden lokalen Dateipfade.

## E18 · Journal und Blobstore

D mit lokalen Workspace-Links aus package-lock.json. npm ci --offline scheiterte an zod. Nur ajv 8.20.0, ajv-formats 3.0.1 und vier transitive Abhängigkeiten über Lock-URLs geladen, vor Entpacken SHA512 gegen Lock geprüft. Node 24.24.0, timeout 15 node test05.mjs in D-Kopie, temporärer Bestand im finally entfernt. Für eine Wiederholung den folgenden Prüftreiber als test05.mjs in einer frischen D-Kopie mit aufgelösten Workspaces speichern.

- AC04-B erweitert bis zum Dateisystem. Frische Hülle und zweiter Aufruf ohne Neuanlage. [] (65 Byte) und das ungültige [,] (66 Byte) beide discarded=true, 0 Records, Datei weg. Beim zweiten Öffnen discarded=false, 0 Byte. Bei [{}{}] und [{}] bleibt die Datei mit BUSTER_LEGACY_RECORD_INVALID, bei [x] mit BUSTER_LEGACY_ENVELOPE_INVALID auch im zweiten Versuch erhalten. Entgegen dem versprochenen Veto ist eine fehlerhafte Hülle löschbar. Kein Beleg für den Verlust eines gültigen Datensatzes in dieser Probe.
- AC07-B vom Write bis zum unabhängigen Journal und erneuten Read. Kleine Kontrolle einmal bestätigt und 1 Byte zurückgelesen. In getrennter Wurzel bei 4096 Byte und zwei Slots dreimal DURABLE_BLOB_STORE_LIMIT_EXCEEDED für k, k, k2. Nach erneutem Öffnen 1, 1, 2 Records. Zahl 1 scheitert mit DURABLE_RECORD_STORE_FULL, 0 von 4 quittiert. Gleicher Schlüssel k mit 8192 Byte Limit als gesonderte Kapazitätskontrolle liefert lesbare 4098 Byte bei weiter zwei Records. Idempotenten Nachtrag erhalten. Vorab unzulässige Grösse darf den Folgeauftrag nicht blockieren.

~~~js
import fs from 'node:fs'
import {discardLegacyJournal} from './skills/buster/engine/test-gates/discard-legacy-journal.ts'
import {activate} from './skills/common/plugins/artifact-store/src/adapter.ts'
import {PORTABLE_JSON_ENCODING as encoding} from '@kubeclaw/plugin-sdk'
const root=fs.mkdtempSync('/tmp/t05-j-')
try{
for(const list of ['[]','[,]','[{}{}]','[{}]','[x]']){
const f=root+'/records/store.json'
fs.mkdirSync(root+'/records',{recursive:true})
fs.writeFileSync(f,'{"records":'+list+',"schemaVersion":"pipeline-durable-record-store.v1"}')
const run=()=>discardLegacyJournal(root,{maximumRecordBytes:4096,maximumBytes:8192,maximumRecords:2},'2027-01-01T00:00:00Z').catch(e=>e.message)
console.log(list,await run(),fs.existsSync(f),await run())
}
for(const [dir,keys] of [['control',['small']],['full',['k','k','k2','small','k']]]){
const artifactRoot=root+'/'+dir
for(const [i,idempotencyKey] of keys.entries()){
const a=activate({config:{artifactRoot,maximumRecords:2,maximumStoreBytes:i===4?8192:4096}})
await a.ready()
const invoke=(operation,capability,payload)=>a.invoke({signal:new AbortController().signal,fence:{assertCurrent(){}},request:{attempt:{runId:'t05',stageId:'s',attemptId:'a',attemptNumber:1},requestId:'t05',idempotencyKey,operation,capability,resource:{canonicalId:'data'},payload:{namespace:'ns',...payload}}})
try{
const {artifact}=await invoke('put_json','artifacts.write',{mediaType:'application/json',value:idempotencyKey==='small'?1:'x'.repeat(4096),checkpoint:true,encoding})
console.log(dir,idempotencyKey,(await invoke('get_json_bytes','artifacts.read',{reference:artifact,digest:artifact.digest})).sizeBytes)
}catch(e){console.log(dir,idempotencyKey,e.message)}
console.log(JSON.parse(fs.readFileSync(artifactRoot+'/records/store.json')).records.length)
await a.shutdown()
}
}
}finally{fs.rmSync(root,{recursive:true})}
~~~
