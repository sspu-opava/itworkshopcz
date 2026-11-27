# ITWORKSHOP – velká obsahová mapa 0.2.0
Pracovní rozšíření pilotu 0.1.0, nikoli publikovaný obsah. 250 plánovaných témat (38 původních + 212 nových), 11 oblastí, 5 úrovní, 11 prostorů, 16 vzdělávacích cest.

## Jak použít
Otevři `itworkshop-mapa-poznani.html` v běžném prohlížeči. Soubor obsahuje všechna data, CSS, originální SVG logotyp a JS. Nepotřebuje server, účet ani síť. Matice vybírá oblast a úroveň; průzkumník nabízí vyhledávání bez diakritiky, kombinované filtry, detail tématu a proklik návazností; cesty zobrazují seřazené kroky a doporučené odbočky. Export stáhne totožná data JSON.

- `curriculum.json` – hlavní datový zdroj (schéma 1, verze katalogu 0.2.0).
- `curriculum.schema.json` – nezměněný kontrakt původního pilotu.
- `curriculum-pilot.json` – neměnný původní pilot pro porovnání.
- `OBSAHOVA-MAPA.md` – celý plán čitelný bez aplikace, včetně cílů a aktivit.
- `statistics.json` – skutečné počty, matice a validační poznámky.
- `skills-draft.json` – pracovní index kompetencí; dosud nejde o normalizovanou společnou taxonomii.
- `PRVNI-KOLEKCE.md` – doporučená první vlna tvorby.
- `topics.tsv`, `build.py`, `build_html.py`, `explorer.html.template`, `tokens.css`, `logo-itworkshop.svg` – reprodukovatelné zdroje.
- `validate.py`, `validation.log`, `test.py`, `TEST-REPORT.md` – ověření.
- `AGENT-ITW-Curriculum-Architect.md`, `ITW-CURRICULUM.md`, `CURRICULUM-INTEGRATION.md` – původní pokyny.

## Reprodukce
Python 3.10+, `pip install jsonschema playwright`. `python build.py`, `python validate.py`, `python build_html.py`. Testovací skript využívá `/usr/bin/chromium` (uprav cestu k prohlížeči podle OS, případně použij Playwright Chromium). `python test.py`.

## Předání Codexu
Přidej do neveřejné plánovací složky repozitáře, např. `curriculum/`, po inventuře aktuálního stavu. Zachovej referenční pilot a stávající ID i URL. `curriculum.json` je plánovací zdroj, ne Content Collection publikovaných materiálů. Nezveřejňuj automaticky plánované položky ani náhledy interního katalogu. Při tvorbě reálného materiálu vytvoř brief, ověř fakta a přístupnost, použij existující komponenty a propojuj pouze ověřené publikované uzly. Respektuj `CURRICULUM-INTEGRATION.md`, včetně ruční migrace starších slovních úrovní. Nezasahuj do probíhající implementační etapy bez schválení. Žádný backend, databáze, tracking či účty nejsou pro mapu potřebné.

## Změny a omezení
Původní záznamy zachovávají všechny původní hodnoty; pouze rozšiřujeme seznamy next, related, relatedCategories a pathways. Nové položky mají anotaci ve formě hlavního měřitelného cíle, jednu praktickou aktivitu, kritérium ověření a doporučené vazby. Časy jsou typové odhady, nikoli ověřená délka lekcí. Priorita foundation je široká základní kolekce, nikoli plán první veřejné verze. Čtyři samostatné kvízy jsou plánované materiály, další kvízové otázky budou vznikat jako doplněk jednotlivých témat. Samostatné prostory Knihovna, Studna nápadů, Tajemná krypta a Labyrint jsou zastoupené, ale menší; nabídku lze rozšířit. Hvězdičky jsou neutrální pracovní značky (definitivní SVG nebyly schváleny). Žádný RVP audit nebyl součástí tohoto úkolu. Všechny položky vyžadují obsahovou revizi před publikací; automatická validace neprokazuje úplnost kurikula ani správnost budoucích lekcí.
