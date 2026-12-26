import { request } from 'node:http';
import { execFileSync } from 'node:child_process';

function readToken(repository){
  return new Promise((resolve,reject)=>{
    const req=request({socketPath:'/run/github-app/read.sock',method:'POST',
      path:'/read/'+repository,signal:AbortSignal.timeout(45000)},res=>{
      let value='';
      res.on('error',reject);
      res.on('data',chunk=>{value+=chunk;});
      res.on('end',()=>res.statusCode===200&&value?resolve(value):reject(Error('APP_DENIED')));
    });
    req.on('error',reject);
    req.end();
  });
}

export async function fetchProject(repo,repository,revision,authorize=readToken,git=execFileSync){
  if(!/^[a-zA-Z0-9-]{1,39}\/[a-zA-Z0-9_.-]{1,100}$/.test(repository)||
    /\/(?:\.|\.\.)$|\.git$/i.test(repository)||!/^[a-f0-9]{40}$/.test(revision))throw Error('SOURCE_INVALID');
  try{
    const token=await authorize(repository);
    if(!token)throw Error();
    const env={PATH:process.env.PATH,GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:'/dev/null',
      GIT_TERMINAL_PROMPT:'0',NOVA_HTTP_HEADER:'Authorization: Basic '+Buffer.from('x-access-token:'+token).toString('base64')};
    git('git',['-C',repo,'-c','http.followRedirects=false','-c','protocol.allow=never',
      '-c','protocol.https.allow=always','-c','credential.helper=','--config-env=http.extraHeader=NOVA_HTTP_HEADER',
      'fetch','--quiet','--no-tags','--no-recurse-submodules','https://github.com/'+repository+'.git',revision],
      {timeout:90000,stdio:'pipe',env});
  }catch{throw Error('APP_PROJECT_FETCH_FAILED');}
}
