# Isolierte Zusatzproben

Nur in einer frischen Wegwerfkopie von D ohne vorhandenes tmprec. Als local.mjs im Wurzelverzeichnis mit node ausführen. Keine externen Anfragen. Sollwerte und Beobachtungen stehen in G.json.

~~~js
import fs from 'node:fs'
import {collectReceipts} from './scripts/updates/release-images.mjs'
import {validateRenderedRelease} from './scripts/updates/deployment-release.mjs'
import {verifyReleaseConfiguration} from './scripts/updates/release-configuration.mjs'
import {execFileSync as exec} from 'node:child_process'
const j=p=>JSON.parse(fs.readFileSync(p)),r=j('releases/runtime-images.json'), d=j('gitops/production/selection.json').directory,b=j(d+'/bundle.receipt')
const trial=(name,fn)=>{try {fn();console.log(name,'ok')} catch(e){console.log(name,e.message)}}
fs.mkdirSync('tmprec',{recursive:true})
const rec={commit:r.commit,name:'nova',image:r.images.nova}
for(const [i,x] of [rec,{...rec,commit:'a'.repeat(40)}].entries()){
 fs.writeFileSync('tmprec/one.json',JSON.stringify(x))
 trial('collect'+i,()=>collectReceipts('tmprec',r.commit,['nova']))
}
const a=fs.readFileSync(d+'/nova/resources.yaml','utf8'), mod=a.replaceAll(r.images.nova,r.images['buster-gateway'])
for (const [k,v,w] of [['original',a,a],['distinct',a,mod],['self',mod,mod],['empty','','']])trial(k,()=>validateRenderedRelease(v,w,b.receipt))
const rev=exec('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim()
trial('config',()=>verifyReleaseConfiguration(process.cwd(),rev,'runtime'))
const p='charts/kubeclaw/files/config/knip.json',o=fs.readFileSync(p)
try{fs.appendFileSync(p,' ');trial('config drift',()=>verifyReleaseConfiguration(process.cwd(),rev,'runtime'))}finally{fs.writeFileSync(p,o)}
import {renderRegistryLocal} from './scripts/render-registry-local.mjs'
import {parseAllDocuments} from 'yaml'
import {validateBaseline} from './skills/nova/plugins/lint/src/engine/lint-governance.ts'
import {verifyReleaseSources} from './scripts/updates/verify-release-source.mjs'
const cfg={capacity:'10Gi',storageClassName:'test'}
const chosen=parseAllDocuments(fs.readFileSync('gitops/platform/registry-local/resources.yaml','utf8')).map(doc=>doc.toJS()).find(o=>o.kind==='Deployment')
const served=renderRegistryLocal(cfg)
for(const dep of [chosen,served.find(o=>o.kind==='Deployment')])trial('gc '+dep.metadata.name,()=>renderRegistryLocal(cfg,'gc-dry-run',dep,served.find(o=>o.kind==='PersistentVolumeClaim')))
for(const today of ['2026-11-04','2026-11-05'])trial(today,()=>validateBaseline('lint-baseline.json','charts/kubeclaw/files/config',today))
let calls=0
await verifyReleaseSources({root:'tmprec',repo:'example/test',token:'fixture',fetchImpl:()=>{calls++;throw Error('offline')}})
console.log('no receipt',calls)
~~~
