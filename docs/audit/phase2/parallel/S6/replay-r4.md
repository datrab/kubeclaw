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


## R4-E · Gemeinsame Linux-Umgebung

Über namespace_overview und ops_agent_exec in agent-nova-5c56968fc4-vf5fz, Container kubeclaw. Je Aufruf maximal 27 s, 65536 Bytes Ausgabe, keine automatische Timeout-Wiederholung. Node 24.24.0 statt 26.15.0, Git 2.47.3, Ajv 8.20.0, ajv-formats 3.0.1, TypeScript 6.0.3. Direktes Laden von TS. Jeder nachfolgende Shellblock startet im selben isolierten Tempordner unter env -i mit PATH, HOME=$PWD/home, TMPDIR=$PWD/tmp, LANG=C.UTF-8 und nice -n 15. Installation unverändert. Vorbereitung

```sh
umask 077; d=$(mktemp -d /tmp/s6r4-XXXXXXXX);echo "$d"; cd "$d";mkdir src home tmp;node -v;git --version;curl -fsS --max-time 18 https://codeload.github.com/datrab/kubeclaw/tar.gz/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9 -o d.tgz;sha256sum d.tgz
```

SHA-256 d.tgz fe38d5c6c8fce43ac99465e6e97e08d1b9b8157cd475185338a4c6063c1a20c4 wie R3.

```sh
top=kubeclaw-ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9; tar -xzf d.tgz --strip-components=1 -C src "$top/skills" "$top/contracts" "$top/tests" "$top/package.json" "$top/tsconfig.base.json" "$top/scripts";cd src;mkdir -p node_modules/@kubeclaw; for n in ajv ajv-formats typescript js-yaml;do ln -s /opt/kubeclaw-tools/node_modules/$n node_modules/$n;done
node --input-type=commonjs <<'EOF'
let fs=require('fs'),path=require('path')
for(let p of fs.globSync(['skills/**/package.json','contracts/**/package.json'])){
 let n=JSON.parse(fs.readFileSync(p)).name
 if(n?.startsWith('@kubeclaw/')&&!fs.existsSync('node_modules/'+n))
 fs.symlinkSync(path.resolve(path.dirname(p)),'node_modules/'+n)
}
for(let n of ['ajv','ajv-formats','typescript'])console.log(n,require('./node_modules/'+n+'/package.json').version)
EOF
find skills -iname '*effect*journal*';grep -rl 'FileEffectJournal' tests/verification |head; node --test tests/verification/reliability/review-report-storage-boundary.test.mjs >../out 2>&1 || :;head -c 450 ../out
```

Originaltest 1/1 einschliesslich Gegenfällen zu Getter und Besitzer. Git-Blob-IDs aus git hash-object für review-report-flow.ts, buster-quality-gate/src/stage.ts, lint/src/stage.ts, effects/journal.ts und effects/coordinator.ts in Reihenfolge

```text
skills/nova/core/execution/adapter-startup.ts:112:        return await this.#options.invocationContext.run({ adapterId, phase, signal, request, confidential: invocation.confidential === true, attempt: request.attempt, executionKey: request.idempotencyKey },
skills/nova/core/execution/adapter-startup.ts:120:        const result = await this.#options.invocationContext.run({ adapterId, phase, signal: lifecycle.signal, request, confidential: false, attempt: request.attempt, executionKey: request.idempotencyKey },
skills/nova/core/execution/adapters.ts:52:  async invoke(capability: string, attempt: AttemptIdentity, idempotencyKey: string, request: CapabilityInvocation, signal: AbortSignal, deliveryId?: string): Promise<Readonly<Record<string, unknown>>> {
skills/nova/core/execution/engine-admin.ts:58:    const prior = decisions.records().find(({ entry }) => entry.decisionId === this.#decision.decisionId || entry.idempotencyKey === this.#decision.idempotencyKey)?.entry;
skills/nova/core/execution/engine-run.ts:111:    const duplicate = records.find(({ entry }) => entry.idempotencyKey === signal.idempotencyKey)?.entry;
skills/nova/core/effects/coordinator.ts
skills/nova/core/execution/adapters.ts
skills/nova/core/execution/engine-runtime.ts
skills/nova/core/src/index.ts
lint.execute
artifacts.write
test.plan.execute
artifacts.write
runtime.dispatch
artifacts.write
test.plan.execute
artifacts.write
runtime.dispatch
artifacts.write
351f962a53e840429759f3e3bb51f3ee4028b0ec
18d523c5b080d4ce0aeb2f604ef9d7fbb7753486
f289382a58e7490a00f38557d764af77e8c74c0a
c17cbe961426e5fd87facb492b20d867c2eb9473
687cca4537209dd1c0cbb5f9ed1b66e7d3f1b630
```

**Aussagegrenze für alle drei Fälle.** Echte getrennte Node-Prozesse, FileEffectJournal, EffectCoordinator, Dateispeicher und Original-Fachfunktionen. Der Versuch, die stabile Nummerierung der Idempotenzschlüssel, die Sperren im Speicher, Adapteridentität und die externen Ergebnisse sind Testvorgaben. Kein Beleg für die Vergabe durch den Scheduler, isolierte Dienste, fremde Rollen, Wiederaufnahme auf einem anderen Host, neue Versuchs-IDs oder tatsächliche Modellkosten. Kein Aufruf einer echten Pipeline. Die hier vorgeschlagenen PASS beziehen sich ausschliesslich auf die explizite Unterbrechung und Wiederaufnahme desselben Versuchs im Originalbericht.

### R4-E1 · A11-P012/K06 · AC11-C

Soll nach Quittierung des Bundles und Prozessende vor dem Bericht bei gleicher Attempt-ID ein einziges Bundle und genau ein zugehöriger Bericht. Der Aufrufer zählt die tatsächlichen Adapterwirkungen getrennt von den Kontextaufrufen. Vollständige Objektgleichheit beider gespeicherter Inhalte und Digests bei zwei Wiederöffnungen, genau zwei abgeschlossene Journaleinträge und genau zwei gemessene Adapteraufrufe mit übereinstimmenden Effekt-IDs. Veränderte Nutzlast bei gleicher Identität muss scheitern.

Der erste Block enthält zur Nachvollziehbarkeit den verworfenen Aufbau. Unvollständige Policy ergab REVIEW_POLICY_OWNER_MODE_MISMATCH vor der ersten Wirkung, Exit 1. Der zweite Block stellt über eine eigene Fixture-Kopie die aufgelöste Originalpolicy, Findings und Governor bereit. Keine Änderung der Fachfunktion.

