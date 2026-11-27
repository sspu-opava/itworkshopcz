# ITWORKSHOP – katalog komponent 1.0

Pracovní kontrakty. HTML ukázky v examples.json; vyžadují tokens.css, components.css a catalog.js (katalogový runtime).

## Logo / Logotyp
Originální SVG; v tmavém režimu se mění pouze modrá na bílou.

Vstup: originální SVG. Zachovat poměr stran; barevná inverze bez změny křivek. Ochranná zóna a minimální velikost čekají na schválení.

## ColorTokens / Barevná paleta
Pojmenované hodnoty převzaté z tokens.css.

Primitivní tokeny. Pro ovládání používat sémantické tokeny; cyan na bílé nepoužívat jako drobný text.

## Typography / Typografická stupnice
Arial / Helvetica, 16 px a řádkování 1,65.

H1 33–52 px, H2 25 px, H3 18 px; nadpisy v reálné stránce hierarchicky, ukázky zde nejsou nadpisy dokumentu.

## Spacing / Rozestupy a zaoblení
Modulární stupnice 4 px, běžné zaoblení 6–8 px.

Tokeny --space-1 až --space-8 dle zdrojové definice, nikoli libovolné mezihodnoty.

## ArticleHeader / Titulní blok
Text a obraz jsou samostatné vrstvy.

Vstup: téma, titulek, perex, volitelná fotografie s alt. Fotografie z referenčního návodu je generovaná ilustrace.

## Breadcrumb / Drobečková navigace
Skutečné navigační odkazy v rámci katalogu.

Odkazy pouze na existující cíle; aktuální položka označena aria-current.

## SectionHeading / Nadpis kapitoly
Charakteristické oko a číslování.

V reálném článku použít odpovídající h2/h3. Dekorativní ikonu skrýt před asistivní technologií.

## BulletList / Značkové odrážky
Vlastní symbol místo běžné tečky.

Sémantické ul/li, role=list zachovává význam i při odstranění standardních odrážek.

## SectionDivider / Grafický předěl
Původní vektorová vlnovka.

Dekorativní předěl; nepoužívat jako jedinou signalizaci hierarchie.

## FigureBlock / Ilustrace s popiskem
Samostatná fotografie a vysvětlení.

figure/figcaption; popis obsahu v alt, kontext v popisku.

## TipBlock / Tip
Významově odlišený obsahový blok.

Vstup: nadpis, obsah; ikona tip. Používat pouze pro daný význam, ne jako univerzální dekoraci.

## QuestionBlock / Otázka k zamyšlení
Významově odlišený obsahový blok.

Vstup: nadpis, obsah; ikona question. Používat pouze pro daný význam, ne jako univerzální dekoraci.

## ReflectionBlock / Zamyšlení
Významově odlišený obsahový blok.

Vstup: nadpis, obsah; ikona reflection. Používat pouze pro daný význam, ne jako univerzální dekoraci.

## ExplanationBlock / Vysvětlení
Významově odlišený obsahový blok.

Vstup: nadpis, obsah; ikona explanation. Používat pouze pro daný význam, ne jako univerzální dekoraci.

## WarningBlock / Pozor
Významově odlišený obsahový blok.

Vstup: nadpis, obsah; ikona warning. Používat pouze pro daný význam, ne jako univerzální dekoraci.

## ExperimentBlock / Experiment
Významově odlišený obsahový blok.

Vstup: nadpis, obsah; ikona experiment. Používat pouze pro daný význam, ne jako univerzální dekoraci.

## QuoteBlock / Citace
Vlastní typografický symbol citace.

blockquote a cite; nezaměňovat citaci za ověřený výrok konkrétní osoby.

## ComparisonBlock / Porovnání
Dvě rovnocenné karty.

Vstup: dvě nebo více srovnatelných položek. Na mobilu pod sebou.

## StepList / Postup
Číslované kroky v logickém pořadí.

Sémantické ol/li, pořadí nese význam.

## CodeBlock / Zdrojový kód
Skutečný Python, kopírování bez čísel řádků.

pre/code; CSS overflow uvnitř bloku; clipboard nebo výběr textu jako fallback. Záhlaví bez imitace IDE.

## TerminalBlock / Terminál
Příkaz a jeho očekávaný výstup.

Textová ukázka, nikoli skutečný shell. Žádné nebezpečné spouštění příkazů.

## AppPreview / Ukázka aplikace
Snímek skutečně spuštěné aplikace z referenčního návodu.

Používat reálný screenshot, nebo jasně označené schéma.

## LinkBlock / Odkaz na zdroj
Skutečný externí zdroj, bez načtení do stránky.

Vstup: URL, text, popis. Externí obsah se nenačítá před kliknutím.

## DownloadBlock / Soubor ke stažení
Přímé stažení demonstračního programu.

Funkční download, soubor je součástí HTML.

## AudioBlock / Audio
Skutečná lokální ukázka tónu 440 Hz.

Nativní audio, bez autoplay; stručná textová alternativa.

## VideoBlock / Video – bez dostupného média
Prázdný stav, nikoli falešný přehrávač.

Použít video až se skutečným médiem. Tento katalog demonstruje pouze prázdný stav.

## Button / Tlačítka
Primární, sekundární a deaktivovaný stav.

button type=button; disabled pouze pro skutečně neaktivní stav. Akce vrací viditelnou zprávu.

## InputField / Textové pole
Validace ukázkové hodnoty bez odesílání.

Label, required, minlength; lokální validace bez přenosu.

## SelectField / Výběrové pole
Volba režimu s okamžitým výsledkem.

Nativní select s popiskem, change aktualizuje výstup.

## Disclosure / Rozbalovací blok
Nápověda na vyžádání.

details/summary: funguje bez JavaScriptu, dostupné klávesnicí.

## SingleChoice / Jedna správná odpověď
Výběr odpovědi, vyhodnocení a reset.

Vstup: otázka, možnosti, správná množina, vysvětlení. Bod 1 pouze za přesnou shodu; nápověda neprozrazuje odpověď.

## MultiChoice / Více správných odpovědí
Výběr odpovědi, vyhodnocení a reset.

Vstup: otázka, možnosti, správná množina, vysvětlení. Bod 1 pouze za přesnou shodu; nápověda neprozrazuje odpověď.

## TrueFalse / Pravda / nepravda
Výběr odpovědi, vyhodnocení a reset.

Vstup: otázka, možnosti, správná množina, vysvětlení. Bod 1 pouze za přesnou shodu; nápověda neprozrazuje odpověď.

## ShortAnswer / Krátká odpověď
Číselná odpověď s kontrolou.

Číselné porovnání, prázdný vstup blokuje nativní validace.

## MatchingQuestion / Přiřazování
Dvě dvojice, hodnocení po potvrzení.

Výběrová pole místo povinného drag-and-drop; 0–2 správných dvojic.

## ColorMixer / RGB mixér
Tři posuvníky, okamžitý přepočet barvy a HEX.

Vstupy 0–255; výstup hex a RGB, kontrast textu vypočten z relativní luminance.

## CalculationBlock / Počet kombinací
Posuvník délky, exaktní celočíselný výpočet.

BigInt, model počtu kombinací, nikoli odhad bezpečnosti reálného hesla.

## GameShell / Bitová výzva
Minihra s HUD, ovládáním, výsledkem a restartem.

Čtyři cíle, přesná shoda, další cíl po úspěchu, dokončení a reset. Bez časového tlaku; nejde o kompletní arkádu.
