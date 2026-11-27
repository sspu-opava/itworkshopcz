# Migrace obsahu — etapa 3

## Stav

Veškerý nově převedený obsah je `draft`. Detailní náhledy a jejich seznamy jsou dostupné při místním `astro dev`; statický produkční build nevytváří detailní draft routy ani jejich karty. Produkční přehledy zatím zobrazují otevřenou informaci, že nebyl schválen a zveřejněn žádný materiál. `noindex` omezuje indexaci náhledu, ale není ochranou přístupu.

Před zveřejněním musí člověk zkontrolovat text, fakta, média, odkazy a oprávnění. Proto nebylo doplněno `publishedAt`, autor ani licence. Délky jsou orientační odhady; u hardwarového kvízu a RGB článku jde o střed původního rozmezí.

## Datový model a routy

Astro Content Collections jsou definované v `web/src/content.config.ts`; společné Zod schéma a validace jsou v `web/src/lib/content-schemas.ts`. `@astrojs/mdx` je jediná nová závislost etapy 3 a dovoluje důvěryhodným verzovaným `.mdx` souborům používat skutečné Astro výukové komponenty. Obsah není přijímán z veřejného formuláře.

Kolekce jsou `articles`, `tutorials`, `quizzes` a `games`. Společná metadata vyžadují stabilní slug, kategorii, témata, jednu ze tří obtížností Core (`beginner`, `intermediate`, `advanced`), odhad minut, stav a cíle. Schéma kontroluje zdrojové HTTPS URL, jedinečná ID otázek a odpovědí, existující správné odpovědi, kompletní klíč přiřazování, RGB rozsahy 0–255, jedinečnost slugů napříč kolekcemi a platnost souvisejících odkazů.

| Cesta | Kolekce | Pravidlo produkčního buildu |
|---|---|---|
| `/materialy/` a `/materialy/{slug}/` | články | Vypisuje a generuje jen `published`. |
| `/navody/` a `/navody/{slug}/` | návody | Vypisuje a generuje jen `published`. |
| `/kvizy/` a `/kvizy/{slug}/` | samostatné kvízy | Vypisuje a generuje jen `published`. |
| `/hry/` | hry | Herní data jsou připravena, route a runtime patří do etapy 4. |

Lokální náhled vykresluje návrhy, ale stránky ani seznamy neindexují. Kvízový náhled je statický: zadání a možnosti jsou vidět, odpovědi s vysvětlením jsou v nativním `<details>`. Nic se neodesílá ani nevyhodnocuje; runtime, prázdné odpovědi, bodování a reset jsou předmětem etapy 4. Data veřejného statického kvízu nelze považovat za tajný testovací klíč.

Kvízový JSON v1 v této etapě podporuje `single`, `image`, `boolean` a `matching`. Pole `multiple` a `short` z původního návrhu obsahu zatím nemají implementované schéma. Matching má v přeneseném hardwarovém kvízu jeden bod za úplné správné přiřazení. Herní JSON uchovává čtyři původní cílové barvy RGB; `euclidean-srgb` označuje eukleidovské skóre nad běžnými číselnými sRGB kanály, nikoli percepční metriku ani součet lineárního světla.

## Migrované materiály

| Nový obsah | Převzaté funkce a poznámky |
|---|---|
| `web/src/content/tutorials/hraci-kostka-v-pythonu.mdx` | Tkinter okno, tlačítko, `random.randint(1, 6)`, kroky a výzvy. Doplněno upozornění, že modul `random` není určen pro kryptografická tajemství. Odkazy na oficiální stažení Pythonu a dokumentaci Pythonu k Tkinteru a `random`. Délka 20 minut odpovídá odhadu zdroje. |
| `web/src/content/quizzes/hardware.json` | Čtyři referenční úlohy: CPU s výběrem, schematická identifikace RAM, pravda/nepravda o SSD a přiřazení CPU/RAM/GPU/SSD k funkcím. Původní prázdná nápověda zůstala vynechaná. Jedna otázka je za jeden bod; přiřazení dává bod pouze za celou správnou sadu. Odhad 8 minut je střed původního rozmezí 5–10 minut. |
| `web/src/content/articles/nebezpecna-hesla.mdx` | Zachováno sedm výkladových částí, tři otázky, veřejné ukázkové řetězce i jejich důrazné varování. Rozlišuje prostor kombinací od skutečné odolnosti. Požadavky NIST SP 800-63B-4 jsou výslovně omezeny na prostředí dané normy: 15 znaků při samostatném použití hesla, 8 znaků při použití pouze v rámci MFA. Jde o kontext doporučení, ne univerzální zákon. |
| `web/src/content/articles/rgb-jak-namichat-barvy.mdx` | Vysvětlení RGB/HEX, tabulka základních a odvozených hodnot, přístupné schéma pixelu a tři otázky. Původní čtyřkolová hra je zapsaná jako data v `web/src/content/games/rgb-mistr.json`; interaktivní mixér a hra čekají na etapu 4. Text rozlišuje běžné gamma-kódované hodnoty sRGB od fyzikálního sčítání v lineárním světelném prostoru. Odhad 18 minut je střed původního rozmezí 15–20 minut. |

