const BODY_VARIANTS = new Set([
  "318i",
  "320i",
  "328i",
  "330i",
  "335i",
  "340i",
  "318d",
  "320d",
  "325d",
  "330d",
  "335d",
  "330e",
]);

const COLUMNS = [
  { key: "compare", label: "Compare", numeric: false, width: "7.6rem" },
  { key: "brand", label: "Brand", numeric: false, width: "9.4rem" },
  { key: "model", label: "Model", numeric: false, width: "7rem" },
  { key: "generation", label: "Code / year", numeric: false, title: "Chassis code, or the model year when the car has no code", width: "9.2rem" },
  { key: "variant", label: "Variant", numeric: false, width: "8.5rem" },
  { key: "body", label: "Body", numeric: false, width: "6.4rem" },
  { key: "years", label: "Year", numeric: false, width: "7.2rem" },
  { key: "powerPs", label: "Power", numeric: true, delta: true, desc: true, width: "8rem" },
  { key: "torqueNm", label: "Torque", numeric: true, delta: true, desc: true, width: "7.2rem" },
  { key: "fuel", label: "Fuel", numeric: false, width: "6.2rem" },
  { key: "doors", label: "Doors", numeric: true, width: "4.6rem" },
  { key: "drivetrain", label: "Drive", numeric: false, width: "5.6rem" },
  { key: "transmission", label: "Gearbox", numeric: false, width: "7.4rem" },
  { key: "zeroToHundred", label: "0–62", numeric: true, delta: true, title: "Official 0–100 km/h, which is 0–62 mph", width: "7.6rem" },
  { key: "topSpeedKmh", label: "Top speed", numeric: true, delta: true, desc: true, width: "8.2rem" },
  { key: "layout", label: "Config", numeric: false, title: "Engine or motor configuration", width: "8.8rem" },
  { key: "tankL", label: "Tank", numeric: true, desc: true, title: "Published fuel tank", width: "5.6rem" },
  { key: "batteryKwh", label: "Battery", numeric: true, desc: true, title: "Published battery capacity", width: "6.6rem" },
  { key: "rangeKm", label: "Range", numeric: true, desc: true, title: "Published range, or tank divided by the published combined consumption", width: "7.4rem" },
  { key: "economy", label: "Economy", numeric: true, title: "Published combined consumption. Electric rows use kWh/100 km, or miles per kWh when mpg is selected", width: "8rem" },
];

const UNIT_DEFAULTS = {
  power: "ps",
  torque: "nm",
  speed: "kmh",
  distance: "km",
  economy: "l100",
  volume: "l",
  weight: "kg",
  length: "mm",
};

const UNIT_PRESETS = {
  metric: { ...UNIT_DEFAULTS },
  uk: { power: "hp", torque: "lbft", speed: "mph", distance: "mi", economy: "mpguk", volume: "galuk", weight: "lb", length: "in" },
  us: { power: "hp", torque: "lbft", speed: "mph", distance: "mi", economy: "mpgus", volume: "galus", weight: "lb", length: "in" },
};

const state = {
  brand: "all",
  query: "",
  sortKey: "powerPs",
  sortDir: "desc",
  selectedId: null,
  compareIds: [],
  focusId: null,
  expanded: false,
  onlyCompared: false,
  detailBody: {},
  detailGear: {},
  openRows: {},
  openGens: {},
  groupBy: localStorage.getItem("car-ledger-group") === "variant" ? "variant" : "generation",
  columnFilters: {},
  openFilter: null,
  filterQuery: "",
  units: loadUnits(),
  unitsOpen: false,
  favourites: loadFavourites(),
  favouritesOnly: false,
  brandsOpen: false,
};

function loadUnits() {
  try {
    const saved = JSON.parse(localStorage.getItem("car-ledger-units") || "");
    if (saved && typeof saved === "object") return { ...UNIT_DEFAULTS, ...saved };
  } catch {
    /* keep the metric defaults */
  }
  return { ...UNIT_DEFAULTS };
}

function loadFavourites() {
  try {
    const saved = JSON.parse(localStorage.getItem("car-ledger-favourites") || "[]");
    if (Array.isArray(saved)) return new Set(saved.filter((id) => typeof id === "string"));
  } catch {
    /* keep an empty list */
  }
  return new Set();
}

function saveFavourites() {
  localStorage.setItem("car-ledger-favourites", JSON.stringify([...state.favourites]));
}

const CAR_PHOTOS = {
  ...(typeof CAR_PHOTO_FILES === "undefined" ? {} : CAR_PHOTO_FILES),
  "BMW|3 Series|F30": "BMW 3-Series F30 China 2015-04-12.jpg",
  "Honda|S2000|AP1": "Honda S2000 front 20080214.jpg",
  "Honda|S2000|AP2": "Honda S2000 front 20080214.jpg",
  "Porsche|911|992": "Porsche 992 Carrera S coupe IMG 5838.jpg",
  "Mazda|MX-5|ND": "Mazda MX-5 (ND) IMG 7331.jpg",
  "Fiat|500|312": "Fiat 500 2007 (2012-07-14).JPG",
  "Peugeot|206|206": "2002 Peugeot 206 LX 1.4 Front.jpg",
  "Audi|TT|8N": "Audi TT 1. Gen. (2007-05-06 03b).JPG",
  "BMW|3 Series|E92|335i": "BMW 335i Coupé.JPG",
};

function applyTheme(theme) {
  const next = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("car-ledger-theme", next);
  const button = document.querySelector("#theme-toggle");
  if (button) button.textContent = "Theme";
}

applyTheme(localStorage.getItem("car-ledger-theme") || "light");
document.querySelector("#theme-toggle").addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

const brandBoxes = document.querySelector("#brand-boxes");
const modelInput = document.querySelector("#model");
const rowsEl = document.querySelector("#rows");
const headEl = document.querySelector("#results thead");
const emptyEl = document.querySelector("#empty");
const countEl = document.querySelector("#result-count");
const compareEl = document.querySelector("#compare-status");
const sheetEl = document.querySelector("#sheet");
const boardEl = document.querySelector("#compare-board");
const tableEl = document.querySelector("#results");
const tableScroll = document.querySelector(".table-scroll");
const unitsToggle = document.querySelector("#units-toggle");
const unitsPanel = document.querySelector("#units-panel");
const popover = document.querySelector("#filter-popover");
const filterSearch = document.querySelector("#filter-search");
const filterOptions = document.querySelector("#filter-options");

function addBodyStyles() {
  const extras = [];
  for (const car of CARS) {
    const base = car.variant.replace(" xDrive", "");
    if (car.generation !== "F30" || !BODY_VARIANTS.has(base) || car.body !== "Sedan") continue;
    extras.push(asBody(car, "Touring"), asBody(car, "Gran Turismo"));
  }
  CARS.push(...extras);
}

function asBody(car, body) {
  const touring = body === "Touring";
  return {
    ...car,
    id: `${car.id}-${touring ? "touring" : "gran-turismo"}`,
    body,
    doors: 5,
    generation: touring ? "F31" : "F34",
    lengthMm: touring ? car.lengthMm : 4824,
    widthMm: touring ? car.widthMm : 1828,
    heightMm: touring ? car.heightMm : 1508,
    wheelbaseMm: touring ? car.wheelbaseMm : 2920,
    bootL: touring ? 495 : 520,
    weightKg: null,
    economyL100: null,
    co2: null,
    zeroToHundred: null,
    topSpeedKmh: null,
  };
}

function addLexus() {
  const shared = {
    brand: "Lexus",
    model: "IS",
    generation: "XE10",
    phase: "XE10",
    variant: "IS 200",
    seats: 5,
    tankL: 70,
    market: "Europe",
    engine: "1G-FE",
    layout: "Inline-6",
    displacementCc: 1988,
    cylinders: 6,
    powerKw: 114,
    powerPs: 155,
    torqueNm: 195,
    fuel: "Petrol",
    drivetrain: "RWD",
    wheelbaseMm: 2670,
  };
  CARS.push(
    {
      ...shared,
      id: "lexus-is200-sedan-6mt",
      body: "Sedan",
      doors: 4,
      years: "1999–2005",
      transmission: "6-speed manual",
      zeroToHundred: 9.5,
      topSpeedKmh: 215,
      weightKg: null,
      // 29.1 mpg combined in the Lexus UK launch release.
      economyL100: 9.7,
      co2: null,
      lengthMm: 4400,
      widthMm: 1720,
      heightMm: 1410,
      bootL: 400,
    },
    {
      ...shared,
      id: "lexus-is200-sedan-4at",
      body: "Sedan",
      doors: 4,
      years: "1999–2005",
      transmission: "4-speed automatic",
      zeroToHundred: 11.2,
      topSpeedKmh: 205,
      weightKg: null,
      // Not in the Lexus UK material found: Carfolio's figures for the automatic.
      economyL100: 9.8,
      co2: 234,
      lengthMm: 4400,
      widthMm: 1720,
      heightMm: 1410,
      bootL: 400,
    },
    {
      ...shared,
      id: "lexus-is200-sportcross-6mt",
      body: "SportCross",
      doors: 5,
      years: "2001–2005",
      transmission: "6-speed manual",
      zeroToHundred: 9.5,
      topSpeedKmh: 215,
      weightKg: 1430,
      economyL100: 9.8,
      co2: 233,
      lengthMm: 4505,
      widthMm: 1725,
      heightMm: 1430,
      bootL: 340,
    },
  );
}

function addE90() {
  const sedan = { body: "Sedan", generation: "E90", doors: 4, lengthMm: 4531, widthMm: 1817, heightMm: 1421, wheelbaseMm: 2760 };
  const touring = { body: "Touring", generation: "E91", doors: 5, lengthMm: 4527, widthMm: 1817, heightMm: 1418, wheelbaseMm: 2760 };
  const shared = { brand: "BMW", model: "3 Series", phase: "LCI", years: "2008–2012", seats: 5, market: "Europe", drivetrain: "RWD" };
  const models = [
    ["318i", "N43", "Inline-4", 1995, 4, 105, 143, 190, "Petrol", 460, { sprint: [9.1, 9.5], top: [210, 210], econ: [5.9, 6], co2: [142, 144], kg: [1360, 1430] }, { sprint: [9.9, 10.4], top: [210, 210], econ: [6.4, 6.5], co2: [152, 156], kg: [1390, 1460] }],
    ["320i", "N43", "Inline-4", 1995, 4, 125, 170, 210, "Petrol", 460, { sprint: [8.2, 8.4], top: [228, 226], econ: [6.1, 6.2], co2: [146, 148], kg: [1370, 1430] }, { sprint: [8.9, 9.2], top: [226, 224], econ: [6.5, 6.7], co2: [156, 160], kg: [1400, 1460] }],
    ["325i", "N53", "Inline-6", 2996, 6, 160, 218, 270, "Petrol", 460, { sprint: [6.7, 6.9], top: [250, 248], econ: [7.1, 7.2], co2: [170, 173], kg: [1430, 1510] }, { sprint: [7.1, 7.3], top: [248, 246], econ: [7.1, 7.2], co2: [170, 173], kg: [1460, 1540] }],
    ["330i", "N53", "Inline-6", 2996, 6, 200, 272, 320, "Petrol", 460, { sprint: [6.1, 6.2], top: [250, 250], econ: [7.2, 7.3], co2: [173, 175], kg: [1480, 1530] }, { sprint: [6.3, 6.4], top: [250, 250], econ: [7.2, 7.4], co2: [173, 178], kg: [1495, 1555] }],
    ["335i", "N54", "Inline-6 twin-turbo", 2979, 6, 225, 306, 400, "Petrol", 450, { sprint: [5.6, 5.7], top: [250, 250], econ: [9.1, 9.3], co2: [218, 222], kg: [1535, 1615] }, { sprint: [5.8, 5.9], top: [250, 250], econ: [9.2, 9.3], co2: [221, 223], kg: [1550, 1630] }],
    ["318d", "N47", "Inline-4 turbo", 1995, 4, 105, 143, 300, "Diesel", 460, { sprint: [9.3, 9.6], top: [210, 210], econ: [4.7, 4.8], co2: [123, 125], kg: [1430, 1505] }, { sprint: [9.4, 9.7], top: [210, 210], econ: [5.4, 5.6], co2: [144, 146], kg: [1445, 1520] }],
    ["320d", "N47", "Inline-4 turbo", 1995, 4, 130, 177, 350, "Diesel", 460, { sprint: [7.9, 8.1], top: [230, 228], econ: [4.8, 4.9], co2: [128, 130], kg: [1430, 1505] }, { sprint: [8, 8.3], top: [228, 226], econ: [5.4, 5.6], co2: [144, 146], kg: [1445, 1520] }],
    ["325d", "M57", "Inline-6 turbo", 2993, 6, 145, 197, 400, "Diesel", 460, { sprint: [7.4, 7.6], top: [235, 233], econ: [5.7, 6], co2: [153, 155], kg: [1525, 1590] }, { sprint: [7.6, 7.7], top: [233, 231], econ: [6.2, 6.5], co2: [164, 165], kg: [1535, 1600] }],
    ["330d", "N57", "Inline-6 turbo", 2993, 6, 180, 245, 520, "Diesel", 460, { sprint: [6.1, 6.2], top: [250, 250], econ: [5.7, 5.9], co2: [152, 155], kg: [1535, 1600] }, { sprint: [6.2, 6.3], top: [250, 250], econ: [6.2, 6.3], co2: [164, 165], kg: [1550, 1615] }],
    ["335d", "M57", "Inline-6 twin-turbo", 2993, 6, 210, 286, 580, "Diesel", 450, null, { sprint: [6, 6.1], top: [250, 250], econ: [6.7, 6.8], co2: [177, 178], kg: [1580, 1645] }],
  ];
  for (const [variant, engine, layout, displacementCc, cylinders, powerKw, powerPs, torqueNm, fuel, bootL, manual, auto] of models) {
    for (const [transmission, figures] of [["6-speed manual", manual], ["6-speed automatic", auto]]) {
      if (!figures) continue;
      [sedan, touring].forEach((shape, index) => {
        const gear = transmission === "6-speed manual" ? "6mt" : "6at";
        CARS.push({
          ...shared,
          ...shape,
          id: `${shape.generation.toLowerCase()}-${variant}-${gear}`.replaceAll(" ", ""),
          variant,
          engine,
          layout,
          displacementCc,
          cylinders,
          powerKw,
          powerPs,
          torqueNm,
          fuel,
          transmission,
          bootL,
          zeroToHundred: figures.sprint[index],
          topSpeedKmh: figures.top[index],
          economyL100: figures.econ[index],
          co2: figures.co2[index],
          weightKg: figures.kg[index],
        });
      });
    }
  }
}

function addMore() {
  const audi = { brand: "Audi", model: "A4", generation: "B9", phase: "B9", years: "2015–2019", seats: 5, market: "Europe" };
  const sedan = { body: "Sedan", doors: 4, lengthMm: 4726, widthMm: 1842, heightMm: 1427, wheelbaseMm: 2820 };
  const avant = { body: "Avant", doors: 5, lengthMm: 4725, widthMm: 1842, heightMm: 1434, wheelbaseMm: 2820, bootL: 505 };
  const tfsi = { fuel: "Petrol", layout: "Inline-4 turbo", cylinders: 4, drivetrain: "FWD", transmission: "7-speed S tronic" };
  const tdi = { fuel: "Diesel", engine: "2.0 TDI", layout: "Inline-4 turbo", displacementCc: 1968, cylinders: 4, drivetrain: "FWD" };
  const audiCars = [
    ["a4-14-tfsi", "1.4 TFSI", { ...tfsi, engine: "1.4 TFSI", displacementCc: 1395, powerKw: 110, powerPs: 150, torqueNm: 250 }, sedan, { zeroToHundred: 8.9, topSpeedKmh: 210, economyL100: 4.9, co2: 114, weightKg: 1320 }],
    ["a4-14-tfsi", "1.4 TFSI", { ...tfsi, engine: "1.4 TFSI", displacementCc: 1395, powerKw: 110, powerPs: 150, torqueNm: 250 }, avant, { zeroToHundred: 8.9, topSpeedKmh: 210 }],
    ["a4-20-tfsi", "2.0 TFSI", { ...tfsi, engine: "2.0 TFSI", displacementCc: 1984, powerKw: 140, powerPs: 190, torqueNm: 320 }, sedan, { zeroToHundred: 7.3, topSpeedKmh: 240, economyL100: 4.8, co2: 109 }],
    ["a4-20-tfsi", "2.0 TFSI", { ...tfsi, engine: "2.0 TFSI", displacementCc: 1984, powerKw: 140, powerPs: 190, torqueNm: 320 }, avant, { zeroToHundred: 7.5, topSpeedKmh: 238, economyL100: 5, co2: 114 }],
    ["a4-20-tfsi-quattro", "2.0 TFSI quattro", { ...tfsi, engine: "2.0 TFSI", displacementCc: 1984, powerKw: 185, powerPs: 252, torqueNm: 370, drivetrain: "AWD" }, sedan, { zeroToHundred: 5.8, topSpeedKmh: 250 }],
    ["a4-20-tfsi-quattro", "2.0 TFSI quattro", { ...tfsi, engine: "2.0 TFSI", displacementCc: 1984, powerKw: 185, powerPs: 252, torqueNm: 370, drivetrain: "AWD" }, avant, { zeroToHundred: 6, topSpeedKmh: 250 }],
    ["a4-20-tdi-150", "2.0 TDI 150", { ...tdi, powerKw: 110, powerPs: 150, torqueNm: 320, transmission: "7-speed S tronic" }, sedan, { zeroToHundred: 8.7, topSpeedKmh: 219 }],
    ["a4-20-tdi-150", "2.0 TDI 150", { ...tdi, powerKw: 110, powerPs: 150, torqueNm: 320, transmission: "7-speed S tronic" }, avant, { zeroToHundred: 9, topSpeedKmh: 213 }],
    ["a4-20-tdi-150", "2.0 TDI 150", { ...tdi, powerKw: 110, powerPs: 150, torqueNm: 320, transmission: "6-speed manual" }, sedan, { economyL100: 3.8, co2: 99 }],
    ["a4-20-tdi-150", "2.0 TDI 150", { ...tdi, powerKw: 110, powerPs: 150, torqueNm: 320, transmission: "6-speed manual" }, avant, { economyL100: 4, co2: 104 }],
    ["a4-20-tdi-ultra", "2.0 TDI ultra", { ...tdi, powerKw: 110, powerPs: 150, torqueNm: 320, transmission: "6-speed manual" }, sedan, { economyL100: 3.7, co2: 95 }],
    ["a4-20-tdi-ultra", "2.0 TDI ultra", { ...tdi, powerKw: 110, powerPs: 150, torqueNm: 320, transmission: "6-speed manual" }, avant, { economyL100: 3.8, co2: 99 }],
    ["a4-20-tdi-190", "2.0 TDI 190", { ...tdi, powerKw: 140, powerPs: 190, torqueNm: 400, transmission: "7-speed S tronic" }, sedan, { zeroToHundred: 7.7, topSpeedKmh: 237, economyL100: 4.1, co2: 107 }],
    ["a4-20-tdi-190", "2.0 TDI 190", { ...tdi, powerKw: 140, powerPs: 190, torqueNm: 400, transmission: "7-speed S tronic" }, avant, { zeroToHundred: 7.9, topSpeedKmh: 231, economyL100: 4.2, co2: 109 }],
  ];
  for (const [id, variant, engine, shape, figures] of audiCars) {
    CARS.push({ ...audi, ...engine, ...shape, ...figures, id: `${id}-${shape.body === "Sedan" ? "sd" : "av"}-${engine.transmission === "6-speed manual" ? "6mt" : "7s"}`, variant });
  }

  const benz = {
    brand: "Mercedes-Benz",
    model: "C-Class",
    generation: "W205",
    phase: "W205",
    years: "2014–2018",
    body: "Sedan",
    doors: 4,
    seats: 5,
    market: "Europe",
    drivetrain: "RWD",
    layout: "Inline-4 turbo",
    cylinders: 4,
    lengthMm: 4686,
    widthMm: 1810,
    heightMm: 1442,
    wheelbaseMm: 2840,
    bootL: 480,
  };
  const benzCars = [
    ["c180", "C 180", "1.6 turbo", 1595, 115, 156, 250, "Petrol", "6-speed manual", 8.2, 225, 1395],
    ["c180", "C 180", "1.6 turbo", 1595, 115, 156, 250, "Petrol", "7-speed automatic", 8.5, 223, 1425],
    ["c200", "C 200", "2.0 turbo", 1991, 135, 184, 300, "Petrol", "6-speed manual", 7.5, 237, 1445],
    ["c200", "C 200", "2.0 turbo", 1991, 135, 184, 300, "Petrol", "7-speed automatic", 7.3, 235, 1465],
    ["c250", "C 250", "2.0 turbo", 1991, 155, 211, 350, "Petrol", "7-speed automatic", 6.6, 250, 1480],
    ["c220", "C 220 BlueTEC", "2.1 turbo", 2143, 125, 170, 400, "Diesel", "6-speed manual", 8.1, 234, 1550],
    ["c220", "C 220 BlueTEC", "2.1 turbo", 2143, 125, 170, 400, "Diesel", "7-speed automatic", 7.8, 233, 1570],
  ];
  for (const [slug, variant, engine, displacementCc, powerKw, powerPs, torqueNm, fuel, transmission, zeroToHundred, topSpeedKmh, weightKg] of benzCars) {
    const gear = transmission.startsWith("6-speed") ? "6mt" : "7at";
    CARS.push({ ...benz, id: `w205-${slug}-${gear}`, variant, engine, displacementCc, powerKw, powerPs, torqueNm, fuel, transmission, zeroToHundred, topSpeedKmh, weightKg });
  }

  const golf = {
    brand: "Volkswagen",
    model: "Golf",
    generation: "Mk7",
    phase: "Mk7",
    years: "2013–2017",
    body: "Hatchback",
    doors: 5,
    seats: 5,
    market: "Europe",
    drivetrain: "FWD",
    fuel: "Petrol",
    engine: "2.0 TSI",
    layout: "Inline-4 turbo",
    displacementCc: 1984,
    cylinders: 4,
    torqueNm: 350,
  };
  const golfCars = [
    ["gti", "GTI", 162, 220, "6-speed manual", 6.5, 246, 6, 139, 1351],
    ["gti", "GTI", 162, 220, "6-speed DSG", null, 246, 6.4, 148, null],
    ["gti-performance", "GTI Performance", 169, 230, "6-speed manual", 6.4, 250, 6, 139, null],
    ["gti-performance", "GTI Performance", 169, 230, "6-speed DSG", null, 250, 6.5, 150, null],
  ];
  for (const [slug, variant, powerKw, powerPs, transmission, zeroToHundred, topSpeedKmh, economyL100, co2, weightKg] of golfCars) {
    const gear = transmission === "6-speed manual" ? "6mt" : "dsg";
    CARS.push({ ...golf, id: `golf7-${slug}-${gear}`, variant, powerKw, powerPs, transmission, zeroToHundred, topSpeedKmh, economyL100, co2, weightKg });
  }
}

