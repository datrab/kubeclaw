// node probes.mjs <isolierte Kopie von D> (Node 24.24.0)
import fs from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const sources=[
 [
  "contracts/agent-observability/v1/src/routing.ts",
  "e2311bd3123633e7494706959328dd7ca467ea9a"
 ],
 [
  ".agents/plugins/marketplace.json",
  "6a24b51a9f5b2ba65702951c8e237eb9cabc05a3"
 ],
 [
  "plugins/kubeclaw-ops/.codex-plugin/plugin.json",
  "d08049eb5331119e8cd06cbe62aec6274d36faa0"
 ],
 [
  "skills/worker/core/src/index.ts",
  "9040b48fe9b224288358ecf2272566588846c687"
 ],
 [
  "skills/nova/pipeline.ts",
  "91f429bfc44b0b8efe7fd5e95b258d049089b518"
 ],
 [
  "skills/nova/tsconfig.json",
  "449b1d98ddd527b4f29a8d372c99c565d990d974"
 ],
 [
  "skills/nova/plugins/prism-design/src/architecture.ts",
  "c14d5b08e42b9d220d2caaba32b433c8fcc98abb"
 ],
 [
  "skills/common/plugins/operator-messaging/plugin.json",
  "a932569e03574a5c1e85192a71f032cc2d837941"
 ],
 [
  "skills/common/plugins/operator-messaging/src/discord-payload.ts",
  "545322f8683cb768d624c20702446e8c01860b41"
 ],
 [
  "skills/common/plugins/agent-observability/plugin.json",
  "341d40f4a337c1731fd3e3b0b00d82ff8862f165"
 ],
 [
  "skills/common/plugins/agent-observability/src/observers.ts",
  "493f6b2aa0f2a609eb24c4e54ef89d08b76d98b3"
 ],
 [
  "tools/ops-mcp/package.json",
  "74c9bfffb60ca5ed99dbb8654b8cf52fbda620d3"
 ],
 [
  "tools/ops-mcp/package-lock.json",
  "7f8008cf58c30ea228dc4c3e0bfa3c9843dd5736"
 ],
 [
  "docker/openclaw-tools/package-lock.json",
  "0007a746f067ede0629aa19e77cd95f6eec408a4"
 ],
 [
  "docker/openclaw-tools/package.json",
  "13fd0202a2deb6584d2128f6cc5a84a199413763"
 ],
 [
  "charts/kubeclaw/files/config/jscpd.json",
  "2e8a6fde54e41c6928a645de43fab109692ef73a"
 ],
 [
  "charts/kubeclaw/files/config/jscpd-tests.json",
  "ed3713d4a8bc6a07f3fccc2f7c443c6b8e39cd7b"
 ],
 [
  "charts/kubeclaw/templates/deployment.yaml",
  "d51baea1cec95e197e8e8043e2d815d83429fc7a"
 ],
 [
  "contracts/agent-observability/v1/src/constants.ts",
  "f8d1ed954027f2ce4d741bf29a9875ece9a824dd"
 ]
]
const file=i=>resolve(process.argv[2],sources[i][0])
const t=sources.map(([p,oid],i)=>{
 const b=fs.readFileSync(file(i))
 assert.equal(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),oid,p)
 return b.toString()
})
const json=i=>JSON.parse(t[i]), mod=i=>import(pathToFileURL(file(i)).href)
const r=await mod(0), event={identity:{run:'ä'},text:'🥐'}, n=Buffer.byteLength(JSON.stringify(event))
assert.equal(r.checkAgentObservabilityPayloadSize(event,n).ok,true)
assert.deepEqual(r.checkAgentObservabilityPayloadSize(event,n-1).identity,event.identity)
for(const v of [0,'',1.2,Number.MAX_SAFE_INTEGER]) assert.throws(()=>r.normalizeAgentObservabilityMaxEventBytes(v))
console.log('A03-P003 K02 UTF8',n,'Grenze und 4 Ablehnungen')
const [m]=json(1).plugins
assert.equal(m.source.path+'/.codex-plugin/plugin.json','./'+sources[2][0])
assert.equal(m.name,json(2).name)
assert.notEqual(m.name+'-alt',json(2).name)
console.log('A04-P001 K02',m.name,json(2).version)
const dest=new Set([...t[3].matchAll(/from '([^']+)'/g)].map(m=>m[1]))
assert.equal(dest.size,20)
assert.equal(t[3].replace(/export (type )?\{[^}]+\} from '[^']+';/g,'').trim(),'')
console.log('A05-P003 K01',dest.size,'Reexportziele')
assert.deepEqual(json(5).include,['pipeline.ts'])
assert.ok(t[4].includes("export * from './core/src/index.ts'")&&t[4].includes("await import('./project/cli.ts')"))
console.log('A06-P001 K01',json(5).include)
assert.ok(t[6].includes('result.sizeBytes !== expected.sizeBytes')&&t[6].includes('Buffer.byteLength(bytes) !== expected.sizeBytes')&&t[6].includes('sha256Text(bytes) !== expected.digest'))
console.log('A15-P001 K03 Architekturvertrag statisch')
assert.deepEqual(json(7).adapters[0].providesCapabilities,['operator.request','operator.receipt'])
const d=(await mod(8)).discordWebhookPayload
for(const size of [0,256,4097]){
 const e=d({title:'t'.repeat(size),summary:'x'.repeat(size)})
 assert.deepEqual(e.allowed_mentions.parse,[])
 assert.ok(e.embeds[0].title.length<=256&&e.embeds[0].description.length<=4096)
}
console.log('A16-P001 K01 Manifest und 3 lokale Projektionen')
assert.deepEqual(json(9).observers.map(o=>o.export).sort(),['ingest','recordEvidence'])
for(const [k,v] of [['ingest','telemetry.emit'],['recordEvidence','artifacts.write']])assert.ok(t[10].split('export async function '+k+'(')[1].split('\n}')[0].includes("context.invoke('"+v+"'"))
console.log('A17-P005 K01',json(9).observers.map(o=>o.export))
for(const [a,b] of [[11,12],[14,13]]){
 const p=json(a),lock=json(b).packages
 assert.deepEqual(lock[''].dependencies,p.dependencies)
 for(const [k,v] of Object.entries({...p.dependencies,...p.overrides}))assert.equal(lock['node_modules/'+k].version,v)
 if(a===14)assert.equal(Object.keys(lock).length,8)
 console.log(a===11?'A18-P015 K03':'A19-P004 K01',Object.keys(lock).length-1,'Lockeinträge')
}
assert.deepEqual([15,16].map(i=>[json(i).minTokens,json(i).minLines]),[[70,10],[100,18]])
assert.equal(t[17].split('\n').filter(l=>l.includes('for lint_config in')&&l.includes('jscpd.json jscpd-tests.json')).length,2)
console.log('A20-P005 K03 2 Profile, 2 Schleifen')