## Média a jejich původ

| Zdrojový prvek | Rozhodnutí |
|---|---|
| Python: hero fotografie a vložený snímek označený jako výsledek Tkinteru na Linuxu | Nepřenášet. Prototyp neuvádí autora, licenční podmínky ani ověřitelný původ snímku; jeho autenticita nebyla nezávisle potvrzena. |
| Hardware: hero fotografie, fotografie RAM a náhledy CPU/GPU/SSD | Nepřenášet. U prototypu chybí doložená provenience a licence. Otázka na RAM používá vlastní vektorové schéma s popiskem „nejde o fotografii konkrétní součástky“. |
| Hesla: hero fotografie | Nepřenášet, protože původ a licence nejsou doložené. |
| RGB: původní diagramy a pokusy vytvořené HTML/CSS | Překreslit jako nativní HTML/CSS tabulku a číselné schéma. Nejde o fotografie ani o převzaté rastry. |
| Sedm PNG screenshotů prototypů | Zůstávají pouze referenčními snímky pro porovnání; nepublikují se jako obsahové fotografie. |

V těchto nových stránkách se nepoužívá žádný nedoložený rastrový obrázek. Licence ani původ nebyly domýšleny.

## Ověření zdrojů

Odkazy jsou u příslušných materiálů uvedeny ve zdrojové části; `checkedAt` zaznamenává ověření **27. 11. 2026**.

- Python: [python.org/downloads](https://www.python.org/downloads/), [Tkinter](https://docs.python.org/3/library/tkinter.html), [`random`](https://docs.python.org/3/library/random.html).
- Hardware: [Intel — RAM vs. processor](https://www.intel.com/content/www/us/en/learn/what-is-ram-vs-processor.html), [NVIDIA — PC components](https://www.nvidia.com/en-us/geforce/news/introduction-to-pc-components/), [Kingston — SSD FAQ](https://www.kingston.com/unitedkingdom/en/ssd/ssd-faq).
- Hesla: [NIST SP 800-63B-4 — Password Authenticators](https://pages.nist.gov/800-63-4/sp800-63b/authenticators/) a [Strength of Passwords](https://pages.nist.gov/800-63-4/sp800-63b/passwords/).
- RGB: [W3C CSS Color Module Level 4](https://www.w3.org/TR/2026/CRD-css-color-4-20261103/) a [MDN `rgb()`](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/rgb).

## Otevřené rozhodnutí o pěti úrovních

Základní architektura Core 1.0 stanovuje tři hodnoty obtížnosti. Novější materiál curriculum-architect v `reference/itworkshop-agenti/curriculum-architect/spec/CURRICULUM-INTEGRATION.md` navrhuje pět pojmenovaných úrovní a říká, že jde o samostatnou změnu kontraktu. Podle pořadí autority v kořenovém `AGENTS.md` tato etapa zachovává tříhodnotové Core schéma; žádné mapování návrhů pilotního katalogu nebylo provedeno. Před migrací těchto záznamů je nutné rozhodnout a aktualizovat architekturu i datové kontrakty jako samostatnou změnu. Soubory `reference/` zůstaly nedotčené.

## Ověření etapy

Automatizovaný smoke test v `web/scripts/content-smoke.mjs` kontroluje místní návrhy, přehledy, čtyři detailní stránky, počty otázek, tabulky obsahu, jedinečné ID, klávesové ovládání rozbalovacích odpovědí, 320/390/768/1100/1440 CSS px a absenci externích požadavků. Při zadání URL produkčního preview navíc ověřuje prázdné přehledy a 404 pro návrhové detaily. Kontroluje také, že `dist` neobsahuje názvy návrhů, otázku hardwarového kvízu, jeho klíč ani draft detail soubory.

Snímky při posledním průchodu jsou v `docs/screenshots/etapa-3/` pro všechny čtyři položky při 390 a 1440 px. Prohlédl jsem výstupy RGB, hardwarového kvízu, Python návodu a hesel; první průchod odhalil nevhodnou barvu disclosure v tmavém panelu a nízký kontrast stavové poznámky, které byly opraveny.

Rozhraní kvízu, interaktivní laboratorní úlohy, RGB mixer/hra, Bitový expres, search index, stránka her a publikační pipeline nejsou součástí etapy 3. Firefox, Safari, fyzické zařízení, čtečka obrazovky a úplný audit WCAG 2.2 AA zde ověřeny nebyly.