function addAudiVw() {
  const golfShape = { body: "Hatchback", doors: 5, lengthMm: 4255, widthMm: 1799, heightMm: 1452, wheelbaseMm: 2637, bootL: 380 };
  const golf = { brand: "Volkswagen", model: "Golf", generation: "Mk7", phase: "Mk7", years: "2013–2017", seats: 5, market: "Europe", drivetrain: "FWD", ...golfShape };
  const petrol = { fuel: "Petrol", layout: "Inline-4 turbo", cylinders: 4 };
  const diesel = { fuel: "Diesel", layout: "Inline-4 turbo", cylinders: 4 };
  const golfRows = [
    ["12-85", "1.2 TSI 85", { ...petrol, engine: "1.2 TSI", displacementCc: 1197, powerKw: 63, powerPs: 85, torqueNm: 160, transmission: "5-speed manual" }, { zeroToHundred: 11.9, topSpeedKmh: 179, economyL100: 4.9, co2: 113 }],
    ["12-105", "1.2 TSI 105", { ...petrol, engine: "1.2 TSI", displacementCc: 1197, powerKw: 77, powerPs: 105, torqueNm: 175, transmission: "6-speed manual" }, { zeroToHundred: 10.2, topSpeedKmh: 192, economyL100: 4.9, co2: 114 }],
    ["12-105", "1.2 TSI 105", { ...petrol, engine: "1.2 TSI", displacementCc: 1197, powerKw: 77, powerPs: 105, torqueNm: 175, transmission: "7-speed DSG" }, { topSpeedKmh: 192, economyL100: 4.8, co2: 112 }],
    ["14-122", "1.4 TSI 122", { ...petrol, engine: "1.4 TSI", displacementCc: 1395, powerKw: 90, powerPs: 122, torqueNm: 200, transmission: "6-speed manual" }, { zeroToHundred: 9.3, topSpeedKmh: 203, economyL100: 5.2, co2: 120 }],
    ["14-122", "1.4 TSI 122", { ...petrol, engine: "1.4 TSI", displacementCc: 1395, powerKw: 90, powerPs: 122, torqueNm: 200, transmission: "7-speed DSG" }, { topSpeedKmh: 203, economyL100: 5, co2: 116 }],
    ["14-140", "1.4 TSI 140", { ...petrol, engine: "1.4 TSI", displacementCc: 1395, powerKw: 103, powerPs: 140, torqueNm: 250, transmission: "6-speed manual" }, { zeroToHundred: 8.4, topSpeedKmh: 212, economyL100: 5.2, co2: 119 }],
    ["14-140", "1.4 TSI 140", { ...petrol, engine: "1.4 TSI", displacementCc: 1395, powerKw: 103, powerPs: 140, torqueNm: 250, transmission: "7-speed DSG" }, { topSpeedKmh: 212, economyL100: 5, co2: 116 }],
    ["14-act", "1.4 TSI ACT", { ...petrol, engine: "1.4 TSI", displacementCc: 1395, powerKw: 103, powerPs: 140, torqueNm: 250, transmission: "6-speed manual" }, { zeroToHundred: 8.4, topSpeedKmh: 212, economyL100: 4.7, co2: 109 }],
    ["14-act", "1.4 TSI ACT", { ...petrol, engine: "1.4 TSI", displacementCc: 1395, powerKw: 103, powerPs: 140, torqueNm: 250, transmission: "7-speed DSG" }, { topSpeedKmh: 212, economyL100: 4.7, co2: 109 }],
    ["16-105", "1.6 TDI 105", { ...diesel, engine: "1.6 TDI", displacementCc: 1598, powerKw: 77, powerPs: 105, torqueNm: 250, transmission: "5-speed manual" }, { zeroToHundred: 10.7, topSpeedKmh: 192, economyL100: 3.8, co2: 99 }],
    ["16-105", "1.6 TDI 105", { ...diesel, engine: "1.6 TDI", displacementCc: 1598, powerKw: 77, powerPs: 105, torqueNm: 250, transmission: "7-speed DSG" }, { topSpeedKmh: 192, economyL100: 3.9, co2: 102 }],
    ["16-bm", "1.6 TDI BlueMotion", { ...diesel, engine: "1.6 TDI", displacementCc: 1598, powerKw: 81, powerPs: 110, torqueNm: 250, transmission: "5-speed manual" }, { zeroToHundred: 10.5, topSpeedKmh: 202, economyL100: 3.2, co2: 85 }],
    ["20-150", "2.0 TDI 150", { ...diesel, engine: "2.0 TDI", displacementCc: 1968, powerKw: 110, powerPs: 150, torqueNm: 320, transmission: "6-speed manual" }, { zeroToHundred: 8.6, topSpeedKmh: 216, economyL100: 4.1, co2: 106 }],
    ["20-150", "2.0 TDI 150", { ...diesel, engine: "2.0 TDI", displacementCc: 1968, powerKw: 110, powerPs: 150, torqueNm: 320, transmission: "6-speed DSG" }, { topSpeedKmh: 216, economyL100: 4.4, co2: 117 }],
    ["gtd", "GTD", { ...diesel, engine: "2.0 TDI", displacementCc: 1968, powerKw: 135, powerPs: 184, torqueNm: 380, transmission: "6-speed manual", years: "2014–2017" }, { zeroToHundred: 7.5, topSpeedKmh: 227, economyL100: 4.2, co2: 109 }],
    ["gtd", "GTD", { ...diesel, engine: "2.0 TDI", displacementCc: 1968, powerKw: 135, powerPs: 184, torqueNm: 380, transmission: "6-speed DSG", years: "2014–2017" }, { topSpeedKmh: 227, economyL100: 4.5, co2: 119 }],
    ["r", "R", { ...petrol, engine: "2.0 TSI", displacementCc: 1984, powerKw: 221, powerPs: 300, torqueNm: 380, transmission: "6-speed manual", drivetrain: "AWD", years: "2014–2016" }, { zeroToHundred: 5.1, topSpeedKmh: 250, economyL100: 7.1, co2: 165 }],
    ["r", "R", { ...petrol, engine: "2.0 TSI", displacementCc: 1984, powerKw: 221, powerPs: 300, torqueNm: 380, transmission: "6-speed DSG", drivetrain: "AWD", years: "2014–2016" }, { zeroToHundred: 4.9, topSpeedKmh: 250, co2: 159 }],
    ["gte", "GTE", { fuel: "Plug-in hybrid", engine: "1.4 TSI", layout: "Inline-4 turbo", cylinders: 4, displacementCc: 1395, powerKw: 150, powerPs: 204, torqueNm: 350, transmission: "6-speed DSG", years: "2014–2017" }, { zeroToHundred: 7.6, topSpeedKmh: 215 }],
  ];
  for (const [slug, variant, engine, figures] of golfRows) {
    const gear = gearCode(engine.transmission).toLowerCase().replace(" ", "");
    CARS.push({ ...golf, ...engine, ...figures, id: `golf7-${slug}-${gear}`, variant });
  }

  const a3 = {
    brand: "Audi",
    model: "A3",
    generation: "8Y",
    phase: "8Y",
    years: "2020–",
    body: "Sportback",
    doors: 5,
    seats: 5,
    market: "Europe",
    drivetrain: "FWD",
    lengthMm: 4340,
    widthMm: 1820,
    heightMm: 1430,
    wheelbaseMm: 2640,
    bootL: 380,
  };
  const a3Rows = [
    ["35-tfsi", "35 TFSI", { fuel: "Petrol", engine: "1.5 TFSI", layout: "Inline-4 turbo", cylinders: 4, displacementCc: 1498, powerKw: 110, powerPs: 150, torqueNm: 250, transmission: "6-speed manual" }, { zeroToHundred: 8.4, topSpeedKmh: 224, weightKg: 1280 }],
    ["35-tfsi-mhev", "35 TFSI MHEV", { fuel: "Petrol", engine: "1.5 TFSI", layout: "Inline-4 turbo", cylinders: 4, displacementCc: 1498, powerKw: 110, powerPs: 150, torqueNm: 250, transmission: "7-speed S tronic" }, { zeroToHundred: 8.4, topSpeedKmh: 224 }],
    ["30-tdi", "30 TDI", { fuel: "Diesel", engine: "2.0 TDI", layout: "Inline-4 turbo", cylinders: 4, displacementCc: 1968, powerKw: 85, powerPs: 116, torqueNm: 300, transmission: "6-speed manual" }, { zeroToHundred: 10.1, topSpeedKmh: 206 }],
    ["35-tdi", "35 TDI", { fuel: "Diesel", engine: "2.0 TDI", layout: "Inline-4 turbo", cylinders: 4, displacementCc: 1968, powerKw: 110, powerPs: 150, torqueNm: 360, transmission: "7-speed S tronic" }, { zeroToHundred: 8.4, topSpeedKmh: 224 }],
  ];
  for (const [slug, variant, engine, figures] of a3Rows) {
    CARS.push({ ...a3, ...engine, ...figures, id: `a3-8y-${slug}`, variant });
  }

  const tsi265 = { fuel: "Petrol", engine: "2.0 TSI", layout: "Inline-4 turbo", cylinders: 4, powerKw: 195, powerPs: 265, drivetrain: "AWD", transmission: "7-speed DSG", seats: 5, doors: 5, market: "Europe", years: "2024–" };
  CARS.push(
    { ...tsi265, brand: "Volkswagen", model: "Tiguan", generation: "Mk3", phase: "Mk3", variant: "2.0 TSI 4MOTION", body: "SUV", id: "tiguan-20tsi-265", zeroToHundred: 5.9, topSpeedKmh: 242 },
    { ...tsi265, brand: "Volkswagen", model: "Tayron", generation: "Mk1", phase: "Mk1", variant: "2.0 TSI 4MOTION", body: "SUV", id: "tayron-20tsi-265", zeroToHundred: 6.3, topSpeedKmh: 240 },
    { ...tsi265, brand: "Volkswagen", model: "Passat", generation: "B9", phase: "B9", variant: "2.0 TSI 4MOTION", body: "Estate", id: "passat-b9-20tsi-265", zeroToHundred: 5.8, topSpeedKmh: 250 },
  );
}

function addRecent() {
  const europe = { market: "Europe", seats: 5 };
  CARS.push(
    {
      ...europe,
      brand: "Porsche",
      model: "911",
      generation: "992",
      phase: "992",
      years: "2019–2024",
      variant: "Carrera",
      body: "Coupe",
      doors: 2,
      seats: 4,
      engine: "3.0 biturbo",
      layout: "Flat-6 turbo",
      displacementCc: 2981,
      cylinders: 6,
      powerKw: 283,
      powerPs: 385,
      torqueNm: 450,
      fuel: "Petrol",
      drivetrain: "RWD",
      transmission: "8-speed PDK",
      zeroToHundred: 4.2,
      topSpeedKmh: 293,
      weightKg: 1505,
      lengthMm: 4519,
      widthMm: 1852,
      wheelbaseMm: 2450,
      id: "porsche-992-carrera",
    },
    {
      ...europe,
      brand: "Toyota",
      model: "GR Supra",
      generation: "A90",
      phase: "A90",
      years: "2019–",
      variant: "3.0",
      body: "Coupe",
      doors: 2,
      seats: 2,
      engine: "B58",
      layout: "Inline-6 turbo",
      displacementCc: 2998,
      cylinders: 6,
      powerKw: 250,
      powerPs: 340,
      torqueNm: 500,
      fuel: "Petrol",
      drivetrain: "RWD",
      transmission: "8-speed automatic",
      zeroToHundred: 4.3,
      topSpeedKmh: 250,
      weightKg: 1495,
      economyL100: 7.5,
      co2: 170,
      tankL: 52,
      lengthMm: 4379,
      widthMm: 1854,
      heightMm: 1292,
      wheelbaseMm: 2470,
      bootL: 290,
      id: "toyota-supra-a90-30",
    },
    {
      ...europe,
      brand: "Hyundai",
      model: "i30 N",
      generation: "PD",
      phase: "PD",
      years: "2021–2024",
      variant: "2.0 T-GDI",
      body: "Hatchback",
      doors: 5,
      engine: "Theta 2.0 T-GDI",
      layout: "Inline-4 turbo",
      displacementCc: 1998,
      cylinders: 4,
      powerKw: 184,
      powerPs: 250,
      torqueNm: 353,
      fuel: "Petrol",
      drivetrain: "FWD",
      transmission: "6-speed manual",
      zeroToHundred: 6.4,
      topSpeedKmh: 250,
      economyL100: 7.7,
      co2: 175,
      id: "hyundai-i30n-250-6mt",
    },
    {
      ...europe,
      brand: "Hyundai",
      model: "i30 N",
      generation: "PD",
      phase: "PD",
      years: "2021–2024",
      variant: "Performance",
      body: "Hatchback",
      doors: 5,
      engine: "Theta 2.0 T-GDI",
      layout: "Inline-4 turbo",
      displacementCc: 1998,
      cylinders: 4,
      powerKw: 206,
      powerPs: 280,
      torqueNm: 392,
      fuel: "Petrol",
      drivetrain: "FWD",
      transmission: "6-speed manual",
      zeroToHundred: 5.9,
      topSpeedKmh: 250,
      economyL100: 8.0,
      co2: 182,
      id: "hyundai-i30n-280-6mt",
    },
    {
      ...europe,
      brand: "Hyundai",
      model: "i30 N",
      generation: "PD",
      phase: "PD",
      years: "2021–2024",
      variant: "Performance",
      body: "Hatchback",
      doors: 5,
      engine: "Theta 2.0 T-GDI",
      layout: "Inline-4 turbo",
      displacementCc: 1998,
      cylinders: 4,
      powerKw: 206,
      powerPs: 280,
      torqueNm: 392,
      fuel: "Petrol",
      drivetrain: "FWD",
      transmission: "8-speed DCT",
      zeroToHundred: 5.4,
      topSpeedKmh: 250,
      economyL100: 8.4,
      co2: 191,
      id: "hyundai-i30n-280-dct",
    },
    {
      ...europe,
      brand: "Mazda",
      model: "MX-5",
      generation: "ND",
      phase: "ND",
      years: "2019–",
      variant: "1.5 Skyactiv-G",
      body: "Convertible",
      doors: 2,
      seats: 2,
      engine: "Skyactiv-G 1.5",
      layout: "Inline-4",
      displacementCc: 1496,
      cylinders: 4,
      powerKw: 97,
      powerPs: 132,
      torqueNm: 152,
      fuel: "Petrol",
      drivetrain: "RWD",
      transmission: "6-speed manual",
      zeroToHundred: 8.3,
      topSpeedKmh: 204,
      weightKg: 996,
      economyL100: 6.3,
      co2: 142,
      tankL: 45,
      lengthMm: 3915,
      widthMm: 1735,
      heightMm: 1225,
      wheelbaseMm: 2310,
      bootL: 130,
      id: "mazda-mx5-15",
    },
    {
      ...europe,
      brand: "Mazda",
      model: "MX-5",
      generation: "ND",
      phase: "ND",
      years: "2019–",
      variant: "2.0 Skyactiv-G",
      body: "Convertible",
      doors: 2,
      seats: 2,
      engine: "Skyactiv-G 2.0",
      layout: "Inline-4",
      displacementCc: 1998,
      cylinders: 4,
      powerKw: 135,
      powerPs: 184,
      torqueNm: 205,
      fuel: "Petrol",
      drivetrain: "RWD",
      transmission: "6-speed manual",
      zeroToHundred: 6.5,
      topSpeedKmh: 219,
      weightKg: 1025,
      economyL100: 6.9,
      tankL: 45,
      lengthMm: 3915,
      widthMm: 1735,
      heightMm: 1230,
      wheelbaseMm: 2310,
      bootL: 130,
      id: "mazda-mx5-20",
    },
    {
      ...europe,
      brand: "Alfa Romeo",
      model: "Giulia",
      generation: "952",
      phase: "952",
      years: "2016–",
      variant: "2.0 Turbo",
      body: "Sedan",
      doors: 4,
      engine: "2.0 Turbo",
      layout: "Inline-4 turbo",
      displacementCc: 1995,
      cylinders: 4,
      powerKw: 147,
      powerPs: 200,
      torqueNm: 330,
      fuel: "Petrol",
      drivetrain: "RWD",
      transmission: "8-speed automatic",
      zeroToHundred: 6.6,
      topSpeedKmh: 235,
      weightKg: 1429,
      id: "alfa-giulia-200",
    },
    {
      ...europe,
      brand: "Alfa Romeo",
      model: "Giulia",
      generation: "952",
      phase: "952",
      years: "2016–",
      variant: "Veloce",
      body: "Sedan",
      doors: 4,
      engine: "2.0 Turbo",
      layout: "Inline-4 turbo",
      displacementCc: 1995,
      cylinders: 4,
      powerKw: 206,
      powerPs: 280,
      torqueNm: 400,
      fuel: "Petrol",
      drivetrain: "RWD",
      transmission: "8-speed automatic",
      zeroToHundred: 5.7,
      topSpeedKmh: 240,
      id: "alfa-giulia-280",
    },
    {
      ...europe,
      brand: "Alfa Romeo",
      model: "Giulia",
      generation: "952",
      phase: "952",
      years: "2016–",
      variant: "Quadrifoglio",
      body: "Sedan",
      doors: 4,
      engine: "2.9 V6",
      layout: "V6 biturbo",
      displacementCc: 2891,
      cylinders: 6,
      powerKw: 375,
      powerPs: 510,
      torqueNm: 600,
      fuel: "Petrol",
      drivetrain: "RWD",
      transmission: "8-speed automatic",
      zeroToHundred: 3.9,
      topSpeedKmh: 307,
      id: "alfa-giulia-qv",
    },
    {
      ...europe,
      brand: "Ford",
      model: "Focus",
      generation: "Mk4",
      phase: "Mk4",
      years: "2019–2025",
      variant: "ST",
      body: "Hatchback",
      doors: 5,
      engine: "2.3 EcoBoost",
      layout: "Inline-4 turbo",
      cylinders: 4,
      powerKw: 206,
      powerPs: 280,
      torqueNm: 420,
      fuel: "Petrol",
      drivetrain: "FWD",
      transmission: "6-speed manual",
      zeroToHundred: 5.7,
      id: "ford-focus-st",
    },
    {
      ...europe,
      brand: "Honda",
      model: "Civic",
      generation: "FE",
      phase: "FE",
      years: "2022–",
      variant: "e:HEV",
      body: "Hatchback",
      doors: 5,
      engine: "2.0 i-MMD",
      layout: "Inline-4 hybrid",
      displacementCc: 1993,
      cylinders: 4,
      powerKw: 135,
      powerPs: 184,
      torqueNm: 315,
      fuel: "Hybrid",
      drivetrain: "FWD",
      transmission: "e-CVT",
      zeroToHundred: 7.8,
      topSpeedKmh: 180,
      weightKg: 1517,
      economyL100: 4.7,
      co2: 108,
      tankL: 40,
      lengthMm: 4551,
      widthMm: 1802,
      heightMm: 1408,
      wheelbaseMm: 2734,
      bootL: 410,
      id: "honda-civic-ehev",
    },
  );

  const octavia = {
    ...europe,
    brand: "Škoda",
    model: "Octavia",
    generation: "NX",
    phase: "NX",
    years: "2020–2024",
    body: "Liftback",
    doors: 5,
    lengthMm: 4689,
    widthMm: 1829,
    heightMm: 1470,
    wheelbaseMm: 2686,
    bootL: 600,
    tankL: 45,
  };
  const octaviaRows = [
    ["10tsi", "1.0 TSI", { fuel: "Petrol", engine: "1.0 TSI", layout: "Inline-3 turbo", cylinders: 3, displacementCc: 999, powerKw: 81, powerPs: 110, torqueNm: 200, drivetrain: "FWD", transmission: "6-speed manual" }, { zeroToHundred: 10.8, topSpeedKmh: 202 }],
    ["10tsi-dsg", "1.0 TSI", { fuel: "Petrol", engine: "1.0 TSI", layout: "Inline-3 turbo", cylinders: 3, displacementCc: 999, powerKw: 81, powerPs: 110, torqueNm: 200, drivetrain: "FWD", transmission: "7-speed DSG" }, { zeroToHundred: 10.5, topSpeedKmh: 202 }],
    ["15tsi", "1.5 TSI", { fuel: "Petrol", engine: "1.5 TSI", layout: "Inline-4 turbo", cylinders: 4, displacementCc: 1498, powerKw: 110, powerPs: 150, torqueNm: 250, drivetrain: "FWD", transmission: "6-speed manual" }, { zeroToHundred: 8.5, topSpeedKmh: 223 }],
    ["15tsi-dsg", "1.5 TSI", { fuel: "Petrol", engine: "1.5 TSI", layout: "Inline-4 turbo", cylinders: 4, displacementCc: 1498, powerKw: 110, powerPs: 150, torqueNm: 250, drivetrain: "FWD", transmission: "7-speed DSG" }, { zeroToHundred: 8.6, topSpeedKmh: 229 }],
    ["20tdi-85", "2.0 TDI", { fuel: "Diesel", engine: "2.0 TDI", layout: "Inline-4 turbo", cylinders: 4, displacementCc: 1968, powerKw: 85, powerPs: 116, torqueNm: 300, drivetrain: "FWD", transmission: "6-speed manual" }, { zeroToHundred: 10.2, topSpeedKmh: 214 }],
    ["20tdi-85-dsg", "2.0 TDI", { fuel: "Diesel", engine: "2.0 TDI", layout: "Inline-4 turbo", cylinders: 4, displacementCc: 1968, powerKw: 85, powerPs: 116, torqueNm: 250, drivetrain: "FWD", transmission: "7-speed DSG" }, { zeroToHundred: 10.6, topSpeedKmh: 214 }],
    ["20tdi-110", "2.0 TDI 150", { fuel: "Diesel", engine: "2.0 TDI", layout: "Inline-4 turbo", cylinders: 4, displacementCc: 1968, powerKw: 110, powerPs: 150, torqueNm: 340, drivetrain: "FWD", transmission: "6-speed manual" }, { zeroToHundred: 8.7, topSpeedKmh: 236 }],
    ["20tdi-110-dsg", "2.0 TDI 150", { fuel: "Diesel", engine: "2.0 TDI", layout: "Inline-4 turbo", cylinders: 4, displacementCc: 1968, powerKw: 110, powerPs: 150, torqueNm: 360, drivetrain: "FWD", transmission: "7-speed DSG" }, { zeroToHundred: 8.6, topSpeedKmh: 233 }],
    ["20tsi-4x4", "2.0 TSI 4x4", { fuel: "Petrol", engine: "2.0 TSI", layout: "Inline-4 turbo", cylinders: 4, displacementCc: 1984, powerKw: 140, powerPs: 190, torqueNm: 320, drivetrain: "AWD", transmission: "7-speed DSG", wheelbaseMm: 2680, tankL: 55 }, { zeroToHundred: 6.8, topSpeedKmh: 229 }],
  ];
  for (const [slug, variant, engine, figures] of octaviaRows) {
    CARS.push({ ...octavia, ...engine, ...figures, id: `skoda-octavia-${slug}`, variant });
  }
}

function addM3() {
  const shared = {
    brand: "BMW",
    model: "3 Series",
    generation: "F80",
    phase: "F80",
    years: "2014–2018",
    variant: "M3",
    body: "Sedan",
    doors: 4,
    seats: 5,
    market: "Europe",
    engine: "S55",
    layout: "Inline-6 biturbo",
    displacementCc: 2979,
    cylinders: 6,
    powerKw: 317,
    powerPs: 431,
    torqueNm: 550,
    fuel: "Petrol",
    drivetrain: "RWD",
    topSpeedKmh: 250,
    tankL: 60,
    lengthMm: 4671,
    widthMm: 1877,
    heightMm: 1424,
    wheelbaseMm: 2812,
    bootL: 480,
  };
  CARS.push(
    { ...shared, transmission: "6-speed manual", zeroToHundred: 4.3, weightKg: 1560, economyL100: 8.8, co2: 204, id: "bmw-m3-f80-6mt" },
    { ...shared, transmission: "7-speed M DCT", zeroToHundred: 4.1, weightKg: 1585, economyL100: 8.3, co2: 194, id: "bmw-m3-f80-dct" },
  );
}

