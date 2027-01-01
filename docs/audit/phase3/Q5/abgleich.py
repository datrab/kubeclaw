"""Auf der Auditbasis mit Q5 ausführen. Schreibt nur mit --write in Q5."""
from pathlib import Path
import collections as C, csv, io, json, re, sys
Q=Path(__file__).resolve().parent
A=Path(sys.argv[1]) if len(sys.argv)>1 and sys.argv[1]!='--write' else Q.parents[1]
def read(n,root=A):
    with (root/(n+'.csv')).open(encoding='utf8',newline='') as h:return list(csv.DictReader(h))
def emit(n,data):
    f=io.StringIO()
    w=csv.DictWriter(f,fieldnames=data[0],lineterminator='\n')
    w.writeheader()
    w.writerows(data)
    if '--write' in sys.argv:(Q/n).write_text(f.getvalue())
    else:assert (Q/n).read_text()==f.getvalue(),n
def cat(x):return ' '.join(sorted(set(x)))
I,P,K,F,B,E,U=[read(n) for n in ('inventory','packages','phase2/Kriterien','findings','phase2/Restfragen','phase2/Empfehlungen','issue-links')]
inv={a['path']:a for a in I}
pk={a['id'] for a in P}
Fid={a['id'] for a in F}
Uid={a['issue_id'] for a in U}
current={(a['package'],a['criterion']):a for a in K}
keys={'K%02d'%j for j in range(1,13)}
assert len(I)==len(inv)==3896 and len(pk)==len(P)==740 and sum(int(a['blocks']) for a in P)==1068
assert set(current)=={(p,c) for p in pk for c in keys} and len(K)==8880
assert C.Counter(x['accepted'] for x in K)=={'PASS':5064,'FINDING':3048,'BLOCKED':530,'N/A':238}
assert sum(x['accepted']!=x['original'] for x in K)==118
assert len(Fid)==len(F)==1147 and len(E)==137 and len(Uid)==39
assert {x['key'] for x in B}=={p+'/'+k for (p,k),v in current.items() if v['accepted']=='BLOCKED'}
high,six=[read(n,Q) for n in ('Prioritaet','S6')]
assert {x['id'] for x in high}=={x['id'] for x in F if x['priority'] in ('P0','P1')} and len(high)==87
assert {x['key'] for x in six}=={x['key'] for x in B if x['priority']=='P1'} and len(six)==32
assert all(x['package'] in pk for x in F+I)
aliases={'R13':'W01','R16':'B01','R19':'B02','R20':'B02 B03','R21':'B06','E18':'R18'}
edges={}; direct=C.defaultdict(set); count=C.Counter(); statuses=C.Counter()
for n in ('Betrieb','Persistenz','Diagnose','Grenzen','Dispatch','WeiterePfade','Rueckwege','Migration','events/edges','run/kanten'):
    for a in json.loads((Q/(n+'.json')).read_text()):
        id=a['id'][3:]
        assert a['lead']=='Q5' and id not in edges
        sources=a.get('sources') or a.get('quellen') or a.get('evidence')
        checks=a.get('checks') or a.get('criteria') or a.get('K')
        assert set(checks)==keys and sources and (a.get('forward') or a.get('vorwaerts')) and (a.get('backward') or a.get('rueckwaerts'))
        for s in sources:
            x=inv[s['path']]
            assert x['oid']==s['oid'] and x['package']==s['package'],s
            assert max(map(int,re.findall('[0-9]+',str(s['lines']))))<=int(x['lines']),s
            direct[x['package']].update(aliases.get(id,id).split())

        links=set(a.get('links',[])+a.get('findings',[])+a.get('issues',[]))
        assert not links-Fid-Uid,(id,links-Fid-Uid)
        edges[id]=n
        if id not in aliases:
            count[a.get('judgment') or a.get('urteil') or a['verdict']]+=1
            for v in checks.values():statuses[v.split()[0] if isinstance(v,str) else v['status']]+=1
assert set(aliases)<=set(edges)
assert sum(count.values())>0 and sum(statuses.values())==sum(count.values())*12
for row in high+six:
    for s in (row.get('interface') or row['edges']).split():assert s[3:] in edges
