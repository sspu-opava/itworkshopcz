# Dodatek pro Codex – kurikulární vrstva Core 1.0
Pracovní revize po přijetí pěti úrovní a názvů vzdělávacích prostorů. Tento dokument předej Codexu jako samostatné zadání; není automatickou změnou stávajícího repozitáře. Nezasahuj do již zahájené etapy bez kontroly stavu a souhlasu. Původní reference neměň.

## Rozpor se stávající specifikací
`docs/ARCHITECTURE.md` v původním Core 1.0 stanovuje `level: beginner/intermediate/advanced`. Nová koncepce požaduje integer 1–5 (Začátečníci, Středníci, Znalci, Pokročilí, Experti). Před etapou 3 aktualizuj dokumentaci, schémata a testy. Jestli již existují záznamy, inventarizuj je a kalibruj ručně podle čtyř os; orientačně beginner 1–2, intermediate 2–3, advanced 4–5, nikoli automatické jednoznačné mapování. Zachovej ID a URL. Nezměněné nevyřešené záznamy nepovažuj za migrované.

## Navržený kontrakt
- Plánovací `curriculum.json` drž mimo veřejný build a odděleně od publikovaných Content Collections. Do repozitáře např. `curriculum/` (JSON, schema, validátor, dokumentace); šestého agenta lze přidat do `agents/` nebo mezi nové podklady s evidencí. Přizpůsob skutečné struktuře, nepřepisuj neměnné reference.
- Produkční materiál: globální `id`, `slug` či existující routovací mechanismus, `title`, `description`, `category`, `relatedCategories`, `level` integer 1–5, `type`, `space`, `durationMinutes`, `tags`, `objectives`, `skills`, `prerequisites`, `next`, `related`, `pathways`, `status` draft/published. Zachovej stávající další pole hero, data a licenční evidenci. `planningStatus` neznamená `status`. Jednotný zdroj taxonomie, odvoď labely. Pokud obsah používá vlastní ID, použij explicitní mapu `contentRef`, validuj odkaz proti reálným datům. `contentRef` v pilotu není vyplněn.
- Typ je formát, prostor je publikační štítek; nevyžaduj automaticky nové routy pro všechny prostory. Na produkční stránce zobraz pouze odkazy na skutečně publikované materiály. Neindexuj plánované uzly ani drafty; zachovej stabilní adresy. Graf lze sestavit offline při buildu. Žádný účet či databáze.
- Doplnit `DifficultyRating` se sémantickým textem „Obtížnost n z 5 – název“, původní modul hvězdiček teprve připraví a schválí Design System. Do té doby přístupné neutrální textové zobrazení. `SpaceLabel`, `PrerequisiteLinks`, `NextSteps`, `RelatedTopics`, `PathwayOverview` jsou návrhy komponent, ne existující kontrakty.
- Kvízomat a Labyrint jsou budoucí rozšíření. První vydání Core zachovává dosavadní čtyři materiály a bitovou hru; nezvětšuj automaticky rozsah implementace.

## Akceptace dodatku
Ověřit validaci 1–5 (odmítnout 0, 6, řetězce), globální ID, taxonomy enumy, odkazy a acykličnost prerequisites. Ověřit publikované/draft/plánované uzly, filtr tématu/úrovně/prostoru, přístupnost stupnice, skutečná kliknutelná pokračování a prázdné stavy. Zachovat původní obsah, funkčnost i zákaz sledování. Zapsat změny do PROGRESS.md a navrhnout samostatný commit; neprovádět push/deploy bez souhlasu.

Pilotní katalog je pracovní podklad pro plánování, není povinné jej celý implementovat v Core 1.0. RVP nebyl ověřen. Úpravu Core proveď v samostatném schváleném úkolu po inventuře stavu.