```sh
cd src
cat >verify.mjs <<'EOF'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {activate} from './skills/common/plugins/artifact-store/src/adapter.ts'
import {FileEffectJournal} from './skills/nova/core/effects/journal.ts'
import {MemoryResourceLockManager,EffectCoordinator} from './skills/nova/core/effects/coordinator.ts'
import {persistReviewOutcome} from './skills/nova/plugins/review/src/review-report-flow.ts'
import {reportFixture} from './tests/verification/reliability/review-report-locale-fixture.mjs'
import {gateCoverageDigest} from '@kubeclaw/pipeline-test-gate-contract'
import {sha256Text,PORTABLE_JSON_ENCODING} from '@kubeclaw/plugin-sdk'
 function coverage(kind){const value={schemaVersion:'gate-coverage.v1',projectId:'app',kind,baseRevision:'1'.repeat(40),
  modules:[{moduleId:'app',ownedPaths:['src'],requirements:[{id:'works',statement:'Application works.'}]}],integrationRequirements:[],requiredChecks:[{checkId:'works',requirementRefs:[{moduleId:'app',requirementId:'works'}],nodeIds:['unit']}]};
  return {...value,policyDigest:gateCoverageDigest(value)};
 }
const mode=process.argv[2]
const {value,snapshot}=reportFixture(coverage('cumulative'))
const attempt={runId:'run:report-hex',stageId:'review',attemptId:'attempt-hex',attemptNumber:1}
const a=activate({config:{artifactRoot:process.cwd()+'/cas'}});await a.ready()
const j=new FileEffectJournal('effects.log'), c=new EffectCoordinator(j,undefined,undefined,new MemoryResourceLockManager())
const owner={pluginId:'kubeclaw.artifact-store',packageVersion:'1.0.0'}
const sink={invoke:x=>{fs.appendFileSync('calls',x.request.effectId+'\n');return a.invoke(x)}}
let seq=0
const context={contract:{lease:{attempt}},invoke:async(capability,q)=>{
 const idempotencyKey='r4:'+ ++seq
 if(mode==='conflict'&&seq===2)q={...q,payload:{...q.payload,changed:true}}
 const r=await c.invoke(sink,owner,{capability,...q,attempt,idempotencyKey},new AbortController().signal)
 assert.equal(r.status,'completed',JSON.stringify(r.error))
 if(mode==='cut'&&seq===1){console.log('cut',r.effectId);process.exit(43)}
 return r.result
}}
const args={snapshot,context,policy:{digest:snapshot.bundle.policyDigest},parsed:{ok:false,error:'not needed'},semantic:{findings:Object.values(value.items)},governor:value.governor,reportArtifactEncoding:PORTABLE_JSON_ENCODING,result:{schemaVersion:'stage-result.v2',outcome:'passed',reason:{code:'fixture',message:'Typed report fixture.'},artifacts:[]}}
const result=await persistReviewOutcome(args)
console.log(mode,result.outcome,result.reason?.message?.slice(0,210),seq)
if(mode==='conflict'){
 assert.match(result.reason.message,/EFFECT_IDEMPOTENCY_CONFLICT/)
}else{
 assert.equal(result.outcome,'passed')
 assert.equal(result.artifacts.length,2)
 for(const [i,r] of result.artifacts.entries()){
 const got=await a.invoke({confidential:true,signal:new AbortController().signal,request:{attempt,capability:'artifacts.read',idempotencyKey:'read'+i,operation:'get_json_bytes',resource:{type:'artifact.object',canonicalId:r.artifactId},payload:{reference:r,namespace:r.namespace,digest:r.digest}}})
 assert.equal(sha256Text(got.jsonBytes),r.digest)
 assert.deepEqual(got.value,i===0?snapshot.bundle:value)
 console.log(r.digest)
 }
}
let entries=await j.recoveryEntries()
assert.equal(entries.length,2);assert(entries.every(e=>e.receiptStatus==='completed'))
assert.deepEqual(fs.readFileSync('calls','utf8').trim().split('\n'),entries.map(e=>e.request.effectId))
await a.shutdown()
EOF
node verify.mjs cut >../vr 2>&1 || echo $?;head -c 460 ../vr
```


```sh
cd src
sed -e 's/return {value,snapshot};/return {value,snapshot,policy,findings,governor:makeReviewGovernor(snapshot.bundle.revisions.changedManifestDigest,"within_scope",policy.digest)};/' tests/verification/reliability/review-report-locale-fixture.mjs > tests/verification/reliability/r4.mjs
sed -i "s/review-report-locale-fixture.mjs/r4.mjs/;s/{value,snapshot}=reportFixture/{value,snapshot,policy,findings,governor}=reportFixture/;s/policy:{digest:snapshot.bundle.policyDigest}/policy/;s/findings:Object.values(value.items)/findings/;s/governor:value.governor/governor/" verify.mjs
for m in cut resume replay conflict;do rc=0;node verify.mjs "$m" >../v$m 2>&1 || rc=$?;echo $rc;head -c 375 ../v$m;if [ "$m" = cut ];then test "$rc" = 43;else test "$rc" = 0;fi;done
```


```text
43
cut effect:json-utf16-v1:d3b499af792660ea0ba12936fe51c06fd8e7ac9d85439e90b352167b63ed1824
0
resume passed Typed report fixture. 2
sha256:c6eb2bc4ef65fcdf6256576dd7c713963252229e711f8acfd61aea66155e82f8
sha256:29478acc16a250f8764054438e01431d3f0291e2bf7a666f24483975579b151e
0
replay passed Typed report fixture. 2
sha256:c6eb2bc4ef65fcdf6256576dd7c713963252229e711f8acfd61aea66155e82f8
sha256:29478acc16a250f8764054438e01431d3f0291e2bf7a666f24483975579b151e
0
conflict blocked Required review report persistence failed: EFFECT_IDEMPOTENCY_CONFLICT:r4:2 2
```

Vorschlag PASS. Die beiden Writes sind weiterhin keine gemeinsame Transaktion. Bei fehlender Wiederaufnahme ist ein Zwischenstand möglich.

### R4-E2 · A12-P012/K06 · AC12-B
### R4-E3 · A14-P009/K06 · C/D

Für das Gate sollen nach einer Unterbrechung nach dem ersten Write und in einem separaten Versuch nach der simulierten Bewertung vor der Quittierung dieselbe Entscheidung und dieselbe Bewertung zurückkommen. Ohne erkennbare Quittung darf kein neuer Dispatch erfolgen. Beim Lint soll nach put_json und vor Rückkehr zur Stage genau eine lesbare Referenz auf den Bericht bestehen. Die Test-Fixture enthält einen blockierenden Lint-Treffer, die erwartete Entscheidung ist request_fix.

Der erste Übertragungsversuch des vollständigen Skripts ergab INVALID_ARGUMENT. Abwesenheit von g.mjs vor getrennter Übertragung geprüft. Die beiden folgenden Blöcke gemeinsam als eine Datei oder an der Stelle vor const run mit neuem Heredoc weiterführen.

