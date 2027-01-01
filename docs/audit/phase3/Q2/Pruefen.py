"""python3 -B Pruefen.py [Pfad zu docs/audit der Auditbasis]"""
from pathlib import Path
import csv, json, re, sys
from collections import Counter
q=Path(__file__).resolve().parent
a=Path(sys.argv[1]) if len(sys.argv)>1 else q.parent.parent
def table(path):
    with path.open(encoding='utf8',newline='') as f: return list(csv.DictReader(f))
def keyed(rows,k):
    d={r[k]:r for r in rows}
    assert d and len(d)==len(rows)
    return d
def ids(rows,key): return {x for r in rows for x in r[key].split()}
def data(p): return json.loads((q/(p+'.json')).read_text())
D='ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9'
M='09a8fe8d2d75a5148c74cba195b39fff7728d0c5'
assert json.loads((a/'progress.json').read_text())['commit']==D
packages=keyed(table(a/'packages.csv'),'id')
inv=keyed(table(a/'inventory.csv'),'path')
main=keyed(table(a/'phase2/main-delta.csv'),'path')
issues=keyed(table(a/'issue-links.csv'),'issue_id')
findings=keyed(table(a/'findings.csv'),'id')
s7=keyed(table(a/'phase2/Empfehlungen.csv'),'id')
rest=keyed(table(a/'phase2/Restfragen.csv'),'key')
k=table(a/'phase2/Kriterien.csv')
assert [len(x) for x in [packages,inv,main,issues,findings,s7,rest,k]]==[740,3896,39,39,1147,137,530,8880]
assert len({(x['package'],x['criterion']) for x in k})==8880
assert Counter(x['accepted'] for x in k)=={'PASS':5064,'FINDING':3048,'BLOCKED':530,'N/A':238}
assert sum(x['accepted']!=x['original'] for x in k)==118
assert set(rest)=={x['package']+'/'+x['criterion'] for x in k if x['accepted']=='BLOCKED'}
p=keyed(table(q/'Pakete.csv'),'package')
assert p.keys()==packages.keys() and sum(int(x['Einheiten']) for x in p.values())==1068
assert ids(p.values(),'Befund_und_Kontext')==findings.keys() and ids(p.values(),'S7')==s7.keys()
assert keyed(table(q/'Vorgaenge.csv'),'issue_id').keys()==issues.keys()
critical=keyed(table(q/'Grenzen.csv'),'Referenz')
assert set(critical)==({i for i,x in findings.items() if x['priority'] in ('P0','P1')}|{i for i,x in rest.items() if x['priority']=='P1'}|{i for i,x in s7.items() if x['action']=='REMOVE'})
cases=keyed(sum([data(n) for n in ('Forge','Forge-Tests','Gate','Lint-Tests','Abgleich','Buster')],[]),'id')
b=data('Buster-K')
bc=keyed(b['checks'],'id')
assert set(bc)=={i for i in cases if i.startswith('B')}
assert len(cases)==107 and len(critical)==125
keys={f'K{i:02}' for i in range(1,13)}
verdicts=Counter()
scores=Counter()
anchors=[]
for i,x in cases.items():
    assert x['owner']=='Q2' and x['ac'] and x['probe'] and x['contract'] and x['forward'] and x['backward'],i
    assert x['packages'] and set(x['packages'])<=p.keys(),i
    assert set(x['findings'])<=findings.keys() and set(x['issues'])<=issues.keys(),i
    verdicts[x.get('judgement',x.get('verdict'))]+=1
    cells=bc.get(i,x)['K']
    assert set(cells)==keys
    for v in cells.values():
        status,proof=v if isinstance(v,list) else (v.get('status',v.get('verdict')),v['evidence'])
        assert status in ('PASS','BLOCKED','N/A','FINDING') and proof,(i,v)
        scores[status]+=1
    aa=x.get('evidence') or ([x['forward'],x['backward']]+x.get('via',[]) if i.startswith('B') else x['forward']+x['backward'])
    for r in aa:
        assert not r.get('package') or r['package'] in x['packages'],(i,r)
    anchors.extend(aa)
anchors+=b['additional']
for r in anchors:
    path=r['path']
    if r.get('ref',D)==M:
        assert r['oid']==main[path]['blob_main']
    else:
        assert r['oid']==inv[path]['oid'] and r['package']==inv[path]['package'],r
        for part in str(r['lines']).replace('–','-').split(','):
            points=list(map(int,part.split('-')))
            assert 1<=points[0]<=points[-1]<=int(inv[path]['lines']),r
allowed=set(cases)|{'Q1','Q3','Q4','Q5','Q6'}
assert ids(critical.values(),'Pruefbezug')<=allowed
assert ids(table(q/'Vorgaenge.csv'),'Bezug')<=allowed
for i,r in p.items():
    assert r['Grund'] and r['Bezug'] and set(r['Bezug'].split())<=allowed,i
    direct={z for z,x in cases.items() if i in x['packages']}
    assert direct==(set(r['Bezug'].split()) if r['Rolle']=='Anker' else set()),i
    sub=[x for x in k if x['package']==i]
    assert {x['criterion'] for x in sub}==keys
    assert int(r['Pfade'])==sum(x['package']==i for x in inv.values())
    assert r['Einheiten']==packages[i]['blocks']
    assert ids(sub,'findings')|ids(sub,'context')==set(r['Befund_und_Kontext'].split())
    assert set(r['S7'].split())=={z for z,x in s7.items() if i in x['packages'].split()}
    assert ids(sub,'issues')==set(r['Vorgang_P2'].split())
    for col,test in [('Aenderungen',lambda x:x['original']!=x['accepted']),('BLOCKED',lambda x:x['accepted']=='BLOCKED'),('NA',lambda x:x['accepted']=='N/A')]:
        assert set(r[col].split())=={x['criterion'] for x in sub if test(x)},(i,col)
index=keyed(table(q/'Index.csv'),'ID')
assert index.keys()==cases.keys()
for i,r in index.items():
    c=cases[i]
    assert r['Federfuehrung']=='Q2' and r['Urteil']==c.get('judgement',c.get('verdict')) and r['AC']==c['ac']
    assert r['Hauptbeleg'] in index and index[r['Hauptbeleg']]['Hauptbeleg']==r['Hauptbeleg']
    assert set(r['Querverweis'].split())<=set(cases)|set(s7)
    assert i in keyed(data(r['Dateistamm']),'id')
assert len(ids(index.values(),'Hauptbeleg'))==100
phase4=keyed(table(q/'Phase4.csv'),'ID')
assert len(phase4)==10 and ids(phase4.values(),'Belege')<=set(cases)
for area in sorted({i[:3] for i in p}):
    subset=[r for i,r in p.items() if i.startswith(area)]
    print(area,len(subset),*[sum(r['Rolle']==s for r in subset) for s in ('Anker','Kontext','Abgrenzung')])
print(len(anchors),len({(r['path'],r['oid']) for r in anchors}),verdicts,scores)
