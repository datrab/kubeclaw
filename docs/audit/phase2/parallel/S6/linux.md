# S6 · Wiederanlauf und technische Grenzen

D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9` · Node 24.24.0, Windows. Ursprungsbericht [S1/A17-P008](https://github.com/datrab/kubeclaw/blob/f997e2fb5f67aa01a1732a9945b1b38734d92b1e/docs/audit/phase2/parallel/S1/A17-P008.md). Isolierte Kopie des Observers mit synchronisiertem Vertrag aus D. Keine echte Redis- oder OpenClaw-Verbindung.

## A17-P008 K10 · AC17-08-A, Teilnachweis

In `skills/common/plugins/openclaw-agent-observer` nach `node scripts/sync-contract.mjs` die beiden fachlichen Originaltests mit `node tests/live-function.test.ts` und `node --test tests/remediation.test.ts` ausführen. Soll laut README und Tests sind getrennte unterschiedliche Antworten, Deduplizierung gemeinsamer Inhalte, erneute Annahme nach Queue-Überlauf und kontrollierte Normalisierung. Ist live-function ok, Registrierungen openclaw:service für pass/fail/crash. Alle sechs Remediation-Tests bestanden, darunter Queue-Ablehnung und erneute Annahme mit zwei erwarteten Schreibvorgängen. Kein ausgelassener Test dieser Datei. Diese Probe allein belegt weder den gesamten npm-Befehl noch Redis oder Gateway.

## A17-P008 K06 · AC17-08-E, Zusatzprobe S6-REPLAY · BLOCKED

Frischer Node-Prozess pro Schritt. Dasselbe Laufzeitereignis je zweimal einspeisen. Erwartet ist ein Schreibversuch pro Prozess für run r, Modellaufruf a und Sequenz 1. Zu klären ist, ob der Neustart den bereits gespeicherten Datensatz erkennt. Nach Abbruch im XADD-Doppel unmittelbar vor dem Schreiben fand sich kein Datensatz, nach erneuter Eingabe genau einer. Bei Abbruch nach dem Schreiben vor Quittung fand sich ein Eintrag, nach erneuter Eingabe zwei mit identischen Identitäten, gleicher Sequenz und Antwort S6, aber verschiedenen Zeitstempeln. Beide erzwungenen Abbrüche ergaben 23, beide Folgeprozesse 0. Das belegt die prozesslokale Deduplizierung und das Doppelzustellungsrisiko beim Replay. Keine automatische Wiederzustellung simuliert. Die README verspricht keine dauerhafte Einmalzustellung. Die Schlussbewertung benötigt laut E noch den Vergleich beider Adapter mit isoliertem Redis und echtem Gateway.

Reproduktion als `replay.mjs` im temporären Obserververzeichnis mit `node replay.mjs`. Ausschliesslich in einer neuen Kopie ohne bestehende events.log ausführen.

```js
import {createOpenClawAgentObserver as create} from './src/index.ts'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {spawnSync} from 'node:child_process'
const mode=process.argv[2], f='events.log'
if(!mode){
 for(const phase of ['pre','post']){
 fs.writeFileSync(f,'')
 for (const action of [phase,'restart']){
 const r=spawnSync(process.execPath,['replay.mjs',action],{encoding:'utf8',timeout:5000})
 assert.equal(r.status,action==='restart'?0:23,r.stderr)
 const rows=fs.readFileSync(f,'utf8').trim().split('\n').filter(Boolean).map(JSON.parse)
 const n=Number(phase==='post')+Number(action==='restart')
 assert.equal(rows.length,n)
 assert.ok(rows.every(e=>e.payload.response==='S6'))
 console.log(phase,action,r.status,rows.length,rows.map(e=>Object.keys(e)))
 }}
}else{
 const event={runId:'r',stream:'assistant',seq:1,data:{modelCallId:'a',response:'S6'}}
 const instance=create({env:{},initialConfig:{enabled:true,redisHost:'127.0.0.1',maxEventBytes:1048576,redisNetworkIsolation:'strict',redisCommandTimeoutMs:100,streamMaxLen:5000,deadLetterMaxLen:500,controlWriteMaxAttempts:1,controlWriteRetryBaseMs:1,controlWriteRetryMaxMs:1,hookPriority:0,hookTimeoutMs:1000,maxQueuePerStream:32},diagnosticSubscriberFactory:()=>()=>{},redisClientFactory:()=>({async xadd(...args){if(mode==='pre')process.exit(23);fs.appendFileSync(f,args.at(-1)+'\n');if(mode==='post')process.exit(23);return '1-0'},async quit(){}})})
 instance.handleAgentEvent(event)
 instance.handleAgentEvent(event)
 await instance.flush()
 await instance.stop()
}
```

## Grenzen der Laufumgebung

Für die in blocked.csv einzeln zugeordneten Go-, Linux- und PostgreSQL-Nachweise gilt ergänzend der Werkzeugversuch S6-ENV. Ziel war ein isolierter lokaler Ausführungsort. `Get-Command go,docker,bash,psql,redis-server` ergab keine Befehle. `wsl.exe --list --quiet` meldete ein nicht installiertes Subsystem. `& "$(git --exec-path)/../../../usr/bin/sh.exe" --version` mit Git 2.56.0.windows.4 scheiterte bereits vor Ausführung am MSYS-Start mit NtCreateDirectoryObject 0xC0000022. curl 8.21.0 lieferte mit `curl.exe -IsS --max-time 8 https://go.dev/dl/` sowie für dl.google.com/go/, proxy.golang.org und registry.npmjs.org jeweils DNS-Fehler 6. Auch im temporären Werkzeugbestand war kein Go-, Bash-, PostgreSQL- oder Redis-Server-Binary auffindbar. Kein Ersatz von PostgreSQL durch Node SQLite 3.54.1 für die Parallelitäts- und Rollenproben. Kein Ersatz von Linux-Kerneldelegation durch Windows-Prozesse. Fortsetzung mit isoliertem Linux-Runner, lokalem PostgreSQL bzw. Redis und versionierten Go-Modulquellen gemäss den Einzelanforderungen. Diese Werkzeugversuche zählen nicht als Produkttests.

