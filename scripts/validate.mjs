#!/usr/bin/env node
// Checks the catalogue for data errors. Run from the project root:
//
//   node scripts/validate.mjs            errors fail the run, warnings are listed
//   node scripts/validate.mjs --strict   warnings fail the run too
//
// It loads the same scripts as index.html, in the same order, inside a small
// stand-in for the browser, so it sees exactly the rows the page shows.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const strict = process.argv.includes("--strict");

// A do-nothing object that stands in for any DOM node, event or browser API.
function stub() {
  const fn = function () {};
  return new Proxy(fn, {
    get(_, key) {
      if (key === Symbol.toPrimitive) return () => 0;
      if (key === Symbol.iterator) return function* () {};
      if (key === "then") return undefined;
      return stub();
    },
    set: () => true,
    apply: () => stub(),
    construct: () => stub(),
  });
}

const storage = new Map();
const context = vm.createContext({
  console,
  document: stub(),
  window: stub(),
  localStorage: {
    getItem: (key) => (storage.has(key) ? storage.get(key) : null),
    setItem: (key, value) => storage.set(key, String(value)),
    removeItem: (key) => storage.delete(key),
  },
  fetch: () => Promise.reject(new Error("offline")),
  requestAnimationFrame: () => 0,
  cancelAnimationFrame: () => {},
  setTimeout: () => 0,
  clearTimeout: () => {},
});

const html = readFileSync(join(ROOT, "index.html"), "utf8");
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]);
for (const src of scripts) {
  let code = readFileSync(join(ROOT, src), "utf8");
  if (src === "js/app.js") {
    // Stop before the first paint: everything above it defines or adds data.
    const cut = code.indexOf("\npaintMastCode();");
    if (cut === -1) throw new Error("app.js: could not find the start of the first render");
    code = code.slice(0, cut);
  }
  vm.runInContext(code, context, { filename: src });
}

const { cars, gearCode } = vm.runInContext("({ cars: CARS, gearCode })", context);

const errors = [];
const warnings = [];
const label = (car) => `${car.id} (${car.brand} ${car.model} ${car.generation} ${car.variant})`;
const err = (car, message) => errors.push(`${label(car)}: ${message}`);
const warn = (car, message) => warnings.push(`${label(car)}: ${message}`);

const FUELS = new Set(["Petrol", "Diesel", "Hybrid", "Plug-in hybrid", "Electric", "LPG"]);
const DRIVES = new Set(["", "FWD", "RWD", "AWD", "4WD", "2WD", "6×6"]);
const NUMBERS = [
  "doors", "seats", "displacementCc", "cylinders", "powerKw", "powerPs", "torqueNm",
  "zeroToHundred", "topSpeedKmh", "weightKg", "economyL100", "co2", "lengthMm", "widthMm",
  "heightMm", "wheelbaseMm", "bootL", "tankL", "batteryKwh", "rangeKm", "energyKwh100",
];
const RANGES = {
  doors: [0, 5], // 0 for doorless cars such as the Ariel Atom
  seats: [1, 9],
  displacementCc: [500, 8400],
  cylinders: [2, 16],
  powerPs: [30, 2100],
  torqueNm: [50, 2500],
  zeroToHundred: [1.8, 30],
  topSpeedKmh: [90, 500],
  weightKg: [450, 3600],
  economyL100: [2, 30],
  co2: [0, 600],
  lengthMm: [2400, 6200],
  widthMm: [1400, 2300],
  heightMm: [1000, 2200],
  wheelbaseMm: [1800, 4000],
  bootL: [50, 2000],
  tankL: [20, 140],
  batteryKwh: [5, 220],
  rangeKm: [30, 1000],
  energyKwh100: [10, 40],
};

