# KubeClaw · Engineering-Audit

**Phase 6.1 · [Produktvision 1.0](phase6/6.1.md) bestätigt.** KubeClaw soll mit einem kleinen Kern, integrierter Telemetrie, SDK und austauschbaren Plugins kontrolliert aus eigenen Läufen lernen. In 6.2 definieren wir zuerst Anwendungsfälle für Software, Infrastruktur und Patchmanagement. Danach vergleichen wir unter anderem Pi und Kestra vor der Architekturwahl. Umsetzung und Betrieb sind nicht freigegeben.

**Phase 5 abgeschlossen · 02.01.2027.** [Erkenntnisse](phase5/Abschluss.md) · [Gesamtprüfung](phase5/Schlusspruefung.md) · [Entscheidungsfragen](phase5/Entscheidungsfragen.csv). Der Neubau soll Software und Infrastruktur unterstützen. Die Architekturwahl steht aus.

**Phase 4 abgeschlossen · 02.01.2027.** [Ergebnisse](phase4/Abschluss.md) · [Gesamtprüfung](phase4/Schlusspruefung.md) · [Offene Proben](phase4/OffeneProben.csv). Alle neun Auditlieferungen geprüft. F1 bleibt offen. Alle [neun Aufträge für Phase 5](phase5/Auftraege.md) wurden ausgewertet.

**Phase 3 zentral abgeschlossen · 02.01.2027.** [Auswertung](phase3/Abschluss.md) und [unabhängige Gesamtprüfung](phase3/Schlusspruefung.md). 740 Pakete, 531 lokale Hauptbelege, 37 blockiert.

Die aktuellen Register entsprechen vollständig [D](phase2/delta.md). 3’896 Pfade, 740 Pakete und 1’068 Einheiten. Keine Überlagerung nötig. A und die damaligen Register bleiben unter Audit-Commit 63dc54dc725dd14c4523e59a58efec4d864e0c95 erhalten.

Der aktuelle Abnahmestand steht in [progress.json](progress.json). Einstieg in die [Gesamtarchitektur und Verantwortungsmatrix](phase1/10.md). [Übergabe](HANDOVER.md) regelt die Fortsetzung.

| Analyse | Quelle |
|---|---|
| Revisionen und Bestandsnachtrag | [A → B → C](phase1/delta.md) und [Inventaränderungen](phase1/inventory-delta.csv) |
| Graphen und Erweiterung | [Einstieg](phase1/1.md), [Core](phase1/2.md), [Registrierungen und Rollen](phase1/plugins.csv) |
| Ausführung | [Agenten](phase1/3.md), [Zustand](phase1/4.md), [Qualität](phase1/5.md), [Parallelität](phase1/6.md) |
| Betrieb | [Deployment](phase1/7.md), [Releasebelege für B](phase1/releases.csv), [Datenflüsse](phase1/8.md) |
| Migration | [Dokumentation](phase1/9.md), [Befehle](phase1/commands.csv), [39 Vorgänge](issue-links.csv), [Prüfpunkte](findings.csv) |

