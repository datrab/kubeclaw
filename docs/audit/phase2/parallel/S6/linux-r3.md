# S6 · Runde 3 · Linux-Gegenproben

Produkt D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`. Paket, Originalfrage, AC-Bezug und Belegcommit über die gleichnamige Zeile in results.csv. Die R3-Kürzel bezeichnen diese Ergänzungen. Keine pauschale Übernahmeentscheidung.

Ops-MCP, aktuelle Pods über namespace_overview ermittelt. Nova agent-nova-5c56968fc4-vf5fz (kubeclaw) liefert Node 24.24.0, npm 12.2.3, TypeScript 6.0.3, go1.27.5 linux/amd64, gofmt unter /usr/local/go/bin, Helm 3.22.2, shfmt 3.15.0, Python 3.13.5, Git 2.47.3 und Ajv 8.20.0. Buster agent-buster-7d9f5fd965-tqqbp (buster-v2-runtime) liefert Node 26.15.0, npm 12.2.3, Git 2.39.5 und Playwright 1.66.0. Die drei über PLAYWRIGHT_BROWSERS_PATH=/ms-playwright aufgelösten Browserpfade existierten. Kein erneuter Drei-Browser-Betriebstest. Geprüft über Versionsbefehle, command -v, Paketversion und fs.existsSync. Auf beiden kein psql, initdb, redis-server, docker oder podman im Suchpfad. Kein delegierter Testpool. Windows Node 24.24.0, Git 2.56.0.windows.4. Der python-Alias war bei meiner Prüfung nicht ausführbar.

Pro Pod neues mktemp -d, umask 077, env -i mit PATH, HOME und TMPDIR im temporären Verzeichnis, LANG=C.UTF-8, GOTOOLCHAIN=local, GOMAXPROCS=1, GOPROXY=off und Browserpfad. nice -n 15. Keine Live-Clients, produktiven Daten, Deployment- oder Pipeline-Aufrufe. Eingaben für Anwendungsproben synthetisch. Abruf https://codeload.github.com/datrab/kubeclaw/tar.gz/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9 in beide Arbeitsbereiche. Beide SHA-256-Prüfungen gegen fe38d5c6c8fce43ac99465e6e97e08d1b9b8157cd475185338a4c6063c1a20c4 bestanden. Für Wiederholung Archiv ab D mit --strip-components=1 nach src entpacken, im Folgenden grundsätzlich in src starten. Auf Nova keine Releasehistorie benötigt, nur releases/values. Buster verwendete skills, contracts, package.json, scripts, tests und tsconfig.base.json.

In der Kopie node_modules/@kubeclaw anlegen, für ajv, ajv-formats und js-yaml einzelne Links zu /opt/kubeclaw-tools/node_modules auf Nova bzw. /app/node_modules auf Buster. Nova ebenso für typescript. Für Workspace-Links mit node -e ausführen.

```js
let fs=require('fs'),path=require('path')
for(let p of fs.globSync(['skills/**/package.json','contracts/**/package.json'])){
 let n=JSON.parse(fs.readFileSync(p)).name
 if(n?.startsWith('@kubeclaw/')&&!fs.existsSync('node_modules/'+n))
  fs.symlinkSync(path.resolve(path.dirname(p)),'node_modules/'+n)
}
```

Die Blöcke einzeln ausführen. Jeder Ops-Aufruf blieb auf höchstens 27 s begrenzt, Ausgabe unter 65536 Bytes. Keine automatische Wiederholung von Zeitüberschreitungen. Der erste zu lange Übertragungsbefehl für die TLS-Probe ergab INVALID_ARGUMENT ohne angelegte Datei oder Log. Getrennte kürzere Dateiteile und Ausführung funktionierten.

## R3-N1 · A05-P005 K06/K08, A05-P006 K08/K10, A03-P012 K09

Nova. AC05-W2, AC05-N und AC12-D. Soll keine zweite Zulassung oder geänderte Auftragsidentität nach Unterbrechung. Ein zurückgelesenes Resultat muss an den ursprünglichen Versuch gebunden bleiben. Kein echter Worker gestartet.

```sh
f=tests/verification/reliability
node --test --test-name-pattern='^new-admission|^journal binds|^process archive' "$f/worker-native-journal.test.mts"
node --test --test-name-pattern='^V3 explicitly|^native contract' "$f/worker-native-contract.test.mts"
head -18 "$f/worker-native-journal.test.mts" > "$f/r3.mts"
```

Den folgenden Block an r3.mts anfügen. Dann `for n in save seal replay foreign; do node "$f/r3.mts" "$n" || echo $?; done`.

```ts
const n = process.argv[2], root=path.resolve('r3-attempt')
const j = new NativeAttemptJournal(root,limits)
const e = prismNativeAttempt('render',artifact,'admission-precondition')
if(n==='save') await fs.writeFile('r3-envelope',JSON.stringify(e))
const a=JSON.parse(await fs.readFile('r3-envelope','utf8'))
if(n==='foreign'){a.operation.values={...a.operation.values,unexpected:true};a.attemptSpecDigest=workerAttemptSpecDigest(a)}
try{await j.withAttempt(a,async c=>{
 console.log(n,c.newlyAccepted,!!(await j.readResult(a)))
 if(n==='save')process.exit(31)
 if(n==='seal'){await j.seal(a,interruptedNativeWorkerResult(a,new Date(c.acceptedAt),'TEST_NOT_LAUNCHED',null,true));process.exit(32)}
})}catch(err){console.log(err.message.slice(0,135))}
```

3/3 Originalfälle inkl. Konflikt, Quota und veränderter Ausgabe sowie 2/2 Vertragsfälle inkl. abgelehnter falscher Einheiten bestanden. Originaltest OID cfa5d6850458b25aa3abeb9cc4017c3d323bc0fb. Beobachtete Folge save true false, Exit 31. seal false false, Exit 32. replay false true, dann WORKER_NATIVE_JOURNAL_IDENTITY_CONFLICT. Ein erster ungeeigneter Vergleich mit String statt Operation scheiterte bereits an der Schemaform. Für den entscheidenden vierten Schritt anschliessend nur values verändert und Digest neu berechnet. Das Journal trägt zur Wiederverwendung bei. Weder Besitz nach einem echten Kernelabbruch noch Bindung an NRI oder Taskspitzen sind damit belegt.

## R3-N2 · A07-P002 K10 · AC2-A · Vorschlag PASS

Buster auf dem Node-Pin 26.15.0. Unter src/skills/common/plugins/state-store `node tests/live-function.test.ts && node tests/package-boundary.test.mjs`. Beide liefern ok=true. Live-Test prüft Wiederholung, Widerspruch, geordnete Lesefolge, 0600, Grenzfehler und Abbruch vor Wirkung. Der zweite Test prüft lediglich die Paketgrenze. OIDs für die beiden Tests und src/adapter.ts 932a0ffe3216ca331538e0b2eb3eb620a0eded2a, 737f1d8aacdf45d86e6ba3691156eff14beb0e7d und 1990f8fa83e544f7bde1fb9be604c28f55c61682.

```sh
# Ab Elternverzeichnis von src, unabhängiges Werkzeugverzeichnis
mkdir compiler; cd compiler; npm install --ignore-scripts --no-audit --no-fund --fetch-retries=0 --fetch-timeout=6500 --cache "$HOME/npm" typescript@6.0.3 @types/node@24.19.5 >../npm-log 2>&1 || { head -c 320 ../npm-log;exit 1; }; cd ../src; ln -s ../../compiler/node_modules/@types node_modules/@types; ln -s ../../compiler/node_modules/typescript node_modules/typescript; cd skills/common/plugins/state-store; node ../../../../node_modules/typescript/bin/tsc -v; node --max-old-space-size=256 ../../../../node_modules/typescript/bin/tsc --noEmit -p tsconfig.json > "$HOME/ts" 2>&1 && echo OK || echo $?; head -c 425 "$HOME/ts"
```

TS 6.0.3 und @types/node 24.19.5, Exit 0 ohne Diagnose. Zusatzprobe im Paket als r3.mjs mit `node r3.mjs write || echo $?; node r3.mjs replay; node r3.mjs again`. Soll ein bestätigter Eintrag nach Verlust der Antwort, identische Sequenz, keine weitere Anlage. Ist Exit 31 nach erstem Append, replay false 1 1, again false 1 1. Konflikt und Modus in beiden Prozessen bestätigt.

```js
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {pathToFileURL} from 'node:url'
const root=path.resolve('fixture3')
const { activate } = await import(pathToFileURL(path.resolve('src/adapter.ts')).href);
const adapter = activate({
  registration: {},
  config: { root, maxEntryBytes: 512 },
  async emit() {},
  async invoke() { throw new Error('unexpected dependency'); },
});
const attempt = { runId: 'run:test', stageId: 'stage:test', attemptId: 'attempt:test', attemptNumber: 1 };
const signal = new AbortController().signal;
const fenced = { fence: { assertCurrent() {} } };
const request = (capability, operation, idempotencyKey, payload = {}) => adapter.invoke({
  ...fenced,
  request: {
    requestId: `request:${idempotencyKey}`,
    idempotencyKey,
    attempt,
    capability,
    operation,
    resource: { type: 'state.namespace', canonicalId: 'plugin.test/run' },
    payload,
  },
  signal,
});


