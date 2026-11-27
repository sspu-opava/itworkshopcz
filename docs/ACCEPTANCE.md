# Akceptace Core 1.0
Vyplnit pro každé vydání: PASS / FAIL / NOT RUN / N/A + příkaz či důkaz. Žádná automatická deklarace WCAG nebo bezpečnosti.

- [ ] `npm ci` z čistého checkoutu; Node a npm verze, lockfile; check/typecheck, unit, build, E2E mají skutečné výsledky; žádná JS chyba v testovaných scénářích.
- [ ] Statický `dist` se všemi dohodnutými veřejnými routami, vlastní 404, žádný serverový adaptér. Ověřit statický preview i Wrangler, pokud je dostupný. Žádný live deploy bez schválení.
- [ ] SHA-256 původních registrovaných SVG; logotyp včetně obou O, otazník v3.2, aliasy zdokumentované, bez změny originálů. Vizualizace proti čtyřem referencím. Generované snímky označeny v evidenci.
- [ ] 38 katalogových vzorů evidovaných v mapě, funkční dohodnuté komponenty, katalog dev přístupný, kód kopírovatelný; jasné vysvětlení případných odkladů.
- [ ] 4 referenční výukové materiály a bitová hra dostupné v novém layoutu; žádná ztráta klíčové didaktické funkce. Data se validují, drafty mimo produkci.
- [ ] Hardware: správné, chybné, neúplné odpovědi, vícenásobný výběr, přiřazování, reset a procenta. Další fixture pro všechny typy. Více instancí bez konfliktů.
- [ ] Hesla: modelový vstup, neodesílání textu, správný výpočet např. 10^20, reset; nezaměňovat prostor kombinací za skutečnou sílu.
- [ ] RGB: černá/bílá, primární a sekundární barvy, HEX, pixel a hra, reset. Hra bitový expres: převody 0–15, chybné a správné pokusy, dokončení a restart.
- [ ] Vyhledávání, filtry, odkazy a metadata, žádné nefunkční navigační odkazy, test českého dotazu, žádné drafty ve vyhledávání. Neznámá doména ani Discord se nevymýšlí.
- [ ] 320, 390, 768, 1100, 1440 CSS px bez horizontálního přetečení celé stránky; dlouhý kód scrolluje lokálně; screenshoty. Klávesnice, focus, názvy ovladačů, kontrast, omezený pohyb, textové alternativy vizuálních dat, přístupná zpětná vazba. Automatický axe audit + ruční test základních scénářů; neověřené oblasti explicitně.
- [ ] Bez uživatelských účtů, trackingu, cookies, záznamu výsledků, externích volání v běžných testech kromě explicitně nastaveného media originu. Ověř browser storage a síť, CSP podle skutečných potřeb; klíče mimo repo. CDN logy ověřit zvlášť po nasazení.
- [ ] R2 není nutná pro lokální spuštění; manifest a postup použití; produkční upload/deploy neproveden bez souhlasu. CI konfigurace a bezpečná dokumentace secrets. Nezávislý export médií plánován.
- [ ] README, návod pro autory, mapa komponent, test report, changelog a známá omezení. Vlastník schválil release candidate.
