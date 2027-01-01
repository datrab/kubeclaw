"""Nur lesend. Python 3, vom Q6-Verzeichnis aus oder mit Pfad zu docs/audit als erstem Argument."""
from pathlib import Path
import collections, csv, json, re, sys
here=Path(__file__).resolve().parent
root=Path(sys.argv[1]) if len(sys.argv)>1 else here.parents[1]
def read(n,folder=here):
    with (folder/(n+'.csv')).open(encoding='utf-8',newline='') as f:
        return list(csv.DictReader(f))
def keyed(rows,name):
    v={x[name]:x for x in rows}
    assert len(v)==len(rows)>0,name
    return v
def load(n):return json.loads((here/(n+'.json')).read_text(encoding='utf-8'))
def require(a,b):
    if set(a)!=set(b):raise ValueError((sorted(set(a)-set(b)),sorted(set(b)-set(a))))
p=keyed(read('packages',root),'id')
i=keyed(read('inventory',root),'path')
c=read('phase2/Kriterien',root)
f=keyed(read('findings',root),'id')
j=keyed(read('issue-links',root),'issue_id')
s=keyed(read('phase2/Empfehlungen',root),'id')
r=keyed(read('phase2/Restfragen',root),'key')
m=keyed(read('Pakete'),'package')
a=keyed(load('CLI')+load('Rollen')+load('Dokumentation'),'id')
q=keyed(read('Quellen'),'path')
require(p,m)
assert (len(p),len(i),len(c),len(f),len(s),len(r),len(j))==(740,3896,8880,1147,137,530,39)
assert sum(int(v['blocks']) for v in p.values())==1068
require((x['package']+'/'+x['criterion'] for x in c),(z+'/K%02d'%k for z in p for k in range(1,13)))
require(f,(n for x in c for n in (x['findings']+' '+x['context']).split()))
require(r,(x['package']+'/'+x['criterion'] for x in c if x['accepted']=='BLOCKED'))
require((x['package']+'/'+x['criterion'] for x in c if x['original']!=x['accepted']),keyed(read('Nachtraege'),'key'))
assert len(read('Nachtraege'))==118
assert collections.Counter(x['accepted'] for x in c)==load('Basis')['accepted']
require(s,(n for v in m.values() for n in v['S7'].split()))
for state,column in [('BLOCKED','offen'),('N/A','nicht_anwendbar')]:
    require(((x['package'],x['criterion']) for x in c if x['accepted']==state),((z,k) for z,v in m.items() for k in v[column].split()))
for x in c:
    if x['criterion']=='K12':assert x['accepted']==m[x['package']]['K12_aktuell']
for z,v in m.items():
    assert int(v['paths'])==int(p[z]['files']) and v['Entscheidungsgrenze']
    assert all(n in a for n in (v['direct']+' '+v['Fachkontext']).split())
    require(v['S7'].split(),(n for n,t in s.items() if z in t['packages'].split()))
    lines=(root/'phase2'/(z+'.md')).read_text(encoding='utf-8').splitlines()
    assert 'K12' in lines[int(v['K12_Bericht_Zeile'])-1],z
for x in read('Gebiete'):
    subset=[v for z,v in m.items() if z.startswith(x['area']+'-')]
    assert len(subset)==int(x['packages'])>0
    assert sum(int(y['paths']) for y in subset)==int(x['paths'])
    assert sum(bool(y['direct']) for y in subset)==int(x['direct'])
assert len(keyed(read('Gebiete'),'area'))==24
keyed(list(a.values()),'ac')
bindings=set()
for n,x in a.items():
    assert all(x.get(k) for k in ['contract','owner','version','ac','forward','reverse','refs','probe','verdict','next','reuse']) and x['owner']=='Q6'
    assert x.get('actual') or x.get('observed')
    assert set(x['findings']+x.get('context',[]))<=f.keys() and set(x['issues'])<=j.keys()
    assert x['verdict'] in ['PASS','FINDING','BLOCKED','N/A']
    assert len(x['K'])==12 and all(re.match(r'^(PASS|FINDING|BLOCKED|N/A) .+',k) for k in x['K']),n
    for ref in x['refs']:
        path,lines=ref.split(':')
        nums=list(map(int,re.findall('[0-9]+',lines)))
        assert min(nums)>0 and max(nums)<=int(i[path]['lines']),ref
        assert q[path]['blob_D']==i[path]['oid'] and q[path]['package']==i[path]['package']
        bindings.add((n,path))
require(bindings,((n,path) for path,v in q.items() for n in v['handoffs'].split()))
require(((n,i[path]['package']) for n,path in bindings),((n,z) for z,v in m.items() for n in v['direct'].split()))
g=read('Grenzen')
for label,expected in [('findings',[k for k,x in f.items() if x['priority'] in ('P0','P1')]),('Restfragen',[k for k,x in r.items() if x['priority']=='P1']),('issue-links',j),('Empfehlungen',[k for k,x in s.items() if x['action']=='REMOVE'])]:
    require(expected,keyed([x for x in g if x['source']==label],'key'))
assert all(not x['Q6_Leserbezug'] or x['Q6_Leserbezug'] in a for x in g)
assert all(x['Vertrag'] in a for x in read('Folgen'))
require((p for p in i if p.startswith('docs/') and p.endswith('.md')),(x[0] for x in load('Reader')['pages']))
print(json.dumps(dict(packages=len(m),paths=len(i),D_anchors=len(q),contracts=len(a),judgements=collections.Counter(x['verdict'] for x in a.values()),criteria=collections.Counter(k.split()[0] for x in a.values() for k in x['K'])),indent=2))
