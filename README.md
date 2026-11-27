# ITWORKSHOP Core 1.0

Otevřený český vzdělávací web o digitálním světě. Aktuální implementace je statický Astro základ v `web/`; zdrojové prototypy a grafické podklady zůstávají v `reference/` a nejsou součástí webového buildu.

## Spuštění ve Windows

Požadavek: Node.js `22.23.4` nebo novější (doporučena podporovaná LTS řada) a npm. V adresáři projektu:

```powershell
cd web
npm ci
npm run dev
```

Kontrola a produkční statický build:

```powershell
npm run check
npm run build
npm run preview
```

Kontrola mobilního a desktopového rozložení spolu se screenshoty vyžaduje spuštěný dev server v jednom PowerShellu. V druhém spusť:

```powershell
cd web
npm run test:visual
```

Skript používá nainstalovaný Microsoft Edge, ověřuje šířky 320, 390, 768 a 1440 CSS px a ukládá snímky do `docs/screenshots/etapa-1/`. TypeScript se kontroluje přes `astro check`; build je statický a nevytváří serverový runtime. Tokeny se generují z kanonického JSON v `reference/itworkshop-agenti/design-system/spec/tokens.json`, potřebná SVG se před buildem synchronizují a ověřují podle registru.

Balíčky v etapě 1: Astro (SSG), `@astrojs/check` a TypeScript (kontrola zdrojů), Playwright (lokální kontrola viewportů a snímky). TypeScript je v řadě 6, kterou aktuální `@astrojs/check` podporuje. Nejsou přidány runtime knihovny, vzdálené fonty, CDN skripty ani cloudové služby.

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