# Zwei unabhängige Suchrichtungen. Der Herkunftsnachweis bleibt getrennt vom fachlichen Urteil.
forward={
'W01':'native-attempt|worker-core|worker-ownership|native-worker|native-journal|resource-accounting',
'R01':'engine-snapshot|pipeline-definition|graph-compiler|run-snapshot|pipeline-graph',
'R02':'hash-journal|file-mutex|journal[.]ts|events[.]jsonl|journal-replay',
'R04':'stage-executor|repair-budget|attempt-lifecycle',
'R05':'state-store|plugin-state','R06':'effect-journal|effect-reconcil|legacy-effects','R07':'artifact-store|checkpoint','R10':'wait-store|signal-wait',
'R12':'approval|admin-reopen','R24':'delivery-manifest','X01':'runtime-dispatch|agent-task','X03':'implementation-agent|result-persistence',
'B01':'remote-plan|remote-dispatch|remote-test-gate','B03':'run-retention|run-records','B04':'fixture-journal|native-fixture','B05':'test-plan-runner|fixture-cleanup',
'B06':'coverage|junit|buster-quality-gate|test-gate-contract|gate-result','B07':'container-build|buildkit',
'C01':'demo-handoff|demo-ready|demo-readiness','C02':'namespace-controller|exposure-|buster-lease','C03':'product-decision',
'E01':'telemetry-observer|observer-lifecycle|lifecycle-event','E03':'telemetry-store|telemetry-envelope','E05':'openclaw-agent-events|agent-observability','E08':'redis-|openclaw-agent-observer','E10':'operator-messaging|notification-observer','E14':'transport-publisher','E15':'durable-delivery|admission-store|producer-outbox','E17':'durable-attempt|producer-record|pipeline-observability','E19':'clawdeck','E21':'retire-|observability-retirement','E26':'loki|alloy|grafana|promtail','E27':'prometheus|node-exporter',
'P01':'prism/storage|prism.*artifact','P03':'agent-job|agent-reconcil','P04':'prism.*revision|prism.*storage','P05':'prism.*migrat','P06':'prism-backup|prism-recovery','P07':'preference','P08':'prism-design|prism-wait','P09':'corpus|postgres-retrieval','P11':'design-round',
'D01':'postgresql-recovery|postgresql-migration','D02':'registry-local','D03':'kubeclaw/templates/deployment','D04':'deploy[.]sh|teardown',
'O01':'nova-control|nova-command','O02':'ops-mcp.*log|pod-log','O03':'host-diagnostic|host-status','O04':'nova-recovery','O07':'hubble'}
backward={
'W01':'ownership|worker.identity|owner.release|besitz|quiescen|fencing|worker.*wiederanlauf',
'R01':'graph.digest|graphdigest|graphrevision|gespeicherte[rmn]? graph','R02':'journal|eventshash|snapshot.v4','R04':'attempt[.](created|completed|dispatched)|attempt-end|versuchsende','R06':'effect[.]|effektjournal|wirkungsabgleich|effectreceipt','R07':'checkpoint|blob.*referenz','R08':'artifact[.]created|readrunevidence|ergebnisreferenz|artifact.owner','R10':'waitid|wait[.-]request|signal[.]wait','R11':'recoverpipeline|run[.]resumed|needs_nova','R17':'storeresult|resumecompletion','X02':'sessionkey|session[.]reattach|modellidentität','X03':'terminalonly|sessions_history|transcriptdigest',
'B01':'jobid|requestdigest|remoteplanstatus','B02':'resultdigest|delivery.receipt|delivery.ack|evidence.*import','B03':'deletedat|deliveredat|unbestätigte.*daten|retain_days','B04':'fixturereadiness|fixture.readiness','B05':'fixture.*cleanup|cleanup.*fixture','B06':'skipped|advisory_failure|pflichtcheck|junit','B07':'immutableimage|manifestdigest|push.*digest',
'C01':'demoreadiness|readydigest','C02':'exposureowner|leaseuid|exposuregeneration','C03':'decisionid|productreceipt',
'E01':'causationid|eventid|event[.]identity','E02':'observer.*cursor|zustellversuch','E03':'telemetry/plugin-events|telemetry-envelope','E08':'xadd|deadletter|redis.stream','E11':'deliveryid|receiptendpoint|operator[.]receipt','E15':'canonicalcursor|acknowledgement|outbox','E19':'clawdeck|rawrecords|closure.*digest','E21':'retirement|löschfreigabe','E26':'logql|loki|alloy','E27':'prometheus|scrape',
'P01':'bundle_artifact_id|artifact:sha256','P03':'expectedfence|agent_job|agent_reconciliation','P04':'design_revision|current_revision_id|revision[.]restored','P05':'schema_migration','P06':'database-proof|artifact[s]?.sha256','P07':'effectivescore|preference_generation','P09':'corpus_revision|corpus_embedding','P11':'generation_id|design_round',
'D01':'pg_restore|pg_dump','D02':'readwriteoncepod|rwop','D03':'replicacount|mehrere schreiber|single.writer','D04':'pvc.*lösch|teardown','O01':'nova_control|sourcerecordhash','O02':'historicalcompleteness|sincetime','O03':'sampledat|host_status','O07':'hubble'}
def scan(patterns,lines):
    found={}
    for id,pat in patterns.items():
        assert id in edges
        for num,line in lines:
            m=re.search(pat,line,re.I)
            if m:
                found[id]=str(num)+'='+m[0][:40]
                break
    return found
