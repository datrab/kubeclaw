import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateKeyPairSync, verify } from 'node:crypto';
import { issue, credentials } from '../../../charts/kubeclaw/files/github/broker.mjs';
import { fetchProject, fetchApprovedProject } from '../../../tests/verification/e2e/github-checkout.mjs';

const {publicKey, privateKey}=generateKeyPairSync('rsa',{modulusLength:2048});
const load=async()=>({client_id:'example-client',installation_id:'12',private_key:privateKey});
const repo='example/Other.App';
const revision='a'.repeat(40);
const installation={id:12,account:{login:'example'},repository_selection:'selected'};
const access={permissions:{contents:'read',metadata:'read'},repositories:[{full_name:repo}],
  expires_at:new Date(Date.now()+3600000).toISOString(),token:'synthetic'};
test('signed app request, one selected repository and read-only content',async()=>{
  const send=async(options,body)=>{
    assert.equal(options.hostname,'api.github.com');
    const [head,payload,sig]=options.headers.Authorization.split(' ')[1].split('.');
    assert.ok(verify('RSA-SHA256',Buffer.from(head+'.'+payload),publicKey,Buffer.from(sig,'base64url')));
    const claims=JSON.parse(Buffer.from(payload,'base64url'));
    assert.equal(claims.iss,'example-client');
    assert.ok(claims.exp-claims.iat<=600);
    if(!body){assert.equal(options.path,'/repos/'+repo+'/installation');return installation;}
    assert.equal(options.path,'/app/installations/12/access_tokens');
    assert.deepEqual(body,{repositories:['Other.App'],permissions:{contents:'read'}});
    return access;
  };
  assert.equal(await issue(repo,load,send),'synthetic');
});
test('refuse wrong installation, all-repo access, wrong repository and write grants',async()=>{
  for(const patch of [{id:13},{account:{login:'other'}},{repository_selection:'all'},{suspended_at:'now'}])
    await assert.rejects(issue(repo,load,async()=>({...installation,...patch})),/installation/);
  for(const patch of [{permissions:{contents:'write'}},{repositories:[]},{repositories:[{full_name:'x/y'}]},{expires_at:'expired'}])
    await assert.rejects(issue(repo,load,async(_,body)=>body?{...access,...patch}:installation),/scope/);
});
test('checkout cannot fall back to unauthenticated git, including public sources',async()=>{
  let called=false;
  await assert.rejects(fetchProject('/work',repo,revision,async()=>{throw Error('denied');},()=>{called=true;}),/FETCH_FAILED/);
  assert.equal(called,false);
  await fetchProject('/work',repo,revision,async()=>access.token,(cmd,args,opts)=>{
    assert.equal(cmd,'git');
    assert.deepEqual(args.slice(-2),['https://github.com/'+repo+'.git',revision]);
    assert.ok(args.includes('http.followRedirects=false'));
    assert.ok(!args.join(' ').includes('synthetic'));
    assert.equal(opts.env.GIT_TERMINAL_PROMPT,'0');
    assert.equal(opts.env.GIT_CONFIG_GLOBAL,'/dev/null');
  });
});

test('reader uses one named ESO target and observes rotation without caching', async()=>{
  const identity=field=>field==='jwt'?'synthetic':'mock-ca';
  for(const key of ['first','rotated']){
    const send=async opts=>{
      assert.equal(opts.hostname,'kubernetes.default.svc');
      assert.equal(opts.path,'/api/v1/namespaces/platform-tunnel/secrets/nova-github-reader');
      assert.equal(opts.headers.Authorization,'Bearer synthetic');
      assert.equal(opts.ca,'mock-ca');
      const data={client_id:'example',installation_id:'12',private_key:key};
      return {type:'Opaque',data:Object.fromEntries(Object.entries(data).map(([k,v])=>[k,Buffer.from(v).toString('base64')]))};
    };
    assert.equal((await credentials(send,identity)).private_key,key);
  }
  await assert.rejects(credentials(async()=>({type:'Opaque',data:{}}),identity),/config/);
});

test('temporary gh transport stays bound to the approved source and revision',()=>{
  const policy={transport:'gh',approvedRepository:repo};
  const calls=[];
  const git=(cmd,args,options)=>calls.push({cmd,args,options});
  for(const p of [{...policy,transport:'github-app'},{...policy,approvedRepository:'other/app'}])
    assert.throws(()=>fetchApprovedProject('/work',repo,revision,p,git),/SOURCE_INVALID/);
  fetchApprovedProject('/work',repo,revision,policy,git);
  assert.deepEqual(calls.map(x=>x.cmd),['gh','git']);
  assert.ok(calls[1].args.includes('credential.helper=!gh auth git-credential'));
  assert.deepEqual(calls[1].args.slice(-2),['https://github.com/'+repo+'.git',revision]);
  assert.equal(calls[1].options.env.GIT_TERMINAL_PROMPT,'0');
  assert.equal(calls[1].options.stdio,'ignore');
});
