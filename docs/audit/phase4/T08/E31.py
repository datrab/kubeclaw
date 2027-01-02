"""Aus D-Wurzel mit Python 3 aufrufen. Nur Quellfragmente und fünf Lesetests."""
import json,re,subprocess,tempfile,pathlib,shutil,os,sys
P=pathlib.Path
def lines(path,a,b):
 return '\n'.join(P(path).read_text().splitlines()[a-1:b])+'\n'
def run(k,cmd,stdin='',cwd=None):
 r=subprocess.run(cmd,input=stdin,cwd=cwd,timeout=5,text=True,capture_output=True,env={'PATH':os.environ['PATH'],'LC_ALL':'C'})
 print(k,r.returncode,r.stdout.strip()[:280],next((s.strip() for s in r.stderr.splitlines() if 'Error:' in s or 'ENOENT' in s or 'Usage:' in s),r.stderr.strip()[:95]))
def node(k,s,args=[]):run(k,['node','--input-type=module-typescript','-',*args],s)
if '--fixture' in sys.argv:
 # Die Basis ist synthetisch und hat absichtlich kein .git. Der erste Git-Leser stoppt.
 f='tests/verification/contracts/check-project-compiler.mts'
 src=lines(f,2,32)+"const baseline='a'.repeat(40);\n"+lines(f,37,173)+"""
 assert.equal(platform.activeAdapters.length,0);
 for(const flag of ['--compile','--recover','--signal']){
   const p=spawnSync(process.execPath,[path.join(runtime,'pipeline.ts'),'--platform',platformFile,'--project',projectFile,flag,''],{cwd:temporary,encoding:'utf8',timeout:30000,env:{PATH:process.env.PATH,GIT_CEILING_DIRECTORIES:temporary}});
   console.log(flag,p.status,p.stderr.includes('rev-parse'),p.stderr.slice(0,100),fs.existsSync(output),fs.existsSync(platform.storageRoot))
 }
 """+lines(f,174,180)+"""
 console.log('compiled',cliCompiled.definition.stages.length,fs.readdirSync(temporary).filter(x=>x.endsWith('compiled.json')).length,fs.existsSync(platform.storageRoot));
 }finally{fs.rmSync(temporary,{recursive:true,force:true})}
 """
 r=subprocess.run(['node','--input-type=module-typescript','-'],input=src,text=True,timeout=140,env={'PATH':os.environ['PATH']})
 sys.exit(r.returncode)
if '--bundle' in sys.argv:
 for plugin in ['case-study','pipeline-review']:
  node(plugin,"import {canonicalJson,sha256Text} from '@kubeclaw/plugin-sdk';import * as p from './skills/nova/plugins/"+plugin+"""/src/protocol.ts';
 const target={runId:'T',journalHead:'J',snapshotDigest:'S',sourceStageId:'s1',sourceRevision:'D'},artifact={id:'a'},source={...target,artifacts:[artifact]},input={task:'S1',source},execution={runId:'R',attemptNumber:1};
 const payload={schemaVersion:'report-source-bundle.v1',target,pipelineId:'F1',evidence:[{evidenceId:'x',artifact}],facts:[]};
 const bundle={...payload,digest:sha256Text(canonicalJson(payload))};
 for(const variant of ['fresh','changed','empty']){
 try{
 const b=p.validateBundle(bundle,variant==='changed'?{...source,sourceRevision:'D2'}:source);
 const req=p.buildRequest('agent',input,execution,b),evidenceIds=variant==='empty'?[]:['x'];
 const parsed=p.parseReport?p.parseReport({status:'reviewed',summary:'S',observations:req.requiredDimensions.map(dimension=>({dimension,finding:'F',priority:'low',evidenceIds}))},input,execution,b):p.parseCaseStudy({status:'generated',markdown:req.requiredSections.map(s=>'## '+s).join('\\n')+'\\n[evidence:x]',evidenceIds},input,execution,b);
 console.log(variant,req.protocol,parsed.status,parsed.runId,parsed.reportTarget.runId);
 }catch(e){console.log(variant,e.message)}
 }""")
 sys.exit()