```sh
cd src
f=skills/nova/plugins/lint/tests
sed '/^function hostile/,$d' "$f/report-contract.test.mjs" >"$f/r4.mjs";echo 'export {report}' >>"$f/r4.mjs"
cat >g.mjs <<'EOF'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {activate} from './skills/common/plugins/artifact-store/src/adapter.ts'
import {FileEffectJournal} from './skills/nova/core/effects/journal.ts'
import {MemoryResourceLockManager,EffectCoordinator} from './skills/nova/core/effects/coordinator.ts'
import {execute} from './skills/nova/plugins/buster-quality-gate/src/stage.ts'
import {remotePlanDigest} from './contracts/pipeline-test-gate/v1/src/digest.ts'
import {executeFull} from './skills/nova/plugins/lint/src/stage.ts'
import {report} from './skills/nova/plugins/lint/tests/r4.mjs'
import {sha256Text} from '@kubeclaw/plugin-sdk'
const [group,mode]=process.argv.slice(2),lint=group==='lint'
const attempt={runId:'r',stageId:group,attemptId:'try1',attemptNumber:1}
const a=activate({config:{artifactRoot:process.cwd()+'/'+group+'cas'}});await a.ready()
const j=new FileEffectJournal(group+'.log'),c=new EffectCoordinator(j,undefined,undefined,new MemoryResourceLockManager())
const d={schemaVersion:'test-gate-decision.v1',jobId:'j',planId:'p',runId:'r',state:'passed',nodes:[{nodeId:'n',kind:'test',mode:'blocking',effect:'passed',reason:'fixture'}],reviews:[],resultDigest:'sha256:'+'0'.repeat(64)}
let seq=0
const context={contract:{config:{agent:'a',policyPath:'p',policyProject:'fixture'},lease:{attempt}},invoke:async(capability,q)=>{
 const sink={invoke:async x=>{
 x.fence.assertCurrent()
 fs.appendFileSync(group+'.calls',capability+'\n')
 if(capability==='artifacts.write')return a.invoke(x)
 if(capability==='test.plan.execute')return {...d,decisionDigest:remotePlanDigest(d)}
 if(capability==='lint.execute')return {report:report()}
 assert.equal(capability,'runtime.dispatch')
 const result={result:{outcome:'passed',failureClass:'none',summary:'fixture',findings:[]}}
 fs.writeFileSync(group+'.ack',JSON.stringify({key:x.request.effectId,result}))
 if(mode==='lost')process.exit(42)
 return result
 },receipt:async req=>{
 if(mode==='missing')return undefined
 const ack=JSON.parse(fs.readFileSync(group+'.ack'))
 assert.equal(req.effectId,ack.key);return ack.result
 }}
 const r=await c.invoke(sink,{pluginId:'fixture',packageVersion:'1.0.0'},{...q,attempt,capability,idempotencyKey:group+':'+ ++seq},new AbortController().signal)
 assert.equal(r.status,'completed',JSON.stringify(r.error))
 if(mode==='cut'&&seq===2)process.exit(41)
 return r.result
}}
const run=()=>lint?executeFull({project:'fixture',workingDirectory:'.',changedFiles:['src/input.js']},context):execute({task:'T',gateId:'g',providerPlan:{repositoryRoot:'/repo',revision:'a'.repeat(40),plan:{planId:'p'}}},context)
if(mode==='missing'){await assert.rejects(run(),/EFFECT_RECOVERY_RECEIPT_MISSING/);console.log('missing blocked')}else{
const result=await run()
console.log(group,mode,result.outcome,result.artifacts.length)
assert.equal(result.outcome,lint?'request_fix':'passed')
assert.equal(result.artifacts.length,lint?1:2)
for(let r of result.artifacts){
 const got=await a.invoke({confidential:true,signal:new AbortController().signal,request:{attempt,capability:'artifacts.read',idempotencyKey:'read'+r.artifactId,operation:'get_json_bytes',resource:{type:'artifact.object',canonicalId:r.artifactId},payload:{reference:r,namespace:r.namespace,digest:r.digest}}})
 assert.equal(sha256Text(got.jsonBytes),r.digest)
 console.log(r.digest)
}
const calls=fs.readFileSync(group+'.calls','utf8').trim().split('\n')
assert.deepEqual(calls,lint?['lint.execute','artifacts.write']:['test.plan.execute','artifacts.write','runtime.dispatch','artifacts.write'])
const entries=await j.recoveryEntries()
assert.equal(entries.length,calls.length);assert(entries.every(e=>e.receiptStatus==='completed'))
}
await a.shutdown()
EOF
for pair in 'lint cut' 'lint resume' 'lint replay' 'gate cut' 'gate resume' 'gate replay' 'wire lost' 'wire missing' 'wire recover' 'wire replay'; do rc=0;node g.mjs $pair >../o 2>&1 || rc=$?;echo "$pair $rc";head -c 420 ../o;case "$pair" in *cut) test "$rc" = 41;; *lost) test "$rc" = 42;; *) test "$rc" = 0;;esac; done
```


```text
lint cut 41
lint resume 0
lint resume request_fix 1
sha256:e8dcd365ec3f04ea4e40bdb1a87e1ec7641b7d086c4a9168cbeca0b4e8eaa321
lint replay 0
lint replay request_fix 1
sha256:e8dcd365ec3f04ea4e40bdb1a87e1ec7641b7d086c4a9168cbeca0b4e8eaa321
gate cut 41
gate resume 0
gate resume passed 2
sha256:7e0edeac8394a11883d5335c84e1653115ce54cce3ffef67b7e663a60d2a5419
sha256:b15b0361f217add98766cf4e370d73a2081a88653e7fe1ca643e189f806657d5
gate replay 0
gate replay passed 2
sha256:7e0edeac8394a11883d5335c84e1653115ce54cce3ffef67b7e663a60d2a5419
sha256:b15b0361f217add98766cf4e370d73a2081a88653e7fe1ca643e189f806657d5
wire lost 42
wire missing 0
missing blocked
wire recover 0
wire recover passed 2
sha256:7e0edeac8394a11883d5335c84e1653115ce54cce3ffef67b7e663a60d2a5419
sha256:b15b0361f217add98766cf4e370d73a2081a88653e7fe1ca643e189f806657d5
wire replay 0
wire replay passed 2
sha256:7e0edeac8394a11883d5335c84e1653115ce54cce3ffef67b7e663a60d2a5419
sha256:b15b0361f217add98766cf4e370d73a2081a88653e7fe1ca643e189f806657d5
```

Beide Vorschläge PASS für die jeweilige Wiederanlauffrage. Durch Assertions nachgewiesen sind vollständige Journalquittungen und je Gate-Szenario genau test.plan.execute, artifacts.write, runtime.dispatch, artifacts.write. Pro Lint-Szenario genau lint.execute, artifacts.write. Referenzen mit Originaladapter geöffnet und Digest gegen die gelesenen Bytes verglichen. Testdispatch legt den synthetischen Bescheid vor Exit 42 ab. Der Lauf ohne sichtbare Quittung endet kontrolliert nach Prüfung auf EFFECT_RECOVERY_RECEIPT_MISSING. Bei vorhandener Quittung wird die Effekt-ID verglichen. Der Vergleich mit R4-L01/L03 zeigt, welche Garantie erst der persistente Koordinator liefert. Keine Entwarnung für die in A14-P009/K12 verlangte Disziplin- und Live-Suite oder für fehlende Pflichtwerkzeuge.

## R4-B · Buster mit echtem Linux-Prozessverhalten

Eigene temporäre Kopie wie R4-E auf agent-buster-7d9f5fd965-tqqbp (buster-v2-runtime), gleicher geprüfter SHA-256, Node 26.15.0 und Git 2.39.5. Nova erreichte beim Import der Buster-Engine fehlendes ws, dann @axe-core/playwright und lighthouse. Die Bereitstellung einzelner Lockpakete in der Nova-Kopie belegte keinen Start. Auf Buster lagen die Abhängigkeiten bereits vor. Das Skript verlinkt nur in der eigenen Kopie. lighthouse 13.8.0, chrome-launcher 1.2.3, playwright 1.66.0, @axe-core/playwright 4.14.1, ajv 8.20.0, ajv-formats 3.0.1, js-yaml 4.3.3, ws 8.23.2, pngjs 7.0.0, pixelmatch 8.0.0 und tiktoken 1.0.22. Wie in E je Block ab temporärem Elternverzeichnis.

### R4-B1 · A12-P002/K03,K09,K10 und Kontext zu A12-P001/K09

Soll AC04. Vollständiger Import mit Originalpaketen, Konfigurationsgegenfälle, lokale Bereitschaft und Stopp. Ohne tiktoken scheiterte der Erstimport aus runtime-dispatch. Danach mit dem vorhandenen Paket erfolgreich.

