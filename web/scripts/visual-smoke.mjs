import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = path.resolve(scriptDirectory, "..");
const workspaceDirectory = path.resolve(projectDirectory, "..");
const baseUrl = process.env.ITW_BASE_URL ?? "http://127.0.0.1:4321";
const screenshotDirectory = path.join(workspaceDirectory, "docs/screenshots/etapa-1");
const viewportWidths = [320, 390, 768, 1440];
const pageErrors = [];
const consoleErrors = [];
const externalRequests = [];
const httpErrors = [];

await mkdir(screenshotDirectory, { recursive: true });
const browser = await chromium.launch({ channel: "msedge", headless: true });

try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("response", (response) => {
    if (response.status() >= 400) httpErrors.push({ status: response.status(), url: response.url() });
  });
  page.on("request", (request) => {
    const requestUrl = new URL(request.url());
    if (requestUrl.protocol === "http:" || requestUrl.protocol === "https:") {
      if (requestUrl.hostname !== "127.0.0.1" && requestUrl.hostname !== "localhost") {
        externalRequests.push(request.url());
      }
    }
  });

  await page.goto(baseUrl, { waitUntil: "networkidle" });
  assert.equal(await page.locator("main > section.intro h1").count(), 1, "Homepage should contain one main heading.");
  assert.equal(await page.locator('html[lang="cs"]').count(), 1, "Document language should be Czech.");
  assert.equal(await page.locator('header img[src="/assets/logo-itworkshop.svg"]').count(), 1);
  assert.equal(await page.locator('img[src="/assets/otazka.svg"]').count(), 1);

  const missingAnchors = await page.locator("a[href^='#']").evaluateAll((anchors) =>
    anchors
      .map((anchor) => anchor.getAttribute("href"))
      .filter((href) => href.length > 1 && !document.querySelector(href)),
  );
  assert.deepEqual(missingAnchors, [], "Every on-page navigation link should have a target.");
  await page.keyboard.press("Tab");
  const firstFocus = await page.evaluate(() => {
    const activeElement = document.activeElement;
    const style = getComputedStyle(activeElement);
    return {
      href: activeElement.getAttribute("href"),
      outlineStyle: style.outlineStyle,
      outlineWidth: style.outlineWidth,
    };
  });
  assert.equal(firstFocus.href, "#obsah", "The skip link should receive the first keyboard focus.");
  assert.equal(firstFocus.outlineStyle, "solid", "Keyboard focus should have a visible outline.");
  await page.keyboard.press("Enter");
  assert.equal(new URL(page.url()).hash, "#obsah", "The keyboard skip link should reach main content.");

  for (const width of viewportWidths) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(baseUrl, { waitUntil: "networkidle" });
    const layout = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth,
      body: document.body.scrollWidth,
      height: document.documentElement.scrollHeight,
    }));
    assert.ok(
      layout.document <= width && layout.body <= width,
      `Horizontal overflow at ${width}px: ${JSON.stringify(layout)}`,
    );

    const screenshotPath = path.join(screenshotDirectory, `homepage-${width}.png`);
    await page.screenshot({ path: screenshotPath, fullPage: true });
    console.log(`PASS ${width}px · ${layout.height}px tall · ${screenshotPath}`);
  }

  assert.deepEqual(consoleErrors, [], "Homepage should produce no console errors.");
  const consoleErrorsBeforeNotFound = consoleErrors.length;
  const notFoundUrl = `${baseUrl}/stranka-ktera-neexistuje/`;
  const notFoundResponse = await page.goto(notFoundUrl, {
    waitUntil: "networkidle",
  });
  assert.equal(notFoundResponse?.status(), 404, "Unknown routes should return the custom 404 page.");
  assert.match(await page.locator("main").innerText(), /nepodařilo najít/i);
  assert.ok((await page.locator('a[href="/"]').count()) >= 1, "404 should link back to the homepage.");

  assert.deepEqual(pageErrors, [], "Browser should report no page or console errors.");
  assert.deepEqual(
    httpErrors.filter(({ status, url }) => status !== 404 || url !== notFoundUrl),
    [],
    "Only the intentionally requested 404 document may return an HTTP error.",
  );
  assert.ok(
    consoleErrors.length - consoleErrorsBeforeNotFound <= 1,
    "The expected 404 response may add at most one browser resource message.",
  );
  assert.deepEqual(externalRequests, [], "Local pages should not make external network requests.");
  console.log("PASS 404 page · no JavaScript errors · no unexpected HTTP errors or external requests");
} finally {
  await browser.close();
}
