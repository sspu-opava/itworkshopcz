# ITWORKSHOP Core — instrukce pro Codex
## Poslání
Otevřený český vzdělávací publikační web pro žáky ZŠ/SŠ a veřejnost. Objevuj. Rozuměj. Tvoř. Ne LMS. Žádné účty návštěvníků, sledování, skóre na serveru, cookies, analytické skripty ani automatické publikování AI bez lidské revize.
## Před zahájením
Přečti docs/ARCHITECTURE.md, IMPLEMENTATION.md, ACCEPTANCE.md a PROGRESS.md. Zjisti stav repozitáře a nevracej cizí změny. Zvol konkrétní etapu. Při zásadním rozporu zastav dotčenou práci a popiš rozhodnutí; nezávislé části dokonči.
## Autorita podkladů
Výslovná rozhodnutí uživatele > tato specifikace architektury > původní grafické zdroje a schválené opravy > pracovní tokeny a aliasy > skutečné HTML prototypy > rastrové studie. Otevři příslušný AGENTS.md v `reference/itworkshop-agenti/{quiz-studio,learning-lab,game-studio,visual-studio,design-system}/` výslovně dle úkolu; tyto soubory nejsou automatickými instrukcemi pro web/ ani samostatně běžícími agenty. Při migraci je toto zadání nadřazené jejich výchozím požadavkům na samostatné HTML.
## Neměnné zásady
Použij originální SVG logotyp a otazník v3.2; bez přetváření geometrie, natahování nebo generování loga. Zachovej originální křivky, pouze povolené transformace a barevné varianty. Pracovní aliasy A/B neprohlašuj za definitivní. Nezasahuj do reference/. Nepublikuj koncepční studie jako skutečné fotografie. CodeBlock bez falešného okna a dekorace přes kód. Používej skutečné screenshoty.
## Technika
Astro SSG, TypeScript strict, MDX a JSON, vlastní CSS tokeny, malé moduly JS/TS, Pagefind po buildu. Bez SSR adaptéru, React/Svelte/Tailwind, Hono, D1, KV či aplikačního Workeru v Core 1.0. Cloudflare Workers Static Assets; R2 pouze volitelná připravená integrace, lokální média fungují bez účtu. Balíčky vybírej podle kompatibilních aktuálních stabilních verzí, zaznamenej Node LTS a package-lock.json. Preferuj npm. Nepoužívej vzdálené fonty ani CDN skripty. Závislosti odůvodni.
## Implementace a kvalita
Nevkládej celé prototypy jako iframe ani jako kopii celé HTML stránky do produkčního layoutu. Zachovej obsah a funkce, odděl data, prezentaci a logiku. Každá interaktivní komponenta má izolovaný stav, více instancí bez kolizí ID/listenerů a bezpečný reset. Používej textContent nebo bezpečné šablony pro text. MDX pouze důvěryhodný verzovaný zdroj. Cíl WCAG 2.2 AA, bez neověřených tvrzení o shodě. Testuj klávesnici, mobil, prázdné a chybové stavy. Neskrývej chyby testů. Aktualizuj PROGRESS.md a dokumentaci; na konci etapy uveď diff, příkazy, výsledky, neověřené oblasti.
## Oprávnění a nasazování
Žádný skutečný deploy, push, změny DNS, založení cloudových zdrojů ani placených služeb bez samostatného souhlasu. Lokální build a deploy dry-run jsou povoleny, pokud prostředí umožňuje. CI na PR a push pouze kontroluje; nasazení ručním workflow s chráněným prostředím. Nikdy necommituj secrets. Nevymýšlej doménu, Discord, autora nebo licenci. Bez URL odkaz skryj. Nepřidávej fiktivní obsah jako již publikovaný.
