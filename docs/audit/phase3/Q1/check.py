"""python3 docs/audit/phase3/Q1/check.py im Audit-Checkout. Optionaler Parameter: lokale Basisdaten."""
import csv, json, re, sys
from pathlib import Path
from collections import Counter
q=Path(__file__).resolve().parent
base=Path(sys.argv[1]) if len(sys.argv)>1 else q.parents[1]
def rows(n,root=q):
 with (root/(n+'.csv')).open(encoding='utf-8-sig',newline='') as stream:return list(csv.DictReader(stream))
def idx(seq,k):
 d={a[k]:a for a in seq}
 assert d and len(d)==len(seq),k
 return d
p=idx(rows('packages',base),'id')
i=idx(rows('inventory',base),'path')
f=idx(rows('findings',base),'id')
u=idx(rows('issue-links',base),'issue_id')
e=idx(rows('phase2/Empfehlungen',base),'id')
k=rows('phase2/Kriterien',base)
r=idx(rows('phase2/Restfragen',base),'key')
status=json.loads((base/'progress.json').read_text())
assert status['commit']=='ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9' and status['phase2']=='COMPLETE'
assert (len(p),len(i),sum(int(a['blocks']) for a in p.values()),len(k),len(f),len(u),len(e),len(r))==(740,3896,1068,8880,1147,39,137,530)
assert Counter(a['package'] for a in i.values())==Counter({n:int(v['files']) for n,v in p.items()})
ks={'K%02d'%j for j in range(1,13)}
assert {(a['package'],a['criterion']) for a in k}=={(n,v) for n in p for v in ks}
assert Counter(a['accepted'] for a in k)=={'PASS':5064,'FINDING':3048,'BLOCKED':530,'N/A':238}
assert sum(a['original']!=a['accepted'] for a in k)==118
assert set(r)=={a['package']+'/'+a['criterion'] for a in k if a['accepted']=='BLOCKED'}
t=idx(sum((json.loads((q/(n+'.json')).read_text()) for n in ['auftrag','graph','resume']),[]),'id')
s=idx(rows('soll'),'id')
c=idx(rows('pakete'),'package')
assert set(t)==set(s) and set(p)==set(c)
paths=set()
for name,a in t.items():
 assert a['owner']==s[name]['owner']=='Q1' and a['ac']==s[name]['ac'] and s[name]['verdict']==a['verdict']
 assert s[name]['canonical']==a.get('partOf',name) and 'partOf' not in t[s[name]['canonical']]
 assert set(a['criteria'])==ks and all(value.startswith(('PASS','FINDING','BLOCKED','N/A')) for value in a['criteria'].values()),name
 assert all(a[key] for key in 'contract forward reverse probe expect actual next reuse ac'.split())
 assert set(a['packages'])<=set(p) and set(a['findings'])<=set(f) and set(a['issues'])<=set(u) and set(a['recommendations'])<=set(e),name
 points=set()
 for x in a['evidence']:
  path=x['path'];paths.add(path)
  assert i[path]['oid']==x['oid'] and i[path]['package']==x['package'] and x['package'] in a['packages'],(name,x)
  assert max(map(int,re.findall('[0-9]+',str(x['lines']))))<=int(i[path]['lines']),(name,x)
  points.add(path+'#'+str(x['lines']))
 assert {s[name]['forward_source'],s[name]['reverse_sink']}<=points
for n,a in c.items():
 assert a['reason'] and a['scope'] in ['Beleg','Kontext','Ausschluss']
 assert set(a['evidence'].split())=={x for x,b in t.items() if n in b['packages']},n
 assert set(a['context'].split())<=set(t) and set(a['issues'].split())<=set(u) and set(a['S7'].split())<=set(e)
 assert set(re.findall(r'Q1-[AGR]\d\d',a['forward']+a['reverse']))<=set(t)
 assert (a['scope']=='Ausschluss')==(not any(a[h] for h in ('forward','reverse','context','evidence')))
 cells=[b for b in k if b['package']==n]
 for key,sel in [('blocked',lambda b:b['accepted']=='BLOCKED'),('NA',lambda b:b['accepted']=='N/A'),('changes',lambda b:b['original']!=b['accepted'])]:
  assert set(a[key].split())=={b['criterion'] for b in cells if sel(b)},(n,key)
assert set(idx(rows('einseitig'),'package'))=={n for n,a in c.items() if bool(a['forward'])!=bool(a['reverse'])}
g=idx(rows('grenzen'),'key')
assert set(g)=={n for n,a in f.items() if a['priority'] in ['P0','P1']}|{n for n,a in r.items() if a['priority']=='P1'}|{n for n,a in e.items() if a['action']=='REMOVE'}
assert all(a['transfer'] in t and a['restriction'] for a in g.values())
reg=rows('registrierung')
assert len(reg)==68 and sum(bool(a['stage']) for a in reg)==21
assert all(a['transfer'] in t and i[a['path']]['oid']==a['oid'] for a in reg)
assert {(a['path'],a['surface'],a['id'],a['module'],a['export']) for a in reg}=={(a['path'],a['surface'],a['id'],a['module'],a['export']) for a in rows('phase1/plugins',base)}
distinct=[a for a in t.values() if 'partOf' not in a]
print(len(distinct),Counter(a['verdict'] for a in distinct),len(paths),'D-Pfade')
print(Counter(a['scope'] for a in c.values()))
for area in sorted({a['area'] for a in p.values()}):
 print(area,Counter(c[n]['scope'] for n in p if n.startswith(area)))
for n,count in [('aenderungen',12),('phase4',10)]:
 records=idx(json.loads((q/(n+'.json')).read_text()),'id')
 assert len(records)==count and all(x['refs'] and set(x['refs'])<=set(t) for x in records.values())
assert len(distinct)==69 and len(paths)==137 and len(t)==71
assert len(set((a['forward_source'],a['reverse_sink'],t[a['id']]['contract']) for a in s.values()))==len(s)
print('Abgleich bestanden')
