"""Read-only QA for the nine Phase 5 deliveries, from any working directory."""
import csv
import re
from collections import Counter
from pathlib import Path

root = Path(__file__).resolve().parent

def check(ok, context):
    if not ok:
        raise ValueError(context)

def read(name):
    with (root / (name+'.csv')).open(encoding='utf-8-sig',newline='') as f:
        reader = csv.DictReader(f)
        check(len(reader.fieldnames)==len(set(reader.fieldnames)),name)
        data = list(reader)
        check(data and all(None not in r and None not in r.values() for r in data),name)
        return data

def key(r):
    return r['quellgruppe'],r['quellschluessel']

assignments=read('Zuteilung')
source=read('Pruefsoll')
cross=read('Querschnitt')
teams=sorted({x['session'] for x in assignments})
expected=[(x['gruppe'],x['quellschluessel']) for x in source]+[(x['Typ'],x['ID']) for x in cross]
check(len(teams)==9 and len(expected)==len(set(expected))==2901,'scope')
check(Counter(map(key,assignments))==Counter(expected),'source keys')
check(sum(x['Abweichung']=='ja' for x in cross)==51,'changed')
audit={'e03186367ecd91bd96e9aa6a17f0adc2c39ad5b9','ce3a00108f8cb04bb8c577d4ba9398bc8f1f1f5e'}
D='ffe5d1e2ba36d7430822a2e35890b22dbeec3bd9'
M='09a8fe8d2d75a5148c74cba195b39fff7728d0c5'
decisions=Counter()
verdicts=Counter()
topics=set()
prior=[]
for team in teams:
    folder=team+'/'
    refs=read(folder+'Zuordnung')
    reviews=read(folder+'Gegenurteil')
    check(all(all(v.strip() for v in r.values()) for r in refs+reviews),team+' fields')
    check(Counter(map(key,refs))==Counter(key(x) for x in assignments if x['session']==team),team)
    by_id={r['pruefung_id']:r for r in reviews}
    check(len(by_id)==len(reviews),team+' duplicate review')
    check(set(by_id)=={i for x in refs for i in x['pruefung_id'].split()},team+' links')
    headings=(root/folder/'Erkenntnisse.md').read_text(encoding='utf-8')
    is_m={key(x) for x in assignments if x['session']==team and x['fallbezug']=='E33'}
    reverse=set()
    for x in refs:
        for i in x['erkenntnis_id'].split():
            check(re.search(r'^#+ '+re.escape(i)+r'\b',headings,re.M),(team,i))
            topics.add((team,i))
        for i in x['pruefung_id'].split():
            r=by_id[i]
            check(r['pruefcommit'] in audit and r['produktrevision']==(M if key(x) in is_m else D),(team,i))
            if key(x)==key(r):
                reverse.add(i)
        decisions[x['entscheidungsbedarf']]+=1
        if x['entscheidungsbedarf']=='VOR_ENTSCHEID':
            prior.append((team,*key(x),x['pruefung_id'],x['erkenntnis_id'],x['begruendung']))
    check(reverse==set(by_id),team+' representative source')
    verdicts.update(x['gegenurteil'] for x in reviews)
    print(team,len(refs),len(reviews))

questions=read('Entscheidungsfragen')
check(Counter(prior)==Counter((r['team'],*key(r),r['pruefung_id'],r['erkenntnis_id'],r['begruendung']) for r in questions),'questions')
check({r['Thema'] for r in questions}=={f'W{i}' for i in range(1,8)},'themes')
check(decisions==dict(ABNAHME=1920,BELEGT=747,BESTAND=127,VOR_ENTSCHEID=107),decisions)
check(verdicts==dict(Belegt=1766,Einzugrenzen=605,Offen=625),verdicts)
check(len(topics)==81,'topics')
links={(r['Session'],r['Fall'],v) for r in cross for v in r['Varianten'].split()}
unresolved=[(f'T0{i}',r['fall_id'],r['variante']) for i in range(1,10)
            for r in read(f'../phase4/T0{i}/Laufprotokoll') if r['urteil_bestand']=='BLOCKED']
check(len(unresolved)==319 and set(unresolved)<=links,'open probes')
check(Counter(unresolved)==Counter((r['Session'],r['Fall'],r['Variante']) for r in read('../phase4/OffeneProben')),'unresolved')
print(len(topics),decisions,verdicts)
