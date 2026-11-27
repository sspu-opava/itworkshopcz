# ITWORKSHOP Core 1.0

Otevřený český vzdělávací web o digitálním světě. Aktuální implementace je statický Astro základ v `web/`; zdrojové prototypy a grafické podklady zůstávají v `reference/` a nejsou součástí webového buildu.

## Spuštění ve Windows

Požadavek: Node.js `22.23.4` nebo novější (doporučena podporovaná LTS řada) a npm. V adresáři projektu:

```powershell
cd web
npm ci
npm run dev
```

Při běžícím vývojovém serveru je živý katalog dostupný na `http://localhost:4321/design-system/`. Katalog se vkládá pouze do `astro dev`; produkční `dist/` obsahuje pouze publikované stránky. Prohlížeč ikon servíruje SVG z původního registru jen během vývoje a ověřuje jejich SHA-256.

Kontrola a produkční statický build:

```powershell
npm run check
npm run build
npm run preview
```

Obsah je ve verzovaných kolekcích `web/src/content/{articles,tutorials,quizzes,games}/`. Pro články a návody použij `.mdx`; pro kvízy a hry JSON se schématy v `web/src/lib/content-schemas.ts`. Nový materiál ponech jako `status: "draft"`, dokud ho člověk nezkontroluje. `publishedAt` vyplň pouze pro doložené datum. Místní `astro dev` zobrazí návrhy včetně jejich seznamů; produkční build je vynechá z HTML i z rout. Značka `noindex` není řízení přístupu.

Kontrola obsahových stránek a screenshoty vyžadují běžící `npm run dev` na portu 4321. V druhém PowerShellu:

```powershell
cd web
npm run test:content
```

Příkaz zkontroluje návrhy, klávesnici, odkazy v obsahu, mobilní šířky a uloží snímky do `docs/screenshots/etapa-3/`. Pro porovnání statického preview nejprve sestav web a spusť preview na portu 4322:

```powershell
npm run build
npm run preview -- --host 127.0.0.1 --port 4322
```

V dalším PowerShellu při běžícím dev serveru a preview:

```powershell
cd web
$env:ITW_CONTENT_PROD_URL = "http://127.0.0.1:4322"
npm run test:content
```

Kontrola mobilního a desktopového rozložení spolu se screenshoty vyžaduje spuštěný dev server v jednom PowerShellu. V druhém spusť:

```powershell
cd web
npm run test:visual
```

Pro vývojářský katalog spusť ve druhém terminálu `npm run test:catalog`. Test ověřuje filtry, přepnutí tématu, dvě instance kopírování kódu, původní SVG download a responzivní rozložení. Snímky ukládá do `docs/screenshots/etapa-2/`. Skripty používají nainstalovaný Microsoft Edge a šířky 320, 390, 768 a 1440 CSS px. Mapu 38 vzorů a metadata ikon lze obnovit příkazem `npm run components:generate`; `npm run check` ověřuje jejich soulad s referenčními kontrakty a registry.

TypeScript se kontroluje přes `astro check`; produkční build je statický a nevytváří serverový runtime. Tokeny se generují z kanonického JSON v `reference/itworkshop-agenti/design-system/spec/tokens.json`, potřebná SVG se před buildem synchronizují a ověřují podle registru.

Balíčky: Astro (SSG), `@astrojs/check` a TypeScript (kontrola zdrojů), Playwright (lokální kontrola viewportů, katalogu a snímky). TypeScript je v řadě 6, kterou aktuální `@astrojs/check` podporuje. Nejsou přidány runtime knihovny, vzdálené fonty, CDN skripty ani cloudové služby.

Přehled veřejně použitelných props, stavů a omezení komponent je v [`docs/COMPONENTS.md`](docs/COMPONENTS.md); strojově čitelná mapa zůstává v `web/src/data/component-map.json`.

Pracuj po etapách podle `docs/IMPLEMENTATION.md`. Před další etapou zkontroluj dokumentaci, diff, příkazy a screenshoty. Nevkládej přístupové údaje do Gitu.

## Referenční podklady
- `reference/itworkshop-agenti/`: balík Agents 1.3, pět původních definic, originální grafické zdroje, registr, tokeny a čtyři HTML prototypy.
- `reference/catalog-v1/`: nezměněný živý katalog 1.0, 38 kontraktů, CSS, JS, testy, ukázky, vlastní kopie zdrojů.
- `reference/cloudflare-studentsky-projekt.md`: inspirace, nikoli závazný návrh.
- `AGENTS.md`: trvalá pravidla pro kořen repozitáře.
- `docs/IMPLEMENTATION.md`: etapy a kritéria přijetí.
- `docs/ARCHITECTURE.md`: rozhodnutí a datové kontrakty.
- `docs/ACCEPTANCE.md`: testovací a předávací checklist.
- `docs/PROGRESS.md`: pracovní stav, který Codex průběžně aktualizuje.

Zdroje v reference/ jsou archivní, nepublikovat je celé na web. Kanonický zdroj SVG a tokenů je `reference/itworkshop-agenti/`; druhá kopie je pouze součást historického katalogu. Veřejné obrázky před publikací prověřit, některé jsou generované nebo koncepční. Nejsou zde žádné skutečné Cloudflare účty, klíče ani nasazená služba.
