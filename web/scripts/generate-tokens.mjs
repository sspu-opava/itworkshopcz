import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectDirectory = path.resolve(scriptDirectory, "..");
const workspaceDirectory = path.resolve(projectDirectory, "..");
const sourcePath = path.join(
  workspaceDirectory,
  "reference/itworkshop-agenti/design-system/spec/tokens.json",
);
const outputPath = path.join(projectDirectory, "src/styles/tokens.css");
const tokenModel = JSON.parse(await readFile(sourcePath, "utf8"));

const primitiveDeclarations = Object.entries(tokenModel.primitive).map(
  ([name, value]) => `  --${name}: ${value};`,
);
const semanticDeclarations = Object.entries(tokenModel.semantic).map(
  ([name, value]) => {
    const tokenReference = value.match(/^\{([^}]+)\}$/)?.[1];
    const cssValue = tokenReference ? `var(--${tokenReference})` : value;
    return `  --itw-${name}: ${cssValue};`;
  },
);
const darkDeclarations = Object.entries(tokenModel.themes.dark).map(
  ([name, value]) => {
    const cssValue = value.startsWith("#") ? value : `var(--${value})`;
    return `  --itw-${name}: ${cssValue};`;
  },
);

const generatedCss = [
  "/* Generated from the canonical design-system/spec/tokens.json. */",
  ":root {",
  ...primitiveDeclarations,
  ...semanticDeclarations,
  "}",
  '[data-itw-theme="dark"] {',
  ...darkDeclarations,
  "}",
  "",
].join("\n");

if (process.argv.includes("--check")) {
  let currentCss = "";
  try {
    currentCss = await readFile(outputPath, "utf8");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }

  if (currentCss !== generatedCss) {
    console.error("Generated token CSS is out of date. Run npm run tokens:generate.");
    process.exitCode = 1;
  } else {
    console.log("Design tokens match the canonical JSON source.");
  }
} else {
  await writeFile(outputPath, generatedCss, "utf8");
  console.log("Generated src/styles/tokens.css from the canonical token JSON.");
}