function addElectric() {
  const europe = { market: "Europe", seats: 5, co2: 0 };
  const electric = [
    {
      ...europe,
      brand: "Volkswagen",
      model: "ID.3",
      generation: "MEB",
      phase: "MEB",
      years: "2020–",
      variant: "Pro Performance",
      body: "Hatchback",
      doors: 5,
      engine: "Rear motor",
      layout: "Single motor",
      powerKw: 150,
      powerPs: 204,
      torqueNm: 310,
      fuel: "Electric",
      drivetrain: "RWD",
      transmission: "1-speed gearbox",
      zeroToHundred: 7.3,
      topSpeedKmh: 160,
      batteryKwh: 58,
      batteryBasis: "Net battery energy",
      rangeKm: 426,
      rangeBasis: "WLTP maximum",
      lengthMm: 4261,
      widthMm: 1809,
      heightMm: 1552,
      wheelbaseMm: 2765,
      bootL: 385,
      id: "vw-id3-pro",
    },
    {
      ...europe,
      brand: "Volkswagen",
      model: "ID.3",
      generation: "MEB",
      phase: "MEB",
      years: "2020–",
      variant: "Pro S",
      body: "Hatchback",
      doors: 5,
      engine: "Rear motor",
      layout: "Single motor",
      powerKw: 150,
      powerPs: 204,
      torqueNm: 310,
      fuel: "Electric",
      drivetrain: "RWD",
      transmission: "1-speed gearbox",
      zeroToHundred: 7.9,
      topSpeedKmh: 160,
      batteryKwh: 77,
      batteryBasis: "Net battery energy",
      rangeKm: 549,
      rangeBasis: "WLTP maximum",
      lengthMm: 4261,
      widthMm: 1809,
      heightMm: 1552,
      wheelbaseMm: 2765,
      bootL: 385,
      id: "vw-id3-pros",
    },
    {
      ...europe,
      brand: "Hyundai",
      model: "Ioniq 5",
      generation: "NE",
      phase: "NE",
      years: "2021–",
      variant: "58 kWh",
      body: "SUV",
      doors: 5,
      engine: "Rear motor",
      layout: "Single motor",
      powerKw: 125,
      powerPs: 170,
      torqueNm: 350,
      fuel: "Electric",
      drivetrain: "RWD",
      transmission: "1-speed gearbox",
      zeroToHundred: 8.5,
      topSpeedKmh: 185,
      batteryKwh: 58,
      batteryBasis: "Published battery capacity",
      energyKwh100: 16.7,
      rangeKm: 384,
      rangeBasis: "WLTP, 19-inch wheels",
      id: "hyundai-ioniq5-58-rwd",
    },
    {
      ...europe,
      brand: "Hyundai",
      model: "Ioniq 5",
      generation: "NE",
      phase: "NE",
      years: "2021–",
      variant: "58 kWh AWD",
      body: "SUV",
      doors: 5,
      engine: "Front and rear motors",
      layout: "Dual motor",
      powerKw: 173,
      powerPs: 235,
      torqueNm: 605,
      fuel: "Electric",
      drivetrain: "AWD",
      transmission: "1-speed gearbox",
      zeroToHundred: 6.1,
      topSpeedKmh: 185,
      batteryKwh: 58,
      batteryBasis: "Published battery capacity",
      energyKwh100: 18.1,
      rangeKm: 360,
      rangeBasis: "WLTP, 19-inch wheels",
      id: "hyundai-ioniq5-58-awd",
    },
    {
      ...europe,
      brand: "Hyundai",
      model: "Ioniq 5",
      generation: "NE",
      phase: "NE",
      years: "2021–",
      variant: "72.6 kWh",
      body: "SUV",
      doors: 5,
      engine: "Rear motor",
      layout: "Single motor",
      powerKw: 160,
      powerPs: 217,
      torqueNm: 350,
      fuel: "Electric",
      drivetrain: "RWD",
      transmission: "1-speed gearbox",
      zeroToHundred: 7.4,
      topSpeedKmh: 185,
      batteryKwh: 72.6,
      batteryBasis: "Published battery capacity",
      energyKwh100: 16.8,
      rangeKm: 481,
      rangeBasis: "WLTP, 19-inch wheels",
      id: "hyundai-ioniq5-73-rwd",
    },
    {
      ...europe,
      brand: "Hyundai",
      model: "Ioniq 5",
      generation: "NE",
      phase: "NE",
      years: "2021–",
      variant: "72.6 kWh AWD",
      body: "SUV",
      doors: 5,
      engine: "Front and rear motors",
      layout: "Dual motor",
      powerKw: 225,
      powerPs: 305,
      torqueNm: 605,
      fuel: "Electric",
      drivetrain: "AWD",
      transmission: "1-speed gearbox",
      zeroToHundred: 5.2,
      topSpeedKmh: 185,
      batteryKwh: 72.6,
      batteryBasis: "Published battery capacity",
      energyKwh100: 17.7,
      rangeKm: 460,
      rangeBasis: "WLTP, 19-inch wheels",
      id: "hyundai-ioniq5-73-awd",
    },
    {
      ...europe,
      brand: "Porsche",
      model: "Taycan",
      generation: "J1",
      phase: "J1",
      years: "2019–2024",
      variant: "Turbo",
      body: "Sedan",
      doors: 4,
      seats: 4,
      engine: "Dual motor overboost",
      layout: "Dual motor",
      powerKw: 500,
      powerPs: 680,
      fuel: "Electric",
      drivetrain: "AWD",
      transmission: "2-speed gearbox",
      zeroToHundred: 3.2,
      topSpeedKmh: 260,
      energyKwh100: 26,
      rangeKm: 450,
      rangeBasis: "WLTP maximum",
      id: "porsche-taycan-turbo",
    },
    {
      ...europe,
      brand: "Porsche",
      model: "Taycan",
      generation: "J1",
      phase: "J1",
      years: "2019–2024",
      variant: "Turbo S",
      body: "Sedan",
      doors: 4,
      seats: 4,
      engine: "Dual motor overboost",
      layout: "Dual motor",
      powerKw: 560,
      powerPs: 761,
      fuel: "Electric",
      drivetrain: "AWD",
      transmission: "2-speed gearbox",
      zeroToHundred: 2.8,
      topSpeedKmh: 260,
      energyKwh100: 26.9,
      rangeKm: 412,
      rangeBasis: "WLTP maximum",
      id: "porsche-taycan-turbo-s",
    },
    {
      ...europe,
      brand: "BMW",
      model: "i4",
      generation: "G26",
      phase: "G26",
      years: "2021–",
      variant: "eDrive40",
      body: "Gran Coupe",
      doors: 5,
      engine: "Rear motor",
      layout: "Single motor",
      powerKw: 250,
      powerPs: 340,
      torqueNm: 430,
      fuel: "Electric",
      drivetrain: "RWD",
      transmission: "1-speed gearbox",
      zeroToHundred: 5.7,
      topSpeedKmh: 190,
      weightKg: 2050,
      batteryKwh: 80.7,
      batteryBasis: "Net battery energy",
      rangeKm: 590,
      rangeBasis: "WLTP maximum",
      lengthMm: 4783,
      widthMm: 1852,
      heightMm: 1448,
      wheelbaseMm: 2856,
      bootL: 470,
      id: "bmw-i4-edrive40",
    },
    {
      ...europe,
      brand: "Škoda",
      model: "Enyaq",
      generation: "MEB",
      phase: "MEB",
      years: "2021–",
      variant: "80 iV",
      body: "SUV",
      doors: 5,
      engine: "Rear motor",
      layout: "Single motor",
      powerKw: 150,
      powerPs: 204,
      torqueNm: 310,
      fuel: "Electric",
      drivetrain: "RWD",
      transmission: "1-speed gearbox",
      zeroToHundred: 8.6,
      topSpeedKmh: 160,
      batteryKwh: 77,
      batteryBasis: "Net battery energy",
      energyKwh100: 15.5,
      rangeKm: 536,
      rangeBasis: "WLTP",
      lengthMm: 4649,
      widthMm: 1879,
      heightMm: 1616,
      wheelbaseMm: 2765,
      id: "skoda-enyaq-80",
    },
  ];
  CARS.push(...electric);
}

function addEra() {
  const europe = { market: "Europe", seats: 5, fuel: "Petrol" };
  CARS.push(
    {
      ...europe,
      brand: "BMW",
      model: "3 Series",
      generation: "E46",
      phase: "E46",
      years: "2000–2005",
      variant: "330i",
      body: "Sedan",
      doors: 4,
      engine: "M54",
      layout: "Inline-6",
      displacementCc: 2979,
      cylinders: 6,
      powerKw: 170,
      powerPs: 231,
      torqueNm: 300,
      drivetrain: "RWD",
      transmission: "5-speed manual",
      zeroToHundred: 6.5,
      topSpeedKmh: 250,
      weightKg: 1505,
      lengthMm: 4471,
      widthMm: 1739,
      heightMm: 1415,
      wheelbaseMm: 2725,
      id: "e46-330i-5mt",
    },
    {
      ...europe,
      brand: "BMW",
      model: "3 Series",
      generation: "E46",
      phase: "E46",
      years: "2000–2006",
      variant: "M3",
      body: "Coupe",
      doors: 2,
      seats: 4,
      engine: "S54",
      layout: "Inline-6",
      displacementCc: 3246,
      cylinders: 6,
      powerKw: 252,
      powerPs: 343,
      torqueNm: 365,
      drivetrain: "RWD",
      transmission: "6-speed manual",
      zeroToHundred: 5.2,
      topSpeedKmh: 250,
      economyL100: 11.9,
      id: "e46-m3-6mt",
    },
    {
      ...europe,
      brand: "Honda",
      model: "S2000",
      generation: "AP1",
      phase: "AP1",
      years: "1999–2003",
      variant: "S2000",
      body: "Convertible",
      doors: 2,
      seats: 2,
      engine: "2.0 VTEC",
      layout: "Inline-4",
      displacementCc: 1997,
      cylinders: 4,
      powerKw: 177,
      powerPs: 240,
      torqueNm: 208,
      drivetrain: "RWD",
      transmission: "6-speed manual",
      zeroToHundred: 6.2,
      topSpeedKmh: 241,
      weightKg: 1260,
      tankL: 50,
      lengthMm: 4135,
      widthMm: 1750,
      heightMm: 1285,
      wheelbaseMm: 2400,
      bootL: 143,
      id: "honda-s2000-ap1",
    },
    {
      ...europe,
      brand: "Honda",
      model: "S2000",
      generation: "AP2",
      phase: "AP2",
      years: "2004–2009",
      variant: "S2000",
      body: "Convertible",
      doors: 2,
      seats: 2,
      engine: "2.0 VTEC",
      layout: "Inline-4",
      displacementCc: 1997,
      cylinders: 4,
      powerKw: 177,
      powerPs: 240,
      torqueNm: 208,
      drivetrain: "RWD",
      transmission: "6-speed manual",
      zeroToHundred: 6.2,
      topSpeedKmh: 240,
      weightKg: 1271,
      economyL100: 10,
      co2: 236,
      tankL: 50,
      id: "honda-s2000-ap2",
    },
    {
      ...europe,
      brand: "Volkswagen",
      model: "Golf",
      generation: "Mk5",
      phase: "Mk5",
      years: "2004–2008",
      variant: "GTI",
      body: "Hatchback",
      doors: 3,
      engine: "2.0 TFSI",
      layout: "Inline-4 turbo",
      displacementCc: 1984,
      cylinders: 4,
      powerKw: 147,
      powerPs: 200,
      torqueNm: 280,
      drivetrain: "FWD",
      transmission: "6-speed manual",
      zeroToHundred: 7.2,
      topSpeedKmh: 235,
      economyL100: 8,
      weightKg: 1328,
      lengthMm: 4216,
      widthMm: 1759,
      heightMm: 1466,
      id: "golf-mk5-gti-3dr-6mt",
    },
    {
      ...europe,
      brand: "Volkswagen",
      model: "Golf",
      generation: "Mk5",
      phase: "Mk5",
      years: "2004–2008",
      variant: "GTI",
      body: "Hatchback",
      doors: 3,
      engine: "2.0 TFSI",
      layout: "Inline-4 turbo",
      displacementCc: 1984,
      cylinders: 4,
      powerKw: 147,
      powerPs: 200,
      torqueNm: 280,
      drivetrain: "FWD",
      transmission: "6-speed DSG",
      zeroToHundred: 6.9,
      topSpeedKmh: 235,
      economyL100: 7.9,
      weightKg: 1328,
      lengthMm: 4216,
      widthMm: 1759,
      heightMm: 1466,
      id: "golf-mk5-gti-3dr-dsg",
    },
    {
      ...europe,
      brand: "Volkswagen",
      model: "Golf",
      generation: "Mk5",
      phase: "Mk5",
      years: "2004–2008",
      variant: "GTI",
      body: "Hatchback",
      doors: 5,
      engine: "2.0 TFSI",
      layout: "Inline-4 turbo",
      displacementCc: 1984,
      cylinders: 4,
      powerKw: 147,
      powerPs: 200,
      torqueNm: 280,
      drivetrain: "FWD",
      transmission: "6-speed manual",
      zeroToHundred: 7.2,
      topSpeedKmh: 235,
      economyL100: 8,
      weightKg: 1328,
      lengthMm: 4216,
      widthMm: 1759,
      heightMm: 1466,
      id: "golf-mk5-gti-5dr-6mt",
    },
    {
      ...europe,
      brand: "Volkswagen",
      model: "Golf",
      generation: "Mk5",
      phase: "Mk5",
      years: "2004–2008",
      variant: "GTI",
      body: "Hatchback",
      doors: 5,
      engine: "2.0 TFSI",
      layout: "Inline-4 turbo",
      displacementCc: 1984,
      cylinders: 4,
      powerKw: 147,
      powerPs: 200,
      torqueNm: 280,
      drivetrain: "FWD",
      transmission: "6-speed DSG",
      zeroToHundred: 6.9,
      topSpeedKmh: 235,
      economyL100: 7.9,
      weightKg: 1328,
      lengthMm: 4216,
      widthMm: 1759,
      heightMm: 1466,
      id: "golf-mk5-gti-5dr-dsg",
    },
    {
      ...europe,
      brand: "MINI",
      model: "Cooper",
      generation: "R53",
      phase: "R53",
      years: "2002–2006",
      variant: "Cooper S",
      body: "Hatchback",
      doors: 3,
      seats: 4,
      engine: "1.6 supercharged",
      layout: "Inline-4 supercharged",
      displacementCc: 1598,
      cylinders: 4,
      powerKw: 120,
      powerPs: 163,
      torqueNm: 210,
      drivetrain: "FWD",
      transmission: "6-speed manual",
      zeroToHundred: 7.4,
      topSpeedKmh: 218,
      economyL100: 8.4,
      weightKg: 1140,
      id: "mini-r53-cooper-s",
    },
    {
      ...europe,
      brand: "Audi",
      model: "TT",
      generation: "8N",
      phase: "8N",
      years: "1998–2006",
      variant: "1.8 T quattro",
      body: "Coupe",
      doors: 2,
      seats: 4,
      engine: "1.8 T",
      layout: "Inline-4 turbo",
      displacementCc: 1781,
      cylinders: 4,
      powerKw: 165,
      powerPs: 225,
      torqueNm: 280,
      drivetrain: "AWD",
      transmission: "6-speed manual",
      zeroToHundred: 6.6,
      topSpeedKmh: 243,
      economyL100: 9.4,
      co2: 226,
      weightKg: 1465,
      tankL: 62,
      lengthMm: 4041,
      widthMm: 1764,
      heightMm: 1345,
      wheelbaseMm: 2429,
      bootL: 220,
      id: "audi-tt-8n-225",
    },
    {
      ...europe,
      brand: "Ford",
      model: "Focus",
      generation: "Mk2",
      phase: "Mk2",
      years: "2005–2011",
      variant: "ST",
      body: "Hatchback",
      doors: 3,
      engine: "2.5 Duratec ST",
      layout: "Inline-5 turbo",
      displacementCc: 2522,
      cylinders: 5,
      powerKw: 166,
      powerPs: 225,
      torqueNm: 320,
      drivetrain: "FWD",
      transmission: "6-speed manual",
      zeroToHundred: 6.8,
      topSpeedKmh: 241,
      economyL100: 9.3,
      co2: 224,
      weightKg: 1317,
      tankL: 55,
      lengthMm: 4362,
      heightMm: 1447,
      wheelbaseMm: 2640,
      bootL: 282,
      id: "focus-mk2-st-3dr",
    },
    {
      ...europe,
      brand: "Ford",
      model: "Focus",
      generation: "Mk2",
      phase: "Mk2",
      years: "2005–2011",
      variant: "ST",
      body: "Hatchback",
      doors: 5,
      engine: "2.5 Duratec ST",
      layout: "Inline-5 turbo",
      displacementCc: 2522,
      cylinders: 5,
      powerKw: 166,
      powerPs: 225,
      torqueNm: 320,
      drivetrain: "FWD",
      transmission: "6-speed manual",
      zeroToHundred: 6.8,
      topSpeedKmh: 241,
      economyL100: 9.3,
      co2: 224,
      weightKg: 1362,
      tankL: 55,
      lengthMm: 4362,
      heightMm: 1447,
      wheelbaseMm: 2640,
      bootL: 282,
      id: "focus-mk2-st-5dr",
    },
    {
      ...europe,
      brand: "Nissan",
      model: "350Z",
      generation: "Z33",
      phase: "Z33",
      years: "2003–2006",
      variant: "350Z",
      body: "Coupe",
      doors: 2,
      seats: 2,
      engine: "3.5 V6",
      layout: "V6",
      cylinders: 6,
      powerKw: 206,
      powerPs: 280,
      torqueNm: 363,
      drivetrain: "RWD",
      transmission: "6-speed manual",
      topSpeedKmh: 250,
      tankL: 80,
      lengthMm: 4310,
      widthMm: 1815,
      heightMm: 1315,
      id: "nissan-350z-2003",
    },
    {
      ...europe,
      brand: "Peugeot",
      model: "206",
      generation: "206",
      phase: "206",
      years: "2003–2006",
      variant: "GTi 180",
      body: "Hatchback",
      doors: 3,
      engine: "2.0 16v",
      layout: "Inline-4",
      cylinders: 4,
      powerKw: 130,
      powerPs: 177,
      torqueNm: 202,
      drivetrain: "FWD",
      transmission: "5-speed manual",
      zeroToHundred: 7.4,
      topSpeedKmh: 220,
      id: "peugeot-206-gti180",
    },
    {
      ...europe,
      brand: "Renault",
      model: "Clio",
      generation: "Clio II",
      phase: "Clio II",
      years: "2000–2004",
      variant: "Renault Sport 172",
      body: "Hatchback",
      doors: 3,
      engine: "2.0 16v",
      layout: "Inline-4",
      displacementCc: 1998,
      cylinders: 4,
      powerKw: 127,
      powerPs: 172,
      torqueNm: 204,
      drivetrain: "FWD",
      transmission: "5-speed manual",
      zeroToHundred: 7.3,
      topSpeedKmh: 222,
      weightKg: 1035,
      id: "renault-clio-172",
    },
    {
      ...europe,
      brand: "Honda",
      model: "Civic",
      generation: "EP3",
      phase: "EP3",
      years: "2001–2003",
      variant: "Type R",
      body: "Hatchback",
      doors: 3,
      engine: "2.0 i-VTEC",
      layout: "Inline-4",
      cylinders: 4,
      powerKw: 147,
      powerPs: 200,
      torqueNm: 196,
      drivetrain: "FWD",
      transmission: "6-speed manual",
      zeroToHundred: 6.8,
      topSpeedKmh: 235,
      economyL100: 8.9,
      weightKg: 1204,
      id: "honda-civic-ep3-2001",
    },
    {
      ...europe,
      brand: "Honda",
      model: "Civic",
      generation: "EP3",
      phase: "EP3",
      years: "2004–2005",
      variant: "Type R",
      body: "Hatchback",
      doors: 3,
      engine: "2.0 i-VTEC",
      layout: "Inline-4",
      cylinders: 4,
      powerKw: 147,
      powerPs: 200,
      torqueNm: 196,
      drivetrain: "FWD",
      transmission: "6-speed manual",
      zeroToHundred: 6.6,
      topSpeedKmh: 235,
      economyL100: 8.9,
      id: "honda-civic-ep3-2004",
    },
    {
      ...europe,
      brand: "Fiat",
      model: "500",
      generation: "312",
      phase: "312",
      years: "2007–2015",
      variant: "1.4 16v",
      body: "Hatchback",
      doors: 3,
      seats: 4,
      engine: "1.4 16v",
      layout: "Inline-4",
      displacementCc: 1368,
      cylinders: 4,
      powerKw: 73.5,
      powerPs: 100,
      torqueNm: 131,
      drivetrain: "FWD",
      transmission: "6-speed manual",
      zeroToHundred: 10.5,
      topSpeedKmh: 182,
      economyL100: 6.3,
      co2: 149,
      id: "fiat-500-14",
    },
    {
      ...europe,
      brand: "Volvo",
      model: "S60",
      generation: "P2",
      phase: "P2",
      years: "2004–2009",
      variant: "T5",
      body: "Sedan",
      doors: 4,
      engine: "2.4 T5",
      layout: "Inline-5 turbo",
      displacementCc: 2401,
      cylinders: 5,
      powerKw: 191,
      powerPs: 260,
      torqueNm: 350,
      drivetrain: "FWD",
      transmission: "6-speed manual",
      zeroToHundred: 6.5,
      topSpeedKmh: 250,
      economyL100: 9.3,
      co2: 220,
      weightKg: 1530,
      tankL: 70,
      lengthMm: 4576,
      widthMm: 1813,
      heightMm: 1428,
      wheelbaseMm: 2715,
      bootL: 394,
      id: "volvo-s60-t5",
    },
    {
      ...europe,
      brand: "Porsche",
      model: "911",
      generation: "996",
      phase: "996",
      years: "1997–2001",
      variant: "Carrera",
      body: "Coupe",
      doors: 2,
      seats: 4,
      engine: "3.4 flat-6",
      layout: "Flat-6",
      displacementCc: 3387,
      cylinders: 6,
      powerKw: 220,
      powerPs: 300,
      torqueNm: 350,
      drivetrain: "RWD",
      transmission: "6-speed manual",
      zeroToHundred: 5.2,
      topSpeedKmh: 280,
      id: "porsche-996-carrera",
    },
  );
}

function addWave() {
  const hatch = {
    brand: "BMW",
    model: "1 Series",
    generation: "E87",
    phase: "E87",
    years: "2004–2007",
    body: "Hatchback",
    doors: 5,
    seats: 5,
    market: "Europe",
    drivetrain: "RWD",
    lengthMm: 4227,
    widthMm: 1751,
    heightMm: 1430,
    wheelbaseMm: 2660,
    bootL: 330,
    tankL: 53,
  };
  const series = [
    ["116i", "N45", "Inline-4", 1596, 4, 85, 115, 150, "Petrol", "5-speed manual", 10.9, 200, 7.5, 181, 1245, "e87-116i"],
    ["120i", "N46", "Inline-4", 1995, 4, 110, 150, 200, "Petrol", "6-speed manual", 8.7, 217, 7.5, 181, 1260, "e87-120i"],
    ["130i", "N52", "Inline-6", 2996, 6, 195, 265, 315, "Petrol", "6-speed manual", 6.1, 250, 9.2, 221, 1375, "e87-130i"],
    ["118d", "M47", "Inline-4 turbo", 1995, 4, 90, 122, 280, "Diesel", "6-speed manual", 10, 201, 5.6, 150, 1310, "e87-118d"],
    ["120d", "M47", "Inline-4 turbo", 1995, 4, 120, 163, 340, "Diesel", "6-speed manual", 7.9, 220, 5.7, 152, 1340, "e87-120d"],
  ];
  for (const [variant, engine, layout, displacementCc, cylinders, powerKw, powerPs, torqueNm, fuel, transmission, zeroToHundred, topSpeedKmh, economyL100, co2, weightKg, id] of series) {
    CARS.push({ ...hatch, variant, engine, layout, displacementCc, cylinders, powerKw, powerPs, torqueNm, fuel, transmission, zeroToHundred, topSpeedKmh, economyL100, co2, weightKg, id });
  }
  CARS.push(
    {
      brand: "Mercedes-Benz",
      model: "C-Class",
      generation: "W203",
      phase: "W203",
      years: "2002–2004",
      variant: "C 180 Kompressor",
      body: "Sedan",
      doors: 4,
      seats: 5,
      market: "Europe",
      engine: "M271",
      layout: "Inline-4 supercharged",
      displacementCc: 1796,
      cylinders: 4,
      powerKw: 105,
      powerPs: 143,
      torqueNm: 220,
      fuel: "Petrol",
      drivetrain: "RWD",
      transmission: "6-speed manual",
      zeroToHundred: 9.7,
      topSpeedKmh: 222,
      economyL100: 7.9,
      tankL: 62,
      id: "w203-c180-kompressor",
    },
    {
      brand: "Audi",
      model: "A3",
      generation: "8P",
      phase: "8P",
      years: "2005–2008",
      variant: "2.0 TFSI quattro",
      body: "Sportback",
      doors: 5,
      seats: 5,
      market: "Europe",
      engine: "2.0 TFSI",
      layout: "Inline-4 turbo",
      displacementCc: 1984,
      cylinders: 4,
      powerKw: 147,
      powerPs: 200,
      torqueNm: 280,
      fuel: "Petrol",
      drivetrain: "AWD",
      transmission: "6-speed manual",
      zeroToHundred: 7,
      topSpeedKmh: 234,
      economyL100: 8.8,
      co2: 211,
      weightKg: 1430,
      tankL: 60,
      lengthMm: 4214,
      widthMm: 1765,
      heightMm: 1421,
      wheelbaseMm: 2578,
      bootL: 281,
      id: "a3-8p-20tfsi-quattro",
    },
    {
      brand: "Mazda",
      model: "6",
      generation: "GG",
      phase: "GG",
      years: "2002–2005",
      variant: "2.0",
      body: "Sedan",
      doors: 4,
      seats: 5,
      market: "Europe",
      engine: "2.0 MZR",
      layout: "Inline-4",
      displacementCc: 1999,
      cylinders: 4,
      powerKw: 104,
      powerPs: 141,
      torqueNm: 181,
      fuel: "Petrol",
      drivetrain: "FWD",
      transmission: "5-speed manual",
      topSpeedKmh: 206,
      id: "mazda6-gg-20",
    },
  );
}

function addCoupe() {
  const shared = {
    brand: "BMW",
    model: "3 Series",
    generation: "E92",
    phase: "E92",
    years: "2010–2013",
    body: "Coupe",
    doors: 2,
    seats: 4,
    market: "Europe",
    fuel: "Petrol",
    drivetrain: "RWD",
    tankL: 63,
  };
  const rows = [
    ["320i", "N43", "Inline-4", 1995, 4, 125, 170, 210, "6-speed manual", 8.1, 230, 6.6, 154, 1360, 4612, 1782, 1395, 2760, 440, "e92-320i-6mt"],
    ["320i", "N43", "Inline-4", 1995, 4, 125, 170, 210, "6-speed automatic", 8.8, 228, 6.8, 159, 1390, 4612, 1782, 1395, 2760, 440, "e92-320i-6at"],
    ["325i", "N53", "Inline-6", 2996, 6, 160, 218, 270, "6-speed manual", 6.7, 250, 7.2, 168, 1430, 4612, 1782, 1395, 2760, 440, "e92-325i-6mt"],
    ["325i", "N53", "Inline-6", 2996, 6, 160, 218, 270, "6-speed automatic", 7.1, 250, 7.4, 174, 1460, 4612, 1782, 1395, 2760, 440, "e92-325i-6at"],
    ["330i", "N53", "Inline-6", 2996, 6, 200, 272, 320, "6-speed manual", 6.0, 250, 7.4, 173, 1465, 4612, 1782, 1395, 2760, 440, "e92-330i-6mt"],
    ["330i", "N53", "Inline-6", 2996, 6, 200, 272, 320, "6-speed automatic", 6.2, 250, 7.5, 175, 1480, 4612, 1782, 1395, 2760, 440, "e92-330i-6at"],
    ["335i", "N55", "Inline-6 turbo", 2979, 6, 225, 306, 400, "6-speed manual", 5.5, 250, 8.4, 196, 1525, 4612, 1782, 1375, 2760, 430, "e92-335i-6mt"],
    ["335i", "N55", "Inline-6 turbo", 2979, 6, 225, 306, 400, "6-speed automatic", 5.4, 250, 8.4, 196, 1540, 4612, 1782, 1375, 2760, 430, "e92-335i-6at"],
    ["M3", "S65", "V8", 3999, 8, 309, 420, 400, "6-speed manual", 4.8, 250, 12.4, 290, 1580, 4615, 1804, 1424, 2761, 430, "e92-m3-6mt"],
    ["M3", "S65", "V8", 3999, 8, 309, 420, 400, "7-speed M DCT", 4.6, 250, 11.2, 263, 1600, 4615, 1804, 1424, 2761, 430, "e92-m3-dct"],
  ];
  for (const [variant, engine, layout, displacementCc, cylinders, powerKw, powerPs, torqueNm, transmission, zeroToHundred, topSpeedKmh, economyL100, co2, weightKg, lengthMm, widthMm, heightMm, wheelbaseMm, bootL, id] of rows) {
    CARS.push({
      ...shared,
      variant,
      engine,
      layout,
      displacementCc,
      cylinders,
      powerKw,
      powerPs,
      torqueNm,
      transmission,
      zeroToHundred,
      topSpeedKmh,
      economyL100,
      co2,
      weightKg,
      lengthMm,
      widthMm,
      heightMm,
      wheelbaseMm,
      bootL,
      id,
    });
  }
}