const mode=process.argv[2]
await adapter.ready()
const res=await request('state.append','append','append:one',{status:'started'})
assert.equal(res.appended,mode==='write')
assert.equal(res.entry.sequence,1)
if(mode==='write')process.exit(31)
await assert.rejects(request('state.append','append','append:one',{status:'other'}),/STATE_IDEMPOTENCY_CONFLICT/)
const r=await request('state.read','read','check')
assert.deepEqual(r.entries.map(e=>e.value),[{status:'started'}])
assert.equal(fs.statSync(path.join(root,'records','store.json')).mode&511,384)
console.log(mode,res.appended,res.entry.sequence,r.entries.length)
await adapter.shutdown()
```

Kein Ersatz des Datei-Stores oder von fsync und Locks. Wie im Original ist das Fence-Objekt eine Testvorgabe. Der Vorschlag gilt nur für die Testbarkeit dieses Adapters und seinen erneuten Zugriff, nicht für den Besitz des Hosts oder die Sicherheit des gesamten Workflows.

## R3-N3 · A04-P011 K06/K10 · AC11-D

Nova. Der Abbruch nach dem ersten Rename wird deterministisch durch Selbstaustritt ausgelöst, ohne Signale an fremde Prozesse. Erwartet alter Commitzeiger, keine Annahme des Mischstands, anschliessend vollständige neue Generation. Alle vier Zustandsassertionen bestanden, 1157 ms Testzeit. Der Eingriff ändert den Testprozess. Er ersetzt nicht den noch fehlenden SIGKILL-Fall aus Runde 2.

```sh
cd src; f=tests/skills/nova/project_setup; head -26 "$f/scaffold-publication.test.mjs" > "$f/pair3.mjs"
cat >exit3.mjs <<'EOF'
import fs from 'node:fs/promises'
const rename=fs.rename
fs.rename=async(...args)=>{const r=await rename(...args);if(args[1].endsWith('/.swarm/progress.json'))process.exit(45);return r}
EOF
cat >>"$f/pair3.mjs" <<'EOF'
test('interrupted rename',()=>fixture(async({swarm,args,run,value,save})=>{
 const pointer=path.join(swarm,'.scaffold-publication/current.json'),committed=fs.readFileSync(pointer)
 value.description='Second generation';save()
 const child=spawn(process.execPath,['--import=./exit3.mjs',...args,'--apply'],{stdio:'inherit'})
 const [code]=await once(child,'close');assert.equal(code,45)
 assert.deepEqual(fs.readFileSync(pointer),committed)
 assert.throws(()=>scope(swarm),/TEST_PLAN_PIPELINE_INVALID/)
 assert.equal(readPublishedPair(swarm,names,false)[0].description,'Published first')
 run('--apply');assert.equal(readPublishedPair(swarm,names)[0].description,'Second generation');assert.equal(scope(swarm).project,'demo')
}))
EOF
node --test "$f/pair3.mjs" > "$HOME/pair" 2>&1 || :
```

## R3-N4 · A17-P008 K06/K08, A03-P003 K08 · AC17-08-A/E

Nova. Im Verzeichnis skills/common/plugins/openclaw-agent-observer nach `node scripts/sync-contract.mjs` die Originalkontrollen `node --test --test-name-pattern='^actual observer preserves|^queue rejection' tests/remediation.test.ts` ausführen. 2/2 bestanden. Dann `head -18 tests/remediation.test.ts >tests/r3.ts`, folgenden Block anfügen und `node tests/r3.ts` in zwei getrennten Prozessen aufrufen.

```ts
const o=observer()
try{
 for(let i=0;i<2;i++)o.instance.handleHook('llm_output',{runId:'r',modelCallId:'a',response:'first'})
 await o.instance.flush()
 const ev=JSON.parse(String(o.writes[0].at(-1)))
 console.log(o.writes.length,ev.identity,ev.payload.response)
}finally{await o.instance.stop()}
```

Soll gleiche Eingabe im Prozess einmal ausgeben und klären, ob der Schutz den Prozess überlebt. Jeweils ein XADD-Aufruf am Recording-Client mit run_id r, model_call_id a und response first. Bei zwei Starts zwei Aufrufe für dieselbe fachliche Identität. Keine Aussage über tatsächliche doppelte Redis-Einträge oder fremde Leserechte. Falls der Strom nur Diagnostik trägt, genügt möglicherweise eine sichtbare Deduplizierung beim Leser. Für verbindliche Zustellung eine dauerhafte Identität am Empfänger nachweisen. Der Test verwendet ausschliesslich erfundene Inhalte.
