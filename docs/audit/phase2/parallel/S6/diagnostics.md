# Fehlerdiagnose und Aufräumen

Revision D laut pins.json, Originale samt Commit über blocked.csv. Windows Node 24.24.0, Ajv 8.20.0, ajv-formats 3.0.1. Isolierte Kopie. Keine reale Pipeline oder Netzwerkverbindung.

## A03-P019 K07 · AC-019-LOG / S6-L2 · Vorschlag FINDING S6-L01

Erwartet pro Zweig eine unterscheidbare, zum Vorgang zuordenbare Warnung, Nutzdaten ausserhalb der Diagnose und beobachtbare Abweisung. Nach Vertrags-Sync wie modules.md im Root `node logs.mjs` ausführen. Bei jeder Laststufe lösten zwei ungültige Konfigurationen null Schreibvorgänge aus. Das Logger-Doppel erfasste eine Warnung. Danach zwölf unmittelbare Eingaben mit vier Plätzen, acht Abweisungen, eine Queue-Warnung, vier Schreibvorgänge, ein erfolgreicher Retry nach flush. Alle sechs Warnungen entsprechen dem Schema und enthalten den Nutzdatenmarker nicht. Die Komponenten und Ursachen sind unterscheidbar.

Die protokollierten Warnungen enthalten trotz vorhandener runId weder Run-Bezug noch sonstigen Vorgangsbezug. logOnce unterdrückt weitere Vorkommnisse je Schlüssel, auch über unterschiedliche Runs. Ein Zähler bestätigt die Verluste, ordnet sie aber keinem Run zu. K07 verlangt Korrelation, das Schema selbst erlaubt die Auslassung. Der Befund betrifft die beiden lokalen Loggerausgaben, keine Aussage über spätere Anreicherung. Vorschlag für den Betrieb ist eine sichere Zuordnung im Diagnosekanal bei weiterhin begrenztem Warnvolumen.

## A03-P003 K09 · S6-L2 · BLOCKED

Gleicher Lauf. Ausgaben enthalten Fülllänge, dann je Schreibvorgang serialisierte Bytes und kumulative ms seit Beginn des Bursts. Der fünfte Wert ist die Wiederholung. Bei der grössten Eingabe 32’363 Bytes für den ersten Eintrag, 62 ms bis zum vierten. Künstliche Verzögerung 5 ms im Schreibdoppel. Keine Aussage zur realen Redis-Latenz oder Belastbarkeit unter dem noch festzulegenden Jobprofil.

```js
import {createOpenClawAgentObserver} from './skills/common/plugins/openclaw-agent-observer/src/index.ts'
import schema from './contracts/telemetry/v1/bundle/runtime_log.v1.schema.json' with {type:'json'}
import Ajv from 'ajv/dist/2020.js'
import formats from 'ajv-formats'
import assert from 'node:assert/strict'
let ajv=new Ajv();formats(ajv);const valid=ajv.compile(schema)
for(let size of [16,4096,32000]){
 let warnings=[],calls=[],start=performance.now()
 const instance=createOpenClawAgentObserver({env:{},initialConfig:{enabled:true,redisHost:'127.0.0.1',maxEventBytes:65536,redisNetworkIsolation:'strict',redisCommandTimeoutMs:100,streamMaxLen:5000,deadLetterMaxLen:500,controlWriteMaxAttempts:1,controlWriteRetryBaseMs:1,controlWriteRetryMaxMs:1,hookPriority:0,hookTimeoutMs:1000,maxQueuePerStream:4},
 diagnosticSubscriberFactory:()=>()=>{},logger:{warn:x=>warnings.push(JSON.parse(x)),info(){},error(){},debug(){}},
 redisClientFactory:()=>({async xadd(...args){await new Promise(r=>setTimeout(r,5));calls.push([Buffer.byteLength(args.at(-1)),Math.round(performance.now()-start)]);return '1-0'},async quit(){}})})
 const event=i=>({runId:'r'+i,modelCallId:'a'+i,response:'S6_DATA'+'x'.repeat(size)})
 for(let i=0;i<2;i++)instance.handleHook('llm_output',{...event(i),pluginConfig:{redisPort:99999}})
 await instance.flush();assert.equal(calls.length,0)
 start=performance.now()
 for(let i=0;i<12;i++)instance.handleHook('llm_output',event(i))
 await instance.flush()
 assert.equal(calls.length,4);assert.equal(instance.getStats().droppedQueueFull,8)
 instance.handleHook('llm_output',event(11));await instance.flush();await instance.stop()
 assert.equal(calls.length,5);assert.equal(warnings.length,2)
 for(let w of warnings){assert.ok(valid(w));assert.equal(w.level,'warn');assert.ok(!JSON.stringify(w).includes('S6_DATA'))}
 console.log(size,calls,warnings)
}
```

