# S6 Runde 3 · Kosten der Vertragsprüfung

**Sechs K09 bleiben BLOCKED.** Die fachlichen Grenzentscheidungen entsprechen dem Soll. Ein freigegebenes Zielprofil mit Zeit- und Speicherbudget für parallele Aufträge fehlt. Für die frühere Implementierung gemessene Kosten sind keine Vorgaben für ein neues Repository.

**Quellen je Paket** [A03-P002](https://github.com/datrab/kubeclaw/blob/c07ec52bb9d44dfc4e02f73d7fa533d7ac9dac61/docs/audit/phase2/parallel/S3/A03-P002.md), [A03-P004](https://github.com/datrab/kubeclaw/blob/a8183abe03b0c1960d52b9fdff37e34b585cf47a/docs/audit/phase2/parallel/S2/A03-P004.md), [A03-P005](https://github.com/datrab/kubeclaw/blob/35172db571da0169b6f9589049a714d4d71be6e7/docs/audit/phase2/parallel/S1/A03-P005.md), [A03-P006](https://github.com/datrab/kubeclaw/blob/35172db571da0169b6f9589049a714d4d71be6e7/docs/audit/phase2/parallel/S1/A03-P006.md), [A03-P014](https://github.com/datrab/kubeclaw/blob/c07ec52bb9d44dfc4e02f73d7fa533d7ac9dac61/docs/audit/phase2/parallel/S3/A03-P014.md), [A03-P015](https://github.com/datrab/kubeclaw/blob/c07ec52bb9d44dfc4e02f73d7fa533d7ac9dac61/docs/audit/phase2/parallel/S3/A03-P015.md). AC-IDs in den Überschriften gelten für alle dort zugeordneten Kriterien.

**Aufbau** D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9` in eigener temporärer Teilkopie, Produktdateien über Git-Blob-IDs aus inventory.csv an 7c07daa1c9af1c3225fdb651c5def62c90726156 geprüft. Windows x64 10.0.26200, Intel Core Ultra 7 355, Node 24.24.0 mit direktem TS-Import statt NODE_BASE 26.15.0, lokaler S6-Cache mit Ajv 8.20.0 und ajv-formats 3.0.1 wie Runde 2. Keine Neuinstallation oder Prüfung der Paketbeschaffung. Je Messung ein neuer Prozess. Zeiten in ms um den ersten Aufruf nach Import und Eingabeaufbau. maxRSS in KiB ist der bisherige Prozesshöchststand einschliesslich Vorbereitung, kein isolierter Speicherzuwachs des Prüfers.

## R3-C01 · A03-P004/K09

AC1 wiederholt, 6/6 Tests positiv. Für `createDeliveryManifestV3` maximal 128 Module und jeweils höchstens 8388608 Bytes als Summe der Referenzgrössen und als vollständige Serialisierung mit Digest. Soll bei Überschreitung jeweils DELIVERY_MANIFEST_INVALID. Die anderen Schranken bleiben je Gegenprobe eingehalten. Alle 15 Entscheidungen stimmen. Die Messung umfasst die Ablehnung nach Serialisierung. Der Aufbau einschliesslich Vorabserialisierung trägt zum beobachteten Spitzenwert bei. Keine Aussage über Kosten des Abrufs referenzierter Daten.

```text
Module Modus Referenzsumme Endbytes Ist ms maxRSS
127 bare 385 411202 accepted 78.45 105384
128 bare 388 414416 accepted 82.57 105568
129 bare 391 417630 DELIVERY_MANIFEST_INVALID 5.90 93068
127 refs 8388607 411208 accepted 77.49 105516
127 refs 8388608 411208 accepted 84.11 105784
127 refs 8388609 411208 DELIVERY_MANIFEST_INVALID 37.26 98632
127 end 385 8388607 accepted 406.20 289132
127 end 385 8388608 accepted 408.27 290984
127 end 385 8388609 DELIVERY_MANIFEST_INVALID 223.10 264848
128 refs 8388607 414422 accepted 81.92 105272
128 refs 8388608 414422 accepted 79.89 105484
128 refs 8388609 414422 DELIVERY_MANIFEST_INVALID 38.82 98976
128 end 388 8388607 accepted 405.22 309768
128 end 388 8388608 accepted 401.19 307212
128 end 388 8388609 DELIVERY_MANIFEST_INVALID 221.91 253728
```

Eine verworfene Vorprobe änderte den zweimal referenzierten ersten Eintrag. Für die Tabelle wurde ausschliesslich der einmal verwendete zweite Eintrag verändert und der genaue Zielwert vor jeder Messung geprüft.

## R3-C02 · A03-P005/K09 A03-P006/K09

AC36-D erweitert. Vollständigkeitsprüfung in TS mit lauter fehlenden Pflicht-IDs und passender Erklärung je ID. Soll true, bei letzter Zuordnung zu `other` false. Die 8 Ergebnisse stimmen. Der Lauf bei 10000 IDs belegt die Einzelfunktion bis zum angefragten Umfang. Go-Leser aus P005 hier nicht ausgeführt. Keine Laufzeitgarantie aus einer Stichprobe.

```text
IDs Fall Ist ms maxRSS
100 good true 20.96 82392
100 bad false 19.80 82656
1000 good true 31.89 83680
1000 bad false 31.96 83516
3000 good true 87.00 83700
3000 bad false 89.13 84112
10000 good true 749.77 92412
10000 bad false 754.49 91796
```

## R3-C03 · A03-P002/K09 A03-P014/K09 A03-P015/K09

AC-002-V und AC-DT-Prism ergänzt. Originaltest meldet `Prism v1 contract fixtures passed`. Je Fall 20 neue Prozesse, 260 Aufrufe des Messskripts. Median aus Rang 10 und 11, p95 Rang 19, zweite Zeitspalte vom Start bis Prozessende einschliesslich Import, Eingabe, Ausgabe und Assertions. Frischer Prozess bei möglichem Dateicache. RSS ist je Zeile das Maximum aller 20 Prozesse. Keine Parallelmessung.

- P002 · Alle 19 generierten Funktionen sollen sowohl das leere Objekt als auch 1000 unbekannte Felder ablehnen. OK bedeutet hier 19 Ablehnungen, Zusatzwerte zeigen Anzahl Funktionen, Minimum, Maximum und Summe der Fehler im letzten Durchgang. 24100 Fehler vor einer etwaigen Kürzung durch Aufrufer. Zeit enthält Assertions und Fehlerzählung. Kein Positivkorpus für alle 19 in dieser Serie.
- P014 · Direkte Komplexitätsprüfung von verschachtelten Arrays mit null und von ASCII-Strings einschliesslich der zwei JSON-Anführungszeichen. Soll bis Tiefe 256 bzw. 32 MiB einschliesslich OK, darüber spezifischer Fehler. Alle Grenzen bestätigt. Keine Parsingkosten oder Messung der Millionengrenzen.
- P015 · Öffentliches validatePrism mit unverändertem minimal-web.json sowie 128 Heading-Kindern und 1, 100, 1000 zusätzlichen Zuständen mit Patch auf dieselbe Wurzel. Soll gültig, beim letzten Patch auf absent Diagnose missing patch target. Bestätigt. Wiederholte Arbeit am Teilbaum ist messbar. Keine Obergrenze für andere Baumformen oder komplexere Patches.

```text
Fall N Ist [Fehlerstatistik] Aufruf-Median/p95 Prozess-Median/p95 maxRSS
normal 0 OK 3.46/4.16 135.06/143.69 72972
errors 0 OK 19/2/26/100 4.52/4.95 136.04/145.98 72852
errors 1000 OK 19/1002/6026/24100 10.63/11.35 146.59/158.78 76260
depth 255 OK 0.47/0.51 133.66/147.67 73836
depth 256 OK 0.48/0.50 137.48/148.16 73884
depth 257 JSON_DEPTH_EXCEEDED 0.51/0.65 141.77/149.82 73904
bytes 33554431 OK 55.98/56.76 193.94/208.49 169680
bytes 33554432 OK 55.56/56.68 191.90/199.59 169596
bytes 33554433 JSON_BYTES_EXCEEDED 37.13/39.89 174.75/186.26 169604
patch 1 OK 6.27/7.05 138.75/154.76 75340
patch 100 OK 18.21/19.10 154.80/160.18 76800
patch 1000 OK 97.23/99.55 234.98/247.42 78284
wrong 1000 missing patch target 98.02/101.17 235.75/242.46 78300
```

## Reproduktion

In der isolierten D-Kopie die Blöcke als Dateien im Stamm ablegen. Benötigt werden contracts/{delivery-manifest/v3,pipeline-test-gate/v1,pipeline-observability/v1,prism/v1}, skills/common/plugin-runtime/sdk und die genannten Node-Abhängigkeiten. Der Import-Hook löst Workspace-Exporte aus D auf. Für C01 die ersten 51 Zeilen des unveränderten Originaltests als Fixture vor den Zusatzcode setzen.

```powershell
node --import ./link.mjs --test contracts/delivery-manifest/v3/tests/contract.test.mts
$prefix = Get-Content contracts/delivery-manifest/v3/tests/contract.test.mts | Select-Object -First 51
($prefix + (Get-Content tail.mts)) | Set-Content contracts/delivery-manifest/v3/tests/r3b.mts -Encoding utf8
foreach($n in 127,128,129){node --import ./link.mjs contracts/delivery-manifest/v3/tests/r3b.mts $n 0 bare}
foreach($n in 127,128){foreach($m in 'refs','end'){foreach($d in -1,0,1){node --import ./link.mjs contracts/delivery-manifest/v3/tests/r3b.mts $n $d $m}}}
foreach($n in 100,1000,3000,10000){foreach($m in 'good','bad'){node cost.mjs $n $m}}
node contracts/prism/v1/tests/contracts.test.mts
node series.mjs
```

### link.mjs

```js
import fs from 'node:fs';import path from 'node:path';import {registerHooks} from 'node:module';import {pathToFileURL,fileURLToPath} from 'node:url'
const root=fileURLToPath(new URL('.',import.meta.url)); const entries=new Map()
for(const f of fs.globSync(['skills/**/package.json','contracts/**/package.json'],{cwd:root})){
 const dir=path.dirname(path.resolve(root,f)), p=JSON.parse(fs.readFileSync(path.join(dir,'package.json')));
 if(!p.name?.startsWith('@kubeclaw/'))continue
 const ex=typeof p.exports==='string'?{'.':p.exports}:p.exports??{}
 for(let [sub,val] of Object.entries(ex)){if(typeof val!=='string')val=val.import??val.default; if(val)entries.set(p.name+sub.slice(1),pathToFileURL(path.resolve(dir,val)).href)}
 if(process.argv[1]===fileURLToPath(import.meta.url)){const to=path.join(root,'node_modules',p.name);fs.cpSync(dir,to,{recursive:true})}
}
registerHooks({resolve(s,c,n){for(const [k,v] of entries)if(k.endsWith('*')&&s.startsWith(k.slice(0,-1)))return n(v.replace('*',s.slice(k.length-1)),c);return n(entries.get(s)??s,c)}})
```

### tail.mts

```js
const n=Number(process.argv[2]), delta=Number(process.argv[3]),d:any=unsigned(),mode=process.argv[4]
const refs=d.evidence.slice(3)
for(let j=1;j<n;j++){
 const id='x'+String(j).padStart(3,'0')
 const x=unsigned().modules[0];x.sourceStageId+=id;x.testStageId+=id;x.expectedCoverage.modules[0].moduleId+=id;x.expectedCoverage.requiredChecks[0].requirementRefs[0].moduleId+=id
 x.expectedCoverage.kind='module';x.moduleId='module'+id
 x.expectedCoverage.modules[0].ownedPaths=['src'+id]
 d.modules.push(x)
 refs.unshift(ref(x.sourceStageId,'kubeclaw.implementation-agent','implementation:'+id),ref(x.testStageId,'kubeclaw.buster-quality-gate',id+':decision:1'),ref(x.testStageId,'kubeclaw.buster-quality-gate',id+':quality:1'))
}
d.evidence=[...d.evidence.slice(0,3),...d.modules.slice(1).flatMap((x:any,i:number)=>refs.slice((n-i-2)*3,(n-i-1)*3)),...refs.slice(-4)]
const paths=d.modules[0].expectedCoverage.modules[0].ownedPaths
function sync(){
 d.final.expectedCoverage.modules=d.modules.map((x:any)=>x.expectedCoverage.modules[0])
 d.final.expectedCoverage.requiredChecks[0].requirementRefs=d.final.expectedCoverage.modules.map((x:any)=>({moduleId:x.moduleId,requirementId:'REQ-1'}))
 for(const x of [...d.modules,d.final]){
 const {policyDigest,...u}=x.expectedCoverage;x.expectedCoverage.policyDigest=gateCoverageDigest(u)
 x.coverage=result(x.expectedCoverage,x.testStageId)
 }}
sync()
const size=()=>Buffer.byteLength(portableJson({...d,digest:hash('0')}))
if(mode==='refs')d.evidence[1].sizeBytes=8388608+delta-d.evidence.length+1
if(mode==='end'){
 let add=Math.floor((8388608+delta-size())/4)
 while(add>10){const len=Math.min(4096,add-3);paths.push(String(paths.length).padStart(5,'0')+'x'.repeat(len-5));add-=len+3}
 paths[0]+='z'.repeat(add)
 sync()
 d.evidence[1].artifactId+='z'.repeat(8388608+delta-size())
}
const bytes=size(),sum=d.evidence.reduce((a,b)=>a+b.sizeBytes,0)
if(mode==='refs')assert.equal(sum,8388608+delta)
if(mode==='end')assert.equal(bytes,8388608+delta)
const t=performance.now()
let msg='accepted'
try{createDeliveryManifestV3(d)}catch(e){msg=e.message}
console.log(n,mode,sum,bytes,msg,(performance.now()-t).toFixed(2),process.resourceUsage().maxRSS)
assert.equal(msg,n>128||bytes>8388608||sum>8388608?'DELIVERY_MANIFEST_INVALID':'accepted')
```

### cost.mjs

```js
import {checkPipelineObservabilityContract as check} from './contracts/pipeline-observability/v1/src/index.ts'
import fs from 'node:fs'
const {producer}=JSON.parse(fs.readFileSync('contracts/pipeline-observability/v1/fixtures/producer-record.json'))
const ids=Array.from({length:+process.argv[2]},(_,i)=>'a'+i)
const v={schemaVersion:'observability-completeness.v1',pipelineRunId:'run:1',state:'partial',requiredClosureIds:ids,admittedClosureIds:[],missingClosureIds:ids,missingRanges:[],unresolvedItems:ids.map(id=>({itemId:id,kind:'missing-closure',producer,subjectId:id,reasonCode:'absent'})),evaluatedAt:'2026-08-09T12:03:00Z'}
v.unresolvedItems.at(-1).subjectId=process.argv[3]==='bad'?'other':ids.at(-1)
const t=performance.now(),r=check('observabilityCompleteness',v)
console.log(process.argv.slice(2).join(' '),r.ok,(performance.now()-t).toFixed(2),process.resourceUsage().maxRSS)
if (r.ok!==(process.argv[3]==='good'))throw Error('unexpected')
```

### pr.mjs

```js
import assert from 'node:assert/strict'
import * as V from './contracts/prism/v1/src/validators.generated.mjs'
import {validatePrism} from './contracts/prism/v1/src/index.ts'
import {assertPrismComplexity} from './contracts/prism/v1/src/complexity.ts'
import doc from './contracts/prism/v1/fixtures/minimal-web.json' with {type:'json'}
const [, ,mode,N]=process.argv,n=Number(N)
let want='OK',run=()=>validatePrism('designDocument',doc),details=''
if(mode==='errors'){
 const x=Object.fromEntries(Array.from({length:n},(_,i)=>['extra'+i,i]))
 run=()=>{const a=Object.values(V).map(f=>{assert.equal(f(x),false);return f.errors.length})
 assert.equal(a.length,19);details=[a.length,Math.min(...a),Math.max(...a),a.reduce((a,b)=>a+b)].join('/')}
}
if(mode==='depth'||mode==='bytes'){
 let x=mode==='bytes'?'z'.repeat(n-2):null
 if(mode==='depth')for(let i=0;i<n;i++)x=[x]
 run=()=>assertPrismComplexity(x,'r3')
 if(mode==='depth'&&n>256)want='JSON_DEPTH_EXCEEDED'
 if(mode==='bytes'&&n>33554432)want='JSON_BYTES_EXCEEDED'
}
if(mode==='patch'||mode==='wrong'){
 const v=doc.views.home
 v.root.children=Array.from({length:128},(_,i)=>({...structuredClone(v.root.children[0]),id:'h'+i}))
 for(let i=0;i<n;i++)v.states['s'+i]={patches:{'home-root':{gap:i%16}}}
 if(mode==='wrong'){v.states['s'+(n-1)].patches={absent:{gap:1}};want='missing patch target'}
}
const t=performance.now()
let got='OK'
try{run()}catch(e){got=e.code??(e.message.includes('missing patch target')?'missing patch target':e.message)}
console.log(mode,n,got,(performance.now()-t).toFixed(2),process.resourceUsage().maxRSS,details)
assert.equal(got,want)
```

### series.mjs

```js
import {execFileSync} from 'node:child_process'
for(const [m,ns] of Object.entries({normal:[0],errors:[0,1000],depth:[255,256,257],bytes:[33554431,33554432,33554433],patch:[1,100,1000],wrong:[1000]}))for(const n of ns){
 const a=[],b=[],c=[];let last
 for(let i=0;i<20;i++){
 const t=performance.now(),s=execFileSync(process.execPath,['pr.mjs',m,n],{encoding:'utf8'}).trim()
 c.push(performance.now()-t)
 const [,v,d,r,y]=s.match(/^(.+) (\d+\.\d+) (\d+)(.*)$/)
 a.push(+d);b.push(+r);last=v+y
 }
 const q=x=>{x.sort((a,b)=>a-b);return [(x[9]+x[10])/2,x[18]].map(v=>v.toFixed(2)).join('/')}
 console.log(last,q(a),q(c),Math.max(...b))
}
```
