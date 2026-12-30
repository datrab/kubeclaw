# S6 · Node, Verträge und Wiederanlauf

21 Kriterien aus 11 Paketen. Vorschläge für 1 PASS, 2 FINDING und 18 BLOCKED. S6-N01 ist neu. Der zweite FINDING betrifft einen bereits dokumentierten SDK-Buildfehler. Keine Freigabe für eine Betriebsumgebung. Keine Produktänderung.

## Zuordnung der Nachweise

Für alle folgenden AC gilt Produkt D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`. Der Tabellenverweis gilt jeweils für alle K und AC des Pakets. Alle Originalbewertungen bleiben erhalten.

| Paket | Kriterien | Beleg | Belegcommit |
|---|---|---|---|
| A03-P016 | K11 | [S1/A03-P016.md](https://github.com/datrab/kubeclaw/blob/35172db571da0169b6f9589049a714d4d71be6e7/docs/audit/phase2/parallel/S1/A03-P016.md) | `35172db571da0169b6f9589049a714d4d71be6e7` |
| A03-P017 | K05, K11 | [S1/A03-P017.md](https://github.com/datrab/kubeclaw/blob/35172db571da0169b6f9589049a714d4d71be6e7/docs/audit/phase2/parallel/S1/A03-P017.md) | `35172db571da0169b6f9589049a714d4d71be6e7` |
| A04-P005 | K05, K09 | [S3/A04-P005.md](https://github.com/datrab/kubeclaw/blob/c70c6397fed03c2e9d1dda4f66a98ce98df39798/docs/audit/phase2/parallel/S3/A04-P005.md) | `c70c6397fed03c2e9d1dda4f66a98ce98df39798` |
| A04-P011 | K02, K05, K06, K09, K10 | [S1/A04-P011.md](https://github.com/datrab/kubeclaw/blob/f6d23355d29ab25e81c73f79fc5f1cec8154072d/docs/audit/phase2/parallel/S1/A04-P011.md) | `f6d23355d29ab25e81c73f79fc5f1cec8154072d` |
| A04-P014 | K05, K06, K09 | [S1/A04-P014.md](https://github.com/datrab/kubeclaw/blob/f6d23355d29ab25e81c73f79fc5f1cec8154072d/docs/audit/phase2/parallel/S1/A04-P014.md) | `f6d23355d29ab25e81c73f79fc5f1cec8154072d` |
| A04-P020 | K03 | [S1/A04-P020.md](https://github.com/datrab/kubeclaw/blob/f6d23355d29ab25e81c73f79fc5f1cec8154072d/docs/audit/phase2/parallel/S1/A04-P020.md) | `f6d23355d29ab25e81c73f79fc5f1cec8154072d` |
| A07-P002 | K10 | [S2/A07-P002.md](https://github.com/datrab/kubeclaw/blob/f3b2a2d66d1b34c68519973242d09da29626dfe9/docs/audit/phase2/parallel/S2/A07-P002.md) | `f3b2a2d66d1b34c68519973242d09da29626dfe9` |
| A07-P003 | K09 | [S1/A07-P003.md](https://github.com/datrab/kubeclaw/blob/91ec408db940d0b024642d55f6a7680ebb8e81e9/docs/audit/phase2/parallel/S1/A07-P003.md) | `91ec408db940d0b024642d55f6a7680ebb8e81e9` |
| A07-P005 | K08, K09 | [S5/A07-P005.md](https://github.com/datrab/kubeclaw/blob/5c12855cb83d7eb8deb21928759ca6fecb450de5/docs/audit/phase2/parallel/S5/A07-P005.md) | `5c12855cb83d7eb8deb21928759ca6fecb450de5` |
| A07-P006 | K09, K10 | [S2/A07-P006.md](https://github.com/datrab/kubeclaw/blob/72d6ed414e54d71743883d6d3a8e106d95c5c375/docs/audit/phase2/parallel/S2/A07-P006.md) | `72d6ed414e54d71743883d6d3a8e106d95c5c375` |
| A17-P014 | K10 | [S1/A17-P014.md](https://github.com/datrab/kubeclaw/blob/8f4fdf83c2dbf2d88bf5de0ebb205a90c453d18f/docs/audit/phase2/parallel/S1/A17-P014.md) | `8f4fdf83c2dbf2d88bf5de0ebb205a90c453d18f` |

Windows x64 10.0.26200, Node 24.24.0 statt NODE_BASE 26.15.0, TypeScript 6.0.3, Ajv 8.20.0, ajv-formats 3.0.1. @types/node 25.9.5 statt Lock 24.19.5. Lokale Werkzeugkopien mit Versions- und Funktionsprüfung, keine Integritätszusage für eine vollständige npm-Installation. pnpm 11.25.0 mit isoliertem Cache und ohne Installationsskripte scheiterte an ERR_PNPM_META_FETCH_FAIL, Registry-DNS ENOTFOUND. Quellpfade einzeln aus D mit Git-Blob-ID gegen inventory.csv geprüft. Wegwerfkopie mit selektiv geladenen Workspaces und Testdaten. Projektlinks scheiterten mit EPERM. Für TypeScript lokale Kopien der Paketverzeichnisse, für Node Auflösung über exportierte Einstiegspunkte mit link.mjs. Keine Pipeline gestartet.

Reproduktion im Wurzelverzeichnis einer frischen isolierten D-Kopie mit eigenem TEMP und TMP, Fixture-Skripte aus dem Anhang dort ablegen. Bei installierten D-Workspaces entfällt der reine Auflösungshook. `N` steht für `node --import ./link.mjs`, `S` für `node --import ./link.mjs --import ./serial.mjs`, `T` für `node ../node_modules/typescript/lib/_tsc.js` (entspricht tsc 6.0.3). S ersetzt nur FileMutex.withLock durch eine serielle, nicht rekursive Ausführung. Echtes Dateijournal, Hashes und Datenpfade bleiben erhalten. Damit keine Aussage über Prozesskonkurrenz, haltbare Sperren oder Linux. Messungen in Millisekunden und KiB maximalem Prozess-RSS einschliesslich Vorbereitung, ohne Kindprozesse. Einzelmessungen ohne SLA, soweit nicht anders angegeben.

## Nachweise

### A03-P016 K11 und A03-P017 K05/K11 · BLOCKED

AC16-E, AC17-A/B/E. `node contracts/telemetry/v1/tests/contracts.test.mjs` soll die 122 Dokumente kompilieren und fehlende, null und dezimale Werte bis zum Go-Roundtrip prüfen. Original wirft MissingRefError für `../envelope.schema.json#/properties/agent_id` ab `agent.delivery.target.payload.v1`. Bekannter Befund S5-A03-P028-F03. `node scripts/generate-telemetry-contracts.mjs --check` endet hier bei spawnSync gofmt ENOENT. Die alte Generatorbestätigung auf Linux ist davon unberührt.

