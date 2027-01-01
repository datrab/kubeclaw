// Aus dem Root der isolierten Produktkopie nach docs:build aufrufen.
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
const reader = name => import(pathToFileURL(process.cwd()+'/scripts/docs-reader/'+name))
const {default:M}=await reader('node_modules/markdown-it/dist/markdown-it.mjs')
const {selectDocumentation}=await reader('build.mjs')
const {renderReaderMarkdown,readerOutputLayout}=await reader('renderer.mjs')
const {githubSourceTarget}=await reader('source-links.mjs')
const a=selectDocumentation(process.cwd()),md=new M({html:true}),{routes,allAssets}=readerOutputLayout(a)
const result={pages:[],anomalies:[],probes:[],rows:0}
const dir='.tmp/docs-publication/'
for(const {relative:p,text:t} of a.pages){
 const lines=t.split('\n'),route=routes.get(p).slice(1),html=fs.readFileSync(dir+route,'utf8')
 let cols=0,rows=0
 for(const token of md.parse(t,{})){
  if(token.type==='table_open')cols=0
  if(token.type!=='tr_open')continue
  rows++
  const i=token.map[0],s=lines[i].trim().replace(/^\||(?<!\\)\|$/g,''),n=s.split(/(?<!\\)\|/).length
  if(!cols)cols=n
  if(cols===n)continue
  result.anomalies.push([p,i+1,cols,n])
  if(n>cols){
   const key=i===236?'An uncertain launch is not replayed':i===239?'Reuse the original key; do not create':'It reports forbidden layer edges'
   const l=lines.slice()
   l[i]=l[i].replace(/`[^`]+`/g,s=>s.replaceAll('|','\\|'))
   const fixed=renderReaderMarkdown(l.join('\n'),p,routes,new Set(allAssets),s=>'https://example.org').html
   result.probes.push({p,line:i+1,key,source:t.includes(key),published:html.includes(key),escaped:fixed.includes(key)})
  }
 }
 result.rows+=rows
 result.pages.push(['docs/'+p,route,rows])
}
const urls=new Set,fail=new Set
for(const p of fs.readdirSync(dir,{recursive:true}).filter(p=>p.endsWith('.html'))){
 for(const [,s] of fs.readFileSync(dir+p,'utf8').matchAll(/href="(https?:[^"]+)"/g)){
  try{if(githubSourceTarget(s))urls.add(s)}catch{fail.add(s)}
 }
}
result.syntaxOnly=urls.size
result.rejected=[...fail]
console.log(JSON.stringify(result,null,1))
