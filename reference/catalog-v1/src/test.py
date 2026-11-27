from pathlib import Path
from playwright.sync_api import sync_playwright
P=Path(__file__).resolve().parent.parent
url=(P/'itworkshop-katalog-komponent.html').as_uri()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=b.new_page(viewport={'width':1440,'height':1000},device_scale_factor=1)
 errors=[]; external=[]
 page.on('pageerror',lambda e: errors.append(str(e)));page.on('request',lambda r:external.append(r.url) if r.url.startswith(('https:','http:')) else None)
 page.set_content((P/'itworkshop-katalog-komponent.html').read_text(),wait_until='load');page.screenshot(path=str(P/'itworkshop-katalog-komponent.png'))
 assert page.locator('.component').count()==38
 assert page.locator('#asset-count').inner_text().startswith('Zobrazeno 24 z 199')
 page.locator('#search').fill('otazka');assert page.locator('.component:visible').count()==1
 page.locator('#clear').click();assert page.locator('.component:visible').count()==38
 page.locator('#family').select_option('kvizy');assert page.locator('.component:visible').count()==5;page.locator('#clear').click()
 q=page.locator('#c-SingleChoice');q.locator('button').first.click();assert 'Nejprve' in q.locator('.feedback').inner_text();q.locator('input').nth(1).check();q.locator('button').first.click();assert '0/1' in q.locator('.feedback').inner_text();q.locator('input').first.check();q.locator('button').first.click();assert '1/1' in q.locator('.feedback').inner_text();q.locator('button[type=reset]').click();assert q.locator('.feedback').is_hidden()
 q=page.locator('#c-MultiChoice');q.locator('input').nth(0).check();q.locator('input').nth(1).check();q.locator('button').first.click();assert '1/1' in q.locator('.feedback').inner_text()
 q=page.locator('#c-ShortAnswer');q.locator('input').fill('8');q.locator('button').first.click();assert 'Správně' in q.locator('.feedback').inner_text()
 q=page.locator('#c-MatchingQuestion');q.locator('select').nth(0).select_option('1');q.locator('select').nth(1).select_option('2');q.locator('button').first.click();assert '2/2' in q.locator('.feedback').inner_text()
 page.locator('[data-rgb="0"]').evaluate('(e)=>{e.value=255;e.dispatchEvent(new Event("input",{bubbles:true}))}');assert page.locator('[data-swatch]').inner_text()=='#FFCCFF';page.locator('[data-act=rgb-reset]').click();assert page.locator('[data-swatch]').inner_text()=='#00CCFF'
 page.locator('[data-calc]').evaluate('(e)=>{e.value=20;e.dispatchEvent(new Event("input",{bubbles:true}))}');assert ''.join(page.locator('[data-total]').inner_text().split())=='100000000000000000000'
 for goal in [11,6,15,0]:
  for bit in [8,4,2,1]:
   if goal&bit:page.locator(f'[data-bit="{bit}"]').click()
  page.locator('[data-act=game-check]').click()
 assert '4 / 4'==page.locator('[data-score]').inner_text();assert page.locator('[data-act=game-check]').is_disabled();page.locator('[data-act=game-reset]').click();assert page.locator('[data-score]').inner_text()=='0 / 4'
 page.locator('#asset-group').select_option('application');page.locator('#asset-variant').select_option('B');page.locator('#asset-size').select_option('64');assert 'z 30' in page.locator('#asset-count').inner_text();assert page.locator('#asset-grid img').first.get_attribute('width')=='64'
 with page.expect_download() as d:page.locator('#asset-grid a').first.click()
 assert d.value.suggested_filename.endswith('.svg')
 page.locator('#c-CodeBlock summary').click();page.wait_for_timeout(200);assert 'data-code' in page.locator('#c-CodeBlock [data-source]').inner_text();page.locator('#c-CodeBlock [data-act=copy-code]').click();page.wait_for_timeout(250);assert page.locator('#c-CodeBlock .preview .copy-msg').inner_text()
 page.locator('#theme').click();assert page.locator('html').get_attribute('data-itw-theme')=='dark';page.evaluate('window.scrollTo(0,0)');page.wait_for_timeout(400);page.screenshot(path=str(P/'itworkshop-katalog-tmavy.png'))
 page.locator('#laborator').scroll_into_view_if_needed();page.evaluate("document.querySelector('#laborator').scrollIntoView({block:'start',behavior:'instant'})");page.screenshot(path=str(P/'itworkshop-katalog-laborator.png'))
 page.evaluate("document.querySelector('#ikony').scrollIntoView({block:'start',behavior:'instant'})");page.screenshot(path=str(P/'itworkshop-katalog-ikony.png'))
 for width in [320,390,768,1100,1440]:
  page.set_viewport_size({'width':width,'height':900});page.wait_for_timeout(100); assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),width
 page.set_viewport_size({'width':390,'height':900});page.locator('#theme').click();page.evaluate('window.scrollTo({top:0,behavior:"instant"})');page.screenshot(path=str(P/'itworkshop-katalog-mobil.png'))
 assert not errors,errors;assert not external,external
 print('PASS: filters, theme, quiz (4 variants), RGB, BigInt, game all goals/reset, SVG download, copy feedback, viewport widths 320/390/768/1100/1440, no external HTTP requests, no JS errors')
 b.close()
