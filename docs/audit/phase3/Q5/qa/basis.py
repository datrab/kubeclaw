"""Q5. In docs/audit der Audit-Basis mit python3 phase3/Q5/qa/basis.py ausführen."""
from pathlib import Path
from hashlib import sha1
from collections import Counter
import csv
import json

def oid(kind, data):
    return sha1(kind + b' ' + str(len(data)).encode() + b'\0' + data).digest()

def tree(nodes):
    # Git sorts a subdirectory by the name with a slash appended.
    entries = {}
    for key, value in nodes.items():
        if isinstance(value, dict):
            entries[key+b'/'] = b'40000 '+key+b'\0'+tree(value)
        else:
            mode, digest = value
            entries[key] = mode+b' '+key+b'\0'+digest
    return oid(b'tree', b''.join(entries[k] for k in sorted(entries)))

def rows(name):
    with open(name+'.csv', newline='', encoding='utf-8') as f:
        return list(csv.DictReader(f))

pins = {
    "progress.json": "db10376b9e6f58dfe9441d9632633a208ac39ad7",
    "inventory.csv": "beb3211148edea6e5e8af48f159ffc49f4c34285",
    "packages.csv": "7ed0073d072f5ef0862734af26c7355797623267",
    "findings.csv": "e8954bc36c58f5b1bbc100eedb1cce9f61c8ab5e",
    "issue-links.csv": "b63eb6972d7fc0ac1f3e6e531c703a6969b5b9cb",
    "phase2/Kriterien.csv": "a708bb4d4235c79df5e1e0cad74b1a6e644027d3",
    "phase2/Empfehlungen.csv": "0296135c54fa9c802f375e4830950c82cb2ff53f",
    "phase2/Restfragen.csv": "1d8a6a97de4b31ae4f1b70fa65c36263593747b0",
    "phase2/main-delta.csv": "9014ab83b3f61a9403669666ab1961e87853909e"
}
for path, digest in pins.items():
    raw = Path(path).read_bytes()
    assert any(oid(b'blob', b).hex()==digest for b in (raw, raw+b'\n')), path
j = json.loads(Path('progress.json').read_text())
assert j['commit']=='ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9'
assert j['phase2_final_review']['result']=='PASSED'
inventory, packages = rows('inventory'), rows('packages')
assert len({r['path'] for r in inventory})==len(inventory)==j['files']==3896
assert len({r['area'] for r in packages})==j['areas']==24
ids={r['id'] for r in packages}
assert len(ids)==len(packages)==j['packages']==740
assert Counter(r['package'] for r in inventory)=={r['id']:int(r['files']) for r in packages}
assert sum(int(r['blocks']) for r in packages)==j['blocks']==1068
root={}
for r in inventory:
    d=root
    *dirs,name=r['path'].encode().split(b'/')
    for folder in dirs:
        d=d.setdefault(folder,{})
    d[name]=(r['mode'].encode(),bytes.fromhex(r['oid']))
assert tree(root).hex()==j['tree']=='ed0a3973006d3eae9af490a58d2c426bcb603e4b'
k=rows('phase2/Kriterien')
key=lambda r:r['package']+'/'+r['criterion']
assert len(k)==8880 and {key(r) for r in k}=={p+'/K%02d'%i for p in ids for i in range(1,13)}
for field,count in [('original','original_counts'),('accepted','criteria_counts')]:
    assert Counter(r[field] for r in k)==j[count]
assert sum(r['original']!=r['accepted'] for r in k)==118
b=rows('phase2/Restfragen')
assert len(b)==530 and {r['key'] for r in b}=={key(r) for r in k if r['accepted']=='BLOCKED'}
assert Counter(r['decision'] for r in b if r['priority']=='P1')==dict(D1=6,D2=18,D3=2,D4=2,D5=3,D6=1)
assert len({r['id'] for r in rows('findings')})==1147
assert len({r['issue_id'] for r in rows('issue-links')})==39
assert len({r['id'] for r in rows('phase2/Empfehlungen')})==137
assert Counter(r['action'] for r in rows('phase2/Empfehlungen'))==j['recommendations']
assert len(rows('phase2/main-delta'))==39
print('Q5 QA Basis PASS',j['commit'],tree(root).hex())