function addTesla() {
  const shared = {
    market: "Europe",
    fuel: "Electric",
    co2: 0,
    brand: "Tesla",
    years: "2025–",
  };
  const model3 = {
    ...shared,
    model: "Model 3",
    generation: "2025",
    phase: "2025",
    body: "Sedan",
    seats: 5,
    lengthMm: 4720,
    bootL: null,
  };
  const modelY = {
    ...shared,
    model: "Model Y",
    generation: "2025",
    phase: "2025",
    body: "SUV",
    lengthMm: 4790,
    heightMm: 1624,
    widthMm: 1982,
  };
  const cars = [
    {
      ...model3,
      variant: "Rear-Wheel Drive",
      engine: "Rear motor",
      layout: "Single motor",
      powerKw: 208,
      powerPs: 283,
      drivetrain: "RWD",
      zeroToHundred: 6.2,
      energyKwh100: 13.0,
      rangeKm: 534,
      rangeBasis: "WLTP",
      weightKg: 1772,
      widthMm: 1850,
      heightMm: 1440,
      id: "tesla-m3-rwd",
    },
    {
      ...model3,
      variant: "Premium Long Range",
      engine: "Rear motor",
      layout: "Single motor",
      powerKw: 235,
      powerPs: 320,
      drivetrain: "RWD",
      zeroToHundred: 5.2,
      energyKwh100: 13.6,
      rangeKm: 750,
      rangeBasis: "WLTP, 18-inch wheels",
      weightKg: 1747,
      widthMm: 1933,
      heightMm: 1441,
      id: "tesla-m3-lr-rwd",
    },
    {
      ...model3,
      variant: "Premium Long Range AWD",
      engine: "Front and rear motors",
      layout: "Dual motor",
      powerKw: 366,
      powerPs: 498,
      drivetrain: "AWD",
      zeroToHundred: 4.0,
      energyKwh100: 14.3,
      rangeKm: 660,
      rangeBasis: "WLTP",
      weightKg: 1824,
      widthMm: 1933,
      heightMm: 1441,
      id: "tesla-m3-lr-awd",
    },
    {
      ...model3,
      variant: "Performance",
      engine: "Front and rear motors",
      layout: "Dual motor",
      powerKw: 461,
      powerPs: 627,
      drivetrain: "AWD",
      energyKwh100: 15.8,
      rangeKm: 600,
      rangeBasis: "WLTP",
      weightKg: 1851,
      widthMm: 1933,
      heightMm: 1431,
      id: "tesla-m3-performance",
    },
    {
      ...modelY,
      variant: "Rear-Wheel Drive",
      engine: "Rear motor",
      layout: "Single motor",
      powerKw: 220,
      powerPs: 299,
      drivetrain: "RWD",
      seats: 5,
      zeroToHundred: 5.6,
      energyKwh100: 14.0,
      rangeKm: 603,
      rangeBasis: "WLTP",
      weightKg: 1891,
      id: "tesla-my-rwd",
    },
    {
      ...modelY,
      variant: "Premium Long Range AWD",
      engine: "Front and rear motors",
      layout: "Dual motor",
      powerKw: 378,
      powerPs: 514,
      drivetrain: "AWD",
      zeroToHundred: 4.6,
      energyKwh100: 15.6,
      rangeKm: 622,
      rangeBasis: "WLTP",
      weightKg: 1997,
      id: "tesla-my-lr-awd",
    },
    {
      ...modelY,
      variant: "Performance",
      engine: "Front and rear motors",
      layout: "Dual motor",
      powerKw: 461,
      powerPs: 627,
      drivetrain: "AWD",
      seats: 5,
      energyKwh100: 16.2,
      rangeKm: 580,
      rangeBasis: "WLTP",
      weightKg: 2033,
      lengthMm: 4796,
      heightMm: 1611,
      id: "tesla-my-performance",
    },
    {
      ...shared,
      years: "2021–",
      model: "Model S",
      generation: "2021",
      phase: "2021",
      variant: "Dual Motor",
      body: "Sedan",
      engine: "Front and rear motors",
      layout: "Dual motor",
      powerKw: 500,
      powerPs: 679,
      drivetrain: "AWD",
      zeroToHundred: 3.2,
      topSpeedKmh: 240,
      energyKwh100: 16.8,
      rangeKm: 744,
      rangeBasis: "WLTP",
      weightKg: 2092,
      id: "tesla-ms",
    },
    {
      ...shared,
      years: "2021–",
      model: "Model S",
      generation: "2021",
      phase: "2021",
      variant: "Plaid",
      body: "Sedan",
      engine: "Tri motor",
      layout: "Tri motor",
      powerKw: 761,
      powerPs: 1034,
      drivetrain: "AWD",
      topSpeedKmh: 262,
      energyKwh100: 18,
      rangeKm: 611,
      rangeBasis: "WLTP",
      weightKg: 2197,
      id: "tesla-ms-plaid",
    },
  ];
  CARS.push(...cars);
}

function addAudiMore() {
  const s3 = {
    brand: "Audi",
    model: "S3",
    generation: "8Y",
    phase: "8Y",
    years: "2020–",
    variant: "2.0 TFSI quattro",
    market: "Europe",
    fuel: "Petrol",
    engine: "2.0 TFSI",
    layout: "Inline-4 turbo",
    displacementCc: 1984,
    cylinders: 4,
    powerKw: 228,
    powerPs: 310,
    torqueNm: 400,
    drivetrain: "AWD",
    transmission: "7-speed S tronic",
    zeroToHundred: 4.8,
    topSpeedKmh: 250,
    widthMm: 1816,
    wheelbaseMm: 2630,
  };
  CARS.push(
    {
      ...s3,
      body: "Sportback",
      doors: 5,
      seats: 5,
      lengthMm: 4351,
      heightMm: 1438,
      weightKg: 1500,
      tankL: 55,
      bootL: 325,
      id: "audi-s3-8y-sportback",
    },
    {
      ...s3,
      body: "Sedan",
      lengthMm: 4504,
      heightMm: 1415,
      weightKg: 1505,
      bootL: 325,
      id: "audi-s3-8y-sedan",
    },
    {
      brand: "Audi",
      model: "RS 6",
      generation: "C8",
      phase: "C8",
      years: "2019–",
      variant: "Avant",
      body: "Avant",
      doors: 5,
      seats: 5,
      market: "Europe",
      fuel: "Petrol",
      engine: "4.0 TFSI",
      layout: "V8 turbo",
      displacementCc: 3996,
      cylinders: 8,
      powerKw: 441,
      powerPs: 600,
      torqueNm: 800,
      drivetrain: "AWD",
      transmission: "8-speed tiptronic",
      zeroToHundred: 3.6,
      topSpeedKmh: 250,
      weightKg: 2075,
      lengthMm: 4995,
      widthMm: 1951,
      heightMm: 1460,
      bootL: 565,
      id: "audi-rs6-c8",
    },
    {
      brand: "Audi",
      model: "e-tron GT",
      generation: "2025",
      phase: "2025",
      years: "2025–",
      variant: "quattro",
      body: "Gran Turismo",
      market: "Europe",
      fuel: "Electric",
      engine: "Front and rear motors",
      layout: "Dual motor",
      powerKw: 370,
      powerPs: 503,
      drivetrain: "AWD",
      zeroToHundred: 4.2,
      topSpeedKmh: 245,
      batteryKwh: 97,
      batteryBasis: "Net battery energy",
      rangeKm: 622,
      rangeBasis: "WLTP maximum",
      co2: 0,
      id: "audi-etron-gt-quattro",
    },
  );
  const q8 = {
    brand: "Audi",
    model: "Q8 e-tron",
    generation: "2023",
    phase: "2023",
    years: "2023–2025",
    market: "Europe",
    fuel: "Electric",
    drivetrain: "AWD",
    transmission: "1-speed gearbox",
    doors: 5,
    seats: 5,
    lengthMm: 4915,
    wheelbaseMm: 2928,
    co2: 0,
    batteryBasis: "Net battery energy",
    rangeBasis: "WLTP maximum",
  };
  CARS.push(
    {
      ...q8,
      variant: "50 quattro",
      body: "SUV",
      engine: "Front and rear motors",
      layout: "Dual motor",
      powerKw: 250,
      powerPs: 340,
      torqueNm: 664,
      zeroToHundred: 6.0,
      topSpeedKmh: 200,
      heightMm: 1633,
      bootL: 569,
      batteryKwh: 89,
      rangeKm: 491,
      id: "audi-q8-etron-50",
    },
    {
      ...q8,
      variant: "50 quattro Sportback",
      body: "Sportback",
      engine: "Front and rear motors",
      layout: "Dual motor",
      powerKw: 250,
      powerPs: 340,
      torqueNm: 664,
      zeroToHundred: 6.0,
      topSpeedKmh: 200,
      heightMm: 1619,
      bootL: 528,
      batteryKwh: 89,
      rangeKm: 505,
      id: "audi-q8-etron-50-sportback",
    },
    {
      ...q8,
      variant: "55 quattro",
      body: "SUV",
      engine: "Front and rear motors",
      layout: "Dual motor",
      powerKw: 300,
      powerPs: 408,
      torqueNm: 664,
      zeroToHundred: 5.6,
      topSpeedKmh: 200,
      heightMm: 1633,
      bootL: 569,
      batteryKwh: 106,
      rangeKm: 582,
      id: "audi-q8-etron-55",
    },
    {
      ...q8,
      variant: "55 quattro Sportback",
      body: "Sportback",
      engine: "Front and rear motors",
      layout: "Dual motor",
      powerKw: 300,
      powerPs: 408,
      torqueNm: 664,
      zeroToHundred: 5.6,
      topSpeedKmh: 200,
      heightMm: 1619,
      bootL: 528,
      batteryKwh: 106,
      rangeKm: 600,
      id: "audi-q8-etron-55-sportback",
    },
    {
      ...q8,
      variant: "SQ8",
      body: "SUV",
      engine: "Three motors",
      layout: "Triple motor",
      powerKw: 370,
      powerPs: 503,
      torqueNm: 973,
      zeroToHundred: 4.5,
      topSpeedKmh: 210,
      heightMm: 1631,
      bootL: 569,
      batteryKwh: 106,
      rangeKm: 494,
      id: "audi-sq8-etron",
    },
    {
      ...q8,
      variant: "SQ8 Sportback",
      body: "Sportback",
      engine: "Three motors",
      layout: "Triple motor",
      powerKw: 370,
      powerPs: 503,
      torqueNm: 973,
      zeroToHundred: 4.5,
      topSpeedKmh: 210,
      heightMm: 1617,
      bootL: 528,
      batteryKwh: 106,
      rangeKm: 513,
      id: "audi-sq8-etron-sportback",
    },
  );
}

function addPerformance() {
  CARS.push(
    {
      brand: "Nissan",
      model: "GT-R",
      generation: "R35",
      phase: "R35",
      years: "2009–",
      variant: "3.8",
      body: "Coupe",
      doors: 2,
      market: "Europe",
      fuel: "Petrol",
      engine: "VR38DETT",
      layout: "V6 turbo",
      cylinders: 6,
      powerKw: 353,
      powerPs: 480,
      torqueNm: 588,
      drivetrain: "AWD",
      transmission: "6-speed dual clutch",
      id: "nissan-gtr-r35-2009",
    },
    {
      brand: "Alpine",
      model: "A110",
      generation: "A110",
      phase: "A110",
      years: "2017–",
      variant: "Première Edition",
      body: "Coupe",
      doors: 2,
      seats: 2,
      market: "Europe",
      fuel: "Petrol",
      engine: "1.8 turbo",
      layout: "Inline-4 turbo",
      cylinders: 4,
      powerKw: 185,
      powerPs: 252,
      torqueNm: 320,
      drivetrain: "RWD",
      transmission: "7-speed DCT",
      zeroToHundred: 4.5,
      topSpeedKmh: 250,
      weightKg: 1103,
      lengthMm: 4178,
      widthMm: 1798,
      heightMm: 1252,
      wheelbaseMm: 2419,
      tankL: 45,
      id: "alpine-a110-premiere",
    },
    {
      brand: "McLaren",
      model: "720S",
      generation: "720S",
      phase: "720S",
      years: "2017–",
      variant: "Coupe",
      body: "Coupe",
      doors: 2,
      seats: 2,
      market: "Europe",
      fuel: "Petrol",
      engine: "M840T",
      layout: "V8 turbo",
      displacementCc: 3994,
      cylinders: 8,
      powerKw: 530,
      powerPs: 720,
      torqueNm: 770,
      drivetrain: "RWD",
      transmission: "7-speed SSG",
      zeroToHundred: 2.9,
      topSpeedKmh: 341,
      economyL100: 12.2,
      co2: 276,
      lengthMm: 4543,
      widthMm: 1930,
      heightMm: 1196,
      wheelbaseMm: 2670,
      id: "mclaren-720s",
    },
    {
      brand: "Lamborghini",
      model: "Huracán",
      generation: "LP610",
      phase: "LP610",
      years: "2014–",
      variant: "LP 610-4",
      body: "Coupe",
      doors: 2,
      market: "Europe",
      fuel: "Petrol",
      engine: "5.2 V10",
      layout: "V10",
      cylinders: 10,
      powerKw: 448,
      powerPs: 610,
      torqueNm: 560,
      drivetrain: "AWD",
      transmission: "7-speed DCT",
      zeroToHundred: 3.2,
      economyL100: 12.5,
      co2: 290,
      id: "lambo-huracan-lp610",
    },
  );
}

function addMoreCars() {
  CARS.push(
    {
      brand: "Ford",
      model: "Mustang",
      generation: "S550",
      phase: "S550",
      years: "2015–2017",
      variant: "5.0 V8 Fastback",
      body: "Coupe",
      doors: 2,
      market: "Europe",
      fuel: "Petrol",
      engine: "5.0 Ti-VCT",
      layout: "V8",
      displacementCc: 4951,
      cylinders: 8,
      powerKw: 310,
      powerPs: 421,
      torqueNm: 530,
      drivetrain: "RWD",
      transmission: "6-speed manual",
      zeroToHundred: 4.8,
      economyL100: 13.5,
      co2: 299,
      tankL: 61,
      id: "ford-mustang-s550-gt-6mt",
    },
    {
      brand: "Ford",
      model: "Mustang",
      generation: "S550",
      phase: "S550",
      years: "2015–2017",
      variant: "2.3 EcoBoost Fastback",
      body: "Coupe",
      doors: 2,
      market: "Europe",
      fuel: "Petrol",
      engine: "2.3 EcoBoost",
      layout: "Inline-4 turbo",
      displacementCc: 2300,
      cylinders: 4,
      powerKw: 233,
      powerPs: 317,
      torqueNm: 432,
      drivetrain: "RWD",
      transmission: "6-speed manual",
      zeroToHundred: 5.8,
      economyL100: 8.0,
      co2: 179,
      tankL: 59,
      id: "ford-mustang-s550-ecoboost-6mt",
    },
    {
      brand: "Chevrolet",
      model: "Corvette",
      generation: "C7",
      phase: "C7",
      years: "2014–2019",
      variant: "Stingray",
      body: "Coupe",
      doors: 2,
      market: "Europe",
      fuel: "Petrol",
      engine: "LT1",
      layout: "V8",
      cylinders: 8,
      powerKw: 343,
      powerPs: 466,
      torqueNm: 630,
      drivetrain: "RWD",
      transmission: "7-speed manual",
      zeroToHundred: 4.2,
      id: "chevy-c7-stingray-7mt",
    },
    {
      brand: "Dodge",
      model: "Challenger",
      generation: "2015",
      phase: "2015",
      years: "2015–",
      variant: "SRT 392",
      body: "Coupe",
      doors: 2,
      market: "USA",
      fuel: "Petrol",
      engine: "6.4 HEMI",
      layout: "V8",
      displacementCc: 6417,
      cylinders: 8,
      powerKw: 362,
      powerPs: 492,
      torqueNm: 644,
      drivetrain: "RWD",
      transmission: "6-speed manual",
      id: "dodge-challenger-392-6mt",
    },
    {
      brand: "Dodge",
      model: "Challenger",
      generation: "2015",
      phase: "2015",
      years: "2015–",
      variant: "SRT 392",
      body: "Coupe",
      doors: 2,
      market: "USA",
      fuel: "Petrol",
      engine: "6.4 HEMI",
      layout: "V8",
      displacementCc: 6417,
      cylinders: 8,
      powerKw: 362,
      powerPs: 492,
      torqueNm: 644,
      drivetrain: "RWD",
      transmission: "8-speed automatic",
      id: "dodge-challenger-392-8at",
    },
    {
      brand: "Subaru",
      model: "WRX STI",
      generation: "2015",
      phase: "2015",
      years: "2015–",
      variant: "2.5",
      body: "Sedan",
      doors: 4,
      seats: 5,
      market: "Europe",
      fuel: "Petrol",
      engine: "2.5 turbo",
      layout: "Flat-4 turbo",
      displacementCc: 2457,
      cylinders: 4,
      powerKw: 221,
      powerPs: 300,
      torqueNm: 407,
      drivetrain: "AWD",
      transmission: "6-speed manual",
      zeroToHundred: 5.2,
      topSpeedKmh: 255,
      economyL100: 10.4,
      co2: 242,
      weightKg: 1524,
      lengthMm: 4595,
      widthMm: 1795,
      heightMm: 1475,
      wheelbaseMm: 2650,
      id: "subaru-wrx-sti-2015",
    },
  );
}

const BODY_ORDER = ["Sedan", "Hatchback", "Liftback", "Sportback", "Avant", "Estate", "Touring", "SUV", "Van", "Pickup", "Gran Turismo", "Gran Coupe", "Coupe", "Convertible", "Roadster", "SportCross"];
const BODY_CODE = { Sedan: "SD", Hatchback: "H", Liftback: "LB", Sportback: "SB", Avant: "AV", Estate: "ES", Touring: "T", SUV: "SUV", Van: "VN", Pickup: "PK", "Gran Turismo": "GT", "Gran Coupe": "GC", Coupe: "CP", Convertible: "CV", Roadster: "RD", SportCross: "SC" };
const GEAR_ORDER = ["6MT", "5MT", "4AT", "6AT", "7AT", "8AT", "PDK", "8DCT", "MDCT", "S tronic", "DSG", "7DSG", "e-CVT", "1-spd", "2-spd", "6MT/8AT"];
const PHASE_ORDER = ["Pre-LCI", "LCI", "XE10", "B9", "8Y", "W205", "Mk7", "Mk4", "Mk3", "Mk1", "992", "A90", "PD", "ND", "952", "FE", "NX", "MEB", "NE", "J1", "G26", "F80"];
const BRAND_LOGO = {
  BMW: "img/bmw.svg?v=5",
  Lexus: "img/lexus.svg?v=5",
  Audi: "img/audi.svg?v=5",
  "Mercedes-Benz": "img/mercedes.svg?v=5",
  Volkswagen: "img/volkswagen.svg?v=5",
  Porsche: "img/porsche.png?v=5",
  Toyota: "img/toyota.svg?v=5",
  Hyundai: "img/hyundai.svg?v=5",
  Mazda: "img/mazda.svg?v=5",
  Ford: "img/ford.svg?v=5",
  Honda: "img/honda.svg?v=5",
  "Škoda": "img/skoda.png?v=5",
  "Alfa Romeo": "img/alfa.png?v=5",
  Fiat: "img/fiat.svg?v=5",
  MINI: "img/mini.svg?v=5",
  Nissan: "img/nissan.svg?v=5",
  Peugeot: "img/peugeot.png?v=5",
  Renault: "img/renault.svg?v=5",
  Volvo: "img/volvo.svg?v=5",
  Tesla: "img/tesla.svg?v=5",
  Chevrolet: "img/chevrolet.svg?v=5",
  Dodge: "img/dodge.svg?v=5",
  Subaru: "img/subaru.svg?v=5",
  Acura: "img/acura.svg?v=6",
  Ariel: "img/ariel.svg?v=6",
  "Aston Martin": "img/aston-martin.webp?v=7",
  Dacia: "img/dacia.svg?v=6",
  Infiniti: "img/infiniti.png?v=6",
  Kia: "img/kia.svg?v=7",
  Mitsubishi: "img/mitsubishi.svg?v=6",
  Opel: "img/opel.svg?v=6",
  Polestar: "img/polestar.svg?v=6",
  Jeep: "img/jeep.svg?v=6",
  "Rolls-Royce": "img/rolls-royce.svg?v=6",
  Smart: "img/smart.svg?v=6",
  Alpine: "img/alpine.svg?v=8",
  Bugatti: "img/bugatti.svg?v=8",
  BYD: "img/byd.svg?v=8",
  Cadillac: "img/cadillac.svg?v=8",
  Koenigsegg: "img/koenigsegg.svg?v=8",
  "Land Rover": "img/land-rover.gif?v=8",
  Maserati: "img/maserati.svg?v=8",
  McLaren: "img/mclaren.svg?v=8",
  Suzuki: "img/suzuki.svg?v=8",
  Buick: "img/buick.svg?v=9",
  Chrysler: "img/chrysler.svg?v=9",
  "Citroën": "img/citroen.svg?v=9",
  CUPRA: "img/cupra.svg?v=9",
  Genesis: "img/genesis.svg?v=9",
  Jaguar: "img/jaguar.svg?v=9",
  Lamborghini: "img/lamborghini.svg?v=9",
  Lincoln: "img/lincoln.svg?v=9",
  Lucid: "img/lucid.svg?v=9",
  Mercury: "img/mercury.svg?v=9",
  MG: "img/mg.svg?v=9",
  RAM: "img/ram.svg?v=9",
  SEAT: "img/seat.svg?v=10",
  Ferrari: "img/ferrari.svg?v=10",
  Rivian: "img/rivian.svg?v=10",
  Rimac: "img/rimac.svg?v=10",
};
const MONO_LOGO = new Set(["Audi", "Lexus", "MINI", "Mazda", "Nissan", "Renault", "Volvo", "Acura", "Dacia", "Jeep", "Rolls-Royce", "Aston Martin", "Maserati", "McLaren", "Koenigsegg", "Buick", "CUPRA", "Genesis", "Jaguar", "Lamborghini", "Lincoln", "Lucid", "RAM", "SEAT", "Ferrari", "Rivian", "Rimac"]);
const PLATE_LOGO = new Set(["Peugeot"]);
const SCORE_BEST = {
  powerPs: "high",
  torqueNm: "high",
  topSpeedKmh: "high",
  zeroToHundred: "low",
};
let scoreRanks = {};
let GROUPS = [];

function logoClass(brand) {
  return [MONO_LOGO.has(brand) ? "is-mono" : "", PLATE_LOGO.has(brand) ? "logo-plate" : ""].filter(Boolean).join(" ");
}

function bodyCode(body) {
  return BODY_CODE[body] || body;
}

function gearCode(transmission) {
  if (!transmission) return "";
  if (transmission === "6-speed manual") return "6MT";
  if (transmission === "8-speed automatic") return "8AT";
  if (transmission === "6-speed automatic") return "6AT";
  if (transmission === "4-speed automatic") return "4AT";
  if (transmission === "6-speed manual or 8-speed automatic") return "6MT/8AT";
  if (transmission === "7-speed automatic") return "7AT";
  if (transmission === "7-speed S tronic") return "S tronic";
  if (transmission === "5-speed manual") return "5MT";
  if (transmission === "5-speed automatic") return "5AT";
  if (transmission === "8-speed automated manual") return "8AMT";
  if (transmission === "6-speed DSG") return "DSG";
  if (transmission === "7-speed DSG") return "7DSG";
  if (transmission === "8-speed PDK") return "PDK";
  if (transmission === "7-speed PDK") return "7PDK";
  if (transmission === "8-speed DCT") return "8DCT";
  if (transmission === "7-speed M DCT") return "MDCT";
  if (transmission === "e-CVT") return "e-CVT";
  if (transmission === "1-speed gearbox") return "1-spd";
  if (transmission === "2-speed gearbox") return "2-spd";
  if (transmission === "2-speed automatic") return "2AT";
  if (transmission === "8-speed tiptronic") return "8AT";
  if (transmission === "7-speed manual") return "7MT";
  if (transmission === "7-speed DCT") return "7DCT";
  if (transmission === "6-speed dual clutch") return "6DCT";
  if (transmission === "7-speed SSG") return "SSG";
  if (transmission === "10-speed automatic") return "10AT";
  if (transmission === "7-speed automated manual") return "7AMT";
  if (transmission === "6-speed automated manual") return "6AMT";
  if (transmission === "9-speed automatic") return "9AT";
  if (transmission === "9-speed DCT") return "9DCT";
  if (transmission === "CVT") return "CVT";
  if (transmission === "3-speed automatic") return "3AT";
  if (transmission === "5-speed automated manual") return "5AMT";
  if (transmission === "6-speed DCT") return "6DCT";
  return transmission;
}

function phaseCode(phase) {
  if (phase === "Pre-LCI") return "Pre";
  return phase;
}

function rank(list, value) {
  const index = list.indexOf(value);
  return index === -1 ? list.length : index;
}

function memberSort(a, b) {
  return rank(BODY_ORDER, a.body) - rank(BODY_ORDER, b.body)
    || rank(GEAR_ORDER, gearCode(a.transmission)) - rank(GEAR_ORDER, gearCode(b.transmission))
    || rank(PHASE_ORDER, a.phase) - rank(PHASE_ORDER, b.phase)
    || (a.years || "").localeCompare(b.years || "");
}