extra={'A20-P007':'E08 E09 E28','A21-P106':'E08 E09 E28','A21-P123':'E08 E09 E28','A22-P112':'E01 E03 E10 E12','A03-P005':'E15 E17 E20','A05-P005':'E16','A15-P003':'P02','A15-P017':'P02','A15-P004':'P02','A15-P005':'P02'}
scope={'A01':'Buildauswahl, keine eigene Laufquittung','A02':'Werkzeugaufruf und CLI-Auswahl bei Q6','A03':'Schema allein führt keine Mutation aus','A04':'Registrierung und Paketgrenze bei Q3','A05':'Werkzeugkette des Workers W01/W03','A06':'Einstieg und Auswahl bei Q1','A07':'Zustandsgrenze im Kern','A08':'Ausführungsgrenze im Kern','A09':'Stufenentscheidung bei Q1','A10':'Implementierung bei Q2','A11':'Reviewregeln bei Q2','A12':'Testentscheidung bei Q2','A13':'Providerentscheidung bei Q2','A14':'Lintentscheidung bei Q2','A15':'Prism-Fachlogik oder Fixture ausserhalb der ausgewählten Speichergrenzen','A16':'Adapterauswahl bei Q3','A17':'Beobachtungspfad','A18':'Ops-Werkzeug oder Prüfmittel ohne eigenes Run-Journal','A19':'Build und Laufzeitlieferung bei Q4','A20':'Deploymentauswahl bei Q4','A21':'Release, Installation oder Rückweg bei Q4','A22':'Test oder Fixture als Gegenbeleg, keine Produktaktivierung','A23':'Anleitung oder Generator bei Q6, keine wirksame Konfiguration allein','A24':'Historie oder Spike bei Q3, kein Produktnachweis'}
# Themenbezüge aus dem fachlichen Abgleich. Bereiche ohne Übergabe behalten ihre konkrete Paketgrenze.
mapping="""
01 E28:1
02 E04:2-5
03 E15:1,5,6 P04:2,14,15 E08:3 R24:4 B06:7-11 W01:12,13 E29:16-28
04 O05:3,4 R22:5-8,11,14,16-21,28 R07:9,10 W01:12,15 E15:13 B05:23,24 E11:25 E08:26 X05:19
05 W03:1,7 W01:2-6 W02:4,5
06 R01:1-3 E04:2
07 R07:1 R05:2 R10:3 R06:4 R11:5 R02:6
08 R01:1-3 R04:3
09 R08:1,2,4,9,10 R24:3,11 C01:5,6 F05:7,8 R01:12-15
10 F01:1-5 X05:3,4
11 F04:1,2 F02:3-19 F03:1,2
12 B01:1-3,7,10-15 B04:4-6 B05:8,9 B06:10-15
13 B06:1-3,5-9,11-16,18 B07:4 C02:10,17
14 B06:1-10
15 P08:1 P02:2-5,9,11,16-19,25-30 P09:6 P11:7,22-24 P04:8,20,23 F06:9 P07:10,14 P10:12 F07:13 P01:15 P05:21
16 E10:1,2 X05:3 X03:4 X02:5
17 E28:1 E21:2,4 E29:3 E06:5 E10:6 E05:7 E08:8,9 E01:10 E03:11 E14:12 R18:13 E02:14
18 O10:1-4,8-12 O05:5,15,17-21 O07:6,16 O03:7 E30:13 O08:14
19 W01:33,34 E28:14 B07:5,24 W01:28,29
20 D02:21 W01:22 D03:4-8,29,30,32 O05:9,10 P06:11-14 C01:15,16 C02:17 E26:19,28 E27:20 O08:23 D01:25,36 D02:27,36 X02:31 P02:33 W03:35
21 E28:4,5,7,106,121-123 D04:108 D01:112,118 W03:117,118
22 E26:6 E27:6 O10:45 R07:78,132 R02:67,68 B06:72 C02:15,33 W02:42 E01:44,64,73,96 E27:48 R11:50 F04:51,52 W01:65,66,100,104,146-148 R07:74 X04:77,142 B01:80,89,141 B06:83-86,90,91,107 B07:85 E19:87,88 R22:92-94 F02:95,143,144 D01:101 P06:101,102 R01:108-112,124,125,149-157 P08:129,130 F07:131 C01:133 R12:134 E23:135 B03:136 R06:137,138 E30:139 E21:140 X03:145
23 R02:13,63 E08:63 E19:70 B03:37 O03:37 X03:44,46,47 D04:75 P06:75 C02:106 E26:110,121 E27:110,121 R01:10,15,43,66,69 B06:11,26,28,57,84,133 E01:17-24,39,71 C02:27 D04:29 E04:31,32,74,76 W01:34,49,72 X02:62 D03:41,42 B03:51 R02:64 F01:65 O01:67 P06:68,79 P11:80 E21:73 O10:77 R11:81 R06:83,85 E10:86 E27:123
24 R01:20 R24:20 P09:20 P09:6,14 P04:11-13,17-19
"""
bound={}
for row in mapping.strip().splitlines():
    area,*pairs=row.split()
    for pair in pairs:
        edge,nums=pair.split(':')
        assert edge in edges and edge not in aliases
        for seq in nums.split(','):
            ends=list(map(int,seq.split('-')))
            for j in range(ends[0],ends[-1]+1):
                pid='A'+area+'-P%03d'%j
                assert pid in pk
                bound.setdefault(pid,set()).add(edge)

