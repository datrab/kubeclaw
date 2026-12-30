# Grenzen der lokalen Builds

D und Belege in pins.json und blocked.csv. Windows, Node 24.24.0. Alle Befehle aus einer temporären D-Kopie. Keine Build-Artefakte oder Produktänderungen im Audit.

## A20-P006 K10 · AC2006-D / S6-H1 · BLOCKED

Mit Git 2.56.0.windows.4, js-yaml 4.1.1 aus measurements.md und yaml-hook.mjs. Node weicht vom früheren Lauf 26.15.0 ab. Nach Ergänzung von retained-baseline.mjs und weiteren Bibliotheken aus scripts/updates auf D:

```powershell
$env:TEMP=$PWD.Path; $env:TMP=$PWD.Path; node --import ./yaml-hook.mjs --test --test-concurrency=1 tests/verification/deployment/worker-trust-readiness.test.mjs tests/verification/deployment/buster-configuration-scope.test.mjs 2>&1
```

```js
import {registerHooks} from 'node:module';registerHooks({resolve(s,c,n){return n(s==='js-yaml'?new URL('./yaml.mjs',import.meta.url).href:s,c)}})
```

Soll gemeinsame Konfiguration von Buster-spezifischen Änderungen trennen und Readiness-Helfer beider Charts angleichen. Eingangsabgrenzung, vorzeitiges Guard-Ende, reale lokale Git-Snapshots und gemeinsamer Helfer bestätigt. 4/6 bestanden, 2/6 beim Start von Helm ENOENT. Keine Aussage über fünf Envoy-Verbraucher oder SPIFFE-Render. Frisch mit Helm 3.22.2, allen Registry- und Overlaytests und Go-Controller wiederholen. DNS-Sperre und alternative Manifestprüfung siehe measurements.md. Kein Chartfehler daraus abgeleitet.

## A03-P004 K09 · S6-M3 · BLOCKED

Ajv 8.20.0. Sechs unveränderte Bestandstests plus vier separate Prozesse mit je einem neuen Manifest. Aufbau aus der Funktion unsigned der Testdatei. 127/128 Module und vollständige Serialisierung einschliesslich Digest knapp auf beiden Seiten von 8 MiB. Soll Annahme unterhalb und Ablehnung oberhalb. Gemessen nur der Creator in ms, Prozessmaximum inklusive Testaufbau in KiB. Die Vorberechnung und Rundung des Füllers erklären die genauen Bytewerte. Keine künstliche Abnahmegrenze abgeleitet. Wiederholung unter vorgegebenem Jobbudget und identischen Cachebedingungen nötig.

```text
✔ creates, parses and reads the closed portable v3 identity (28.4896ms)
✔ creator rejects caller digest and no-trap inputs before property reflection (1.1418ms)
✔ v3 refuses version/tag/owner/evidence disagreements (3.5814ms)
✔ legacy reader retains untagged and portable-tagged v2 outer refs (0.2745ms)
✔ closed schema and runtime both reject non-JSON and overlong evidence media types (44.091ms)
✔ creator rejects when adding the digest makes the complete artifact exceed 8 MiB (259.6693ms)
ℹ tests 6
ℹ suites 0
ℹ pass 6
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 802.9658
127 8388606 accepted 421.21 263256
127 8388610 DELIVERY_MANIFEST_INVALID 228.69 234052
128 8388604 accepted 418.85 279800
128 8388612 DELIVERY_MANIFEST_INVALID 224.57 232840
```

### Reproduktion in PowerShell

```powershell
$p='contracts/delivery-manifest/v3/tests'; node -e "let f=require('fs'),p='$p/';f.writeFileSync(p+'bench.mts',f.readFileSync(p+'contract.test.mts','utf8').split('test('+String.fromCharCode(39)+'creates')[0]+f.readFileSync('tail2.txt'))"; node --import ./dh3.mjs --test "$p/contract.test.mts"; foreach($n in 127,128){foreach($d in -1,4){node --import ./dh3.mjs "$p/bench.mts" $n $d}}
```

### dh3.mjs

```js
import {registerHooks} from 'node:module'
import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
const dir='skills/nova/plugins/prism-design/tests/'
const map={'@kubeclaw/pipeline-observability-contract/canonical-json':'contracts/pipeline-observability/v1/src/canonical-json.ts','@kubeclaw/pipeline-observability-contract':'contracts/pipeline-observability/v1/src/index.ts','@kubeclaw/pipeline-test-gate-contract':'contracts/pipeline-test-gate/v1/src/index.ts','@kubeclaw/plugin-sdk':'skills/common/plugin-runtime/sdk/src/index.ts','@kubeclaw/prism-contracts-v1':'contracts/prism/v1/src/index.ts','@kubeclaw/prism-contracts-v1/baseline-archive':'contracts/prism/v1/src/baseline-archive.ts','@kubeclaw/plugin-foundation/observability/durable-records':'double.mjs'}
registerHooks({resolve(s,c,next){return next(map[s]?new URL(map[s],import.meta.url).href:s,c)}})

```

### tail2.txt

```ts
const n=Number(process.argv[2]), delta=Number(process.argv[3]),d:any=unsigned()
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
let add=Math.floor((8388608+delta-size())/4)
while(add>10){const len=Math.min(4096,add-3);paths.push(String(paths.length).padStart(5,'0')+'x'.repeat(len-5));add-=len+3}
paths[0]+='z'.repeat(add)
sync()
const bytes=size(),t=performance.now()
let msg='accepted'
try{createDeliveryManifestV3(d)}catch(e){msg=e.message}
console.log(n,bytes,msg,(performance.now()-t).toFixed(2),process.resourceUsage().maxRSS)
assert.equal(msg,bytes>8388608?'DELIVERY_MANIFEST_INVALID':'accepted')
```
