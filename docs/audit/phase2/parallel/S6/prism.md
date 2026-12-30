# Prism · isolierte Änderungen und Lastproben

Alle IDs beziehen sich auf D aus pins.json. Originalberichte und Belegcommits siehe blocked.csv nach Paket und K. Node 24.24.0 unter Windows. Je Skript in frischer D-Kopie ausführen. Keine Auslieferung der Versuchsvarianten.

## A15-P007 K05 · AC07-A / S6-D1 · Vorschlag PASS

`node --test skills/prism/tests/directions.test.mts` bestätigt alle 4 Bestandstests (Text, Kosmetik, Systemänderung, Schlüsselreihenfolge). `node direction.mjs` prüft zusätzlich den lokalen Erweiterungspunkt. Soll ein einziger Eintrag in visualProps beide Projektionen ändern, Text weiterhin ignorieren und gap erhalten. Ohne Eintrag für letterSpacing gleiche Signatur, Distanz 0, mit Eintrag andere Signatur, Distanz 2. Bei Text inklusive Überschrift in beiden Varianten gleich und 0, für gap in beiden ungleich und 2. Neuer Schlüssel nur als synthetische Modelleingabe. Keine Zusage zur Schemaannahme, Browserdarstellung oder zu bereits gemeldeten Problemen bei View-IDs. Die Änderung ist für die beiden Projektionen lokal, weil beide node verwenden. Keine Erweiterung des Produktvertrags vorgeschlagen.

## A15-P007 K09 · S6-D2 · BLOCKED

Gleicher Befehl. Erwartet gleiche Gap-Distanz bei steigender Kinderzahl und Ablehnung oberhalb der lokalen Grenze. 10, 100, 500 korrekt, 501 abgewiesen. Ist unten in ms und heapUsed in Bytes direkt nach Vergleich, kein Peak. Mehrstufige maximale Dokumente und Control-Budget bleiben offen.

```js
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {registerHooks} from 'node:module'
registerHooks({resolve(s,c,next){return next(s==='@kubeclaw/prism-contracts-v1'?new URL('./contracts/prism/v1/src/index.ts',import.meta.url).href:s,c)}})
const {validatePrism}=await import('./contracts/prism/v1/src/index.ts')
const p='skills/prism/directions/index.ts',old=await import('./'+p)
fs.writeFileSync('extra.ts',fs.readFileSync(p,'utf8').replace('"size"]','"size","letterSpacing"]'))
const newer=await import('./extra.ts')
const base=JSON.parse(fs.readFileSync('contracts/prism/v1/fixtures/minimal-web.json'))
for(let [key,before,after] of [['letterSpacing',0,2],['text','a','b'],['gap',16,24]]){
 const pair=[before,after].map(x=>{let d=structuredClone(base);d.views.home.root.props[key]=x;if(key==='text')d.views.home.root.children[0].props.content=x;return d})
 for(let f of [old,newer]){
 let changed=f.directionSignature(pair[0])!==f.directionSignature(pair[1]),n=f.materialDirectionDistance(...pair)
 console.log(key,changed,n)
 let expected=key==='gap'||key==='letterSpacing'&&f===newer
 assert.equal(changed,expected);assert.equal(n,expected?2:0)
 }}
for(let n of [10,100,500,501]){
 let d=structuredClone(base),root=d.views.home.root,leaf=root.children.at(-1)
 root.children=Array.from({length:n},(_,i)=>({...leaf,id:'leaf'+i}))
 try{validatePrism('designDocument',d)}catch(e){console.log(n,e.message.slice(0,145));continue}
 let v=structuredClone(d);v.views.home.root.props.gap=24
 let t=performance.now(),distance=old.materialDirectionDistance(d,v)
 console.log(n,distance,(performance.now()-t).toFixed(2),process.memoryUsage().heapUsed)
}
```

## A15-P014 K09 und A15-P004 K09 · AC14-R2 / AC15-4-D / S6-P1 · BLOCKED

`node pref.mjs` in einer frischen Kopie ohne audit.sqlite. Soll bei doppelter Eingabe denselben vollständigen Profilinhalt und nach 180 Tagen n/2 liefern. Alle vier Paare bestanden. Zeilen ab 100 100 zeigen eindeutige Ereignisse, Eingabezahl, ms und kumulatives Prozessmaximum in KiB. Keine Lastgrenze, DB-Sperrzeiten und parallele Generationen nicht abgedeckt. Auf dem Zielsystem mit vereinbartem Budget nachholen.

## A15-P004 K05 · AC15-4-D / S6-P2 · Vorschlag PASS

