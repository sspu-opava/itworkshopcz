from pathlib import Path
import json
from playwright.sync_api import sync_playwright
P=Path(__file__).resolve().parent
s=(P/'itworkshop-mapa-poznani.html').read_text(encoding='utf8'); d=json.loads((P/'curriculum.json').read_text(encoding='utf8'))
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page=b.new_page(viewport={'width':1240,'height':1020},accept_downloads=True)
    errors=[]; requests=[];page.on('pageerror',lambda x:errors.append(str(x)));page.on('request',lambda r:requests.append(r.url))
    page.set_content(s,wait_until='load');page.wait_for_timeout(200)
    assert page.locator('#matrix-body button').count()==55
    page.screenshot(path=str(P/'mapa-desktop.png'),full_page=True)
    for c in d['categories']:
        for l in range(1,6):
            page.locator('#tab-matrix').click();page.locator(f'[data-cat="{c}"][data-level="{l}"]').click(); n=sum(e['category']==c and e['level']==l for e in d['entries']);assert page.locator('#count').inner_text()==f'{n} / 250 témat'
    page.locator('#reset').click();assert page.locator('#count').inner_text()=='250 / 250 témat';page.locator('#next-page').click();assert page.locator('#page-label').inner_text()=='2 / 21';page.locator('#prev').click()
    page.locator('#q').fill('bezpecna hesla');assert page.locator('#count').inner_text().startswith('1 /');page.locator('[data-open="security-passwords"]').click();assert page.locator('#detail-security-passwords').is_visible();page.locator('#detail-security-passwords [data-goto]').first.click();assert page.locator('.detail').is_visible()
    page.locator('#reset').click();page.locator('#category').select_option('graphics');page.locator('#level').select_option('2');page.locator('#space').select_option('lab');assert page.locator('#count').inner_text()==f"{sum(e['category']=='graphics' and e['level']==2 and e['space']=='lab' for e in d['entries'])} / 250 témat";page.locator('#q').fill('xxxxxnic');assert page.locator('.empty-state').is_visible();page.locator('#reset').click()
    page.locator('#q').fill('RGB – Jak namíchat barvy');page.locator('[data-open="graphics-rgb"]').click();page.screenshot(path=str(P/'mapa-tema.png'),full_page=True)
    page.locator('#tab-paths').click();assert page.locator('[data-path]').count()==16
    for i,p in enumerate(d['pathways']):
        page.locator(f'[data-path="{i}"]').click();assert page.locator('#path-detail .step').count()==len(p['steps'])
    page.locator('[data-path="0"]').click();page.screenshot(path=str(P/'mapa-cesty.png'),full_page=True);page.locator('#path-detail [data-goto]').first.click();assert page.locator('#detail-graphics-rgb').is_visible()
    with page.expect_download() as dl:page.locator('#download').click()
    assert json.loads(Path(dl.value.path()).read_text())==d
    for w in [320,390,768,1024,1440]:
        page.set_viewport_size({'width':w,'height':950})
        for tab in ['matrix','topics','paths']:
            page.locator('#tab-'+tab).click();assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(w,tab)
    page.set_viewport_size({'width':390,'height':844});page.locator('#tab-matrix').click();page.screenshot(path=str(P/'mapa-mobil.png'),full_page=True)
    assert not errors,errors;assert not [r for r in requests if r.startswith(('http:','https:'))],requests
    print('PASS: 55 cells, all 16 pathways, filters, details, navigation, pagination, JSON export, 5 widths × 3 views; no JS errors or HTTP requests.')
    b.close()
