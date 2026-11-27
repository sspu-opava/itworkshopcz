# Inventura ITWORKSHOP Core

Inventura zahájená 27. 11. 2026 podle předávacího balíku v kořeni projektu. Soubory v `reference/` zůstaly beze změny.

## Stav prostředí

- Pracovní adresář: `E:\astra\itworkshopcz`.
- Adresář ani jeho rodič nejsou dostupným Git checkoutem. `git status --short --branch` končí chybou `fatal: not a git repository`; nešlo proto zjistit index, větev ani existující změny. Při práci nebyly provedeny žádné příkazy Git, které by soubory měnily.
- Node.js `v26.12.1`, npm `12.0.2`; podle [plánu vydávání Node.js](https://nodejs.org/en/about/previous-releases) je řada 26 ve stavu LTS.
- Microsoft Edge i Google Chrome jsou v prostředí dostupné. Python launcher je přítomen, ale Python runtime není instalován; referenční `test.py` proto není přenositelným testem webu.
- Projekt před zahájením neměl `web/`, `package.json` ani lockfile. Balíčky byly nainstalovány z npm registru po síťovém povolení; následné `npm ci` z lockfilu proběhlo úspěšně.

## Zdrojové podklady

| Balík | Rozsah zjištěný na disku | Poznámka |
|---|---:|---|
| `reference/itworkshop-agenti/` | 255 souborů | Kanonické grafické zdroje, registr a pracovní tokeny. |
| `reference/itworkshop-agenti/references/` | 4 HTML + 7 PNG | Python návod, hardware kvíz, bezpečná hesla a RGB; každý HTML prototyp má screenshot, další snímky zachycují mobilní a výsledkový stav. |
| `reference/catalog-v1/` | 283 souborů | Samostatný archivní katalog 1.0 a zdroje. |
| `reference/catalog-v1/src/snippets/` | 38 HTML ukázek | Ukázky a kontrakty, nikoli hotové Astro komponenty. |
| `reference/catalog-v1/preview/` | 5 PNG | Skutečné náhledy katalogu, včetně mobilního a tmavého. |

Všech 38 názvů ukázek je zachováno v `reference/catalog-v1/src/snippets/`. Jejich další mapování má vycházet z kontraktů v `docs/ARCHITECTURE.md` a katalogové dokumentace; etapa 1 z nich zatím nic nemigruje.

Čtyři hlavní prototypy a snímky:

| HTML prototyp | Dostupné snímky |
|---|---|
| `itworkshop-python-navod.html` | `itworkshop-python-navod.png` |
| `itworkshop-kviz-hardware.html` | `itworkshop-kviz-hardware.png`, `itworkshop-kviz-mobil.png`, `itworkshop-kviz-vysledek.png` |
| `itworkshop-nebezpecna-hesla.html` | `itworkshop-nebezpecna-hesla.png` |
| `itworkshop-rgb-jak-namichat-barvy.html` | `itworkshop-rgb-jak-namichat-barvy.png`, `itworkshop-rgb-mobil.png` |

Katalogová smlouva 1.0 v `COMPONENTS.md` a `components.json` mapuje vzory do Astro takto:

| Rodina | Katalogové vzory | Cíl |
|---|---|---|
| Tokeny a vývojářský přehled | `ColorTokens`, `Typography`, `Spacing` | Jeden zdroj tokenů zůstane v JSON; živý katalog a filtry patří do neveřejné vývojářské části etapy 2. |
| Identita a kostra stránky | `Logo`, `ArticleHeader`, `Breadcrumb`, `SectionHeading`, `SectionDivider` | Značka, layout a typované publikační bloky v etapě 2. |
| Publikační a vysvětlující bloky | `BulletList`, `FigureBlock`, `TipBlock`, `QuestionBlock`, `ReflectionBlock`, `ExplanationBlock`, `WarningBlock`, `QuoteBlock`, `ComparisonBlock`, `StepList`, `LinkBlock`, `DownloadBlock`, `VideoBlock`, `AudioBlock`, `CodeBlock`, `TerminalBlock`, `AppPreview` | Astro komponenty podle sémantických kontraktů; média pouze se skutečným zdrojem, screenshot a kód jako samostatná data. |
| Nativní ovládací prvky | `Button`, `InputField`, `SelectField`, `Disclosure` | Přístupné Astro/HTML komponenty; `<details>/<summary>` zůstává použitelný bez JS. |
| Kvízové typy | `SingleChoice`, `MultiChoice`, `TrueFalse`, `ShortAnswer`, `MatchingQuestion` | Komponentové rozhraní v etapě 2, izolovaný datový runtime až v etapě 4. |
| Laboratoř a hra | `ExperimentBlock`, `ColorMixer`, `CalculationBlock`, `GameShell` | Vizuální shell v etapě 2; interakce v etapě 4. RGB a výpočty budou oddělené moduly, hra nepřebírá globální stav katalogu. |

Počty podle tabulky: 3 + 5 + 17 + 4 + 5 + 4 = 38 vzorů.

## Integrita a omezení SVG

Proti `reference/itworkshop-agenti/design-system/spec/asset-registry.json` bylo ověřeno všech 217 registrovaných SVG:

- 217/217 souborů existuje a SHA-256 odpovídá registru.
- 217/217 souborů se načte jako XML.
- Nebyly nalezeny duplicitní SVG `id`, skripty, obsluhy událostí, externí/datové reference ani vložené rastry.
- Zdroj logotypu `assets/logo-itworkshop.svg`: viewBox `227 498 1203 146`, SHA-256 `db4a504580d749b1983a3c190c16f36022f82ea11d628607410e7b420ad968c8`.
- Otazník `assets/education/ikony/otazka.svg` (registr jej označuje jako schválený koncept v3.2): viewBox `-72 -64 144 128`, SHA-256 `c90198961ca6b48016018951a2f94c869eb59ee0550e86c81ea87ae229d7d099`.

Licence/provenience médií není u všech položek nezávisle doložena. Pro základ webu jsou použity pouze původní SVG z tohoto registru; koncepční fotografie ani katalogové rastry se na homepage nekopírují. Pracovní aliasy A/B zůstávají neschválené.

## Katalog a plán migrace

`reference/catalog-v1/src/README.md` potvrzuje, že katalog je samostatný HTML/CSS/JS demonstrační artefakt. Jeho `catalog.js` používá globální selektory nad `document`, delegované listenery, jediný stav hry (`stage`) a jediný limit výpisu (`limit`); není to bezpečný víceinstanční runtime pro samostatné stránky. Část snippetů obsahuje `data:image` kvůli offline katalogu. CSS katalogu i referenčních stránek obsahuje globální styly `html`/`body` a společné aliasy tokenů. Katalogový `COMPONENTS.md` výslovně označuje některé obrázky za generované; `VideoBlock` je prázdný stav, zatímco `AudioBlock` je syntetický tón. Tyto ukázky proto nelze bez kontroly převzít jako produkční média. Proto:

1. HTML ukázky zůstanou v `reference/` jako neměnné zdroje.
2. Tokeny webu se generují z kanonického `tokens.json`; CSS se ručně neduplikuje.
3. Potřebná SVG se synchronizují podle registru a před kopírováním i po něm kontrolují SHA-256.
4. Skutečné Astro komponenty se budou migrovat podle katalogových kontraktů v etapě 2; obsah a interakce až v etapách 3–4.

## Etapa 1

V `web/` vzniká statický Astro skeleton s TypeScript strict, bez serverového adaptéru a runtime aplikace. Pracovní balíčky jsou Astro `7.4.13`, `@astrojs/check` `0.9.12`, TypeScript `6.0.3` a Playwright `1.65.1` pro lokální test rozložení a pořízení screenshotů přes již instalovaný Edge. npm ověřil, že `@astrojs/check` `0.9.12` deklaruje peer podporu TypeScriptu `^5 || ^6`, nikoli nejnovější řady 7; proto byla zvolena poslední kompatibilní šestková verze. Astro TypeScript kontrola potřebuje zvláštní příkaz; `astro check` proto patří do `check` i `build` ([Astro TypeScript docs](https://docs.astro.build/en/guides/typescript/)). Astro 7.4 aktuálně vyžaduje Node `22.23.4` nebo vyšší ([instalace Astro](https://docs.astro.build/en/install-and-setup/)); nainstalovaná řada Node 26 tento práh splňuje.

Ověření etapy 1: `npm ci` dokončilo čistou instalaci 271 balíčků; `npm run check` — 0 chyb, 0 varování a 0 upozornění; `npm run build` — 2 statické stránky (`/`, `/404.html`). Playwright s Edge ověřil klávesnicový skip link, kotvy, 404, žádné JavaScriptové chyby ani neočekávané HTTP chyby či externí požadavky. Horizontální přetečení nebylo při 320, 390, 768 ani 1440 CSS px zjištěno. Finální snímky jsou v `docs/screenshots/etapa-1/`.

Homepage nabídne jen textový přehled čtyř formátů a kotvy na skutečné sekce stránky. Neodkazuje na dosud neexistující seznamy, články, Discord ani externí služby. 404 poskytne funkční návrat na úvod. Metadata neobsahují vymyšlenou doménu ani canonical URL.

## Git stav při etapě 3

Při etapě 3 se `git status --short` podařilo spustit. Pracovní strom obsahoval změnu `reference/itworkshop-agenti/README.md` a novou složku `reference/itworkshop-agenti/curriculum-architect/` ještě před doplněním obsahových změn. Zůstaly zachované a nebyly upravovány. Starší poznámky výše popisují stav v okamžiku inventury; nejsou tvrzením o dnešním checkoutu.
