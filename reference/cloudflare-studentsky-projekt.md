# **Technologická analýza projektu Opavská hračka**

**Referenční architektura: statický frontend a serverless backend v prostředí Cloudflare**

Na základě analýzy přiloženého repozitáře `opavska-hracka-Development.zip` lze konstatovat, že projekt využívá zajímavou a poměrně úspornou architekturu, která umožňuje provozovat dynamický web s vlastní administrací, aniž by bylo nutné provozovat klasický aplikační server, relační databázový server nebo robustní redakční systém.

Z technologického hlediska je řešení dobře přenositelné do dalších projektů – například galerií studentských prací, katalogů, prezentačních webů, vzdělávacích portálů nebo jednodušších obsahových aplikací.

## **1. Přehled použitých technologií**

| Oblast                 | Technologie                | Účel                                           |
| ---------------------- | -------------------------- | ---------------------------------------------- |
| Frontend               | HTML5, CSS3                | Struktura a vzhled webu                        |
| Programování frontendu | Vanilla JavaScript         | Dynamické načítání dat, interaktivita          |
| Hosting frontendu      | GitHub Pages               | Publikování statických souborů                 |
| Backend                | Cloudflare Workers         | Serverless aplikační logika                    |
| Backendový jazyk       | JavaScript                 | Implementace REST API                          |
| Datové úložiště        | Cloudflare Workers KV      | Metadata příspěvků a přihlašovací relace       |
| Souborové úložiště     | Cloudflare R2              | Obrázky, videa, 3D modely                      |
| Synchronizace operací  | Cloudflare Durable Objects | Řízení souběžných zápisů a pokusů o přihlášení |
| Ochrana přihlašování   | Cloudflare Turnstile       | Ochrana proti automatizovaným útokům           |
| Autentizace            | Bearer Token               | Ověřování administrátorských relací            |
| Komunikace             | REST API, HTTP, JSON       | Propojení frontendu a backendu                 |
| Zobrazení 3D modelů    | Google Model Viewer 3.4.0  | Interaktivní prezentace GLB souborů            |
| Konfigurace backendu   | Wrangler, TOML             | Definice cloudových služeb a prostředí         |
| CI/CD                  | GitHub Actions, Cloudflare | Automatické kontroly a nasazování              |

Pozoruhodné je, že projekt nepoužívá React, Vue, Svelte, Astro, Express, PHP, Django ani klasickou SQL databázi pro ukládání příspěvků. V repozitáři není ani `package.json`. Základem je nativní JavaScript a sada vzájemně propojených cloudových služeb.

## **2. Celková architektura projektu**

Logické schéma architektury projektu. Frontend a backend jsou provozovány nezávisle a komunikují prostřednictvím HTTP API.

Základním principem je oddělení prezentační, aplikační a datové vrstvy. GitHub Pages poskytuje pouze statické soubory. Veškeré operace vyžadující serverové zpracování provádí Cloudflare Worker.

Pojem *serverless* neznamená, že aplikace nepoužívá servery. Znamená, že jejich správu, dostupnost a běhové prostředí zajišťuje poskytovatel cloudové služby.

## **3. Struktura projektu**

Repozitář je rozdělen na dvě základní části – `frontend` a `worker`. Jejich oddělení je vhodné zachovat i v analogických projektech.

```
opavska-hracka/
│
├── frontend/
│   ├── index.html
│   ├── about/
│   ├── admin/
│   │   └── index.html
│   ├── 2d-graphics/
│   ├── 3d-models/
│   ├── stopmotion/
│   ├── video/
│   ├── projects/
│   ├── implementations/
│   └── assets/
│       ├── styles.css
│       ├── admin.css
│       ├── admin.js
│       ├── gallery.js
│       ├── nav.js
│       └── img/
│
├── worker/
│   ├── src/
│   │   └── index.js
│   └── wrangler.toml
│
├── .github/
│   └── workflows/
│       ├── pages.yml
│       ├── checks.yml
│       ├── branch-flow.yml
│       └── copilot-autofix.yml
│
└── README.md
```

