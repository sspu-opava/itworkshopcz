# Stav implementace
Výchozí stav: předávací podklady sestaveny, implementace Astro zahájena. Žádné cloudové prostředky nebyly založeny.

| Etapa | Stav | Důkazy / poznámka |
|---|---|---|
| 0 | DONE | `docs/INVENTORY.md`; 217/217 registrovaných SVG ověřeno proti SHA-256, validní XML; 4 HTML prototypy a jejich 7 screenshotů přítomno. Git checkout v prostředí chybí. |
| 1 | DONE | Astro SSG skeleton v `web/`; `npm ci`, strict TypeScript check a build prošly. Edge test prošel pro klávesnici, 404 a 320/390/768/1440 px; screenshoty v `docs/screenshots/etapa-1/`. |
| 2 | DONE | 38 vzorů v mapě, 26 implementováno / 11 demonstračních / 1 odložen; živý katalog pouze v `astro dev`; viz `docs/COMPONENTS.md` a `docs/screenshots/etapa-2/`. |
| 3 | TODO | Obsah |
| 4 | TODO | Interakce |
| 5 | TODO | Publikační pipeline |
| 6 | TODO | Release candidate |

## Rozhodnutí a otevřené otázky
- Doména a Discord: neznámé, neblokují vývoj.
- Volba A/B: pracovní aliasy; finální schválení později.
- Licence/původ multimédií: prověřit před veřejnou publikací.
- Git metadata nejsou v dostupném pracovním adresáři ani rodiči; nelze předložit skutečný `git diff` ani potvrdit čistý checkout.
- Cloudflare účet, R2, CI secrets: až po schválení; žádná taková integrace v etapě 1.

## Dokončení etap 0–1

- Inventura a SHA-256: viz `docs/INVENTORY.md`; zdrojová složka `reference/` nebyla změněna.
- `web/` je statický Astro `7.4.13` projekt, TypeScript strict, lockfile a lokální příkazy. Používá pouze místní CSS a původní registrované SVG.
- Záhlaví, české kotvové menu, úvodní stránka a vlastní 404. Kategorie jsou přehledové textové bloky bez odkazů na neexistující obsah.
- `npm ci` — PASS, 271 balíčků.
- `npm run check` — PASS, tokeny a SVG odpovídají zdrojům; Astro hlásí 0 errors, 0 warnings, 0 hints.
- `npm run build` — PASS, staticky vygenerováno `/` a `/404.html` do `web/dist/`.
- `npm run test:visual` proti lokálnímu Astro preview — PASS: skip link přes Tab/Enter; 404 vrací status 404 a vlastní stránku; bez JavaScriptových chyb, neočekávaných HTTP chyb nebo externích požadavků; bez vodorovného přetečení při 320, 390, 768 a 1440 CSS px.
- Při instalaci byl vyřešen peer konflikt TypeScriptu 7 s `@astrojs/check` (zvolena kompatibilní TS 6). Dva první pokusy `npm ci` narazily na přechodný Windows `EBUSY` při úklidu; následný čistý `npm ci` prošel.
- První průchody vizuálního skriptu odhalily nepřesné testovací selektory a očekávané hlášení pro HTTP 404; testy byly zpřesněny, finální běh výše prošel.
- Snímky finálního statického buildu: `docs/screenshots/etapa-1/homepage-{320,390,768,1440}.png`.
- Node.js `v26.12.1` (LTS), npm `12.0.2`; verze balíčků a kompatibilita jsou uvedeny v `docs/INVENTORY.md`.
- Zůstává neověřeno: Firefox/Safari, fyzické mobilní zařízení, čtečka obrazovky a úplný audit WCAG 2.2 AA. Nejde o tvrzení o shodě.
- Etapa 2 navazuje na uživatelem schválené pokračování; etapa 3 čeká na samostatné zadání.

## Dokončení etapy 2

- Migrovány opakovatelné Astro komponenty pro značku, navigaci, článek, výukové bloky, média, formuláře a rozložení; připraveny kvízový, laboratorní a herní shell bez runtime logiky etapy 4.
- `web/src/data/component-map.json` mapuje všech 38 vzorů a jejich stavy. `npm run components:check` porovnává kontrakty s referencí, ověřuje cesty k souborům a 199 ikon proti registru.
- `CodeBlock` používá `pre/code`, bezpečné tokenové zvýraznění Pythonu, kopíruje jen obsah kódu a má fallback s výběrem textu. Katalog ověřil dvě samostatné instance i kopírovaný kód bez čísel řádků.
- Dev katalog a vývojový SVG endpoint se vkládají integračním hookem pouze pro příkaz `dev`; ikony se vydávají pouze z registru a kontrolují přes SHA-256. SVG ke stažení odpovídá originálu bajt po bajtu. `reference/` nebyla změněna.
- `npm run components:generate` — PASS; 38 komponent a 199 ikon vygenerováno.
- `npm run check` — PASS; tokeny a assety odpovídají zdrojům, katalogová mapa odpovídá kontraktům, Astro hlásí 0 errors, 0 warnings, 0 hints.
- `npm run build` — PASS; staticky sestaveny `/` a `/404.html`. Výpis `dist/` neobsahuje katalog ani vývojový endpoint. Preview vrací 404 pro `/design-system/` i `/__design-system/assets/...`.
- `npm run test:catalog` v Microsoft Edge — PASS: klávesový skip link a disclosure, textové a stavové filtry, přepínání tématu, živá akce tlačítka, dvě instance CodeBlock, zvýraznění kódu, unikátní kotvy komponent, stažení/hash ikony, zamítnutí neregistrované cesty, bez externích požadavků a přetečení na 320/390/768/1440 px.
- `npm run test:visual` proti `astro preview` — PASS pro homepage, klávesnici, vlastní 404 a šířky 320/390/768/1440 px; bez JavaScriptových chyb, nechtěných HTTP chyb a externích požadavků.
- Snímky katalogu: `docs/screenshots/etapa-2/catalog-1440.png` a `catalog-390.png`. Oba byly vizuálně zkontrolovány.
- První kontrolní průchody našly dosud nesynchronizovanou kopii nových SVG, chybně pojmenovaný HTML atribut titulků a odlišné konce řádků clipboardu na Windows; opravy jsou zahrnuty a výše uvedené závěrečné běhy prošly.
- Omezení zůstávají: zvýraznění kódu pokrývá Python; interakce kvízů, laboratoří a hry patří do etapy 4; AppPreview čeká na autentický screenshot. Firefox/Safari, fyzický mobil, čtečka obrazovky a úplný audit WCAG 2.2 AA nebyly ověřeny.
- Git metadata nejsou v pracovním adresáři dostupná, proto není možné vytvořit skutečný diff ani potvrdit čistý checkout. Doporučený commit po kontrole: `feat: migrate design system components`.
