# Technische Reichweite und Nachträge R2

D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`. Zugriff ausschliesslich per ops_agent_exec, mit leeren Umgebungen für die Anwendungen (env -i, PATH, isolierte HOME, TMPDIR, XDG_CACHE_HOME, LANG=C.UTF-8, nice 14), kein Kube-Kontext. Abruf über https://codeload.github.com/datrab/kubeclaw/tar.gz/ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9 auf Nova und Buster, je 37’576’713 Bytes, SHA-256 fe38d5c6c8fce43ac99465e6e97e08d1b9b8157cd475185338a4c6063c1a20c4. Nur temporäre Verzeichnisse, keine Änderung laufender Dienste. Die Prüfungen referenzieren die Zeilen in results.csv über Paket und Kriterium. Soll und Ursache der jeweiligen ursprünglichen Sperre stehen dort mit Belegcommit. Alle Zeitangaben sind Einzelbeobachtungen.

## R2-E · Voraussetzungen

Windows ohne WSL-Distribution, Git 2.56.0.windows.4, Python 3.12.16, Node 24.24.0 mit SQLite 3.54.1, verfügbarer Cache TS 6.0.3, Ajv 8.20.0 und ajv-formats 3.0.1. Lokale abweichende Typversionen in build-r2.md. MSYS NtCreateDirectoryObject 0xC0000022, fsync auf schreibbarer Datei möglich, auf Verzeichnis und lesendem Handle EPERM. Temporäre Dateien und Rename nutzbar. Loopback listen gelang, lokaler Abruf EACCES. curl zu npm und Helm meldete 6. Keine Änderungen an Netzwerk oder WSL. Keine isolierte betriebliche Testinstallation festgestellt.

Über Namespace-Übersicht ermittelt und per ops_agent_exec geprüft. Nova agent-nova-5c56968fc4-vf5fz (kubeclaw) mit Node 24.24.0, npm 12.2.3, TS 6.0.3, Go/gofmt 1.27.5, Helm 3.22.2, shfmt 3.15.0, Python 3.13.5, Git 2.47.3, Bash 5.2.37 und flock. Buster agent-buster-7d9f5fd965-tqqbp (buster-v2-runtime) mit Node 26.15.0, npm 12.2.3, Git 2.39.5 und Playwright 1.66.0. Kein psql, initdb oder redis-server im Suchpfad beider Pods. npm ci im Prism-Teil stellte PGlite 0.6.3 bereit. Die Aussage über fehlendes PGlite in storage-r2.md bezieht sich auf Windows. PGlite ist kein einzelner nativer PostgreSQL-Cluster mit produktgleichen Erweiterungen. Keine bestehenden Dienste genutzt. Reproduzierbar mit command -v, --version, node -p und fs.existsSync für die installierten Tools, mktemp -d, test -w /sys/fs/cgroup (Nova negativ). Keine Delegation eines eigenen Killer-, NRI- oder Recovery-Pools. Signalprobe in R2-H3 verweigert.

Zeitlimit pro Ops-Aufruf höchstens 30 s und Ausgabe höchstens 65536 Bytes. Testlogs blieben lokal im temporären Baum, nur Auszüge gelesen. Keine automatische Wiederholung nach Timeout. Nach den Proben je null Prozesse mit Arbeitsverzeichnis unter den beiden eigenen Bäumen im sichtbaren Prozessraum. Prüfung über /proc/*/cwd ausschliesslich auf das eigene Präfix. Die genauen mktemp-Pfade wurden nach Prüfung auf physische Pfadgleichheit und Nicht-Symlink entfernt, beide Abwesenheitsprüfungen Exit 0. Keine Pod-, Dienst-, Werkzeug- oder Repositoryänderung ausserhalb der Kopien.

## R2-D · Alle 344 Positionen, paketweise Quellprüfung

Eingabe aus inventory.csv der Auditbasis. Für jedes in results.csv in Runde 1 verbliebene Paket alle zugeordneten Pfade mit Blob-ID, unabhängig von der Anzahl Kriterien. Gegenprobe in der D-Extraktion auf Nova, einschliesslich nachgeladener .gitignore. Zeilentreue UTF-8-Pfadliste (Feld 1, Paket Feld 10), `node srcprobe.cjs list >res`, erste Spalte jeweils gegen Feld 4 vergleichen. Werkzeuge wie R2-E sowie js-yaml 4.3.3. Soll kein fehlendes oder abweichendes Objekt, bei gewähltem Parser keine Diagnose. 787/787 gleich (4814617 Bytes), 159 JSON, 87 YAML ohne Chart-Templates, 356 TS/JS, 21 Go, 11 Shell und 9 Python ohne Syntaxdiagnose. 144 weitere ausschliesslich Objektabgleich. Erster langer Übertragungsversuch INVALID_ARGUMENT ohne angelegte Eingaben, anschliessend komprimierte Pfadliste in Teilen. Keine fachliche Prüfung durch Parse-Erfolg. Das Feld r2_objects nennt je Paket die Zahl nach Verfahren, nicht die Zahl funktionaler Tests. Kriterium, AC, Sollfrage, Revision und Originalbeleg sind über die Zeile gebunden.

```js
const fs=require('fs'),crypto=require('crypto'),ts=require('/opt/kubeclaw-tools/node_modules/typescript'),y=require('js-yaml'),{spawnSync}=require('child_process')
for (let f of fs.readFileSync(process.argv[2],'utf8').trim().split('\n')){
try{
 let b=fs.readFileSync(f),oid=crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex')
 let s=b.toString(),v='blob'
 try{
 if(f.endsWith('.json')){v='json';JSON.parse(s)}
 if(f.endsWith('.yaml')&&!f.includes('/templates/')){v='yaml';y.loadAll(s)}
 if(/\.(mjs|mts|tsx|ts)$/.test(f)){v='ts';let errors=ts.createSourceFile(f,s,ts.ScriptTarget.Latest,false).parseDiagnostics;if(errors.length)throw Error('TS'+errors[0].code)}
 let cmd=f.endsWith('.sh')?['bash','-n']:f.endsWith('.go')?['gofmt','-e']:f.endsWith('.py')?['python3','-c','import ast,sys; ast.parse(open(sys.argv[1]).read())']:null
 if(cmd){v=cmd[0];if(spawnSync(cmd[0],[...cmd.slice(1),f],{timeout:1500}).status!==0)throw Error('syntax')}
 }catch(e){v+='!'+e.name}
 console.log(oid,v)
}catch(e){console.log('-',e.code)}
}
```

## R2-V · A03-P002/003/004/014/015 und A04-P016/017 K09

Auf Nova wie R2-H1 mit Workspace-Links und vorab `(cd contracts/prism/v1 && node scripts/generate-validators.mjs)`. `node measure.mjs contracts/agent-observability/v1/tests/validation.test.ts contracts/delivery-manifest/v3/tests/contract.test.mts tests/verification/reliability/registry-schema-isolation.test.mjs contracts/prism/v1/tests/contracts.test.mts`. Erwartet erfolgreiche Originalprüfungen. Je Datei Exit, verstrichene ms, höchste erfasste VmHWM in KiB, erster Zähler sofern ausgegeben. undefined bedeutet kein erkannter Zähler. Je eine Messung mit Prozessstart, keine Sättigungs- oder Parallelprobe. Die Messung deckt Vertragsfamilien ab, nicht jeden Einzelfall der Pakete.

```
contracts/agent-observability/v1/tests/validation.test.ts 0 1668 87648 undefined
contracts/delivery-manifest/v3/tests/contract.test.mts 0 884 245128 ℹ pass 6
tests/verification/reliability/registry-schema-isolation.test.mjs 0 278 107656 ℹ pass 2
contracts/prism/v1/tests/contracts.test.mts 0 118 84084 undefined