Gleicher Befehl. Dieselbe Ereignisfolge im unveränderten Produzenten und einer abgeleiteten Variante ohne Alterung mit eigener Policyversion. Soll neuer Wert 1 statt 0.5, erste Generation nach Schliessen und erneutem Öffnen unverändert und durch neuen Leser mit ursprünglichem Digest abrufbar. Bestätigt für beide Generationen, falsches Projekt zweimal abgewiesen. Regel und Versionskennung erfordern zwei abgestimmte Änderungen, Leser bleibt gleich. Der Test benutzt den echten Projektions-, Schreib- und Lesecode mit SQLite-Datei hinter einem gezielten Queryable-Doppel. Keine PostgreSQL-Aussage, kein Ersatz für SQL-Integration und keine Neubewertung des bestehenden K11-Befunds. Der Leser liefert nur den Digest. Die Probe vergleicht zusätzlich die gespeicherte Zeile vollständig.

```js
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {registerHooks} from 'node:module'
registerHooks({resolve(s,c,next){return next(s==='@kubeclaw/prism-contracts-v1'?new URL('./contracts/prism/v1/src/index.ts',import.meta.url).href:s,c)}})
import {DatabaseSync} from 'node:sqlite'
const {projectPreferences}=await import('./skills/prism/preferences/index.ts')
const e={schema:"prism.preference-event.v1",eventId:"one",projectId:"project-one",userId:"user-one",learningScope:"project",action:"selected",source:"explicit",traits:["dense"],context:{domain:"tools"},occurredAt:"2026-09-01T22:00:00Z"}
const now=Date.parse(e.occurredAt)+180*86400000
for(let n of [100,1000,10000,50000]){
 let rows=Array.from({length:n},(_,i)=>({...e,eventId:'e'+(n-i)})),prior
 for(let events of [rows,rows.concat(rows)]){
 let t=performance.now(),result=projectPreferences(events,now)
 console.log(n,events.length,(performance.now()-t).toFixed(2),process.resourceUsage().maxRSS)
 assert.equal(Object.values(result)[0].effectiveScore,n/2)
 if(prior)assert.deepEqual(prior,result);prior=result
 }}
const path='skills/prism/',a='control/preference-snapshot.ts',b='preferences/index.ts'
fs.writeFileSync('rule.ts',fs.readFileSync(path+b,'utf8').replace('Math.pow(0.5,ageDays / 180)','1'))
fs.writeFileSync('second.ts',fs.readFileSync(path+a,'utf8').replace('../preferences/index.ts','./rule.ts').replace('v1.decay180','v2.audit'))
const v1=await import('./'+path+a),v2=await import('./second.ts')
const db=new DatabaseSync('audit.sqlite')
db.exec('CREATE TABLE generations (id TEXT PRIMARY KEY,p TEXT,d TEXT,s TEXT)')
const adapter={async query(q,v){
 if(q.startsWith('SELECT id FROM'))return {rows:[{id:'local'}]}
 if(q.startsWith('SELECT personal_enabled'))return {rows:[]}
 if(q.startsWith('SELECT e.content'))return {rows:[{content:e}]}
 if(q.startsWith('INSERT INTO'))return db.prepare('INSERT INTO generations VALUES (?,?,?,?)').run(v[0],'project-one',v[3],v[4])
 throw Error(q)
}}
const get=id=>db.prepare('SELECT * FROM generations WHERE id=?').get(id)
const first=await v1.createPreferenceGeneration(adapter,e.userId,e.projectId,now)
const prior=get(first.generationId)
const second=await v2.createPreferenceGeneration(adapter,e.userId,e.projectId,now)
assert.equal(Object.values(first.snapshot.effective)[0].effectiveScore,0.5)
assert.equal(Object.values(second.snapshot.effective)[0].effectiveScore,1)
db.close()
const reopened=new DatabaseSync('audit.sqlite',{readOnly:true})
const reader={async query(q,v){
 assert.match(q,/SELECT g.snapshot_digest/)
 return {rows:reopened.prepare('SELECT d AS snapshot_digest,s AS snapshot FROM generations WHERE id=? AND p=?').all(...v).map(x=>({...x,snapshot:JSON.parse(x.snapshot)}))}
}}
assert.deepEqual(reopened.prepare('SELECT * FROM generations WHERE id=?').get(first.generationId),prior)
for(let x of [first,second]){
 let r=await v2.requirePreferenceGeneration(reader,x.generationId,e.projectId,{})
 assert.equal(r.snapshotDigest,x.snapshotDigest)
 await assert.rejects(v2.requirePreferenceGeneration(reader,x.generationId,'other'),/does not belong/)
}
console.log('v1 0.5 v2 1; both reopened, old row unchanged, wrong project rejected')
reopened.close()
```

### Laufprotokoll beider Skripte

```text
letterSpacing false 0
letterSpacing true 2
text false 0
text false 0
gap true 2
gap true 2
10 2 0.13 12662528
100 2 0.94 11314672
500 2 1.73 12901416
501 PRISM_INPUT_INVALID: designDocument: /views/home/root/children must NOT have more than 500 items
100 100 10.52 73980
100 200 3.94 74836
1000 1000 16.72 77936
1000 2000 28.31 79128
10000 10000 138.71 87500
10000 20000 273.23 98992
50000 50000 690.56 136360
50000 100000 1336.04 188380
v1 0.5 v2 1; both reopened, old row unchanged, wrong project rejected
```
