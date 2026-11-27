# Kontrola vydání 1.0

- SHA-256: 217/217 souborů registru odpovídá zdrojům.
- Chromium/Playwright: vyhledávání s normalizací diakritiky; filtr rodin; přepnutí motivu; prázdná, chybná a správná odpověď a reset; přesný výběr více odpovědí; krátká číselná odpověď; přiřazení; RGB/HEX a reset; výpočet 10^20; všechny čtyři cíle Bitového expresu, dokončení, reset; filtr ikon A/B a velikost 64 px; stažení originálního SVG; otevření dokumentace a zpětná vazba kopírování (fallback výběrem textu je akceptovaný).
- Kontrola rozložení: bez přetečení celé stránky při 320, 390, 768, 1100, 1440 CSS px. Vizuální náhledy desktop, tmavé laboratoře, ikony a mobil.
- Během automatického scénáře nebyla zaznamenána JS chyba ani externí HTTP(S) požadavek. Navigace file:// byla v testovacím kontejneru blokována; načten byl skutečný HTML dokument pomocí Playwright set_content.
- Neověřeno: úplná WCAG 2.2 AA shoda, Safari/Firefox, fyzická mobilní zařízení, kompletní čtečky obrazovky, skutečný clipboard na všech prohlížečích, video bez dodaného zdroje. Nejde o certifikaci.
