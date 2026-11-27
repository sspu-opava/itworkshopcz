import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = path.resolve(scriptDirectory, "..");
const workspaceDirectory = path.resolve(projectDirectory, "..");
const referenceDirectory = path.join(workspaceDirectory, "reference/itworkshop-agenti");
const registryPath = path.join(referenceDirectory, "design-system/spec/asset-registry.json");
const outputDirectory = path.join(projectDirectory, "public/assets");
const registry = JSON.parse(await readFile(registryPath, "utf8"));
const approvedAssets = [
  { source: "assets/logo-itworkshop.svg", output: "logo-itworkshop.svg" },
  { source: "assets/education/ikony/otazka.svg", output: "otazka.svg" },
  { source: "assets/education/ikony/tip.svg", output: "tip.svg" },
  { source: "assets/education/ikony/vysvetleni.svg", output: "vysvetleni.svg" },
  { source: "assets/education/ikony/zamysleni.svg", output: "zamysleni.svg" },
  { source: "assets/education/ikony/pozor.svg", output: "pozor.svg" },
  { source: "assets/education/ikony/experiment.svg", output: "experiment.svg" },
  { source: "assets/education/odrazky/odrazka-oko.svg", output: "odrazka-oko.svg" },
  { source: "assets/education/predely/predel-vlna.svg", output: "predel-vlna.svg" },
];
const checkOnly = process.argv.includes("--check");

for (const asset of approvedAssets) {
  const entry = registry.assets.find(({ path: registeredPath }) => registeredPath === asset.source);
  if (!entry) throw new Error(`SVG is missing from the registry: ${asset.source}`);

  const sourcePath = path.resolve(referenceDirectory, entry.path);
  const outputPath = path.resolve(outputDirectory, asset.output);
  const sourceBytes = await readFile(sourcePath);
  const sourceHash = createHash("sha256").update(sourceBytes).digest("hex");
  if (sourceHash !== entry.sha256) {
    throw new Error(`Source SHA-256 does not match the registry: ${asset.source}`);
  }

  if (checkOnly) {
    let outputBytes;
    try {
      outputBytes = await readFile(outputPath);
    } catch (error) {
      if (error.code === "ENOENT") {
        throw new Error(`Published SVG is missing: public/assets/${asset.output}`);
      }
      throw error;
    }
    const outputHash = createHash("sha256").update(outputBytes).digest("hex");
    if (outputHash !== entry.sha256) {
      throw new Error(`Published SVG differs from its registered source: ${asset.output}`);
    }
  } else {
    await mkdir(outputDirectory, { recursive: true });
    await copyFile(sourcePath, outputPath);
    console.log(`Synced ${asset.source} (${sourceHash}).`);
  }
}

if (checkOnly) console.log("Published SVG assets match the canonical registry.");
