# ITW Curriculum Architect 1.0
Instrukční agent + pracovní kurikulární specifikace + pilotní data (38 plánovaných témat, 2 doporučené cesty). Nejde o nainstalovaného GPT ani o hotové lekce. Cílem je pozdější rozšíření na 200–300 položek.

- `AGENTS.md` – instrukce pro agenta; v kompletním ekosystému je v curriculum-architect/.
- `ITW-CURRICULUM.md` – matice, úrovně, prostory a zásady.
- `curriculum.json` – plánovací data, všechna témata planned.
- `curriculum.schema.json` – JSON Schema 2020-12; taxonomie je pracovní a při změně vyžaduje revizi schématu.
- `validate.py` – ověřuje schéma, ID, vazby a cykly; Python 3.10+, `python -m pip install jsonschema`, poté `python validate.py`.
- `build_seed.py` – reprodukovatelné sestavení výchozích dat a schématu (nepoužívat k přepsání ručně upraveného katalogu).
- `BRIEF-example.md` – ukázka předání tématu Learning Lab.
- `CURRICULUM-INTEGRATION.md` – nedestruktivní dodatek k původnímu Core 1.0.
- `TEST-REPORT.md` – skutečné výsledky validace a omezení.

Při práci v ChatGPT přilož instrukce, koncepci, JSON a případně další zdroje. V Codexu pracuj v příslušném projektu, odkaž na instrukce a integrační dodatek; nespoléhej na automatické spuštění agenta. Plánovací soubory nesmí být publikovány jako hotové materiály. Grafika obtížnosti a definitivní ikony prostorů čekají na Design System. V pilotu jsou pracovní ID kompetencí vázána na jednotlivá témata; před masovým rozšířením vytvořit sdílený registr a deduplikovat. RVP audit není proveden.
