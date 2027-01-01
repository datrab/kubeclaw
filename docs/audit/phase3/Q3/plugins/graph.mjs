import fs from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import vm from 'node:vm';
import path from 'node:path';
const graph=new Map(),unresolved=[],excluded=[];
const pkgs=new Map();
for(const f of fs.globSync(['skills/**/package.json','contracts/**/package.json']).sort()){
 const j=JSON.parse(fs.readFileSync(f));if(j.name)pkgs.set(j.name,[path.dirname(f),j.exports]);
}
for(const p of fs.globSync(['skills/**/*','contracts/**/*','scripts/**/*']).sort()){
 if(!/\.(?:[m]?[jt]s)$/.test(p)||/\.d\.[m]?ts$|\/tests?\/|\/node_modules\/|\.test\./.test(p))continue;
 try{
 let txt=fs.readFileSync(p,'utf8');
 if(/\.m?ts$/.test(p))txt=stripTypeScriptTypes(txt,{mode:'strip'});
 const edges=[];graph.set(p,edges);
 for(const {specifier:s} of new vm.SourceTextModule(txt).moduleRequests){
 if(s.startsWith('.'))edges.push(path.join(path.dirname(p),s));
 if(s.startsWith('@kubeclaw/')){
 const id=s.split('/').slice(0,2).join('/'),key='.'+s.slice(id.length);
 const [base,exports]=pkgs.get(id)||[];let dst=typeof exports==='string'&&key==='.'?exports:exports?.[key];
 if(!exports&&base&&key!=='.')dst=key;
 if(typeof exports==='object'&&!dst)for(const [pat,out] of Object.entries(exports)){
 if(pat.endsWith('*')&&key.startsWith(pat.slice(0,-1)))dst=out.replace('*',key.slice(pat.length-1));
 }
 if(typeof dst!=='string')unresolved.push([p,s]);else edges.push(path.join(base,dst));
 }
 }
 }catch(e){graph.delete(p);excluded.push([p,e.code||e.name])}
}
const outside=[];
for(const [p,targets] of graph)for(const t of targets)if(!graph.has(t))outside.push([p,t]);
const stack=[],on=new Set(),low=new Map(),idx=new Map(),cycles=[];
function visit(p){
 let n=idx.size;idx.set(p,n);low.set(p,n);stack.push(p);on.add(p);
 for(const q of graph.get(p)){
 if(!graph.has(q))continue;
 if(!idx.has(q)){visit(q);low.set(p,Math.min(low.get(p),low.get(q)))}
 else if(on.has(q))low.set(p,Math.min(low.get(p),idx.get(q)));
 }
 if(low.get(p)===n){let s=[],q;do{q=stack.pop();on.delete(q);s.push(q)}while(p!==q);
 if(s.length>1||graph.get(p).includes(p))cycles.push(s.sort().map(t=>[t,graph.get(t).filter(u=>s.includes(u))]))}
}
for(const p of graph.keys())if(!idx.has(p))visit(p);
console.log(JSON.stringify({version:process.version,files:graph.size,edges:[...graph.values()].flat().length,excluded,unresolved,outside,cycles},null,2));