| Klíčový soubor        | Odpovědnost                                             |
| --------------------- | ------------------------------------------------------- |
| `gallery.js`          | Načítání dat z API a vykreslování veřejné galerie       |
| `admin.js`            | Přihlášení, nahrávání souborů, editace a mazání záznamů |
| `worker/src/index.js` | Kompletní implementace backendu                         |
| `wrangler.toml`       | Propojení backendu s cloudovými službami                |
| `pages.yml`           | Automatické publikování frontendu                       |

## **4. Princip řešení backendu**

### **Cloudflare Workers**

Cloudflare Worker je v tomto projektu alternativou ke klasickému backendu postavenému například na Express.js, Django nebo PHP.

Neobsahuje klasickou funkci spouštějící HTTP server. Místo toho exportuje objekt s metodou `fetch()`, kterou infrastruktura Cloudflare volá při přijetí HTTP požadavku.

Zjednodušená ukázka principu podle analyzovaného projektu:

```
export default {
    async fetch(request, env, ctx) {
        const url = new URL(request.url);

        if (
            request.method === "GET" &&
            url.pathname === "/api/artworks"
        ) {
            const artworks = await env.ARTWORKS.get(
                "items", { type: "json" }
            );

            return Response.json(artworks || []);
        }

        return new Response("Not Found", {
            status: 404
        });
    }
};
```

Parametry metody mají důležitý význam:

| Parametr  | Význam                                                      |
| --------- | ----------------------------------------------------------- |
| `request` | Příchozí HTTP požadavek                                     |
| `env`     | Proměnné prostředí, tajné údaje a připojené cloudové služby |
| `ctx`     | Kontext vykonávání požadavku, např. operace s cache         |

Backend tedy funguje jako samostatná API služba. Nepotřebuje generovat HTML stránky ani využívat šablonovací systém.

### **Definice REST API**

Skutečné API projektu obsahuje následující endpointy:

| Metoda | Endpoint                  | Účel                               |
| ------ | ------------------------- | ---------------------------------- |
| GET    | `/api/artworks`           | Načtení všech příspěvků            |
| GET    | `/api/admin/session`      | Ověření přihlášení                 |
| POST   | `/api/admin/login`        | Přihlášení administrátora          |
| POST   | `/api/admin/logout`       | Odhlášení                          |
| POST   | `/api/admin/artworks`     | Vytvoření příspěvku                |
| PATCH  | `/api/admin/artworks/:id` | Úprava příspěvku                   |
| DELETE | `/api/admin/artworks/:id` | Odstranění příspěvku               |
| POST   | `/api/admin/media`        | Nahrání souboru                    |
| DELETE | `/api/admin/media`        | Odstranění souboru                 |
| GET    | `/media/:key`             | Poskytnutí multimediálního souboru |

Jde o relativně malou sadu endpointů, která přesto zajišťuje základní operace CRUD (Create, Read, Update, Delete) i autentizaci.

## **5. Řešení datové vrstvy**

Jedním z nejzajímavějších aspektů projektu je kombinace tří různých typů cloudových služeb.

**Cloudflare Workers KV**

Úložiště typu klíč–hodnota. Uchovává strukturovaná data ve formátu JSON a přihlašovací relace. Nevyužívá SQL tabulky.

**Cloudflare R2**

Objektové úložiště kompatibilní s API Amazon S3. Uchovává vlastní binární soubory nezávisle na metadatech.

**Cloudflare Durable Objects**

Stavové serverless objekty, které koordinují požadavky a pomáhají předcházet konfliktům při souběžných operacích.

### **5.1 Workers KV – ukládání metadat**

Projekt ukládá celý seznam příspěvků jako jedno pole JSON pod klíčem `items`.

Příklad struktury záznamu odpovídající implementovanému datovému modelu:

```
{
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "title": "Geometrická kompozice",
    "artist": "Jan Novák",
    "description": "Studentská grafická práce.",
    "category": "2d-graphics",
    "type": "image",
    "tags": ["2D grafika", "Projekty"],
    "image": "https://example.workers.dev/media/artworks/example.webp",
    "createdAt": "2026-11-27T12:00:00.000Z"
}
```

Čtení a zápis jsou velmi jednoduché. V projektu jsou implementovány pomocí těchto funkcí:

```
async function readArtworks(env) {
    const stored = await env.ARTWORKS.get(
        "items", { type: "json" }
    );

    return Array.isArray(stored)
        ? stored
        : DEFAULT_ARTWORKS;
}

async function writeArtworks(env, artworks) {
    await env.ARTWORKS.put(
        "items", JSON.stringify(artworks)
    );
}
```

