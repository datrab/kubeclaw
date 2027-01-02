from pathlib import Path
import tempfile,subprocess,os
s='\n'.join(Path('charts/kubeclaw/templates/deployment.yaml').read_text().splitlines()[467:477])
assert s.strip().endswith('done')
with tempfile.TemporaryDirectory() as t:
 root=Path(t)
 for d in ['workspace','init-workspace']:(root/d).mkdir()
 for src,override in [(False,True),(True,False),(True,True),(False,False)]:
  a=root/'workspace/AGENTS.md';b=root/'init-workspace/AGENTS.md'
  a.write_text('old');b.unlink(missing_ok=True)
  if src:b.write_text('new')
  subprocess.run(['sh','-c',s.replace('/init-workspace/','./init-workspace/').replace('/workspace/','./workspace/')],cwd=t,env={**os.environ,'OVERRIDE_WORKSPACE':str(override).lower()},timeout=3,check=True)
  print(src,override,a.read_text())
