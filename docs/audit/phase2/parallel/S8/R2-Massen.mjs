// node R2-Massen.mjs <unveränderte D-Kopie> · keine Netz- oder Clusterzugriffe
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const read=p=>readFileSync(resolve(process.argv[2],p),'utf8')
// Enger Leser für die konkrete YAML-Ausgabe in D. Keine allgemeine YAML-Bibliothek.
const inspect=(receipt,read,dir)=>{
 const order=a=>[...a].sort(),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
 const identities=new Set(), res=[]
 if(receipt.schemaVersion!=='kubeclaw-gitops-bundle.v1'||!same(order(receipt.groups.map(g=>g.role)),['buster','nova','prism']))throw Error(dir)
 for(const g of receipt.groups){
 const s=read(g.role), docs=s.trim().split(/^---[ \t]*$/m).filter(x=>x.trim()),seen=new Set(),sec=new Map(),issues=[],names=[]
 const add=(n,k)=>{if(!n)throw Error('missing name');if(!sec.has(n))sec.set(n,new Set());if(k)sec.get(n).add(k)}
 if(g.path!==dir+'/'+g.role)issues.push('path')
 for(const d of docs){
 const m=d.split(/^metadata:\s*$/m)[1]?.split(/^\S/m)[0]||''
 const a=[d.match(/^apiVersion: (.+)$/m)?.[1],d.match(/^kind: (.+)$/m)?.[1],m.match(/^  namespace: (.+)$/m)?.[1]||'',m.match(/^  name: (.+)$/m)?.[1]]
 names.push(a)
 if(m.match(/^    kubeclaw.dev\/gitops-owner: (.+)$/m)?.[1]!==g.name)issues.push('owner')
 const id=a.slice(1).join('/')
 if(identities.has(id))issues.push('duplicate')
 identities.add(id)
 for(const hit of d.matchAll(/^ +(?:- )?image: (?:>-\n +)?['"]?([^'"\s]+)['"]?[ \t]*$/gm))seen.add(hit[1])
 const lines=d.split('\n')
 for(let j=0;j<lines.length;j++){
 let match=lines[j].match(/^( +)(- )?(secretKeyRef|secretRef|imagePullSecrets|secret):\s*$/)
 if(!match)continue
 let depth=match[1].length+(match[2]?.length||0),kind=match[3],block=[]
 for(let k=j+1;k<lines.length&&(!lines[k].trim()||lines[k].search(/\S/)>depth);k++)block.push(lines[k].trim().replace(/^- /,''))
 let many=block.filter(v=>/^(secretName|name): /.test(v)).map(v=>v.split(': ')[1])
 let keys=block.filter(v=>v.startsWith('key: ')).map(v=>v.slice(5))
 for(let n of many){add(n);for(let k of keys)add(n,k)}
 }
 }
 if(!same(names,g.resources.map(r=>[r.apiVersion,r.kind,r.namespace,r.name])))issues.push('resources')
 if(!same(order(seen),order(g.images)))issues.push('images')
 if(!same(order(sec.keys()),order(g.requiredSecrets.map(v=>v.name)))||g.requiredSecrets.some(v=>!same(order(sec.get(v.name)||[]),order(v.keys))))issues.push('references')
 let local=order(seen).filter(v=>v.startsWith('ghcr.io/datrab/')),other=local.filter(v=>!Object.values(receipt.receipt.images).includes(v))
 res.push({role:g.role,objects:docs.length,images:seen.size,refs:sec.size,keys:[...sec.values()].reduce((n,v)=>n+v.size,0),local:local.length,other:other.length,issues,lines:s.split('\n').length-(s.endsWith('\n')?1:0),detail:issues.length?[order(seen).filter(x=>!g.images.includes(x)),order(sec.keys()).filter(k=>!g.requiredSecrets.some(v=>v.name==k)),g.requiredSecrets.filter(v=>!same(order(sec.get(v.name)||[]),order(v.keys))).map(v=>v.name)]:[]})
 }
 return res
}
const negative=(inspect,t,read,dir)=>{
 let name=t.groups[0].role
 return ['empty','identity','image','secret','owner'].map(k=>{
 const rows=inspect(t,role=>{
 let s=read(role)
 if(role!==name)return s
 if(k==='empty')return ''
 if(k==='identity')return s.replace(/^  name: .+$/m,'  name: audit-altered')
 if(k==='image')return s.replace(/(^ +(?:- )?image: (?:>-\n +)?)[^\n]+/m,'$1audit:latest')
 if(k==='secret')return s.replace(/(secretKeyRef:\s*\n +name: )[^\n]+/,'$1audit-missing')
 return s.replace(/kubeclaw\.dev\/gitops-owner: .+/,'kubeclaw.dev/gitops-owner: audit-other')
 },dir)
 return [k,rows[0].issues]
 })
}
const snapshot=(read)=>{
 const raw=read('scripts/external-helm-authority-snapshots.json'), data=JSON.parse(raw),vers=JSON.parse(read('versions.json'))
 if(JSON.stringify(data,null,2)+'\n'!==raw)throw Error('serialization')
 const profiles={},changes=[],missing=[],weak=new Set(),seen=new Set(),affected=[],slice=Array.from({length:11},(_,i)=>[i+1,i*2000+1,Math.min((i+1)*2000,raw.split('\n').length-1),0,0,0,0,0,0,''])
 const parse=(s)=>{
 const lines=s.split('\n'), stack=[[-1,[]]],counts={},out={}
 const key=ts=>'$'+ts.map(k=>typeof k==='number'?'['+k+']':/^[A-Za-z_][A-Za-z0-9_-]*$/.test(k)?'.'+k:'['+JSON.stringify(k)+']').join('')
 function emit(ts,v){
 if(v.startsWith('{')&&v.endsWith('}')){for(let e of v.slice(1,-1).split(',').filter(x=>x.trim())){let [k,...rest]=e.trim().split(':');emit([...ts,k],rest.join(':').trim())}return}
 if(v.startsWith('[')&&v.endsWith(']')){v.slice(1,-1).split(',').filter(x=>x.trim()).forEach((x,i)=>emit([...ts,i],x.trim()));return}
 let val=/^(?:true|false|null|-?\d+(?:\.\d+)?)$/.test(v)||v.startsWith('"')?JSON.parse(v):v.startsWith("'")?v.slice(1,-1):v
 let k=key(ts)
 if(k in out)throw Error('duplicate '+k)
 if(/(?:pass(?:word)?|token|credential|private.?key|api.?key|oauth|webhook|client.?secret|allow.?from|approver|member|guild|channel.?id|role.?id|owner.?id|user(?:name|id|s)?|email|account)/i.test(ts.filter(t=>typeof t==='string').at(-1)))val='<redacted:sensitive-field>'
 else if(typeof val==='string'&&val.length>160)val='<redacted:long-string:'+val.length+'>'
 out[k]=val
 }
 for(let j=0;j<lines.length;j++){
 let l=lines[j],indent=l.search(/\S/),x=l.trim();if(!x||x.startsWith('#')||x==='---')continue
 while(stack.at(-1)[0]>=indent)stack.pop()
 let path=stack.at(-1)[1]
 if(x.startsWith('- ')){let k=key(path);counts[k]=(counts[k]||0)+1;path=[...path,counts[k]-1];stack.push([indent,path]);indent+=2;x=x.slice(2)}
 let m=x.match(/^([^:]+):(?:\s+(.*))?$/)
 if(!m){emit(path,x);continue}
 path=[...path,m[1]];let v=m[2]
 if(!v){stack.push([indent,path]);continue}
 if(v==='|'||v==='|-'){let block=[];while(j+1<lines.length&&(!lines[j+1].trim()||lines[j+1].search(/\S/)>indent))block.push(lines[++j]);let z=block.find(t=>t.trim()).search(/\S/);v=block.map(t=>t.slice(z)).join('\n').trimEnd()+(v==='|'?'\n':'')}
 emit(path,v)
 }
 return out
}
 const refs=Object.keys(data.fields)
 for(const p of new Set(refs.map(k=>k.split('#')[0]))){
 const values=parse(read(p)),first=refs.find(k=>k.startsWith(p+'#')),chart=data.fields[first].chartKey
 let version
 if(p.startsWith('gitops/'))version=read(p.replace('values/','bootstrap/').replace('promtail-retired','promtail')).match(/targetRevision: ['"]?([0-9.]+)/)[1]
 else if(chart==='argocd')version=read('scripts/deploy-argocd.sh').match(/ARGOCD_CHART_VERSION="([0-9.]+)"/)[1]
 else if(chart==='cilium')version=read('scripts/deploy-cilium.sh').match(/--version ([0-9.]+)/)[1]
 else version=({...vers.infrastructureCharts,...vers.platformCharts})[chart.replace('Direct','')].version
 profiles[p]=[data.charts[chart].version,version,Object.keys(values).length]
 for(let [k,v] of Object.entries(values)){let f=p+'#'+k;if(!Object.hasOwn(data.fields,f))missing.push(f);else if(data.fields[f].selectedValue!==v)changes.push(f)}
 for(const key of refs.filter(k=>k.startsWith(p+'#')))if(!Object.hasOwn(values,key.slice(p.length+1)))throw Error('absent '+key)
 }
 for(const [id,c] of Object.entries(data.templateContexts)){
 let line=c.context.split('\n')[Math.min(2,c.line-1)]
 if(!line.includes(c.matchedPrefix))throw Error('context')
 if(line.split(c.matchedPrefix).slice(1).every(s=>/^[A-Za-z0-9_]/.test(s)))weak.add(id)
 }
 let total=0,fields=0
 for(let k of refs){
 let f=data.fields[k],n=0
 if(!data.charts[f.chartKey])throw Error(k)
 for(const id of f.templateContextIds){if(!data.templateContexts[id])throw Error('ref');seen.add(id);if(weak.has(id))n++}
 if(n)affected.push([k,n,f.templateContextIds.length])
 total+=f.templateContextIds.length
 if(f.templateContextIds.length)fields++
 }
 let field=''
 raw.split('\n').forEach((l,i)=>{
 if(!l)return
 let r=slice[Math.floor(i/2000)]
 if(/^    ".+#\$.*": \{$/.test(l)){
 field=JSON.parse(l.trim().slice(0,-3));r[3]++
 let [a,b]=profiles[field.split('#')[0]];if(a!==b)r[7]++
 }
 if(/^        "[a-f0-9]{64}",?$/.test(l)&&i<12091)r[4]++
 if(/^    "[a-f0-9]{64}": \{$/.test(l)){r[5]++;if(weak.has(l.slice(5,69)))r[8]++}
 if(/^      "path": /.test(l)&&i>=12091)r[6]++
 if(l.startsWith('      "selectedValue":')&&changes.includes(field))r[9]+=(r[9]?' ':'')+(i+1)
 })
 return {profiles,slice,changes,missing,fields,total,seen:seen.size,weak:weak.size,affected,schema:refs.filter(k=>data.fields[k].schema).length}
}
const bundles=[["A21-P008","releases/gitops/ax41-adoption-35208467907-v2"],["A21-P009","releases/gitops/ax41-initial-35208467907"],["A21-P010","releases/gitops/buster-diagnosis-40578646470"],["A21-P011","releases/gitops/buster-diagnosis-mcp-40598494650"],["A21-P012","releases/gitops/buster-diagnosis-ownership-40583424839"],["A21-P013","releases/gitops/buster-diagnosis-terminal-40591869710"],["A21-P014","releases/gitops/buster-memory-24gi-20261020"],["A21-P015","releases/gitops/prism-agent-memory-20261031"],["A21-P016","releases/gitops/prism-cpu-headroom-20261027"],["A21-P017","releases/gitops/runtime-35231644743-1"],["A21-P018","releases/gitops/runtime-35471064102-1"],["A21-P019","releases/gitops/runtime-35490083727-1"],["A21-P020","releases/gitops/runtime-35490677835-1"],["A21-P021","releases/gitops/runtime-35498048075-1"],["A21-P022","releases/gitops/runtime-35573997952-1"],["A21-P023","releases/gitops/runtime-35585048821-1"],["A21-P024","releases/gitops/runtime-35607354281-1"],["A21-P025","releases/gitops/runtime-37900431391-1"],["A21-P026","releases/gitops/runtime-37908675872-1"],["A21-P027","releases/gitops/runtime-37922000533-1"],["A21-P028","releases/gitops/runtime-37925686422-2"],["A21-P029","releases/gitops/runtime-37928264333-1"],["A21-P030","releases/gitops/runtime-37929589807-1"],["A21-P031","releases/gitops/runtime-37931371658-1"],["A21-P032","releases/gitops/runtime-37933425783-1"],["A21-P033","releases/gitops/runtime-37939029761-1"],["A21-P034","releases/gitops/runtime-38532312084-1"],["A21-P035","releases/gitops/runtime-38542596018-1"],["A21-P036","releases/gitops/runtime-39492026683-1"],["A21-P037","releases/gitops/runtime-39581128822-1"],["A21-P038","releases/gitops/runtime-39623175348-1"],["A21-P039","releases/gitops/runtime-39632793620-1"],["A21-P040","releases/gitops/runtime-39635601716-1"],["A21-P041","releases/gitops/runtime-39731855192-1"],["A21-P042","releases/gitops/runtime-39747800068-1"],["A21-P043","releases/gitops/runtime-39957884958-1"],["A21-P044","releases/gitops/runtime-39967257479-1"],["A21-P045","releases/gitops/runtime-40000895109-1"],["A21-P046","releases/gitops/runtime-40014910703-1"],["A21-P047","releases/gitops/runtime-40019008606-1"],["A21-P048","releases/gitops/runtime-40075425970-1"],["A21-P049","releases/gitops/runtime-40087275752-1"],["A21-P050","releases/gitops/runtime-40090120356-2"],["A21-P051","releases/gitops/runtime-40105335746-2"],["A21-P052","releases/gitops/runtime-40131525623-1"],["A21-P053","releases/gitops/runtime-40197640696-1"],["A21-P054","releases/gitops/runtime-40209959246-1"],["A21-P055","releases/gitops/runtime-40246516019-1"],["A21-P056","releases/gitops/runtime-40262283722-1"],["A21-P057","releases/gitops/runtime-40295044835-1"],["A21-P058","releases/gitops/runtime-40325431094-1"],["A21-P059","releases/gitops/runtime-40422265477-3"],["A21-P060","releases/gitops/runtime-40477954636-1"],["A21-P061","releases/gitops/runtime-40510945631-1"],["A21-P062","releases/gitops/runtime-41107130975-1"],["A21-P063","releases/gitops/runtime-41111231907-1"],["A21-P064","releases/gitops/runtime-41222330849-1"],["A21-P065","releases/gitops/runtime-41227505980-1"],["A21-P066","releases/gitops/runtime-41229560345-1"],["A21-P067","releases/gitops/runtime-41239241350-1"],["A21-P068","releases/gitops/runtime-41241013304-1"],["A21-P069","releases/gitops/runtime-41244431754-1"],["A21-P070","releases/gitops/runtime-41247076588-1"],["A21-P071","releases/gitops/runtime-41249462666-1"],["A21-P072","releases/gitops/runtime-41335994611-1"],["A21-P073","releases/gitops/runtime-41369711938-1"],["A21-P074","releases/gitops/runtime-41414241326-1"],["A21-P075","releases/gitops/runtime-42718613144-1"],["A21-P076","releases/gitops/runtime-42909475802-1"],["A21-P077","releases/gitops/runtime-44820049210-1"],["A21-P078","releases/gitops/runtime-44826247830-1"],["A21-P079","releases/gitops/runtime-44829933998-1"],["A21-P080","releases/gitops/runtime-48307771365-1"],["A21-P081","releases/gitops/runtime-48743029076-3"],["A21-P082","releases/gitops/runtime-48977378257-1"],["A21-P083","releases/gitops/runtime-51370702137-1"],["A21-P084","releases/gitops/runtime-51848456417-1"],["A21-P085","releases/gitops/runtime-51848701801-1"],["A21-P086","releases/gitops/runtime-51849293150-1"],["A21-P087","releases/gitops/runtime-51854446546-1"],["A21-P088","releases/gitops/runtime-51856891168-1"],["A21-P089","releases/gitops/runtime-51858863356-1"],["A21-P090","releases/gitops/runtime-51971008030-1"],["A21-P091","releases/gitops/runtime-51972244950-1"],["A21-P092","releases/gitops/runtime-51980204141-1"],["A21-P093","releases/gitops/runtime-51999360011-1"],["A21-P094","releases/gitops/runtime-52012369645-1"],["A21-P095","releases/gitops/runtime-52173646860-1"],["A21-P096","releases/gitops/runtime-52182162504-1"],["A21-P097","releases/gitops/runtime-52186276590-1"],["A21-P098","releases/gitops/runtime-52245807817-1"],["A21-P099","releases/gitops/runtime-52252485783-1"],["A21-P100","releases/gitops/runtime-52257878486-1"],["A21-P101","releases/gitops/runtime-52265382692-1"],["A21-P102","releases/gitops/runtime-52272965894-1"],["A21-P103","releases/gitops/runtime-52281302549-1"],["A21-P104","releases/gitops/runtime-52291249327-1"],["A21-P105","releases/gitops/runtime-52317419065-1"],["A21-P106","releases/gitops/runtime-52328391527-1"],["A21-P121","releases/gitops/runtime-52343900962-4"],["A21-P122","releases/gitops/runtime-52355495375-1"],["A21-P123","releases/gitops/runtime-52357462678-1"]]
for(const [id,dir] of bundles){
 const t=JSON.parse(read(dir+'/bundle.receipt'))
 const roleText=role=>read(dir+'/'+role+'/resources.yaml')
 const rows=inspect(t,roleText,dir)
 for(const [i,row] of rows.entries()){
 assert.equal(createHash('sha256').update(roleText(row.role)).digest('hex'),t.groups[i].manifestDigest)
 assert.equal(row.other,0)
 assert.deepEqual(row.issues,[])
 console.log(id,row.role,row.objects,row.images,row.refs,row.keys)
 }
 if(id==='A21-P008')assert.deepEqual(negative(inspect,t,roleText,dir).map(r=>r[1]),[['resources','images','references'],['resources'],['images'],['references'],['owner']])
}
const result=snapshot(read)
console.log(JSON.stringify(result,null,2))
assert.equal(result.total,6474)
assert.equal(result.seen,1188)
assert.equal(result.missing.length,2)
assert.equal(result.changes.length,5)
assert.equal(result.affected.reduce((n,v)=>n+v[1],0),227)