```sh
top=kubeclaw-ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9; tar -xzf d.tgz --strip-components=1 -C src "$top/skills" "$top/contracts" "$top/tests" "$top/package.json" "$top/tsconfig.base.json" "$top/scripts";cd src;mkdir -p node_modules/@kubeclaw node_modules/@axe-core; for n in ajv ajv-formats typescript js-yaml lighthouse chrome-launcher playwright playwright-core @axe-core/playwright ws pngjs pixelmatch yaml;do ln -s /app/node_modules/$n node_modules/$n;done
node --input-type=commonjs <<'EOF'
let fs=require('fs'),path=require('path')
for(let p of fs.globSync(['skills/**/package.json','contracts/**/package.json'])){
 let n=JSON.parse(fs.readFileSync(p)).name
 if(n?.startsWith('@kubeclaw/')&&!fs.existsSync('node_modules/'+n))
 fs.symlinkSync(path.resolve(path.dirname(p)),'node_modules/'+n)
}
for(let n of ['ajv','ajv-formats'])console.log(n,require('./node_modules/'+n+'/package.json').version)
EOF
rc=0;node tests/verification/contracts/check-pipeline-remote-runtime-config.mts >../rt 2>&1 || rc=$?;echo $rc;head -c 480 ../rt
```


```sh
cd src;ln -s /app/node_modules/tiktoken node_modules/tiktoken;rc=0;node tests/verification/contracts/check-pipeline-remote-runtime-config.mts >../rt 2>&1 || rc=$?;echo $rc;head -c 480 ../rt
```


```text
1.0.22
0
{"ok":true,"phase":"7-runtime-config","secrets":"token-and-local-ed25519","transport":"http-or-https"}
```

Das unveränderte Testprogramm startet und stoppt vier lokale Laufzeitvarianten. Für den CLI-Nachweis das Setup bis zur Basis-Konfiguration übernehmen. Keine externen Adapter aktiv. Nur eigene Prozesse auf Loopback. watch.mjs misst das bisherige Prozessmaximum und begrenzt die Fixture. Es ersetzt keine Importe und registriert keinen Signalhandler. Pro Prozess sind Modus, Exit, Signal, Sendeerfolg, Bereitschaft, Revisionsfehler, maxRSS KiB bei geordnetem Ende, ms bis zur Ausgabe und weitere ms bis zur Schliessung ausgewiesen. Beim Fehlerfall enthält die letzte Spalte die Gesamtdauer.

```sh
cd src
test -d /app/node_modules/tiktoken && echo cached || echo pinned
cat >watch.mjs <<'EOF'
import {writeSync} from 'node:fs'
setTimeout(()=>process.exit(89),6000).unref()
process.on('exit',()=>writeSync(2,'peak '+process.resourceUsage().maxRSS+'\n'))
if(process.env.EARLY==='yes')writeSync(1,'initializing\n')
EOF
sed '/^  const runtime = loadProductionBusterRemotePlanRuntime/,$d' tests/verification/contracts/check-pipeline-remote-runtime-config.mts >startup.mts
cat >>startup.mts <<'EOF'
 const {spawn}=await import('node:child_process')
 for(const mode of ['early','ready','repeat','invalid']){
   const start=performance.now()
   const p=spawn(process.execPath,['--import','./watch.mjs','skills/buster/engine/remote-plan-cli.ts','--config',busterConfig],{env:{...process.env,EARLY:mode==='early'?'yes':'no',KUBECLAW_BUILD_REVISION:mode==='invalid'?'bad':'ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9',[tokenName]:token,[sourcePublicKeyName]:sourceAttestationPublicKey}})
   let stdout='',stderr='',sent=false,at=0
   p.stdout.on('data',buf=>{
    stdout+=buf.toString()
    if(!sent&&stdout.includes('\n')){
      at=performance.now()
      try{sent=p.kill('SIGTERM')}catch(e){console.log(e.code)}
    }
   })
   p.stderr.on('data',buf=>stderr+=buf.toString())
   const [rc,signal]=await new Promise(resolve=>p.on('close',(...a)=>resolve(a)))
   console.log(mode,rc,signal,sent,stdout.includes('buster-remote-runtime-ready.v1'),stderr.includes('BUSTER_REMOTE_WORKER_REVISION_INVALID'),stderr.match(/peak [0-9]+/)?.[0],(at?at-start:0).toFixed(2),(performance.now()-(at||start)).toFixed(2))
   if(mode==='invalid'){assert.equal(rc,1);assert.match(stderr,/BUSTER_REMOTE_WORKER_REVISION_INVALID/);assert.equal(stdout,'')}
   else if(mode==='early'){assert.equal(signal,'SIGTERM');assert(!stdout.includes('ready'))}
   else{assert.equal(rc,0);assert.equal(JSON.parse(stdout).host,'127.0.0.1');assert(JSON.parse(stdout).port>0)}
 }
}finally{fs.rmSync(temporary,{recursive:true,force:true})}
EOF
node startup.mts >../sout 2>&1 || echo $?;head -c 680 ../sout
```


```text
cached
1
early null SIGTERM true false false undefined 30.96 1.09
ready 0 null true true false peak 281336 1311.04 51.49
repeat null SIGTERM true true false undefined 2096.28 0.58
```

Das erwartete reguläre Ende wurde beim zweiten Signal unmittelbar nach ready verfehlt. Die Assertion stoppte den ersten Vergleich. Zwei separate Kontrollen mit Timer und sofortiger Zustellung

```sh
cd src
sed -e "s/'early','ready','repeat','invalid'/'invalid','now','now','later','later'/" -e "s/try{sent=p.kill('SIGTERM')}catch(e){console.log(e.code)}/setTimeout(()=>{if(p.exitCode===null \&\& p.signalCode===null)sent=p.kill('SIGTERM')},mode==='later'?100:0)/" -e "s/else{assert.equal(rc,0);/else{if(mode==='later')assert.equal(rc,0);/" startup.mts >delay.mts
node delay.mts >../s2 2>&1 || echo $?;head -c 640 ../s2
```


```text
invalid 1 null false false true peak 274196 0.00 1070.99
now 0 null true true false peak 288164 1335.00 56.61
now 0 null true true false peak 285740 1634.96 48.97
later 0 null true true false peak 283136 1272.27 140.82
later 0 null true true false peak 280692 1371.50 143.23
```


```sh
cd src; sed -e "s/'early','ready','repeat','invalid'/'direct','direct','direct','direct'/" -e 's/else{assert.equal(rc,0);/else{assert(rc===0||signal==="SIGTERM");/' startup.mts >direct.mts;node direct.mts >../s3 2>&1 || echo $?;head -c 620 ../s3
```


```text
direct 0 null true true false peak 286340 1256.09 54.66
direct null SIGTERM true true false undefined 1209.19 0.65
direct 0 null true true false peak 286872 1216.97 50.53
direct null SIGTERM true true false undefined 1252.51 0.64
```

Drei von sechs direkten SIGTERM nach der Ausgabe endeten per Signal. Bei null und 100 ms Timeraufschub je zwei geordnete Abschlüsse. Die CLI schreibt ready vor process.once. Dies stützt das Zeitfenster aus S1-A12-P002-F02 unter K06, ohne eine feste Eintrittswahrscheinlichkeit oder ein verwaistes Kind zu behaupten. early wurde vor dem Import gesendet. Kein gezielter Unterbruch mitten in recover. K03 und K10 als PASS für unveränderte Importauflösung und aussagekräftigen Starttest mit Gegenfall vorgeschlagen. Keine Behauptung einer fehlerfreien Abschaltung. K09 bleibt ohne Retention unter Arbeit, verzögerten Adapter und Zielbudget offen. Kein endgültiges Job-Image.

### R4-B2 · A14-P007/K06,K09,K12 · AC07-C

