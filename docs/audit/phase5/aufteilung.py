"""Erzeugt das Prüfsoll aus den zentralen Quellen. Keine Bewertung."""
import csv
import sys
from pathlib import Path

root = Path(__file__).resolve().parent

def read(name):
    with (root / (name + '.csv')).open(encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))

def require(value, message):
    if not value:
        raise ValueError(message)

def team(area, finding):
    n = int(area[1:])
    require(1 <= n <= 24, area)
    if finding:
        return 'G1A' if n <= 11 else 'G1B' if n <= 15 else 'G1C' if n <= 21 else 'G1D' if n == 22 else 'G1E'
    return 'G2A' if n <= 15 else 'G2B' if n in (16,17,18,20,21) else 'G2C'

cases = {
    'G1A': [1,3,4,5,6],
    'G1B': [7,9,10],
    'G1C': [20,21,23],
    'G1D': [8],
    'G1E': [30,31,32],
    'G2A': [2,11,12,13],
    'G2B': [15,16,19,24,25],
    'G2C': [14,18,22,33,34],
    'G3': [17,26,27,28,29,35,36],
}
require(sorted(n for ids in cases.values() for n in ids)==list(range(1,37)), 'Fallzuordnung')
owner = {f'E{n:02}':g for g,ids in cases.items() for n in ids}
findings = {r['id']:r['package'][:3] for r in read('../findings')}
items = []
for r in read('Pruefsoll'):
    group,key = r['gruppe'],r['quellschluessel']
    if group == 'Empfehlung':
        g = 'G3'
    else:
        is_finding = group == 'Befund'
        g = team(findings[key] if is_finding else key[:3],is_finding)
    items.append((g,group,key,r['direkte_fall_ids'],r['quellkategorie']))
variants = set()
for r in read('Querschnitt'):
    case = r['Fall']
    variants.update((r['Session'], case, v) for v in r['Varianten'].split())
    items.append((owner[case],r['Typ'],r['ID'],case,'Wechsel' if r['Abweichung']=='ja' else r['Art']))
raw = [(f'T0{i}',r['fall_id'],r['variante']) for i in range(1,10) for r in read(f'../phase4/T0{i}/Laufprotokoll')]
require(len(raw)==len(variants)==1555 and set(raw)==variants,'Varianten ohne Zuordnung')
require(len(items)==len({(t,k) for _,t,k,_,_ in items})==2901, 'Schlüsselmenge')
writer = csv.writer(sys.stdout,lineterminator='\n')
writer.writerow(['session','quellgruppe','quellschluessel','fallbezug','hinweis'])
writer.writerows(sorted(items))
