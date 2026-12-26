import { createServer } from 'node:http';
import { request } from 'node:https';
import { sign } from 'node:crypto';
import { readFileSync, chmodSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const socket='/run/github-app/read.sock';
const host='kubernetes.default.svc';
const github='api.github.com';
const read=name=>readFileSync('/identity/'+name,'utf8');
const encode=x=>Buffer.from(JSON.stringify(x)).toString('base64url');

function json(options,body) {
  return new Promise((resolve,reject)=>{
    const req=request({...options,signal:AbortSignal.timeout(10000),method:body?'POST':'GET'},res=>{
      let data='';
      res.setEncoding('utf8');
      res.on('error',reject);
      res.on('data',chunk=>{
        data+=chunk;
        if(data.length>131072) res.destroy(Error('oversize'));
      });
      res.on('end',()=>{
        if(![200,201].includes(res.statusCode))return reject(Error('upstream'));
        try{resolve(JSON.parse(data));}catch{reject(Error('response'));}
      });
    });
    req.on('error',reject);
    req.end(body?JSON.stringify(body):undefined);
  });
}

// Read the current ESO target on each request so rotation needs no Pod restart.
export async function credentials(send=json,identity=read){
  const result=await send({hostname:host,ca:identity('ca.crt'),
    path:'/api/v1/namespaces/platform-tunnel/secrets/nova-github-reader',
    headers:{Authorization:'Bearer '+identity('jwt').trim()}});
  const fields=['client_id','installation_id','private_key'];
  if(result.type!=='Opaque'||Object.keys(result.data??{}).sort().join(',')!==fields.join(','))throw Error('config');
  return Object.fromEntries(fields.map(key=>[key,Buffer.from(result.data[key],'base64').toString('utf8')]));
}

export async function issue(repository,load=credentials,send=json){
  if(typeof repository!=='string'|| !/^[a-zA-Z0-9-]{1,39}\/[a-zA-Z0-9_.-]{1,100}$/.test(repository))throw Error('name');
  const [owner,name]=repository.split('/');
  if(['.','..'].includes(name)||/\.git$/i.test(name))throw Error('name');
  const {client_id,installation_id,private_key}=await load();
  if(!client_id||!/^\d+$/.test(String(installation_id)))throw Error('config');
  const now=Math.floor(Date.now()/1000);
  const claims=encode({alg:'RS256',typ:'JWT'})+'.'+encode({iat:now-60,exp:now+300,iss:client_id});
  const jwt=claims+'.'+sign('RSA-SHA256',Buffer.from(claims),private_key).toString('base64url');
  const api=path=>({hostname:github,path,headers:{Authorization:'Bearer '+jwt,
    'User-Agent':'nova-project-reader',Accept:'application/vnd.github+json','Content-Type':'application/json'}});
  const installation=await send(api('/repos/'+repository+'/installation'));
  if(String(installation.id)!==String(installation_id)||installation.repository_selection!=='selected'||
    installation.suspended_at!=null||installation.account.login.toLowerCase()!==owner.toLowerCase())throw Error('installation');
  const access=await send(api('/app/installations/'+installation_id+'/access_tokens'),
    {repositories:[name],permissions:{contents:'read'}});
  if(access.permissions?.contents!=='read'||Object.entries(access.permissions).some(([k,v])=>
    !['contents','metadata'].includes(k)||v!=='read')||access.repositories?.length!==1||
    access.repositories[0].full_name.toLowerCase()!==repository.toLowerCase()||
    !(Date.parse(access.expires_at)>Date.now()+120000)||typeof access.token!=='string'||!access.token)throw Error('scope');
  return access.token;
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  rmSync(socket,{force:true});
  let busy=false;
  createServer(async(req,res)=>{
    res.setHeader('Cache-Control','no-store');
    if(req.method!=='POST'||!req.url.startsWith('/read/')||busy)return res.writeHead(403).end();
    busy=true;
    try{res.end(await issue(req.url.slice(6)));}
    catch{res.writeHead(403).end();}
    finally{busy=false;}
  }).listen(socket,()=>chmodSync(socket,0o660));
}
