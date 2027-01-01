"""Lokale Strukturprüfung im Audit-Checkout mit python3 docs/audit/phase3/Q3/verify.py."""
from pathlib import Path
from collections import Counter
import csv, json, re

here = Path(__file__).resolve().parent
audit = here.parents[1]
def rows(name, root=here):
    with (root / (name+'.csv')).open(encoding='utf-8', newline='') as f:
        return list(csv.DictReader(f))
def keyed(data, field):
    d = {x[field]: x for x in data}
    assert d and len(d) == len(data), field
    return d
def get(path):
    return json.loads((here/path).read_text(encoding='utf-8'))
def flat(data, key):
    return {i for x in data for i in x[key].split()}

assert __debug__, 'run without -O'
progress = json.loads((audit/'progress.json').read_text())
assert progress['commit']=='ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9' and progress['phase2']=='COMPLETE'
I = keyed(rows('inventory',audit),'path')
P = keyed(rows('packages',audit),'id')
C = keyed(rows('coverage'),'package')
F = keyed(rows('findings',audit),'id')
J = keyed(rows('issue-links',audit),'issue_id')
K = rows('phase2/Kriterien',audit)
B = keyed(rows('phase2/Restfragen',audit),'key')
S = keyed(rows('phase2/Empfehlungen',audit),'id')
H = keyed(rows('s7'),'s7')
assert set(P)==set(C)=={x['package'] for x in I.values()}
assert (len(I),len(P),sum(int(p['blocks']) for p in P.values()))==(3896,740,1068)
assert len(K)==len({(k['package'],k['criterion']) for k in K})==8880
assert Counter(k['accepted'] for k in K)=={'PASS':5064,'FINDING':3048,'BLOCKED':530,'N/A':238}
assert sum(k['original']!=k['accepted'] for k in K)==118
assert set(B)=={k['package']+'/'+k['criterion'] for k in K if k['accepted']=='BLOCKED'}
assert set(F)==flat(C.values(),'findings')|flat(C.values(),'context') and len(F)==1147
assert len(J)==39 and set(J)==set(keyed(rows('issues'),'issue'))
assert len(S)==137 and set(H)==set(S)
T = keyed([t for f in sorted(here.glob('*/transfers.json')) for t in json.loads(f.read_text())],'id')
assert len(T)==len({t['ac'] for t in T.values()})==95
assert len({(t['source'],t['contract'],t['target'],t['actual']) for t in T.values()})==len(T)
A = rows('anchors')
assert {x['id'] for x in A}==set(T)
for t in T.values():
    assert t['owner']=='Q3' and all(t[k] for k in 'ac forward reverse contract actual probe reuse risk next'.split()), t['id']
    assert len(t['k'])==12 and all(re.match(r'^(PASS|FINDING|BLOCKED|N/A) .+',k) for k in t['k']),t['id']
    assert set(t['findings'])<=set(F) and set(t['issues'])<=set(J),t['id']
    anchors=[x for x in A if x['id']==t['id']]
    assert len(anchors)==2+len(t.get('support',[]))+len(t.get('artifacts',[]))
    for side,field in [('forward','source'),('reverse','target')]:
        assert [x['path']+':'+x['lines'] for x in anchors if x['side']==side]==[t[field]], t['id']
for x in A+rows('s7-anchors')+rows('commands'):
    i=I[x['path']]
    assert i['oid']==x['oid'] and x.get('package',i['package'])==i['package'],x
    if x.get('lines')!='binary':
        bounds=(x.get('lines') or (x.get('start_line',x.get('line',''))+'-'+x.get('end_line',x.get('line','')))).split('-')
        left,right=bounds[0],bounds[-1]
        assert 1<=int(left)<=int(right)<=int(i['lines']),x
for p,c in C.items():
    ks=sorted((k for k in K if k['package']==p),key=lambda k:k['criterion'])
    assert [k['criterion'] for k in ks]==[f'K{i:02}' for i in range(1,13)]
    assert c['K']==''.join(k['accepted'][0] for k in ks)
    assert set(c['changed'].split())=={k['criterion'] for k in ks if k['original']!=k['accepted']}
    assert set(c['blocks'].split())=={k['criterion'] for k in ks if k['accepted']=='BLOCKED'}
    for key in ['context','issues','findings']:
        assert set(c[key].split())==flat(ks,key),(p,key)
    assert set(c['s7'].split()+c['adjacent'].split())=={s for s,v in S.items() if p in v['packages'].split()}
    for key in ['from','to','other','related','diagnostic']:
        assert set(c[key].split())<=set(T),(p,key)
    assert any(c[k] for k in ['from','to','other','diagnostic','related']) or int(c['registrations']) or int(c['manifests']),p
    if c['role']=='CONTEXT':
        assert c['limit'] and I[c['basis']]['package']==p
for s,x in H.items():
    assert x['action']==S[s]['action'] and x['reason']
    assert set(x['relatedQ3'].split())<=set(T)
    assert bool(x['relatedQ3'])==(x['focus']=='Q3')
    if x['action'] in ('REMOVE','REWRITE'): assert x['relatedQ3']
assert set(keyed(rows('priority'),'finding'))=={i for i,f in F.items() if f['priority'] in ('P0','P1')}
assert set(keyed(rows('gates'),'key'))=={i for i,b in B.items() if b['priority']=='P1'}
for x in rows('priority')+rows('gates'):
    assert x['comparison'] in T
R = get('plugins/registrations.json')
reader = keyed(get('plugins/readers.json'),'key')
assert {x['package']+':'+x['id'] for x in R}==set(reader) and len(reader)==len(R)==68
for x in reader.values():
    assert x['transfer'] in T and I[x['reader'].split(':')[0]]['oid']==x['readerOid']
assert len(rows('areas'))==24
for x in rows('areas'):
    area=x['area']
    assert int(x['packages'])==sum(p.startswith(area) for p in C)
    assert int(x['paths'])==sum(i['area']==area for i in I.values())
    for side in ['forward','reverse']:
        assert int(x[side])==len({a['id'] for a in A if a['package'].startswith(area) and a['side']==side})
print(len(C),'Pakete',len(A),'Anker',len(T),'Übergaben',dict(Counter(t['verdict'] for t in T.values())))
print('K01–K12',dict(Counter(k.split()[0] for t in T.values() for k in t['k'])))

for x in rows('issues'):
    assert set(x['explicit'].split())=={t['id'] for t in T.values() if x['issue'] in t['issues']},x
    assert set(x['packages'].split())=={p for p,c in C.items() if x['issue'] in c['issues'].split()},x
for x in rows('priority'):
    assert set(x['direct'].split())=={t['id'] for t in T.values() if x['finding'] in t['findings']},x
for row in rows('phase4'):
    assert set(row['refs'].split())<=set(T) and all(row.values()),row
