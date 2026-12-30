# S6 · Runde 4 · A10–A14 · Wiederaufnahme nach Prozessende

Aus den Berichten auf S1 bis S5 wurden 67 Pakete mit je zwölf Kriterien gelesen. Die Bericht-Blobs am jeweiligen Belegcommit und am fixierten Branchstand stimmten für alle 67 Pakete überein. Paketstatus und Review lauteten jeweils CROSS_CHECKED mit übereinstimmendem Belegcommit. 38 der 804 Positionen waren BLOCKED. A10 enthielt keine. Fixierte Stände in der Reihenfolge S1 bis S5

- S1 `4370f69cee6ab2cc60c94564cb58cd1fff3c3c16`
- S2 `6b644b6e15077df8999b29751d6e81c62560f827`
- S3 `9c66b7efaf47949de257775dee3224b9e8411854`
- S4 `9f2a526f53cba04455ff4ba2dcdb6202a7dd8ab0`
- S5 `80cc714b450ad4f40fc7961d9dec059f6cc9b333`

## Gemeinsamer Aufbau

D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`, isolierte Windows-Kopie. Node.js 24.24.0 weicht vom Zielprofil 26.15.0 ab. Ajv 8.20.0 und ajv-formats 3.0.1 aus lokalem Bestand. In einer neuen D-Kopie mit diesen Abhängigkeiten die beiden untenstehenden Dateien im Wurzelordner speichern und `node --import=./link.mjs probe.mjs` aufrufen. Der Loader bindet Workspace-Exporte aus dem Quellbaum. Es wurde nur die benötigte Teilmenge von D geladen. Kein Launcher, kein Bundle, keine Pipeline. Alle vier Szenarien liefen zweimal mit frischen Fallverzeichnissen, je zwei Kindprozesse, insgesamt 16 Kindprozesse. Jeweils Exit 41 beim gesetzten Abbruch und Exit 0 bei der Wiederholung. Gezählt werden vier unterschiedliche Abbruchpunkte.

Bei Gate und Lint protokolliert das lokale invoke-Doppel Operation, Ressourcen-ID und SHA-256 der JSON-Nutzdaten vor Rückgabe. Es bestätigt beim Neustart jeden Aufruf separat. Damit sind wiederholte **Anforderungen** messbar. Es gibt keine Aussage über die Zahl real ausgeführter Effekte, Deduplizierung, fsync oder den Zustand des FileEffectJournal. Bei Lighthouse schreibt der Provider selbst lokale Dateien. Alle Anbieterantworten sind synthetisch. Mit diesem Doppel allein bleiben alle drei K06 offen. Die spätere Gegenprobe mit FileEffectJournal in replay-r4.md E2 und E3 ergänzt die Belege für Gate und Lint. Massgebend ist results.csv.

## R4-L01 · A12-P012/K06 · AC12-B

`docs/audit/phase2/parallel/S5/A12-P012.md` Z. 16 am Belegcommit `bd311be4889d00da778dbd856bf4755e98e311d8`.

Eingabe war dieselbe Attempt-ID id mit Versuch 1 und einer bestandenen Testentscheidung für Plan p. Soll im Gesamtsystem sind eine wirksame Bewertung und zwei zugehörige Belege. Die Teilprobe prüft gleiche Schlüssel und Digests des ersten Schreibaufrufs, die Anzahl der Dispatch-Aufrufe und zwei Referenzen bei erfolgreichem Wiedereinstieg.

- `gate` beendet vor der ersten Schreibquittung. Über beide Prozesse wurden zweimal der Plan, dreimal das Schreiben und einmal der Dispatch angefordert.
- `dispatch` beendet vor der Dispatch-Quittung. Über beide Prozesse wurden zweimal der Plan, dreimal das Schreiben und zweimal der Dispatch angefordert.

Beide Wiederholungen lieferten passed und zwei Referenzen. Der erste Schreibschlüssel blieb `buster-quality:g:decision:1`, der Payload-Digest `efd0e001766f22d0560dd67d738aeb45f41e4cfc9789922d705b37c86ed5d81f`. Zur Entscheidung über den Effektbesitz fehlt das Replay mit echtem Journal und zählendem Empfänger. Die Stage allein begrenzt die Anforderungen in dieser Probe nicht auf einen Dispatch.

Die offene Journalfrage dieser Teilprobe wird in [R4-E2](replay-r4.md) nachgeprüft.

## R4-L02 · A13-P011/K06 · AC-3

`docs/audit/phase2/parallel/S5/A13-P011.md` Z. 77 am Belegcommit `a9c534665e209ee5c4b60953315ba81b9e4d4eaa`.

`light` verwendet eine Route, drei Ergebnisse 0.5, 0.9, 0.7 und dasselbe Ausgabeverzeichnis nach Abbruch unmittelbar nach dem ersten synchronen Schreiben. Soll der Teilprobe sind eine Datei vor Wiederanlauf und anschliessend drei Dateien mit genau einer repräsentativen Referenz auf den Median. Alle Assertions erfüllten sich, die ausgewählte Datei enthielt 0.7. Für eine Abnahme fehlt weiterhin die persistierte Auswahl durch den Runner samt nachgewiesener Bereinigung bei getrennten Versuchen. Weder Browser noch Scheduler waren beteiligt.

## R4-L03 · A14-P009/K06 · C und D des Berichts

`docs/audit/phase2/parallel/S3/A14-P009.md` Z. 42 am Belegcommit `73107669651ff66100ed3952a20132f7003b30d5`.

`lint` verwendet einen blockierenden Befund und beendet vor der ersten Schreibquittung. Soll im Gesamtsystem sind genau eine wirksame Ablage und eine gültige Referenz. In der Teilprobe müssen nach erneutem Aufruf mit identischem Versuch Schlüssel und Digest unverändert sein und request_fix mit einer Referenz zurückkommen. Beobachtet wurden zweimal lint.execute und zweimal artifacts.write mit identischem Schreibschlüssel und Digest, danach request_fix mit einer Referenz. Der Beleg stammt im Test aus dem Doppel. Ein erfolgreicher put_json vor Ausfall und der Abgleich mit dem realen Journal bleiben nachzuweisen.

Die offene Journalfrage dieser Teilprobe wird in [R4-E3](replay-r4.md) nachgeprüft.

## link.mjs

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

## probe.mjs

```js
import fs from 'node:fs'
import path from 'node:path'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import {execute} from './skills/nova/plugins/buster-quality-gate/src/stage.ts'
import {remotePlanDigest} from './contracts/pipeline-test-gate/v1/src/digest.ts'
import {executeFull} from './skills/nova/plugins/lint/src/stage.ts'
import {provider} from './skills/buster/plugins/lighthouse/src/provider.js'
const policyDigest = '1'.repeat(64);
const baselineDigest = '2'.repeat(64);
const content = 'bounded evidence\n';
const evidenceDigest = crypto.createHash('sha256').update(content).digest('hex');

