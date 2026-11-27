from pathlib import Path
P=Path(__file__).resolve().parent
s=(P/'explorer.html.template').read_text(encoding='utf8')
for k,f in [('TOKENS','tokens.css'),('LOGO','logo-itworkshop.svg'),('DATA','curriculum.json')]:
    v=(P/f).read_text(encoding='utf8')
    if k=='DATA':v=v.replace('</','<\\/')
    s=s.replace('/*'+k+'*/',v)
(P/'itworkshop-mapa-poznani.html').write_text(s,encoding='utf8')
