# ITWORKSHOP — živý katalog komponent 1.0

Otevřete `itworkshop-katalog-komponent.html` v běžném prohlížeči. Jediný soubor obsahuje CSS, JS, obrazové podklady a SVG. Nepotřebuje webový server ani internet (externí dokumentace se otevře pouze na výslovné kliknutí). Stav je pouze v paměti.

## Zdroje a další vývoj
- `tokens.css`: původní pracovní tokeny Design System 1.0 (nezměněné).
- `components.css`: styly katalogu a jeho ukázek včetně tmavého režimu.
- `catalog.js`: společné chování konkrétního katalogu (není zatím samostatný víceinstanční runtime pro všechny stránky).
- `components.json`, `COMPONENTS.md`: kontrakty 38 demonstračních komponent a vzorů.
- `examples.json`, `snippets/`: přesné HTML ukázky včetně vložených obrázků. Interaktivní úryvky vyžadují adaptaci JS a styly; samotné vložení úryvku na jinou stránku nezaručí funkčnost. Velké data URI jsou důsledkem offline provedení; při integraci do webu použijte původní soubory v assets/.
- `source/assets/`: originální SVG (217 položek registru), další podklady. Prohlížeč ikon nabízí 199 samostatných prvků, bez logotypů a katalogových listů. A/B jsou pracovní varianty. Barevnost náhledů se upravuje v paměti; stahuje se původní SVG.
- `source/references/`: čtyři nezměněné referenční HTML makety.
- `source/design-system/spec/`: původní registr, JSON tokeny, kontrolní protokol.
- `build.py`: sestavení přenosného HTML (Python 3.12+ a beautifulsoup4). Spusťte `python build.py`; výstup vznikne v nadřazené složce. Zdrojové soubory se nemění.
- `test.py`: testy Playwright; vyžaduje Python balík playwright a Chromium, cesta /usr/bin/chromium je specifická pro testovací Linux; upravte ji podle prostředí. Test načte skutečné HTML přes set_content kvůli omezení file:// v testovacím kontejneru.

Pracovní vydání: nejde o schválení všech ikon ani hotovou knihovnu Astro. Video je záměrně pouze prázdný stav, audio obsahuje skutečný syntetický tón. Hra demonstruje základní bitovou mechaniku, nikoliv plnou hru. Grafické rozměry a nové styly jsou pracovní rozhodnutí. Neprovedena kompletní certifikace WCAG, ruční ověření čtečkou, Safari/Firefox a reálné dotykové zařízení.