base='tests/verification/contracts/check-pipeline-'
for name in ['e2e-baseline.mjs','e2e-cutover.mts','e2e-parity.mts','http-baseline.mjs','http-cutover.mts']:
 run(name,['node',base+name])
run('migration',['node','scripts/generate-suite-migration-status.mjs','--check'])
project=lines('skills/nova/project/cli.ts',20,30)
standard=['--project','F1','--platform','P']
for n,args in [('base',standard),('missing',standard[:2]),('unknown',standard+['--design','yes']),('help',['--project','F1','--help']),('resume',['--project','P','--resume']),('conflict',standard+['--recover','R','--compile','new'])]+[(flag+str(bool(v)),standard+['--'+flag,v]) for flag,v0 in [('compile','new'),('recover','R'),('signal','S')] for v in ['',v0]]:
 node(n,project+"console.log(JSON.stringify(args),Boolean(args['--compile']),Boolean(args['--recover']),Boolean(args['--signal']))",args)
for n,args in [('audit',['--audit','R']),('omit',[]),('extra',['--audit','R','--design','yes']),('help',['--help'])]:
 node(n,"import path from 'node:path';\n"+lines('skills/nova/core/cli.ts',16,46)+'console.log(argumentsOf(process.argv.slice(2)))',['--platform','P']+args)
for n,args in [('legacy',['--import-legacy','L','--platform','P','--authoring','A','--output','O']),('short',['--import-legacy','L'])]:
 node(n,'const values=process.argv.slice(2);\n'+lines('skills/nova/project/legacy-import-cli.ts',10,17)+'console.log(args)',args)
dep='scripts/deploy.sh'
shell='set -eu\n'+''.join(lines(dep,a,b) for a,b in [(97,97),(117,117),(709,713),(943,951),(217,234),(2764,2777),(2812,2823)])+'''
NAMESPACE=T08 YELLOW= NC=
warn(){ :; }
log(){ :; }
warn_nonfatal_failure(){ echo warning; }
err(){ echo blocked; }
cmd_teardown_prism(){ echo prism; }
run_destructive_teardown(){ cleanup_leftover_pvcs; }
kubectl(){
 case "$1" in
 get) cat inventory ;;
 delete) echo "selected $3"; sed -i "/^$3$/d" inventory; if [[ $mode == stop ]]; then exit 75; fi ;;
 rollout) return 1 ;;
 *) exit 99 ;;
 esac
}
'''
for mode in ['reject','yes','stop','skip']:
 with tempfile.TemporaryDirectory() as t:
  inv=P(t)/'inventory'
  inv.write_text('own\nforeign\n')
  run(mode,['bash','-c',('KUBECLAW_DEPLOY_PRISM=false\n' if mode=='skip' else '')+shell+'mode='+mode+'\ncmd_teardown'],'no\n' if mode=='reject' else 'yes\n',t)
  print('rest',inv.read_text().splitlines())
for v in ['','true','bad']:
 run('partial'+v,['bash','-c','ALLOW_PARTIAL_INFRA='+v+'\n'+shell+'wait_for_rollout_required demo'])
for name,alias,a,b in [('pipeline-review','buildPipelineReviewRequest',143,149),('case-study','buildCaseStudyRequest',188,195)]:
 src=lines('skills/nova/plugins/'+name+'/src/protocol.ts',2,100)
 node(name,src+'const '+alias+'=buildRequest;\n'+lines('tests/verification/contracts/check-plugin-agent-output-contracts.mts',a,b))
 pre=src+"""const exec={runId:'R',attemptNumber:1},bundle={target:{runId:'T'},pipelineId:'F1',evidence:[{evidenceId:'x'}]},input={task:'S1'};
 console.log(buildRequest('agent',input,exec,bundle).protocol);
 const id=process.argv[2]==='bad'?'y':'x';"""
 for v in (['valid','bad','array','unknown'] if a==143 else ['valid','bad','inline','foreign','missing']):
  post="""console.log(parseReport({status:'reviewed',summary:'S',observations:dimensions.map(dimension=>({dimension,finding:'F',priority:process.argv[2]==='array'?['low']:process.argv[2]==='unknown'?'unknown':'low',evidenceIds:[id]}))},input,exec,bundle).status)""" if a==143 else """const markdown=requiredSections.map(s=>'## '+s).join(process.argv[2]==='inline'?' ':'\\n')+'\\n[evidence:'+(process.argv[2]==='missing'?'y':id)+']'+(process.argv[2]==='foreign'?'[evidence:y]':'');
 console.log(parseCaseStudy({status:'generated',markdown,evidenceIds:[id]},input,exec,bundle).status)"""
  node(name+'-'+v,pre+post,[v])