AC-S6-Wire. Test als benachbarte s6.mjs kopieren, ausschliesslich `ajv.compile(original)` durch `ajv.compile(resolveSchema(original, sources))` ersetzen, Compilerpfad auf `path.join(root,'../node_modules/typescript/lib/_tsc.js')` setzen. Ab der ersten Schleife über telemetry_types.go bis unmittelbar vor `} finally` durch `console.log({compiled,wire:vectors.length,ts:tsWithoutEnvelope.length});` ersetzen, Funktion withoutIds beibehalten. `node contracts/telemetry/v1/tests/s6.mjs` ergibt 122 kompilierte Dokumente, 4848 erzeugte Wire-Vektoren und 4793 TS-Einträge mit erfolgreicher strikter Typprüfung einschliesslich Negativfällen. Keine Go-Ausführung. Nach Klärung relativer Registrierung Originaltest mit Go und gofmt wiederholen und für K05 ein zusätzliches optionales Feld über neuen Sender und alten Leser in beiden Sprachen nachweisen.

### A04-P005 K05/K09 · BLOCKED

AC05-R und AC-S3-04-M. `node scripts/docs-publication.mjs dependency-report` sollte gemäss scripts/tests/plugin-dependency-boundaries.test.mjs Z.181–189 einen lesbaren Bericht liefern. Ist Usage für build/check/generate, Z.6, bestehendes F02. `node scripts/plugin-registration-dependencies.mjs` stoppt beim Import der TypeScript-Bibliothek durch plugin-source-closure.mjs. Lokaler Compiler vorhanden, Compiler-API und entities fehlen. `pnpm add --ignore-scripts --save-exact typescript@6.0.3 entities@9.0.0 markdown-it@15.0.3 sanitize-html@2.18.2` mit eigenem Store und Cache scheitert beim Registry-Abruf. Keine neue Bestätigung der 68 Zuordnungen. Nach geklärtem Einstieg und vollständigem Modulstand zusätzliche Providerregel bis zur gerenderten Verknüpfung prüfen. Normal- und Grenzfall bei leerem und warmem Cache mit je 68 Zuordnungen gegen vereinbarte Zeit- und Speichergrenzen messen.

