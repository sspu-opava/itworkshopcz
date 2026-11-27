from pathlib import Path
import json, csv, shutil, collections, html, base64
from validate import validate
P=Path(__file__).resolve().parent
load=lambda f:json.loads((P/f).read_text(encoding='utf8'))
d=load('curriculum-pilot.json'); schema=load('curriculum.schema.json')
original=load('curriculum-pilot.json'); d.update(version='0.2.0',status='draft')
fmt={'study':('article','study'),'lab':('lab','lab'),'workshop':('tutorial','workshop'),'lens':('infographic','lens'),'compare':('infographic','lens'),'quiz':('quiz','quizomat'),'game':('game','games'),'project':('project','projects'),'crypt':('article','crypt'),'escape':('escape-game','labyrinth'),'resource':('resource','library'),'tip':('tip','ideas')}
times={'study':(8,12,18,25,30),'lab':(10,15,25,40,60),'workshop':(15,25,40,60,90),'lens':(8,12,18,25,35),'compare':(10,15,20,30,45),'quiz':(8,10,15,20,25),'game':(8,12,20,30,45),'project':(20,35,60,120,240),'crypt':(10,15,20,30,45),'escape':(20,30,45,60,90),'resource':(5,8,12,15,20),'tip':(3,5,8,10,15)}
for row in csv.reader((P/'topics.tsv').read_text(encoding='utf8').splitlines()[1:],delimiter='|'):
    i,lv,f,title,pre,obj,act,ev=row; lv=int(lv); cat=i.split('-')[0]; cat={'security':'cybersecurity'}.get(cat,cat); ty,sp=fmt[f]
    d['entries'].append(dict(id=i,title=title,description=obj,category=cat,relatedCategories=[],level=lv,type=ty,space=sp,durationMinutes=times[f][lv-1],objectives=[obj],skills=[i+'-skill'],assumedSkills=[],prerequisites=pre.split(',') if pre else [],next=[],related=[],pathways=[],planningStatus='planned',priority='foundation' if lv<=2 else 'next' if lv==3 else 'later',evidence=ev,activity=act))
by={e['id']:e for e in d['entries']}
# Preserve original record semantics; expand explicit relationships and membership.
paths=[
('prvni-program','Od prvního příkazu k vlastní aplikaci','Od sekvence a kreslení přes proměnné a cykly k testované modulární aplikaci.','programming-sequence programming-picture programming-basics programming-variables programming-condition programming-loops programming-functions programming-arrays programming-objects programming-testing programming-oop programming-architecture'),
('pocitac-na-miru','Počítač, který mi vyhovuje','Od komponent k měřitelnému porovnání konfigurací.','hardware-inside hardware-ram hardware-performance hardware-build hardware-benchmark'),
('digitalni-poradek','Digitální pořádek','Od práce se soubory k bezpečné automatizaci a reprodukovatelnému prostředí.','software-files software-paths software-backup software-cloud software-cli software-script software-automation software-workspace'),
('cesta-zpravy','Cesta zprávy internetem','Od domácí sítě ke směrování a odolnému síťovému modelu.','networks-internet networks-devices networks-address networks-packet networks-latency networks-routing networks-tcp networks-packet-runner networks-resilience'),
('bezpecny-svet','Bezpečně v digitálním světě','Od bezpečných návyků k obraně aplikací a auditování.','security-privacy security-passwords security-phishing security-trust security-mfa security-sharing security-access security-development security-threats security-audit'),
('od-zpravy-k-podpisu','Od zprávy k digitálnímu podpisu','Od binárního zápisu k integritě a kryptografii.','data-bits data-binary security-cipher security-hash security-keys security-signature security-https'),
('od-dat-k-rozhodnuti','Od dat k rozhodnutí','Od tabulky k obhajitelné analýze a vizualizaci.','data-information data-table data-filter data-formulas data-charts data-formats data-statistics data-cleaning data-visualization data-evaluation'),
('data-v-databazi','Od tabulky k databázi','Od strukturovaných dat k dotazům a automatizovanému zpracování.','data-table data-model data-filter data-database data-sql data-relations data-pipeline'),
('ai-bez-iluzi','Umělá inteligence bez iluzí','Od běžných příkladů přes kritické ověřování k měření kvality a vlastnímu řešení.','ai-intro ai-everyday ai-answers ai-prompts ai-verification ai-training ai-shapes ai-classifier ai-bias ai-evaluation ai-model-compare ai-assistant'),
('vlastni-web','Od odkazu k vlastnímu webu','Od první stránky k otestované statické publikační platformě.','web-first web-html web-css web-box web-responsive web-dom web-forms web-api web-typescript web-components web-deployment web-testing web-serverless web-architecture'),
('zvukova-laborator','Od vlny k vlastnímu syntezátoru','Od zvuku a vzorkování k programové syntéze a filtraci.','multimedia-audio multimedia-sound multimedia-sampling multimedia-size multimedia-spectrum multimedia-synthesis multimedia-dsp'),
('vlastni-publikace','Od snímku k vlastní publikaci','Od čitelného sdělení k přístupnému publikačnímu systému.','publishing-slide publishing-audience publishing-layout publishing-sources publishing-type publishing-grid publishing-accessibility publishing-infographic publishing-multimedia publishing-brand publishing-system'),
('geometrie-a-kod','Geometrie a kreativní kód','Od kreslení jednoduchých tvarů k parametrickým vzorům a shaderům.','graphics-shapes programming-picture graphics-svg programming-coordinates graphics-bezier graphics-transform graphics-generative graphics-shaders'),
('chytry-pokoj','Chytrý pokoj a měření','Propojit zařízení, programování, síť a analýzu anonymních měření.','hardware-devices hardware-sensors data-table data-charts data-statistics data-cleaning hardware-embedded networks-iot data-weather')]
for id,t,g,steps in paths:
    d['pathways'].append(dict(id=id,title=t,goal=g,steps=steps.split()))