for t in ['json','text/event-stream']:
 for v in [{'id':1,'result':{}},{'id':2,'result':{}},{'id':1}]:
  node(t+str(v),"const options={},res={headers:{'content-type':"+json.dumps(t)+"}},resolve=console.log,text="+json.dumps(('data:' if t!='json' else '')+json.dumps(v))+";\n"+lines('charts/kubeclaw/files/ops-mcp/client.mjs',21,25))
for n in [0,1]:
 node('existing'+str(n),'const data={count:'+str(n)+'};\n'+lines('gitops/platform/familyclaw-initialization/run.mjs',79,80))
for v in [None,'','https://fixture.invalid/mcp']:
 env={} if v is None else {'OPS_MCP_URL':v}
 for path,z in [('ops/pod/shell.sh',17),('ops/pod/verify.py',13)]:
  expr=re.search(r"os.environ(?:\.get\(.*?\)|\[.*?\])",lines(path,z,z))[0]
  try: print(path,v,repr(eval(expr,{'os':type('Local',(),{'environ':env})})))
  except KeyError:print(path,v,'KeyError')
for mode in ['empty','error','lost']:
 run(mode,[sys.executable,'-'],'''import os
os.environ['OPS_DEFAULT_NAMESPACE']='T08'
def call(method,args):
    params=args
    if method=='tools/list':return {'tools':[{'name':'namespace_overview'}]}
    if mode=='lost':raise ConnectionError('lost')
    reply={'result':{'isError':True} if mode=='error' else {}}
'''+lines('ops/pod/verify.py',23,25)+'mode='+repr(mode)+'\n'+lines('ops/pod/verify.py',29,33))
for n in [2,1048576]:
 import time
 s="const args={audit:'R'},platform={},runRoot=()=>'',readPipelineAudit=()=>({runId:'R',payload:'x'.repeat("+str(n)+")});\n"+lines('skills/nova/core/cli.ts',51,54)
 with subprocess.Popen(['node','--input-type=module','-e',s],stdout=subprocess.PIPE,env={'PATH':os.environ['PATH']}) as child:
  time.sleep(0.5)
  out=child.communicate(timeout=4)[0]
  print('pipe',n,child.returncode,len(out),out.endswith(b'}\n'))
for mode,days,discard in [(None,None,'true'),('retain_days','','1'),('retain_days','2','1'),('retain_days','15','1'),('',None,None)]:
 env={k:v for k,v in zip(['BUSTER_V2_RETENTION_MODE','BUSTER_V2_RETENTION_DAYS','BUSTER_V2_DISCARD_LEGACY_JOURNAL'],[mode,days,discard]) if v!=None}
 node(str([mode,days,discard]),'Object.assign(process.env,'+json.dumps(env)+');const x={\n'+lines('docker/buster-runtime-entrypoint.sh',200,204)+'};\n'+lines('skills/buster/engine/test-gates/run-retention.ts',20,31)+'console.log(retentionPolicy(x.retention),x.discardLegacyJournal)')
for scope in [None,'','buster']:
 node('scope'+repr(scope),('' if scope is None else 'process.env.RUNTIME_RECEIPT_SCOPE='+json.dumps(scope)+';')+lines('scripts/updates/release-images.mjs',56,58)+'console.log(receiptScope)')