const ids = new Map();
const rows = new Map();
for (const car of cars) {
  for (const key of ["id", "brand", "model", "generation", "variant", "market"]) {
    if (typeof car[key] !== "string" || !car[key].trim()) err(car, `missing ${key}`);
  }
  if (ids.has(car.id)) err(car, "duplicate id");
  ids.set(car.id, car);

  if (!FUELS.has(car.fuel)) err(car, `unknown fuel "${car.fuel}"`);
  if (car.drivetrain != null && !DRIVES.has(car.drivetrain)) err(car, `unknown drive "${car.drivetrain}"`);
  // Power may be blank where the source was contradictory, but never half filled.
  if ((car.powerPs == null) !== (car.powerKw == null)) err(car, "power needs both kW and PS, or neither");

  for (const key of NUMBERS) {
    const value = car[key];
    if (value == null || value === "") continue;
    if (typeof value !== "number" || !Number.isFinite(value)) {
      err(car, `${key} is not a number (${JSON.stringify(value)})`);
      continue;
    }
    const range = RANGES[key];
    if (range && (value < range[0] || value > range[1])) err(car, `${key} ${value} is outside ${range[0]}–${range[1]}`);
  }

  // 1 kW = 1.35962 PS. Allow for each figure being rounded on its own.
  if (car.powerKw && car.powerPs && Math.abs(car.powerPs - car.powerKw * 1.35962) > 2.5) {
    err(car, `${car.powerKw} kW does not match ${car.powerPs} PS (expected about ${Math.round(car.powerKw * 1.35962)} PS)`);
  }

  if (car.years) {
    const match = /^(\d{4})(?:–(\d{4})?)?$/.exec(car.years);
    if (!match) err(car, `years "${car.years}" should be YYYY, YYYY– or YYYY–YYYY with an en dash`);
    else if (match[2] && Number(match[2]) < Number(match[1])) err(car, `years "${car.years}" end before they start`);
  }

  // Engine names that only ever mean diesel.
  const name = `${car.engine || ""} ${car.variant || ""}`;
  const dieselName = /\b(?:TDI|HDi|BlueHDi|CRDi|dCi|DDiS|BlueTEC|CDTI|TDCi|MultiJet|EcoBlue|JTDm?|D-4D)\b/i.test(name) || /\b\d{3}D\b/.test(name);
  if ((car.fuel === "Petrol" || car.fuel === "Electric") && dieselName) {
    warn(car, `"${name.trim()}" reads as a diesel engine but fuel is ${car.fuel}`);
  }

  if (car.fuel === "Electric") {
    if (car.cylinders) err(car, "electric car with a cylinder count: check the fuel");
    if (car.displacementCc) err(car, "electric car with an engine displacement: check the fuel");
    if (car.economyL100) err(car, "electric car with litres per 100 km");
  } else if (car.batteryKwh && car.fuel !== "Plug-in hybrid" && car.fuel !== "Hybrid") {
    warn(car, `${car.fuel} car with a battery capacity`);
  }

  if (car.body === "Coupe" && car.doors >= 4) warn(car, "coupe with four or more doors");
  if (car.wheelbaseMm && car.lengthMm && car.wheelbaseMm >= car.lengthMm) err(car, "wheelbase is not shorter than the length");

  const layout = /Inline-(\d)|\bV-?(\d{1,2})\b|Flat-(\d)|\bW(\d{2})\b/.exec(car.layout || "");
  if (layout && car.cylinders) {
    const count = Number(layout[1] || layout[2] || layout[3] || layout[4]);
    if (count !== car.cylinders) err(car, `layout "${car.layout}" has ${count} cylinders, row says ${car.cylinders}`);
  }

  // An engine named "2.0 ..." should displace roughly two litres.
  const litres = /^(\d\.\d)\b/.exec(car.engine || "");
  if (litres && car.displacementCc && Math.abs(car.displacementCc / 1000 - Number(litres[1])) > 0.16) {
    err(car, `engine "${car.engine}" does not match ${car.displacementCc} cc`);
  }

  // Combined CO₂ follows from fuel burned: roughly 23–24 g/km per L/100 km for
  // petrol and 26–27 for diesel. Hybrids sit inside the same band.
  if (car.economyL100 && car.co2 && car.fuel !== "Plug-in hybrid") {
    const ratio = car.co2 / car.economyL100;
    const [low, high] = car.fuel === "Diesel" ? [24, 29] : [20.5, 27];
    if (ratio < low || ratio > high) warn(car, `${car.co2} g/km does not fit ${car.economyL100} L/100 km (${ratio.toFixed(1)} g per litre-km)`);
  }

  if (car.transmission && gearCode(car.transmission) === car.transmission && !/^(e-CVT|CVT)$/.test(car.transmission)) {
    warn(car, `gearbox "${car.transmission}" has no short code in gearCode()`);
  }

  const signature = JSON.stringify({ ...car, id: undefined });
  if (rows.has(signature)) warn(car, `same figures as ${rows.get(signature)}`);
  else rows.set(signature, car.id);
}

const print = (title, list) => {
  if (!list.length) return;
  console.log(`\n${title} (${list.length})`);
  for (const line of list) console.log(`  ${line}`);
};
print("Errors", errors);
print("Warnings", warnings);
console.log(`\nChecked ${cars.length} rows: ${errors.length} errors, ${warnings.length} warnings.`);
process.exit(errors.length || (strict && warnings.length) ? 1 : 0);