```

```js
import {spawn} from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
for(let f of process.argv.slice(2)){
 let t=performance.now(),out='',max=0
 const p=spawn(process.execPath,[path.basename(f)],{cwd:path.dirname(f)})
 const m=setInterval(()=>{try{max=Math.max(max,+fs.readFileSync('/proc/'+p.pid+'/status','utf8').match(/VmHWM:\s+(\d+)/)[1])}catch{}},10)
 for(let s of [p.stdout,p.stderr])s.on('data',d=>out+=d)
 const code=await new Promise(r=>p.on('close',r));clearInterval(m)
 console.log(f,code,Math.round(performance.now()-t),max,(code?out.split('\n').find(x=>x.includes('Error')):out.split('\n').find(x=>x.includes('pass ')||x.includes('PASS')))?.slice(0,105))
}
```

A07-P003 K09 und A16-P002 K06/K09/K11. Messversuch mit demselben Skript für skills/common/plugins/wait-store/tests/live-function.test.ts, skills/common/plugins/wait-store/tests/package-boundary.test.mjs, tests/verification/reliability/operator-delivery.test.mts, tests/verification/reliability/delivery-manifest-import-boundary.test.mjs, tests/verification/reliability/delivery-manifest-v3-cancellation.test.mjs. Die ersten beiden starteten fälschlich in tests statt im Paket, MODULE_NOT_FOUND bzw. ENOENT. Der Sammelaufruf endete ohne weitere verwertbare Ausgabe (INVALID_ARGUMENT). Gesonderte Probe mit Paket-CWD und getrennten Manifestpfaden ebenfalls ohne auswertbares Ergebnis. Kein Linux-Erfolg angerechnet. Für die Zustellung siehe stattdessen R2-S04.

## R2-O · A17-P008 K10/K12 PASS, K04/K06/K08 BLOCKED · AC17-08-A/E

Nova, Node 24.24.0, TS 6.0.3 und @types/node 24.19.5. In der Kopie mit installierten Workspaces `npm test --prefix skills/common/plugins/openclaw-agent-observer` wie README Zeile 10. Erwartet Build aus frischen Quellen, Syntax, Synchronisation, Typecheck, Konfiguration, Recording-Client, Paketgrenze und Queue-Verhalten. Exit 0, observer-clean-source-build meldet actual-typescript, live-function meldet pass/fail/crash, package-boundary ok und 6/6 remediation inkl. Queue-Ablehnung ohne Verlust der späteren Annahme. Der dokumentierte Befehl und sein explizit begrenzter Anspruch sind reproduziert. Gateway-Abo, Hostaktivierung, echte Redis-Wiederöffnung und Wechselwirkung der zwei Writer sind damit nicht geprüft.

## R2-O2 · A17-P014 K10 · AC17-14-C und Originaltest

`node --test tests/verification/reliability/observer-recovery.test.mts` unter Node 24.24.0. 1/1 in 772.23 ms. Zwei Versuche bei fehlendem Dateiziel, drei Wiederöffnungen ohne weitere Versuche, nach neuem Ereignis einmaliger Dateieffekt. Entfernen nur des Checkpoints rekonstruiert delivered=1 ohne weiteren Effekt, danach 0. 

Kontrolle `node empty.cjs && node --test tests/verification/reliability/observer-empty.test.mts`. Gleiche FileJournals und installierte temporäre Fixture, required und Error mit leerem Text vor dem Schreiben. Soll keine bestätigte Zustellung bei zwei Fehlern. Ist delivered=1, failures=[], keine Datei, Checkpoint vorhanden, started/failed/started/failed. Zweiter Drain delivered=0, failures=[]. Bestätigung von S1-A17-P014-F01. Das grüne Testetikett der Diagnosevariante zählt nicht als Assertion. Die Originalsuite unterscheidet den Fall nicht. K10 als FINDING wegen dieser nachgewiesenen Lücke vorgeschlagen. Kein neuer eigenständiger Produktbefund.

```js
const fs=require('fs'),p='tests/verification/reliability/observer-recovery.test.mts'
let s=fs.readFileSync(p,'utf8').replace("mode: 'best_effort'","mode: 'required'").replace("const fd = fs.openSync","throw Error(''); const fd = fs.openSync")
s=s.slice(0,s.indexOf('    assert.equal(first.delivered'))+
`    console.log(first,fs.existsSync(output),fs.existsSync(checkpointPath),
 new FileJournal(deliveryPath).records().map(x=>x.entry.status),await runtime().drain())
`+s.slice(s.indexOf('  } finally { await adapters.shutdown'))
fs.writeFileSync(p.replace('recovery','empty'),s)
```

A17-P004 K10 ergänzend. Je `node --test tests/verification/reliability/<Datei>` vorgesehen für runtime-session-cleanup.test.mts, runtime-dispatch-profile.test.mjs und forge-workspace.test.mts. INVALID_ARGUMENT, nur Zwischenstand der ersten Datei mit acp-ack, acp-terminal, wrong-terminal, lost-spawn erfolgreich. Kein Vollzähler und keine Wiederholung. Die Retirement-Gesamtdateien umfassen auch echte Run- und Signalproben. Die Teilmenge in integration-r2.md bleibt massgebend.

## R2-P5 · Nachprüfung A15-P022 K08 · AC01

Die unabhängige Prüfung zu 1d2acec7 hat die Unterscheidung zwischen zwei Fenstern und zwei Projekten verlangt. Kopie 2 aus browser-r2.md. Erste eigene Fixture mit geänderter Projekt-ID Alpha ohne passende Dokumentkennung fand den erwarteten Titel nicht innerhalb 5 s. Keine automatische Wiederholung. Separate Prüfung über zwei Projektlinks mit unterschiedlichen Titeln und unveränderten Demo-Metadaten gelang. Für die Wertung ausschliesslich folgende dritte Probe mit schema-validierten, getrennten Projekt- und Dokumentkennungen verwenden. An studio/tests/remediation.spec.mjs im temporären Baum anhängen und `../../node_modules/.bin/playwright test --config studio/playwright-remediation.mjs -g 'S6 identities'` aus skills/prism starten. Soll alpha → beta → alpha im gleichen Browser, jeweilige URL, Überschrift und keine fremde Überschrift nach dem Wechsel. Ist 1/1 in 2.5 s, jeweils ein Frame und passende Richtung alpha0/beta0/alpha0. Wechsel über die Startseite, synthetische Projekt-API. Kein Berechtigungsnachweis für den Server.

```js
test('S6 identities',async({page})=>{
 const projects=['alpha','beta'].map(id=>({id,name:id,document_id:'doc-'+id,direction_count:3}))
 const docs={}
 for(let pr of projects){
  const d=structuredClone(fixture)
  d.meta.projectId=pr.id;d.meta.documentId=pr.document_id;d.views.home.root.children[0].props.content='Title '+pr.name;validatePrism('designDocument',d)
  docs[pr.id]=d
 }
 await page.route('**/v1/**',async route=>{
  const url=new URL(route.request().url()),s=url.pathname
  if(s==='/v1/projects')return route.fulfill({json:{items:projects}})
  for(let {id} of projects){
   if(s==='/v1/projects/'+id+'/brief')return route.fulfill({json:{request:{title:id}}})
   if(s==='/v1/projects/'+id+'/directions')return route.fulfill({json:{items:[0,1,2].map(i=>({id:id+i,title:id+i,summary:'Layout '+i,state:'proposed',source_document_id:'doc-'+id+(i||'')}))}})
   if(s.startsWith('/v1/documents/doc-'+id)&&!s.endsWith('/chat'))return route.fulfill({json:{document:docs[id]}})
  }
  return route.continue()
 })
 for(let id of ['alpha','beta','alpha']){
  await page.goto(origin)
  await page.getByRole('link',{name:id,exact:true}).click()
  await expect(page).toHaveURL(new RegExp('project='+id+'&document=doc-'+id))
  await page.waitForLoadState('networkidle')
  console.log(id,(await page.locator('body').innerText()).slice(0,125),await page.locator('iframe').count())
  const f=page.frameLocator('iframe[title="Isolated prototype preview"]')
  expect(await f.getByRole('heading',{name:'Title '+id}).isVisible()).toBeTruthy()
  await expect(f.getByRole('heading',{name:'Title '+(id==='alpha'?'beta':'alpha')})).toHaveCount(0)
 }
})
```

R2-P4 zusätzlich für A15-P017/P018. `node single.mjs studio-service ingestion-service control-product-independent control-server-config studio-proxy` in Kopie 2 unter skills/prism. Studio 7/7 in 1827 ms, 104460 KiB, Ingestion 2/2 in 1552 ms, 99308 KiB. Exit 124 nach 14 s für die Gruppe, keine weiteren Ergebnisse angerechnet. `node --test tests/preference-bridge.test.mjs` separat 1/1 in 63.48 ms. Kein pending→applied-Nachweis allein durch HTTP 202.

## R2-H4 · Nachprüfung A20-P028 K11

Auf den in R2-H1 erzeugten Dateien mit `grep -nE 'password|postgresql-secrets' ../postgresql-render.yaml` Verweise litellm-password und postgres-password bei 216/218 und Volume postgresql-secrets bei 297. `grep -E 'key: redis-password' ../redis-render.yaml` bestätigt Schlüssel. `grep -E 'trustDomain:|trust_domain' ../spire-render.yaml` zweimal trust_domain und einmal trustDomain mit kubeclaw.internal. Nur Feldnamen und öffentliche Soll-Domain verglichen, keine Betriebsdaten.

## R2-U · A18-P008 K06 · AC08-S

Zusätzliche isolierte Nova-Kopie mit den zwei einzelnen D-Dateien ops/pod/supervisor.py und test/supervisor_test.py aus dem GitHub-Repository. OIDs per git hash-object aad504dc12edbb77a52fd6c9fe612680ef5e089a und 24adf0c2557192e5e496f32470f2d18b00dd6b28 bestätigt. Python 3.13.5 im leeren Testkontext. Unter ops/pod ausführen.

```sh
python3 test/supervisor_test.py -v SupervisorTests.test_missing_regular_and_stale_paths_are_not_ready SupervisorTests.test_live_socket_is_ready_and_listener_loss_revokes_readiness SupervisorTests.test_startup_wait_is_bounded_and_shutdown_interrupts_it SupervisorTests.test_real_control_command_exit_is_preserved
```

Soll fehlende, reguläre und verwaiste Socketpfade nicht bereit, echter AF_UNIX-Listener bereit und nach Schliessung nicht mehr bereit. Warteabbruch und Exit 7 korrekt. 4/4 in 0.268 s. Die zwei Kind-Signalfälle wegen R2-H3 nicht zusätzlich auf Nova ausgeführt. Kein Login oder Start des Dienstes. Original K06 zusätzlich an PVC-Wiederherstellung gebunden, daher BLOCKED. Eigener zweiter Nova-Baum nach denselben Pfad- und Prozessprüfungen entfernt, Abwesenheit bestätigt.