### A04-P011 K02/K05/K06/K09/K10 · BLOCKED

AC11-A und AC-S6-TTL. `N tests/verification/contracts/check-plugin-system-v2-platform-config.mjs` erfüllt die Assertions zur Pfadauflösung, unveränderlichen Objekten, TTL 300000 und Ablehnung von 59999. `S ttl.mjs` lädt denselben Eingabesatz mit 60000 und ohne TTL. Test übergibt den Ausdruck aus engine-runtime.ts Z.82 an den FileResourceLockManager mit kontrollierter Uhr. Wie erwartet ist assertCurrent eine Millisekunde vor Ablauf gültig und bei 60000 bzw. 300000 ab Zeitnull RESOURCE_LOCK_EXPIRED. Lebender Halter blockiert einen zweiten Besitzer auch dann mit RESOURCE_LOCKED. Nach release erhält dieser Token 2. Neues Feld additionalPolicy wird mit PLATFORM_CONFIG_INVALID abgelehnt. Dem Consumer fehlt dafür ein Vertrag. Reale Engine-Verdrahtung einschliesslich Erneuerung und einer neuen optionalen Regel samt Fallback bleibt mit Linux-Lock nachzuweisen.

AC11-C/D und AC-S6-Pair. `N pair.mjs 0` liest 67 108 864 Byte als identische Zeichenfolge in 96,85 ms, 414216 KiB. Publikation stoppt nach 146,74 ms bei EPERM fsync, kumulative Spitze 548856 KiB. `N pair.mjs 1` weist ein Byte mehr erwartungsgemäss mit PUBLISHED_PAIR_FILE_INVALID und PUBLISHED_PAIR_SIZE_EXCEEDED ab (5,58/108,24 ms, 348576/483312 KiB). `NODE_OPTIONS=--import=./link.mjs node --test tests/skills/nova/project_setup/scaffold-publication.test.mjs` mit Git und temporärem Fixture erreicht vier Fälle, 0/4 bestanden. Erster --apply scheitert an Verzeichnis-fsync, kein Nachweis für teilweise Veröffentlichung. Auf Linux mit flock und Verzeichnis-fsync alle vier Fälle einschliesslich Abbruch und zwei Schreibprozessen samt Wartezeit wiederholen.

### A04-P014 K05 PASS · K06 FINDING · K09 BLOCKED

AC14-A/B. `N tests/verification/contracts/check-plugin-system-v2-installation.mjs` installiert, wiederholt und entfernt wie erwartet. Assertion Z.107 vergleicht Unix-Pfad mit Windows-Trenner im tatsächlich ausgelösten PLUGIN_INSTALL_MODULE_INVALID. Bekannte Plattformgrenze.

AC-S6-Format. `N s6.mjs format` erweitert das Installationsfixture um Observer und ReportAdapter neben Stage und Testprovider. Alle vier Registrierungswege je als js, ts, mjs und mts installiert. In Discovery entsprechen alle 16 Modulpfade dem Eingabemanifest und alle vier Inhaltsdigests dem Installationsresultat. Zusätzlicher externer Capability-Adapter wie vorgesehen PLUGIN_INSTALL_EXTERNAL_ADAPTER_UNSUPPORTED. PASS für Erweiterung per Fixture bis Discovery. Keine Aussage über neue API-Version, Aktivierung oder Ausführung.

