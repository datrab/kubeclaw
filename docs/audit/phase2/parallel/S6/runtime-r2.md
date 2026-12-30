# Runde 2 · Diagnose und Priorität der Konfiguration

Vorgänger 90e71b095ebdc1662c2df5738ce7a73b447ddb51. Revision D gemäss pins.json. Originalberichte und Belegcommits über results.csv. Node 24.24.0 unter Windows. Reproduktionsdateien jeweils in leerer Testkopie ablegen.

## R2-TTL · A04-P011/K02 und K05

`node --import ./link.mjs --import ./serial.mjs engine.mjs`, danach dasselbe mit variant.mjs. Hooks aus node.md. Ajv 8.20.0 und ajv-formats 3.0.1. Anders als der frühere Ausdruckstest ruft die Probe den echten Loader, createAdapterRuntime, AdapterRuntime.invoke, EffectCoordinator, Effektjournal und FileResourceLockManager auf. Die Uhr steht kontrolliert vor der ersten Erneuerung. K02 soll die vorgegebene oder mangels Feld die voreingestellte TTL bis zum Fence weitergeben. In allen Fällen gültig bei TTL minus 1 ms und RESOURCE_LOCK_EXPIRED am Ablauf. Uhr danach für den Testabschluss zurückgestellt. Je drei Aufrufe mit zwei Schlüsseln führten zu zwei Adapterwirkungen. K05 prüft eine optionale Obergrenze in kopiertem Schema, Typ und Consumer ohne Änderung am Aufrufer. Soll ohne Regel wie zuvor, explizit das kleinere Limit, zu kleine Obergrenze verworfen. Bestätigt. Lokale Erweiterung in drei abgestimmten Stellen, kein Vorschlag für ein weiteres Produktfeld. K02 und K05 jeweils PASS vorgeschlagen. Die Fixture ersetzt Registry, Adapter, Eventsenke und gegenseitigen Ausschluss, nicht die Sperrzeitberechnung. Keine Aussage zu gleichzeitigen Schreibern, automatischer Erneuerung oder Wiederherstellung.

| Feld | Obergrenze | gemessene ms |
|---|---|---:|
| 60000 | fehlt | 60000 |
| fehlt | fehlt | 300000 |
| 86400000 | fehlt, Original | 86400000 |
| fehlt | 90000 | 90000 |
| 60000 | 90000 | 60000 |
| 86400000 | 90000 | 90000 |
| fehlt | 59999 | PLATFORM_CONFIG_INVALID |

### engine.mjs

```js
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createAdapterRuntime} from './skills/nova/core/execution/engine-runtime.ts'
import {loadPlatformConfig} from './skills/nova/core/src/index.ts'
const Clock=Date;let now=Date.UTC(2026,1,1)
globalThis.Date=class extends Clock{constructor(...a){super(...(a.length?a:[now]))}static now(){return now}}
for(let setting of [60000,undefined,86400000]){
 const run=fs.mkdtempSync('ttlcase-'),ttl=setting??300000
 fs.mkdirSync(run+'/plugins')
 fs.writeFileSync(run+'/platform.json',JSON.stringify({schemaVersion:'pipeline-platform.v2',installationRoots:['./plugins'],trustedBuiltinRoots:['./plugins'],externalTrust:{allowedSourceDigests:{},verifiedAttestations:{}},providers:{},grants:{},adapters:{},activeAdapters:[],observers:{},storageRoot:'./state',shutdownTimeoutMs:5000,effectLockTtlMs:setting,orchestratorIssuerId:'nova',administrativeDecisionIssuers:[]}))
 const platform=loadPlatformConfig(run+'/platform.json')
 let calls=0
 const id='fixture:echo',cap='echo.write',entry={package:{root:run,manifest:{id:'fixture'},provenance:{package:{pluginId:'fixture'}}},registration:{id:'echo',configSchema:'platform.json',requiredCapabilities:[]}}
 const granted={selectedProviders:new Map([[cap,entry]]),enabledRegistrations:new Set([id]),snapshot:{adapters:new Map([[id,entry]]),schemas:new Map([[fs.realpathSync(run+'/platform.json'),{validate(){}}]])}}
 const execute=()=>({async ready(){},async shutdown(){},async invoke({lock,fence}){
 calls++;assert.equal(Date.parse(lock.expiresAt)-now,ttl)
 now+=ttl-1;fence.assertCurrent()
 now++;assert.throws(()=>fence.assertCurrent(),/RESOURCE_LOCK_EXPIRED/)
 now-=ttl;return {ok:true}
 }})
 const activated={adapters:new Map([[id,{execute}]])}
 const rt=createAdapterRuntime(platform,run,{granted,activated},{appendSequenced(){},append(){}})
 await rt.start()
 const send=k=>rt.invoke(cap,{runId:'r',stageId:'s',attemptId:'a',attemptNumber:1},k,{operation:'write',resource:{type:'item',canonicalId:'test'},payload:{}},new AbortController().signal)
 for(let k of ['one','one','two'])assert.equal((await send(k)).ok,true)
 assert.equal(calls,2);console.log(setting,ttl,calls);await rt.shutdown()
}
```

### variant.mjs

