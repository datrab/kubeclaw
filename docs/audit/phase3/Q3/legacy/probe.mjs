// Aus einer isolierten Kopie von D mit installierten Workspace-Abhängigkeiten starten.
// node /pfad/zu/probe.mjs
import {resolve} from 'node:path'
import {readFileSync} from 'node:fs'
const from = p=>import(resolve(p))
const root = 'skills/prism/', spike='spikes/prism/puck-adapter/src/'
const {toBusterPlan, toForgeAssignments}=await from(root+'pipeline-adapter/index.ts')
const {applyOperation}=await from(root+'domain/index.ts')
const {applyOperation:old}=await from(spike+'domain.ts')
const {projectDocument,actionToOperation}=await from(spike+'adapter.ts')
const {projectPreferences}=await from(root+'preferences/index.ts')
const {preferencePrompt}=await from(root+'server/preference-prompt.mjs')
const {default:register}=await from(root+'openclaw-plugin/index.mjs')
const {project}=await from(root+'studio/projection.ts')
const {puckChangeToOperation}=await from(root+'studio/puck-adapter.ts')
const doc=JSON.parse(readFileSync('contracts/prism/v1/fixtures/minimal-web.json'))
for(const id of ['b','a']){
 const input={projectId:'demo',baselineDigest:'sha256:'+'1'.repeat(64),targets:['a',id].map((id,i)=>({id,view:'home',state:'default',viewport:'wide',fidelity:'exact',path:['/a','/b'][i]}))}
 const plan=toBusterPlan(input)
 console.log('IDs',id,plan.targets.map(t=>t.path),toForgeAssignments(input,[{moduleId:'M',targetIds:[...new Set(input.targets.map(t=>t.id))]}])[0].targets.map(t=>t.path),plan.targets[0].viewport.width,plan.targets[0].viewport===plan.targets[1].viewport)
}
const stack=(id,...children)=>({id,type:'stack',props:{direction:'vertical',gap:16},children})
const tree=stack('home-root',stack('aa',stack('bb')),stack('cc'))
for(const parentId of ['cc','bb']){
 const op={type:'node.move',nodeId:'aa',parentId,index:0,baseRevision:1}
 const d=structuredClone(doc)
 d.views.home.root=tree
 console.log('move',parentId,'spike',JSON.stringify(old({revision:1,root:tree},op).root))
 try{console.log('studio',JSON.stringify(applyOperation(d,op).views.home.root))}catch(e){console.log(e.message)}
}
const initial={revision:1,root:stack('root',{id:'title',type:'heading',props:{content:'Deployments',tone:'red'}})}
const prev={data:projectDocument(initial)}
for(const patch of [{},{tone:'green'},{id:'corrected'}]){
 const next={data:{content:[{type:'heading',props:{id:'title',content:'Services',...patch}}]}}
 try{const op=actionToOperation({type:'replace',destinationZone:'root',destinationIndex:0},next,prev)
 console.log('replace',projectDocument(JSON.parse(JSON.stringify(old(initial,op)))).content[0].props)}catch(e){console.log(e.message)}
}
const view=project(doc,'home')
console.log('no edit',puckChangeToOperation(doc,view))
view.content[0].props.text='Services'
console.log('editor change',applyOperation(doc,puckChangeToOperation(doc,view)).views.home.root.children[0].props)
const event={schema:'prism.preference-event.v1',eventId:'event-one',projectId:'project-one',userId:'user-one',learningScope:'project',action:'liked',source:'explicit',traits:['dense'],context:{domain:'tools'},occurredAt:'2026-09-01T00:00:00Z'}
for(const days of [0,180]){
 const effective=projectPreferences([event], Date.parse(event.occurredAt)+days*86400000)
 const snapshot={effective}
 const prompt=preferencePrompt({generationId:'probe',snapshotDigest:'local-only',snapshot})
 console.log('score',days,Object.values(effective)[0].effectiveScore,prompt.includes(JSON.stringify(snapshot)))
}
const tools=[]
register({registerTool:t=>tools.push(t)})
for(const tool of tools)for(const [status,body] of [[200,'{"ok":true}'],[200,'non-json'],[503,'non-json']]){
 globalThis.fetch=async url=>{console.log(tool.name,url.pathname,status);return new Response(body,{status})}
 try{console.log('result', (await tool.execute('local',{})).details)}catch(e){console.log('throws',e.message)}
}

const {renderNode}=await from(root+'renderer/index.ts')
for(const value of [2,80])console.log('chart',value,renderNode({id:'chart-one',type:'chart',props:{title:'Values',kind:'line',data:{$data:'chart-data'},yFields:['value']}},{},{data:{'chart-data':[{value}]}}))
const {projectDesignStatus}=await from(root+'control/project-status.ts')
for(const state of [null,'needs_nova','empty'])try{console.log('status',state,await projectDesignStatus({query:async sql=>{if(!sql.startsWith('SELECT '))throw Error('unexpected write');return {rows:state==='empty'?[]:[{id:'p',name:'test',state,document_id:null}]}}},'p'))}catch(e){console.log(e.message)}
const {saveRound,completeRound}=await from(root+'studio/design-round-client.ts')
for(const n of [0,1,3]){
 let v=null
 const c={projectId:'one',userId:'demo',storage:{getItem:()=>v,setItem:(_,s)=>v=s,removeItem:()=>v=null}}
 saveRound(c,{documentId:'demo',expectedRevision:1,idempotencyKey:'test',generationId:'sample'})
 console.log('directions',n,completeRound(c,Array.from({length:n},(_,i)=>({id:String(i),generation_id:'sample'}))),v===null)
}