function report() {
  return {
    schema_version: 'pipeline_lint_report.v7',
    policy: {
      schema_version: 'pipeline_lint_policy.v7',
      digest: policyDigest,
      project: 'fixture',
      config_digests: {},
      policy_pack_digests: { fixture: '3'.repeat(64) },
      effective_targets: { fixture: ['.'] },
      baseline_digest: baselineDigest,
    },
    project: 'fixture',
    scope: 'full',
    timestamp: '2026-09-20T00:00:00.000Z',
    tier: 'full',
    visibility: { debt: false, experimental: false },
    changed_files: [],
    detected_types: ['javascript'],
    diagnostics: [],
    tools: {
      fixture: {
        status: 'ok', category: 'lint', scope: 'repository', blocking_severity: 'error', mode: 'blocking',
        duration_ms: 1, errors: 1, warnings: 0, blocking_findings: 1, baselined_findings: 0,
        experimental_findings: 0,
        findings: [{ file: 'src/input.js', line: 1, column: 1, severity: 'error', code: 'fixture/rule', message: 'Fix the fixture.', fingerprint: 'a'.repeat(64) }],
        evidence: [{ kind: 'fixture', source: 'src/input.js', sha256: evidenceDigest, bytes: Buffer.byteLength(content), content }],
      },
    },
    summary: { total_errors: 1, total_warnings: 0, total_blocking: 1, total_baselined: 0, total_experimental: 0, tools_ok: 1, tools_not_applicable: 0, tools_failed: 0 },
  };
}