AC-S6-Race, **S6-N01**. `N s6.mjs race` lässt zwei Prozesse dasselbe Paket bis unmittelbar vor das echte rename kopieren. Beide sollen wie ein serieller identischer Retry dasselbe Ergebnis erkennen. Beobachtet in zwei Läufen jeweils eine erfolgreiche Veröffentlichung und eine Ausnahme EPERM bei rename, genau eine entdeckbare Kopie. Der Testprozess fängt die Ausnahme zur Protokollierung ab. Späterer Retry liefert denselben Digest d8e6f5d9… und leeres Staging. `N s6.mjs abort` beendet den wartenden Prozess vor rename. Zweimal vor Neustart null sichtbare Pakete, nach Retry eines mit gleichem Digest, eine liegengebliebene Staging-Kopie. Kein Nachweis für verlorene Nutzdaten. Ursache in foundation/packages/install.ts Z.183–217, Zielprüfung vor Kopie, keine erneute Gleichheitsprüfung nach Rename-Konflikt, finally wird beim Prozessabbruch nicht erreicht. Vorschlag für eine spätere Entscheidung ist der Digestabgleich nach Zielkonflikt und eine klar geregelte Bereinigung verwaister Kopien. Linux-Fehlercode und Wiederanlauf getrennt nachprüfen.

AC-S6-Count. `N s6.mjs scale - 4096` und `N s6.mjs scale - 4097`, sechs Originaldateien inklusive zwei JS-Modulen, Rest einzelne Datenbytes. Erster Lauf installiert mit richtigem Digest, 13961,73 ms und 104032 KiB. Zweiter verweigert wie erwartet mit PLUGIN_INSTALL_FILE_COUNT_LIMIT, 846,44 ms und 98572 KiB. Zeit ab fertigem Antrag ohne Ermittlung des Eingabedigest. Kein vereinbartes Zeit-/RAM-Budget oder Grenzlauf mit 4096 ausführbaren Modulen. Mit Zielprofil und Budget nachmessen.

### A04-P020 K03 · FINDING

AC420-C. `T -p skills/common/plugin-runtime/sdk/tsconfig.build.json` soll die importierbaren Deklarationen ohne Diagnose erzeugen. Nach Bereitstellung des Pipeline-Test-Gate-Workspace 20 TS2591 und einmal TS2322 (review-subject.ts Z.69). Entspricht bekanntem S1-Buildbefund. Kein Fehler im Testhelfer selbst. Mit zusätzlichem `--types node` keine Diagnosen, dist/testing/index.d.ts deklariert assertNever(value: never): never. Als consumer.mts im Root `import {assertNever} from "./skills/common/plugin-runtime/sdk/dist/testing/index.js"; const f:(x:never)=>never=assertNever;` prüfen, als reject.mts nach demselben Import nur `assertNever("open");`. `T --ignoreConfig --target ESNext --module NodeNext --strict --noEmit consumer.mts` gelingt. Gleicher Aufruf für reject.mts liefert TS2345. Lokaler Compiler ohne lib.es2025.full.d.ts, deshalb ESNext wie im Produktprofil. Abweichendes Typenprofil und direkter Deklarationspfad sind keine Standardfreigabe. Nach Klärung des SDK-Buildprofils am gepinnten Workspace erneut prüfen.

### A07-P002 K10 · BLOCKED

AC2-A. In skills/common/plugins/state-store mit Auflösungshook über ../../../../link.mjs, `node tests/package-boundary.test.mjs` liefert ok true, `tsc --noEmit -p tsconfig.json` ohne Diagnose. `node --import ../../../../link.mjs tests/live-function.test.ts` soll Wiederholung, Konflikt, Lesefolge, Modus 0600 und Abbruch bestätigen. EPERM beim Verzeichnis-fsync in durable-delivery.ts Z.128 vor erster Quittierung. Wiederholung auf Linux unter Node 26.15.0 mit Originalabhängigkeiten und nach Wiederöffnung Schlüssel und Sequenz vergleichen.

### A07-P003 K09 · BLOCKED

AC7-B und AC-S6-Wait. In skills/common/plugins/wait-store `node --import ../../../../link.mjs tests/live-function.test.ts` scheitert beim Verzeichnis-fsync mit EPERM. Im Root `N wait.mjs 100`, analog 1000 und 10000. Je 20 Paare paralleler Reads mit synthetischen geklonten Store-Daten, echter Warteauftragsvalidierung und überprüfter Anzahl bzw. letzter ID. Soll vollständige Projektion, in allen Paaren bestätigt. Erster Lauf / p95 nach Rang 19 / Peak-RSS je Prozess 2,42 / 1,25 / 92104, 11,75 / 9,68 / 122924 und 86,83 / 80,01 / 385072. Keine physische Parallelitätsmessung. Ohne Store-Lock, Datenträger, Vollgrenze 256 MiB und vereinbartes Zielbudget keine Lastfreigabe. Auf Linux am realen Store mit typischem Füllstand nachmessen.

