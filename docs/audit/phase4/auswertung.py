"""Prüft T01–T09. Ausgabe per --datei, Standard ist ein reiner Soll-Ist-Test."""
import argparse
import csv
from collections import Counter
from pathlib import Path
import sys

root = Path(__file__).resolve().parent

def require(ok, context):
    if not ok:
        raise ValueError(context)

def read(name, header=None):
    with (root / (name + '.csv')).open(encoding='utf-8-sig', newline='') as f:
        data = csv.DictReader(f)
        if header:
            require(data.fieldnames == header, name)
        result = list(data)
        require(result and all(None not in row and all(v is not None for v in row.values()) for row in result), name)
        return result

def index(items, keys):
    result = {}
    for row in items:
        key = tuple(row[k] for k in keys)
        require(key not in result, key)
        result[key] = row
    return result

cases = read('Zuordnung')
links = read('Uebergaben')
extra = read('Varianten')
prior = index(read('../phase3/Belege'), ['ID'])
require((len(cases),len(links),len(extra)) == (36,546,194), 'Umfang')
require(set(index(links,['Beleg'])) == set(prior), 'Belegmenge')
require(len(index(extra,['Schluessel'])) == 194, 'Zusatzaufträge')
owner = {r['id']:r for r in cases}
require(set(owner) == {f'E{i:02}' for i in range(1,37)}, 'Fälle')
expected = {}
for typ, items, key in [('FALL',cases,'id'),('BELEG',links,'Beleg'),('ZUSATZ',extra,'Schluessel')]:
    for r in items:
        e = r.get('Fall',r.get('id'))
        require(owner[e]['session'] == r.get('Session',r.get('session')), e)
        expected[typ,r[key],e] = r
with (root / 'Laufprotokoll.csv').open() as f:
    header = next(csv.reader(f))
require(len(header)==42,'Vorlage')
rank = ['FINDING','BLOCKED','PASS','N/A']
summary, cross, pending = [], [], []
for i in range(1,10):
    team = f'T{i:02}'
    runs = index(read(team+'/Laufprotokoll',header),['fall_id','variante'])
    results = index(read(team+'/Abgleich','typ id fall_id variante urteil beleg grenze'.split()),['typ','id','fall_id'])
    target = {key for key in expected if owner[key[2]]['session']==team}
    require(set(results)==target,(team,target.symmetric_difference(results)))
    used = set()
    for (e,k),row in runs.items():
        require(owner[e]['session']==team and row['produkt_commit']==owner[e]['stand'],(team,e,k))
        require(all(x.strip() for x in row.values()) and row['urteil_bestand'] in rank,(team,e,k))
        if row['urteil_bestand']=='BLOCKED':
            pending.append(dict(Session=team,Fall=e,Variante=k,Grenze=row['pruefgrenze'],Grund=row['begruendung'],Anschluss=row['naechste_pruefung']))
    for (typ,key,e),r in sorted(results.items()):
        refs = [(e,k) for k in r['variante'].split()]
        require(refs and len(refs)==len(set(refs)) and set(refs)<=runs.keys(),(team,key))
        used.update(refs)
        counts = Counter(runs[k]['urteil_bestand'] for k in refs)
        require(r['urteil']==next(j for j in rank if counts[j]),(team,key,counts))
        if typ=='FALL':
            require(set(refs)=={k for k in runs if k[0]==e},e)
            summary.append(dict(Fall=e,Session=team,Gegenstand=owner[e]['gegenstand'],Stand='M' if e=='E33' else 'D',
                                Zeilen=len(refs),PASS=counts['PASS'],FINDING=counts['FINDING'],BLOCKED=counts['BLOCKED'],Urteil=r['urteil']))
        before = prior[key,]['Urteil'] if typ=='BELEG' else ''
        cross.append(dict(Session=team,Fall=e,Typ=typ,ID=key,Art=expected[typ,key,e].get('Art',''),
                          Phase3=before,Phase4=r['urteil'],Abweichung='ja' if before and before!=r['urteil'] else '',
                          Offene_Teilurteile=counts['BLOCKED'],Varianten=r['variante'],Quelle='phase4/'+team+'/Abgleich.csv'))
    require(used==runs.keys(),team)
require(len(cross)==776 and sum(x['Zeilen'] for x in summary)==1555,'Gesamtsoll')
files={'Fallbilanz':sorted(summary,key=lambda x:x['Fall']),'OffeneProben':pending,'Querschnitt':cross}
parser=argparse.ArgumentParser()
parser.add_argument('--datei', choices=files)
args=parser.parse_args()
if args.datei:
    data=files[args.datei]
    writer=csv.DictWriter(sys.stdout, data[0],lineterminator='\n')
    writer.writeheader()
    writer.writerows(data)
else:
    for name,data in files.items():
        saved=read('../phase5/Querschnitt' if name=='Querschnitt' else name)
        require(saved == [{k:str(v) for k,v in r.items()} for r in data],name)
        print(name,len(data))