const [mode,root,step]=process.argv.slice(2)
if(!mode){
 for(const scenario of ['lint','gate','dispatch','light']){
 const d=fs.mkdtempSync('case-')
 for(const phase of ['crash','retry']){
 const result=spawnSync(process.execPath,['--import=./link.mjs','probe.mjs',scenario,d,phase],{encoding:'utf8'})
 console.log(scenario,phase,result.status,result.stdout,result.stderr.slice(0,280))
 if(result.status!==(phase==='crash'?41:0))process.exitCode=1
 }
 }
}else if(mode==='light'){
 const settings={
  schemaVersion: 'kubeclaw.lighthouse-settings.v1',
  profiles: { test: { formFactor: 'desktop', screen: { width: 1280, height: 720, deviceScaleFactor: 1, mobile: false },
    throttling: { rttMs: 0, throughputKbps: 100000, cpuSlowdownMultiplier: 1 } } },
  budgets: {
    permissive: { minimumScore: 0, maximumLcpMs: 120000, maximumCls: 10, maximumTbtMs: 120000 },
    impossible: { maximumLcpMs: 0 },
  },
}
 fs.mkdirSync(root+'/repo',{recursive:true});fs.mkdirSync(root+'/out',{recursive:true})
 fs.writeFileSync(root+'/repo/settings.json',JSON.stringify(settings))
 const files=()=>fs.readdirSync(root+'/out')
 if(step==='retry')assert.equal(files().length,1)
 const write=fs.writeFileSync
 if(step==='crash')fs.writeFileSync=(...args)=>{write(...args);process.exit(41)}
 const values={purpose:'performance',url:'https://fixture.invalid',settingsFile:'settings.json',routes:['/'],profile:'test',runs:3,budget:'permissive'}
 const result=await provider().execute({inputs:[],workspace:{repository:'repo',evidence:'out'},limits:{},configuration:{values}},{workspaceRoot:path.resolve(root),invoke:async()=>({schemaVersion:'browser-lighthouse-result.v1',results:[.5,.9,.7].map(score=>({route:'/',report:{categories:{performance:{score}},audits:Object.fromEntries(['largest-contentful-paint','cumulative-layout-shift','total-blocking-time'].map(k=>[k,{numericValue:1}]))}}))})})
 assert.equal(files().length,3)
 const selected=result.evidenceFiles.filter(f=>f.type==='performance-report-representative')
 assert.equal(selected.length,1)
 assert.equal(JSON.parse(fs.readFileSync(root+'/out/'+selected[0].file)).categories.performance.score,.7)
 console.log('files',files().length,'representative',selected.length)
}else{
 const d={schemaVersion:'test-gate-decision.v1',jobId:'j',planId:'p',runId:'r',state:'passed',nodes:[{nodeId:'n',kind:'test',mode:'blocking',effect:'passed',reason:'probe'}],reviews:[],resultDigest:'sha256:'+'0'.repeat(64)}
 const trace=root+'/trace'
 const ctx={contract:{config:{agent:'a',testAgentEnabled:true,policyPath:'p',policyProject:'fixture'},lease:{attempt:{runId:'r',attemptNumber:1,stageId:'s',attemptId:'id'}}},invoke:async(k,v)=>{
 const id=v.resource.canonicalId
 const value=JSON.stringify(v.payload)
 const hash=crypto.createHash('sha256').update(value).digest('hex')
 fs.appendFileSync(trace,JSON.stringify({k,id,hash})+'\n')
 if(step==='crash'&&k===(mode==='dispatch'?'runtime.dispatch':'artifacts.write'))process.exit(41)
 if(k==='test.plan.execute')return {...d,decisionDigest:remotePlanDigest(d)}
 if(k==='runtime.dispatch')return {result:{outcome:'passed',summary:'ok',failureClass:'none',findings:[]}}
 if(k==='lint.execute')return {report:report()}
 return {artifact:{id,digest:hash}}
 }}
 const r=mode==='lint'?await executeFull({project:'fixture',workingDirectory:'.'},ctx):await execute({task:'T',gateId:'g',providerPlan:{repositoryRoot:'/repo',revision:'a'.repeat(40),plan:{planId:'p'}}},ctx)
 const rows=fs.readFileSync(trace,'utf8').trim().split('\n').map(JSON.parse)
 const writes=rows.filter(x=>x.k==='artifacts.write')
 assert.deepEqual(writes[0],writes[1])
 assert.equal(r.outcome,mode==='lint'?'request_fix':'passed')
 assert.equal(r.artifacts.length,mode==='lint'?1:2)
 assert.equal(rows.filter(x=>x.k==='runtime.dispatch').length,mode==='lint'?0:mode==='gate'?1:2)
 console.log(r.outcome,rows.map(x=>x.k),r.artifacts.length)
}
```