```text
16 [ [ 379, 22 ], [ 379, 36 ], [ 379, 52 ], [ 379, 68 ], [ 383, 84 ] ] [
  {
    schema_version: 'runtime_log.v1',
    timestamp: '2026-12-30T09:15:47.812Z',
    level: 'warn',
    component: 'openclaw-agent-observer',
    message: 'invalid agent observability config; dropping event: redisPort must be an integer between 1 and 65535',
    error_class: null,
    reason_code: 'OBSERVER_RUNTIME_FAILURE'
  },
  {
    schema_version: 'runtime_log.v1',
    timestamp: '2026-12-30T09:15:47.816Z',
    level: 'warn',
    component: 'openclaw-agent-observer/redis-writer',
    message: 'dropping agent observability payload event because queue is full',
    error_class: null,
    reason_code: 'REDIS_WRITER_FAILURE'
  }
]
4096 [
  [ 4459, 15 ],
  [ 4459, 31 ],
  [ 4459, 46 ],
  [ 4459, 62 ],
  [ 4463, 78 ]
] [
  {
    schema_version: 'runtime_log.v1',
    timestamp: '2026-12-30T09:15:47.899Z',
    level: 'warn',
    component: 'openclaw-agent-observer',
    message: 'invalid agent observability config; dropping event: redisPort must be an integer between 1 and 65535',
    error_class: null,
    reason_code: 'OBSERVER_RUNTIME_FAILURE'
  },
  {
    schema_version: 'runtime_log.v1',
    timestamp: '2026-12-30T09:15:47.900Z',
    level: 'warn',
    component: 'openclaw-agent-observer/redis-writer',
    message: 'dropping agent observability payload event because queue is full',
    error_class: null,
    reason_code: 'REDIS_WRITER_FAILURE'
  }
]
32000 [
  [ 32363, 15 ],
  [ 32363, 31 ],
  [ 32363, 47 ],
  [ 32363, 62 ],
  [ 32367, 78 ]
] [
  {
    schema_version: 'runtime_log.v1',
    timestamp: '2026-12-30T09:15:47.977Z',
    level: 'warn',
    component: 'openclaw-agent-observer',
    message: 'invalid agent observability config; dropping event: redisPort must be an integer between 1 and 65535',
    error_class: null,
    reason_code: 'OBSERVER_RUNTIME_FAILURE'
  },
  {
    schema_version: 'runtime_log.v1',
    timestamp: '2026-12-30T09:15:47.978Z',
    level: 'warn',
    component: 'openclaw-agent-observer/redis-writer',
    message: 'dropping agent observability payload event because queue is full',
    error_class: null,
    reason_code: 'REDIS_WRITER_FAILURE'
  }
]
```

## A17-P002 K06/K10 · AC4 / S6-TEL · BLOCKED

Aus einer isolierten D-Kopie mit link.mjs aus node.md. Die sechs selektierten Fälle benötigen keinen echten Pipeline-Lauf. Zuerst nur mit --import im Elternprozess 2/6. CLI-Kind lieferte einen Node-Fehler statt JSON. Hook an Kinder weitergegeben, danach 3/6. Erwartete Erkennung nachträglicher Änderungen ohne Reparatur, neu hinzukommender Dateien und ungültiger Scope- bzw. JSON-Eingaben bestätigt. Legacy-Resolver vor dem Bytevergleich an EPERM symlink gestoppt. Zwei Storefälle vor dem Vergleich der freigegebenen Bytes bzw. der Vertragsgleichheit beim Wiederöffnen an EPERM fsync gestoppt. Keine Produktabweichung abgeleitet. Rest unter Linux mit POSIX-Dateifunktionen und getrennten lokalen Fixtures nachholen. Echte Pipelinefälle bleiben ausgeschlossen.

```powershell
$env:TMP=$PWD.Path; $env:TEMP=$PWD.Path; $env:NODE_OPTIONS='--import='+([uri](Resolve-Path link.mjs).Path).AbsoluteUri; node --test --test-name-pattern="^(exact retirement|original v1 stores|filesystem snapshot|legacy roots promoted|original legacy resolver|actual CLI identifies)" tests/verification/reliability/observability-retirement-plan.test.mjs tests/verification/reliability/telemetry-retirement.test.mjs
```
