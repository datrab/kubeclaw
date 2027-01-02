import tempfile,subprocess as sp,pathlib as p,shutil,time,os,signal
def run(base,*args):return sp.Popen(['node','install.mjs',str(base),*args],stdout=sp.PIPE,stderr=sp.STDOUT,text=True,start_new_session=True)
def wait(c):
 try:out=c.communicate(timeout=20)[0]
 except sp.TimeoutExpired:os.killpg(c.pid,signal.SIGKILL);raise
 print(c.returncode,out.strip(),flush=True)
for mode in ('race','stop'):
 with tempfile.TemporaryDirectory(prefix='t09inst-') as name:
  base=p.Path(name);src=base/'source';src.mkdir();dest=base/'installed';dest.mkdir();print(mode,flush=True)
  for n in ('src','schemas','plugin.json'):
   f=p.Path('docs/extend/examples/minimal-stage')/n
   (shutil.copytree if f.is_dir() else shutil.copy)(f,src/n)
  wait(run(base,'read'));cs=[run(base)]; deadline=time.monotonic()+16
  while time.monotonic()<deadline and cs[0].poll() is None:
   if list(dest.glob('.staging/*/package/plugin.json')):
    os.killpg(cs[0].pid,signal.SIGSTOP);print('one stopped');break
   time.sleep(.001)
  cs.append(run(base));deadline=time.monotonic()+16
  while time.monotonic()<deadline and all(c.poll() is None for c in cs):
   if len(list(dest.glob('.staging/*/package/plugin.json')))==2:
    print('double staging',flush=True)
    if mode=='stop':
     for c in cs:os.killpg(c.pid,signal.SIGKILL)
    break
   time.sleep(.002)
  if cs[0].poll() is None:os.killpg(cs[0].pid,signal.SIGCONT)
  for c in cs:wait(c)
  for a in [('read',),(),('read',)]:
   print('staged',len(list(dest.glob('.staging/*'))),'published',len(list(dest.glob('example*'))),flush=True);wait(run(base,*a))