pack=[];allrefs=set();areas=[]
for a in P:
    id=a['id']; area=a['area'];files=[(j,x['path']) for j,x in enumerate(I,2) if x['package']==id]
    assert len(files)==int(a['files'])
    report=(A/a['evidence']).read_text().splitlines()
    assert report
    fw=scan(forward,files)
    bw=scan(backward,[(j,l) for j,l in enumerate(report,1) if not l.startswith('| ') or re.search('K[0-9][0-9]',l)])
    anchors=set(direct[id]); aug=set(extra.get(id,'').split())
    h={x['interface'][3:] for x in high if x['origin']==id}
    h.update(s[3:] for x in six if x['key'].startswith(id+'/') for s in x['edges'].split())
    names=bound.get(id,set())|anchors|aug|h
    rows=[current[id,k] for k in sorted(keys)]
    findings={x['id'] for x in F if x['package']==id}
    allrefs.update(findings)
    def marks(v):return cat(x['criterion'] for x in rows if x['accepted']==v)
    def hits(m):return ' '.join(x+'@'+m[x] for x in sorted(m))
    role='Anker' if anchors else 'Auswahl' if aug else 'Grenze' if h else 'Kontext' if names else 'Abgrenzung'
    doclines=cat("L"+str(j) for j,l in enumerate(report,1) if re.search(r"\bK(?:01|03|06|11)\b",l) and len(l)>20)
    if not names:
        assert report and files and scope[area]
    pack.append(dict(package=id,review_lines=doclines or 'Gesamtbericht' ,role=role,source=a['evidence'],entry=files[0][1],boundary=scope[area] if not names else a['focus'],forward_inventory=hits(fw),reverse_report=hits(bw),direct=cat(anchors),selection=cat(aug),critical=cat(h),union=cat(names),single=cat(set(fw)^set(bw)),search_only=cat((set(fw)|set(bw))-names),changes=cat(x['criterion'] for x in rows if x['original']!=x['accepted']),blocked=marks('BLOCKED'),na=marks('N/A'),origin_ids=cat(findings),issues=cat(v for x in rows for v in x['issues'].split()),S7=cat(x['id'] for x in E if id in x['packages'].split())))
assert allrefs==Fid and len(pack)==740
for a in sorted(scope):
    z=[x for x in pack if x['package'].startswith(a+'-')]
    assert z
    areas.append(dict(area=a,packages=len(z),**{r:sum(x['role']==r for x in z) for r in ['Anker','Auswahl','Grenze','Kontext','Abgrenzung']},edges=cat(y for x in z for y in x['union'].split())))
assert {x for r in pack for x in r['direct'].split()}==set(edges)-set(aliases)
assert {x for r in pack for x in r['S7'].split()}=={x['id'] for x in E}
emit('Pakete.csv',pack)
emit('Gebiete.csv',areas)
print('Rollen',dict(C.Counter(x['role'] for x in pack)),'Einseitige Suchspuren',sum(bool(x['single']) for x in pack))
print('Urteile',dict(count),'K',dict(statuses))
