# S6 Runde 2 · Installierte Werkzeuge und Modulmetadaten

25 ergänzende Teilnachweise, alle BLOCKED. Die AC-Zuordnung steht je Gruppe in der Überschrift. Originalberichte und Belegcommits gemäss Paket und K in blocked.csv. Referenz D `ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9`. Nova, Linux amd64, Go 1.27.5, Node 24.24.0. Temporärer Unterordner mit leerer Umgebung ausser PATH, eigenem HOME, TMPDIR und Go-/npm-Caches, GOMAXPROCS=1, GOTOOLCHAIN=local, GOENV=off, GOTELEMETRY=off und GOPROXY=off. Keine Dienstzugriffe, Builds oder Netzanfragen veranlasst. Unterordner nach Pfadkontrolle entfernt, Nichtexistenz geprüft.

Für alle Vergleiche wurden die 14 Paare go.mod/go.sum unter docker/go-tools, docker/runtime-binaries/*, ops/pod/*-build und tools/ops-mcp/hubble sowie versions.json aus D extrahiert. Alle 29 Git-Blob-IDs geprüft. Programme unter /usr/local/bin sind installierte Exemplare ohne bestätigte Herkunft aus dem Build von D. Versions- und Hashübereinstimmungen belegen ausschliesslich die untersuchten Eigenschaften.

## R2-M01 · A19-P006/K11 A19-P007/K11 A19-P008/K11 A19-P013/K11 A19-P023/K11 A19-P025/K11 A19-P031/K11 A19-P032/K11

Soll sind die in R2-B08 verfolgten Pins für die tatsächlich installierten Programme. Die angegebenen Istwerte stammen aus den Versionsaufrufen und `go version -m`. Anzahl der versionierten Einträge ohne (devel) mit exaktem Pfad, Version und h1 aus go.sum und passender Anforderung aus go.mod, jeweils bezogen auf das installierte Programm. Keine Untersuchung der Modularchive.

| Aufruf | Ist | Passende Einträge | SHA256 der ausführbaren Datei |
|---|---|---:|---|
| helm version --short | v3.22.2 |111/111|81e0fe13bae27a50b1a8a3014a4883640ea95d57c0ebab89631e678b7ee72f09|
| kubeconform -v | v0.8.0 |9/9|353b8f9cf61a512b55d7050620554cb2275274a279797e38d06e303a029f3759|
| kubectl version --client=true --output=json | v1.35.12 |80/80|7d20ac6cd928c2df0dfec9da5361898bfbb420c276af9995ec79db9556a61e07|
| shfmt --version | v3.15.0 |6/6|5e2652dcb52087aae3c3f1bb621ae5d158a8664b5cb625f62da25b8b9848a517|
| tflint --version | 0.66.0 |163/163|nicht übernommen|
| trivy --version | 0.77.0 |379/379|7feb8d99ed0e2109976c899d6619fe711be3c62324e8f898b68f49bc5168ba74|

748/748 Einträge stimmen überein. Nach Entfernen einer passenden Zeile aus jeder Prüfsummenkopie im Arbeitsspeicher sinkt die Trefferzahl jeweils um eins. Das prüft die Auswertung. Kein Beleg für die Ablehnung durch Go. BuildKit, runc und RootlessKit nicht im untersuchten PATH. Keine Schlussfolgerung für Buster. Für den Abschluss aus D selbst bauen, alle zehn Ausgaben einschliesslich der vier hier fehlenden Programme dem Zielimage zuordnen und dort prüfen.

## R2-M02 · A18-P002/K08 A18-P002/K11 A18-P003/K08 A18-P003/K11 A18-P004/K08 A18-P004/K11 A18-P010/K11 A18-P011/K11

Soll sind die getrennten Pins von Ops und Nova. Gegenprobe mit den gleichen ausführbaren Dateien und den drei Ops-Locks. `gh --version` meldet 2.108.0 wie versions.json, 154/154 versionierte Einträge passen, Hauptmodul github.com/cli/cli/v2 mit (devel). SHA256 56fa60a5aa3d5c017639e4a6ece3c6e630303c4ee9b59349d85cb3dcac0e7460. Helm enthält 110/111 passende Einträge, kubectl 60/80. Die acht releasegebundenen Runtime-Module liegen bei v0.35.12 statt Ops v0.34.13. Der Vergleich trennt die Profile. Daraus folgt kein Fehler des Ops-Images. Echte Archivprüfung, Linkerwerte und Übergabe der drei Ops-Eigenbauten fehlen. Nach Probe 3 bzw. AC3 mit vollständigem Cache und eigenen Ausgaben wiederholen.

## R2-M03 · A19-P025/K10 A19-P025/K12 A19-P026/K11

Die README erwartet für das wiedergebaute Helm den Marker dirty. `helm version` zeigt v3.22.2, leeren GitCommit, GitTreeState dirty und GoVersion go1.27.5. Die folgende Positivprobe liefert eine ConfigMap audit, message hello und minor 35. Ohne Wert verweigert Helm mit Exit 1 und missingMessage an demo.yaml:6:14. Kubeconform soll die korrekte Ressource zählen, falschen Typ abweisen und bei leerer Datei keine geprüfte Ressource behaupten. Ist valid=1, invalid=1 mit Exit 1 und /data/message „got number, want string“, bzw. alle vier Summenzähler 0. Gültig und leer liefern beide Exit 0 und resources=[]. Lokales Testschema, kein Abnahmebeleg für die produktive Schemamenge. Die eigene D-Buildausgabe und der vollständige Verbraucher fehlen.

```sh
mkdir -p chart/templates
printf 'apiVersion: v2\nname: s6\nversion: 0.1.0\n' >chart/Chart.yaml
printf 'apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: {{ .Release.Name }}\ndata:\n  message: {{ required "missingMessage" .Values.message | quote }}\n  minor: {{ .Capabilities.KubeVersion.Minor | quote }}\n' >chart/templates/demo.yaml
helm template audit ./chart --set-string message=hello >good.yaml
helm template audit ./chart
printf '{"type":"object","required":["kind","data"],"properties":{"kind":{"const":"ConfigMap"},"data":{"type":"object","required":["message"],"properties":{"message":{"type":"string"}}}}}' >schema.json
sed 's/message: "hello"/message: 4/' good.yaml >bad.yaml
touch empty.yaml
for f in good bad empty; do kubeconform -schema-location "$PWD/schema.json" -summary -output json "$f.yaml"; done
```

## R2-M04 · A19-P018/K10 A19-P018/K11

`CHECKPOINT_DISABLE=1 terraform version -json` bestätigt den Sollwert 1.17.3. SHA256 96eed4e5abb4f00c456707519039ba5da57300950fecc45d9102c02e480e1531. `go version -m /usr/local/bin/terraform` zeigt das Hauptmodul github.com/hashicorp/terraform als (devel) und lokale Backend-Ersetzungen. Kein Beleg der genauen Patchherkunft.

In einem leeren Fixture-Verzeichnis bei CHECKPOINT_DISABLE=1 `printf 'locals {\nvalue="ok"\n}\n' >main.tf`, `terraform fmt -check -diff` meldet wie erwartet Exit 3, nach `terraform fmt` erneute Prüfung 0. `tflint --format json` beanstandet fehlende Version und ungenutzte Deklaration, Exit 2. Mit `printf 'locals {\nvalue=\n}\n' >main.tf` weisen beide Prüfungen die Eingabe mit Invalid expression an Zeile 2 ab, Terraform Exit 2, TFLint Exit 1. Bei `printf 'terraform {\n  required_version = ">= 1.0"\n}\n' >main.tf` TFLint ohne Fehler oder Hinweise. Kein Dienst und kein Provider. Zur Abnahme des eigenen Builds Patch- und Binärherkunft nach AC18-B verknüpfen.

## R2-M05 · A19-P008/K05 A19-P028/K05 A19-P030/K05 A19-P031/K05

`node drift.mjs` prüft an getrennten Modulverzeichnissen jeweils einen synthetischen Patchschritt über go mod edit. Erwartet ist die Änderung genau des ausgewählten Pins, keine Änderung der zugehörigen Summen und vollständige Rücknahme. Kubectl v0.35.12 → v0.35.13, TFLint v0.66.0 → v0.66.1, shfmt v3.15.0 → v3.15.1, RootlessKit v3.4.0 → v3.4.1. Alle vier neuen Werte von Go gelesen, für keinen neuen Pin besteht schon eine zugehörige h1-Zeile. Alle vier go.mod nach Rücknahme bytegleich, alle 29 Originale erneut bestätigt. Keine Behauptung zur Existenz dieser Versionen. Als ergänzende Laufprobe formatiert das vorhandene shfmt `printf 'if true;then echo ok;fi\n' | shfmt` zu „if true; then echo ok; fi“. Offenes then ohne Anweisung liefert Exit 1 und Positionsangabe 1:10. Echte Versionsanhebung samt aktualisierten Summen, Neuübersetzung und ausführbarem Vergleich der übrigen Werkzeuge bleibt offen.

## Reproduktion der Metadatenprüfung

In oids.json die 29 oben bezeichneten Pfade als Schlüssel mit jeweiliger Blob-ID aus inventory.csv als Wert ablegen. Pro installiertem Werkzeug `go version -m /usr/local/bin/NAME >NAME.info` und `sha256sum /usr/local/bin/NAME`, danach `node meta.mjs` und `node drift.mjs`. Die Ausgabe von meta.mjs enthält je Lock Verzeichnis, go-Direktive, Anzahl Anforderungen und Ersetzungen, untersuchte Binäreinträge, h1-Treffer und Versionsübereinstimmungen. Null untersuchte Einträge bedeuten keine Binärprüfung.

### meta.mjs

```js
import fs from 'node:fs'
import crypto from 'node:crypto'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
const read=f=>fs.readFileSync(f,'utf8')
const all=JSON.parse(read('oids.json'))
for(const [file,oid] of Object.entries(all)){const b=fs.readFileSync(file);assert.equal(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),oid)}
console.log('confirmed',Object.keys(all).length)
for(const f of Object.keys(all).filter(x=>x.endsWith('go.mod'))){
 const dir=f.slice(0,-7),parse=()=>JSON.parse(execFileSync('go',['mod','edit','-json'],{cwd:dir,encoding:'utf8'})),g=parse(),sums=new Set(read(dir+'/go.sum').trim().split('\n')),req=g.Require||[]
 const tool=dir.split('/').at(-1).replace('-build','')
 const installed=fs.existsSync(tool+'.info')
 const mods=installed?read(tool+'.info').trim().split('\n').map(x=>x.trim().split('\t')).filter(x=>['dep','mod'].includes(x[0])&&x[2]!=='(devel)'):[]
 const check=lines=>mods.filter(([,p,v,h])=>lines.has([p,v,h].join(' '))).length
 let good=check(sums)
 let direct=mods.filter(([,p,v])=>req.some(r=>r.Path===p&&r.Version===v)).length
 console.log(dir,g.Go,req.length,(g.Replace||[]).length,mods.length,good,direct)
 const valid=mods.find(([,p,v,h])=>sums.has([p,v,h].join(' ')))
 if(valid){let bad=new Set(sums);bad.delete(valid.slice(1,4).join(' '));assert.equal(check(bad),good-1)}
}
```

### drift.mjs

```js
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import crypto from 'node:crypto'
const read=f=>fs.readFileSync(f,'utf8'),all=JSON.parse(read('oids.json'))
const expected={kubectl:'k8s.io/kubectl',tflint:'github.com/terraform-linters/tflint',shfmt:'mvdan.cc/sh/v3',rootlesskit:'github.com/rootless-containers/rootlesskit/v3'}
for(const [tool,module] of Object.entries(expected)){
 const dir='docker/runtime-binaries/'+tool,copy='change-'+tool
 fs.cpSync(dir,copy,{recursive:true})
 const edit=(...args)=>execFileSync('go',['mod','edit',...args],{cwd:copy,encoding:'utf8'})
 const pin=()=>JSON.parse(edit('-json')).Require.find(r=>r.Path===module).Version
 const start=pin(),next=start.replace(/\d+$/,n=>+n+1)
 edit('-require='+module+'@'+next)
 assert.equal(pin(),next)
 assert(!read(copy+'/go.sum').includes(module+' '+next+' h1:'))
 assert.equal(read(copy+'/go.sum'),read(dir+'/go.sum'))
 edit('-require='+module+'@'+start)
 console.log(tool,start,next,pin(),read(copy+'/go.mod')===read(dir+'/go.mod'))
}
for(const [file,oid] of Object.entries(all)){const b=fs.readFileSync(file);assert.equal(crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),oid)}
```
