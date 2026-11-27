# Realizační plán — Core 1.0
Postupuj po etapách; vždy aktualizuj PROGRESS.md. Po každé etapě předlož výsledky a zastav, pokud nebylo výslovně zadáno pokračování. Doporučené commity níže jsou názvy pro uživatele po kontrole, ne automatické push.

| Etapa | Výstup | Doporučený commit |
|---|---|---|
| 0 | Inventura, stav Git, kontrolní součty a plán migrace | `docs: inventory ITW references` |
| 1 | Astro skeleton, tokeny, původní SVG, layout, navigace, 404, funkční build | `feat: scaffold ITW Core` |
| 2 | Znovupoužitelné komponenty a vývojářský katalog | `feat: migrate design system components` |
| 3 | Datové kontrakty, seznamy, detaily, migrace materiálů | `feat: publish reference learning content` |
| 4 | Kvízový runtime, laboratorní moduly, Bitový expres | `feat: implement local learning interactions` |
| 5 | Vyhledávání, metadata, média, CI a Cloudflare konfigurace | `feat: prepare static publishing pipeline` |
| 6 | Regresní testy, audit, dokumentace, release candidate | `test: validate core release candidate` |

## 0 Inventura
Ověř obě sady podkladů, registr a SHA-256; zkontroluj že jsou dostupné čtyři HTML a jejich screenshoty. Zaznamenej nesrovnalosti a rozhodnutí, neodstraňuj původní soubory. Projdi katalogové kontrakty a identifikuj globální stav, ID, datové URI a CSS konflikty. Navrhni mapping katalog → Astro. Zaznamenej dostupné Node/npm/prohlížeče, omezení prostředí a kompatibilní verze. Nepředpokládej že katalog je nezávislý runtime.
## 1 Skeleton
`web/` s Astro SSG, TS strict, npm lockfile, `npm run dev`, `npm run check`, `npm run build`, `npm run preview`. Základní BaseLayout, header/footer, navigace, responzivní homepage s přehledem typů materiálů bez falešných odkazů, 404. Přesné SVG a tokeny z kanonického archivu. Výchozí světlá stránka; připrav tmavé experimenty a přepínání v katalogu, globální dark mode volitelný. Lokální font stack. Nepřidávej zatím API. Dokumentuj spuštění na Windows. Prokaž čistý build a 320/390/768/1440 px; screenshoty.
## 2 Design System
Vybuduj kontrakty a reálné Astro komponenty (Logo, Icon, SiteHeader, Footer, PageLayout, TableOfContents, ArticleHeader, SectionHeading, BulletList, SectionDivider, Figure, Tip, Question, Reflection, Explanation, Warning, Experiment, Quote, Comparison, StepList, CodeBlock, Terminal, AppPreview, Link, Download, RelatedContent, Button, Input, Select, Disclosure). Quiz, Lab a Game shell připrav s oddělenou logikou v etapě 4. Audio/Video: použitelné rozhraní s dodaným zdrojem, bez falešných médií. Migruj 38 demonstračních vzorů do mapy se stavem: implementováno / demonstrace / odloženo s důvodem. Živý katalog v dev, originální icon explorer zachovej nebo přenes s funkčním filtrem a stahováním. Neveřejný katalog nesmí indexovat; pokud se publikuje veřejně, jen vědomě. Testuj více instancí, kopírování kódu bez čísel řádků a responzivitu.
## 3 Obsah
Implementuj Content Collections, schémata a statické routy. Migruj Python návod, Hardware kvíz (4 referenční otázky), (Ne)Bezpečná hesla a RGB – Jak namíchat barvy včetně obrázků, textů, návazností a dostupných zdrojů. Nepřeváděj je jen na odkazy na staré HTML. Zkontroluj fakta a licenční původ médií; pokud nelze něco bezpečně převzít, označ a použij transparentní náhradu. Žádné smyšlené datum publikace. Stránky musí fungovat i bez cloudového účtu.
## 4 Interaktivita
Kvíz: data oddělená od runtime, validace, výběr, vysvětlení po vyhodnocení, prázdné odpovědi, nápověda, bodování, reset, ovládání klávesnicí; podporuj dohodnuté typy. Hesla: fiktivní vstupy (výslovné varování), lokální heuristika a BigInt kombinace. RGB: aditivní překryvy, mixer, pixeloskop, RGB mistr, závěrečný kvíz; zkontroluj věrnost referenci. Hra: Bitový expres dle katalogu, místní stav, reset, ověř všech 16 hodnot; dostupná tlačítka, žádný časový tlak. JS má být izolované po komponentách. Nepoužívej eval/Function pro obsah. Testuj dvojí instanci stejné komponenty v jedné stránce.
## 5 Publikování
Pagefind index až po Astro build, dostupný bez služby, indexovat publikovaný výukový obsah, ověř dotaz s/bez diakritiky a prázdný výsledek (pokud knihovna nepodporuje požadované chování, dokumentuj nebo doplň bezpečný fallback). 404, sitemap, canonical jen s reálným site URL; správa návrhů. Wrangler static assets config, lokální emulace/dry-run podle možností. R2 jen dokumentace a lokálně funkční resolver, manifest, volitelný upload s dry-run bez secrets; bez založení bucketu. CI `npm ci`, check, unit, build, E2E na PR/push. Deploy workflow ruční, dev/prod odděleně; neaktivovat bez schválení. Dokumentace budoucího připojení účtu, domény a media originu.
## 6 Release candidate
Kompletní audit podle ACCEPTANCE.md. Záznam výsledků, screenshoty hlavních stránek i mobilu, regresní srovnání s referencemi. Čistý checkout a reprodukovatelný build. README a návod pro přidání MDX, JSON kvízu, hry a médií; instrukce pro pět agentů, které formáty vytvářejí. Přehled známých omezení. Teprve po lidské akceptaci tag `v1.0.0` a autorizované nasazení.
