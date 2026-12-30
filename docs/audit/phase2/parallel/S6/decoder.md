# A04-P023 K05 · AC23-D / S6-UTF · Vorschlag PASS

Revision D und Belegcommit laut pins.json und blocked.csv. Node 24.24.0 unter Windows. `node decoder.mjs old` und `node decoder.mjs new` auf separater D-Kopie. Zweiter Lauf ersetzt ausschliesslich die Decoderlogik in execution.ts beim Laden. Beide öffentlichen Einstiegspunkte und der Direct-Command-Provider bleiben unverändert. Der Provider erhält das jeweilige echte Ergebnis über ein invoke-Doppel. Kein Buster- oder Sandboxlauf.

Soll für gültige UTF-8-Bytes C3 BC je Kanal gleiche Ausgabe am Stück und über 150 ms getrennt, jeweils bis zur Ausgabe über records. Abgeschnittenes C3 soll beim Streamende ein Ersatzzeichen ergeben. Vier Bytes erlaubt, bei fünf COMMAND_OUTPUT_LIMIT_EXCEEDED. Auf D nur beim Split zwei Ersatzzeichen je Kanal. Mit einem StringDecoder je Stream und Flush bei end sind die Sollwerte in allen acht Fällen der Variante erfüllt. Der Versuch zeigt eine lokale Änderung ohne Anpassung der Verbraucher. Der bestehende Fehler S1-A04-P023-F01 bleibt auf D bestehen. Kein Urteil zur Reihenfolge zwischen Kanälen bei verschachtelten unvollständigen Zeichen, zu Linux-Signalen oder zur vollständigen Produktionsbindung. Die Ausgabe nennt je Fall Pfad, Eingabe, stdout, stderr und Anzahl der Logaufrufe oder die geprüfte Ablehnung.

```text
adapter whole ü ü 2
adapter split �� �� 4
adapter partial � � 2
adapter extra rejected
runner whole ü ü 2
runner split �� �� 4
runner partial � � 2
runner extra rejected
adapter whole ü ü 2
adapter split ü ü 2
adapter partial � � 2
adapter extra rejected
runner whole ü ü 2
runner split ü ü 2
runner partial � � 2
runner extra rejected
```

```js
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {registerHooks} from 'node:module'
const revised=process.argv[2]==='new'
const root='skills/common/plugins/command-runner/src/'
registerHooks({resolve(s,c,n){return n(s==='@kubeclaw/plugin-foundation/processes/linux-process-group'?new URL('./skills/common/plugin-runtime/foundation/processes/linux-process-group.ts',import.meta.url).href:s,c)},load(u,c,n){
 if(!revised||!u.endsWith(root+'execution.ts'))return n(u,c)
 let source=fs.readFileSync(new URL(u),'utf8')
 source="import {StringDecoder} from 'node:string_decoder';\n"+source.replace('export class CommandExecution {',"export class CommandExecution {\n #dec={stdout:new StringDecoder('utf8'),stderr:new StringDecoder('utf8')};")
 .replace("const content = chunk.toString('utf8');","const content = chunk.length ? this.#dec[stream].write(chunk) : this.#dec[stream].end(); if(!content)return;")
 .replace("options.child.once('close',","for(const channel of ['stdout','stderr'] as const)options.child[channel].once('end',()=>this.#append(channel,Buffer.alloc(0))); options.child.once('close',")
 return {format:'module-typescript',source,shortCircuit:true}
}})
const {activate}=await import('./'+root+'adapter.ts'),{CommandRunner}=await import('./'+root+'runner.ts')
const {provider}=await import('./skills/buster/plugins/direct-command/src/provider.js')
const cwd=process.cwd(),executable=process.execPath,opts={maxExecutionMs:3000,maxOutputBytes:4,terminationGraceMs:25}
const a=activate({config:{...opts,allowedExecutables:[executable],allowedWorkingRoots:[cwd],executableCatalog:{node:executable}}}),r=new CommandRunner(opts)
await a.ready()
for(let route of ['adapter','runner'])for(let mode of ['whole','split','partial','extra']){
 const args=['-e',mode==='partial'?"for(let s of [process.stdout,process.stderr])s.write(Buffer.from([195]))":mode==='split'?"for(let s of [process.stdout,process.stderr]){s.write(Buffer.from([195]));setTimeout(()=>s.write(Buffer.from([188])),150)}":"process.stdout.write('ü');process.stderr.write('ü"+(mode==='extra'?'x':'')+"')"]
 const signal=new AbortController().signal
 const invoke=()=>route==='adapter'?a.invoke({fence:{assertCurrent(){}},request:{capability:'command.execute',operation:'run',resource:{type:'command.executable',canonicalId:'catalog:node'},payload:{workingDirectory:cwd,args}},signal}):r.run({cwd,executable,args},signal)
 if(mode==='extra'){await assert.rejects(invoke(),/COMMAND_OUTPUT_LIMIT_EXCEEDED/);console.log(route,mode,'rejected');continue}
 const data=await invoke(),logs=[]
 const result=await provider().execute({configuration:{values:{executable:'node',args,resultMode:'exit-code'}},workspace:{repository:'skills',evidence:'contracts'},limits:{artifactFiles:2,logBytes:4},timeoutMs:3000},{workspaceRoot:cwd,invoke:async()=>data,log:(stream,content)=>logs.push({stream,content})})
 assert.equal(result.outcome,'passed')
 for(let stream of ['stdout','stderr']){
 assert.equal(data[stream],mode==='partial'?'�':mode==='split'&&!revised?'��':'ü')
 assert.equal(logs.filter(x=>x.stream===stream).map(x=>x.content).join(''),data[stream])
 }
 console.log(route,mode,data.stdout,data.stderr,logs.length)
}
await a.shutdown();await r.shutdown()
```