Soll unter lokaler procfs-Sicht erst nach Schliessung und bestätigtem Gruppenende den nächsten Versuch starten. Die reale Gruppe mit Leader und Kind muss zunächst als lebend erkannt werden. Danach über die Originalklasse stoppen. Jeder Neustart erfolgt in einem eigenen Prozess. Die Fixture ist selbstterminierend. Getrennte Kontrolle mit Signal 0 für beide PIDs und die gesamte Gruppe verlangt ESRCH. Keine Signale an fremde Prozesse.

```sh
cd src
cat >group.mjs <<'EOF'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import assert from 'node:assert/strict'
import {ProcessTermination} from './skills/nova/plugins/lint/src/engine/process-termination.ts'
import {captureLinuxProcessGroup,waitForLinuxGroupExit} from './skills/nova/plugins/lint/src/engine/linux-process-group.ts'
if(process.argv[2]==='leader'){
 process.on('SIGTERM',()=>{})
 const q=spawn(process.execPath,['-e',"process.stdout.write('up');setTimeout(()=>{},1800)"],{stdio:['ignore','pipe','ignore']})
 q.stdout.once('data',()=>process.stdout.write(String(q.pid)+'\n'))
 q.once('close',()=>process.exit(0))
}else{
 const p=spawn(process.execPath,['group.mjs','leader'],{detached:true,stdio:['ignore','pipe','ignore']})
 const closed=once(p,'close').then(x=>x[0])
 const term=new ProcessTermination(p);term.capture()
 const child=Number((await once(p.stdout,'data'))[0].toString())
 const pg=captureLinuxProcessGroup(p.pid)
 assert.equal(pg,p.pid);assert(child>1)
 await assert.rejects(waitForLinuxGroupExit(pg,Date.now()+5),/LINT_PROCESS_GROUP_EXIT_TIMEOUT/)
 const t=performance.now();term.stop('fixture');const status=await term.finish(closed)
 console.log('finished',status,term.error?.code,(performance.now()-t).toFixed(2),process.resourceUsage().maxRSS)
 await waitForLinuxGroupExit(pg,Date.now()+40)
 for(const x of [p.pid,child,-p.pid])assert.throws(()=>process.kill(x,0),e=>e.code==='ESRCH')
 assert.equal(term.error,undefined)
 console.log('empty')
}
EOF
for n in 1 2; do node group.mjs >../pg 2>&1 || { head -c 520 ../pg;exit 1; };cat ../pg;done
```


```text
finished 0 undefined 252.35 69008
empty
finished 0 undefined 250.82 69528
empty
```

Status, Fehler, Dauer ab stop in ms, bisheriger maxRSS des Prüfers in KiB. Ergänzende Originalfälle

```sh
cd src/skills/nova/plugins/lint; node --test --test-name-pattern='native timeout, failed start|local procfs' tests/remediation.test.mjs >../p7 2>&1 || echo $?;head -c 590 ../p7;sed -n '222,242p' tests/remediation.test.mjs
```


```text
✔ native timeout, failed start, ordinary nonzero, and output overflow remain distinct (623.497002ms)
✔ local procfs identifies an owned detached leader without namespace link access (7.551712ms)
ℹ tests 2
ℹ suites 0
ℹ pass 2
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 828.084853
```

README der Lint-Komponente, Execution boundary. TERM, Eskalation nach 250 ms, Leader-Close und Kernelbestätigung gemeinsam, andernfalls expliziter Fehler nach 1500 ms. Beide Originalfälle erfolgreich, darunter eingeschränkter Namespace-Link bei lokaler procfs-Montage. K06 und K12 im lokalen Umfang positiv. Keine Qualifikation fremder PID-Namespaces oder abgesetzter Prozesse. K09 ausserhalb dieser kleinen Gruppe offen.

### R4-B3 · A12-P009/K10 AC05 und A04-P015/K10,K11 AC15-Linux

Nachweis der Signalzustellung im eigenen Teilprozess aus B2 vor den Originaltests. Beide unverändert und ohne Ersatzargument. Soll fünf Eingangsfälle, acht Gruppen mit je drei Nachfahren, eigene Supervisor-Quittung und begrenzte explizite Fehlermeldung bei einer ausserhalb der Gruppe gehaltenen Pipe. 

```sh
cd src/skills/buster/engine/test-gates/tests
for f in process-input.test.ts process-input-lifecycle.test.ts;do git hash-object "$f"; node "$f" >"$HOME/log" 2>&1 && echo passed || echo $?;head -c 520 "$HOME/log";done
grep -A12 'process groups receive' ../../../../nova/plugins/lint/README.md || :
```


```text
f128241e7f8294ea201862e61765cc50136152cc
passed
{"ok":true,"suite":"process-input","transport":"native-process","checks":5}
b4dc4f6a580af8073ba63c271d4ecc845059a492
passed
{"ok":true,"iterations":8,"descendants":24,"escapedPipe":"bounded-explicit-failure","supervisorTerm":"acknowledged"}
```

Zusatz zur offenen R3-Frage. Der Launcher beobachtet die Streams der originalen spawn-Rückgabe, der Aufruf wird unverändert weitergereicht. Das abgesetzte Kind ist kurzlebig und beendet sich selbst. Die Zeitprüfung des Originalfalls bleibt 2500 ms. 

```sh
cd src
cat >pipe.mjs <<'EOF'
import cp from 'node:child_process'
import {syncBuiltinESMExports} from 'node:module'
import fs from 'node:fs'
import assert from 'node:assert/strict'
let t=Date.now(),events={},pid
const spawn=cp.spawn
cp.spawn=(...args)=>{
 const c=spawn(...args)
 for(let k of ['close','exit'])c.on(k,()=>events[k]=Date.now()-t)
 for(let k of ['stdout','stderr'])c[k].on('close',()=>events[k]=Date.now()-t)
 return c
}
syncBuiltinESMExports()
const {runProcessInput}=await import('./skills/buster/engine/test-gates/process-input.ts')
const sub="require('fs').writeFileSync('up',JSON.stringify([process.pid,Date.now()]));setTimeout(()=>{},2100)"
const leader="require('child_process').spawn(process.execPath,['-e',"+JSON.stringify(sub)+"],{detached:true,stdio:['ignore','inherit','inherit']}).unref()"
t=Date.now()
let err
try{await runProcessInput(process.execPath,['-e',leader],{prefix:'LIFETIME',timeoutMs:100,maximumOutputBytes:4096})}catch(e){err=e}
events.settled=Date.now()-t
const [p,ready]=JSON.parse(fs.readFileSync('up'))
events.ready=ready-t
const live=()=>{try{return !['Z','X'].includes(fs.readFileSync('/proc/'+p+'/stat','utf8').split(') ')[1][0])}catch(e){if(e.code==='ENOENT')return false;throw e}}
events.active=live()
while(live()&&Date.now()-t<3500)await new Promise(r=>setTimeout(r,20))
events.stopped=Date.now()-t
console.log(events,err?.message,err?.errors?.map(x=>x.message),live())
assert(err?.message==='LIFETIME_CLEANUP_FAILED')
assert(events.ready<100&&events.settled<2500&&events.stdout<2500&&events.stderr<2500&&!live())
EOF
node pipe.mjs
```


```text
{
  exit: 40,
  settled: 1546,
  ready: 58,
  active: true,
  stderr: 1546,
  close: 1546,
  stdout: 1546,
  stopped: 2176
} LIFETIME_CLEANUP_FAILED [ 'LIFETIME_TIMEOUT', 'PROCESS_INPUT_CLEANUP_TIMEOUT' ] false
```