**Leseregel.** Die Codebelege in 1.1–1.10 gelten für [B](https://github.com/datrab/kubeclaw/tree/d976190188b6b0f7e04af690658f39ab149ceae2). Der [Nachtrag C](https://github.com/datrab/kubeclaw/tree/9ea8f9aeeac4d3cbcb771241807f98845f69ff22) beschreibt die währenddessen geänderte Auslieferung. Nur ausdrücklich datierte Beobachtungen sind Laufzeitbefunde. Pfade beziehen sich auf den Produktbaum des angegebenen Commits, nicht auf den älteren Produktcode im Audit-Branch. Keine Deployment-, Restore- oder E2E-Abnahme.

Die ursprünglichen 13 Hypothesen bleiben über ihre IDs verfolgbar. STATIC bezeichnet eine am Code nachvollziehbare Aussage unter den genannten Bedingungen, ACTIVE_PATH einen noch eingebundenen Mechanismus und VERIFY offenen Nachweisbedarf. Prioritäten und Aufwand sind vorläufig. Verknüpfungen mit Projektvorgängen bezeichnen Prüfbezüge, keine doppelten Implementierungsaufträge. Organisatorisch bleibt der bestehende Projektkatalog massgeblich.

## Phase 2 · 01.01.2027

[Ergebnisse und Grenzen](phase2/Abschluss.md) · [740 Berichte](phase2/Berichte.md) · [Urteile](phase2/Kriterien.csv) · [530 Restfragen](phase2/Restfragen.csv) · [137 Empfehlungen](phase2/Wiederverwendung.md)

**Phase 2 zentral abgeschlossen.** 118 Änderungen angenommen. 3’896 Pfade und 1’068 Einheiten. 5’064 PASS, 3’048 FINDING, 530 BLOCKED und 238 N/A. [Schritt 7 bestanden](phase2/Schlusspruefung.md). 9 Pakete REVIEWED, 731 CROSS_CHECKED, 0 VERIFIED. Keine Betriebsfreigabe. Der gesonderte Auftrag für Phase 3 wurde erteilt.

## Nachprüfung vom 29.12.2026

[Phase 2.2.1](phase2/2.2.1.md) aktualisiert die 13 offenen Kriterien, die CI-Evidenz und die Gegenproben. [Prüfregeln für Folgephasen](CHECKLIST.md). REPRODUCED benennt eine beobachtete Gegenprobe im beschriebenen Umfang. OBSERVED bezeichnet einen konkret zitierten externen Lauf. source bleibt der Codeanker. Ein nach D beobachteter Zustand gilt nur für den genannten Lauf. Kurz-IDs AC sind lokale Auditkriterien.

## Fachreviews auf D

[A01-P001](phase2/A01-P001.md) · [A01-P002](phase2/A01-P002.md)

[A02-P001](phase2/A02-P001.md) · [A02-P002](phase2/A02-P002.md) · [A02-P003](phase2/A02-P003.md) · [A02-P004](phase2/A02-P004.md) · [A02-P005](phase2/A02-P005.md) · [A02-P006](phase2/A02-P006.md) · [A02-P007](phase2/A02-P007.md)

Die Prüffälle und Nachweisgrenzen stehen beim Paket. Die folgenden historischen Summen sind keine aktuellen Fortschrittszähler.

## Archivstand Phase 0 vom 28.12.2026

**Phase 0 abgeschlossen.** Vollständiges Verzeichnis des eingefrorenen Git-Baums, rechnerische Klassifikation und Prüfplanung. Die inhaltliche Abnahme der Komponenten steht aus. Die folgenden Summen beziehen sich ausschliesslich auf A.

| Referenz | Wert |
|---|---|
| Quelle | [datrab/kubeclaw · main beim Start](https://github.com/datrab/kubeclaw/commit/fc0d0764abbb6a3d0111676a28ee55eec8b1727d) |
| Commit | `fc0d0764abbb6a3d0111676a28ee55eec8b1727d` |
| Root-Tree | `106deccde554eb5e028942f8e25958bf4cee2e88` |
| Git-Pfade | 3’883, davon 3’713 unterschiedliche Blob-IDs |
| Grösse pro Pfad aufsummiert | 181’247’000 Bytes, 3’206’374 physische Textzeilen |
| Text und Binär | 3’862 Texte, 21 Binärdateien inklusive 19 Archiven |
| Sonderfälle | Keine Submodule, Symlinks oder LFS-Zeiger erkannt. Keine Ausschlüsse. |
| Prüfstand | 3’883 klassifiziert, 0 in dieser Runde inhaltlich abgenommen |

## So liest man die Unterlagen

1. [Fortschritt](progress.json) bindet alle Zeilen an denselben Commit. [Übergabe](HANDOVER.md) legt die Reihenfolge fest.
2. [24 Prüfgebiete](areas.csv) benennen Verantwortung, Leitfrage und fachliche Reihenfolge der Reviews. [Prüfpakete](packages.csv) grenzen den Lesekontext ein. Ein Paket ist keine eigene Pipeline-Stufe.
3. [Inventar](inventory.csv) enthält jede Datei genau einmal. Nach package filtern, scope und kind mit dem [Verfahrenskatalog](types.csv) kombinieren. Bei CSV-Import Komma und UTF-8 wählen, Pfade, Modi und IDs als Text behandeln.
4. [Prüfkatalog](CHECKLIST.md) dient als gemeinsame Definition für jedes Paket. [Prüffragen](findings.csv) enthalten inzwischen auch den Architekturabgleich. [Issue-Verweise](issue-links.csv) verknüpfen die 39 vorhandenen Vorgänge mit dem ersten zuständigen Prüfgebiet.
5. [Änderungen](delta.csv) enthält alle 18 Änderungen zwischen der vorigen Stichprobe e43e1e87 und dem eingefrorenen Stand, davon vier neue Dateien. Dieser Vergleich ersetzt keine vollständige Inventarisierung.

## Abgrenzung und Methode

Der lokale Nova-Branch ist keine Referenz. Die Git-Objekte wurden vom GitHub-Remote ohne Checkout nachgeladen. Quelle ist der vollständige, NUL-getrennte, rekursive Git-Baum des Commits einschliesslich versteckter Pfade. Die Audit-Unterlagen auf dem gesonderten Branch entstanden danach und gehören nicht zum eingefrorenen Produktstand. Dateinamen, Modus und Blob-ID dienen der Identifikation. Die Dateigrösse stammt aus Git. Für Zeilenzahlen wurde jeder Blob gelesen. Ein NUL-Byte kennzeichnet Binärdaten. Gezählt wurden LF plus eine etwaige letzte Zeile ohne LF. LFS-Prüfung über den v1-Zeigerkopf. Mehrfach referenzierte Blobs zählen je Pfad. Archive werden nicht als zusätzliche Repositorypfade entpackt.

Die Klassifikation erfolgt vorläufig nach Verzeichnis, Erweiterung, Dateiname und Rolle. Der primäre Bereich ist eine Zuständigkeit im Audit. Eine Zuordnung zu TEST, GENERATED, DATA oder Altbestand beweist weder Ausführung noch Entbehrlichkeit. Überprüfe sie beim ersten Lesen. Bei eingebetteten Tests, Skripten, ausführbaren Beispielen oder generiertem Code immer zusätzlich das passende Code- und Vertragsreview durchführen. Identische Blobs dürfen gemeinsam gelesen werden, ihre unterschiedlichen Einbindungsstellen bleiben einzeln nachzuweisen.

## Umfang und Kontextbudget in A

| Modus | Pakete | Arbeitsweise |
|---|---:|---|
| STANDARD | 565 | Maximal 12 Pfade, 4’000 Zeilen und 180’000 Bytes je Paket. Bei komplexem Kontrollfluss früher teilen. |
| SLICE | 31 | Grosse Einzeldateien mit insgesamt 359 geplanten Blöcken. Zuerst Struktur und Grenzen ermitteln. Abschnittsweise lesen und Bereiche lückenlos quittieren. |
| BUNDLE | 99 | Je ein GitOps-Release mit Receipt und drei Renderings. Aussteller, Quellbindung und Verbraucher prüfen. Renderings maschinell reproduzieren, Unterschiede einzeln bewerten. |
| ARTIFACT | 42 | Archive, Binärdateien, Lockfiles und vermutete Generatorausgaben getrennt über Herkunft, Inhalt, Verbraucher und Reproduktion prüfen. |

Die 297 Renderings alleine umfassen 2’124’726 Zeilen. Allein die Prüftypen CODE und TEST umfassen 358’324 Zeilen. Diese Zahlen sind keine Messung produktiver Codezeilen. Für grosse Einzeldateien gilt als Startwert das Maximum aus aufgerundeten Zeilen / 4’000 und aufgerundeten Bytes / 180’000. Bei langen Zeilen nach strukturellen Schlüsseln oder Bytebereichen weiterteilen. Bereiche mit Grenzen, offener Fortsetzung und Nachweis festhalten. Gleiche Arbeit nicht mehrfach an Modelle schicken.

**Aufwandsschätzung.** 1’065 geplante Einheiten inklusive der Abschnitte und Artefaktprüfungen. Als grobe Planannahme ergeben 924 Standard- und Abschnittseinheiten zu 10–30 Minuten sowie 141 Bundle- und Artefaktprüfungen zu 3–15 Minuten rund 161–497 Stunden sequenzielle Bearbeitungszeit. Das ist eine Szenariorechnung ohne Wartezeiten, vertiefte Nachtests, Querschnittsprüfung oder Umbau. Keine gemessene Laufzeit oder Kostenzusage. Nach zehn unterschiedlichen Paketen Aufwand, Tokens und Anteil maschineller Kontrollen neu schätzen. Bei hohem Maschinenanteil sind die Einheiten keine separaten Modellaufrufe.

## Unabhängig nachprüfen

Im Audit-Checkout vom Projektstamm aus ausführen. Standardmässig wird das lokale Git-Objekt D gelesen. Ohne Produkt-Checkout kann AUDIT_BASE_INVENTORY auf die unveränderte [inventory.csv vor der Konsolidierung](https://github.com/datrab/kubeclaw/blob/98e24d963563e4b599c113387c20d1a15d727565/docs/audit/inventory.csv) zeigen. Dieser Modus rekonstruiert den vollständigen Git-Baum gegen die feste Baum-ID. Grössen stammen dann aus dem Vergleichsinventar. Die Inhalte der Produktblobs werden dabei nicht erneut gelesen. Der folgende Abgleich ist lesend und benötigt Python 3. Er vergleicht die vollständigen Pfade einschliesslich Modus, Typ, Grösse und Git-ID, danach die Paketzuordnung.

```bash
python3 - <<'PY'
import csv, json, subprocess, pathlib, collections
root = pathlib.Path('docs/audit')
meta = json.loads((root/'progress.json').read_text())
def git(*args):
    return subprocess.check_output(['git', *args])
def rows(name):
    with (root/name).open(encoding='utf-8', newline='') as f:
        return list(csv.DictReader(f))
rev = meta['commit']
import os,hashlib
snapshot=os.environ.get('AUDIT_BASE_INVENTORY')
if snapshot:
    # Offline-Vergleich mit dem unveränderten Inventar vor der Konsolidierung.
    def tree_id(nodes):
        body=bytearray()
        def order(pair):
            return (pair[0]+('/' if isinstance(pair[1],dict) else '')).encode()
        for name,value in sorted(nodes.items(),key=order):
            mode,oid=('40000',tree_id(value)) if isinstance(value,dict) else value
            body.extend(mode.encode()+b' '+name.encode()+b'\0'+bytes.fromhex(oid))
        return hashlib.sha1(b'tree %d\0'%len(body)+body).hexdigest()
    prior={}
    tree={}
    with open(snapshot,encoding='utf-8',newline='') as f:
        for item in csv.DictReader(f):
            d=prior
            *dirs,name=item['path'].split('/')
            for x in dirs:
                d=d.setdefault(x,{})
            assert name not in d and item['object']=='blob'
            d[name]=(item['mode'],item['oid'])
            tree[item['path']]=[item[k] for k in ('mode','object','oid','bytes')]
    assert tree_id(prior)==meta['tree']=='ed0a3973006d3eae9af490a58d2c426bcb603e4b'
else:
    assert git('rev-parse', rev+'^{tree}').decode().strip() == meta['tree']
    tree = {}
    for rec in git('ls-tree','--full-tree','-r','-l','-z',rev).split(b'\0')[:-1]:
        head,path = rec.decode().split('\t',1)
        tree[path] = head.split()
files = rows('inventory.csv')
actual = {r['path']:[r[k] for k in ('mode','object','oid','bytes')] for r in files}
assert len(actual)==len(files)==meta['files'] and actual == tree
packages = rows('packages.csv')
counts = collections.Counter(r['package'] for r in files)
assert len(counts)==len(packages)==meta['packages']
assert counts == {p['id']:int(p['files']) for p in packages}
for name,key,ident in [('packages','package','id'),('areas','area','area'),('types','kind','kind')]:
    group=rows(name+'.csv')
    assert len(group)==len(set(f[key] for f in files))==len(set(g[ident] for g in group))
    for g in group:
        part=[f for f in files if f[key]==g[ident]]
        assert len(part)==int(g['files'])>0
        for src,target in [('lines','text_lines'),('bytes','bytes')]:
            assert sum(int(f[src] or 0) for f in part)==int(g[target])
        if name=='packages':
            assert all(f['area']==g['area'] for f in part)
        elif name=='areas':
            ps=[r for r in packages if r['area']==g['area']]
            assert len(ps)==int(g['packages']) and sum(int(r['blocks']) for r in ps)==int(g['blocks'])
assert sum(int(p['blocks']) for p in packages)==meta['blocks']
assert all(any(f['path']==q['path'] and f['package']==q['package'] for f in files) for q in rows('findings.csv'))
done={'REVIEWED','CROSS_CHECKED','VERIFIED'}
assert sum(f['review'] in done for f in files)==meta['reviewed']
assert sum(p['status'] in done for p in packages)==meta['reviewed_packages']
import re
assert meta['verified']==sum(f['review']=='VERIFIED' for f in files)
assert meta['finding_records']==len(set(q['id'] for q in rows('findings.csv')))==len(rows('findings.csv'))
assert meta['existing_issues']==len(set(i['issue_id'] for i in rows('issue-links.csv')))==len(rows('issue-links.csv'))
assert all((root/p).is_file() for p in meta['ledger'])
vectors=rows('phase2/Kriterien.csv')
states={(r['package'],r['criterion']):r for r in vectors}
assert len(states)==len(vectors)==len(packages)*12==8880
refs={r['id'] for r in rows('findings.csv')}
issues={r['issue_id'] for r in rows('issue-links.csv')}
assert all(not q['issue_id'] or q['issue_id'] in issues for q in rows('findings.csv'))
original=collections.Counter()
results=collections.Counter()
pattern=r'\b(K\d\d)\b[\s*|:·–-]+(PASS|FINDING|BLOCKED|N/A)\b'
changed={}
linked=set()
for p in packages:
    pid=p['id']
    report=(root/p['evidence']).read_text()
    assert rev in report and pid in report
    data=meta['phase2_evidence'][pid]
    assert data['report']==p['evidence']
    raw=re.findall(pattern,report)
    unique=dict(raw)
    assert len(unique)==len(set(raw))==12
    blocked=[]
    for j in range(1,13):
        k='K%02d'%j
        r=states[pid,k]
        a,b=r['original'],r['accepted']
        assert unique[k]==a
        original[a]+=1
        results[b]+=1
        if a!=b:
            changed[pid+'/'+k]=(a,b)
            assert r['note'] and (r['S6'] or r['S8'])
        if b=='BLOCKED': blocked.append(k)
        if b=='FINDING': assert r['findings'] or r['issues']
        ids=set((r['findings']+' '+r['context']).split())
        assert ids<=refs and set(r['issues'].split())<=issues
        linked.update(ids)
    assert data['blocked']==blocked
    for f in (f for f in files if f['package']==pid):
        assert f['review']==p['status'] and f['oid'] in report
        assert f['path'] in report or (pid=='A23-P012' and 'docs/extend' in report and pathlib.Path(f['path']).name in report)
        assert p['evidence'] in f['evidence']
assert linked==refs
decision=(root/'phase2/Entscheidungsvorlage.md').read_text()
approved=re.findall(r'\[(A\d\d-P\d{3}/K\d\d)\].*?\| (\S+) → (\S+) \|',decision)
assert len(approved)==len(changed)==118 and changed=={k:(a,b) for k,a,b in approved}
assert dict(original)==meta['original_counts'] and dict(results)==meta['criteria_counts']
open_rows=rows('phase2/Restfragen.csv')
keys={p+'/'+k for (p,k),r in states.items() if r['accepted']=='BLOCKED'}
assert keys=={r['key'] for r in open_rows} and len(keys)==len(open_rows)
assert all(all(r[k] for k in ('question','prerequisite','acceptance','limit','when')) for r in open_rows)
assert collections.Counter(r['priority'] for r in open_rows)==meta['work_priorities']
architecture=rows('phase2/Empfehlungen.csv')
assert len(architecture)==len(set(r['id'] for r in architecture))==137
assert collections.Counter(r['action'] for r in architecture)==meta['recommendations']
book=(root/'phase2/Wiederverwendung.md').read_text()
for r in architecture:
    assert r['source'] in book and r['packages'] and set(r['packages'].split())<=set(counts)
    assert set((r['S7_findings']+' '+r['additional_context']).split())<=refs
    assert set(r['blocked_in_packages'].split())=={k for k in keys if k[:8] in r['packages'].split()}
assert collections.Counter(p['status'] for p in packages)==meta['package_reviews']
assert collections.Counter(f['review'] for f in files)==meta['file_reviews']
for key,field in [('reviewed_bytes','bytes'),('reviewed_lines','lines')]:
    assert meta[key]==sum(int(f[field] or 0) for f in files if f['review'] in done)
assert meta['reviewed_blocks']==sum(int(p['blocks']) for p in packages if p['status'] in done)
review=meta['phase2_2_1']
assert len(review['previously_blocked'])==13
for item,state in review['previously_blocked'].items():
    pid,criterion=item.split('/')
    ev=meta['phase2_evidence'][pid]
    assert '- '+criterion+' '+state+' ' in (root/ev['report']).read_text()
assert all((root/v['recheck']).is_file() for v in meta['phase2_evidence'].values() if 'recheck' in v)
print('OK', len(files), len(packages), results)
PY
```

