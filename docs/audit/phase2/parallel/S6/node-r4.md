# S6 Runde 4 · Übergabe, Projektgraph und Action-Pins

**Abgrenzung.** A09 vollständig sowie A21 P001–007 und P107–120. Alle 36 Berichte am jeweiligen Strangstand mit dem Inhalt am Belegcommit verglichen, jeweils unverändert und im status.json mit CROSS_CHECKED für Paket und Gegenprüfung bestätigt. 28 BLOCKED-Zeilen aus 15 Paketen stimmen in der Zuordnung mit S8 R2-Blockaden.csv an 3f80da81 überein. Die folgenden drei ACs liefern Teilnachweise für fünf Kriterien. Alle 28 bleiben offen. Kein neuer Befund.

**Stand.** D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`. S1–S5 der Reihe nach 4370f69cee6ab2cc60c94564cb58cd1fff3c3c16, 6b644b6e15077df8999b29751d6e81c62560f827, 9c66b7efaf47949de257775dee3224b9e8411854, 9f2a526f53cba04455ff4ba2dcdb6202a7dd8ab0, 80cc714b450ad4f40fc7961d9dec059f6cc9b333. Frische V8-Isolate mit aus D gelesenen Quelltexten im Speicher. Identische Resultate mit Windows Node 24.24.0, V8 13.6.233.17-node.66, über Standardeingabe. Die erste V8-Umgebung veröffentlicht keine Versionsnummer. Node 24 statt des früher untersuchten NODE_BASE 26.15.0. Ausgeführt wurden nur die unten extrahierten Funktionskörper mit den beschriebenen Testdaten, ohne Erzeugung einer Pipeline, Zugriff auf Betriebsdaten oder Netzaufrufe im Test.

## R4-N01 · A09-P006/K06

[Beleg AC-006-G](https://github.com/datrab/kubeclaw/blob/6ede772287310bad80f344f4cd357c08f2a55432/docs/audit/phase2/parallel/S1/A09-P006.md). Adapter commit mit festem Schlüssel r. Pro Fall Erstaufruf, Recovery, weiterer regulärer Versuch, danach geänderte Lease-UID. Soll gemäss D höchstens ein fachlicher POST, bei wiederholter Anfrage nur Status und bei geändertem Inhalt DEMO_READY_INTENT_CONFLICT.

| Eingabe | Fachliche POSTs | Statusabfragen | Unterschiedliche Quittungsschlüssel | Rückgaben vor Konflikt |
|---|---:|---:|---:|---|
| Normal | 1 | 2 | 1 | dreimal ready |
| Antwort nach Annahme verloren | 1 | 3 | 1 | dreimal ready |
| Signalabbruch nach Intent vor POST | 0 | 2 | 0 | abort, missing, missing |

Alle drei Fälle erzeugen einen Intent und weisen die vierte Anfrage wie erwartet ab. Nach frühem Abbruch bleibt die Demo bei fehlendem Gegenstück ungeklärt. Das bestätigt die bekannte Grenze am Entscheidungszweig. Die Testdoubles modellieren einen Statusdienst, der ohne vorherigen POST missing meldet. Set zählt Schlüssel, keine physischen Schreibvorgänge. Dauerhaftigkeit, echte Antwortprüfung, Controller, TLS und Rennen bleiben offen. Wer eine endgültige Entscheidung trifft, ist vor einer Übernahme zu klären.

## R4-N02 · A09-P012/K09

[Beleg](https://github.com/datrab/kubeclaw/blob/6ede772287310bad80f344f4cd357c08f2a55432/docs/audit/phase2/parallel/S1/A09-P012.md). orderedModules soll für unabhängige a und b sowie c nach b in beiden Deklarationsfolgen dieselbe Ordnung liefern. Ist zweimal a,b,c. Gegenseitige Abhängigkeit meldet PROJECT_DEPENDENCY_CYCLE, unbekannte Kante PROJECT_DEPENDENCY_UNKNOWN:x. Der Compiler setzt maxConcurrency auf 1. Aus dem deterministischen Ergebnis folgt keine Aussage über den Nutzen eines seriellen Publikationswegs oder dessen Kosten. Keine Ausführung von Graph, Import oder Jobs.

## R4-N03 · A21-P001/K04 A21-P001/K08 A21-P001/K09

[Beleg](https://github.com/datrab/kubeclaw/blob/9691cadad7eb5ec87e2ce7d6e3c8d30322552fee/docs/audit/phase2/parallel/S1/A21-P001.md). checkReference für die 29 Einträge aus D mit repo, sha, tag, manifestPath. Jeweils soll die hinterlegte SHA mit vollständiger Liste akzeptiert und mit leerer Liste abgelehnt werden. Tags sollen als beweglich abgelehnt werden. Ist 29 akzeptiert, 29 ACTION_PIN_PROVENANCE_MISSING und 29 ACTION_REFERENCE_NOT_IMMUTABLE. Das bestätigt die Zuordnung für die synthetischen Referenzen. Kein Scan der 130 tatsächlichen Verweise, keine Aussage zu externer Aufbewahrung der 17 ungenutzten Pins, Grants oder Runnerkosten.

## Reproduktion

Als `probe.mjs` im Stamm einer isolierten Kopie von D mit den vier genannten Dateien speichern und `node probe.mjs` ausführen. Die Originalfunktion commit wird von Typannotationen befreit. Modelliert sind Datenspeicher, HTTP, Digest, Antwort- und Typprüfung. Bei orderedModules werden nur Typangaben und Non-null-Assertions entfernt. checkReference wird unverändert für externe Referenzen aufgerufen.

```js
import {readFileSync} from 'node:fs'
const read=p=>readFileSync(p,'utf8')
const probe=async (adapter,compiler,checker,pins)=>{
const src=adapter.slice(adapter.indexOf('async function commit('),adapter.indexOf('export function activate(')).replace(/commit\(.*?\)\:Promise<Value\|undefined>/,'commit(records,config,body,signal,recovery)').replace('read<Value>','read').replace('response:Value','response')
for(const mode of ['normal','lost','abort']){
 const db=[],calls=[],receipts=new Set(),events=[]
 const records={read:()=>db,append:(s,k,p)=>{if(s.endsWith('receipts'))return receipts.add(k);const record={idempotencyKey:k,payload:p};db.push(record);return {record,appended:true}}}
 const object=x=>x,text=x=>x,sha256Text=()=>0,validateResponse=x=>x
 const post=(_,b,status)=>{calls.push(status?'status':'post');if(status&&!calls.includes('post'))throw Error('missing');if(!status&&mode==='lost')throw Error('lost');return 'ready'}
 const commit=eval('('+src+')')
 for(const i of [0,1,2,3])try{const v=await commit(records,{},JSON.stringify({requestId:'r',leaseName:'l',leaseUID:i===3?'x':'u'}),{throwIfAborted(){if(i===0&&mode==='abort')throw Error('abort')}},i===1);events.push(v.response)}catch(e){events.push(e.message)}
 console.log(mode,calls,db.length,receipts.size,events)
}
const sort=eval('('+compiler.slice(compiler.indexOf('function orderedModules'),compiler.indexOf('/** Product-owned')).replace(/orderedModules.*?\{/,'orderedModules(modules){').replace(': ObjectValue[]','').replaceAll(')!',')').replace(': string','')+')')
for(const graph of [{b:[],a:[],c:['b']},{c:['b'],a:[],b:[]},{a:['b'],b:['a']},{a:['x']}])try{console.log(sort(new Map(Object.entries(graph).map(([id,dependsOn])=>[id,{id,dependsOn}]))).map(x=>x.id))}catch(e){console.log(e.message)}
const check=eval('('+checker.slice(checker.indexOf('function checkReference'),checker.indexOf('export function verifyActionPins'))+')')
for(const variant of ['sha','tag','absent']){
 let a={}
 for(const p of pins){let msg='ok';try{check('','x',p.repo+'@'+(variant==='tag'?p.tag:p.sha),variant==='absent'?[]:pins)}catch(e){msg=e.message.split(':')[0]}a[msg]=(a[msg]||0)+1}
 console.log(variant,a)
}
}
await probe(read('skills/nova/plugins/demo-handoff/src/adapter.ts'),
 read('skills/nova/project/compiler.ts'),read('scripts/check-action-pins.mjs'),
 JSON.parse(read('.github/action-pins.json')).pins)
```