Der Leader ging nach 40 ms, das Kind meldete sich nach 58 ms vor der 100-ms-Frist. Die lokalen Pipe-Enden schlossen nach 1546 ms mit der vollständigen Fehlerkette. Das Kind war dann noch aktiv und wurde nach 2176 ms als nicht laufend gemessen. Genau deshalb ist die Fehlermeldung korrekt. Der erfolgreiche Linux-Lauf und der getrennte Zeitbeleg ergänzen die Originalprüfungen des Command Runners aus AC15-Linux. Keine Garantie einer stabilen Laufzeit bei beliebiger Hostlast.

### R4-B4 · A04-P011/K06,K10 · AC11-D

Erstmals hier Buster auf dem Pin mit zuvor bestätigten Kindersignalen und echten Dateisperren. Soll alle vier Originalfälle einschliesslich SIGKILL und konkurrierender Publikation, kein angenommener Mischstand.

```sh
cd src; git hash-object tests/skills/nova/project_setup/scaffold-publication.test.mjs; rc=0;timeout -k 1 19 node --test tests/skills/nova/project_setup/scaffold-publication.test.mjs >../pair4 2>&1 || rc=$?;echo $rc;head -c 890 ../pair4
```


```text
3080effa1156a5f80630f99e359ec3289b6823d1
0
✔ second-target EISDIR rejects before changing either member or committed generation (838.198817ms)
✔ SIGKILL after first materialization cannot execute a mixed pair; explicit apply reconciles (1905.513189ms)
✔ published corruption, traversal, symlinks and missing marker reject without loose-file fallback (1192.271527ms)
✔ concurrent publishers serialize complete generations and an interrupted first publication reconciles (855.007924ms)
ℹ tests 4
ℹ suites 0
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 5072.757256
```

Beide PASS vorgeschlagen. Keine Aussage über den 64-MiB-Kostenfall K09 oder ein verteiltes Dateisystem.

### R4-B5 · A12-P005/K04 · S6-R4-F01

**Neue Abweichung.** Der lokale Prozessaufruf aus kubernetes-runtime-security.ts:72–103 hat eine eigene Abbruch- und Ausgabegrenze neben runProcessInput. Bei identischem künstlichem Kind und gleicher Frist sollten beide die Ursache erkennen und den tatsächlichen Abschluss ausweisen. Einzige Anpassung in der Kopie ist der Export zum direkten Aufruf. Keine Kubernetes-API, keine echten kubectl-Aufrufe. Das Kind bestätigt TERM durch einen um 110 ms verzögerten Exit.

```sh
cd src
sed 's/^async function kubectl(/export async function kubectl(/' skills/buster/engine/test-gates/kubernetes-runtime-security.ts >cmd.ts
cat >compare.mjs <<'EOF'
import cp from 'node:child_process'
import {syncBuiltinESMExports} from 'node:module'
import assert from 'node:assert/strict'
let end,done,child
const original=cp.spawn
cp.spawn=(...a)=>{
 child=original(...a)
 done=new Promise(r=>child.once('close',()=>{end=performance.now();r()}))
 return child
}
syncBuiltinESMExports()
const {kubectl}=await import('./cmd.ts')
const {runProcessInput}=await import('./skills/buster/engine/test-gates/process-input.ts')
for(const mode of ['ok','slow','slow'])for(const name of ['paired','single']){
 end=undefined
 const args=['-e',mode==='ok'?"process.stdout.write('ok')":"process.once('SIGTERM',()=>setTimeout(()=>process.exit(0),110));process.stdout.write('started');setTimeout(()=>{},1500)"]
 let t=performance.now(),error='',out
 const cpu=process.cpuUsage()
 try{out=name==='single'?await kubectl(process.execPath,args,400,1024,new AbortController().signal):(await runProcessInput(process.execPath,args,{prefix:'PAIR',timeoutMs:400,maximumOutputBytes:1024})).stdout}catch(e){error=e.message}
 const settled=performance.now(),closed=end!==undefined,running=child.exitCode===null&&child.signalCode===null
 await done
 const used=process.cpuUsage(cpu)
 console.log(name,mode,error||out.toString(),closed,running,Math.round(settled-t),Math.round(end-t),used.user+used.system,process.resourceUsage().maxRSS)
 if(mode==='ok')assert.equal(out.toString(),'ok')
 else assert.match(error,/TIMEOUT/)
}
EOF
node compare.mjs
```


```text
paired ok ok true false 31 30 8506 79596
single ok ok true false 29 29 2627 79724
paired slow PAIR_TIMEOUT true false 520 518 11241 80108
single slow KUBERNETES_RUNTIME_SECURITY_TIMEOUT false true 404 518 2770 80108
paired slow PAIR_TIMEOUT true false 520 518 8860 80492
single slow KUBERNETES_RUNTIME_SECURITY_TIMEOUT false true 404 518 2963 80492
```


```sh
cd src;sed -e "s/\['ok','slow','slow'\]/['limit']/" -e "s@const args=.*@const args=['-e',\"process.stdout.write('a'.repeat(1025));setTimeout(()=>{},1000)\"]@" -e 's@else assert.match(error,/TIMEOUT/)@else assert(error)@' compare.mjs >limit.mjs
node limit.mjs
cd skills/nova/plugins/lint;grep -nE '^test\(' tests/remediation.test.mjs |head -16
```


```text
paired limit PAIR_OUTPUT_LIMIT true false 30 29 11294 80504
single limit KUBERNETES_RUNTIME_SECURITY_TIMEOUT false true 28 28 3560 80632
```

Spalten Aufrufer, Fall, Ergebnis, Close bei Rückgabe, Kind noch aktiv, ms bis Rückgabe, ms bis Close, CPU des Elternprozesses in µs und bisheriger maxRSS KiB. Keine unabhängige Messung des Kind-RSS. Die Einzelausführung meldet zweimal nach 404 ms einen Fehler vor Close bei 518 ms. Beim Grenzfall 1025 Bytes unter einem 1024-Byte-Limit meldet sie nach 28 ms einen Timeout trotz 400-ms-Frist. controller.abort() liegt vor finish mit dem vorgesehenen Output-Limit-Fehler. Der error-Handler kann nach gesetztem Abort zuerst die Timeoutmeldung festschreiben. Der andere Aufrufer liefert den Limitfehler und wartet auf Close. Dieser Unterschied betrifft die doppelte Lebenszykluslogik selbst. Kein Nachweis einer tatsächlichen Clusterwirkung. Empfehlung gemeinsame Prozessbeendigung mit getrennter Übersetzung der fachlichen Fehler. Den Test gegen Ausgabelimit und verspätetes Close als Übernahmebedingung sichern.

### R4-B6 · A13-P009/K08 und K09 · AC E

Originalprogramm auf dem Projekt-Pin mit vollständiger Importkette und normalem Launcher im eigenen Buster-Verzeichnis. Nach dem ungeklärten früheren Versuch wurde zuerst der Start und das tatsächliche Ende lokaler Kinder auf diesem Host belegt. Soll registrierter isolierter JUnit-Leser, ein bestandener und ein fehlgeschlagener Fall mit Meldung wrong value, korrekte Quelle und leerer Snapshot-Ordner. 

```sh
cd src; command -v cc || :; cc --version |head -1 || :;node scripts/build-plugin-sandbox.mjs && { rc=0; node --max-old-space-size=256 tests/verification/contracts/check-pipeline-junit-report-adapter.mts >../j 2>&1 || rc=$?;echo $rc;head -c 520 ../j;}
```


```text
/usr/bin/cc
cc (Debian 12.2.0-14+deb12u1) 12.2.0
0
{"ok":true,"adapter":"junit","isolated":true,"cases":2}
```