def append(lst,x):
    if x not in lst:lst.append(x)
for e in d['entries']:
    for j in e['prerequisites']:
        assert j in by,(e['id'],j)
        append(by[j]['next'],e['id'])
        if by[j]['category']!=e['category']:append(e['relatedCategories'],by[j]['category'])
for p in d['pathways']:
    for i in p['steps']:append(by[i]['pathways'],p['id'])
    for a,b in zip(p['steps'],p['steps'][1:]):
        if by[b]['level']>=by[a]['level']:append(by[a]['next'],b)
# Explicit thematic bridges, not prerequisites; bidirectional.
pairs='''hardware-display graphics-pixels
hardware-energy data-formulas
hardware-storage software-backup
hardware-ports networks-devices
hardware-adder data-binary
hardware-memory software-process
hardware-embedded networks-iot
hardware-architecture programming-optimization
software-format multimedia-formats
software-zip data-compression
software-accessibility publishing-accessibility
software-permissions security-access
software-git web-deployment
software-automation data-pipeline
programming-events web-dom
programming-arrays data-formats
programming-structures networks-packet-runner
programming-coordinates graphics-transform
programming-sort data-filter
programming-state web-state
programming-testing web-testing
graphics-rgb data-hex
graphics-cmyk publishing-brand
graphics-compression multimedia-codecs
graphics-contrast publishing-accessibility
graphics-3d multimedia-production
graphics-filters multimedia-dsp
graphics-vision ai-vision
networks-speed multimedia-size
networks-http security-https
networks-analysis security-log
networks-distributed web-serverless
security-phishing ai-verification
security-footprint ai-privacy
security-hash data-compression
security-recovery software-backup
security-data-protection ai-api
publishing-sources ai-verification
publishing-media-literacy ai-image
publishing-infographic data-visualization
publishing-multimedia multimedia-production
publishing-system web-architecture
data-units multimedia-size
data-text ai-language
data-model programming-structures
data-weather networks-iot
data-statistics ai-model-compare
data-evaluation ai-bias
ai-recommendation data-filter
ai-neuron hardware-logic
ai-assistant web-serverless
web-browser networks-dns
web-canvas graphics-pixelart
web-media multimedia-formats
web-components publishing-system
multimedia-photo graphics-pixels
multimedia-animation programming-coordinates
multimedia-sampling data-binary
multimedia-pipeline software-automation
software-tip software-paths
security-help security-phishing
publishing-checklist publishing-layout
data-collection data-table'''
for a,b in (line.split() for line in pairs.splitlines()):
    for i,j in [(a,b),(b,a)]:
        append(by[i]['related'],j)
        if by[i]['category']!=by[j]['category']:append(by[i]['relatedCategories'],by[j]['category'])