// "320i xDrive", "A4 quattro" and "C 300 4MATIC" share a row with their two-wheel-drive
// versions when the engine and figures match, as gearboxes and body styles already do.
const DRIVE_WORDS = /\s+(?:SH-AWD|i-AWD|xDrive|sDrive|quattro|4MATIC\+?|4Matic|4MOTION|4Motion|ALL4|AWD|4WD|RWD|FWD|2WD|4x4|Q4|E-Four|AWC)(?=\s|$)/gi;

function variantBase(name) {
  return String(name || "").replace(DRIVE_WORDS, "").replace(/\s+/g, " ").trim() || String(name || "");
}

function variantKey(car) {
  return [car.brand, car.model, variantBase(car.variant), car.fuel, car.engine, car.powerKw, car.powerPs, car.torqueNm, car.market].join("|");
}

function genNode(car) {
  return [car.brand, car.model, car.market, car.generation].join("|");
}

// Codes that are one generation in different bodies (F30 saloon, F31 Touring,
// F34 Gran Turismo) form a family: they share variants and were built side by
// side. Successive generations (F32 and G22) can share an engine name too, but
// barely overlap in years, so they stay apart.
function genFamilies() {
  const span = new Map();
  for (const car of CARS) {
    const node = genNode(car);
    const start = yearEdge(car.years, "start");
    const rawEnd = yearEdge(car.years, "end");
    if (start == null) continue;
    const end = rawEnd === 9999 ? new Date().getFullYear() : rawEnd;
    const seen = span.get(node);
    span.set(node, seen ? [Math.min(seen[0], start), Math.max(seen[1], end)] : [start, end]);
  }
  const parent = new Map();
  const find = (node) => {
    if (!parent.has(node)) parent.set(node, node);
    while (parent.get(node) !== node) {
      parent.set(node, parent.get(parent.get(node)));
      node = parent.get(node);
    }
    return node;
  };
  const shared = new Map();
  for (const car of CARS) {
    const key = variantKey(car);
    if (!shared.has(key)) shared.set(key, new Set());
    shared.get(key).add(genNode(car));
  }
  for (const nodes of shared.values()) {
    const list = [...nodes];
    for (let i = 1; i < list.length; i++) {
      for (let j = 0; j < i; j++) {
        const a = span.get(list[i]);
        const b = span.get(list[j]);
        if (a && b && Math.min(a[1], b[1]) - Math.max(a[0], b[0]) >= 2) parent.set(find(list[i]), find(list[j]));
      }
    }
  }
  const family = new Map();
  for (const car of CARS) family.set(car, find(genNode(car)));
  return family;
}

function rebuildGroups() {
  const buckets = new Map();
  const family = genFamilies();
  for (const car of CARS) {
    const key = `${variantKey(car)}|${family.get(car)}`;
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(car);
  }
  rebuildScores();
  GROUPS = [...buckets.values()].map((members) => {
    members.sort(memberSort);
    const primary = members.find((car) => car.body === "Sedan") || members[0];
    for (const car of members) car.number = CAR_NUMBERS[car.id] ?? null;
    const numbered = members.map((car) => car.number).filter((value) => value != null);
    // A variant's ID is the lowest number among its rows, so adding a body style
    // or gearbox to a variant later does not change the number people quote.
    const number = numbered.length ? Math.min(...numbered) : null;
    const names = new Set(members.map((car) => car.variant));
    const variant = names.size === 1 ? primary.variant : variantBase(primary.variant);
    return { ...primary, variant, family: family.get(primary), id: members.map((car) => car.id).join("~"), number, members };
  });
}

// Generation view: variants are gathered under the generation of their main row
// (the saloon where there is one), so the F30 3 Series is one row that opens into
// its variants, Touring (F31) and Gran Turismo (F34) bodies included.
function genKey(group) {
  return `gen|${group.family || genNode(group)}`;
}

function buildEntries(groups) {
  if (state.groupBy !== "generation" || state.onlyCompared || searchedNumber() != null) return groups;
  const gens = new Map();
  const order = [];
  for (const group of groups) {
    const key = genKey(group);
    if (!gens.has(key)) {
      const entry = { isGen: true, id: key, groups: [] };
      gens.set(key, entry);
      order.push(entry);
    }
    gens.get(key).groups.push(group);
  }
  const entries = order.map((entry) => (entry.groups.length === 1 ? entry.groups[0] : entry));
  const genCount = entries.filter((entry) => entry.isGen).length;
  for (const entry of entries) {
    if (!entry.isGen) continue;
    entry.members = entry.groups.flatMap((group) => group.members);
    entry.brand = entry.groups[0].brand;
    entry.model = entry.groups[0].model;
    entry.market = entry.groups[0].market;
    // With only one or two generations on screen (a search for "F30" or "Golf
    // Mk7"), they open by themselves; otherwise they start closed.
    entry.open = state.openGens[entry.id] ?? genCount <= 2;
  }
  return entries;
}

function memberNumbers(group) {
  return group.members.map((car) => car.number).filter((value) => value != null);
}

function groupById(id) {
  return GROUPS.find((group) => group.id === id) || null;
}

// A row merged from several (a gearbox, body or drive version) still answers to
// the numbers its parts had, so an ID someone quoted keeps working.
function groupByNumber(number) {
  return GROUPS.find((group) => group.number === number) || GROUPS.find((group) => memberNumbers(group).includes(number)) || null;
}