Výhodou je absence databázových migrací, ORM a SQL dotazů. Nevýhodou je nutnost načítat a přepisovat celý seznam při každé změně jediného záznamu.

### **5.2 R2 – ukládání souborů**

Samotné obrázky, videa a 3D modely nejsou součástí JSON databáze. Jsou uloženy v objektovém úložišti R2, zatímco databáze obsahuje odkazy na ně.

Oddělení strukturovaných metadat od objemných binárních souborů.

Projekt má nastavené následující limity:

| Formát         | Maximální velikost |
| -------------- | ------------------ |
| WebP           | 5 MiB              |
| MP4            | 100 MiB            |
| WebM           | 100 MiB            |
| GLB – 3D model | 50 MiB             |

Obrázky se převádějí na WebP přímo v prohlížeči pomocí Canvas API. Backend ověřuje deklarovaný typ, velikost i charakteristické úvodní bajty souboru.

R2 bucket není veřejně přístupný přímo. Worker zajišťuje poskytování médií, jejich cachování a podporu požadavků HTTP Range, potřebných například při přetáčení videa. Samotná mediální URL je však veřejná.

### **5.3 Durable Objects – koordinace operací**

V projektu jsou implementovány dva Durable Objects:

- `ArtworkStore` – řadí zápisové operace do fronty a provádí je postupně.
- `LoginLimiter` – uchovává počty pokusů o přihlášení pro jednotlivé IP adresy.

Toto řešení je důležité zejména proto, že dva současně zapisující administrátoři by jinak mohli načíst stejnou verzi JSON pole a následně vzájemně přepsat své změny.

Serializace zápisů toto riziko omezuje, sama o sobě však nemění KV na transakční databázi se silnou konzistencí.

## **6. Propojení frontendu s backendem**

Frontend a backend nejsou přímo svázány žádným frameworkem. Jediným skutečným rozhraním mezi nimi je REST API.

V souboru `gallery.js` je definována adresa backendu a funkce pro načítání dat.

```
const API_BASE = "https://example.workers.dev";

async function fetchArtworks() {
    const response = await fetch(
        `${API_BASE}/api/artworks`
    );

    if (!response.ok) {
        throw new Error("Chyba při načítání dat");
    }

    return response.json();
}
```

Načtená data jsou následně zpracována nativním JavaScriptem a dynamicky vložena do DOM.

Sekvenční diagram načtení obsahu galerie.

Protože jsou frontend a backend provozovány na různých doménách, Worker implementuje také mechanismus CORS.

To současně znamená, že frontend lze v budoucnu kompletně nahradit například aplikací v Reactu, Svelte nebo Astro, aniž by bylo nezbytné přepisovat backend.

## **7. Princip administrace a autentizace**

Administrace je rovněž statickou HTML stránkou. Samotný přístup k této stránce není chráněný, ale všechny důležité serverové operace vyžadují autorizaci.

1. **Přihlašovací formulář**

   Administrátor zadá jméno a heslo.
2. **Cloudflare Turnstile**

   Prohlížeč získá ověřovací token ochrany proti botům.
3. **POST /api/admin/login**

   Worker prověří přihlašovací údaje a Turnstile token.
4. **Vygenerování relace**

   Worker vytvoří náhodný token, jehož SHA-256 hash uloží do KV s platností 8 hodin.
5. **Session Storage**

   Frontend uloží token do `sessionStorage` prohlížeče.
6. **Autorizované požadavky**

   Každý administrátorský požadavek obsahuje hlavičku `Authorization: Bearer ...`.

Přihlašovací údaje jsou uloženy jako Cloudflare Secrets, nikoliv ve frontendovém JavaScriptu.

Implementace omezuje počet pokusů na pět za minutu z jedné IP adresy. Po pěti evidovaných neúspěších následuje patnáctiminutové zablokování.

Projekt nepoužívá JWT, OAuth ani databázi uživatelských účtů. Jde o jednoduchou tokenovou autentizaci s neprůhledným náhodným tokenem, vhodnou pro web s jednou sdílenou administrátorskou identitou.

## **8. Proces publikování nového obsahu**

