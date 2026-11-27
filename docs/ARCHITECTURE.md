# Architektura Core 1.0
## Rozsah a rozhodnutí
Static First. Serverless When Needed. Git je jediný zdroj pravdy pro text, kvízová data a komponenty. Cloudflare poskytuje statické build výstupy; R2 později velká veřejná média. Dynamické API, D1, KV, Durable Objects, autentizace, CMS a AI API jsou mimo rozsah. Žádná produkční závislost na R2 v první lokální verzi. Vlastní CSS místo Tailwind, žádný SPA framework.

## Navrhované rozložení
```
AGENTS.md
CODEX-START.md
docs/
reference/                 # neměnné podklady, mimo dist
web/
  package.json
  package-lock.json
  astro.config.mjs
  wrangler.jsonc
  src/
    content.config.ts
    content/{articles,tutorials,quizzes,games}/
    components/{brand,layout,content,education,quiz,lab,game,ui}/
    layouts/
    pages/
    lib/
    styles/
    scripts/
  public/assets/          # pouze potřebná publikovaná média a SVG
  tests/
.github/workflows/
```
Katalog zdrojů v reference má vlastní AGENTS.md; čti je dle úkolu, ne přesunem jejich instrukcí do produkčního stromu. Registr aliasů z kanonického balíku je relativní vůči reference/itworkshop-agenti/. Kopírování potřebných SVG do public má být deterministické a ověřitelné proti SHA-256. Odvozenou tmavou variantu eviduj, originál neměň. Jeden zdroj tokenů a jeho odvozené CSS, bez ručně divergujících kopií.

## Informační architektura (pracovní návrh)
`/` úvodní stránka, `/materialy/` seznam článků, `/navody/`, `/kvizy/`, `/hry/`, `/hledat/`, `/o-projektu/`, `/design-system/` vývojářský katalog (neindexovat, případně mimo veřejný build); detail pod příslušnou sekcí. Česká navigace; 404, breadcrumb, přehled témat a filtry; žádné prázdné kategorie prezentované jako hotový obsah. Stabilní slug bez diakritiky. Metadata title, description, canonical až při známé site URL; sitemap a robots podle prostředí. Náhledové prostředí neindexovat, noindex není autentizace.

## Obsahové kontrakty (v1, pracovní)
Astro build-time Content Collections, `glob()` a schémata v `src/content.config.ts` dle zvolené verze Astro. Společné údaje: `title`, `description`, `slug` (nebo odvozené id), `category`, `tags` (pole), `level` (beginner/intermediate/advanced), `durationMinutes` (kladné celé číslo), `status` (draft/published), volitelné `hero` (asset reference + alt), `publishedAt` (jen doložené datum), `updatedAt`, `related` (stabilní identifikátory). Identifikátory v rámci typu unikátní, validuj i odkazy a duplicitní slug. Draft nesmí do produkčního HTML, indexu ani sitemap. MDX je důvěryhodný autorský kód, ne import z veřejného formuláře.
- Články a návody: MD/MDX, skutečné komponenty vložené do výkladu. Výukový text česky. Převzít věcně obsah prototypů, ne pouze screenshot.
- Kvíz: JSON s `schemaVersion: 1`, společnými metadaty a `questions` (unikátní id, typ, zadání, points, explanation, volitelná hint). Typy single (options[id,label], correctId), multiple (options, correctIds), boolean (correct: boolean), short (acceptedAnswers, normalizační pravidla), matching (pairs[id,left,right]), image (obrázek s alt/alternativní rovnocenná úloha + odpověď). Obrazová úloha může být variantou single s obrázkem. Validuj klíče, neprázdnost, unikátnost a bodování. Výchozí celá správná otázka za 1 bod, přiřazování může mít dílčí body pouze explicitně zdokumentované; procenta z dosažitelných bodů. Nápověda nesnižuje body, pokud není výslovně uvedeno. Bez nechtěného prozrazení před vyhodnocením. Data v klientu jsou veřejná, nejde o bezpečné zkoušení.
- Hry: JSON metadata a povolený typ hry, logika jako samostatný důvěryhodný TS modul. Neukládat libovolný spustitelný JS do JSON. Bitový expres: základní hratelná ukázka dle katalogu, minimálně 4 cíle, všechny hodnoty 0–15 ověřit jednotkovým testem, reset, žádný časový tlak. Plná tříúrovňová hra je následný úkol.
- Média: lokální asset reference jako výchozí. R2 manifest s klíčem, MIME, rozměry/velikostí dle typu, alt, původem a licenčním statusem, případně kontrolním součtem. Žádná smyšlená licence. Verze souborů pomocí neměnných klíčů. Nahrávání jen explicitním administrátorským příkazem, dry-run a omezenými credentials. SVG z nedůvěryhodných zdrojů neposkytovat jako aktivní dokument na hlavním originu. R2 custom domain až po skutečném schválení, veřejná pouze schválená média, CORS dle potřeb fetch/canvas.

## Cloudflare
Statický Astro build (`output: 'static'`), Pagefind po buildu, výsledný `web/dist`. Žádný SSR adapter. Pracovní konfigurace `web/wrangler.jsonc`:
```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "itworkshop-core-dev",
  "compatibility_date": "2026-11-27",
  "assets": { "directory": "./dist", "not_found_handling": "404-page" }
}
```
Ověřit schéma s instalovaným Wranglerem; jméno je návrh, datum je výchozí a nemá se bezdůvodně posouvat. Nepoužívat `main` pro čistě statické soubory, nepoužívat SPA fallback. Produkční jméno/doménu rozhodne uživatel. Oddělené deploy cíle a případné R2 buckety pro dev/prod. Preview není zabezpečené jen díky noindex. Připrav CI a manuální workflow, cloudové připojení až po souhlasu. Zálohy: Git a nezávislý export R2; nespoléhat na cache jako zálohu. Cloudflare logování a nastavení služby prověřit před tvrzením o ochraně soukromí.

## Dokumentace ověřená při přípravě zadání
- https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/
- https://developers.cloudflare.com/workers/static-assets/binding/
- https://developers.cloudflare.com/workers/wrangler/configuration/
- https://docs.astro.build/en/guides/content-collections/
- https://pagefind.app/docs/
- https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex
Při implementaci zkontrolovat kompatibilitu konkrétních verzí; toto není verifikovaný runtime build.