// "#13169", "13169" or "id 13169" in the search box finds that variant by its ID.
function searchedNumber() {
  const match = state.query.trim().match(/^(?:id\s*)?#?\s*(\d{5})$/i);
  return match ? Number(match[1]) : null;
}

function numberTag(group) {
  if (group?.number == null) return "";
  return `<span class="car-number" title="Car ID. Quote it when you suggest an edit or request a model.">#${group.number}</span>`;
}

function consensus(group, key) {
  const present = group.members.filter((car) => car[key] != null && car[key] !== "");
  if (!present.length) return { kind: "empty" };
  if (present.every((car) => car[key] === present[0][key])) {
    if (present.length === group.members.length) return { kind: "shared", value: present[0][key] };
    return { kind: "partial", value: present[0][key], items: present };
  }
  return { kind: "split", items: present };
}

function focusNumber(focus, key, sample) {
  if (!focus) return null;
  const found = consensus(focus, key);
  if (found.kind === "shared" || found.kind === "partial") return found.value;
  if (found.kind !== "split") return null;
  const match = sample
    ? found.items.find((car) => car.body === sample.body && car.transmission === sample.transmission && car.phase === sample.phase)
      || found.items.find((car) => car.body === sample.body && car.transmission === sample.transmission)
      || found.items.find((car) => car.body === sample.body)
      || found.items.find((car) => car.transmission === sample.transmission)
    : null;
  return (match || found.items[0])[key];
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function fuelClass(fuel) {
  if (fuel === "Diesel") return "diesel";
  if (fuel === "Electric") return "electric";
  if (fuel.toLowerCase().includes("hybrid")) return "hybrid";
  return "petrol";
}

function gearboxLabel(transmission) {
  if (!transmission) return "";
  if (transmission === "6-speed manual or 8-speed automatic") return "Manual or auto";
  return transmission.replace("automatic", "auto");
}

function formatNumber(value, digits = 0) {
  return Number(value).toLocaleString("en-GB", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function formatKw(value) {
  const digits = Number.isInteger(value) ? 0 : 1;
  return `${formatNumber(value, digits)} kW`;
}

function formatPower(ps) {
  if (state.units.power === "hp") return `${formatNumber(ps * 0.98632)} hp`;
  if (state.units.power === "kw") return `${formatNumber(ps * 0.735499)} kW`;
  return `${formatNumber(ps)} PS`;
}

function formatTorque(nm) {
  if (state.units.torque === "lbft") return `${formatNumber(nm * 0.737562)} lb-ft`;
  return `${formatNumber(nm)} Nm`;
}

function formatSpeed(kmh) {
  if (state.units.speed === "mph") return `${formatNumber(kmh * 0.621371)} mph`;
  return `${formatNumber(kmh)} km/h`;
}

function formatDistance(km) {
  if (state.units.distance === "mi") return `${formatNumber(km * 0.621371)} mi`;
  return `${formatNumber(km)} km`;
}

function formatVolume(litres) {
  if (state.units.volume === "galuk") return `${formatNumber(litres / 4.54609, 1)} gal`;
  if (state.units.volume === "galus") return `${formatNumber(litres / 3.785411784, 1)} gal`;
  return `${formatNumber(litres)} L`;
}

function formatWeight(kg) {
  if (state.units.weight === "lb") return `${formatNumber(kg * 2.2046226218)} lb`;
  return `${formatNumber(kg)} kg`;
}

function formatLength(mm) {
  if (state.units.length === "in") return `${formatNumber(mm / 25.4, 1)} in`;
  return `${formatNumber(mm)} mm`;
}

function formatEconomyValue(value, fuel) {
  if (fuel === "Electric") {
    if (state.units.economy === "l100") return `${formatNumber(value, 1)} kWh/100 km`;
    return `${formatNumber((100 / value) * 0.621371, 1)} mi/kWh`;
  }
  if (state.units.economy === "mpguk") return `${formatNumber(282.481 / value, 1)} mpg`;
  if (state.units.economy === "mpgus") return `${formatNumber(235.215 / value, 1)} mpg`;
  return `${formatNumber(value, 1)} L/100 km`;
}

function economyKey(fuel) {
  return fuel === "Electric" ? "energyKwh100" : "economyL100";
}

function economyBasisHtml(members, html) {
  const bases = [...new Set(members.map((car) => car.economyBasis).filter(Boolean))];
  if (!bases.length || html === "N/A") return html;
  return `<span title="${escapeHtml(bases.join(", "))}">${html}</span>`;
}

function rangeKmValue(car) {
  if (car.rangeKm != null) return car.rangeKm;
  if (car.tankL != null && car.economyL100 != null) return (car.tankL / car.economyL100) * 100;
  return null;
}

function rangeTitle(cars) {
  const published = cars.filter((car) => car.rangeKm != null);
  const derived = cars.filter((car) => car.rangeKm == null && rangeKmValue(car) != null);
  const parts = [];
  if (published.length) parts.push([...new Set(published.map((car) => car.rangeBasis || "Published range"))].join(", "));
  if (derived.length) parts.push("Calculated from the published tank and combined consumption");
  return parts.join(". ");
}

function rangeText(members) {
  const rows = members.map((car) => ({ car, km: rangeKmValue(car) })).filter((row) => row.km != null);
  if (!rows.length) return "N/A";
  const values = [...new Set(rows.map((row) => row.km))].sort((a, b) => a - b);
  const shown = values.map((km) => (state.units.distance === "mi" ? km * 0.621371 : km));
  const low = formatNumber(shown[0]);
  const high = formatNumber(shown[shown.length - 1]);
  const unit = state.units.distance === "mi" ? "mi" : "km";
  const text = shown.length === 1 ? `${low} ${unit}` : `${low}–${high} ${unit}`;
  return `<span title="${escapeHtml(rangeTitle(rows.map((row) => row.car)))}">${text}</span>`;
}

function boardRangeHtml(group, focus) {
  const detail = scopedGroup(group);
  const text = rangeText(detail.members);
  if (!focus || text === "N/A") return text;
  const focusValues = scopedGroup(focus).members.map(rangeKmValue).filter((value) => value != null);
  if (!focusValues.length) return text;
  const mine = [...new Set(detail.members.map(rangeKmValue).filter((value) => value != null))].sort((a, b) => a - b);
  const base = focusValues.length === 1 ? focusValues[0] : Math.max(...focusValues);
  return `${text}${comparedDelta(group, mine, base, focus, "rangeKm")}`;
}

function filterLabel(car, key) {
  switch (key) {
    case "brand":
      return car.brand;
    case "model":
      return car.model;
    case "generation":
      return car.generation;
    case "variant":
      return car.variant;
    case "body":
      return car.body;
    case "years":
      return car.years;
    case "powerPs":
      return car.powerPs == null ? "—" : formatPower(car.powerPs);
    case "torqueNm":
      return car.torqueNm == null ? "—" : formatTorque(car.torqueNm);
    case "layout":
      return car.layout || "—";
    case "tankL":
      return car.tankL == null ? "—" : formatVolume(car.tankL);
    case "batteryKwh":
      return car.batteryKwh == null ? "—" : `${formatNumber(car.batteryKwh, Number.isInteger(car.batteryKwh) ? 0 : 1)} kWh`;
    case "rangeKm": {
      const km = rangeKmValue(car);
      return km == null ? "—" : formatDistance(km);
    }
    case "economy": {
      const keyName = economyKey(car.fuel);
      return car[keyName] == null ? "—" : formatEconomyValue(car[keyName], car.fuel);
    }
    case "fuel":
      return car.fuel;
    case "doors":
      return String(car.doors);
    case "drivetrain":
      return car.drivetrain;
    case "transmission":
      return gearboxLabel(car.transmission);
    case "zeroToHundred":
      return car.zeroToHundred == null ? "—" : `${formatNumber(car.zeroToHundred, 1)} s`;
    case "topSpeedKmh":
      return car.topSpeedKmh == null ? "—" : formatSpeed(car.topSpeedKmh);
    default:
      return "";
  }
}

function sortValue(group, key) {
  if (key === "brand") return group.brand;
  if (key === "model") return group.model;
  if (key === "generation") return group.members.map((car) => car.generation).join(" ");
  if (key === "transmission") return group.members.map((car) => gearCode(car.transmission)).join(" ");
  if (key === "body") return group.members.map((car) => car.body).join(" ");
  if (key === "years") {
    const edge = state.sortDir === "asc" ? "start" : "end";
    const ranks = group.members.map((car) => yearEdge(car.years, edge)).filter((value) => value != null);
    return ranks.length ? (state.sortDir === "asc" ? Math.min(...ranks) : Math.max(...ranks)) : null;
  }
  if (key === "powerPs" || key === "torqueNm" || key === "doors" || key === "zeroToHundred" || key === "topSpeedKmh" || key === "tankL" || key === "batteryKwh") {
    const values = group.members.map((car) => car[key]).filter((value) => value != null && value !== "");
    if (!values.length) return null;
    return state.sortDir === "asc" ? Math.min(...values) : Math.max(...values);
  }
  if (key === "rangeKm") {
    const values = group.members.map(rangeKmValue).filter((value) => value != null);
    if (!values.length) return null;
    return state.sortDir === "asc" ? Math.min(...values) : Math.max(...values);
  }
  if (key === "economy") {
    // Consumption (L/100 km, kWh/100 km), so lower is better in every unit.
    const values = group.members
      .map((car) => car[economyKey(car.fuel)])
      .filter((value) => value != null);
    if (!values.length) return null;
    return state.sortDir === "asc" ? Math.min(...values) : Math.max(...values);
  }
  const found = consensus(group, key);
  if (found.kind === "shared" || found.kind === "partial") return found.value;
  if (found.kind === "split") return found.items[0][key];
  return null;
}

function focusCar() {
  return groupById(state.focusId);
}

function percentDelta(value, base) {
  if (value == null || base == null || Number(base) === 0) return null;
  return ((Number(value) - Number(base)) / Math.abs(Number(base))) * 100;
}

function yearEdge(years, edge) {
  const nums = String(years).match(/\d{4}/g);
  if (!nums) return null;
  if (edge === "start") return Number(nums[0]);
  return /–\s*$/.test(String(years)) ? 9999 : Number(nums[nums.length - 1]);
}

function rebuildScores() {
  scoreRanks = {};
  for (const [key, direction] of Object.entries(SCORE_BEST)) {
    const unique = [...new Set(CARS.map((car) => car[key]).filter((value) => value != null && value !== ""))];
    unique.sort((a, b) => (direction === "high" ? b - a : a - b));
    const ranks = new Map();
    unique.forEach((value, index) => ranks.set(value, index + 1));
    scoreRanks[key] = ranks;
  }
}

let showScores = false;

function scoreMarkup(value, key) {
  if (!showScores) return "";
  const ranks = scoreRanks[key];
  if (!ranks || value == null || value === "" || !ranks.has(value)) return "";
  const rank = ranks.get(value);
  const name = { powerPs: "power", torqueNm: "torque", zeroToHundred: "0–62 time", topSpeedKmh: "top speed" }[key];
  const sense = SCORE_BEST[key] === "high" ? "highest" : "quickest";
  return `<span class="score" title="Rank ${rank}. 1 is the ${sense} ${name} among every listed variant.">${rank}</span>`;
}

// Figures where a lower number is better. Their percentages are flipped, so a
// positive (green) percentage always means better than the focus car: quicker,
// or using less fuel or energy, or emitting less CO₂.
const LOWER_IS_BETTER = new Set(["zeroToHundred", "economyL100", "energyKwh100", "co2"]);
// Tooltip wording for a positive and a negative percentage. Economy is worded
// so it reads right in L/100 km and in mpg.
const DELTA_WORDS = {
  zeroToHundred: ["quicker than", "slower than"],
  economyL100: ["more economical than", "less economical than"],
  energyKwh100: ["more efficient than", "less efficient than"],
  co2: ["less CO₂ than", "more CO₂ than"],
};

function deltaMarkup(value, base, focus, key = "") {
  let pct = percentDelta(value, base);
  if (pct == null || !focus) return "";
  const invert = LOWER_IS_BETTER.has(key);
  if (invert) pct = -pct;
  const rounded = Math.round(pct * 10) / 10;
  const abs = Math.abs(rounded);
  const digits = Number.isInteger(abs) ? 0 : 1;
  const shown = rounded === 0 ? "(0%)" : `(${rounded > 0 ? "+" : "−"}${formatNumber(abs, digits)}%)`;
  const tone = rounded > 0 ? " is-up" : rounded < 0 ? " is-down" : "";
  const words = DELTA_WORDS[key] || ["more than", "less than"];
  const dir = rounded > 0 ? words[0] : rounded < 0 ? words[1] : "the same as";
  const title = `${formatNumber(abs, 1)}% ${dir} the focus ${focus.variant}`;
  return `<span class="delta${tone}" title="${escapeHtml(title)}">${shown}</span>`;
}

function carHaystack(car) {
  const family = car.generation.startsWith("F3") ? "F30" : car.generation.startsWith("E9") ? "E90" : "";
  return [family, car.brand, car.model, car.generation, car.variant, car.phase, car.engine, car.fuel, car.drivetrain, car.transmission, car.body, bodyCode(car.body), car.market, car.years]
    .join(" ")
    .toLowerCase()
    // DS writes its models N°4, N°7 and N°8: let "n8" and "no8" find them too.
    .replace(/n°(\d)/g, "n$1 no$1")
    .replaceAll("°", "");
}

function queryTokens() {
  return state.query.toLowerCase().replace(/n°(\d)/g, "n$1").replaceAll("°", "").split(/\s+/).filter(Boolean);
}

function textMatches(haystack) {
  const tokens = queryTokens();
  if (!tokens.length) return true;
  const collapsed = haystack.replaceAll(" ", "");
  const words = haystack.split(/[^a-z0-9]+/).filter(Boolean);
  // Where each word starts once the spaces are removed, so a token typed without
  // spaces ("f80m3") matches across words but "ev6" does not match "cyclone v6".
  const starts = new Set();
  let position = 0;
  for (const part of haystack.split(" ")) {
    if (part) starts.add(position);
    position += part.length;
  }
  const collapsedMatch = (token) => {
    for (let at = collapsed.indexOf(token); at !== -1; at = collapsed.indexOf(token, at + 1)) {
      if (starts.has(at)) return true;
    }
    return false;
  };
  return tokens.every((token) => {
    if (token.length < 3) return words.some((word) => word.startsWith(token));
    return haystack.includes(token) || collapsedMatch(token);
  });
}

function matchesSearch(group) {
  if (state.brand !== "all" && group.brand !== state.brand) return false;
  const number = searchedNumber();
  if (number != null) return group.number === number || memberNumbers(group).includes(number);
  return textMatches(group.members.map(carHaystack).join(" "));
}

function carMatchesSearch(car) {
  if (state.brand !== "all" && car.brand !== state.brand) return false;
  return textMatches(carHaystack(car));
}

function passesFilters(group, exceptKey) {
  for (const [key, allowed] of Object.entries(state.columnFilters)) {
    if (key === exceptKey || !(allowed instanceof Set)) continue;
    if (!group.members.some((car) => allowed.has(filterLabel(car, key)))) return false;
  }
  return true;
}

function tieBreak(a, b) {
  const text = (value) => value || "";
  return (
    text(a.variant).localeCompare(text(b.variant), undefined, { numeric: true }) ||
    text(a.body).localeCompare(text(b.body)) ||
    text(a.years).localeCompare(text(b.years)) ||
    text(a.drivetrain).localeCompare(text(b.drivetrain)) ||
    text(a.transmission).localeCompare(text(b.transmission))
  );
}

function compareCars(a, b) {
  const key = state.sortKey;
  const av = sortValue(a, key);
  const bv = sortValue(b, key);
  const aMissing = av == null || av === "";
  const bMissing = bv == null || bv === "";
  if (aMissing || bMissing) {
    if (aMissing && bMissing) return tieBreak(a, b);
    return aMissing ? 1 : -1;
  }
  const result =
    typeof av === "number" && typeof bv === "number"
      ? av - bv
      : (key === "brand" ? letterName(av) : String(av)).localeCompare(key === "brand" ? letterName(bv) : String(bv), "en", { numeric: true, sensitivity: "base" });
  return (state.sortDir === "desc" ? -result : result) || tieBreak(a, b);
}

function visibleCars() {
  let rows = state.onlyCompared
    ? GROUPS.filter((group) => state.compareIds.includes(group.id))
    : GROUPS.filter((group) => matchesSearch(group) && passesFilters(group));
  if (state.favouritesOnly) rows = rows.filter((group) => group.members.some((car) => state.favourites.has(car.id)));
  return rows.sort(compareCars);
}

function shownGroup(group) {
  if (!state.favouritesOnly) return group;
  const members = group.members.filter((car) => state.favourites.has(car.id));
  return members.length ? { ...group, members } : group;
}

function favButton(group, carId) {
  const ids = carId ? [carId] : (groupById(group.id) || group).members.map((car) => car.id);
  const on = ids.length > 0 && ids.every((id) => state.favourites.has(id));
  return `<button type="button" class="fav-btn${on ? " is-on" : ""}" data-action="toggle-fav" data-id="${escapeHtml(group.id)}"${carId ? ` data-car="${escapeHtml(carId)}"` : ""} aria-pressed="${on}" aria-label="${on ? "Remove favourite" : "Favourite"}">★</button>`;
}

function optionSortValue(car, key) {
  if (key === "transmission") return gearboxLabel(car.transmission);
  if (key === "rangeKm") return rangeKmValue(car);
  if (key === "economy") return car[economyKey(car.fuel)] ?? null;
  return car[key];
}

function optionEntries(key) {
  const entries = new Map();
  const groups = state.onlyCompared
    ? GROUPS.filter((group) => state.compareIds.includes(group.id))
    : GROUPS.filter((group) => matchesSearch(group) && passesFilters(group, key));
  for (const group of groups) {
    for (const car of group.members) {
      const label = filterLabel(car, key);
      if (!entries.has(label)) entries.set(label, optionSortValue(car, key));
    }
  }
  return [...entries.entries()].sort((a, b) => {
    const aMissing = a[1] == null || a[1] === "";
    const bMissing = b[1] == null || b[1] === "";
    if (aMissing || bMissing) return aMissing === bMissing ? a[0].localeCompare(b[0]) : aMissing ? 1 : -1;
    if (typeof a[1] === "number" && typeof b[1] === "number") return a[1] - b[1];
    return String(a[0]).localeCompare(String(b[0]), undefined, { numeric: true, sensitivity: "base" });
  });
}

function paintMastCode() {
  const codes = [...new Set(CARS.map((car) => car.generation))].filter((code) => code && !/^\d{4}$/.test(code) && code.length <= 8);
  const mast = document.querySelector(".mast");
  if (!mast || !codes.length) return;
  mast.dataset.code = codes[Math.floor(Math.random() * codes.length)];
}

function letterName(value) {
  return String(value).normalize("NFD").replace(/\p{M}/gu, "");
}

function renderBrandOptions() {
  const brands = [...new Set(CARS.map((car) => car.brand))].sort((a, b) => letterName(a).localeCompare(letterName(b), "en", { sensitivity: "base" }));
  if (state.brand !== "all" && !brands.includes(state.brand)) state.brand = "all";
  const toggle = document.querySelector("#brands-toggle");
  if (toggle) {
    toggle.textContent = state.brand === "all" ? "Brands" : `Brands · ${state.brand}`;
    toggle.classList.toggle("is-on", state.brand !== "all");
    toggle.setAttribute("aria-expanded", String(state.brandsOpen));
  }
  brandBoxes.hidden = !state.brandsOpen;
  const items = [["all", "All"], ...brands.map((brand) => [brand, brand])];
  brandBoxes.innerHTML = items
    .map(([value, label]) => {
      const on = state.brand === value;
      const logo = BRAND_LOGO[value];
      return `<button type="button" class="brand-box${on ? " is-on" : ""}" role="radio" aria-checked="${on}" data-brand="${escapeHtml(value)}">${logo ? `<img class="${logoClass(value)}" src="${logo}" alt="" />` : ""}<span>${escapeHtml(label)}</span></button>`;
    })
    .join("");
  placeBrandBox();
}

function placeBrandBox() {
  if (!brandBoxes || brandBoxes.hidden) return;
  const button = document.querySelector("#brands-toggle");
  const tools = document.querySelector(".header-tools");
  const table = document.querySelector(".table-card");
  if (!button) return;
  const btn = button.getBoundingClientRect();
  const gap = 8;
  const narrow = window.innerWidth <= 720;
  if (narrow) {
    brandBoxes.style.left = "0px";
    brandBoxes.style.top = `${button.offsetHeight + gap}px`;
    brandBoxes.style.width = `${Math.max(160, Math.min(window.innerWidth - btn.left - 16, 520))}px`;
  } else {
    const toolsLeft = tools ? tools.getBoundingClientRect().left : window.innerWidth - 16;
    brandBoxes.style.top = "0px";
    brandBoxes.style.left = `${button.offsetWidth + gap}px`;
    brandBoxes.style.width = `${Math.max(0, toolsLeft - btn.right - gap * 2)}px`;
  }
  const boxTop = narrow ? btn.bottom + gap : btn.top;
  const tableTop = table ? table.getBoundingClientRect().top : window.innerHeight;
  brandBoxes.style.maxHeight = `${Math.max(0, tableTop - boxTop - gap)}px`;
}

function sortChoices(key) {
  if (key === "years") return [["desc", "Newest"], ["asc", "Oldest"]];
  if (key === "zeroToHundred") return [["asc", "Quickest"], ["desc", "Slowest"]];
  // Economy sorts by consumption whatever the units, so the most efficient
  // (lowest L/100 km or kWh/100 km, highest mpg) comes first.
  if (key === "economy") return [["asc", "Most efficient"], ["desc", "Least efficient"]];
  if (key === "powerPs" || key === "torqueNm" || key === "topSpeedKmh" || key === "doors" || key === "tankL" || key === "batteryKwh" || key === "rangeKm") return [["desc", "Highest"], ["asc", "Lowest"]];
  return [["asc", "A–Z"], ["desc", "Z–A"]];
}

function renderCols() {
  let colgroup = tableEl.querySelector("colgroup");
  if (!colgroup) {
    colgroup = document.createElement("colgroup");
    tableEl.insertBefore(colgroup, tableEl.firstChild);
  }
  colgroup.innerHTML = COLUMNS.map((column) => `<col style="width:${column.width}">`).join("");
}

function renderHead() {
  renderCols();
  headEl.innerHTML = `<tr>${COLUMNS.map((column) => {
    if (column.key === "compare") return `<th scope="col" class="compare"><span class="sr-only">Compare</span></th>`;
    const filtered = state.columnFilters[column.key] instanceof Set;
    const sort = state.sortKey === column.key ? (state.sortDir === "asc" ? "ascending" : "descending") : "none";
    return `<th scope="col" class="${column.key}${column.numeric ? " num" : ""}" aria-sort="${sort}">
      <div class="th-line">
        <button type="button" class="sort-btn" data-sort="${column.key}" ${column.title ? `title="${escapeHtml(column.title)}"` : ""}>${escapeHtml(column.label)}</button>
        <button type="button" class="filter-btn${filtered ? " is-on" : ""}" data-filter-key="${column.key}" aria-expanded="${state.openFilter === column.key}" aria-label="Filter ${escapeHtml(column.label)}" title="Filter ${escapeHtml(column.label)}">▾</button>
      </div>
    </th>`;
  }).join("")}</tr>`;
}

function codeTag(code, title) {
  return `<abbr class="body-code" title="${escapeHtml(title)}">${escapeHtml(code)}</abbr>`;
}

function uniqueCars(members, pick) {
  const seen = new Set();
  const cars = [];
  for (const car of members) {
    const code = pick(car);
    if (seen.has(code)) continue;
    seen.add(code);
    cars.push(car);
  }
  return cars;
}

function axisParts(subset, all) {
  const axes = [
    { differs: (car) => bodyCode(car.body), title: (car) => `${car.body} · ${car.generation}` },
    { differs: (car) => gearCode(car.transmission), title: (car) => car.transmission },
    { differs: (car) => phaseCode(car.phase), title: (car) => car.phase },
    { differs: (car) => car.drivetrain || "", title: (car) => car.drivetrain || "" },
  ];
  const parts = [];
  for (const axis of axes) {
    const subsetCodes = uniqueCars(subset, axis.differs);
    const allCodes = uniqueCars(all, axis.differs).map(axis.differs).join("|");
    const mine = subsetCodes.map(axis.differs).join("|");
    if (mine && mine !== allCodes) {
      parts.push(subsetCodes.map((car) => codeTag(axis.differs(car), axis.title(car))).join("/"));
    }
  }
  return parts.join(" ");
}

function valueClusters(members, key) {
  const buckets = new Map();
  for (const car of members) {
    if (car[key] == null || car[key] === "") continue;
    const id = String(car[key]);
    if (!buckets.has(id)) buckets.set(id, []);
    buckets.get(id).push(car);
  }
  return [...buckets.values()];
}

function inComparison(group, focus) {
  return Boolean(focus) && group.id !== focus.id && state.compareIds.includes(group.id);
}

function presentNumbers(group, key) {
  return [...new Set(group.members.map((car) => car[key]).filter((value) => value != null && value !== ""))].sort((a, b) => a - b);
}

function comparedDelta(group, values, base, focus, key) {
  if (!focus || !inComparison(group, focus) || base == null) return "";
  const marks = values.map((value) => deltaMarkup(value, base, focus, key)).filter(Boolean);
  return marks.length ? ` ${marks.join('<span class="body-sep"> · </span>')}` : "";
}

function rangeHtml(group, key, digits, unit, convert = (value) => value, focus = null) {
  const unique = presentNumbers(group, key);
  if (!unique.length) return "N/A";
  const best = SCORE_BEST[key] === "low" ? unique[0] : unique[unique.length - 1];
  const shown = unique.map(convert);
  const low = formatNumber(shown[0], digits);
  const high = formatNumber(shown[shown.length - 1], digits);
  const text = unique.length === 1 ? `${low} ${unit}` : `${low}–${high} ${unit}`;
  const delta = comparedDelta(group, unique, focus ? focusNumber(focus, key) : null, focus, key);
  return `${text}${scoreMarkup(best, key)}${delta}`;
}

function figureHtml(group, key, focus, format, withDelta) {
  if (!group) return "N/A";
  const found = consensus(group, key);
  const active = withDelta && focus && inComparison(group, focus);
  if (found.kind === "empty") return "N/A";
  if (found.kind === "shared" || found.kind === "partial") {
    const sample = found.kind === "partial" ? found.items[0] : group.members[0];
    const delta = active ? deltaMarkup(found.value, focusNumber(focus, key, sample), focus, key) : "";
    const who = found.kind === "partial" ? ` ${axisParts(found.items, group.members)}` : "";
    return `${format(found.value)}${scoreMarkup(found.value, key)}${who}${delta}`;
  }
  return `<span class="split-figs">${valueClusters(found.items, key)
    .map((items) => {
      const delta = active ? deltaMarkup(items[0][key], focusNumber(focus, key, items[0]), focus, key) : "";
      const who = axisParts(items, group.members);
      return `<span class="split-line">${who ? `${who} ` : ""}${format(items[0][key])}${scoreMarkup(items[0][key], key)}${delta}</span>`;
    })
    .join("")}</span>`;
}

function cellHtml(group, column, focus) {
  switch (column.key) {
    case "compare": {
      const compared = state.compareIds.includes(group.id);
      const isFocus = group.id === state.focusId;
      const label = isFocus ? "Focus" : compared ? "Added" : "Compare";
      const focusButton =
        compared && !isFocus
          ? `<button type="button" class="focus-btn" data-action="set-focus" data-id="${escapeHtml(group.id)}">Set focus</button>`
          : "";
      const expand =
        group.members.length > 1
          ? `<button type="button" class="expand-btn" data-action="toggle-row" data-id="${escapeHtml(group.id)}" aria-expanded="${state.openRows[group.id] ? "true" : "false"}" aria-label="${state.openRows[group.id] ? "Hide variants" : "Show variants"}">${state.openRows[group.id] ? "▾" : "▸"}</button>`
          : "";
      return `<div class="compare-stack">
          <span class="compare-row"><button type="button" class="compare-btn${isFocus ? " is-focus" : ""}" data-action="toggle-compare" data-id="${escapeHtml(group.id)}" aria-pressed="${compared}">${label}</button>${rowThumbHtml(group)}${expand}</span>
          ${focusButton}
        </div>`;
    }
    case "variant":
      return `<span class="variant-line"><strong>${escapeHtml(group.variant)}</strong>${favButton(group)}</span>`;
    case "brand": {
      const logo = BRAND_LOGO[group.brand];
      const mark = logo ? `<img class="brand-logo ${logoClass(group.brand)}" src="${logo}" alt="" />` : "";
      return `<span class="brand-cell">${mark}${escapeHtml(group.brand)}</span>`;
    }
    case "model":
      return `<strong>${escapeHtml(group.model)}</strong>`;
    case "generation": {
      const codes = uniqueCars(group.members, (car) => car.generation).filter((car) => car.generation);
      if (!codes.length) return "N/A";
      return codes.map((car) => escapeHtml(car.generation)).join('<span class="body-sep"> · </span>');
    }
    case "body": {
      const bodies = uniqueCars(group.members, (car) => car.body).filter((car) => car.body);
      if (!bodies.length) return "N/A";
      return bodies
        .map((car) => codeTag(bodyCode(car.body), `${car.body} · ${car.generation}`))
        .join('<span class="body-sep"> · </span>');
    }
    case "years": {
      const years = uniqueCars(group.members, (car) => car.years).filter((car) => car.years);
      if (!years.length) return "N/A";
      if (years.length === 1) return escapeHtml(years[0].years);
      return `<span class="phase-stack">${years.map((car) => `<span>${escapeHtml(car.years)}</span>`).join("")}</span>`;
    }
    case "powerPs":
      return `<span${group.powerKw == null ? "" : ` title="${escapeHtml(formatKw(group.powerKw))}"`}>${figureHtml(group, "powerPs", focus, formatPower, column.delta)}</span>`;
    case "torqueNm":
      return figureHtml(group, "torqueNm", focus, formatTorque, column.delta);
    case "layout":
      return escapeHtml(group.layout || "N/A");
    case "tankL":
      return figureHtml(group, "tankL", focus, formatVolume, false);
    case "batteryKwh":
      return figureHtml(group, "batteryKwh", focus, (value) => `${formatNumber(value, Number.isInteger(value) ? 0 : 1)} kWh`, false);
    case "rangeKm":
      return rangeText(group.members);
    case "economy":
      return economyBasisHtml(group.members, figureHtml(group, economyKey(group.fuel), focus, (value) => formatEconomyValue(value, group.fuel), false));
    case "fuel":
      return group.fuel ? `<span class="pill ${fuelClass(group.fuel)}">${escapeHtml(group.fuel)}</span>` : "N/A";
    case "doors":
      return figureHtml(group, "doors", focus, (value) => String(value), false);
    case "drivetrain": {
      const drives = uniqueCars(group.members, (car) => car.drivetrain).filter((car) => car.drivetrain);
      return drives.length ? drives.map((car) => escapeHtml(car.drivetrain)).join('<span class="body-sep"> · </span>') : "N/A";
    }
    case "transmission": {
      const full = groupById(group.id) || group;
      if (gearStatsDiffer(full)) return gearSelect(full);
      const tags = uniqueCars(group.members, (car) => car.transmission)
        .filter((car) => car.transmission)
        .map((car) => codeTag(gearCode(car.transmission), car.transmission));
      return tags.length ? tags.join('<span class="body-sep"> · </span>') : "N/A";
    }
    case "zeroToHundred":
      return rangeHtml(group, "zeroToHundred", 1, "s");
    case "topSpeedKmh":
      return rangeHtml(group, "topSpeedKmh", 0, state.units.speed === "mph" ? "mph" : "km/h", (value) => (state.units.speed === "mph" ? value * 0.621371 : value));
    default:
      return "";
  }
}

function memberLabel(car, group) {
  const drives = group ? new Set(group.members.map((member) => member.drivetrain)).size > 1 : false;
  return [car.body, gearCode(car.transmission), drives ? car.drivetrain : "", car.phase].filter(Boolean).join(" · ");
}

function childCell(car, column, group) {
  switch (column.key) {
    case "compare":
      return "";
    case "brand":
    case "model":
    case "generation":
      return "";
    case "variant":
      return `<span class="variant-line"><span class="child-label">${escapeHtml(memberLabel(car, group))}</span>${favButton(group, car.id)}</span>`;
    case "body":
      return escapeHtml(car.body);
    case "years":
      return escapeHtml(car.years);
    case "powerPs":
      return car.powerPs == null ? "N/A" : formatPower(car.powerPs);
    case "torqueNm":
      return car.torqueNm == null ? "N/A" : formatTorque(car.torqueNm);
    case "layout":
      return car.layout ? escapeHtml(car.layout) : "N/A";
    case "tankL":
      return car.tankL == null ? "N/A" : formatVolume(car.tankL);
    case "batteryKwh":
      return car.batteryKwh == null ? "N/A" : `${formatNumber(car.batteryKwh, Number.isInteger(car.batteryKwh) ? 0 : 1)} kWh`;
    case "rangeKm":
      return rangeText([car]);
    case "economy": {
      const raw = car[economyKey(car.fuel)];
      return raw == null ? "N/A" : formatEconomyValue(raw, car.fuel);
    }
    case "fuel":
      return car.fuel ? `<span class="pill ${fuelClass(car.fuel)}">${escapeHtml(car.fuel)}</span>` : "N/A";
    case "doors":
      return car.doors == null ? "N/A" : String(car.doors);
    case "drivetrain":
      return escapeHtml(car.drivetrain);
    case "transmission":
      return car.transmission ? codeTag(gearCode(car.transmission), car.transmission) : "N/A";
    case "zeroToHundred":
      return car.zeroToHundred == null ? "N/A" : `${formatNumber(car.zeroToHundred, 1)} s`;
    case "topSpeedKmh":
      return car.topSpeedKmh == null ? "N/A" : formatSpeed(car.topSpeedKmh);
    default:
      return "N/A";
  }
}

function spanText(values, format) {
  const list = values.filter((value) => value != null && value !== "");
  if (!list.length) return "N/A";
  const low = Math.min(...list);
  const high = Math.max(...list);
  if (low === high) return format(low);
  const lowText = format(low);
  const highText = format(high);
  const unit = highText.match(/\s[^\s\d]+$/)?.[0] || "";
  return `${unit && lowText.endsWith(unit) ? lowText.slice(0, -unit.length) : lowText}–${highText}`;
}

function genYears(members) {
  const starts = members.map((car) => yearEdge(car.years, "start")).filter((value) => value != null);
  const ends = members.map((car) => yearEdge(car.years, "end")).filter((value) => value != null);
  if (!starts.length) return "N/A";
  const start = Math.min(...starts);
  const end = Math.max(...ends);
  if (end === 9999) return `${start}–`;
  return start === end ? String(start) : `${start}–${end}`;
}

function genList(members, pick, render = escapeHtml, max = 3) {
  const items = uniqueCars(members, pick).filter((car) => pick(car));
  if (!items.length) return "N/A";
  const shown = items.length > max ? items.slice(0, max - 1) : items;
  const rest = items.length - shown.length;
  const more = rest ? `<span class="gen-more" title="${escapeHtml(items.slice(shown.length).map(pick).join(", "))}"> +${rest}</span>` : "";
  return shown.map((car) => render(pick(car), car)).join('<span class="body-sep"> · </span>') + more;
}

function genCell(entry, column) {
  const members = entry.members;
  switch (column.key) {
    case "compare":
      return `<div class="compare-stack"><span class="compare-row"><button type="button" class="expand-btn gen-expand" data-action="toggle-gen" data-id="${escapeHtml(entry.id)}" aria-expanded="${entry.open}" aria-label="${entry.open ? "Hide variants" : "Show variants"}">${entry.open ? "▾" : "▸"} <span>${entry.open ? "Hide" : "Show"}</span></button>${rowThumbHtml(entry)}</span></div>`;
    case "brand": {
      const logo = BRAND_LOGO[entry.brand];
      const mark = logo ? `<img class="brand-logo ${logoClass(entry.brand)}" src="${logo}" alt="" />` : "";
      return `<span class="brand-cell">${mark}${escapeHtml(entry.brand)}</span>`;
    }
    case "model":
      return `<strong>${escapeHtml(entry.model)}</strong>`;
    case "generation":
      return genList(members, (car) => car.generation);
    case "variant":
      return `<span class="gen-count">${formatNumber(entry.groups.length)} variants</span>`;
    case "body":
      return genList(members, (car) => car.body, (body, car) => codeTag(bodyCode(body), `${body} · ${car.generation}`));
    case "years":
      return escapeHtml(genYears(members));
    case "powerPs":
      return spanText(members.map((car) => car.powerPs), formatPower);
    case "torqueNm":
      return spanText(members.map((car) => car.torqueNm), formatTorque);
    case "fuel":
      return `<span class="gen-fuels">${genList(members, (car) => car.fuel, (fuel) => `<span class="pill ${fuelClass(fuel)}">${escapeHtml(fuel)}</span>`, 2)}</span>`;
    case "doors":
      return genList(members, (car) => (car.doors == null ? "" : String(car.doors)));
    case "drivetrain":
      return genList(members, (car) => car.drivetrain);
    case "transmission":
      return genList(members, (car) => gearCode(car.transmission), (code, car) => codeTag(code, car.transmission));
    case "zeroToHundred":
      return spanText(members.map((car) => car.zeroToHundred), (value) => `${formatNumber(value, 1)} s`);
    case "topSpeedKmh":
      return spanText(members.map((car) => car.topSpeedKmh), formatSpeed);
    case "layout": {
      const layouts = uniqueCars(members, (car) => car.layout).filter((car) => car.layout);
      if (!layouts.length) return "N/A";
      return layouts.length > 3 ? `${layouts.length} layouts` : layouts.map((car) => escapeHtml(car.layout)).join('<span class="body-sep"> · </span>');
    }
    case "tankL":
      return spanText(members.map((car) => car.tankL), formatVolume);
    case "batteryKwh":
      return spanText(members.map((car) => car.batteryKwh), (value) => `${formatNumber(value, Number.isInteger(value) ? 0 : 1)} kWh`);
    case "rangeKm":
      return spanText(members.map(rangeKmValue), formatDistance);
    case "economy": {
      const fuels = new Set(members.map((car) => economyKey(car.fuel)));
      if (fuels.size !== 1) return "";
      const key = [...fuels][0];
      return spanText(members.map((car) => car[key]), (value) => formatEconomyValue(value, members[0].fuel));
    }
    default:
      return "";
  }
}

function genRowHtml(entry, index) {
  const classes = ["is-gen", index % 2 ? "is-alt" : "", entry.open ? "is-open" : ""].filter(Boolean).join(" ");
  const cells = COLUMNS.map((column) => `<td class="${column.key}${column.numeric ? " num" : ""}">${genCell(entry, column)}</td>`).join("");
  return `<tr class="${classes}" data-id="${escapeHtml(entry.id)}" data-gen="1" data-index="${index}" tabindex="0" aria-expanded="${entry.open}">${cells}</tr>`;
}

function rowHtml(group, focus, child, index, nested = false) {
  const classes = [
    group.id === state.focusId ? "is-focus" : "",
    state.compareIds.includes(group.id) && group.id !== state.focusId ? "is-compare" : "",
    child ? "is-child" : "",
    !child && !nested && index % 2 ? "is-alt" : "",
    nested && !child ? "is-nested" : "",
  ]
    .filter(Boolean)
    .join(" ");
  const shown = child ? group : scopedGroup(group);
  const cells = COLUMNS.map((column) => `<td class="${column.key}${column.numeric ? " num" : ""}">${child ? childCell(child, column, group) : cellHtml(shown, column, focus)}</td>`).join("");
  const expanded = group.members.length > 1 && state.openRows[group.id] ? "true" : "false";
  const place = nested ? "" : `data-index="${index}" `;
  return `<tr class="${classes}" data-id="${escapeHtml(group.id)}" ${child ? "" : `${place}tabindex="0" aria-selected="${group.id === state.selectedId}" aria-expanded="${group.members.length > 1 ? expanded : "false"}"`}>${cells}</tr>`;
}

let rowList = [];
let rowIndex = new Map();
let rowFocus = null;
let rowHeights = [];
let rowPrefix = [0];
let rowEstimate = 34;
let paintedKey = "";
let paintingRows = false;

function groupLines(group) {
  const shown = shownGroup(group);
  return shown.members.length > 1 && state.openRows[group.id] ? 1 + shown.members.length : 1;
}

function estimateSpan(entry) {
  if (!entry.isGen) return groupLines(entry) * rowEstimate;
  if (!entry.open) return rowEstimate;
  return (1 + entry.groups.reduce((sum, group) => sum + groupLines(group), 0)) * rowEstimate;
}

function rebuildRowPrefix() {
  rowPrefix = new Array(rowList.length + 1);
  rowPrefix[0] = 0;
  for (let i = 0; i < rowList.length; i++) rowPrefix[i + 1] = rowPrefix[i] + (rowHeights[i] || estimateSpan(rowList[i]));
}

function indexAt(offset) {
  let lo = 0;
  let hi = rowList.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (rowPrefix[mid + 1] <= offset) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function padRow(height) {
  return `<tr class="row-pad" aria-hidden="true"><td colspan="${COLUMNS.length}"><div style="height:${Math.max(0, height)}px"></div></td></tr>`;
}

function rowsHtml(focus, start, end) {
  let html = "";
  const groupHtml = (raw, index, nested) => {
    const group = shownGroup(raw);
    let out = rowHtml(group, focus, null, index, nested);
    if (group.members.length > 1 && state.openRows[group.id]) {
      for (const member of group.members) out += rowHtml(group, focus, member, index, nested);
    }
    return out;
  };
  for (let index = start; index < end; index++) {
    const entry = rowList[index];
    if (!entry.isGen) {
      html += groupHtml(entry, index, false);
      continue;
    }
    html += genRowHtml(entry, index);
    if (entry.open) for (const group of entry.groups) html += groupHtml(group, index, true);
  }
  return html;
}

function measurePaintedRows(scrollTop) {
  const nodes = rowsEl.children;
  let changed = false;
  let aboveDelta = 0;
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    if (!node.dataset.index) continue;
    const index = Number(node.dataset.index);
    let height = node.offsetHeight;
    while (nodes[i + 1] && !nodes[i + 1].dataset.index && !nodes[i + 1].classList.contains("row-pad")) {
      i += 1;
      height += nodes[i].offsetHeight;
    }
    const previous = rowHeights[index] || estimateSpan(rowList[index]);
    if (!height || height === previous) continue;
    rowHeights[index] = height;
    changed = true;
    if (previous === rowEstimate && height > 20 && height < 64) rowEstimate = height;
    if (rowPrefix[index] < scrollTop) aboveDelta += height - previous;
  }
  if (!changed) return false;
  rebuildRowPrefix();
  const pads = rowsEl.querySelectorAll(".row-pad div");
  if (pads[0]) pads[0].style.height = `${rowPrefix[paintedStart]}px`;
  if (pads[1]) pads[1].style.height = `${Math.max(0, rowPrefix[rowList.length] - rowPrefix[paintedEnd])}px`;
  if (aboveDelta) tableScroll.scrollTop += aboveDelta;
  return true;
}

let paintedStart = 0;
let paintedEnd = 0;

function paintWindow(scrollTop, depth = 0) {
  if (paintingRows || !rowList.length || depth > 2) return;
  const thead = tableScroll.querySelector("thead");
  const head = thead ? thead.offsetHeight : 0;
  const view = tableScroll.clientHeight || 700;
  const bodyTop = Math.max(0, scrollTop - head);
  const bodyBottom = Math.max(bodyTop, scrollTop + view - head);
  const overscan = 18;
  const start = Math.max(0, indexAt(bodyTop) - overscan);
  const end = Math.min(rowList.length, indexAt(bodyBottom) + overscan);
  const open = Object.keys(state.openRows).filter((id) => state.openRows[id]).join(",") + "/" + rowList.filter((entry) => entry.isGen && entry.open).map((entry) => entry.id).join(",");
  const key = `${start}:${end}:${state.focusId || ""}:${state.selectedId || ""}:${open}:${state.units.speed}:${state.units.power}`;
  if (key === paintedKey) return;
  paintingRows = true;
  paintedKey = key;
  paintedStart = start;
  paintedEnd = end;
  rowsEl.innerHTML = padRow(rowPrefix[start]) + rowsHtml(rowFocus, start, end) + padRow(rowPrefix[rowList.length] - rowPrefix[end]);
  const changed = measurePaintedRows(scrollTop);
  paintingRows = false;
  if (!changed) return;
  const nextStart = Math.max(0, indexAt(bodyTop) - overscan);
  const nextEnd = Math.min(rowList.length, indexAt(bodyBottom) + overscan);
  if (nextStart !== start || nextEnd !== end) {
    paintedKey = "";
    paintWindow(tableScroll.scrollTop, depth + 1);
  }
}

function renderBody(cars, focus) {
  rowList = buildEntries(cars);
  rowIndex = new Map();
  rowList.forEach((entry, index) => {
    if (entry.isGen) for (const group of entry.groups) rowIndex.set(group.id, index);
    else rowIndex.set(entry.id, index);
  });
  rowFocus = focus;
  rowHeights = [];
  paintedKey = "";
  rebuildRowPrefix();
  paintWindow(tableScroll.scrollTop);
}

function bodySummary(group) {
  return uniqueCars(group.members, (car) => car.body).map((car) => bodyCode(car.body)).join(" · ");
}

function hideButton() {
  if (!state.compareIds.length) return "";
  const label = state.onlyCompared ? "Show all" : "Hide others";
  return `<button type="button" id="hide-others" class="${state.onlyCompared ? "is-on" : ""}">${label}</button>`;
}

function renderStatus(cars) {
  const byGen = state.groupBy === "generation" && !state.onlyCompared;
  const gens = byGen ? new Set(cars.map(genKey)).size : 0;
  const genText = byGen ? `${formatNumber(gens)} ${gens === 1 ? "generation" : "generations"}, ` : "";
  countEl.textContent = state.onlyCompared
    ? `Showing ${formatNumber(cars.length)} compared`
    : cars.length === GROUPS.length
      ? `${genText}${formatNumber(cars.length)} variants`
      : `Showing ${genText}${formatNumber(cars.length)} of ${formatNumber(GROUPS.length)} variants`;
  for (const button of document.querySelectorAll(".group-switch [data-group]")) {
    button.setAttribute("aria-pressed", String(button.dataset.group === state.groupBy));
  }
  const focus = focusCar();
  if (!focus) {
    compareEl.textContent = "";
    return;
  }
  const others = state.compareIds.filter((id) => id !== focus.id).length;
  const gears = uniqueCars(focus.members, (car) => car.transmission).map((car) => gearCode(car.transmission)).join(" · ");
  const name = `${escapeHtml(focus.variant)} ${escapeHtml(bodySummary(focus))}`;
  if (!others) {
    compareEl.innerHTML = `Focus is <strong>${name}</strong>. Compare another car to see how its figures differ. ${hideButton()} <button type="button" id="clear-compare">Clear</button>`;
    return;
  }
  const expandLabel = state.expanded ? "Hide side by side" : "Expand side by side";
  compareEl.innerHTML = `Percentages are versus the focus, <strong>${name}</strong>, ${escapeHtml(gears)}. ${formatNumber(others)} other ${others === 1 ? "car" : "cars"} selected. <button type="button" id="expand-compare">${expandLabel}</button> ${hideButton()} <button type="button" id="clear-compare">Clear comparison</button>`;
}

function fact(label, value) {
  const shown = value == null || value === "" || value === "—" ? "N/A" : value;
  return `<div class="fact"><dt>${label}</dt><dd>${shown}</dd></div>`;
}

function scopedGroup(group) {
  if (!group) return null;
  let members = group.members;
  const body = state.detailBody[group.id];
  const gear = state.detailGear[group.id];
  if (body) members = members.filter((car) => car.body === body);
  if (gear) members = members.filter((car) => car.transmission === gear);
  return members.length ? { ...group, members } : group;
}

function gearStatsDiffer(group) {
  const buckets = new Map();
  for (const car of group.members) {
    if (!buckets.has(car.transmission)) buckets.set(car.transmission, []);
    buckets.get(car.transmission).push(car);
  }
  if (buckets.size < 2) return false;
  const keys = ["zeroToHundred", "topSpeedKmh", "economyL100", "energyKwh100", "co2", "weightKg", "rangeKm", "batteryKwh"];
  const lists = [...buckets.values()];
  const signature = (cars, key) => [...new Set(cars.map((car) => (car[key] == null || car[key] === "" ? "" : String(car[key]))))].sort().join(",");
  return keys.some((key) => new Set(lists.map((cars) => signature(cars, key))).size > 1);
}

function gearSelect(group) {
  const selected = state.detailGear[group.id] || "";
  const options = uniqueCars(group.members, (car) => car.transmission)
    .map((car) => `<option value="${escapeHtml(car.transmission)}"${selected === car.transmission ? " selected" : ""}>${escapeHtml(gearCode(car.transmission))}</option>`)
    .join("");
  return `<select class="gear-select" data-action="pick-gear" data-id="${escapeHtml(group.id)}" aria-label="Transmission"><option value="">Gears</option>${options}</select>`;
}

function bodyPicks(group) {
  const selected = state.detailBody[group.id] || "";
  return uniqueCars(group.members, (car) => car.body)
    .map((car) => {
      const on = selected === car.body;
      return `<button type="button" class="body-pick${on ? " is-on" : ""}" data-action="pick-body" data-id="${escapeHtml(group.id)}" data-body="${escapeHtml(car.body)}" aria-pressed="${on}">${escapeHtml(car.body)}</button>`;
    })
    .join("");
}

function sheetFigure(group, key, focus, format) {
  return figureHtml(group, key, focus, format, true);
}

const MAX_PHOTOS = 3;
const PHOTO_EDGE = 1600;
const PHOTO_BYTES = 1_400_000;

const SUGGESTION_FIELDS = ["Photo", "Power", "Torque", "0–62", "Top speed", "Economy", "CO₂", "Kerb weight", "Tank", "Battery", "Range", "Engine", "Gearbox", "Year", "Something missing"];

function suggestionStatus(status, field) {
  if (status === "ready" && field === "Photo") return "Checked. This photo is on the catalogue.";
  if (status === "ready") return "Checked. This figure is on the catalogue.";
  if (status === "rejected") return "Not used.";
  return "Waiting to be checked.";
}

function suggestionHtml(group) {
  const options = SUGGESTION_FIELDS.map((field) => `<option value="${escapeHtml(field)}">${escapeHtml(field)}</option>`).join("");
  return `<dialog class="suggest-dialog">
    <form class="suggest">
      <div class="suggest-head">
        <h3>Suggest an edit</h3>
        <button type="button" data-action="close-suggest">Close</button>
      </div>
      <p>If a figure on this car${group.number != null ? ` (ID #${group.number})` : ""} is wrong or missing, write what it should say and where it was published. It is checked before it can be added to the catalogue.</p>
      <div class="suggest-grid">
        <label>Detail<select name="field" required>${options}</select></label>
        <label>Suggested figure<input name="suggestion" maxlength="240" placeholder="231 PS, or the missing tank size" /></label>
        <label>Published source<input name="source" maxlength="240" placeholder="Press kit, brochure, or page" /></label>
        <label>Photos, up to ${MAX_PHOTOS}<input name="photos" type="file" accept="image/*" multiple /></label>
        <p class="suggest-hint">Choose Photo above to offer a picture of this car, or attach a photo of a brochure or spec sheet as the source. Photos are only shown once they have been checked.</p>
        <button type="submit">Send suggestion</button>
      </div>
      <p class="suggest-note" hidden></p>
      <ul class="suggest-list" data-car="${escapeHtml(group.id)}" hidden></ul>
    </form>
  </dialog>`;
}

async function refreshSuggestions() {
  const list = sheetEl.querySelector(".suggest-list");
  if (!list || !state.selectedId) return;
  const carId = state.selectedId;
  let payload;
  try {
    const response = await fetch(`/api/suggestions?car=${encodeURIComponent(carId)}`);
    if (!response.ok) throw new Error("unavailable");
    payload = await response.json();
  } catch {
    return;
  }
  if (state.selectedId !== carId || !sheetEl.querySelector(".suggest-list")) return;
  const items = payload.suggestions || [];
  list.hidden = !items.length;
  list.innerHTML = items
    .map(
      (item) => `<li>
        <span><strong>${escapeHtml(item.field)}</strong> ${escapeHtml(item.suggestion)}${item.source ? ` <span class="suggest-source">${escapeHtml(item.source)}</span>` : ""}${suggestionPhotos(item)}</span>
        <span class="suggest-state is-${escapeHtml(item.status)}">${escapeHtml(suggestionStatus(item.status, item.field))}</span>
      </li>`,
    )
    .join("");
}

// Checked photos are shown as thumbnails; unchecked ones only as a count.
function suggestionPhotos(item) {
  const images = (item.images || []).filter(Number.isInteger);
  if (images.length) {
    return `<span class="suggest-photos">${images
      .map((id) => `<img class="suggest-photo" src="/api/images/${id}" alt="Photo sent with this suggestion" loading="lazy" onerror="this.remove()" />`)
      .join("")}</span>`;
  }
  const count = Number(item.photoCount) || 0;
  return count ? ` <span class="suggest-source">${count} ${count === 1 ? "photo" : "photos"}</span>` : "";
}

function carPhotoFile(group) {
  const keys = [];
  for (const car of group.members) {
    keys.push(`${car.brand}|${car.model}|${car.generation}|${car.variant}`);
    keys.push(`${car.brand}|${car.model}|${car.generation}`);
  }
  return [...new Set(keys)].map((key) => CAR_PHOTOS[key]).find(Boolean) || "";
}

// Small photo after the Compare button. A cut-out (js/car-cutouts.js) is used
// when one was made from the same Commons photo; the lightbox always shows the
// original photo with its credit.
// Hidden until every row with a photo has a clean cut-out: set to true to show.
const SHOW_ROW_THUMBS = false;

function rowThumbHtml(group) {
  if (!SHOW_ROW_THUMBS) return "";
  const uploaded = group.members.map((car) => car.photoUrl).find(Boolean);
  const file = uploaded ? "" : carPhotoFile(group);
  if (!uploaded && !file) return "";
  const commons = (width) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`;
  const cutout = file && typeof CAR_CUTOUTS !== "undefined" ? CAR_CUTOUTS[file] : "";
  const thumb = uploaded || cutout || commons(120);
  const full = uploaded || commons(1600);
  return `<button type="button" class="row-thumb${cutout ? " is-cutout" : ""}" data-action="open-photo" data-src="${escapeHtml(full)}" aria-label="Enlarge photo"><img src="${escapeHtml(thumb)}" alt="" loading="lazy" decoding="async" onerror="this.parentNode.remove()" /></button>`;
}

function carPhotoHtml(group) {
  // A checked "Photo" suggestion takes the place of the Wikimedia picture.
  const uploaded = group.members.map((car) => car.photoUrl).find(Boolean);
  const file = uploaded ? "" : carPhotoFile(group);
  if (!uploaded && !file) return "";
  const src = uploaded || `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=900`;
  return `<img class="car-photo" src="${src}" alt="" loading="lazy" onerror="this.remove()" />`;
}

function renderSheet() {
  const group = groupById(state.selectedId);
  if (!group) {
    sheetEl.hidden = true;
    sheetEl.innerHTML = "";
    return;
  }
  sheetEl.hidden = false;
  const focus = focusCar();
  const generations = [...new Set(group.members.map((car) => car.generation).filter(Boolean))].join(" · ");
  const years = [...new Set(group.members.map((car) => car.years).filter(Boolean))].join(" · ");
  showScores = true;
  let rows = "";
  try {
    rows = boardRows([group]).map(([label, value]) => `<tr><th scope="row">${escapeHtml(label)}</th><td>${boardValue(value(group, focus))}</td></tr>`).join("");
  } finally {
    showScores = false;
  }
  sheetEl.innerHTML = `
    <div class="sheet-head">
      <p class="sheet-kicker">${escapeHtml(generations ? `${group.brand} · ${generations}` : group.brand)} ${numberTag(group)}</p>
      <div class="sheet-actions">
        ${favButton(group)}
        <button type="button" class="suggest-open" data-action="open-suggest">Suggest an edit</button>
        <button class="sheet-close" type="button">Close</button>
      </div>
    </div>
    <div class="sheet-layout">
      <div>
        ${carPhotoHtml(group)}
        <h2>${escapeHtml(group.variant)}</h2>
        <p class="sheet-meta">${[group.model, years, group.market].filter(Boolean).map((part) => escapeHtml(part)).join(" · ")}</p>
        ${group.requested ? `<p class="sheet-meta">Requested model. Figures stay blank until a published spec is added.</p>` : ""}
        <div class="board-picks">${bodyPicks(group)}</div>
      </div>
      <table class="detail-table">
        <tbody>${rows}</tbody>
      </table>
    </div>
    ${suggestionHtml(group)}
  `;
}

function positionSheet() {
  if (sheetEl.hidden || !state.selectedId) return;
  const row = selectedRow(state.selectedId);
  const cell = row?.querySelector("td.model");
  const width = sheetEl.offsetWidth || 360;
  let left = 16;
  let top = 8;
  if (cell) {
    const rect = cell.getBoundingClientRect();
    left = rect.left;
    top = rect.top;
  } else {
    const index = rowIndex.get(state.selectedId);
    const headCell = document.querySelector("thead th.model");
    if (index == null || !headCell) return;
    const head = tableScroll.querySelector("thead")?.offsetHeight || 0;
    left = headCell.getBoundingClientRect().left;
    top = tableScroll.getBoundingClientRect().top + head + rowPrefix[index] - tableScroll.scrollTop;
  }
  left = Math.max(8, Math.min(left, window.innerWidth - width - 8));
  top = Math.max(8, top);
  sheetEl.style.left = `${left}px`;
  sheetEl.style.top = `${top}px`;
  sheetEl.style.maxHeight = `${Math.max(160, window.innerHeight - top - 8)}px`;
}

// The side-by-side board floats over the table as a box only as big as its
// contents, centred on the table. It never scrolls: when the contents are bigger
// than the space below the controls (or the whole window, when that space is
// short), the text shrinks until they fit.
function boardArea(whole = false) {
  const card = document.querySelector(".table-card");
  if (!card) return null;
  const rect = card.getBoundingClientRect();
  const gap = 8;
  const top = Math.max(gap, rect.top + gap);
  if (whole || window.innerHeight - top < window.innerHeight * 0.6) {
    return { left: gap, top: gap, width: window.innerWidth - gap * 2, height: window.innerHeight - gap * 2 };
  }
  const left = Math.max(gap, rect.left + gap);
  const right = Math.min(window.innerWidth - gap, rect.right - gap);
  return { left, top, width: right - left, height: window.innerHeight - top - gap };
}

function positionBoard() {
  if (boardEl.hidden) return;
  let area = boardArea();
  if (!area) return;
  const place = (box) => {
    boardEl.style.top = `${box.top}px`;
    boardEl.style.left = `${box.left}px`;
    boardEl.style.maxWidth = `${box.width}px`;
    boardEl.style.maxHeight = `${box.height}px`;
    boardEl.style.height = "";
    return fitBoard(box);
  };
  // Below the controls first; if that only fits with small text, use the whole
  // window height instead (a short laptop screen).
  if (place(area) < 0.8) {
    const whole = boardArea(true);
    if (whole.height > area.height) {
      area = whole;
      place(area);
    }
  }
  boardEl.style.left = `${area.left + Math.max(0, (area.width - boardEl.offsetWidth) / 2)}px`;
}

function fitBoard(area) {
  const scroll = boardEl.querySelector(".board-scroll");
  const table = boardEl.querySelector(".compare-table");
  const head = boardEl.querySelector(".board-head");
  if (!scroll || !table || !head) return;
  const box = getComputedStyle(boardEl);
  const across = ["paddingLeft", "paddingRight", "borderLeftWidth", "borderRightWidth"].reduce((sum, key) => sum + parseFloat(box[key]), 0);
  const down = ["paddingTop", "paddingBottom", "borderTopWidth", "borderBottomWidth"].reduce((sum, key) => sum + parseFloat(box[key]), 0);
  const roomWide = area.width - across;
  const roomTall = () => area.height - down - head.offsetHeight - parseFloat(getComputedStyle(scroll).marginTop);
  const cells = [...table.querySelectorAll("th, td")];
  // In the wrapping layout a word wider than its column spills out of the cell
  // rather than widening the table, so check the cells too.
  const cellSpill = () => boardEl.classList.contains("board-wrap") && cells.some((cell) => cell.scrollWidth > cell.clientWidth + 1);
  const overflows = () => table.offsetWidth > roomWide + 1 || table.offsetHeight > roomTall() + 1 || cellSpill();
  let size = 0;
  const shrink = (from, to) => {
    size = from;
    table.style.setProperty("--board-fs", `${size}rem`);
    while (overflows() && size > to) {
      // Drop the photos before the text gets small.
      if (size <= 0.78 && !boardEl.classList.contains("no-photos")) boardEl.classList.add("no-photos");
      else size = Math.round((size - 0.02) * 100) / 100;
      table.style.setProperty("--board-fs", `${size}rem`);
    }
  };
  table.style.zoom = "";
  boardEl.style.width = "";
  boardEl.classList.remove("no-photos", "board-wrap", "board-break");
  shrink(0.92, 0.66);
  // Too many cars for one line each at a readable size (a phone with five or six
  // cars): the columns share the whole width and wrap instead.
  if (table.offsetWidth > roomWide + 1) {
    boardEl.classList.add("board-wrap");
    boardEl.style.width = `${area.width}px`;
    shrink(0.86, 0.56);
  }
  // Still a word too long for its column at the smallest size: let it break.
  if (cellSpill()) boardEl.classList.add("board-break");
  if (overflows()) {
    const scale = Math.min(roomTall() / table.offsetHeight, roomWide / table.offsetWidth);
    table.style.zoom = String(Math.max(0.3, scale * 0.99));
    return size * scale;
  }
  return size;
}

function renderFavouritesButton() {
  const button = document.querySelector("#favourites-toggle");
  if (!button) return;
  button.classList.toggle("is-on", state.favouritesOnly);
  button.setAttribute("aria-pressed", String(state.favouritesOnly));
}

function toggleFavourite(groupId, carId) {
  const group = groupById(groupId);
  if (!group) return;
  const ids = carId ? [carId] : group.members.map((car) => car.id);
  const allOn = ids.every((id) => state.favourites.has(id));
  for (const id of ids) {
    if (allOn) state.favourites.delete(id);
    else state.favourites.add(id);
  }
  saveFavourites();
  render();
}

function positionPopover() {
  const button = headEl.querySelector(`[data-filter-key="${CSS.escape(state.openFilter)}"]`);
  if (!button) return;
  const rect = button.getBoundingClientRect();
  const width = 220;
  popover.hidden = false;
  popover.style.top = `${rect.bottom + 4}px`;
  popover.style.left = `${Math.max(8, Math.min(rect.left, window.innerWidth - width - 8))}px`;
}

function renderPopover() {
  if (!state.openFilter) {
    popover.hidden = true;
    return;
  }
  const key = state.openFilter;
  const options = optionEntries(key);
  const allowed = state.columnFilters[key];
  filterSearch.hidden = options.length <= 8;
  if (filterSearch.value !== state.filterQuery) filterSearch.value = state.filterQuery;
  const query = state.filterQuery.trim().toLowerCase();
  const sorts = sortChoices(key)
    .map(([dir, label]) => {
      const on = state.sortKey === key && state.sortDir === dir;
      return `<button type="button" data-action="sort" data-dir="${dir}" class="${on ? "is-on" : ""}">${label}</button>`;
    })
    .join("");
  let sortBar = popover.querySelector(".filter-sort");
  if (!sortBar) {
    sortBar = document.createElement("div");
    sortBar.className = "filter-sort";
    popover.insertBefore(sortBar, filterSearch);
  }
  sortBar.innerHTML = sorts;
  filterOptions.innerHTML = options
    .map(([label]) => {
      const checked = !(allowed instanceof Set) || allowed.has(label);
      const hidden = query && !label.toLowerCase().includes(query);
      return `<label class="filter-option" data-label="${escapeHtml(label.toLowerCase())}" ${hidden ? "hidden" : ""}>
        <input type="checkbox" value="${escapeHtml(label)}" ${checked ? "checked" : ""} />
        <span>${escapeHtml(label)}</span>
      </label>`;
    })
    .join("");
  positionPopover();
}

// Rows that only mean something for some fuels. A row is hidden when none of the
// cars shown can have it: petrol and diesel cars have no battery or electric
// range, and electric cars have no engine capacity, fuel tank or CO₂.
const BOARD_ROW_APPLIES = {
  Capacity: (car) => car.fuel !== "Electric",
  Tank: (car) => car.fuel !== "Electric",
  "CO₂": (car) => car.fuel !== "Electric",
  Battery: (car) => car.fuel === "Electric" || car.fuel === "Plug-in hybrid",
  Range: (car) => car.fuel === "Electric" || car.fuel === "Plug-in hybrid",
};

function boardRows(groups) {
  return BOARD_ROWS.filter(([label]) => {
    const applies = BOARD_ROW_APPLIES[label];
    return !applies || groups.some((group) => group.members.some(applies));
  });
}

const BOARD_ROWS = [
  ["Power", (group, focus) => `${figureHtml(group, "powerPs", focus, formatPower, true)} · ${formatKw(group.powerKw)}`],
  ["Torque", (group, focus) => figureHtml(group, "torqueNm", focus, formatTorque, true)],
  ["Fuel", (group) => escapeHtml(group.fuel)],
  ["Doors", (group, focus) => figureHtml(scopedGroup(group), "doors", scopedGroup(focus), (value) => String(value), false)],
  ["Gearbox", (group) => {
    const full = groupById(group.id) || group;
    if (gearStatsDiffer(full)) return gearSelect(full);
    const tags = uniqueCars(group.members, (car) => car.transmission).filter((car) => car.transmission).map((car) => codeTag(gearCode(car.transmission), car.transmission));
    return tags.length ? tags.join('<span class="body-sep"> · </span>') : "N/A";
  }],
  ["Drive", (group) => escapeHtml(group.drivetrain)],
  ["0–62 mph", (group, focus) => rangeHtml(scopedGroup(group), "zeroToHundred", 1, "s", (value) => value, scopedGroup(focus))],
  ["Top speed", (group, focus) => rangeHtml(scopedGroup(group), "topSpeedKmh", 0, state.units.speed === "mph" ? "mph" : "km/h", (value) => (state.units.speed === "mph" ? value * 0.621371 : value), scopedGroup(focus))],
  ["Config", (group) => escapeHtml(group.layout || "N/A")],
  ["Engine", (group) => [group.engine, group.layout].filter(Boolean).map((part) => escapeHtml(part)).join(" · ")],
  ["Capacity", (group, focus) => figureHtml(group, "displacementCc", focus, (value) => `${formatNumber(value)} cc`, true)],
  ["Kerb weight", (group, focus) => figureHtml(scopedGroup(group), "weightKg", scopedGroup(focus), formatWeight, true)],
  ["Tank", (group, focus) => figureHtml(scopedGroup(group), "tankL", scopedGroup(focus), formatVolume, true)],
  ["Battery", (group, focus) => figureHtml(scopedGroup(group), "batteryKwh", scopedGroup(focus), (value) => `${formatNumber(value, Number.isInteger(value) ? 0 : 1)} kWh`, true)],
  ["Range", (group, focus) => boardRangeHtml(group, focus)],
  ["Economy", (group, focus) => economyBasisHtml(scopedGroup(group).members, figureHtml(scopedGroup(group), economyKey(group.fuel), scopedGroup(focus), (value) => formatEconomyValue(value, group.fuel), true))],
  ["CO₂", (group, focus) => economyBasisHtml(scopedGroup(group).members, figureHtml(scopedGroup(group), "co2", scopedGroup(focus), (value) => `${formatNumber(value)} g/km`, true))],
  ["Length", (group, focus) => figureHtml(scopedGroup(group), "lengthMm", scopedGroup(focus), formatLength, true)],
  ["Width", (group, focus) => figureHtml(scopedGroup(group), "widthMm", scopedGroup(focus), formatLength, true)],
  ["Height", (group, focus) => figureHtml(scopedGroup(group), "heightMm", scopedGroup(focus), formatLength, true)],
  ["Wheelbase", (group, focus) => figureHtml(scopedGroup(group), "wheelbaseMm", scopedGroup(focus), formatLength, true)],
  ["Boot", (group, focus) => figureHtml(scopedGroup(group), "bootL", scopedGroup(focus), formatVolume, true)],
  ["Seats", (group, focus) => figureHtml(scopedGroup(group), "seats", scopedGroup(focus), (value) => String(value), true)],
];

function comparedCars() {
  const focus = focusCar();
  const rest = state.compareIds
    .filter((id) => id !== state.focusId)
    .map((id) => groupById(id))
    .filter(Boolean);
  return focus ? [focus, ...rest] : rest;
}

function boardValue(value) {
  if (value == null || value === "" || value === "—") return "N/A";
  return value;
}

function renderBoard() {
  const cars = comparedCars();
  if (!state.expanded || cars.length < 2) {
    boardEl.hidden = true;
    boardEl.innerHTML = "";
    return;
  }
  const focus = focusCar();
  const heads = cars
    .map((car) => {
      const isFocus = car.id === state.focusId;
      const action = isFocus
        ? `<span class="focus-pill">Focus</span>`
        : `<button type="button" class="focus-btn" data-action="set-focus" data-id="${escapeHtml(car.id)}">Set focus</button>`;
      return `<th class="${isFocus ? "is-focus" : ""}">
        ${carPhotoHtml(car)}
        <p class="sheet-kicker">${escapeHtml(car.brand)} · ${escapeHtml([...new Set(car.members.map((item) => item.generation))].join(" · "))} ${numberTag(car)}</p>
        <strong>${escapeHtml(car.variant)}</strong>
        <div class="sheet-meta"><span class="board-picks">${bodyPicks(car)}</span></div>
        <div class="board-actions">${action}</div>
      </th>`;
    })
    .join("");
  const rows = boardRows(cars).map(([label, value]) => {
    const cells = cars.map((car) => `<td>${boardValue(value(car, focus))}</td>`).join("");
    return `<tr><th scope="row">${escapeHtml(label)}</th>${cells}</tr>`;
  }).join("");
  boardEl.hidden = false;
  boardEl.innerHTML = `
    <div class="board-head">
      <h2>Side by side</h2>
      <button type="button" class="sheet-close" id="collapse-board">Close</button>
    </div>
    <div class="board-scroll">
      <table class="compare-table">
        <thead><tr><th scope="col"><span class="sr-only">Detail</span></th>${heads}</tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function render() {
  const scrollLeft = tableScroll.scrollLeft;
  const scrollTop = tableScroll.scrollTop;
  renderBrandOptions();
  const cars = visibleCars();
  const focus = focusCar();
  renderHead();
  renderStatus(cars);
  if (!cars.length) {
    rowList = [];
    rowIndex = new Map();
    paintedKey = "";
    rowsEl.innerHTML = "";
    emptyEl.hidden = false;
    if (state.selectedId) state.selectedId = null;
  } else {
    emptyEl.hidden = true;
    if (state.selectedId && !cars.some((car) => car.id === state.selectedId)) state.selectedId = null;
    renderBody(cars, focus);
  }
  renderSheet();
  renderBoard();
  renderUnits();
  tableScroll.scrollLeft = scrollLeft;
  tableScroll.scrollTop = scrollTop;
  positionSheet();
  positionBoard();
  renderFavouritesButton();
  renderPopover();
  refreshSuggestions();
}

function presetName() {
  const current = JSON.stringify(state.units);
  return Object.entries(UNIT_PRESETS).find(([, preset]) => JSON.stringify(preset) === current)?.[0] || "";
}

function renderUnits() {
  unitsPanel.hidden = !state.unitsOpen;
  unitsToggle.setAttribute("aria-expanded", String(state.unitsOpen));
  const active = presetName();
  for (const button of unitsPanel.querySelectorAll("[data-preset]")) {
    button.classList.toggle("is-on", button.dataset.preset === active);
  }
  for (const select of unitsPanel.querySelectorAll("[data-unit]")) {
    select.value = state.units[select.dataset.unit] || "";
  }
}

function applyUnits(next) {
  const previous = state.units;
  state.units = { ...state.units, ...next };
  localStorage.setItem("car-ledger-units", JSON.stringify(state.units));
  const affected = { power: "powerPs", torque: "torqueNm", speed: "topSpeedKmh", distance: "rangeKm", economy: "economy", volume: "tankL" };
  for (const [unit, filterKey] of Object.entries(affected)) {
    if (previous[unit] !== state.units[unit]) delete state.columnFilters[filterKey];
  }
  render();
}

function toggleFilterValue(key, label, checked) {
  const labels = optionEntries(key).map(([item]) => item);
  if (!(state.columnFilters[key] instanceof Set)) state.columnFilters[key] = new Set(labels);
  if (checked) state.columnFilters[key].add(label);
  else state.columnFilters[key].delete(label);
  if (labels.every((item) => state.columnFilters[key].has(item))) delete state.columnFilters[key];
}

function toggleCompare(id) {
  const index = state.compareIds.indexOf(id);
  if (index === -1) {
    state.compareIds.push(id);
    if (!state.focusId) state.focusId = id;
  } else {
    state.compareIds.splice(index, 1);
    if (state.focusId === id) state.focusId = state.compareIds[0] || null;
  }
  if (state.compareIds.length < 2) state.expanded = false;
  if (!state.compareIds.length) state.onlyCompared = false;
  render();
}

function setFocus(id) {
  if (!state.compareIds.includes(id)) state.compareIds.push(id);
  state.focusId = id;
  render();
}

function selectedRow(id) {
  if (!id) return null;
  return rowsEl.querySelector(`:scope > tr[data-id="${CSS.escape(id)}"]`);
}

function selectCar(id) {
  if (state.selectedId !== id) {
    const previous = selectedRow(state.selectedId);
    if (previous) previous.setAttribute("aria-selected", "false");
  }
  state.selectedId = id;
  const selected = selectedRow(id);
  if (selected) selected.setAttribute("aria-selected", "true");
  renderSheet();
  positionSheet();
  refreshSuggestions();
}

function closeSheet() {
  const selected = selectedRow(state.selectedId);
  if (selected) selected.setAttribute("aria-selected", "false");
  state.selectedId = null;
  sheetEl.hidden = true;
  sheetEl.innerHTML = "";
}

unitsToggle.addEventListener("click", () => {
  state.unitsOpen = !state.unitsOpen;
  renderUnits();
});

unitsPanel.addEventListener("click", (event) => {
  const preset = event.target.closest("[data-preset]");
  if (!preset || !UNIT_PRESETS[preset.dataset.preset]) return;
  applyUnits(UNIT_PRESETS[preset.dataset.preset]);
});

unitsPanel.addEventListener("change", (event) => {
  const select = event.target.closest("[data-unit]");
  if (!select) return;
  applyUnits({ [select.dataset.unit]: select.value });
});

document.querySelector("#brands-toggle").addEventListener("click", () => {
  state.brandsOpen = !state.brandsOpen;
  renderBrandOptions();
});

brandBoxes.addEventListener("click", (event) => {
  const button = event.target.closest("[data-brand]");
  if (!button) return;
  const next = button.dataset.brand;
  state.brand = state.brand === next && next !== "all" ? "all" : next;
  render();
});

modelInput.addEventListener("input", () => {
  state.query = modelInput.value.trim();
  render();
});

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
});

document.querySelector("#clear").addEventListener("click", () => {
  state.brand = "all";
  state.query = "";
  state.columnFilters = {};
  state.onlyCompared = false;
  state.openFilter = null;
  state.filterQuery = "";
  modelInput.value = "";
  render();
  modelInput.focus();
});

compareEl.addEventListener("click", (event) => {
  if (event.target.closest("#clear-compare")) {
    state.compareIds = [];
    state.focusId = null;
    state.expanded = false;
    state.onlyCompared = false;
    render();
    return;
  }
  if (event.target.closest("#hide-others")) {
    state.onlyCompared = !state.onlyCompared;
    render();
    return;
  }
  if (event.target.closest("#expand-compare")) {
    state.expanded = !state.expanded;
    render();
  }
});

function toggleBody(id, body) {
  state.detailBody[id] = state.detailBody[id] === body ? null : body;
  render();
}

boardEl.addEventListener("click", (event) => {
  const bodyBtn = event.target.closest("[data-action='pick-body']");
  if (bodyBtn) {
    toggleBody(bodyBtn.dataset.id, bodyBtn.dataset.body);
    return;
  }
  const focusBtn = event.target.closest("[data-action='set-focus']");
  if (focusBtn) {
    setFocus(focusBtn.dataset.id);
    return;
  }
  if (event.target.closest("#collapse-board")) {
    state.expanded = false;
    render();
  }
});

headEl.addEventListener("click", (event) => {
  const filterBtn = event.target.closest(".filter-btn");
  if (filterBtn) {
    const key = filterBtn.dataset.filterKey;
    state.openFilter = state.openFilter === key ? null : key;
    if (state.openFilter) state.filterQuery = "";
    render();
    if (state.openFilter && !filterSearch.hidden) filterSearch.focus();
    return;
  }
  const sortBtn = event.target.closest(".sort-btn");
  if (!sortBtn) return;
  state.openFilter = null;
  const key = sortBtn.dataset.sort;
  if (state.sortKey === key) state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
  else {
    state.sortKey = key;
    state.sortDir = COLUMNS.find((column) => column.key === key)?.desc ? "desc" : "asc";
  }
  render();
});

rowsEl.addEventListener("click", (event) => {
  const action = event.target.closest("[data-action]");
  if (action) {
    const id = action.dataset.id;
    if (action.dataset.action === "toggle-compare") toggleCompare(id);
    if (action.dataset.action === "set-focus") setFocus(id);
    if (action.dataset.action === "toggle-row") {
      state.openRows[id] = !state.openRows[id];
      render();
    }
    if (action.dataset.action === "toggle-gen") toggleGen(id);
    if (action.dataset.action === "toggle-fav") toggleFavourite(id, action.dataset.car || "");
    if (action.dataset.action === "open-photo") openPhoto(action.dataset.src);
    return;
  }
  const row = event.target.closest("tr");
  if (!row) return;
  if (row.dataset.gen) toggleGen(row.dataset.id);
  else selectCar(row.dataset.id);
});

function toggleGen(id) {
  const entry = rowList.find((item) => item.id === id);
  state.openGens[id] = !(entry ? entry.open : state.openGens[id]);
  render();
}

rowsEl.addEventListener("keydown", (event) => {
  if (event.target.closest("button")) return;
  const row = event.target.closest("tr");
  if (!row) return;
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    if (row.dataset.gen) toggleGen(row.dataset.id);
    else selectCar(row.dataset.id);
  }
});

sheetEl.addEventListener("click", (event) => {
  const favBtn = event.target.closest("[data-action='toggle-fav']");
  if (favBtn) {
    toggleFavourite(favBtn.dataset.id, favBtn.dataset.car || "");
    return;
  }
  const bodyBtn = event.target.closest("[data-action='pick-body']");
  if (bodyBtn) {
    toggleBody(bodyBtn.dataset.id, bodyBtn.dataset.body);
    return;
  }
  if (event.target.closest("[data-action='open-suggest']")) {
    sheetEl.querySelector(".suggest-dialog")?.showModal();
    return;
  }
  if (event.target.closest("[data-action='close-suggest']")) {
    sheetEl.querySelector(".suggest-dialog")?.close();
    return;
  }
  if (!event.target.closest(".sheet-close")) return;
  closeSheet();
});

// Photos are resized in the browser (longest side 1600 px) and re-encoded as
// JPEG before upload. That keeps them small and drops the camera's location
// and other metadata.
async function shrinkPhoto(file) {
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error(`${file.name || "A file"} is not a photo this browser can read`);
  }
  const scale = Math.min(1, PHOTO_EDGE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close?.();
  for (const quality of [0.85, 0.75, 0.65, 0.5]) {
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
    if (blob && blob.size <= PHOTO_BYTES) return blob;
  }
  throw new Error(`${file.name || "A photo"} is too large`);
}

sheetEl.addEventListener("submit", async (event) => {
  const form = event.target.closest(".suggest");
  if (!form || !state.selectedId) return;
  event.preventDefault();
  const data = new FormData(form);
  const suggestion = String(data.get("suggestion") || "").trim();
  const files = data.getAll("photos").filter((file) => file instanceof File && file.size > 0);
  const note = form.querySelector(".suggest-note");
  note.hidden = false;
  if (!suggestion && !files.length) {
    note.textContent = "Write the suggested figure, or attach a photo.";
    return;
  }
  if (files.length > MAX_PHOTOS) {
    note.textContent = `Attach at most ${MAX_PHOTOS} photos.`;
    return;
  }
  const group = groupById(state.selectedId);
  const fields = {
    carId: state.selectedId,
    carLabel: group ? `${group.number != null ? `#${group.number} ` : ""}${group.brand} ${group.model} ${group.variant}` : state.selectedId,
    field: String(data.get("field") || "Something missing"),
    suggestion,
    source: String(data.get("source") || "").trim(),
  };
  note.textContent = files.length ? "Preparing the photos…" : "Sending…";
  try {
    let body;
    let headers = { "Content-Type": "application/json" };
    if (files.length) {
      body = new FormData();
      for (const [key, value] of Object.entries(fields)) body.append(key, value);
      for (const file of files) body.append("photos", await shrinkPhoto(file), "photo.jpg");
      headers = {};
      note.textContent = "Sending…";
    } else {
      body = JSON.stringify(fields);
    }
    const response = await fetch("/api/suggestions", { method: "POST", headers, body });
    if (!response.ok) {
      const reason = await response.json().catch(() => ({}));
      throw new Error(reason.error || "rejected");
    }
    form.reset();
    note.textContent = files.length
      ? "Thanks. The photos stay hidden until they have been checked."
      : "Thanks. We'll check that before it goes on the catalogue.";
    refreshSuggestions();
  } catch (error) {
    const reason = error instanceof Error && error.message !== "rejected" && !/fetch|network/i.test(error.message) ? ` ${error.message}.` : "";
    note.textContent = `The suggestion was not saved.${reason} Try again in a moment.`;
  }
});

popover.addEventListener("click", (event) => {
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (!action || !state.openFilter) return;
  if (action === "all") delete state.columnFilters[state.openFilter];
  if (action === "none") state.columnFilters[state.openFilter] = new Set();
  if (action === "sort") {
    state.sortKey = state.openFilter;
    state.sortDir = event.target.closest("[data-action='sort']").dataset.dir;
  }
  render();
});

popover.addEventListener("change", (event) => {
  const box = event.target.closest('input[type="checkbox"]');
  if (!box || !state.openFilter) return;
  toggleFilterValue(state.openFilter, box.value, box.checked);
  render();
});

filterSearch.addEventListener("input", () => {
  state.filterQuery = filterSearch.value;
  const query = state.filterQuery.trim().toLowerCase();
  filterOptions.querySelectorAll(".filter-option").forEach((option) => {
    option.hidden = Boolean(query) && !option.dataset.label.includes(query);
  });
});

document.addEventListener("mousedown", (event) => {
  if (state.brandsOpen && !event.target.closest(".brand-picker")) {
    state.brandsOpen = false;
    renderBrandOptions();
  }
  if (state.unitsOpen && !event.target.closest("#units-panel, #units-toggle")) {
    state.unitsOpen = false;
    unitsPanel.hidden = true;
    unitsToggle.setAttribute("aria-expanded", "false");
  }
  if (!state.openFilter) return;
  if (event.target.closest("#filter-popover, .filter-btn")) return;
  state.openFilter = null;
  render();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (state.brandsOpen) {
    state.brandsOpen = false;
    renderBrandOptions();
    return;
  }
  if (state.openFilter) {
    state.openFilter = null;
    render();
    return;
  }
  if (photoZoom.open) {
    photoZoom.close();
    return;
  }
  if (state.unitsOpen) {
    state.unitsOpen = false;
    renderUnits();
  }
});

document.addEventListener("change", (event) => {
  const select = event.target.closest("[data-action='pick-gear']");
  if (!select) return;
  state.detailGear[select.dataset.id] = select.value;
  render();
});

document.addEventListener("click", (event) => {
  const photo = event.target.closest(".car-photo, .suggest-photo");
  if (!photo) return;
  event.stopPropagation();
  openPhoto(photo.currentSrc || photo.src);
});

let scrollPaint = 0;
tableScroll.addEventListener("scroll", () => {
  if (state.openFilter) positionPopover();
  if (scrollPaint) return;
  scrollPaint = requestAnimationFrame(() => {
    scrollPaint = 0;
    paintWindow(tableScroll.scrollTop);
    if (state.selectedId) positionSheet();
  });
});

window.addEventListener("resize", () => {
  if (state.openFilter) positionPopover();
  if (state.selectedId) positionSheet();
  if (!boardEl.hidden) positionBoard();
  if (state.brandsOpen) placeBrandBox();
});

document.querySelector(".group-switch")?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-group]");
  if (!button || button.dataset.group === state.groupBy) return;
  state.groupBy = button.dataset.group;
  localStorage.setItem("car-ledger-group", state.groupBy);
  tableScroll.scrollTop = 0;
  render();
});

document.querySelector("#favourites-toggle").addEventListener("click", () => {
  state.favouritesOnly = !state.favouritesOnly;
  render();
});

const photoZoom = document.querySelector("#photo-zoom");

// Wikimedia Commons photos are used under their authors' licences, which ask for
// credit, so the enlarged photo links to its Commons page (author and licence).
function openPhoto(src) {
  const img = photoZoom.querySelector("img");
  const credit = photoZoom.querySelector(".photo-credit");
  const url = String(src);
  img.src = url.replace(/([?&])width=\d+/, "$1width=1600");
  const commons = url.match(/Special:FilePath\/([^?]+)/);
  if (commons) {
    const file = decodeURIComponent(commons[1]);
    credit.innerHTML = `Photo: <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}" target="_blank" rel="noopener">${escapeHtml(file)}</a>, Wikimedia Commons. The author and licence are on that page.`;
  } else {
    credit.textContent = url.includes("/api/images/") ? "Photo sent with a suggestion and checked before it was shown." : "";
  }
  credit.hidden = !credit.textContent;
  photoZoom.showModal();
}

document.querySelector("#photo-zoom-close").addEventListener("click", () => photoZoom.close());

const sourcesDialog = document.querySelector("#sources-dialog");
document.querySelector("#sources-open").addEventListener("click", () => sourcesDialog.showModal());
sourcesDialog.addEventListener("click", (event) => {
  // Close on the button, or on a click on the backdrop outside the panel.
  const box = sourcesDialog.getBoundingClientRect();
  const outside = event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
  if ((event.target === sourcesDialog && outside) || event.target.closest("[data-action='close-sources']")) sourcesDialog.close();
});

const requestDialog = document.querySelector("#request-dialog");
const requestForm = document.querySelector("#request-form");

function openRequest(prefill) {
  const model = requestForm.querySelector("[name=model]");
  if (prefill && !model.value) model.value = prefill;
  requestDialog.showModal();
  model.focus();
}

document.querySelector("#request-open").addEventListener("click", () => openRequest(state.query.trim()));
document.querySelector("#request-from-empty").addEventListener("click", () => openRequest(state.query.trim()));
requestDialog.addEventListener("click", (event) => {
  if (event.target.closest("[data-action='close-request']")) requestDialog.close();
});
// The optional "like this car" ID on a request: "" when blank, false when no
// variant has that number, otherwise a short note naming the car.
function requestLike(value) {
  const text = String(value || "").trim();
  if (!text) return "";
  const match = text.match(/^#?\s*(\d{5})$/);
  const group = match ? groupByNumber(Number(match[1])) : null;
  if (!group) return false;
  return `like #${group.number} (${group.brand} ${group.model} ${group.variant})`;
}

requestForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = new FormData(requestForm);
  const model = String(data.get("model") || "").trim();
  const variant = String(data.get("variant") || "").trim();
  const like = requestLike(data.get("like"));
  const note = requestForm.querySelector(".suggest-note");
  if (!model) return;
  if (like === false) {
    note.hidden = false;
    note.textContent = "No car has that ID. Check the number on the car's details, or leave it blank.";
    return;
  }
  note.hidden = false;
  note.textContent = "Sending…";
  try {
    const response = await fetch("/api/suggestions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        carId: "request",
        carLabel: model,
        field: "Request a model",
        suggestion: [variant ? `${model} — ${variant}` : model, like].filter(Boolean).join(", "),
        source: String(data.get("source") || "").trim(),
      }),
    });
    if (!response.ok) throw new Error("rejected");
    requestForm.reset();
    note.textContent = "Thanks. Once it's checked, it shows on the catalogue by name. Figures stay blank until a published spec is added.";
  } catch {
    note.textContent = "The request was not saved. Try again in a moment.";
  }
});

