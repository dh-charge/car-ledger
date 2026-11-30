(function () {
  const psFromKw = (powerKw) => Math.round(powerKw * 1.35962);

  function car(row) {
    const next = { market: "Europe", seats: 5, fuel: "Petrol", phase: row.generation, doors: 5, body: "Hatchback", drivetrain: "FWD", ...row };
    if (next.powerPs != null && next.powerKw == null) next.powerKw = Math.round(next.powerPs * 0.73549875);
    if (next.powerKw != null && next.powerPs == null) next.powerPs = psFromKw(next.powerKw);
    CARS.push(next);
  }

  const rows = [
    car({ brand: "Ford", model: "Focus", generation: "Mk3", years: "2012–2019", variant: "1.0 EcoBoost", engine: "1.0 EcoBoost", layout: "Inline-3 turbo", cylinders: 3, powerPs: 125, powerKw: 92, torqueNm: 170, transmission: "6-speed manual", zeroToHundred: 11.3, topSpeedKmh: 195, economyL100: 5.0, co2: 114, lengthMm: 4358, widthMm: 1823, heightMm: 1484, wheelbaseMm: 2648, id: "focus-mk3-10-125" }),
    car({ brand: "Ford", model: "Focus", generation: "Mk4", years: "2018–2025", variant: "1.0 EcoBoost 125", engine: "1.0 EcoBoost", layout: "Inline-3 turbo", cylinders: 3, displacementCc: 998, powerPs: 125, powerKw: 92, torqueNm: 170, transmission: "6-speed manual", lengthMm: 4378, widthMm: 1825, heightMm: 1454, wheelbaseMm: 2700, id: "focus-mk4-10-125" }),
    car({ brand: "Honda", model: "Civic", generation: "FK", years: "2017–2021", variant: "1.0 VTEC Turbo", engine: "1.0 VTEC Turbo", layout: "Inline-3 turbo", cylinders: 3, powerKw: 95, torqueNm: 199, transmission: "6-speed manual", widthMm: 1799, wheelbaseMm: 2700, id: "civic-fk-10" }),
    car({ brand: "Volkswagen", model: "Polo", generation: "Mk6", years: "2017–", variant: "1.0", engine: "1.0 MPI", layout: "Inline-3", cylinders: 3, powerPs: 75, powerKw: 55, widthMm: 1751, wheelbaseMm: 2564, bootL: 351, id: "polo-mk6-10-75" }),
    car({ brand: "Volkswagen", model: "Polo", generation: "Mk6", years: "2017–", variant: "1.0 TSI", engine: "1.0 TSI", layout: "Inline-3 turbo", cylinders: 3, powerPs: 95, powerKw: 70, widthMm: 1751, wheelbaseMm: 2564, bootL: 351, id: "polo-mk6-10-tsi" }),
    car({ brand: "Volkswagen", model: "Golf", generation: "Mk8", years: "2019–2024", variant: "1.0 TSI", engine: "1.0 TSI", layout: "Inline-3 turbo", cylinders: 3, displacementCc: 999, powerPs: 110, powerKw: 81, torqueNm: 200, transmission: "6-speed manual", zeroToHundred: 10.2, topSpeedKmh: 202, lengthMm: 4284, widthMm: 1789, heightMm: 1456, wheelbaseMm: 2636, id: "golf-mk8-10-tsi" }),
    car({ brand: "Opel", model: "Astra", generation: "H", years: "2004–2007", variant: "1.6", engine: "Z16XEP", layout: "Inline-4", cylinders: 4, displacementCc: 1598, powerPs: 105, powerKw: 77, torqueNm: 150, transmission: "5-speed manual", co2: 146, lengthMm: 4249, widthMm: 1753, heightMm: 1467, wheelbaseMm: 2614, id: "astra-h-16" }),
    car({ brand: "Opel", model: "Astra", generation: "K", years: "2019–2021", variant: "1.2 Turbo", engine: "1.2 Turbo", layout: "Inline-3 turbo", cylinders: 3, displacementCc: 1199, powerPs: 110, powerKw: 81, torqueNm: 195, transmission: "6-speed manual", lengthMm: 4370, widthMm: 1809, heightMm: 1485, wheelbaseMm: 2662, id: "astra-k-12" }),
    car({ brand: "Opel", model: "Astra", generation: "L", years: "2022–", variant: "1.2 Turbo", engine: "1.2 Turbo", layout: "Inline-3 turbo", cylinders: 3, displacementCc: 1199, powerPs: 110, powerKw: 81, torqueNm: 205, transmission: "6-speed manual", co2: 123, lengthMm: 4374, widthMm: 1860, heightMm: 1441, wheelbaseMm: 2675, id: "astra-l-12" }),
    car({ brand: "Opel", model: "Corsa", generation: "C", years: "2000–2004", variant: "1.2", engine: "1.2 Ecotec", layout: "Inline-4", cylinders: 4, displacementCc: 1199, powerPs: 75, powerKw: 55, torqueNm: 110, lengthMm: 3817, wheelbaseMm: 2491, id: "corsa-c-12" }),
    car({ brand: "Opel", model: "Corsa", generation: "D", years: "2010–2014", variant: "1.2", engine: "1.2 VVT", layout: "Inline-4", cylinders: 4, displacementCc: 1229, powerPs: 85, powerKw: 63, torqueNm: 115, zeroToHundred: 13.9, topSpeedKmh: 168, lengthMm: 3999, wheelbaseMm: 2511, id: "corsa-d-12" }),
    car({ brand: "Opel", model: "Corsa", generation: "E", years: "2014–2019", variant: "1.4 Turbo", engine: "1.4 Turbo", layout: "Inline-4 turbo", cylinders: 4, displacementCc: 1364, powerPs: 100, powerKw: 74, torqueNm: 200, lengthMm: 4021, wheelbaseMm: 2510, id: "corsa-e-14t" }),
    car({ brand: "Opel", model: "Corsa", generation: "F", years: "2019–2024", variant: "1.2", engine: "1.2", layout: "Inline-3", cylinders: 3, displacementCc: 1199, powerPs: 75, powerKw: 55, torqueNm: 118, transmission: "5-speed manual", lengthMm: 4060, widthMm: 1765, heightMm: 1435, wheelbaseMm: 2538, bootL: 309, id: "corsa-f-12" }),
    car({ brand: "Peugeot", model: "208", generation: "P21", years: "2019–", variant: "1.2 PureTech", engine: "1.2 PureTech", layout: "Inline-3", cylinders: 3, displacementCc: 1199, powerPs: 75, powerKw: 55, torqueNm: 118, transmission: "5-speed manual", zeroToHundred: 13.2, topSpeedKmh: 164, lengthMm: 4055, widthMm: 1745, heightMm: 1430, wheelbaseMm: 2540, id: "peugeot-208-12-75" }),
    car({ brand: "Škoda", model: "Fabia", generation: "Mk3", years: "2017–2021", variant: "1.0 TSI", engine: "1.0 TSI", layout: "Inline-3 turbo", cylinders: 3, displacementCc: 999, powerPs: 95, powerKw: 70, torqueNm: 160, transmission: "5-speed manual", zeroToHundred: 10.6, topSpeedKmh: 183, economyL100: 4.3, co2: 99, lengthMm: 3992, wheelbaseMm: 2470, id: "fabia-mk3-10tsi" }),
    car({ brand: "Dacia", model: "Sandero", generation: "BJI", years: "2020–2026", variant: "SCe 65", engine: "1.0 SCe", layout: "Inline-3", cylinders: 3, displacementCc: 999, powerKw: 48, torqueNm: 95, transmission: "5-speed manual", zeroToHundred: 16.7, topSpeedKmh: 158, economyL100: 5.4, co2: 121, wheelbaseMm: 2604, id: "sandero-bji-sce65" }),
    car({ brand: "Renault", model: "Clio", generation: "Clio V", years: "2019–2020", variant: "SCe 65", engine: "1.0 SCe", layout: "Inline-3", cylinders: 3, displacementCc: 999, powerPs: 65, powerKw: 48, torqueNm: 95, zeroToHundred: 17.1, topSpeedKmh: 160, lengthMm: 4050, widthMm: 1798, heightMm: 1440, wheelbaseMm: 2585, id: "clio-v-sce65" }),
  ];
  void rows;
})();