Velmi dobře přenositelný je mechanismus vkládání nových příspěvků, který odděluje upload souboru od vytvoření databázového záznamu.

Pokud se vytvoření záznamu nepodaří a server vrátí chybu, frontend se pokusí již nahraný soubor odstranit, aby nezůstával v úložišti bez odpovídajících metadat.

Nový obsah se publikuje bez nutnosti nového sestavení webu, commitu do GitHubu nebo redeploymentu frontendu. Změny jsou dostupné po načtení aktualizovaných dat z KV.

## **9. Vývojové a produkční prostředí**

Projekt má vhodně oddělená dvě prostředí, a to včetně jejich datových úložišť.

**Development**

Vývojové prostředí

GitHub: `Development`

Pages: `/development/`

Development Worker

KV Dev

R2 Dev

**Production**

Produkční prostředí

GitHub: `main`

Pages: `/`

Production Worker

KV Prod

R2 Prod

Frontend automaticky volí adresu příslušného backendu na základě cesty v URL. Vývojové prostředí tak může používat testovací obsah bez ovlivnění produkčního webu.

GitHub Actions navíc zajišťují validaci HTML, kontrolu syntaxe JavaScriptu, kontrolu nefunkčních odkazů a audity Lighthouse.

## **10. Výhody a nedostatky zvolené architektury**

| Výhody                              | Nevýhody                                          |
| ----------------------------------- | ------------------------------------------------- |
| Není nutná správa vlastního serveru | Závislost na infrastruktuře Cloudflare            |
| Potenciálně nízké provozní náklady  | Limity a kvóty cloudových služeb                  |
| Minimální počet závislostí          | Omezené možnosti složitějších databázových dotazů |
| Snadné nasazování                   | Přepisování celého JSON pole                      |
| Nezávislost frontendu na backendu   | Eventuální konzistence KV                         |
| Oddělené vývojové prostředí         | Vlastní implementace autentizace                  |
| Efektivní distribuce multimédií     | Nevhodné pro složité relační datové modely        |
| Jednoduché přidávání obsahu         | Chybějící plnohodnotná správa uživatelů a rolí    |

### **Konkrétní zjištěné nedostatky**

Při vytváření analogického projektu bych doporučil zohlednit několik skutečností, které vyplynuly přímo z analýzy zdrojového kódu:

- **Datová konzistence:** KV nezaručuje okamžitou viditelnost všech změn ve všech lokalitách. To se týká také rušení přihlašovacích relací.
- **Škálování:** celý seznam příspěvků je uložen pod jediným klíčem `items`. S rostoucím množstvím dat bude toto řešení neefektivní.
- **Nedokončené API:** frontend volá endpoint `/api/artworks/sizes`, který backend zatím neimplementuje.
- **Cache médií:** soubory mají nastavenou roční dobu cachování. Po smazání souboru může jeho dříve cachovaná kopie zůstat dostupná.
- **Chybové stavy:** veřejná galerie v některých případech nahrazuje prázdný obsah nebo nedostupnost API demonstračními daty. V produkci by bylo vhodnější tyto stavy rozlišovat.
- **Kontrola URL:** funkce `mediaKeyFromUrl()` ověřuje cestu, ale nikoliv doménu příslušného Workeru.
- **Historie změn:** administrace umožňuje vracet některé změny v rámci relace prohlížeče, nejedná se však o skutečný serverový audit ani systém zálohování. Smazané soubory nelze touto funkcí obnovit.

## **11. Doporučená referenční architektura pro nové projekty**

Pro další projekty bych rozlišoval tři varianty této technologické koncepce.

**Varianta A – minimalistická**

HTML + CSS + JavaScript + Workers + KV + R2

Prakticky odpovídá analyzovanému projektu. Vhodná pro galerie, menší katalogy, jednoduché prezentační weby a výukové projekty.

**Varianta B – moderní obsahový web**

Astro + TypeScript + Tailwind CSS + Workers + D1 + R2

Vhodná pro školní weby, vzdělávací portály, rozsáhlejší katalogy a vlastní jednoduché CMS.

**Varianta C – pokročilá webová aplikace**

Svelte nebo React + TypeScript + Hono + Workers + D1 + R2

Vhodná pro interaktivní aplikace, správu uživatelů, dashboardy a složitější aplikační logiku.