## A18-P018 K06 · S2-A18-P018-AC5 · Vorschlag FINDING

[Originalbericht S2](https://github.com/datrab/kubeclaw/blob/b1e84a4c8043b665001e7b1b6d6b2a7c7572d2e7/docs/audit/phase2/parallel/S2/A18-P018.md). Gleiche Revision und Node-Version wie oben. Zwei unabhängige Wiederanlaufproben, je zwei Abbruchpunkte mit realen Kindprozessen. Der Vorschlag betrifft nur den lokalen Recovery-Claim. Das Risiko war bereits beschrieben, der Nachweis ist neu.

1. **Provisionierung.** Das unveränderte `provision.mjs` erhält ein lokales GET/PATCH-Doppel mit versionierten Objekten für zwei Namespaces. Soll ist die Vervollständigung der zweiten Kopie ohne Neugenerierung oder mehrfaches Schreiben. Beide Prozesse brechen mit 23 ab, einmal vor dem zweiten Schreiben und einmal nach dessen Speicherung vor Quittung. Beim Neustart steigt die Anzahl vorhandener Kopien von 1 auf 2 bzw. bleibt bei 2. Ein weiterer Prozess wiederholt die Operation ohne PATCH. Identische synthetische Werte beider Kopien und unveränderter Ausgangswert per Assertion bestätigt. Grenze ist der erste CA-Abruf mit bewusstem STOP_AT_CA. Keine externen Aufrufe, keine Aussagen zu Zertifikatswechsel, Kubernetes-API oder Konkurrenz.
2. **Recovery.** Lokales K06-Soll ist ein erneut ausführbarer Recovery-Versuch nach nachweislich beendetem Elternprozess vor Workerstart, ohne aktiven Worker und ohne Stop-Anforderung. Aus `nova-command.txt` sind Z. 15, 33, 166–168 und 215–220 wörtlich übernommen. Die Fixture setzt den zugelassenen Ausgangszustand unknown, übernimmt echte Dateisystem-Claims und bildet die Statusablage kontrolliert nach. Abbruch mit 24 nach dem Anlegen von .claim-recover vor Statusablage bzw. nach Ablage eines als veraltet markierten recovering-Zustands (31 Sekunden, born=null) vor jedem Spawn. Beide Folgeprozesse je Fall melden busy, insgesamt viermal. Nur .claim-recover bzw. .claim-recover und status sind vorhanden. Ein unbekannter Zustand ist wieder zulässig, aber mkdir scheitert am unveränderten Claim. Im eingebetteten Programm gibt es keinen weiteren Zugriff zur Freigabe des Claims. Damit ist eine lokale Wiederanlaufsperre belegt. Externe Bereinigung, tatsächliche Linux-PID-Erkennung, Plattformfreigabe und vollständige Quittierung bleiben offen. Keine echte Pipeline. Vor einer Korrektur müssen aktive konkurrierende Besitzer gegen vorzeitige Freigabe geschützt bleiben.

Reproduktion in einer frischen Kopie von `tools/ops-mcp/src` mit folgendem `check.mjs` und `node check.mjs`. Temporäres Verzeichnis anschliessend verwerfen. Keine Fixture-Daten übernehmen.

```js
import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {provision} from './provision.mjs'
const root=process.argv[3]??fs.mkdtempSync('check-')
const cfg={namespace:'src',caSecret:'ca',tlsSecret:'tls',caConfigMap:'ca',dnsNames:['fixture.local'],clients:[{id:'test',namespace:'dst',tokenSecret:'test'}]}
const step=process.argv[2]
if(!step){
 const run=(mode,dir,status)=>{const r=spawnSync(process.execPath,['check.mjs',mode,dir],{encoding:'utf8',timeout:5000});assert.equal(r.status,status,r.stderr);return r.stdout}
 for(const when of ['before','after']){
 const dir=root+'/'+when;fs.mkdirSync(dir)
 run(when,dir,23)
 const read=()=>JSON.parse(fs.readFileSync(dir+'/store.json'))
 const first=read();assert.ok(first.src);assert.equal(Boolean(first.dst),when==='after')
 run('retry',dir,0)
 const second=read();assert.equal(second.src,first.src);assert.equal(second.dst,first.src)
 run('again',dir,0);assert.deepEqual(read(),second)
 console.log(when,'copies',Object.keys(first).length,Object.keys(second).length,'stable')
 }
 for (const mode of ['immediate','written']){
 const dir=root+'/'+mode;fs.mkdirSync(dir)
 run(mode,dir,24)
 for(let i=0;i<2;i++)assert.equal(JSON.parse(run('repeat',dir,0)).state,'busy')
 console.log(mode,fs.readdirSync(dir),'busy twice')
 }
}else if(['immediate','written','repeat'].includes(step)){
 function exercise(root){
 const action='recover',stop=root+'/stop.request'
 const record=fs.existsSync(root+'/status')?JSON.parse(fs.readFileSync(root+'/status')):{state:'unknown'}
 const write=state=>{if(step==='written')fs.writeFileSync(root+'/status',JSON.stringify({state,at:Date.now()-31000,boot:'prior',born:null}))}
const exists=fs.existsSync;
function report(state,evidence){process.stdout.write(JSON.stringify({state,evidence}));}
  const active=['starting','running','resuming','recovering'].includes(record.state);
  const stale=record.boot!==process.env.HOSTNAME || !record.born || born(record.pid)!==record.born;
  const state=active && stale && Date.now()-record.at>30000?'unknown':record.state;
    const from={start:['prepared'],resume:['waiting'],recover:['unknown']}[action];
    if(!from?.includes(state) || (action==='recover' && exists(stop)))return report('invalid');
    const next={start:'starting',resume:'resuming',recover:'recovering'}[action];
    const key=action==='resume'?createHash('sha256').update(String(read(signalPath).waitId)).digest('hex'):action;
    try{fs.mkdirSync(root+'/.claim-'+key);}catch{return report('busy');}
    write(next);
 process.exit(24)
 }
 exercise(process.argv[3])
}else{
 const file=process.argv[3]+'/store.json'
 const db=fs.existsSync(file)?JSON.parse(fs.readFileSync(file)):{}
 const calls=[]
 await assert.rejects(provision(cfg,async(method,path,body)=>{
 if(path.endsWith('/ca'))throw Error('STOP_AT_CA')
 const ns=path.split('/')[4]
 assert.ok(['src','dst'].includes(ns))
 if(method==='GET')return {metadata:{resourceVersion:db[ns]?'2':'1'},data:{token:db[ns]}}
 assert.equal(method,'PATCH');calls.push(ns)
 assert.deepEqual(body[0],{op:'test',path:'/metadata/resourceVersion',value:'1'})
 assert.equal(db[ns],undefined)
 if(step==='before'&&ns==='dst')process.exit(23)
 db[ns]=body[1].value.token
 fs.writeFileSync(file,JSON.stringify(db))
 if(step==='after'&&ns==='dst')process.exit(23)
 }),/STOP_AT_CA/)
 assert.deepEqual(calls,step==='retry'&&process.argv[3].endsWith('before')?['dst']:[])
}
```
