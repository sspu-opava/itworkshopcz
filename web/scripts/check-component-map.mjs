import { access, readFile } from "node:fs/promises";
import path from "node:path";

const projectDirectory = process.cwd();
const sourcePath = path.join(projectDirectory, "src/data/component-map.json");
const iconPath = path.join(projectDirectory, "src/data/icon-map.json");
const workspaceDirectory = path.resolve(projectDirectory, "..");
const sourceComponentsPath = path.join(workspaceDirectory, "reference/catalog-v1/src/components.json");
const assetRegistryPath = path.join(workspaceDirectory, "reference/itworkshop-agenti/design-system/spec/asset-registry.json");
const components = JSON.parse(await readFile(sourcePath, "utf8"));
const sourceComponents = JSON.parse(await readFile(sourceComponentsPath, "utf8"));
const icons = JSON.parse(await readFile(iconPath, "utf8"));
const assetRegistry = JSON.parse(await readFile(assetRegistryPath, "utf8"));
const allowedStatuses = new Set(["implemented", "demonstration", "deferred"]);
const ids = new Set();

if (components.length !== 38) throw new Error(`Expected 38 components in the map; received ${components.length}.`);

for (const component of components) {
  if (!component.id || ids.has(component.id)) throw new Error(`Missing or duplicate component id: ${component.id ?? "(empty)"}`);
  ids.add(component.id);
  if (!allowedStatuses.has(component.status)) throw new Error(`Invalid status for ${component.id}: ${component.status}`);
  if (!component.label || !component.contract || !component.note || !component.implementation) {
    throw new Error(`Component metadata is incomplete: ${component.id}`);
  }
  await access(path.join(projectDirectory, "src", component.implementation));
}

const sourceById = new Map(sourceComponents.map((component) => [component.id, component]));
for (const component of components) {
  const source = sourceById.get(component.id);
  if (!source || source.label !== component.label || source.contract !== component.contract) {
    throw new Error(`Component map no longer matches its source contract: ${component.id}`);
  }
}
if (sourceById.size !== ids.size || [...sourceById.keys()].some((id) => !ids.has(id))) {
  throw new Error("Component map IDs do not match the 38 reference patterns.");
}

const iconIds = new Set();
const registeredIcons = new Map(assetRegistry.assets.map((asset) => [asset.id, asset]));
for (const icon of icons) {
  if (!icon.id || iconIds.has(icon.id)) throw new Error(`Missing or duplicate icon id: ${icon.id ?? "(empty)"}`);
  iconIds.add(icon.id);
  const registered = registeredIcons.get(icon.id);
  if (!registered || registered.path !== icon.path || registered.sha256 !== icon.sha256) {
    throw new Error(`Icon map no longer matches its registered source: ${icon.id}`);
  }
  if (icon.group === "brand" || icon.title.toUpperCase().includes("ITWORKSHOP")) {
    throw new Error(`Brand assets and catalog sheets must not appear in the icon explorer: ${icon.id}`);
  }
}
if (icons.length !== 199) throw new Error(`Expected 199 registered icons for the explorer; received ${icons.length}.`);

console.log(`Component map and icon explorer are valid (${components.length} components, ${icons.length} icons).`);