Zusätzliche Kontrolle in separater Testkopie. Ein bytegleiches Dokument ausserhalb der vereinbarten Testablage darf nicht verwendet werden. Alle beobachteten Kindprozesse müssen geschlossen und am Prozessende verschwunden sein. Keine abgeänderte Ausführungslogik im Adapter.

```sh
cd src
cat >j-watch.mjs <<'EOF'
import cp from 'node:child_process'
import {syncBuiltinESMExports} from 'node:module'
import assert from 'node:assert/strict'
const spawn=cp.spawn,children=[]
cp.spawn=(...args)=>{
 const c=spawn(...args);children.push(c)
 c.on('close',(code,signal)=>console.log('close',code,signal))
 return c
}
syncBuiltinESMExports()
process.on('beforeExit',()=>{
 console.log('children',children.length,process.resourceUsage().maxRSS)
 assert(children.length>0)
 for(const c of children)assert.throws(()=>process.kill(c.pid,0),e=>e.code==='ESRCH')
})
EOF
sed '/^const result = await runtime.adapt/i const other=path.join(workspace,"copy.xml");fs.writeFileSync(other,bytes); await assert.rejects(new FileReportArtifactReader([artifacts]).read({...artifact,storageUrl:pathToFileURL(other).href},limits.maximumSourceBytes),/REPORT_ARTIFACT_PATH_FORBIDDEN/);console.log("other rejected");' tests/verification/contracts/check-pipeline-junit-report-adapter.mts >tests/verification/contracts/extra.mts
node --import ./j-watch.mjs --max-old-space-size=256 tests/verification/contracts/extra.mts >../e 2>&1 || echo $?;head -c 550 ../e
```


```text
other rejected
close 0 null
{"ok":true,"adapter":"junit","isolated":true,"cases":2}
children 1 284356
```

K08 PASS im vereinbarten Lesebereich mit realem Launcher. Das Prozessmaximum in KiB enthält die Engine- und Registry-Initialisierung. Ohne repräsentativen Bericht und vereinbartes Budget bleibt K09 offen.

## R4-V1 · A14-P001/K06 · AC03

Nova wie E. Ausschliesslich deployment.yaml 717–750 und 760–779 mit umgebogenen Pfaden auf eigene temporäre Ordner. Soll bei explizitem Override alle 13 Dateien neu, andernfalls zwei erhalten. Nach kontrolliertem Ende vor der zweiten Kopiergruppe müssen Neustart und zweite Wiederholung in beiden Schichten zum selben Soll führen.

```sh
tar xzf d.tgz --strip-components=1 -C src kubeclaw-ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/kubeclaw/templates/deployment.yaml
cd src
cat >init.mjs <<'EOF'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
const doc=fs.readFileSync('charts/kubeclaw/templates/deployment.yaml','utf8').split('\n')
const script=(a,b)=>doc.slice(a-1,b).join('\n').replaceAll('/init-swarm-config/','./in/').replaceAll('/runtime-config/','./runtime/').replaceAll('/config/','./pv/')
const files=['.semgrep.yml','eslint.config.mjs','.yamllint.yml','.tflint.hcl',...doc[740].trim().split(' in ')[1].split(';')[0].split(' '),'lint-policy.json']
const sha=b=>createHash('sha256').update(b).digest('hex')
for(const flag of ['true','false']){
 const cwd='init-'+flag
 for(const dir of ['in','pv','runtime'])fs.mkdirSync(cwd+'/'+dir,{recursive:true})
 for(let f of files)for(let dir of ['in','pv'])fs.writeFileSync(cwd+'/'+dir+'/'+f,(dir==='in'?'new:':'old:')+f)
 const run=s=>execFileSync('sh',['-ec',s],{cwd,env:{PATH:process.env.PATH,OVERRIDE_SWARM_CONFIG:flag}})
 const match=(dir,expected)=>files.filter((f,i)=>sha(fs.readFileSync(cwd+'/'+dir+'/'+f))===sha(expected(i)+f)).length
 assert.throws(()=>run(script(717,740)+'\nexit 44'),e=>e.status===44)
 console.log(flag,'partial new',match('pv',()=> 'new:'))
 for(let turn=1;turn<=2;turn++){
 run(script(717,750)+'\n'+script(760,779))
 const desired=i=>flag==='false'&&i<2?'old:':'new:'
 for(let x of ['pv','runtime'])assert.equal(match(x,desired),13)
 console.log(turn,files.length,match('runtime',()=> 'new:'))
 }
}
EOF
node init.mjs
```


```text
true partial new 4
1 13 13
2 13 13
false partial new 2
1 13 11
2 13 11
```

Beim Abbruch sind vier bzw. zwei Dateien aktualisiert. Nach Neustart stimmen alle 13 SHA-256-Vergleiche in Quelle der Laufzeit und Laufzeitkopie, davon 13 bzw. 11 aktualisiert. Kein atomarer Austausch. Die vorbestehende Lücke beim Default-Pack bleibt. Ohne echte PVC-Wiederanbindung und vollständige Initialisierung bleibt K06 BLOCKED.

## R4-V2 · A13-P015/K06 · AC B

Nova wie E. Rein synthetische Beobachtungen. Soll eine unveränderte Lease in einem neuen Prozess laden und den geänderten Ergebnisdigest vom identischen Replay unterscheiden. Das Testprogramm liest die gespeicherte Lease und vergleicht die Providerantwort mit der Baseline. Im ersten Vorversuch fehlte das Versionsargument, verworfen. Hier die wirksame Fassung

```sh
cd src
cat >observe.mjs <<'EOF'
import {provider} from './skills/buster/plugins/security-providers/src/kubernetes-runtime.js'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const bytes='kind: List\nitems: []\n'
fs.writeFileSync('fixture.yaml',bytes)
const hash=x=>'sha256:'+createHash('sha256').update(x).digest('hex')
const m=hash(bytes)
const path='lease.json'
if(!fs.existsSync(path))fs.writeFileSync(path,JSON.stringify({schemaVersion:'kubernetes-deployment-fixture.v1',namespace:'n',leaseName:'l',immutableImage:'i',manifestDigest:m}))
const v=JSON.parse(fs.readFileSync(path))
const inputs=[{name:'deployment',kind:'value',schemaId:'kubeclaw.kubernetes-deployment-fixture@1',value:v},{name:'checked-manifest',kind:'artifact',artifact:{mediaType:'application/vnd.kubeclaw.checked-kubernetes-yaml',storageUrl:pathToFileURL('fixture.yaml').href,contentDigest:m}}]
const revision=process.argv[2],resultDigest=hash('observation-'+revision)
const answer={scanner:'kubernetes-runtime-security',leaseName:'l',namespace:'n',manifestDigest:m,findings:[],observedAt:'2026-12-30T00:00:0'+revision+'Z',resultDigest}
const r=await provider().execute({configuration:{values:{policy:{profile:'strict-v1'}}},timeoutMs:5000,inputs},{invoke:async()=>answer})
const json=JSON.stringify(r)
console.log(revision,r.outcome,resultDigest, json.includes(resultDigest))
if(fs.existsSync('baseline.json'))console.log('same as first',fs.readFileSync('baseline.json','utf8')===json)
else fs.writeFileSync('baseline.json',json)
EOF
for i in 1 1 2;do node observe.mjs "$i";done
```

Letzte zwei Kontrollprozesse nach Erstellung der Baseline

```text
1 passed sha256:3f9e4298f1e6e661894b06854c6539ecbce11684310919778b618d400a1d225d true
same as first true
2 passed sha256:3620367257958ba31a1b52b88af53dc1f0e0fed222c07c3d3efe2f2c2e14e299 true
same as first false
```

