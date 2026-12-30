# Breite und tiefe Prism-Bäume

D aus pins.json, Belegcommits je Paket in blocked.csv, Windows Node 24.24.0. `node --import ./hook.mjs --test skills/prism/tests/quality.test.mts skills/prism/tests/renderer.test.mts` bestätigte alle 5 und 7 Bestandsfälle ohne Skip. Zusatzprobe `node --import ./hook.mjs trees2.mjs` aus temporärer D-Kopie.

* A15-P008 K09, AC08-R1 / S6-T1. Je Baum zwei Einzelduplikate und ein Batch desselben Inhalts. Erwartet und erhalten strukturgleiche Views in allen fünf Fällen. Revisionen absichtlich getrennt, zwei Commits gegenüber einem Batch. Die Messung zeigt keine allgemeine Beschleunigungsgarantie.
* A15-P015 K09, S6-T2. Je Batch alle drei Teilbäume serverseitig rendern. Soll und Ist exakt dreimal so viele Titel wie in der Vorlage. tree zeigt Breite, Tiefe, serielle ms, Batch-ms, Render-ms, HTML-Zeichen und kumulative Peak-KiB. Kein Browserlauf.
* A15-P010 K09, AC10-Q / S6-T3. Der Vorversuch ohne variant wurde vom Katalog abgewiesen. Mit gültigem Button pro unverbundener Aktion genau eine erwartete Meldung bei gleich vielen nicht passenden Übergängen. flow zeigt Anzahl Aktionen, Treffer, ms und Heap in Bytes nach Auswertung.

Alle drei bleiben BLOCKED. Einzelwerte ohne vereinbartes Budget, ohne maximale Kombination von Views und Patches oder reale Browserzeiten. Auf Zielprofil mit Lastwiederholung und festgelegten Grenzen erneut messen.

```text
tree 1 1 4.37 0.61 0.55 644 79064
tree 50 1 4.63 2.30 0.76 10811 79064
tree 160 1 8.53 4.18 1.82 33873 79064
tree 1 10 1.15 0.46 0.34 3599 79064
tree 1 50 2.82 1.77 0.37 16839 79768
flow 1 1 0.90 12744256
flow 50 50 0.53 14496440
flow 250 250 1.59 16167752
flow 499 499 2.60 16286160
```

## hook.mjs

```js
import {registerHooks} from 'node:module'
import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
const dir='skills/nova/plugins/prism-design/tests/'
const map={'@kubeclaw/plugin-sdk':'skills/common/plugin-runtime/sdk/src/index.ts','@kubeclaw/prism-contracts-v1':'contracts/prism/v1/src/index.ts','@kubeclaw/prism-contracts-v1/baseline-archive':'contracts/prism/v1/src/baseline-archive.ts','@kubeclaw/plugin-foundation/observability/durable-records':'double.mjs'}
registerHooks({resolve(s,c,next){return next(map[s]?new URL(map[s],import.meta.url).href:s,c)}})

```

## trees2.mjs

```js
import assert from 'node:assert/strict'
import base from './contracts/prism/v1/fixtures/minimal-web.json' with {type:'json'}
import {validatePrism} from './contracts/prism/v1/src/index.ts'
import {applyOperation} from './skills/prism/domain/index.ts'
import {renderNode} from './skills/prism/renderer/index.ts'
import {evaluate} from './skills/prism/evaluation/index.ts'
const time=()=>performance.now(),ms=t=>(time()-t).toFixed(2)
for(let [width,depth] of [[1,1],[50,1],[160,1],[1,10],[1,50]]){
 let d=structuredClone(base),r=d.views.home.root
 let n={...structuredClone(r),id:'seed'}
 n.children=Array.from({length:width},(_,i)=>({...r.children[0],id:'h'+i}))
 for(let j=1;j<depth;j++)n={...n,id:'n'+j,children:[{...n,id:j===1?'sub':'s'+j}]}
 n.id='seed';r.children=[n]
 validatePrism('designDocument',d)
 const op=i=>({type:'node.duplicate',baseRevision:1,nodeId:'seed',newNodeId:'copy'+i})
 let t=time(),one=applyOperation(d,op(1)),two=applyOperation(one,{...op(2),baseRevision:2}),serial=ms(t)
 t=time();const batch=applyOperation(d,{type:'operation.batch',baseRevision:1,operations:[op(1),op(2)]}),group=ms(t)
 assert.deepEqual(two.views,batch.views)
 t=time();let out=renderNode(batch.views.home.root),elapsed=ms(t)
 assert.equal(out.split('Deployments').length-1,width*3)
 console.log('tree',width,depth,serial,group,elapsed,out.length,process.resourceUsage().maxRSS)
}
for(let n of [1,50,250,499]){
 let d=structuredClone(base),r=d.views.home.root
 for(let i=0;i<n;i++)r.children.push({type:'button',id:'b'+i,props:{label:'Test',variant:'primary',action:'open'}})
 let start={view:'home',state:'default'}
 d.flows.auth={title:'Sign in',goal:'Login',start,success:start,recovery:[start],transitions:Array.from({length:n},(_,i)=>({id:'t'+i,from:start,to:start,trigger:{actor:'system',action:'load'}}))}
 validatePrism('designDocument',d)
 let t=time(),result=evaluate(d),elapsed=ms(t)
 let count=result.findings.filter(x=>x.message.includes('not connected')).length
 assert.equal(count,n)
 console.log('flow',n,count,elapsed,process.memoryUsage().heapUsed)
}
```
