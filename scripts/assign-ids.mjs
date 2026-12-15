#!/usr/bin/env node
// Gives every catalogue row that has no ID number the next free number, and
// writes js/car-ids.js. Run it from the project root after adding rows:
//
//   node scripts/assign-ids.mjs
//
// Numbers are permanent. A number is never changed or given to another row,
// even when its row is deleted, so a number quoted in a suggestion or request
// always means the same car. New rows are numbered in brand, model, generation
// and variant order, after the highest number in use.

import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { loadCatalogue, ROOT } from "./load-catalogue.mjs";

const FIRST = 10001;
const { cars, numbers } = loadCatalogue();
const registry = { ...numbers };
const used = Object.values(registry);
let next = Math.max(FIRST - 1, ...used) + 1;

const text = (value) => String(value ?? "");
const fresh = cars
  .filter((car) => !car.requested && !(car.id in registry))
  .sort((a, b) =>
    ["brand", "model", "generation", "variant", "id"].reduce(
      (order, key) => order || text(a[key]).localeCompare(text(b[key]), "en", { numeric: true, sensitivity: "base" }),
      0,
    ),
  );
const seen = new Set();
for (const car of fresh) {
  if (seen.has(car.id)) continue;
  seen.add(car.id);
  registry[car.id] = next;
  next += 1;
}

const lines = Object.entries(registry)
  .sort((a, b) => a[1] - b[1])
  .map(([id, number]) => `  ${JSON.stringify(id)}: ${number},`);
writeFileSync(
  join(ROOT, "js/car-ids.js"),
  `// Fixed ID numbers for catalogue rows, keyed by row id. A variant's ID is the
// lowest number among its rows. Numbers are never changed or reused. Add numbers
// for new rows with: node scripts/assign-ids.mjs
const CAR_NUMBERS = {
${lines.join("\n")}
};
`,
);
console.log(seen.size ? `Numbered ${seen.size} new rows, up to ${next - 1}.` : "Every row already has a number.");
