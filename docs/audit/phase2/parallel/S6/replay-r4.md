# S6 Runde 4 · Quellstand und Wiederholung

Alle Proben an D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`. Originalberichte und unabhängige Belege je Schlüssel in pins.json und results.csv. Nur temporäre Kopien, kein Deployment, keine Pipeline und keine externe Modellanfrage.

## R4-G1 · A21-P016/K06 · AC-A, S7 U10, S8 R2-I-P016

**Vorschlag FINDING.** Die geplante Auswahl weicht nach dem dokumentierten Staging vom publizierbaren Stand ab. Derselbe Defekt ist bereits über S3-A21-P003-F01, S2-A21-P110-F01 und S4-A21-P010-F01 erfasst. Kein zusätzlicher eigenständiger Produktfehler. Der echte Wiederanlauf einschliesslich Volumes bleibt offen. K02 wird dadurch nicht beantwortet.

GitHub-Compare von `aaee6ee9dd933af6833615fcd4f755d8909a7cf3` nach D ergibt 324 voraus, 0 zurück. Das historische selection.json wählt releases/gitops/prism-cpu-headroom-20261027. D wählt releases/gitops/runtime-52357462678-1. Das historische Bundle-Receipt ist an beiden Ständen Blob 8048cb74587d3f666a3242fc1897e9fc934a16ad. Geordnete Namen, Namespace und Helm-Releases der drei Gruppen entsprechen der D-Auswahl. Reihenfolge Buster, Prism, Nova. scripts/gitops-rollback.mjs 31–51 sieht bei vorhandenem code die Wiederherstellung von releases/runtime-code.json vor. Der Workflow .github/workflows/rollback-runtime.yaml übernimmt nur die acht folgenden Pfade.

**Soll** Für die neun ausgewählten Dateien stimmt der Git-Baum mit dem Ziel überein, einschliesslich des Code-Receipts. **Ist** Sieben statt acht geänderte Dateien, Bootstrap unverändert. Im ersten Baum verbleibt das D-Receipt. Mit zusätzlichem Staging exakt null Unterschiede. Die ergänzende synthetische Löschung bleibt beim ursprünglichen Staging ebenfalls im Index und verschwindet bei expliziter Übernahme.

Windows, Git 2.56.0.windows.4 und Node 24.24.0. Reproduktion in leerem temporären Ordner. test.json enthält [D,Ziel] als zwei Objekte mit Pfad als Schlüssel und unverändertem UTF-8-Text als Wert, jeweils die neun paths aus dem folgenden Skript. Inhalt via GitHub fetch_file am jeweiligen Commit. stage aus erstem git add des Workflows per /git add (.*)/ und Trennung an Leerzeichen. Beide OID-Vektoren stammen von GitHub. Als index.mjs mit node index.mjs starten.

```js
import {execFileSync} from 'node:child_process'
import fs from 'node:fs'
import {dirname} from 'node:path'
import assert from 'node:assert/strict'
const [d,t]=JSON.parse(fs.readFileSync('test.json'))
const code='releases/runtime-code.json', stage=["releases/runtime-images.json","releases/values/buster.yaml","releases/values/prism.yaml","releases/values/prism-agent.yaml","releases/values/nova.yaml","gitops/production/apps/applications.yaml","gitops/production/bootstrap.yaml","gitops/production/selection.json"]
const paths=[...stage,code]
const git=(...a)=>execFileSync('git',['-c','core.autocrlf=false',...a],{encoding:'utf8'}).trim()
const copy=input=>{for(const p of paths){fs.mkdirSync(dirname(p),{recursive:true});fs.writeFileSync(p,input[p])}}
git('init','-q')
copy(d);git('add','--',...paths)
const base=git('write-tree')
const ids=()=>paths.map(p=>git('rev-parse',':'+p))
const a=ids()
assert.deepEqual(a,["6dbf967f55354443f67155f9e95d3ea8a2b886a6","038f7124dfcaeeb75729f3c1ed224f384b792aee","4132b7babb290af712c92bf44f5c511fd13f6479","35c516b2e3388fba5953dc5a964e3d4af3670f17","c99265ec4a4fb0c437e3a459c372a19b6de2bd37","26cf0079c016c9f0cf54fdb5805b0a6f124adb3d","ca8335f2d7c5bc38e30026451d7a201e93c4ff61","b7c8be77913b9a956cb59be4248d4313e311a966","2275ef1d12998f85a3c1cd1be93965c7010d6f5f"])
copy(t);git('add','--',...stage)
function compare(){
 const tree=git('write-tree')
 const actual=ids()
 const mismatch=paths.filter((p,i)=>actual[i]!==["9810001dd03276e02763ddb125f7629a9fc77ed9","6c0402d3dd280de7f50c9943c306dcd75d59148d","31935077cc87a601c1d1538fcded7daf3187e87a","779542c3a5e0e7f7546803a9aded5e5fd9211bb6","1d7f8688a5d93dc7db7e757060f35121cb2faed4","6d460b6716046a6c65504a2683f4e3b246bd0794","ca8335f2d7c5bc38e30026451d7a201e93c4ff61","c71fdb355a531cb2320dd6ea86476f470fe4b1ed","b31ec80413377924265e0a26e8a2d4ab0805a57c"][i])
 console.log(tree,git('diff','--name-only',base,tree).split('\n').length,mismatch,JSON.parse(git('show',tree+':'+code)).commit)
 return mismatch
}
assert.deepEqual(compare(),[code])
git('add','--',code);assert.deepEqual(compare(),[])
fs.unlinkSync(code);git('add','--',...stage)
assert.equal(git('rev-parse',':'+code),"b31ec80413377924265e0a26e8a2d4ab0805a57c")
git('add','-u','--',code);assert.equal(git('ls-files','--',code),'')
console.log('delete: stale then absent')
```


```text
cf7c73659f0a7c18d2662b33e86e2a2f6e9af650 7 [ 'releases/runtime-code.json' ] fd3bc48db0e91b3c34ac3e7d0b79bd8572434131
9d60fd9978802b60822d73cfbf69ced92828fadf 8 [] 19e9d001f0fded09ece327d2566a9a814ca6e614
delete: stale then absent
```

Kein vollständiges Argo-Rendering. Der Baum enthält nur die neun relevanten Pfade. Der ausgelassene Codepfad ist unabhängig von der Generierung der drei GitOps-Dateien. Kein Reset auf einem echten Repository.

### R4-G2 · K06 der 21 historischen Bundles

Kontrollfrage für jeden Kandidaten aus S8 R2-Bundles.csv. Ist der Vergleichscommit Vorfahr von D und wählt gitops/production/selection.json dort das eigene Paketverzeichnis? GitHub compare_commits(base=Vergleichscommit, head=D) und fetch_file am Vergleichscommit, Vergleich von directory mit Pfad in der Zeile der Rolle buster. releases/runtime-code.json.commit jeweils gegen Code_Commit geprüft, 21/21 gleich. Nur bei P016 zugleich das richtige Auswahlverzeichnis. 19 abweichende Pfade, eine nicht bestätigte Auswahl. Darum keine Übertragung von G1 auf diese 20 K06. Benötigt werden die tatsächliche Auswahlrevision und ein isolierter Restore. Kein Beweis für nie erfolgte Nutzung.

| Paket | Vergleichscommit | Gelesene Auswahl | voraus/zurück |
|---|---|---|---|
| A21-P008 | 5cc23ad73571bcfba3018636c78221c1408681a7 | keine Datei bestätigt | 577/0 |
| A21-P012 | 76650cc6e6bb1f872f62755fa6f1a914b2f5cc89 | releases/gitops/buster-diagnosis-40578646470 | 305/0 |
| A21-P016 | aaee6ee9dd933af6833615fcd4f755d8909a7cf3 | releases/gitops/prism-cpu-headroom-20261027 | 324/0 |
| A21-P021 | 84d5f3aa831a3dcb638c3810e47226f25571748e | releases/gitops/runtime-35490677835-1 | 549/0 |
| A21-P026 | d98e7d6e79b9f8ddc3f268ea5867f97114879059 | releases/gitops/runtime-37900431391-1 | 533/0 |
| A21-P031 | 03deeba0083f1903c842824a49e091679c71276b | releases/gitops/runtime-37929589807-1 | 517/0 |
| A21-P036 | deea3c6cb25a3c7aa7800b9b3848854afdefbe45 | releases/gitops/buster-memory-24gi-20261020 | 495/0 |
| A21-P041 | 20401a707f06ceac1db5f47d03c0fa52b776d7ae | releases/gitops/runtime-39635601716-1 | 477/0 |
| A21-P046 | 5a1f7a5d8e3918e6168bb0d7496915505a2963ea | releases/gitops/runtime-40000895109-1 | 455/0 |
| A21-P051 | da447c3af788ee9b9039928f2331c836c881d8a2 | releases/gitops/runtime-40090120356-2 | 421/0 |
| A21-P056 | 713e426b2b4f73f9a022395ec4109bcd415fda38 | releases/gitops/runtime-40246516019-1 | 347/0 |
| A21-P061 | 94a84a78dd0d4978a3ab13312554f9832552abbd | releases/gitops/runtime-40477954636-1 | 316/0 |
| A21-P066 | 27bb33b9e5cbfa1bedbd9063135a8c552810dd72 | releases/gitops/runtime-41227505980-1 | 237/0 |
| A21-P071 | 761507fd67c69b8cba30419b26d604d120845c7c | releases/gitops/runtime-41247076588-1 | 209/0 |
| A21-P076 | 90aa6f070f43f15d5f944bb8736d468488a1fd7d | releases/gitops/runtime-42718613144-1 | 178/0 |
| A21-P081 | ecb2cd1b9a678ad8375238374804c393783d6a73 | releases/gitops/runtime-48307771365-1 | 137/0 |
| A21-P086 | cbd616666c479468af443471851f92bf6d6cf00b | releases/gitops/runtime-51848701801-1 | 87/0 |
| A21-P091 | 3389bdba3a60465d274c86a15750d1537812b61d | releases/gitops/runtime-51971008030-1 | 68/0 |
| A21-P096 | 74d0c057e928adf278c045519cc5db15552d4234 | releases/gitops/runtime-52173646860-1 | 40/0 |
| A21-P101 | e5a94926abfb133833699cbbbf63cff819f7bccb | releases/gitops/runtime-52257878486-1 | 25/0 |
| A21-P106 | c6d2b30380089d1fc2bdbf1550e83b4ee95b6359 | releases/gitops/runtime-52317419065-1 | 10/0 |

## R4-G3 · A21-P008/K10 · AC-E · getrennte S8-Korrektur

Ursprünglich PASS, daher kein neuer BLOCKED-Schlüssel. tests/verification/deployment/gitops-buster-scope.test.mjs:60–68 erwartet nach Löschung von source für beide Rollen eine Ablehnung. Die Fixture folgt dem aktuellen D-Receipt P123. Soll einer wirksamen Negativkontrolle ist eine tatsächlich geänderte Herkunft. Bei Nova ändert die Löschung gar nichts. Die Kontrolländerung des Commitwerts führt bei beiden Rollen zur Ablehnung. S8-Vorschlag FINDING am bestehenden F02 plausibel. Keine Änderung am Paketbericht.

Windows Node 24.24.0. node scope.mjs ab D-Kopie. In der ausgeführten Speicherkopie wurde nur das über GitHub gelesene receipt-Objekt als Literal eingesetzt. componentSource aus scripts/updates/runtime-components.mjs und sameCode/validateScope aus scripts/gitops-buster-scope.mjs unverändert isoliert. Kein vollständiger Renderer.

```js
import assert from 'node:assert/strict'
import {isDeepStrictEqual} from 'node:util'
import {readFileSync} from 'node:fs'
const before=JSON.parse(readFileSync('releases/gitops/runtime-52357462678-1/bundle.receipt')).receipt
export function componentSource(receipt, component, kind) {
  return (kind === 'image' ? receipt.imageSources?.[component] : receipt.bundles?.[component]?.source) ?? {
    commit: receipt.commit, sourceRunId: receipt.sourceRunId, sourceRunAttempt: receipt.sourceRunAttempt,
  };
}
function sameCode(before, after, role) {
  return before && after && isDeepStrictEqual({ ...before.bundles[role], source: componentSource(before, role, 'bundle') },
    { ...after.bundles[role], source: componentSource(after, role, 'bundle') });
}