# Keep prior order for existing topics within each category/level.
d['entries'].sort(key=lambda e:(list(d['categories']).index(e['category']),e['level']))
errs,notes=validate(d,schema)
assert not errs,errs
assert len(by)==250
assert len({e['title'] for e in d['entries']})==250
assert all(e['planningStatus']=='planned' and 'contentRef' not in e for e in d['entries'])
for e in original['entries']:
    for k,v in e.items():
        if k in ('next','related','relatedCategories','pathways'):assert set(v)<=set(by[e['id']][k])
        else:assert v==by[e['id']][k],(e['id'],k)
for p in original['pathways']:assert p in d['pathways']
for e in d['entries']:
    assert all(by[x]['level']<=e['level'] for x in e['prerequisites']),(e['id'],e['prerequisites'])
    assert all(by[x]['level']>=e['level'] for x in e['next']),(e['id'],e['next'])
# Complete each planned pathway's local progression audit, preserving pilot sequences.
# Same-level paths may contain optional external prerequisites; don't turn them into locks.
counts={c:[sum(e['category']==c and e['level']==l for e in d['entries']) for l in range(1,6)] for c in d['categories']}
assert all(min(v)>0 for v in counts.values())
report={'entries':len(by),'pilotPreserved':len(original['entries']),'newEntries':len(by)-len(original['entries']),'pathways':len(d['pathways']),'levels':dict(sorted(collections.Counter(e['level'] for e in d['entries']).items())),'matrix':counts,'spaces':dict(collections.Counter(e['space'] for e in d['entries'])),'types':dict(collections.Counter(e['type'] for e in d['entries'])),'priority':dict(collections.Counter(e['priority'] for e in d['entries'])),'prerequisites':sum(len(e['prerequisites']) for e in d['entries']),'next':sum(len(e['next']) for e in d['entries']),'related':sum(len(e['related']) for e in d['entries']),'crossPrerequisites':sum(by[x]['category']!=e['category'] for e in d['entries'] for x in e['prerequisites']),'isolated':[e['id'] for e in d['entries'] if not any(e[k] for k in ['prerequisites','next','related','pathways'])],'notes':notes}
(P/'curriculum.json').write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
(P/'statistics.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
# Working competency registry, not a normalized competence framework.
skills=[{'id':s,'label':e['objectives'][0],'topicId':e['id'],'status':'draft'} for e in d['entries'] for s in e['skills']]
(P/'skills-draft.json').write_text(json.dumps(skills,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
md=['# ITWORKSHOP – obsahová mapa 0.2.0','Pracovní plán 250 materiálů. Všechny záznamy jsou plánované; žádný zde není vydáván za publikovanou lekci. Časy jsou orientační.','## Přehled pokrytí','| Oblast | 1 | 2 | 3 | 4 | 5 | Celkem |','|---|---:|---:|---:|---:|---:|---:|']
for c,v in counts.items():md.append('| '+d['categories'][c]+' | '+' | '.join(map(str,v+[sum(v)]))+' |')
for c,cn in d['categories'].items():
    md+=['',f'## {cn}']
    for l in d['levels']:
        md+=['',f'### {l["id"]} – {l["label"]}']
        for e in d['entries']:
            if e['category']!=c or e['level']!=l['id']:continue
            md += ['',f'#### {e["title"]}',f'`{e["id"]}` · {d["spaces"][e["space"]]} · {e["durationMinutes"]} min · {e["priority"]}',e['description'],f'**Cíl:** '+ '; '.join(e['objectives']),f'**Aktivita:** {e["activity"]}',f'**Ověření:** {e["evidence"]}', '**Předpoklady:** '+('; '.join(by[x]['title'] for x in e['prerequisites']) or 'Žádné katalogové předpoklady.'),'**Dále:** '+('; '.join(by[x]['title'] for x in e['next']) or 'Zatím bez doporučeného pokračování.'),'**Souvislosti:** '+('; '.join(by[x]['title'] for x in e['related']) or '–')]
md+=['','## Vzdělávací cesty']
for p in d['pathways']:
    md+=['',f'### {p["title"]}',p['goal']]+[f'{n}. {by[x]["title"]} (úroveň {by[x]["level"]}, `{x}`)' for n,x in enumerate(p['steps'],1)]
(P/'OBSAHOVA-MAPA.md').write_text('\n'.join(md)+'\n',encoding='utf8')
print(json.dumps({k:v for k,v in report.items() if k!='notes'},ensure_ascii=False,indent=2)); print('Notes:',len(notes))
