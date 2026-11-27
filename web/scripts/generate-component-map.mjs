import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const projectDirectory = process.cwd();
const workspaceDirectory = path.resolve(projectDirectory, "..");
const sourcePath = path.join(workspaceDirectory, "reference/catalog-v1/src/components.json");
const outputPath = path.join(projectDirectory, "src/data/component-map.json");
const assetRegistryPath = path.join(workspaceDirectory, "reference/itworkshop-agenti/design-system/spec/asset-registry.json");
const iconMapPath = path.join(projectDirectory, "src/data/icon-map.json");
const source = JSON.parse(await readFile(sourcePath, "utf8"));
const assetRegistry = JSON.parse(await readFile(assetRegistryPath, "utf8"));

const implementations = {
  Logo: ["implemented", "components/brand/Logo.astro", "Používá původní SVG logotyp bez změny geometrie."],
  ColorTokens: ["demonstration", "dev/CatalogExample.astro", "Katalog ukazuje hodnoty generované z tokenů; samostatný vizuální vzorník je demonstrační."],
  Typography: ["demonstration", "dev/CatalogExample.astro", "Typografická stupnice je zobrazena v živém katalogu a odkazuje na sdílené tokeny."],
  Spacing: ["demonstration", "dev/CatalogExample.astro", "Rozestupy v katalogu vycházejí ze sdílených tokenů; hodnoty zůstávají pracovní."],
  ArticleHeader: ["implemented", "components/content/ArticleHeader.astro", "Text a případný skutečný obrázek jsou samostatné props."],
  Breadcrumb: ["implemented", "components/layout/Breadcrumb.astro", "Aktuální položka není odkaz; volitelné odkazy dodává obsah."],
  SectionHeading: ["implemented", "components/content/SectionHeading.astro", "Podporuje h2/h3, číslování a dekorativní registrovanou ikonu."],
  BulletList: ["implemented", "components/content/BulletList.astro", "Používá sémantické ul/li a zachovává přístupný seznam."],
  SectionDivider: ["implemented", "components/content/SectionDivider.astro", "Používá přesný registrovaný vektorový předěl."],
  FigureBlock: ["implemented", "components/content/Figure.astro", "Používá figure/figcaption a vyžaduje alternativní text."],
  TipBlock: ["implemented", "components/content/Tip.astro", "Samostatná varianta sdíleného výukového panelu s odpovídající ikonou."],
  QuestionBlock: ["implemented", "components/content/Question.astro", "Samostatná varianta sdíleného výukového panelu s otazníkem v3.2."],
  ReflectionBlock: ["implemented", "components/content/Reflection.astro", "Samostatná varianta sdíleného výukového panelu s odpovídající ikonou."],
  ExplanationBlock: ["implemented", "components/content/Explanation.astro", "Samostatná varianta sdíleného výukového panelu s odpovídající ikonou."],
  WarningBlock: ["implemented", "components/content/Warning.astro", "Samostatná varianta sdíleného výukového panelu a stavové barvy."],
  ExperimentBlock: ["implemented", "components/content/Experiment.astro", "Samostatná varianta sdíleného panelu pro laboratorní úlohu."],
  QuoteBlock: ["implemented", "components/content/Quote.astro", "Citace používá blockquote/cite; zdroj se uvádí pouze při doložené atribuci."],
  ComparisonBlock: ["implemented", "components/content/Comparison.astro", "Srovnatelné položky se na úzké obrazovce skládají pod sebe."],
  StepList: ["implemented", "components/content/StepList.astro", "Pořadí kroků vyjadřuje sémantické ol/li."],
  CodeBlock: ["implemented", "components/content/CodeBlock.astro", "Python se zvýrazňuje bezpečně přes tokeny; kopírování bere přesný text bez číslování a má výběrový fallback."],
  TerminalBlock: ["implemented", "components/content/Terminal.astro", "Jde o bezpečně vykreslenou textovou ukázku, nikdy o spuštěný shell."],
  AppPreview: ["deferred", "components/content/AppPreview.astro", "Komponenta má poctivý prázdný stav; katalog čeká na ověřený screenshot skutečné aplikace."],
  LinkBlock: ["implemented", "components/content/Link.astro", "Externí cíl se načte až po kliknutí; bez URL se zobrazí prostý text."],
  DownloadBlock: ["implemented", "components/content/Download.astro", "Soubor je přímo součástí webu; ukázka stahuje registrované SVG."],
  AudioBlock: ["implemented", "components/content/Audio.astro", "Při předání skutečného zdroje použije nativní ovládání; bez něj ukáže prázdný stav."],
  VideoBlock: ["implemented", "components/content/Video.astro", "Při předání skutečného zdroje použije nativní ovládání a titulky; jinak ukáže prázdný stav."],
  Button: ["implemented", "components/ui/Button.astro", "Nativní tlačítko umožňuje předat typ, variantu a skutečně neaktivní stav."],
  InputField: ["implemented", "components/ui/InputField.astro", "Nativní pole má label, validaci prohlížeče a nepovinný popis."],
  SelectField: ["implemented", "components/ui/SelectField.astro", "Nativní select a popisky možností se předávají přes props."],
  Disclosure: ["implemented", "components/ui/Disclosure.astro", "Nativní details/summary funguje i bez JavaScriptu."],
  SingleChoice: ["demonstration", "components/quiz/QuizShell.astro", "Katalog ukazuje přístupný tvar otázky; vyhodnocení a reset patří do etapy 4."],
  MultiChoice: ["demonstration", "components/quiz/QuizShell.astro", "Katalog ukazuje přístupný tvar otázky; vyhodnocení a reset patří do etapy 4."],
  TrueFalse: ["demonstration", "components/quiz/QuizShell.astro", "Katalog ukazuje přístupný tvar otázky; vyhodnocení a reset patří do etapy 4."],
  ShortAnswer: ["demonstration", "components/quiz/QuizShell.astro", "Katalog ukazuje formulářový tvar; kontrola odpovědi patří do etapy 4."],
  MatchingQuestion: ["demonstration", "components/quiz/QuizShell.astro", "Katalog ukazuje formulářový tvar; párování a vyhodnocení patří do etapy 4."],
  ColorMixer: ["demonstration", "components/lab/LabShell.astro", "Zatím je zobrazen pouze vzor barev; posuvníky a výpočet patří do etapy 4."],
  CalculationBlock: ["demonstration", "components/lab/LabShell.astro", "Zatím je zobrazen příklad výpočtu; přesný interaktivní BigInt model patří do etapy 4."],
  GameShell: ["demonstration", "components/game/GameShell.astro", "Shell s instrukcí je připraven; herní logika, ovládání a reset patří do etapy 4."],
};

if (source.length !== 38) throw new Error(`Expected 38 source components; received ${source.length}.`);
const missing = source.filter(({ id }) => !implementations[id]);
if (missing.length) throw new Error(`Missing component mapping: ${missing.map(({ id }) => id).join(", ")}`);

const result = source.map((item) => {
  const [status, implementation, note] = implementations[item.id];
  return { ...item, status, implementation, note };
});

await mkdir(path.dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${JSON.stringify(result, null, 2)}\n`, "utf8");
const icons = assetRegistry.assets.filter((asset) => asset.group !== "brand" && !asset.title.toUpperCase().includes("ITWORKSHOP"));
await writeFile(iconMapPath, `${JSON.stringify(icons, null, 2)}\n`, "utf8");
console.log(`Generated ${result.length} component entries and ${icons.length} icon entries.`);