Beide Antworten passed mit dem jeweiligen Digest. Die erneute Auswertung liefert veränderte Daten und muss separat versioniert werden. Der Vergleich liegt im Testprogramm. Die unveränderte Lease-Datei ist kein realer Controller und die Beobachtung stammt vom Testadapter. Die Übernahmeentscheidung des echten Runners bei Wiederanlauf bleibt offen. Keine Live-Prüfung oder Bewertung wirksamer Richtlinien.

### R4-B7 · A12-P007/K09,K12 · AC07-S

Buster wie B6, Node 26.15.0, Launcher von D. Soll bei langsamem Adapter REPORT_ADAPTER_TIMEOUT und nach bestätigtem Ende kein Snapshot. Originalbefehl in src `node tests/verification/contracts/check-pipeline-report-adapter-runtime.mts` Exit 1 an Zeile 185. Statt des erwarteten Codes kommt REPORT_ADAPTER_CANCELLED. Der alte Host hatte zusätzlich CLEANUP_FAILED mit EACCES. Hier liegen zwei Wiederholungen mit verschiedenen Fristen und dem Beobachter aus B6 vor. Erzeuge die Datei mit Zeilen 1–184 und 186–192 um die Ersatzschleife. Eine erste Kopie ohne Schlusszeile war syntaktisch unvollständig und zählt nicht.

```sh
cd src;f=tests/verification/contracts
head -184 "$f/check-pipeline-report-adapter-runtime.mts" >"$f/r4.mts"
cat >>"$f/r4.mts" <<'EOF'
for(const ms of [50,150]){
 const t=performance.now()
 const err=await runtime.adapt(slow,artifact,{...limits,timeoutMs:ms}).then(()=>null,e=>e)
 console.log(ms,err?.message,err?.cause?.message,Math.round(performance.now()-t),fs.readdirSync(runtimeRoot).length)
 assert(err)
 assert.equal(fs.readdirSync(runtimeRoot).length,0)
}
EOF
sed -n '186,192p' "$f/check-pipeline-report-adapter-runtime.mts" >>"$f/r4.mts"
tail -6 "$f/r4.mts";node --import ./j-watch.mjs "$f/r4.mts" >../ad2 2>&1 || echo $?;head -c 500 ../ad2
```

```text
close 0 null
close 0 null
close 1 null
close null SIGTERM
50 REPORT_ADAPTER_CANCELLED REPORT_ADAPTER_TIMEOUT 63 0
close null SIGTERM
150 REPORT_ADAPTER_CANCELLED REPORT_ADAPTER_TIMEOUT 162 0
children 5 284508
```

**FINDING K09 · S6-R4-F02.** Der äussere Timer in skills/buster/engine/test-gates/report-adapter-runtime.ts L257–261 löst abort mit TIMEOUT aus. Die Übergabe L335–345 führt über process-input.ts L69 zur Klassifikation als CANCELLED mit TIMEOUT als cause. Bei 50 und 150 ms jeweils SIGTERM, nach 63 und 162 ms kein Rest im Snapshotverzeichnis und nach dem Lauf ESRCH für fünf beobachtete Kinder. Eine Fristüberschreitung kann so in der Zählung externer Abbrüche landen. Empfehlung für D4 ist eine getrennte Erfassung von Ursache und bestätigter Bereinigung. Kein Nachweis für unbestätigtes Cleanup oder ein Ressourcenbudget. K12 bleibt bis zum separaten Bundle- und Publisherbeleg offen.

### R4-B8 · A14-P005/K09,K12 · AC05-D

Buster, D wie B1, Node 26.15.0, npm 12.2.3, Git 2.39.5. Nur im temporären Verzeichnis, privates HOME und TMPDIR, Testrepo ohne Remote. ESLint 10.17.0 gemäss Lock, npm meldete ENOENT-Warnungen im temporären Cache, Installation erfolgreich. Erster Lauf 8/9, tsconfig-Fixture meldete tsc not found in PATH. Mit TypeScript 6.0.3 gemäss Lock bestanden alle neun einschliesslich echtem Policy-Timeout, Ausgabelimit, Fehlerarten und procfs. Kein übersprungener Fall, Exit 0 in 4798 ms und null lint-remediation-Verzeichnisse. Zweite Messung der vier Abbrüche mit rein protokollierendem Wrapper.

```sh
npm install --prefix "$PWD/el" --no-audit --no-fund --ignore-scripts --fetch-retries=0 --fetch-timeout=3500 eslint@10.17.0
tar xzf d.tgz --strip-components=1 -C src kubeclaw-ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9/charts/kubeclaw/files/config
npm install --prefix "$PWD/el" --no-audit --no-fund --ignore-scripts --fetch-retries=0 --fetch-timeout=3500 typescript@6.0.3 >ei2 2>&1;export PATH="$PWD/el/node_modules/.bin:$PATH"; tsc -v;export PATH="$PWD/el/node_modules/.bin:$PATH";eslint --version;git --version;cd src;rc=0; node --test skills/nova/plugins/lint/tests/remediation.test.mjs >../er2 2>&1 || rc=$?;echo "$rc";grep -E "^[✔✖ℹ]" ../er2;tail -c 410 ../er2;find "$TMPDIR" -name 'lint-remediation-*'|wc -l
cd ..
export PATH="$PWD/el/node_modules/.bin:$PATH";cd src
cat >watch-lint.mjs <<'EOF'
const orig=process.kill
process.kill=function(pid,sig){if(sig==='SIGTERM'||sig==='SIGKILL') console.log('INTENT',pid,sig);return orig.apply(this,arguments)}
EOF
node --import ./watch-lint.mjs --test --test-name-pattern='running ' skills/nova/plugins/lint/tests/remediation.test.mjs >../trace-lint 2>&1 || echo $?
grep -E 'INTENT|^[✔✖ℹ]' ../trace-lint|tail -40
```

```text
INTENT -314843 SIGTERM
INTENT -314843 SIGKILL
INTENT 314843 SIGKILL
INTENT 314860 SIGKILL
✔ running abort stops actual ESLint and its TERM-resistant descendant (469.598671ms)
INTENT -314872 SIGTERM
INTENT -314872 SIGKILL
INTENT 314872 SIGKILL
INTENT 314890 SIGKILL
✔ running shutdown stops actual ESLint and its TERM-resistant descendant (443.902248ms)
INTENT -314908 SIGTERM
INTENT -314908 SIGKILL
INTENT 314908 SIGKILL
INTENT 314921 SIGKILL
✔ running candidate stops actual ESLint and its TERM-resistant descendant (620.508678ms)
INTENT -314937 SIGTERM
INTENT -314937 SIGKILL
INTENT 314939 SIGKILL
INTENT 314940 SIGKILL
✔ running git stops actual Git checkout and its smudge filter (330.792001ms)
ℹ tests 4
ℹ suites 0
ℹ pass 4
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 2064.732312
```

**PASS K09 und K12 für AC05-D.** Soll je Abort, Shutdown, Kandidat und Git LINT_CANCELLED unter 2000 ms ab Abbruch, zuvor aktive Eltern und Kinder danach inaktiv, temporäre Kandidatenverzeichnisse weg. Alle vier Originalassertionsgruppen bestanden. Negative PIDs zeigen die dokumentierte Abfolge TERM vor KILL, positive KILL-Aufrufe gehören zum finally der Fixture nach den Prüfungen. Gesamtzeiten pro Test sind keine Signallatenzen. Kein Versprechen für fremde PID-Sichten, der Test wertet Zombies als inaktiv. Das frühere Hostproblem bleibt dokumentiert.
