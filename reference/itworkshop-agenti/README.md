# ITWORKSHOP – balík agentů 1.4

Šest samostatných instrukčních agentů se společnými grafickými zdroji. Nejedná se o nainstalované GPT ani běžící službu.

## Použití
- ChatGPT: přilož příslušný soubor AGENTS.md (nebo jeho pojmenovanou samostatnou kopii) a potřebné podklady z assets/ a references/. V zadání vyber agenta, téma a cílovou skupinu. Pro opakované použití ulož podklady do projektu; pro oddělené vlastní GPT vlož text agenta do jejich instrukcí a přidej podklady do znalostí, případně dokument zkrať do limitu rozhraní a celý ponech jako znalostní soubor. Pro generování a ověřování souborů je potřeba dostupné prostředí pro kód a případně prohlížeč. ZIP rozbal, pokud jej dané prostředí neumí číst.
- Codex: rozbal balík do repozitáře a pracuj v quiz-studio/, learning-lab/, game-studio/ visual-studio/, design-system/ nebo curriculum-architect/, kde je vlastní AGENTS.md. V zadání odkaž na sousední assets/ a references/. Alternativně přenes jen požadovaný AGENTS.md do pracovního projektu a doplň potřebné zdroje.

## Obsah
- quiz-studio/AGENTS.md – výukové kvízy a testy.
- learning-lab/AGENTS.md – návody, články, laboratoře a krátké hry.
- game-studio/AGENTS.md – samostatné vzdělávací hry, herní simulace a programátorské workshopy.
- visual-studio/AGENTS.md – tematické ilustrace, infografiky, odborné diagramy, grafy, herní assety a generativní grafika.
- assets/ – přesné SVG logo z referenční HTML makety, původní zdrojový SVG, knihovny navigačních, výukových, typografických a aplikačních symbolů.
- references/ – dosavadní HTML prototypy a jejich náhledy. Jde o designové předlohy, nikoli záruku, že každý jejich detail je bezchybný; nové výstupy vždy znovu otestuj.
- references/game-art/ – čtyři koncepční PNG katalogy herních objektů a prostředí A/B; nejsou to vektorové sprity.

Instrukce zahrnují výchozí didaktické parametry, které lze změnit zadáním. Knihovny A/B zůstávají pracovní; finální závazný výběr všech ikon nebyl proveden. Discord není nakonfigurován. Žádné přihlašování a sledování aktivity návštěvníků.

- references/visual-art/ – koncepční obrazové předlohy; přesnou značku a fakta z nich nepřebírej.

- design-system/AGENTS.md – správce identity, tokenů, komponent, integrace Astro, auditu a vydání.
- design-system/spec/ – pracovní tokeny JSON/CSS, inventář SVG, auditní protokol a changelog. Při tvorbě nových materiálů explicitně odkaž na tyto podklady. Původní čtyři AGENTS.md nebyly upraveny.

- curriculum-architect/AGENTS.md – plánování vzdělávacího obsahu, pět úrovní, prostory, znalostní graf, zadání pro autory.
- curriculum-architect/spec/ – pilotní katalog, koncepce, schéma, validátor a integrační dodatek pro Core. Plány nejsou publikované lekce.