addLexus();
addE90();
addMore();
addAudiVw();
addRecent();
addM3();
addElectric();
addEra();
addWave();
addCoupe();
addTesla();
addAudiMore();
addMoreCars();
addPerformance();
addBodyStyles();
// Figures added to generated rows (js/figure-updates.js), now that every row exists.
for (const car of CARS) {
  if (typeof FIGURE_UPDATES !== "undefined" && FIGURE_UPDATES[car.id]) Object.assign(car, FIGURE_UPDATES[car.id]);
}
paintMastCode();
rebuildGroups();
renderBrandOptions();
render();
loadCheckedRequests();

function namedBrand(label) {
  const brands = [...new Set(CARS.map((car) => car.brand))].filter((brand) => brand && brand !== "Requested");
  brands.sort((a, b) => letterName(b).length - letterName(a).length);
  const folded = letterName(label).toLowerCase();
  for (const brand of brands) {
    const key = letterName(brand).toLowerCase();
    if (folded === key) return { brand, model: label.trim() };
    if (folded.startsWith(`${key} `)) {
      const model = label.slice(key.length).trim();
      return { brand, model: model || label.trim() };
    }
  }
  return { brand: "Requested", model: label.trim() };
}

function requestCar(item) {
  const label = String(item.carLabel || "").trim();
  const suggestion = String(item.suggestion || "").trim();
  const extra = suggestion.startsWith(`${label} — `) ? suggestion.slice(label.length + 3).trim() : "";
  const named = namedBrand(label);
  return {
    id: `request-${item.id}`,
    brand: named.brand,
    model: named.model || label,
    generation: "",
    phase: "",
    years: "",
    variant: extra || named.model || label,
    body: "",
    doors: null,
    seats: null,
    market: "Requested",
    engine: "",
    layout: "",
    displacementCc: null,
    cylinders: null,
    powerKw: null,
    powerPs: null,
    torqueNm: null,
    fuel: "",
    drivetrain: "",
    transmission: "",
    zeroToHundred: null,
    topSpeedKmh: null,
    weightKg: null,
    economyL100: null,
    co2: null,
    requested: true,
  };
}

