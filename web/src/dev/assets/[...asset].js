import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Local development endpoint: serve only registered SVG bytes and verify each request.
const projectDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const referenceDirectory = path.join(path.resolve(projectDirectory, ".."), "reference/itworkshop-agenti");
const registryPath = path.join(referenceDirectory, "design-system/spec/asset-registry.json");

export const prerender = false;

export async function GET({ params, request }) {
  const requestPath = params.asset;
  if (!requestPath) return new Response("Not found", { status: 404 });

  const registry = JSON.parse(await readFile(registryPath, "utf8"));
  const entry = registry.assets.find((asset) => asset.path === requestPath);
  if (!entry) return new Response("Not found", { status: 404 });

  const sourcePath = path.resolve(referenceDirectory, entry.path);
  const relativePath = path.relative(referenceDirectory, sourcePath);
  if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
    return new Response("Not found", { status: 404 });
  }

  let svg;
  try {
    svg = await readFile(sourcePath);
  } catch {
    return new Response("Not found", { status: 404 });
  }

  const digest = createHash("sha256").update(svg).digest("hex");
  if (digest !== entry.sha256) {
    return new Response("Registered asset integrity check failed", { status: 409 });
  }

  const headers = new Headers({
    "Content-Type": "image/svg+xml; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  if (new URL(request.url).searchParams.has("download")) {
    const filename = path.basename(entry.path).replace(/[\r\n"\\]/g, "_");
    headers.set("Content-Disposition", `attachment; filename="${filename}"`);
  }
  return new Response(svg, { status: 200, headers });
}