### A07-P005 K08/K09 · BLOCKED

AC-S6-Repair ergänzend zu T. `S repair.mjs 16`, analog 128 und 1024. Pro zusätzlichem Graphknoten ein Journaleintrag. Bei Budget 1 und einem vorigen lint-Auftrag lehnt authorizedRepair wie erwartet abweichenden Test-Issuer und veraltetes Ledger ab. Korrekte synthetische Freigabe erzeugt einen Auftrag. Zweimaliges recordRepairOrder erhöht den Bestand nur von 1 auf 2. Alte Freigabe danach STALE. Der Test schreibt den Auftrag direkt über FileJournal und vergleicht ihn nach Wiederöffnung vollständig. Zeit für pendingRepair / Wiederöffnung / maximaler RSS bei 17, 129 und 1025 Einträgen 6,73 / 2,81 / 81048, 8,65 / 3,79 / 81364 und 15,48 / 8,83 / 82948. Kein Nachweis der Host-Verknüpfung bis zur automatischen Quittierung. Keine echten Pipeline-Läufe. Mit Original-Linux-Mutex und dem isolierten Host-Test aus T inklusive Wiederanlauf und vereinbartem Ressourcenbudget wiederholen.

### A07-P006 K09/K10 · BLOCKED

AC6-B. `N tests/verification/contracts/check-nova-journal-scale.mts` scheitert beim ersten FileJournal an spawnSync /usr/bin/flock ENOENT. `S tests/verification/contracts/check-nova-journal-scale.mts` erreicht 16 780 648 Byte und 18 Einträge. Replay 51,52 ms, Append 1,75 ms unter 5000 ms, tail-sync vom zweiten Leser bestätigt. Kein realer Sperrpfad. Node 26.15.0, Konkurrenztest und vollständige Report-Fixture fehlen. Im isolierten Linux-Profil Originalprobe, state-ownership.test.mjs und report-evidence.test.mts gemäss AC6-B nachholen. Keine Freigabe echter Projektläufe.

### A17-P014 K10 · BLOCKED

AC17-14-C und AC-S6-Observer. `N --test tests/verification/reliability/observer-recovery.test.mts` erreicht die Runtime und scheitert beim ersten Journal an /usr/bin/flock ENOENT. `S --test tests/verification/reliability/observer-recovery.test.mts` besteht 1/1. Zwei fehlgeschlagene Versuche, drei Wiederaufbauten ohne neuen Versuch, eine gesunde Zustellung, nach gelöschtem Checkpoint delivered=1 ohne erneuten Dateieffekt oder geänderte Zustellhistorie, anschliessend 0. Gegenprobe mit identischem Dateisink und required, leere Fehlermeldung statt ENOENT. Soll keine Quittung bei Fehler. Ist zweimal started/failed, kein Sink, dennoch ein Checkpoint, delivered=1 ohne Fehler und beim Wiederaufbau 0. Reproduziert bestehenden S1-A17-P014-F01 unter serieller Einschränkung. Beide Tests mit echtem flock wiederholen.

## Reproduktionsskripte

Nur in einer separaten temporären Kopie ausführen. Für die Gegenprobe C im Verzeichnis tests/verification/reliability die Datei observer-recovery.test.mts als s6c.test.mts kopieren. Im Observer vor dem Öffnen der Datei `if (!fs.existsSync(context.contract.config.output)) throw Error('');` einfügen, best_effort durch required ersetzen. Im abschliessenden try-Block nur event('event:outage') anlegen, ersten Drain, Statusliste des deliveryPath und Anzahl der Records des checkpointPath über neue FileJournal-Instanzen lesen, Existenz von output prüfen, zweiten Drain lesen und für ersten Drain delivered=0 verlangen. finally beibehalten. `S --test tests/verification/reliability/s6c.test.mts` ergibt 1 statt 0.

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

### serial.mjs

