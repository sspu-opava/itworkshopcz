# Design system — komponenty etapy 2

Základní implementace je ve `web/src/components/`; všechny prvky jsou Astro komponenty s lokálním CSS. Katalog na `/design-system/` se vkládá integračním hookem pouze při `astro dev`. V produkčním statickém buildu není stránka, ani vývojový endpoint pro SVG.

## Mapa migrace

Strojově čitelná mapa má 38 z 38 referenčních vzorů: 26 implementovaných, 11 demonstračních a 1 odložený. Úplné popisy, kontrakty, cesty k implementaci a důvody jsou v [`web/src/data/component-map.json`](../web/src/data/component-map.json); ikony pro katalog jsou evidovány v [`web/src/data/icon-map.json`](../web/src/data/icon-map.json).

- **Implementováno (26):** Logo, ArticleHeader, Breadcrumb, SectionHeading, BulletList, SectionDivider, FigureBlock, TipBlock, QuestionBlock, ReflectionBlock, ExplanationBlock, WarningBlock, ExperimentBlock, QuoteBlock, ComparisonBlock, StepList, CodeBlock, TerminalBlock, LinkBlock, DownloadBlock, AudioBlock, VideoBlock, Button, InputField, SelectField, Disclosure.
- **Demonstrace (11):** ColorTokens, Typography, Spacing, SingleChoice, MultiChoice, TrueFalse, ShortAnswer, MatchingQuestion, ColorMixer, CalculationBlock, GameShell. Kvízové vyhodnocení, laboratorní logika a herní ovládání jsou pro etapu 4.
- **Odloženo (1):** AppPreview. Je připraven bezpečný prázdný stav; ukázka čeká na screenshot skutečně spuštěné aplikace.

## Použití

```astro
---
import ArticleHeader from "../components/content/ArticleHeader.astro";
import Question from "../components/content/Question.astro";
import CodeBlock from "../components/content/CodeBlock.astro";
import InputField from "../components/ui/InputField.astro";
---

<ArticleHeader title="Jak fungují bity?" lead="Krátký úvod do tématu." />
<Question title="Otázka k zamyšlení">Kde se s bity setkáváš?</Question>
<CodeBlock language="Python" filename="priklad.py" code={'print("Ahoj")'} />
<InputField id="nazev-pokusu" label="Název pokusu" required minLength={3} />
```

Textové props a sloty Astro escapuje jako text; nepředávej do komponent neověřený HTML řetězec. Každé `InputField` a `SelectField` vyžaduje jedinečné `id`, které spojuje nativní pole se štítkem. Ostatní komponenty nevytvářejí identifikátory pro komunikaci mezi instancemi. Výukové panely mají samostatné komponenty a odpovídající původní ikony.

## Chování a omezení

- `CodeBlock` zobrazuje sémantické `pre/code`, v Pythonu bezpečně zvýrazňuje textové tokeny a kopíruje obsah elementu `code` bez čísel řádků. Při omezeném clipboard API vybere kód pro ruční zkopírování. Jiným jazykům zatím ponechá prostý text.
- `Audio` a `Video` zobrazí nativní ovládání pouze při předaném skutečném zdroji. Bez něj ukážou textový prázdný stav. Video přijímá cestu k titulkové stopě. AppPreview potřebuje skutečný screenshot a alternativní text.
- `Terminal` pouze vykreslí příkaz a volitelný očekávaný výstup; nic nespouští. `Link` neembeduje externí obsah. `Download` nabízí přímý soubor.
- Kvízové příklady jsou v katalogu statické a vypnuté; jejich vyhodnocení a reset se implementují až v etapě 4. `LabShell` a `GameShell` připravují vizuální rámec bez falešných ovládacích prvků.
- Ikonový katalog zobrazuje 199 registrovaných prvků. SVG se z reference nenačítají do produkčního `public/`; při vývojovém GET se ověří registr i SHA-256. Stahování vrací zdrojové bajty bez optimalizace. A/B zůstává pracovní variantou.
- Součástí migrace není definitivní schválení ikon, úplný audit přístupnosti, syntax highlighting pro další jazyky ani funkčnost etapy 4. Cílem přístupnosti zůstává WCAG 2.2 AA bez tvrzení o úplné shodě.

## Kontroly

- `npm run components:generate` — znovu vytvoří mapu komponent z referenčních kontraktů a ikony ze zdrojového registru.
- `npm run components:check` — ověří 38 ID, stav každé komponenty, soulad popisu s referencí, existenci cest a 199 jedinečných registrovaných ikon.
- `npm run test:catalog` — při běžícím `astro dev` ověří vyhledávání a filtry, režim zobrazení, více instancí CodeBlock, přesnost stahovaného SVG, ID, chyby prohlížeče, lokální požadavky a viewporty.
