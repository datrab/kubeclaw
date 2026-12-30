# Go-Modulpaare und OpenClaw Observer

Revision D, Originale über blocked.csv. Windows, Node 24.24.0.

## AC-S6-GM · Teilnachweis, BLOCKED

A18-P002/P003/P004 K08, P003 K10, P009 K09, P010 K11, P011/P016 K03 und A19-P001/P005/P009/P011/P012/P027 K09, P006/P007/P013/P024/P025/P029/P031/P032 K08, P008/P026/P028 K11, P030 K05. Jeweils nur Ausgangsbestand für Build, Pinvergleich und Cachetests. P010 aus A19 und A18-P006 sind keine eigenen Prüfaufträge. Die Dateien sind Eingaben des jeweiligen Modulpaars.

`node mods.mjs`. Erwartung je geparster Anforderung ein h1-Eintrag für Modul und go.mod, keine Doppelschlüssel, Erkennung je einer angehängten Dublette und eines abgeschnittenen Hashwerts. Alle 28 Gegenproben erkannten den Fehler. Reihenfolge Verzeichnis, Sum-Zeilen, erkannte Anforderungen, fehlender Modul- und fehlender go.mod-Eintrag.

```text
docker/go-tools 36 10 0 0
docker/runtime-binaries/buildkit 1483 214 0 0
docker/runtime-binaries/helm 590 113 0 0
docker/runtime-binaries/kubeconform 108 9 0 0
docker/runtime-binaries/kubectl 363 83 0 0
docker/runtime-binaries/rootlesskit 521 34 0 0
docker/runtime-binaries/runc 232 28 0 0
docker/runtime-binaries/shfmt 42 6 0 0
docker/runtime-binaries/tflint 1491 165 0 0
docker/runtime-binaries/trivy 2408 395 0 0
ops/pod/gh-build 611 168 0 0
ops/pod/helm-build 744 174 0 0
ops/pod/kubectl-build 278 85 0 0
tools/ops-mcp/hubble 410 141 0 0
```

Der einfache Zeilenleser ist kein Go-Parser. Kein Nachweis der effektiven MVS-Auswahl, der Hashwerte an den Modulbytes, des Pinwechsels, der 260 zusätzlichen Zeilen aus A18-P003 oder der Buildkosten. Jeweils mit projektspezifischem Go, Modulcache und dem im Bericht genannten Build wiederholen. Erst mit heruntergeladenen Bytes `go mod verify` je Verzeichnis, danach Binary und Verbraucher prüfen.

```js
import fs from 'node:fs'
import assert from 'node:assert/strict'
const roots=["docker/go-tools","docker/runtime-binaries/buildkit","docker/runtime-binaries/helm","docker/runtime-binaries/kubeconform","docker/runtime-binaries/kubectl","docker/runtime-binaries/rootlesskit","docker/runtime-binaries/runc","docker/runtime-binaries/shfmt","docker/runtime-binaries/tflint","docker/runtime-binaries/trivy","ops/pod/gh-build","ops/pod/helm-build","ops/pod/kubectl-build","tools/ops-mcp/hubble"]
for(const dir of roots){
 const mod=fs.readFileSync(dir+'/go.mod','utf8'),lines=fs.readFileSync(dir+'/go.sum','utf8').trim().split(/\r?\n/)
 function check(rows){
 const seen=new Set()
 for(let row of rows){
 const [p,v,h,...rest]=row.split(' ')
 assert.equal(rest.length,0)
 assert.ok(p&&v.startsWith('v')&&/^h1:[A-Za-z0-9+/]{43}=$/.test(h))
 const k=p+' '+v
 assert.ok(!seen.has(k))
 seen.add(k)
 }
 return seen
 }
 const seen=check(lines)
 assert.throws(()=>check([...lines,lines[0]]))
 assert.throws(()=>check([lines[0].slice(0,-1)]))
 const required=[...mod.matchAll(/^(?:require |[ \t]+)(\S+) (v[^\s]+)(?:\s+\/\/ indirect)?[ \t]*$/gm)].map(x=>x[1]+' '+x[2])
 console.log(dir,lines.length,required.length,required.filter(x=>!seen.has(x)).length,required.filter(x=>!seen.has(x+'/go.mod')).length)
}
```

## A17-P008 K10/K12 · AC17-08-A und E · BLOCKED

Erwartung frische Generierung, identische Kopie, sauberer Wechsel zur externen Quelle, Abweisung bei fehlender kanonischer Quelle, danach Konfiguration, Live-Callbacks, Paketgrenze und Replay. Node 24.24.0, TypeScript 6.0.3, @types/node 25.9.5 aus lokalem Cache statt 24.19.5. Für dessen undici-types-Abhängigkeit die 43 von types/index.d.ts relativ erreichbaren Deklarationen von nodejs/undici v7.24.0 als node_modules/undici-types. TMP und TEMP im isolierten D-Baum. Kein npm im PATH. Aus dem Pluginverzeichnis skills/common/plugins/openclaw-agent-observer:

```powershell
node tests/clean-build.test.mjs
(Get-Content -Raw tests/clean-build.test.mjs).Replace("typescript/bin/tsc","typescript/lib/_tsc.js") | Set-Content tests/clean-win.mjs
node tests/clean-win.mjs
node --check scripts/build.mjs
node --check scripts/sync-contract.mjs
node scripts/sync-contract.mjs
node ../../../../node_modules/typescript/lib/_tsc.js --noEmit -p tsconfig.json
node tests/config.test.mjs
node tests/live-function.test.ts
node tests/package-boundary.test.mjs
node --test tests/remediation.test.ts
```

Unverändertes clean-build stoppt im ersten Build bei spawnSync bin/tsc ENOENT trotz vorhandener Datei. Windows startet den Erweiterungslosen nicht wie einen Unix-Shebang. Mit der einzigen Änderung am Compilerpfad nutzt das Original-Buildskript seinen JS-Zweig. Alle drei Assertionsgruppen einschliesslich Bereinigung von stale.ts/stale.js und Negativlauf erfüllt. Beide Syntaxproben, Synchronisation und Typprüfung erfolgreich. Konfiguration und Paketgrenze melden ok, Live-Funktion bestätigt pass/fail/crash. Sechs Remediation-Fälle bestanden, darunter Queue-Zurückweisung mit erneutem Einreihen und Deduplikation. Auch direkter Lauf ohne --test 6/6. Keine Produktionsereignisse. Unveränderter Gesamtbefehl mit Pin und Gateway-/Redis-Replay aus E bleiben offen. Aus diesem Adaptertest folgt weder K06 noch eine Bestätigung der README für den kompletten Befehl.