```js
import {FileMutex} from './skills/nova/core/state/file-mutex.ts'
const held=new WeakSet()
FileMutex.prototype.withLock=function(work){if(held.has(this))throw Error("single-process-reentry");held.add(this);try{return work()}finally{held.delete(this)}}
```

### ttl.mjs

```js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const core = await import(pathToFileURL(path.resolve('skills/nova/core/src/index.ts')).href);
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'plugin-platform-v2-'));
const plugins = path.join(temporary, 'plugins');
fs.mkdirSync(plugins);

const platform = {
  schemaVersion: 'pipeline-platform.v2',
  installationRoots: ['./plugins'],
  trustedBuiltinRoots: ['./plugins'],
  externalTrust: {
    allowedSourceDigests: {},
    verifiedAttestations: {},
  },
  providers: {},
  grants: {},
  adapters: {},
  activeAdapters: [],
  observers: {},
  storageRoot: './state',
  shutdownTimeoutMs: 5000,
  effectLockTtlMs: 300_000,
  orchestratorIssuerId: 'nova',
  administrativeDecisionIssuers: [],
};

import { FileResourceLockManager } from './skills/nova/core/effects/locks.ts'
const file=path.join(temporary,'platform.json')
for(let setting of [60000,undefined]){
 fs.writeFileSync(file,JSON.stringify({...platform,effectLockTtlMs:setting}))
 const loaded=core.loadPlatformConfig(file)
 const ttl=loaded.effectLockTtlMs??300000
 let now=0
 const m=new FileResourceLockManager(path.join(temporary,String(ttl)),()=>new Date(now))
 const r={type:'test',canonicalId:'x'}
 const lock=m.acquire(r,'a',ttl)
 now=ttl-1; m.assertCurrent(lock.lockId,'a')
 now=ttl; assert.throws(()=>m.assertCurrent(lock.lockId,'a'),/RESOURCE_LOCK_EXPIRED/)
 assert.throws(()=>m.acquire(r,'b',ttl),/RESOURCE_LOCKED/)
 m.release(lock.lockId,'a');console.log(ttl,lock.expiresAt,m.acquire(r,'b',ttl).fencingToken)
}
fs.writeFileSync(file,JSON.stringify({...platform,additionalPolicy:{enabled:true}}));assert.throws(()=>core.loadPlatformConfig(file),/PLATFORM_CONFIG_INVALID/)
```

### pair.mjs

```js
import fs from 'node:fs';import os from 'node:os';import path from 'node:path'
import {readPublishedPair,publishJsonPair} from './skills/common/plugin-runtime/foundation/config/published-pair.ts'
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'s6-pair-')),names=['progress.json','pipeline.json'],n=64*1024*1024+Number(process.argv[2]),v='x'.repeat(n-3)
fs.writeFileSync(path.join(dir,names[0]),JSON.stringify(v)+'\n');fs.writeFileSync(path.join(dir,names[1]),'{}')
for(const action of ['read','write']){let t=performance.now();try{if(action==='read')console.log('equal',readPublishedPair(dir,names)[0]===v);else await publishJsonPair(dir,names,[v,{}])}catch(e){console.log(e.message)}console.log(n,action,performance.now()-t,process.resourceUsage().maxRSS)}
fs.rmSync(dir,{recursive:true,force:true})
```

### s6.mjs

