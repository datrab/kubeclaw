"""Liest die bestehenden Register. Gibt nur einen Quellindex aus."""
import csv
import sys
from pathlib import Path
from collections import defaultdict

root = Path(__file__).resolve().parents[1]

def require(ok, message):
    if not ok:
        raise ValueError(message)

def load(name, key):
    with (root / (name + '.csv')).open(encoding='utf-8', newline='') as stream:
        result = {}
        for row in csv.DictReader(stream):
            id_ = key(row)
            require(id_ and id_ not in result, f'{name} doppelt oder leer {id_}')
            result[id_] = row
        return result

findings = load('findings', lambda r: r['id'])
issues = load('issue-links', lambda r: r['issue_id'])
rec = load('phase2/Empfehlungen', lambda r: r['id'])
questions = load('phase2/Restfragen', lambda r: r['key'])
criteria = load('phase2/Kriterien', lambda r: r['package'] + '/' + r['criterion'])
cases = load('phase4/Zuordnung', lambda r: r['id'])
require(len(criteria) == 8880, 'Phase-2-Basis prüfen')
require(set(questions) == {k for k,r in criteria.items() if r['accepted']=='BLOCKED'}, 'Restfragen abweichend')
sources = {'befunde':findings, 'vorgaenge':issues, 'empfehlungen':rec, 'offene_nachweise':questions}
links = defaultdict(set)
for case, row in cases.items():
    for field, pool in sources.items():
        for key in row[field].split():
            require(key in pool, f'{case} unbekannter Verweis {field} {key}')
            links[field,key].add(case)
items = []
def add(group,key,field='',risk=''):
    direct = ' '.join(sorted(links[field,key]))
    items.append((group,key,risk,direct))

for key,r in findings.items():
    add('Befund', key, 'befunde', r['priority'])
for key,r in questions.items():
    add('Nachweis',key,'offene_nachweise',r['priority'])
for key,r in criteria.items():
    if r['accepted']=='N/A':
        add('Ausschluss',key)
    if r['accepted']=='PASS' and r['original']!='PASS':
        add('Nachtraegliches_PASS',key)
for key,r in rec.items():
    add('Empfehlung',key,'empfehlungen',r['action'])
if __name__ == '__main__':
    writer=csv.writer(sys.stdout,lineterminator='\n')
    writer.writerow(['gruppe','quellschluessel','quellkategorie','direkte_fall_ids'])
    writer.writerows(sorted(items))