```js
import fs from 'node:fs'
const dir='skills/common/plugin-runtime/foundation/config/',exec='skills/nova/core/execution/'
let schema=JSON.parse(fs.readFileSync(dir+'platform.schema.json'))
schema.properties.auditTtlCap={...schema.properties.effectLockTtlMs}
fs.writeFileSync(dir+'cap.schema.json',JSON.stringify(schema))
function variant(p,q,a,b){
 let s=fs.readFileSync(p,'utf8')
 if(!s.includes(a))throw Error(a)
 fs.writeFileSync(q,s.replace(a,b))
}
variant(dir+'platform.ts',dir+'cap.ts','platform.schema.json','cap.schema.json')
variant(dir+'cap.ts',dir+'cap.ts','readonly effectLockTtlMs?', 'readonly auditTtlCap?: number; readonly effectLockTtlMs?')
variant(exec+'engine-runtime.ts',exec+'cap.ts','platform.effectLockTtlMs ?? 300_000','Math.min(platform.effectLockTtlMs ?? 300_000,platform.auditTtlCap ?? 86400000)')
let e=fs.readFileSync('engine.mjs','utf8').replace('execution/engine-runtime.ts','execution/cap.ts').replace('nova/core/src/index.ts','common/plugin-runtime/foundation/config/cap.ts')
.replace('let setting of [60000,undefined,86400000]', 'let [setting,capMs,expected] of [[60000,undefined,60000],[undefined,undefined,300000],[undefined,90000,90000],[60000,90000,60000],[86400000,90000,90000],[undefined,59999,0]]')
.replace('ttl=setting??300000','ttl=expected').replace('effectLockTtlMs:setting','effectLockTtlMs:setting,auditTtlCap:capMs')
.replace('const platform=loadPlatformConfig', "if(!expected){assert.throws(()=>loadPlatformConfig(run+'/platform.json'),/PLATFORM_CONFIG_INVALID/);console.log('invalid rejected');continue}const platform=loadPlatformConfig")
fs.writeFileSync('cap.mjs',e)
await import('./cap.mjs')
```

## R2-HUB · A18-P016/K07, K09, K11

`node --test tools/ops-mcp/test/hubble.test.mjs` mit eigenem TEMP und TMP. 2/6, vier Windows-Starts der temporären Shebang-Datei ENOENT. Zusatz mit `node hub.mjs` und Datei observe im Arbeitsverzeichnis. Echter Leser, ausschliesslich synthetische CLI-Kinder ohne Netzwerk. Erwartet zwei aktive Kinder bis Timeout und begründete Abweisung des dritten, danach erneuter erfolgreicher Aufruf. Mehrzeilige Fehlermeldung samt Exit 1 muss partial ergeben. Gemischte Eingaben und grosse Antworten müssen die eingebauten Obergrenzen einhalten. Alle Assertions bestanden. K09 belegt für die ausdrücklich gefragten Lesergrenzen inklusive Slotfreigabe. K07 und K11 benötigen zusätzlich den vorgesehenen CLI-Build und die isolierte Übergabe. Keine Aussage über Cluster, reale Abfragen oder Relay-Berechtigungen.

```text
12033 [ 'timeout', 'cli_failed' ]
12033 [ 'timeout', 'cli_failed' ]
2097152 [ 'raw_byte_limit', 'partial_record', 'relay_stderr', 'cli_failed' ]
32 23 189613 [ 'summary_byte_limit', 'output_byte_limit' ]
```

### observe

```js
const mode=process.argv.at(-1)
if(mode==='slow')setInterval(()=>{},1000)
else if(mode==='fail'){console.error('fixture failed\nrelay unavailable');process.exitCode=1}
else if(mode==='raw'){process.stderr.write('x'.repeat(1024));process.stdout.write(' '.repeat(2097152))}
else for(let i=0;i<(mode==='wide'?32:1);i++)console.log(JSON.stringify({flow:{time:String(i).padStart(3,'0'),source:{namespace:mode},Summary:mode==='wide'?'a'.repeat(8193):'ok'}}))
```

### hub.mjs

```js
import assert from 'node:assert/strict'
import {getHubbleFlows} from './tools/ops-mcp/src/hubble.mjs'
const read=namespace=>getHubbleFlows({namespace,limit:40},({flow})=>({time:flow.time,summary:flow.Summary}),{binary:process.execPath,server:'fixture'})
let t=performance.now()
let p=[read('slow'),read('slow')]
await assert.rejects(read('slow'),/Two Hubble/)
for(let r of await Promise.all(p)){assert.ok(r.reasons.includes('timeout'));assert.equal(r.status,'partial');console.log(Math.round(performance.now()-t),r.reasons)}
let r=await read('small');assert.equal(r.status,'ok');assert.equal(r.flows[0].summary,'ok')
r=await read('fail');assert.equal(r.cliExitCode,1);assert.deepEqual(r.reasons,['relay_stderr','cli_failed']);assert.equal(r.warnings[0].trim(),'fixture failed\nrelay unavailable')
r=await read('raw');assert.equal(r.rawBytesRead,2097152);assert.ok(r.reasons.includes('raw_byte_limit'));console.log(r.rawBytesRead,r.reasons)
r=await read('wide');let bytes=Buffer.byteLength(JSON.stringify(r.flows));assert.ok(bytes<=196608&&r.reasons.includes('output_byte_limit')&&r.reasons.includes('summary_byte_limit'));console.log(r.matched,r.flows.length,bytes,r.reasons)

```