```js
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {spawn} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {installExternalPackage} from './skills/common/plugin-runtime/foundation/packages/install.ts'
import {computePackageDigest} from './skills/common/plugin-runtime/foundation/registry/digest.ts'
import {discoverPackages} from './skills/common/plugin-runtime/foundation/registry/discovery.ts'
const [, ,mode,base,tag]=process.argv
const dir=(base!=='-'&&base)||fs.mkdtempSync(path.join(os.tmpdir(),'s6-test-'))
const src=path.join(dir,'source'),dest=path.join(dir,'installed')
const req=()=>{const d=computePackageDigest(src);return {actorId:'test',canonicalSource:'https://example.invalid/plugin',sourceRoot:src,installationRoot:dest,expectedDigest:d,policy:{operatorIds:new Set(['test']),allowedSourceDigests:new Map([['https://example.invalid/plugin',[d]]]),verifiedAttestations:new Map()},trustEvidence:{method:'source_digest_allowlist',verifier:'s6'}}}
const disc=()=>discoverPackages({installationRoots:[dest],trustPolicy:{trustedBuiltinRoots:[],allowedSourceDigests:new Map(),verifiedAttestations:new Map([[computePackageDigest(src),'sha256:'+'0'.repeat(64)]]),verifierId:'s6'}})
if(mode==='child'){
 const orig=fs.renameSync
 fs.renameSync=(a,b)=>{fs.writeFileSync(path.join(dir,tag),'');while(!fs.existsSync(path.join(dir,'start')))Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,20);orig(a,b)}
 try{console.log(tag,installExternalPackage(req()).contentDigest)}catch(e){console.log(tag,e.code,e.syscall)}
}else{
 const setup=fs.readFileSync('tests/verification/contracts/check-plugin-system-v2-installation.mjs','utf8').split('const source =')[1].split('try {')[0]
 Function('fs','path','temporary','const source ='+setup)(fs,path,dir)
 if(mode==='format'){
 let m=JSON.parse(fs.readFileSync(path.join(src,'plugin.json')))
 m.observers=[{id:'files',module:'dist/observer.js',export:'execute',subscriptions:['run.started'],delivery:'at_least_once',ordering:'per_run',failurePolicy:{mode:'required',maxAttempts:2,backoffMs:0,timeoutMs:1000},requiredCapabilities:[],configSchema:'schemas/config.json',checkpointSchema:'schemas/result.json'}]
 m.reportAdapters=[{id:'report',format:'s6',contractVersion:1,module:'dist/report.js',export:'execute',mediaTypes:['application/json']}]
 for(const x of [...m.observers,...m.reportAdapters])fs.copyFileSync(path.join(src,'dist/stage.js'),path.join(src,x.module))
 for(let ext of ['js','ts','mjs','mts']){
 for(let r of [m.stages[0],m.testProviders[0],m.observers[0],m.reportAdapters[0]]){let next=r.module.split('.')[0]+'.'+ext;if(next!==r.module)fs.renameSync(path.join(src,r.module),path.join(src,next));r.module=next}
 m.packageVersion='1.0.'+['js','ts','mjs','mts'].indexOf(ext)
 fs.writeFileSync(path.join(src,'plugin.json'),JSON.stringify(m));let result=installExternalPackage(req())
 let d=disc().find(p=>p.root===result.root)
 console.log(ext,d.manifest.observers[0].module,d.manifest.reportAdapters[0].module,d.manifest.stages[0].module,d.manifest.testProviders[0].module,d.provenance.package.contentDigest===result.contentDigest);fs.rmSync(result.root,{recursive:true})
 }
 m.adapters=[{id:'adapter',module:'dist/stage.mts',export:'execute',providesCapabilities:['s6.test'],requiredCapabilities:[],configSchema:'schemas/config.json'}]
 fs.writeFileSync(path.join(src,'plugin.json'),JSON.stringify(m));try{installExternalPackage(req());throw Error('unexpected adapter')}catch(e){console.log(e.message)}
 }
 if(mode==='race'||mode==='abort'){
 let children=[...Array(mode==='race'?2:1)].map((_,i)=>spawn(process.execPath,[...process.execArgv,fileURLToPath(import.meta.url),'child',dir,'ready'+i],{stdio:'inherit'}))
 let ends=children.map(c=>new Promise(r=>c.on('exit',(code,s)=>r([code,s]))))
 for(let k=0;!children.every((c,i)=>fs.existsSync(path.join(dir,'ready'+i)));k++){if(k>1000){children.forEach(c=>c.kill());throw Error('timeout')}await new Promise(r=>setTimeout(r,30))}
 if(mode==='abort')children[0].kill('SIGKILL');else fs.writeFileSync(path.join(dir,'start'),'')
 console.log('exits',await Promise.all(ends),'visible',disc().length)
 console.log('retry',installExternalPackage(req()).contentDigest,'visible',disc().length,'staging',fs.readdirSync(path.join(dest,'.staging')).length)
 }
 if(mode==='scale'){
 for(let i=6;i<Number(tag);i++)fs.writeFileSync(path.join(src,'x'+i+'.dat'),'x')
 let r=req();let start=performance.now()
 try{let result=installExternalPackage(r);console.log('installed',result.contentDigest===r.expectedDigest)}catch(e){console.log(e.message)}
 console.log('files',tag,'ms',performance.now()-start,'maxRSS KiB',process.resourceUsage().maxRSS)
 }
}
```

