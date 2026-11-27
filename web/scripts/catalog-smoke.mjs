import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = path.resolve(scriptDirectory, "..");
const workspaceDirectory = path.resolve(projectDirectory, "..");
const baseUrl = process.env.ITW_CATALOG_BASE_URL ?? "http://127.0.0.1:4321/design-system/";
const screenshotDirectory = path.join(workspaceDirectory, "docs/screenshots/etapa-2");
const registryPath = path.join(workspaceDirectory, "reference/itworkshop-agenti/design-system/spec/asset-registry.json");
const pageErrors = [];
const consoleErrors = [];
const externalRequests = [];
const httpErrors = [];
const widths = [320, 390, 768, 1440];
const registry = JSON.parse(await readFile(registryPath, "utf8"));
const question = registry.assets.find(({ path: assetPath }) => assetPath === "assets/education/ikony/otazka.svg");
assert.ok(question, "The original question icon must be present in the asset registry.");
const sourceBytes = await readFile(path.join(workspaceDirectory, "reference/itworkshop-agenti", question.path));

await mkdir(screenshotDirectory, { recursive: true });
const browser = await chromium.launch({ channel: "msedge", headless: true });

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1100 } });
  try {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  } catch {
    // Clipboard testing will still accept the component's visible selection fallback.
  }
  const page = await context.newPage();
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") consoleErrors.push(message.text()); });
  page.on("response", (response) => { if (response.status() >= 400) httpErrors.push({ status: response.status(), url: response.url() }); });
  page.on("request", (request) => {
    const requestUrl = new URL(request.url());
    if (["http:", "https:"].includes(requestUrl.protocol) && !["127.0.0.1", "localhost"].includes(requestUrl.hostname)) externalRequests.push(request.url());
  });

  const response = await page.goto(baseUrl, { waitUntil: "networkidle" });
  assert.equal(response?.status(), 200, "The design-system route should be available during Astro dev.");
  assert.equal(await page.locator('meta[name="robots"][content="noindex,nofollow"]').count(), 1);
  assert.equal(await page.locator("[data-component-card]").count(), 38, "The catalog should contain all mapped patterns.");
  assert.match(await page.locator("#itw-icon-count").innerText(), /24 z 199 ikon/);
  await page.keyboard.press("Tab");
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute("href")), "#obsah", "The skip link should be the first keyboard focus.");
  const disclosure = page.locator("#component-Disclosure .itw-disclosure");
  await disclosure.locator("summary").focus();
  await page.keyboard.press("Enter");
  assert.equal(await disclosure.getAttribute("open"), "");
  await page.keyboard.press("Enter");
  assert.equal(await disclosure.getAttribute("open"), null, "Native disclosure should toggle by keyboard.");

  const cards = page.locator("[data-component-card]");
  const search = page.locator("#itw-component-search");
  await search.fill("TipBlock");
  assert.equal(await page.locator("[data-component-card]:visible").count(), 1);
  assert.equal(await cards.filter({ has: page.getByText("TipBlock", { exact: true }) }).count(), 1);
  await search.fill("");
  await page.locator("#itw-status-filter").selectOption("deferred");
  assert.equal(await page.locator("[data-component-card]:visible").count(), 1, "Only the deferred AppPreview pattern should remain.");
  assert.equal(await page.locator("#component-AppPreview").isVisible(), true);
  await page.locator("#itw-status-filter").selectOption("all");
  await page.locator("#itw-family-filter").selectOption({ label: "Ovládací prvky" });
  assert.equal(await page.locator("[data-component-card]:visible").count(), 4);
  await page.locator("#itw-family-filter").selectOption("all");

  await page.locator("#itw-theme-toggle").click();
  assert.equal(await page.locator("html").getAttribute("data-itw-theme"), "dark");
  assert.equal(await page.locator("#itw-theme-toggle").getAttribute("aria-pressed"), "true");
  await page.locator("#itw-theme-toggle").click();
  assert.equal(await page.locator("html").getAttribute("data-itw-theme"), "light");

  const buttonCard = page.locator("#component-Button");
  await buttonCard.getByRole("button", { name: "Spustit ukázkovou akci" }).click();
  assert.equal(await buttonCard.locator("[role=status]").innerText(), "Ukázková akce byla spuštěna.");

  const codeButtons = page.locator("[data-copy-code]");
  assert.equal(await codeButtons.count(), 2, "The catalog should show two isolated CodeBlock instances.");
  assert.ok(await page.locator("[data-code-content] .itw-code-token").count() > 0, "Python syntax should be highlighted with safe text tokens.");
  const expectedFirstCode = 'jmeno = "svět"\nprint(f"Ahoj, {jmeno}!")';
  assert.equal(await page.locator("[data-itw-code-block]").nth(0).locator("[data-code-content]").textContent(), expectedFirstCode, "The first code block should contain source text only.");
  await codeButtons.nth(0).click();
  await page.waitForFunction(() => (document.querySelectorAll("[data-copy-status]")[0]?.textContent?.length ?? 0) > 0);
  const firstCodeStatus = page.locator("[data-itw-code-block]").nth(0).locator("[data-copy-status]");
  assert.match(await firstCodeStatus.innerText(), /zkopírovan|vybraný/i);
  const expectedSecondCode = "vysledek = 2 + 2\nprint(vysledek)";
  assert.equal(await page.locator("[data-itw-code-block]").nth(1).locator("[data-code-content]").textContent(), expectedSecondCode, "The second code block should not include line numbers.");
  await codeButtons.nth(1).click();
  await page.waitForFunction(() => (document.querySelectorAll("[data-copy-status]")[1]?.textContent?.length ?? 0) > 0);
  const secondCodeStatus = page.locator("[data-itw-code-block]").nth(1).locator("[data-copy-status]");
  assert.match(await secondCodeStatus.innerText(), /zkopírovan|vybraný/i);
  if ((await secondCodeStatus.innerText()).includes("zkopírovan")) {
    const copiedCode = await page.evaluate(() => navigator.clipboard.readText());
    assert.equal(copiedCode.replace(/\r\n/g, "\n"), expectedSecondCode, "Copied code should match the source without line numbers.");
  }
  assert.equal(await page.locator("[data-component-card]").evaluateAll((elements) => new Set(elements.map((element) => element.id)).size), 38, "Each mapped component card should have a distinct anchor.");
  assert.equal(await page.locator("[data-itw-code-block]").evaluateAll((blocks) => blocks.every((block) => !block.id && !block.querySelector("[id]"))), true, "Multiple CodeBlock instances should not depend on colliding IDs.");

  await page.locator("#itw-icon-search").fill(question.id);
  assert.match(await page.locator("#itw-icon-count").innerText(), /1 z 1 ikon/);
  const downloadUrl = `${new URL(baseUrl).origin}/__design-system/${question.path}?download=1`;
  const downloadResponse = await context.request.get(downloadUrl);
  assert.equal(downloadResponse.status(), 200, "Registered original icon should be downloadable.");
  assert.match(downloadResponse.headers()["content-type"] ?? "", /image\/svg\+xml/);
  assert.match(downloadResponse.headers()["content-disposition"] ?? "", /attachment; filename="otazka\.svg"/);
  const downloadedBytes = await downloadResponse.body();
  assert.deepEqual(downloadedBytes, sourceBytes, "Downloaded SVG bytes should match the untouched original.");
  assert.equal(createHash("sha256").update(downloadedBytes).digest("hex"), question.sha256);
  const missingAsset = await context.request.get(`${new URL(baseUrl).origin}/__design-system/assets/not-registered.svg`);
  assert.equal(missingAsset.status(), 404, "The dev endpoint should reject unregistered files.");

  await page.goto(baseUrl, { waitUntil: "networkidle" });
  for (const width of widths) {
    await page.setViewportSize({ width, height: 1000 });
    const layout = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
    }));
    assert.ok(layout.document <= width && layout.body <= width, `Horizontal overflow at ${width}px: ${JSON.stringify(layout)}`);
    if (width === 1440 || width === 390) {
      await page.evaluate(() => window.scrollTo(0, 0));
      const screenshotPath = path.join(screenshotDirectory, `catalog-${width}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: width === 1440 });
      console.log(`PASS ${width}px · ${screenshotPath}`);
    }
  }

  assert.deepEqual(pageErrors, [], "The catalog should produce no page errors.");
  assert.deepEqual(consoleErrors, [], "The catalog should produce no console errors.");
  assert.deepEqual(httpErrors.filter(({ status }) => status !== 404), [], "No unexpected asset or route errors should occur.");
  assert.deepEqual(externalRequests, [], "The catalog should not contact external services.");
  console.log("PASS catalog filters · theme · multiple CodeBlock instances · icon download integrity · 320/390/768/1440px · local-only requests");
} finally {
  await browser.close();
}