function validateScope(before, after) {
  for (const name of Object.keys(before.images)) {
    if (['buster-gateway', 'buster-runtime', 'namespace-controller'].includes(name)) continue;
    if (after.images[name] !== before.images[name]
      || !isDeepStrictEqual(componentSource(after, name, 'image'), componentSource(before, name, 'image'))) {
      throw new Error(`GITOPS_BUSTER_SCOPE_IMAGE_CHANGED:${name}`);
    }
  }
  for (const role of ['nova', 'prism']) {
    if (!sameCode(before.code, after.code, role)) throw new Error(`GITOPS_BUSTER_SCOPE_CODE_CHANGED:${role}`);
  }
}
for(const role of ['nova','prism']){
 for(const mode of ['same','delete','explicit','changed']){
  const r=structuredClone(before)
  const a=r.code.bundles[role]
  if(mode==='delete') delete a.source
  if(mode==='explicit'||mode==='changed')a.source=structuredClone(componentSource(before.code,role,'bundle'))
  if(mode==='changed')a.source.commit='0'.repeat(40)
  let result='accepted'
  try{validateScope(before,r)}catch(e){result=e.message}
  console.log(role,mode,isDeepStrictEqual(before,r),result)
  assert.equal(result,mode==='changed'||mode==='delete'&&role==='prism'?'GITOPS_BUSTER_SCOPE_CODE_CHANGED:'+role:'accepted')
 }
}
```


```text
nova same true accepted
nova delete true accepted
nova explicit false accepted
nova changed false GITOPS_BUSTER_SCOPE_CODE_CHANGED:nova
prism same true accepted
prism delete false GITOPS_BUSTER_SCOPE_CODE_CHANGED:prism
prism explicit true accepted
prism changed false GITOPS_BUSTER_SCOPE_CODE_CHANGED:prism
```

