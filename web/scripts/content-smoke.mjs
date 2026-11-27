import assert from "node:assert/strict";
import { access, mkdir, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = path.resolve(scriptDirectory, "..");
const workspaceDirectory = path.resolve(projectDirectory, "..");
const devUrl = process.env.ITW_CONTENT_DEV_URL ?? "http://127.0.0.1:4321";
const productionUrl = process.env.ITW_CONTENT_PROD_URL;
const screenshotDirectory = path.join(workspaceDirectory, "docs/screenshots/etapa-3");
const widths = [320, 390, 768, 1100, 1440];
const detailRoutes = [
  { route: "/materialy/nebezpecna-hesla/", title: "(Ne)Bezpečná hesla", quizCount: 3 },
  { route: "/materialy/rgb-jak-namichat-barvy/", title: "Jak namíchat barvy", quizCount: 3 },
  { route: "/navody/hraci-kostka-v-pythonu/", title: "Jednoduchá aplikace v Pythonu", quizCount: 0 },
  { route: "/kvizy/hardware/", title: "Kvíz o hardware", quizCount: 4 },
];
const indexRoutes = [
  { route: "/materialy/", title: "Výukové materiály", hrefs: ["/materialy/nebezpecna-hesla/", "/materialy/rgb-jak-namichat-barvy/"] },
  { route: "/navody/", title: "Návody", hrefs: ["/navody/hraci-kostka-v-pythonu/"] },
  { route: "/kvizy/", title: "Kvízy", hrefs: ["/kvizy/hardware/"] },
];
const pageErrors = [];
const consoleErrors = [];
const externalRequests = [];
const unexpectedHttpErrors = [];

await mkdir(screenshotDirectory, { recursive: true });
const browser = await chromium.launch({ channel: "msedge", headless: true });

function watchPage(page) {
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("response", (response) => {
    if (response.status() >= 400) unexpectedHttpErrors.push({ status: response.status(), url: response.url() });
  });
  page.on("request", (request) => {
    const requestUrl = new URL(request.url());
    if (["http:", "https:"].includes(requestUrl.protocol) && !["127.0.0.1", "localhost"].includes(requestUrl.hostname)) {
      externalRequests.push(request.url());
    }
  });
}

async function checkDraftPage(page, { route, title, quizCount }) {
  const response = await page.goto(new URL(route, devUrl).href, { waitUntil: "networkidle" });
  assert.equal(response?.status(), 200, `${route} should be available as a local editorial preview.`);
  assert.equal(await page.locator("h1").count(), 1, `${route} should have one page heading.`);
  assert.equal(await page.locator("h1").innerText(), title);
  assert.equal(await page.locator('html[lang="cs"]').count(), 1);
  assert.equal(await page.locator('meta[name="robots"][content="noindex, nofollow"]').count(), 1, "Draft detail pages should request no indexing.");
  assert.match(await page.locator(".content-review-note").innerText(), /lidskou kontrolu|rozpracované/i);
  assert.equal(await page.locator(".quiz-preview__question").count(), quizCount, `${route} should preserve its reference quiz questions.`);

  const anchorCheck = await page.evaluate(() => {
    const ids = [...document.querySelectorAll("[id]")].map((element) => element.id);
    const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
    const broken = [...document.querySelectorAll('.itw-toc a[href^="#"]')]
      .map((link) => link.getAttribute("href").slice(1))
      .filter((id) => !document.getElementById(decodeURIComponent(id)));
    return { duplicates: [...new Set(duplicates)], broken };
  });
  assert.deepEqual(anchorCheck.duplicates, [], `${route} should not contain duplicate ids.`);
  assert.deepEqual(anchorCheck.broken, [], `${route} table of contents should link to existing sections.`);

  if (quizCount > 0) {
    const firstAnswer = page.locator(".quiz-preview__question details").first();
    const summary = firstAnswer.locator("summary");
    await summary.focus();
    await page.keyboard.press("Enter");
    assert.notEqual(await firstAnswer.getAttribute("open"), null, "Native answer disclosure should open from the keyboard.");
    await page.keyboard.press("Space");
    assert.equal(await firstAnswer.getAttribute("open"), null, "Native answer disclosure should close from the keyboard.");
  }

  for (const width of widths) {
    await page.setViewportSize({ width, height: 1000 });
    const layout = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
    }));
    assert.ok(layout.document <= width && layout.body <= width, `Horizontal overflow on ${route} at ${width}px: ${JSON.stringify(layout)}`);
    if (width === 390 || width === 1440) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.evaluate(() => {
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      });
      const screenshotPath = path.join(screenshotDirectory, `${route.split("/").filter(Boolean).join("-")}-${width}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: true });
      console.log(`PASS ${route} ${width}px · ${screenshotPath}`);
    }
  }
}

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await context.newPage();
  watchPage(page);

  const homepageResponse = await page.goto(devUrl, { waitUntil: "networkidle" });
  assert.equal(homepageResponse?.status(), 200, "Homepage should be available in dev.");
  for (const route of ["/materialy/", "/navody/", "/kvizy/"]) {
    assert.ok(await page.locator(`.format-card h3 a[href="${route}"]`).count(), `Homepage should link to ${route}.`);
  }

  for (const { route, title, hrefs } of indexRoutes) {
    const response = await page.goto(new URL(route, devUrl).href, { waitUntil: "networkidle" });
    assert.equal(response?.status(), 200, `${route} should be available in dev.`);
    assert.equal(await page.locator("h1").innerText(), title);
    const cardHrefs = await page.locator(".content-index__card h2 a").evaluateAll((links) => links.map((link) => link.getAttribute("href")));
    assert.deepEqual(cardHrefs, hrefs, `${route} should list only its local draft content for review.`);
    assert.equal(await page.locator('meta[name="robots"][content="noindex, nofollow"]').count(), 1, "Editorial indexes should request no indexing.");
  }

  for (const detail of detailRoutes) await checkDraftPage(page, detail);

  await page.goto(new URL(detailRoutes[2].route, devUrl).href, { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute("href")), "#obsah", "Skip link should be the first keyboard focus.");
  await page.keyboard.press("Enter");
  assert.equal(new URL(page.url()).hash, "#obsah", "Keyboard skip link should reach the main content.");

  const requestErrors = unexpectedHttpErrors.filter(({ status, url }) => !(status === 404 && url === `${devUrl}/stranka-ktera-neexistuje/`));
  assert.deepEqual(pageErrors, [], "Content pages should produce no page errors.");
  assert.deepEqual(consoleErrors, [], "Content pages should produce no console errors.");
  assert.deepEqual(requestErrors, [], "Content pages should make no unexpected failing requests.");
  assert.deepEqual(externalRequests, [], "Local content pages should not make external network requests.");
  console.log("PASS dev content · 4 migrated items · draft indexes · quiz disclosures · keyboard · 320/390/768/1100/1440px · local-only requests");

  if (productionUrl) {
    for (const { route, title } of indexRoutes) {
      const response = await page.goto(new URL(route, productionUrl).href, { waitUntil: "networkidle" });
      assert.equal(response?.status(), 200, `${route} should exist in the static production preview.`);
      assert.equal(await page.locator("h1").innerText(), title);
      assert.equal(await page.locator(".content-index__card").count(), 0, `${route} must not expose draft cards in production.`);
      assert.match(await page.locator("main").innerText(), /žádný schválený a zveřejněný materiál/i);
    }
    for (const { route } of detailRoutes) {
      const response = await page.goto(new URL(route, productionUrl).href, { waitUntil: "networkidle" });
      assert.equal(response?.status(), 404, `${route} draft detail must not be emitted in production.`);
    }
    assert.deepEqual(unexpectedHttpErrors.filter(({ status }) => status !== 404), [], "Production preview should not have unexpected HTTP errors.");
    console.log("PASS production preview · approved-only indexes · draft detail routes return 404");
  }
} finally {
  await browser.close();
}

const distDirectory = path.join(projectDirectory, "dist");
const publicText = [];
async function collectPublicText(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) await collectPublicText(entryPath);
    else if (/\.(html|css|js|json|svg|xml|txt)$/i.test(entry.name)) publicText.push(await readFile(entryPath, "utf8"));
  }
}

await collectPublicText(distDirectory);
const combinedOutput = publicText.join("\n");
for (const unpublishedText of [
  "(Ne)Bezpečná hesla",
  "Jak namíchat barvy",
  "Jednoduchá aplikace v Pythonu",
  "Kvíz o hardware",
  "Která součástka má na starosti provádění instrukcí a výpočtů v běžném počítači?",
  "correctPairs",
]) {
  assert.ok(!combinedOutput.includes(unpublishedText), `Production output must not contain unpublished content or quiz keys: ${unpublishedText}`);
}
for (const route of [
  "materialy/nebezpecna-hesla/index.html",
  "materialy/rgb-jak-namichat-barvy/index.html",
  "navody/hraci-kostka-v-pythonu/index.html",
  "kvizy/hardware/index.html",
]) {
  await assert.rejects(access(path.join(distDirectory, route)), `${route} must not be generated for a draft.`);
}
console.log("PASS static output · no draft titles or detail files in dist HTML");