function compactName(value) {
  return letterName(value).toLowerCase().replace(/[^a-z0-9]/g, "");
}

function requestAlreadyListed(item) {
  const label = String(item.carLabel || "").trim();
  const named = namedBrand(label);
  const want = compactName(named.brand === "Requested" ? label : named.model);
  if (!want) return false;
  return CARS.some((car) => {
    if (car.requested) return false;
    const model = compactName(car.model);
    const withBrand = compactName(`${car.brand} ${car.model}`);
    if (named.brand !== "Requested" && car.brand !== named.brand) return false;
    return model === want || withBrand === want || compactName(`${car.model} ${car.variant}`) === want;
  });
}

function isModelRequest(item) {
  return item.carId === "request" || item.field === "Request a model" || (!item.carId && !item.field);
}

function isRange(text) {
  return /\d\s*[-–—]\s*\d/.test(text) || /\d\s+to\s+\d/i.test(text);
}

function singleNumber(text) {
  if (isRange(text)) return null;
  const matches = String(text).replace(/,/g, "").match(/\d+(?:\.\d+)?/g) || [];
  if (matches.length !== 1) return null;
  const value = Number(matches[0]);
  return Number.isFinite(value) ? value : null;
}

function patchForField(field, text, car) {
  const value = String(text || "").trim();
  if (!value || isRange(value)) {
    if (field !== "Year" && field !== "Engine" && field !== "Gearbox") return null;
  }
  if (field === "Engine") return { engine: value };
  if (field === "Gearbox") return { transmission: value };
  if (field === "Year") return { years: value };
  if (field === "Power") {
    if (/\bhp\b/i.test(value) && !/\bPS\b/.test(value)) return null;
    const kw = value.match(/(\d+(?:\.\d+)?)\s*kW\b/i);
    const ps = value.match(/(\d+(?:\.\d+)?)\s*PS\b/i);
    const patch = {};
    if (kw) patch.powerKw = Math.round(Number(kw[1]));
    if (ps) patch.powerPs = Math.round(Number(ps[1]));
    if (patch.powerKw != null && patch.powerPs == null) patch.powerPs = Math.round(patch.powerKw * 1.35962);
    if (patch.powerPs != null && patch.powerKw == null) patch.powerKw = Math.round(patch.powerPs * 0.73549875);
    if (patch.powerPs == null && patch.powerKw == null) {
      const bare = singleNumber(value);
      if (bare == null) return null;
      patch.powerPs = Math.round(bare);
      patch.powerKw = Math.round(bare * 0.73549875);
    }
    return patch;
  }
  const number = singleNumber(value);
  if (number == null) return null;
  if (field === "Torque") return { torqueNm: Math.round(number) };
  if (field === "0–62") return { zeroToHundred: number };
  if (field === "Top speed") return /mph/i.test(value) ? null : { topSpeedKmh: Math.round(number) };
  if (field === "CO₂") return { co2: Math.round(number) };
  if (field === "Kerb weight") return /\blb\b/i.test(value) ? null : { weightKg: Math.round(number) };
  if (field === "Tank") return /gal/i.test(value) ? null : { tankL: number };
  if (field === "Battery") return number > 0 ? { batteryKwh: number } : null;
  if (field === "Range") return number > 0 && !/mile/i.test(value) ? { rangeKm: Math.round(number) } : null;
  if (field === "Economy") {
    if (number <= 0) return null;
    if (/kWh/i.test(value) || car?.fuel === "Electric") return { energyKwh100: number };
    return { economyL100: number };
  }
  return null;
}

function applyCheckedEdit(item) {
  const ids = String(item.carId || "").split("~").filter(Boolean);
  const cars = CARS.filter((car) => ids.includes(car.id));
  if (!cars.length) return false;
  let changed = false;
  const images = (item.images || []).filter(Number.isInteger);
  if (item.field === "Photo" && images.length) {
    const photoUrl = `/api/images/${images[0]}`;
    for (const car of cars) {
      if (car.photoUrl !== photoUrl) {
        car.photoUrl = photoUrl;
        changed = true;
      }
    }
    return changed;
  }
  for (const car of cars) {
    const patch = patchForField(item.field, item.suggestion, car);
    if (!patch) continue;
    for (const [key, value] of Object.entries(patch)) {
      if (car[key] !== value) {
        car[key] = value;
        changed = true;
      }
    }
  }
  return changed;
}

async function loadCheckedRequests() {
  try {
    const response = await fetch("/api/suggestions?ready=1");
    if (!response.ok) return;
    const payload = await response.json();
    const items = payload.suggestions || [];
    let changed = false;
    const edits = items.filter((item) => item.status === "ready" && !isModelRequest(item));
    edits.sort((a, b) => a.id - b.id);
    for (const item of edits) {
      if (applyCheckedEdit(item)) changed = true;
    }
    for (const item of items) {
      if (!isModelRequest(item)) continue;
      if (item.status !== "ready" || !item.carLabel || requestAlreadyListed(item)) continue;
      const id = `request-${item.id}`;
      if (CARS.some((car) => car.id === id)) continue;
      CARS.push(requestCar(item));
      changed = true;
    }
    if (!changed) return;
    rebuildGroups();
    render();
  } catch {
    /* The catalogue still works when the review server is not running. */
  }
}