### wait.mjs

```js
import {activate} from './skills/common/plugins/wait-store/src/adapter.ts'
import {FileDurableRecordStore} from '@kubeclaw/plugin-foundation/observability/durable-records'
import assert from 'node:assert/strict'
let n=Number(process.argv[2]),data=Array.from({length:n},(_,i)=>({sequence:i+1,idempotencyKey:'k'+i,committedAt:'2026-01-01T00:00:00Z',payload:{schemaVersion:'wait-value.v1',wait:{schemaVersion:'wait-request.v2',waitId:'wait:'+i,kind:'signal',signalType:'approval.decided',authorizedIssuer:{type:'operator',id:'operator:test'},expiresAt:'2030-01-01T00:00:00.000Z',request:{question:'approve?'}}}}))
FileDurableRecordStore.prototype.read=async()=>structuredClone(data)
const a=activate({config:{root:process.cwd()}})
const read=async()=>a.invoke({request:{capability:'signal.wait',operation:'read'},signal:new AbortController().signal,fence:{assertCurrent(){}}})
let list=[]
for(let i=0;i<20;i++){const t=performance.now();const [left,right]=await Promise.all([read(),read()]);list.push(performance.now()-t);assert.equal(left.waits.length,n);assert.equal(right.waits.at(-1).waitId,'wait:'+(n-1))}
console.log(n,list[0],list.sort((a,b)=>a-b)[18],process.resourceUsage().maxRSS)
```

### repair.mjs

```js
import {pendingRepair,recordRepairOrder} from './skills/nova/core/lifecycle/repair-budget.ts'
import {authorizedRepair} from './skills/nova/core/lifecycle/repair-authorization.ts'
import {FileJournal} from './skills/nova/core/state/journal.ts'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
const n=Number(process.argv[2]),root=fs.mkdtempSync(path.join(os.tmpdir(),'s6-ledger-')),file=path.join(root,'orders.jsonl')
const target={id:'source',execution:{repairBudget:{categories:{lint:1},maximumOrchestratorOrders:1}},dependsOn:[]}
const initiator={id:'lint',execution:{repairCategory:'lint'},on:{request_fix:'source'},dependsOn:['source']}
const stages=[target,initiator,...Array.from({length:n},(_,i)=>({id:'s'+i,dependsOn:['source']}))]
const states=new Map([['source',{repairLedger:[{category:'lint',id:'prev'}]}]])
const waiting={attemptNumber:2,remediationCyclesUsed:2,wait:{waitId:'w',authorizedIssuer:{id:'nova'}}}
let start=performance.now()
const pending=waiting.pendingRepair=pendingRepair(stages,states,initiator,waiting,{outcome:'request_fix'},'run')
assert.equal(pending.request.invalidatedStageIds.length,n+1)
const elapsed=performance.now()-start
const signal={waitId:'w',signalType:'core.orchestrator.resume',signalId:'one',issuer:{type:'orchestrator',id:'nova'},payload:{repairAuthorization:{pendingDigest:pending.digest,reason:'one order'}}}
const auth=(s=signal,m=states)=>authorizedRepair(stages,m,waiting,s)
assert.throws(()=>auth({...signal,issuer:{type:'orchestrator',id:'other'}}),/REPAIR_AUTHORIZATION_ISSUER_INVALID/)
assert.throws(()=>auth(signal,new Map()),/REPAIR_AUTHORIZATION_STALE/)
const approved=auth()
recordRepairOrder(states,approved);recordRepairOrder(states,approved)
assert.equal(states.get('source').repairLedger.length,2)
assert.throws(()=>auth(),/REPAIR_AUTHORIZATION_STALE/)
const journal=new FileJournal(file)
for(let i=0;i<n;i++)journal.append({i})
journal.append(approved)
start=performance.now()
const read=new FileJournal(file).records()
assert.deepEqual(read.at(-1).entry,approved)
console.log({n,elapsed,records:read.length,reopenMs:performance.now()-start,maxRSS:process.resourceUsage().maxRSS})
fs.rmSync(root,{recursive:true,force:true})
```
