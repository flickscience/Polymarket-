import { readFile } from "node:fs/promises";

const path = new URL("../registry/projects.json", import.meta.url);
const registry = JSON.parse(await readFile(path, "utf8"));

if (registry.schemaVersion !== 1 || !Array.isArray(registry.projects)) {
  throw new Error("Invalid project registry envelope");
}
const ids = new Set();
for (const project of registry.projects) {
  for (const key of ["id", "name", "category", "status", "description"]) {
    if (typeof project[key] !== "string" || !project[key].trim()) {
      throw new Error(`Project entry missing required string: ${key}`);
    }
  }
  if (ids.has(project.id)) throw new Error(`Duplicate project id: ${project.id}`);
  ids.add(project.id);
  if (!["proposed", "approved", "building", "validating", "operational", "maintenance", "retired"].includes(project.status)) {
    throw new Error(`Unsupported lifecycle status for ${project.id}: ${project.status}`);
  }
}
console.log(`Validated ${registry.projects.length} project registry entr(y/ies).`);
