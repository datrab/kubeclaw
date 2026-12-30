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
