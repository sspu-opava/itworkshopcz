from pathlib import Path
import json
P=Path(__file__).parent
categories=dict(hardware='Hardware',software='Software a operační systémy',programming='Algoritmizace a programování',graphics='Počítačová grafika',networks='Internet a počítačové sítě',cybersecurity='Kybernetická bezpečnost',publishing='Prezentace a digitální publikování',data='Data a informace',ai='Umělá inteligence',web='Webové technologie',multimedia='Digitální multimédia')
spaces=dict(study='Studovna',lab='Laboratoř',workshop='Dílna',games='Herní zóna',quizomat='Kvízomat',projects='Projektová dílna',library='Knihovna',ideas='Studna nápadů',crypt='Tajemná krypta',labyrinth='Labyrint poznání',lens='Pod lupou')
types=['article','lab','tutorial','game','quiz','project','resource','tip','escape-game','infographic']
# id|title|category|level|type|space|minutes|objective|activity|evidence|prerequisites|other categories|assumed skills
raw='''hardware-inside|Co se skrývá uvnitř počítače|hardware|1|infographic|lens|10|Rozpoznat základní součásti počítače a přiřadit jim funkce.|Prozkoumat interaktivní řez počítačem.|Přiřadí procesor, RAM, disk a základní desku k jejich rolím.|||
hardware-quiz|Kdo je kdo v počítači|hardware|1|quiz|quizomat|8|Rozlišit součástky a periferie.|Vyřešit obrazové otázky s vysvětlením.|Správně zdůvodní funkci vybraných zařízení.|hardware-inside||
hardware-performance|Souboj procesorů a pamětí|hardware|2|lab|lab|20|Rozlišit vliv CPU, RAM a úložiště na různé činnosti.|Měnit konfiguraci v modelové simulaci.|Vysvětlí úzké hrdlo ve dvou scénářích.|hardware-inside|software|
hardware-build|Počítač na míru|hardware|3|project|projects|45|Vybrat kompatibilní součásti v zadaném rozpočtu.|Sestavit konfiguraci z fiktivního katalogu.|Obhájí kompatibilitu, rozpočet a výkon.|hardware-performance,data-table|data,publishing|
data-bits|Tajemství nuly a jedničky|data|1|lab|lab|12|Vysvětlit, jak dva stavy reprezentují informace.|Zakódovat černobílý obraz pomocí přepínačů.|Rekonstruuje obraz z bitové mřížky.||graphics|
data-binary|Bitový expres|data|2|game|games|15|Převádět čtyřbitová čísla mezi dvěma soustavami.|Otevírat číselné brány nastavením bitů.|Správně převede různé hodnoty 0–15.|data-bits|hardware|
data-table|Jak se z dat stává informace|data|2|article|study|20|Vyvodit jednoduchou informaci z tabulky a grafu.|Porovnat dva grafy nad fiktivními daty.|Vybere vhodný graf a vysvětlí závěr.|||Čtení jednoduché tabulky
 data-detective|Datový detektiv|data|3|project|projects|45|Odhalit chyby v datech a vyvodit podložené závěry.|Vyčistit malou datovou sadu a připravit graf.|Doloží opravy a dva závěry.|data-table|publishing|
graphics-rgb|RGB – Jak namíchat barvy|graphics|1|lab|lab|15|Namíchat barvy aditivním skládáním RGB.|Ovládat světla a RGB mixér.|Namíchá žlutou, azurovou a bílou a vysvětlí proč.||hardware,data|
graphics-pixels|Svět pod lupou|graphics|2|lab|lab|20|Vysvětlit pixel, rozlišení a základní barevnou hloubku.|Zkoumat a upravovat pixelovou mřížku.|Vypočte velikost jednoduchého nekomprimovaného obrazu při daných parametrech.|graphics-rgb,data-bits|data|Násobení a převod bitů na bajty
graphics-svg|Obraz z geometrických tvarů|graphics|2|tutorial|workshop|30|Vytvořit jednoduchou vektorovou kompozici.|Měnit souřadnice a vlastnosti SVG tvarů.|Vytvoří čitelný obrázek ze základních tvarů.|web-first|web|Souřadnicová rovina
graphics-filters|Fotografie jako matematika|graphics|3|tutorial|workshop|40|Vysvětlit a implementovat jednoduché úpravy pixelů.|Upravit jas a převést obraz do odstínů šedi.|Porovná vstup a výstup a vysvětlí transformaci.|graphics-pixels,programming-basics|programming,data|Základní práce s polem
graphics-rasterlab|RasterLab – vlastní fotoeditor|graphics|4|project|projects|90|Navrhnout editor s několika obrazovými filtry.|Implementovat ovládání, filtry a reset.|Předvede funkční editor a test hraničních hodnot.|graphics-filters|programming,web|Pole, Canvas API, funkce a testování
graphics-vision|Inteligentní obrazová laboratoř|graphics|5|project|projects|180|Vyhodnotit algoritmus analýzy obrazu na testovacích datech.|Porovnat dvě metody segmentace či klasifikace.|Doloží metriky, chyby a limity řešení.|graphics-rasterlab,ai-shapes|ai,data,programming|Základy statistiky, evaluace modelu a oddělení testovacích dat
programming-picture|Naprogramuj svůj první obrázek|programming|1|tutorial|workshop|20|Změnit příkazy a pozorovat výsledek kreslení.|Upravit jednoduchou kresbu v p5.js.|Vytvoří vlastní kompozici změnou parametrů.||graphics|
programming-basics|Proměnné, podmínky a cykly|programming|2|tutorial|workshop|35|Použít proměnnou, podmínku a cyklus v jednoduchém programu.|Vytvořit opakující se animovaný vzor.|Vysvětlí a upraví chování programu.|programming-picture|graphics|
programming-robot|Robot v nesnázích|programming|2|game|games|15|Sestavit posloupnost příkazů a zkrátit ji cyklem.|Navigovat robotem v bludišti.|Vyřeší bludiště a nahradí opakování cyklem.|programming-picture||
programming-game|Jak vzniká počítačová hra|programming|3|tutorial|workshop|60|Propojit stav, vstup, pohyb a kolize.|Vytvořit malou hru s restartem.|Předvede hru se správně zpracovanou kolizí.|programming-basics|graphics|Funkce a jednoduché objekty
security-passwords|(Ne)Bezpečná hesla|cybersecurity|1|lab|lab|15|Rozlišit vhodné strategie tvorby a správy hesel.|Experimentovat výhradně s fiktivními hesly.|Vysvětlí význam délky, jedinečnosti a správce hesel.||data|
security-phishing|Detektiv podvodných zpráv|cybersecurity|2|game|games|15|Rozpoznat varovné signály a ověřit podezřelou zprávu.|Rozhodovat o fiktivních zprávách bez reálných odkazů.|Zvolí bezpečný postup a vysvětlí své rozhodnutí.|security-passwords|networks|
security-cipher|Tajemství šifrované zprávy|cybersecurity|3|lab|lab|25|Odlišit kódování, šifrování a hashování.|Porovnat tři modelové transformace.|Správně popíše účel a omezení každé transformace.|data-binary,security-passwords|data|
networks-internet|Jak se dostane internet do počítače|networks|1|article|study|12|Rozlišit Wi-Fi, místní síť, internet a web.|Prozkoumat schéma domácí sítě.|Popíše cestu zařízení k internetu.||hardware,web|
networks-packet|Cesta jednoho paketu|networks|2|lab|lab|20|Vysvětlit základní přenos dat po síti.|Pozorovat pakety na jednoduchém modelu.|Popíše vliv změny trasy a zpoždění.|networks-internet|data|
web-first|Můj první web|web|1|tutorial|workshop|25|Vytvořit stránku s nadpisem, odstavcem a odkazem.|Upravit lokální HTML soubor.|Otevře vlastní stránku v prohlížeči.||programming,publishing|
multimedia-sound|Zvuk, který vidíme|multimedia|2|lab|lab|20|Rozlišit frekvenci, amplitudu a vzorkování zvuku.|Měnit parametry vlny s volitelným zvukem.|Vysvětlí vliv frekvence a amplitudy na modelový signál.||data|Základní orientace v grafu
ai-intro|Je AI opravdu inteligentní?|ai|1|article|study|12|Rozpoznat možnosti a omezení AI.|Porovnat modelové odpovědi a ověřit tvrzení.|Najde nepodložené tvrzení a navrhne ověření.||data|
ai-shapes|Nauč počítač rozpoznávat tvary|ai|3|lab|lab|30|Rozlišit trénovací a testovací data.|Natrénovat jednoduchý lokální klasifikátor na tvarech.|Porovná úspěšnost na dosud neviděných příkladech.|ai-intro,data-table|data,graphics|Základní procenta
hardware-logic|Logická elektrárna|hardware|3|game|games|25|Sestavit jednoduchý obvod z logických hradel.|Experimentovat s pravdivostní tabulkou.|Sestaví obvod pro zadané kombinace vstupů.|data-binary|data,programming|
hardware-cpu|Postav si procesor|hardware|4|project|projects|90|Propojit sčítačku, registr a jednoduché instrukce.|Sestavit model procesoru a krokovat instrukce.|Doloží správné výsledky několika operací.|hardware-logic|data,programming|Základy sčítaček a sekvenčních obvodů
hardware-virtual|Počítač uvnitř počítače|hardware|5|project|projects|180|Navrhnout a ověřit virtuální počítač s vlastní sadou instrukcí.|Implementovat paměť, CPU a testovací program.|Předvede program a testy instrukcí i chybových stavů.|hardware-cpu,programming-game|programming,data|Pole, datové struktury, testování
software-files|Kam zmizel můj soubor?|software|1|article|study|12|Rozlišit soubor, složku a příponu.|Uspořádat modelové soubory v simulaci.|Najde soubor podle cesty a formátu.||data|
software-backup|Záloha není kopie navždy|software|2|tutorial|workshop|20|Navrhnout jednoduché zálohování a obnovu.|Obnovit modelový soubor ze zálohy.|Vysvětlí rozdíl mezi synchronizací a zálohou.|software-files|cybersecurity|
publishing-slide|Snímek, který něco říká|publishing|1|tutorial|workshop|20|Vytvořit čitelný snímek s jedním hlavním sdělením.|Přepracovat přeplněný snímek.|Výsledný snímek má jasnou hierarchii a zdroj obrázku.||graphics|
publishing-type|Písmena mají svá pravidla|publishing|2|lab|lab|15|Porovnat čitelnost textu při různém řádkování a velikosti.|Měnit typografické parametry.|Zdůvodní volbu čitelného nastavení.|publishing-slide|graphics|
software-tip|Zkratky, které šetří klikání|software|1|tip|ideas|5|Použít základní klávesové zkratky pro kopírování a hledání.|Vyzkoušet operace v modelovém editoru.|Samostatně provede kopírování a vyhledání.|||
data-crypt|Kolik informací se vejde do jediného bitu?|data|2|article|crypt|15|Rozlišit počet stavů a množství informace v jednoduchém modelu.|Porovnat rovnoměrné a nerovnoměrné příklady.|Vysvětlí, proč četnost ovlivňuje informační překvapení.|data-bits||Základní pravděpodobnost
security-escape|Tajemství šifrovaného archivu|cybersecurity|3|escape-game|labyrinth|45|Kombinovat převody, jednoduché šifry a kontrolu integrity.|Řešit bezpečné fiktivní hádanky s nápovědou.|Dokončí příběh a vysvětlí použité principy.|security-cipher,data-binary|data,programming|
programming-reference|Tahák prvních programátorských pojmů|programming|2|resource|library|10|Vyhledat správný význam základních programátorských pojmů.|Používat krátkou příručku při řešení úloh.|Vybere vhodný příkaz a vysvětlí jeho účel.|programming-picture||'''
entries=[]
for line in raw.splitlines():
    id,title,cat,level,typ,space,minutes,obj,act,ev,pre,other,assumed=line.strip().split('|')
    arr=lambda x: x.split(',') if x else []
    entries.append(dict(id=id,title=title,description=obj,category=cat,relatedCategories=arr(other),level=int(level),type=typ,space=space,durationMinutes=int(minutes),objectives=[obj],skills=[id+'-skill'],assumedSkills=[assumed] if assumed else [],prerequisites=arr(pre),next=[],related=[],pathways=[],planningStatus='planned',priority='foundation' if int(level)<=2 else 'next' if int(level)==3 else 'later',evidence=ev,activity=act))
