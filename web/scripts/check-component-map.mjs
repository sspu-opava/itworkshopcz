import { access, readFile } from "node:fs/promises";
import path from "node:path";

const projectDirectory = process.cwd();
const sourcePath = path.join(projectDirectory, "src/data/component-map.json");
const components = JSON.parse(await readFile(sourcePath, "utf8"));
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

console.log(`Component map is valid (${components.length} unique entries).`);
