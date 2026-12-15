// Loads the catalogue the way index.html does: the same scripts, in the same
// order, inside a small stand-in for the browser. Used by validate.mjs and
// assign-ids.mjs, so both see exactly the rows the page shows.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

export function loadCatalogue() {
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

  return vm.runInContext("({ cars: CARS, gearCode, numbers: CAR_NUMBERS })", context);
}