by={e['id']:e for e in entries}
for e in entries:
    for p in e['prerequisites']: by[p]['next'].append(e['id'])
for a,b in [('graphics-rgb','data-bits'),('hardware-inside','networks-internet'),('security-passwords','data-bits'),('publishing-slide','web-first')]:
    by[a]['related'].append(b);by[b]['related'].append(a)
paths=[dict(id='digitalni-barvy',title='Svět digitálních barev',goal='Od míchání světla k analýze digitálního obrazu.',steps=['graphics-rgb','graphics-pixels','graphics-filters','graphics-rasterlab','graphics-vision']),dict(id='od-bitu-k-pocitaci',title='Od bitu k počítači',goal='Od dvou stavů k programovatelnému virtuálnímu počítači.',steps=['data-bits','data-binary','hardware-logic','hardware-cpu','hardware-virtual'])]
for p in paths:
    for i in p['steps']:by[i]['pathways'].append(p['id'])
data=dict(schemaVersion=1,version='0.1.0',status='pilot',levels=[dict(id=i+1,label=n,verb=v) for i,(n,v) in enumerate(zip(['Začátečníci','Středníci','Znalci','Pokročilí','Experti'],['Objevuj','Rozuměj','Propojuj','Tvoř','Inovuj']))],categories=categories,spaces=spaces,types=types,entries=entries,pathways=paths)
def dump(n,o): (P/n).write_text(json.dumps(o,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
dump('curriculum.json',data)
# Schema strict for pilot data; semantic constraints separately validated.
string={'type':'string','minLength':1}; ident={'type':'string','pattern':'^[a-z0-9]+(?:-[a-z0-9]+)*$'}; arr=lambda t: {'type':'array','items':t,'uniqueItems':True}; enum=lambda x:{'enum':list(x)}
def obj(props):return {'type':'object','properties':props,'required':list(props),'additionalProperties':False}
entry=obj(dict(id=ident,title=string,description=string,category=enum(categories),relatedCategories=arr(enum(categories)),level={'type':'integer','minimum':1,'maximum':5},type=enum(types),space=enum(spaces),durationMinutes={'type':'integer','minimum':1},objectives={**arr(string),'minItems':1,'maxItems':4},skills={**arr(ident),'minItems':1},assumedSkills=arr(string),prerequisites=arr(ident),next=arr(ident),related=arr(ident),pathways=arr(ident),planningStatus=enum(['planned','briefed','in-production','reviewed']),priority=enum(['foundation','next','later']),evidence=string,activity=string))
entry['properties']['contentRef']=ident # optional
schema={'$schema':'https://json-schema.org/draft/2020-12/schema',**obj(dict(schemaVersion={'const':1},version={'type':'string','pattern':'^[0-9]+\\.[0-9]+\\.[0-9]+$'},status=enum(['pilot','draft','approved']),levels={'const':data['levels']},categories={'const':categories},spaces={'const':spaces},types={'const':types},entries={'type':'array','items':entry},pathways={'type':'array','items':obj(dict(id=ident,title=string,goal=string,steps={**arr(ident),'minItems':2}))}))}
dump('curriculum.schema.json',schema)
print(len(entries))