for n in ['buster-buildkit-smoke','nova-buildkit-preflight']:
 run(n,['bash','-c','warn(){ echo warning; }; cmd_nova_buildkit_preflight(){ echo alias-call; }; case "$1" in\n'+lines(dep,2891,2897)+'esac','bash',n])
for n in ['OK','bad']:
 node('remote'+n,"import path from 'node:path';\n"+lines('skills/buster/engine/remote-plan-cli.ts',6,11)+"console.log(configArgument(['--config',process.argv[2]]))",['P' if n=='OK' else ''])
for z in [265,276]:
 expr=lines('tools/ops-mcp/src/server.mjs',z,z).split('if (')[1].split(') {')[0]
 node('register'+str(z),"""for (const value of ['','true','1']) for(const readAllNamespaces of [false,true]){const config={policyFile:'P'},principal={readAllNamespaces};process.env.OPS_SECRET_BRIDGE=value;process.env.OPS_HOST_STATUS_IP=value;console.log(value,readAllNamespaces,Boolean("""+expr+"""))}""")
node('provision',"""for(const value of [undefined,'','fixture']){if(value!==undefined)process.env.OPS_MCP_PROVISION_FILE=value;console.log(JSON.stringify("""+lines('tools/ops-mcp/src/provision.mjs',142,142).split('readFileSync(')[1].split(',')[0]+"""))}""")
for mode in ['existing','lost']:
 run('interactive'+mode,[sys.executable,'-'],'''import sys
from types import SimpleNamespace
SECRET='fixture'
def kubectl(*args):
 return SimpleNamespace(returncode=0,stdout='exists')
def test():
'''+(lines('tools/familyclaw-telegram-token.py',54,58) if mode=='existing' else '    raise TimeoutError("lost")\n')+'main=test\n'+lines('tools/familyclaw-telegram-token.py',91,102))
 node('job'+mode,"const bot='fixture',name='demo';function main(){"+("const kubectl=()=>JSON.stringify({metadata:{annotations:{'familyclaw.io/telegram-bot':bot}},data:{TELEGRAM_BOT_TOKEN:true}});"+lines('gitops/platform/familyclaw-initialization/telegram-enrollment.mjs',14,22) if mode=='existing' else "const secret={},execFileSync=()=>{throw Error('lost')};"+lines('gitops/platform/familyclaw-initialization/telegram-enrollment.mjs',61,70))+"}main()")
cli='docs/reference/cli.md'
verbs=set(re.findall(r'./scripts/deploy.sh ([a-z0-9-]+)',lines(cli,31,71)))
cases=set(re.findall(r'^  ([a-z0-9-]+)\)',lines(dep,2858,2995),re.M))
print('verbs',len(verbs),len(cases),verbs^cases)
scripts=json.load(open('package.json'))['scripts']
print('scripts',len(scripts),[(n,n in scripts) for n in ('docs:check:generated','docs:build','docs:test','docs:serve')])
for key in ('OPS_EXEC_NAMESPACES','OPS_MCP_URL','OPS_MCP_PROVISION_FILE','OPS_HOST_STATUS_IP','OPS_SECRET_BRIDGE','BUSTER_V2_DISCARD_LEGACY_JOURNAL','BUSTER_V2_RETENTION_MODE','BUSTER_V2_RETENTION_DAYS','RUNTIME_RECEIPT_SCOPE','RUNTIME_PUBLICATION_SCOPE'):
 print(key,P('docs/reference/environment-variables.md').read_text().count(key))
for n in ['original','adapted','unknown']:
 code=lines('charts/kubeclaw/files/buster-runtime-launcher.sh',11,18)
 node(n,"const raw="+json.dumps(lines('docker/buster-runtime-entrypoint.sh',138,138).strip())+";const original="+{'original':'raw','adapted':"raw.replace(' -R','')",'unknown':"'other'"}[n]+";const fs={writeFileSync:(_,s)=>console.log(s)};\n"+code)
