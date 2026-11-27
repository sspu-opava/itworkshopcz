# Kontrola obsahové mapy 0.2.0
## Datová kontrola
- Původní JSON Schema 2020-12: PASS, 0 chyb.
- 250 unikátních ID a názvů, všech 38 původních záznamů a oba původní pathways zachovány (seznamy vztahů a členství pouze rozšířeny).
- 55/55 neprázdných buněk oblast × úroveň, 16 cest, 410 doporučených předpokladů (112 mezioborových), 471 doporučených pokračování, 134 směrových related odkazů; žádný izolovaný uzel.
- Všechny odkazy existují, prerequisites jsou acyklické, nepředpokládají vyšší obtížnost. Next nevede na nižší obtížnost. Členství v cestách souhlasí a předpoklady uvnitř cest jsou ve správném pořadí.
- 75 poznámek validátoru k předpokladům mimo danou cestu. Jde o doporučené odbočky, které jsou vidět i v HTML, nikoli o chyby nebo povinné brány. Úplný výpis `validation.log`.
- Negativní testy: úroveň 0, duplicitní ID, neexistující odkaz, cyklus předpokladů a nesoulad členství v cestě správně odmítnuty.
- Všech 250 položek `planned`, bez tvrzení o skutečné publikaci.

## Prohlížeč
Chromium a Playwright, skutečný HTML dokument načten přes `page.set_content`. PASS: všech 55 buněk matice, všechny 16 cesty, kombinace filtrů, vyhledávání bez diakritiky, prázdný stav, detail a proklik vztahu, stránkování, reset, export JSON (shodný s datovým souborem). Při šířkách 320, 390, 768, 1024 a 1440 CSS px žádné horizontální přetečení ve všech třech pohledech. Bez zachycených JS chyb a externích HTTP požadavků. Vytvořené screenshoty zachycují skutečný stav aplikace.

## Co nebylo ověřováno
Nejde o audit RVP, WCAG 2.2 AA ani obsahovou recenzi 250 budoucích materiálů. Není ověřeno chování ve všech prohlížečích a asistivních technologiích. Datové předpoklady jsou didaktická doporučení; k vyžadujícím tématům je třeba před realizací doplnit konkrétní vstupní dovednosti a zdroje. Typové odhady doby a pracovní kompetence bude nutné kalibrovat. Neproběhlo nasazení do Core ani na Cloudflare.