V posledních dvou variantách bych namísto KV pro ukládání hlavních aplikačních dat využil **Cloudflare D1**, serverless relační databázi založenou na SQLite. Pro implementaci rozsáhlejšího REST API bych zvážil framework **Hono**, který je vhodný pro prostředí Cloudflare Workers.

Tyto technologie nejsou součástí analyzovaného projektu, jde o doporučené rozšíření jeho architektury.

### **Srovnání datových úložišť**

| Vlastnost                        | Workers KV                   | D1                 |
| -------------------------------- | ---------------------------- | ------------------ |
| Databázový model                 | Klíč–hodnota                 | Relační            |
| Dotazovací jazyk                 | Jednoduché API               | SQL                |
| Relace mezi entitami             | Ručně                        | Podporovány        |
| Filtrování a řazení              | JavaScriptem                 | SQL dotazy         |
| Aktualizace jednotlivých záznamů | Podle struktury klíčů        | Přirozeně          |
| Indexy                           | Ne                           | Ano                |
| Vhodné použití                   | Konfigurace, jednoduchá data | Aplikační databáze |

## **12. Doporučený postup vytvoření analogického projektu**

| Fáze            | Realizace                                                     |
| --------------- | ------------------------------------------------------------- |
| 1. Inicializace | Vytvoření GitHub repozitáře se složkami `frontend` a `worker` |
| 2. Cloudflare   | Založení Workeru, KV nebo D1 a R2 bucketu                     |
| 3. Konfigurace  | Vytvoření souboru `wrangler.toml` a potřebných bindings       |
| 4. REST API     | Implementace veřejných čtecích endpointů                      |
| 5. Frontend     | Načítání dat pomocí `fetch()` a jejich vykreslování           |
| 6. Autentizace  | Přihlašování a autorizace zápisových operací                  |
| 7. Administrace | Formuláře pro vytváření, editaci a mazání záznamů             |
| 8. Média        | Implementace uploadu, validace a distribuce souborů           |
| 9. Prostředí    | Oddělení vývojových a produkčních služeb                      |
| 10. CI/CD       | Automatizované testování a nasazování                         |

Základ nového backendu lze inicializovat pomocí příkazu:

```
npm create cloudflare@latest -- muj-backend
```

Pro následnou práci s projektem slouží Wrangler:

```
npx wrangler login
npx wrangler dev
npx wrangler deploy
```

## **13. Celkové zhodnocení**

Jednoduchost infrastruktury

9/10

Modularita architektury

9/10

Přenositelnost řešení

9/10

Vhodnost pro menší obsahové weby

9/10

Škálovatelnost stávající datové vrstvy

5/10

Rozšiřitelnost autentizace

5/10

Orientační odborné hodnocení architektury na základě statické analýzy zdrojových souborů, nikoliv měření provozu.

Projekt Opavská hračka představuje velmi zajímavý vzor pro tvorbu menších dynamických webových aplikací bez klasického serverového zázemí. Jeho největší technologickou předností je kombinace statického frontendu, serverless aplikační logiky a nezávislého objektového úložiště.

Pro projekty typu ITWORKSHOP, školní weby, galerie studentských prací nebo vlastní vzdělávací portály bych rozhodně zvážil zejména tuto odvozenou koncepci:

## **Serverless Web Stack**

## **Astro + TypeScript + Tailwind**

Prezentační vrstva · GitHub Pages

REST API / JSON

## **Cloudflare Workers + Hono**

Serverless backend

**Cloudflare D1**

Relační databáze

**Cloudflare R2**

Objektové úložiště

**Workers KV**

Pomocná data a cache

**Turnstile**

Ochrana formulářů

GitHub Actions · CI/CD · Development / Production

Takto koncipované řešení by mohlo tvořit základ univerzální projektové šablony **Serverless Web Starter**, kterou by bylo možné opakovaně využívat při vytváření nových webových projektů, včetně studentských.

Analýza vychází ze skutečného zdrojového kódu dodaného archivu větve `Development`, zejména ze souborů `worker/src/index.js`, `worker/wrangler.toml`, `frontend/assets/admin.js` a `frontend/assets/gallery.js`. Neprováděl jsem živé provozní, zátěžové ani penetrační testy nasazené aplikace.