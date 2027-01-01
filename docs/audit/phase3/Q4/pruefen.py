"""Q4-Abgleich am ausgecheckten Auditstand, nur lesend. Python 3.10+."""
import csv
import json
from pathlib import Path
from collections import Counter

root = Path(__file__).resolve().parent
audit = root.parents[1]
def rows(p):
    with p.open(encoding='utf-8', newline='') as f:
        return list(csv.DictReader(f))

def index(p, key, size):
    values = rows(p)
    result = {v[key]: v for v in values}
    assert len(result) == len(values) == size, p
    return result

def words(rs, key):
    return {v for r in rs for v in r[key].split()}

def main():
    if not __debug__:
        raise RuntimeError('Assertions erforderlich')
    inv = index(audit/'inventory.csv','path',3896)
    packages = index(audit/'packages.csv','id',740)
    assert sum(int(x['blocks']) for x in packages.values()) == 1068
    findings = index(audit/'findings.csv','id',1147)
    issues = index(audit/'issue-links.csv','issue_id',39)
    base = audit/'phase2'
    rec = index(base/'Empfehlungen.csv','id',137)
    blocks = index(base/'Restfragen.csv','key',530)
    delta = index(base/'main-delta.csv','path',39)
    cells = rows(base/'Kriterien.csv')
    keys = {(x['package'],x['criterion']) for x in cells}
    assert len(cells)==8880 and keys=={(p,f'K{k:02}') for p in packages for k in range(1,13)}
    assert words(cells,'findings') | words(cells,'context') == set(findings)
    assert words(cells,'issues') <= set(issues)
    coverage = index(root/'Pakete.csv','package',740)
    assert packages.keys()==coverage.keys()
    for field, decision, n in [('changes',None,118),('blocked','BLOCKED',530),('na','N/A',238)]:
        expected = {(c['package'],c['criterion']) for c in cells if (c['accepted']==decision if decision else c['original']!=c['accepted'])}
        assert len(expected)==n and expected=={(p,k) for p,r in coverage.items() for k in r[field].split()}
        if field=='blocked':
            assert {p+'/'+k for p,k in expected} == set(blocks)
    for p,r in coverage.items():
        assert set(r['recommendations'].split())=={k for k,e in rec.items() if p in e['packages'].split()}
        assert r['detail'].strip() and bool(r['handoffs'])==(r['status']=='Bezug'),p
    roles = index(root/'Rollen.csv','path',1799)
    for f,r in roles.items():
        assert inv[f]['package']==r['package'] and coverage[r['package']]['handoffs']
        assert set(r['builderSelection'].split()) <= set(r['bundleInput'].split(','))
    assert sum(bool(r['builderSelection']) for r in roles.values())==1218
    mainrows = index(root/'Main.csv','path',39)
    assert mainrows.keys()==delta.keys()
    for f,r in mainrows.items():
        assert r['package_D']==delta[f]['package_D'] and r['handoffs']
    data = []
    for name in ['B','R','G','Leser','Grenzen','Nachpruefung']:
        data.extend(json.loads((root/(name+'.json')).read_text(encoding='utf-8')))
    ids = {x['id'] for x in data}
    assert len(ids)==len(data)==len({x['ac'] for x in data})==76
    assert len({(x['rev'],x['source'],x['target'],x['contract']) for x in data})==76
    assert words(coverage.values(),'handoffs') | words(mainrows.values(),'handoffs') == ids
    follow = index(root/'Folgepruefungen.csv','id',13)
    assert words(follow.values(),'contracts') == ids
    for x in data:
        assert x.get('lead',x.get('owner'))=='Q4' and x['rev'] in ('D','M')
        assert all(x[k] for k in ['contract','actual','probe','verdict','reuse','next'])
        assert len(x['k'])==12 and all(t.split()[0] in ('PASS','BLOCKED','FINDING','N/A') and len(t.split())>1 for t in x['k'])
        for side in ['source','target']:
            f,lines=x[side].split(':',1)
            old=inv.get(f,{})
            change=delta.get(f) if x['rev']=='M' else None
            expected=change['blob_main'] if change else old['oid']
            assert x.get(side+'_oid',x.get(side+'Oid'))==expected and lines,x['id']
            pkg=x.get(side+'_package',x.get(side+'Package'))
            assert pkg==old['package'] if old else pkg in ('M+','M-added'),x['id']
    gates=index(root/'Entscheidungsgrenzen.csv','key',164)
    assert set(gates)==({k for k,f in findings.items() if f['priority'] in ('P0','P1')} |
        {k for k,b in blocks.items() if b['priority']=='P1'} |
        {k for k,r in rec.items() if r['action']=='REMOVE'} | set(issues))
    assert words(gates.values(),'direct')-{'-'} <= ids
    assert words(gates.values(),'interface') <= ids | {'Q1','Q2','Q3','Q4','Q5','Q6'}
    assert len(rows(root/'Archiv.csv'))==309 and len(rows(root/'Auswahl.csv'))==26
    for a in sorted({p[:3] for p in coverage}):
        print(a,Counter(r['status'] for p,r in coverage.items() if p[:3]==a))
    print(Counter((a['rev'],a['verdict']) for a in data))
    print(Counter(k.split()[0] for a in data for k in a['k']))
if __name__=='__main__':
    main()
