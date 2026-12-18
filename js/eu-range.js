/*
 * Current European models, added December 2026 from the makers' own technical
 * data sheets: Toyota and Lexus UK media specification tables
 * (media.toyota.co.uk, media.lexus.co.uk), Škoda Storyboard technical data
 * (skoda-storyboard.com), the Kia UK specification pages (kia.com/uk) and the
 * Volkswagen newsroom press kits (volkswagen-newsroom.com), and the Renault UK
 * technical specification sheets (cdn.group.renault.com).
 *
 * UK sheets publish mph, 0–62 mph and UK mpg, so top speed, range and economy
 * are metric conversions, and 0–62 mph is stored as the 0–100 km/h time
 * (62 mph is 100 km/h). Where a sheet gives a figure per trim, the comment
 * says which trim is stored. Kerb weight is the lowest published figure.
 * Plug-in hybrid CO₂ is the WLTP weighted figure; their weighted fuel figure
 * is left blank, as elsewhere in the catalogue, since it depends on charging. Anything a
 * sheet marks as preliminary or "subject to confirmation" is left blank.
 * The footer in index.html names the source for each model.
 */
(function () {
  const psFromKw = (powerKw) => Math.round(powerKw * 1.35962);
  const kwFromPs = (powerPs) => Math.round(powerPs * 0.73549875);
  const kmh = (mph) => Math.round(mph * 1.609344);
  const km = (miles) => Math.round(miles * 1.609344);
  // UK mpg as L/100 km, and miles per kWh or kWh per 100 miles as kWh/100 km.
  const mpgUk = (mpg) => Math.round((282.481 / mpg) * 10) / 10;
  const miPerKwh = (value) => Math.round((100 / (value * 1.609344)) * 10) / 10;
  const kwhPer100mi = (value) => Math.round((value / 1.609344) * 10) / 10;

  function car(row) {
    const next = { market: "Europe", seats: 5, doors: 5, phase: row.generation, ...row };
    if (next.powerKw != null && next.powerPs == null) next.powerPs = psFromKw(next.powerKw);
    if (next.powerPs != null && next.powerKw == null) next.powerKw = kwFromPs(next.powerPs);
    if (next.fuel === "Electric" && next.co2 == null) next.co2 = 0;
    CARS.push(next);
  }

  // ------------------------------------------------------------------- Toyota
  // Toyota C-HR technical specifications, August 2026 (UK). Economy and CO₂ are
  // the Icon trim for the hybrid, and CO₂ the Design trim for the plug-in. The
  // plug-in's 0–62 mph time is marked "subject to confirmation", so it is blank.
  const chr = {
    brand: "Toyota", model: "C-HR", generation: "Mk2", years: "2023–", body: "SUV", drivetrain: "FWD",
    transmission: "e-CVT", lengthMm: 4362, widthMm: 1832, heightMm: 1564, wheelbaseMm: 2640, tankL: 43,
    economyBasis: "WLTP combined",
  };
  car({ ...chr, variant: "1.8 Hybrid", engine: "2ZR-FXE 1.8 hybrid", layout: "Inline-4 + electric motor", displacementCc: 1798, cylinders: 4, fuel: "Hybrid", powerKw: 103, powerPs: 140, zeroToHundred: 10.2, topSpeedKmh: kmh(106), economyL100: mpgUk(60.1), co2: 105, weightKg: 1430, bootL: 388, id: "toyota-c-hr-mk2-18-hybrid" });
  car({ ...chr, variant: "2.0 Plug-in Hybrid", engine: "M20A-FXS 2.0 plug-in hybrid", layout: "Inline-4 + electric motor", displacementCc: 1987, cylinders: 4, fuel: "Plug-in hybrid", powerKw: 164, powerPs: 223, topSpeedKmh: kmh(112), co2: 51, weightKg: 1645, bootL: 310, id: "toyota-c-hr-mk2-20-phev" });

  // Toyota C-HR+ technical specifications, March 2026 (UK). Range is the Icon
  // trim for the 57.7 kWh car and the Design trim for the 77 kWh car.
  const chrPlus = {
    brand: "Toyota", model: "C-HR+", generation: "Mk1", years: "2025–", body: "SUV", drivetrain: "FWD", fuel: "Electric",
    engine: "Front motor", layout: "Single motor", transmission: "1-speed gearbox", torqueNm: 269,
    lengthMm: 4530, widthMm: 1870, heightMm: 1595, wheelbaseMm: 2750, bootL: 416, rangeBasis: "WLTP",
  };
  car({ ...chrPlus, variant: "57.7 kWh", powerKw: 123, powerPs: 167, zeroToHundred: 8.4, topSpeedKmh: kmh(86), batteryKwh: 57.7, rangeKm: km(284), energyKwh100: miPerKwh(4.64), weightKg: 1810, id: "toyota-c-hr-plus-57" });
  car({ ...chrPlus, variant: "77 kWh", powerKw: 165, powerPs: 224, zeroToHundred: 7.3, topSpeedKmh: kmh(99), batteryKwh: 77, rangeKm: km(377), energyKwh100: miPerKwh(4.64), weightKg: 1890, id: "toyota-c-hr-plus-77" });

  // Toyota bZ4X technical specifications, October 2026 (UK), for the facelifted
  // car with the 57.7 and 73.1 kWh batteries. Range is the Icon trim (57.7 kWh),
  // Design (73.1 kWh FWD) and Excel (AWD); consumption is on 18-inch wheels.
  const bz4x = {
    brand: "Toyota", model: "bZ4X", generation: "Mk1", phase: "LCI", years: "2025–", body: "SUV", fuel: "Electric",
    transmission: "1-speed gearbox", lengthMm: 4690, widthMm: 1860, heightMm: 1650, wheelbaseMm: 2850, bootL: 452, rangeBasis: "WLTP",
  };
  car({ ...bz4x, variant: "57.7 kWh FWD", engine: "Front motor", layout: "Single motor", drivetrain: "FWD", powerKw: 123, powerPs: 167, torqueNm: 269, zeroToHundred: 8.6, topSpeedKmh: kmh(87), batteryKwh: 57.7, rangeKm: km(274), energyKwh100: miPerKwh(4.47), weightKg: 1850, id: "toyota-bz4x-lci-57-fwd" });
  car({ ...bz4x, variant: "73.1 kWh FWD", engine: "Front motor", layout: "Single motor", drivetrain: "FWD", powerKw: 165, powerPs: 224, torqueNm: 269, zeroToHundred: 7.4, topSpeedKmh: kmh(99), batteryKwh: 73.1, rangeKm: km(352), energyKwh100: miPerKwh(4.47), weightKg: 1930, id: "toyota-bz4x-lci-73-fwd" });
  car({ ...bz4x, variant: "73.1 kWh AWD", engine: "Dual motor", layout: "Dual motor", drivetrain: "AWD", powerKw: 252, powerPs: 343, torqueNm: 338, zeroToHundred: 5.1, topSpeedKmh: kmh(99), batteryKwh: 73.1, rangeKm: km(292), energyKwh100: miPerKwh(4.29), weightKg: 2025, id: "toyota-bz4x-lci-73-awd" });

  // Toyota Urban Cruiser technical specifications, August 2026 (UK). Range is
  // the Icon trim (49 kWh) and the Design trim (61 kWh).
  const urbanCruiser = {
    brand: "Toyota", model: "Urban Cruiser", generation: "Mk2", years: "2025–", body: "SUV", drivetrain: "FWD", fuel: "Electric",
    engine: "Front motor", layout: "Single motor", transmission: "1-speed gearbox", torqueNm: 193, topSpeedKmh: kmh(93),
    lengthMm: 4285, widthMm: 1800, heightMm: 1635, wheelbaseMm: 2700, bootL: 310, rangeBasis: "WLTP", energyKwh100: kwhPer100mi(24),
  };
  car({ ...urbanCruiser, variant: "49 kWh", powerKw: 106, powerPs: 144, zeroToHundred: 9.6, batteryKwh: 49, rangeKm: km(213), weightKg: 1700, id: "toyota-urban-cruiser-ev-49" });
  car({ ...urbanCruiser, variant: "61 kWh", powerKw: 128, powerPs: 174, zeroToHundred: 8.7, batteryKwh: 61, rangeKm: km(264), weightKg: 1760, id: "toyota-urban-cruiser-ev-61" });

  // Toyota Yaris Cross technical specifications, August 2026 (UK), with the
  // 130 hp hybrid. Economy is the Icon trim (FWD) and the Excel trim (AWD-i).
  const yarisCross = {
    brand: "Toyota", model: "Yaris Cross", generation: "Mk1", phase: "LCI", years: "2024–", body: "SUV", fuel: "Hybrid",
    variant: "1.5 Hybrid 130", engine: "M15A-FXE 1.5 hybrid", layout: "Inline-3 + electric motor", displacementCc: 1490, cylinders: 3,
    transmission: "e-CVT", powerKw: 96, powerPs: 130, topSpeedKmh: kmh(109), tankL: 36,
    lengthMm: 4172, widthMm: 1765, heightMm: 1595, wheelbaseMm: 2560, bootL: 350, economyBasis: "WLTP combined",
  };
  car({ ...yarisCross, drivetrain: "FWD", zeroToHundred: 10.7, economyL100: mpgUk(64.1), co2: 100, weightKg: 1230, id: "toyota-yaris-cross-lci-130-fwd" });
  car({ ...yarisCross, drivetrain: "AWD", zeroToHundred: 11.3, economyL100: mpgUk(55.3), co2: 115, weightKg: 1320, id: "toyota-yaris-cross-lci-130-awd" });

  // Toyota Aygo X Hybrid technical specifications, August 2026 (UK). Economy is
  // the Icon trim.
  car({
    brand: "Toyota", model: "Aygo X", generation: "Mk1", phase: "Hybrid", years: "2025–", body: "Hatchback", seats: 4, fuel: "Hybrid",
    variant: "1.5 Hybrid", engine: "1.5 hybrid", layout: "Inline-3 + electric motor", displacementCc: 1490, cylinders: 3,
    drivetrain: "FWD", transmission: "e-CVT", powerKw: 85, powerPs: 116, zeroToHundred: 9.2, topSpeedKmh: kmh(107),
    economyL100: mpgUk(74.3), co2: 87, economyBasis: "WLTP combined", tankL: 30, weightKg: 1095,
    lengthMm: 3776, widthMm: 1740, heightMm: 1525, wheelbaseMm: 2430, bootL: 231, id: "toyota-aygo-x-hybrid",
  });

  // Toyota Land Cruiser technical specifications, February 2026 (UK): the 250
  // Series with the 2.8 diesel and 48 V mild hybrid. Economy is the better of
  // the published range (25.9–26.4 mpg); the boot is the smaller figure.
  car({
    brand: "Toyota", model: "Land Cruiser", generation: "J250", years: "2024–", body: "SUV", fuel: "Diesel",
    variant: "2.8 D-4D", engine: "2.8 D-4D 48 V", layout: "Inline-4 turbo", displacementCc: 2755, cylinders: 4,
    drivetrain: "4WD", transmission: "8-speed automatic", powerKw: 151, powerPs: 205, torqueNm: 500, zeroToHundred: 12.3, topSpeedKmh: kmh(105),
    economyL100: mpgUk(26.4), co2: 282, economyBasis: "WLTP combined", tankL: 80, weightKg: 2415,
    lengthMm: 4925, widthMm: 1980, heightMm: 1935, wheelbaseMm: 2850, bootL: 742, id: "toyota-land-cruiser-j250-28",
  });

  // Toyota Prius technical specifications, December 2024 (UK), sold in the UK as
  // the plug-in only. Electric range is on 17-inch wheels; CO₂ is the
  // best of the published weighted range.
  car({
    brand: "Toyota", model: "Prius", generation: "XW60", years: "2023–", body: "Hatchback", fuel: "Plug-in hybrid",
    variant: "2.0 Plug-in Hybrid", engine: "M20A-FXS 2.0 plug-in hybrid", layout: "Inline-4 + electric motor", displacementCc: 1987, cylinders: 4,
    drivetrain: "FWD", transmission: "e-CVT", powerKw: 164, powerPs: 223, zeroToHundred: 6.8, topSpeedKmh: kmh(110),
    batteryKwh: 13.6, rangeKm: km(53.44), rangeBasis: "WLTP electric", co2: 12,
    tankL: 40, weightKg: 1545, lengthMm: 4599, widthMm: 1782, heightMm: 1420, wheelbaseMm: 2750, bootL: 284, id: "toyota-prius-xw60-phev",
  });

  // Toyota RAV4 technical specifications, August 2026 (UK): the sixth-generation
  // plug-in hybrid. CO₂ is the Icon trim (FWD) and the Excel trim
  // (AWD-i); range is the published "up to" electric range.
  const rav4 = {
    brand: "Toyota", model: "RAV4", generation: "Mk6", years: "2026–", body: "SUV", fuel: "Plug-in hybrid",
    variant: "2.5 Plug-in Hybrid", engine: "A25A-FXS 2.5 plug-in hybrid", displacementCc: 2487, cylinders: 4,
    transmission: "e-CVT", topSpeedKmh: kmh(112), batteryKwh: 22.7, rangeBasis: "WLTP electric",
    tankL: 55, lengthMm: 4600, widthMm: 1855, heightMm: 1700, wheelbaseMm: 2690, bootL: 672,
  };
  car({ ...rav4, layout: "Inline-4 + electric motor", drivetrain: "FWD", powerKw: 201, powerPs: 272, zeroToHundred: 7.5, rangeKm: km(85), co2: 30, weightKg: 1920, id: "toyota-rav4-mk6-phev-fwd" });
  car({ ...rav4, layout: "Inline-4 + two electric motors", drivetrain: "AWD", powerKw: 227, powerPs: 309, zeroToHundred: 5.8, rangeKm: km(83), co2: 36, weightKg: 1980, id: "toyota-rav4-mk6-phev-awd" });

  // -------------------------------------------------------------------- Škoda
  // Škoda Kodiaq technical data, 3 April 2024 (second generation). Figures are
  // the five-seat car; economy and CO₂ are the better end of the WLTP range;
  // kerb weight includes a 75 kg driver, as Škoda publishes it. The plug-in's
  // consumption and range were not yet published, so they are blank, and the
  // RS is left out because its figures were preliminary.
  const kodiaq = {
    brand: "Škoda", model: "Kodiaq", generation: "Mk2", years: "2024–", body: "SUV", seats: 5,
    lengthMm: 4758, widthMm: 1864, wheelbaseMm: 2791,
  };
  car({ ...kodiaq, variant: "1.5 TSI 150 mHEV", engine: "1.5 TSI evo2 mild hybrid", layout: "Inline-4 turbo", displacementCc: 1498, cylinders: 4, fuel: "Petrol", drivetrain: "FWD", transmission: "7-speed DSG", powerKw: 110, torqueNm: 250, zeroToHundred: 9.7, topSpeedKmh: 207, economyL100: 5.9, co2: 135, economyBasis: "WLTP combined", tankL: 55, weightKg: 1661, heightMm: 1659, bootL: 910, id: "skoda-kodiaq-mk2-15-tsi-mhev" });
  car({ ...kodiaq, variant: "2.0 TDI 150", engine: "2.0 TDI", layout: "Inline-4 turbo diesel", displacementCc: 1968, cylinders: 4, fuel: "Diesel", drivetrain: "FWD", transmission: "7-speed DSG", powerKw: 110, torqueNm: 360, zeroToHundred: 9.6, topSpeedKmh: 205, economyL100: 5.3, co2: 138, economyBasis: "WLTP combined", tankL: 55, weightKg: 1730, heightMm: 1659, bootL: 910, id: "skoda-kodiaq-mk2-20-tdi-110" });
  car({ ...kodiaq, variant: "2.0 TDI 193 4x4", engine: "2.0 TDI", layout: "Inline-4 turbo diesel", displacementCc: 1968, cylinders: 4, fuel: "Diesel", drivetrain: "AWD", transmission: "7-speed DSG", powerKw: 142, torqueNm: 400, zeroToHundred: 7.8, topSpeedKmh: 220, economyL100: 6.0, co2: 157, economyBasis: "WLTP combined", tankL: 58, weightKg: 1798, heightMm: 1657, bootL: 910, id: "skoda-kodiaq-mk2-20-tdi-142" });
  car({ ...kodiaq, variant: "1.5 TSI iV 204", engine: "1.5 TSI plug-in hybrid", layout: "Inline-4 turbo + electric motor", displacementCc: 1498, cylinders: 4, fuel: "Plug-in hybrid", drivetrain: "FWD", transmission: "6-speed DSG", powerKw: 150, torqueNm: 350, zeroToHundred: 8.4, topSpeedKmh: 210, batteryKwh: 25.7, tankL: 45, weightKg: 1913, heightMm: 1656, bootL: 745, id: "skoda-kodiaq-mk2-15-tsi-phev" });

  // Škoda Kamiq technical data, February 2024 (facelift). Economy and CO₂ are
  // the better end of the WLTP range; kerb weight includes a 75 kg driver.
  const kamiq = {
    brand: "Škoda", model: "Kamiq", generation: "Mk1", phase: "LCI", years: "2024–", body: "SUV", fuel: "Petrol", drivetrain: "FWD",
    layout: "Turbo petrol", lengthMm: 4241, widthMm: 1793, heightMm: 1531, wheelbaseMm: 2651, bootL: 400, tankL: 50, economyBasis: "WLTP combined",
  };
  const kamiq10 = { engine: "1.0 TSI", layout: "Inline-3 turbo", displacementCc: 999, cylinders: 3 };
  const kamiq15 = { engine: "1.5 TSI", layout: "Inline-4 turbo", displacementCc: 1498, cylinders: 4, powerKw: 110, torqueNm: 250, economyL100: 5.7, co2: 128 };
  car({ ...kamiq, ...kamiq10, variant: "1.0 TSI 95", transmission: "5-speed manual", powerKw: 70, torqueNm: 175, zeroToHundred: 11.0, topSpeedKmh: 183, economyL100: 5.4, co2: 123, weightKg: 1223, id: "skoda-kamiq-lci-10-tsi-70" });
  car({ ...kamiq, ...kamiq10, variant: "1.0 TSI 115", transmission: "6-speed manual", powerKw: 85, torqueNm: 200, zeroToHundred: 9.7, topSpeedKmh: 196, economyL100: 5.4, co2: 122, weightKg: 1233, id: "skoda-kamiq-lci-10-tsi-85-mt" });
  car({ ...kamiq, ...kamiq10, variant: "1.0 TSI 115", transmission: "7-speed DSG", powerKw: 85, torqueNm: 200, zeroToHundred: 10.2, topSpeedKmh: 195, economyL100: 5.6, co2: 126, weightKg: 1254, id: "skoda-kamiq-lci-10-tsi-85-dsg" });
  car({ ...kamiq, ...kamiq15, variant: "1.5 TSI 150", transmission: "6-speed manual", zeroToHundred: 8.3, topSpeedKmh: 214, weightKg: 1276, id: "skoda-kamiq-lci-15-tsi-mt" });
  car({ ...kamiq, ...kamiq15, variant: "1.5 TSI 150", transmission: "7-speed DSG", zeroToHundred: 8.3, topSpeedKmh: 213, weightKg: 1288, id: "skoda-kamiq-lci-15-tsi-dsg" });

  // -------------------------------------------------------------------- Lexus
  // Lexus LBX technical specifications, September 2025 (UK). Economy and CO₂
  // are the better end of the WLTP range; the boot is with the rear seats up.
  const lbx = {
    brand: "Lexus", model: "LBX", generation: "Mk1", years: "2024–", body: "SUV", fuel: "Hybrid",
    variant: "1.5 Hybrid", engine: "M15A-FXE 1.5 hybrid", layout: "Inline-3 + electric motor", displacementCc: 1490, cylinders: 3,
    transmission: "e-CVT", powerKw: 100, powerPs: 136, topSpeedKmh: kmh(106), economyBasis: "WLTP combined", tankL: 36,
    lengthMm: 4190, widthMm: 1825, heightMm: 1560, wheelbaseMm: 2580,
  };
  car({ ...lbx, drivetrain: "FWD", zeroToHundred: 9.2, economyL100: mpgUk(62.7), co2: 102, weightKg: 1280, bootL: 402, id: "lexus-lbx-15-hybrid-fwd" });
  car({ ...lbx, drivetrain: "AWD", zeroToHundred: 9.6, economyL100: mpgUk(58.8), co2: 110, weightKg: 1365, bootL: 317, id: "lexus-lbx-15-hybrid-awd" });

  // Lexus RZ technical specifications, October 2025 (UK), for the facelifted
  // car with the 77 kWh battery. Consumption and range are on 18-inch wheels.
  // The RZ 550e is sold on 20-inch wheels only and its range line on the sheet
  // does not line up with the columns, so its range is blank.
  const rz = {
    brand: "Lexus", model: "RZ", generation: "Mk1", phase: "LCI", years: "2025–", body: "SUV", fuel: "Electric",
    transmission: "1-speed gearbox", batteryKwh: 77, rangeBasis: "WLTP",
    lengthMm: 4805, widthMm: 1895, heightMm: 1635, wheelbaseMm: 2850, bootL: 522,
  };
  car({ ...rz, variant: "RZ 350e", engine: "Front motor", layout: "Single motor", drivetrain: "FWD", powerKw: 165, powerPs: 224, torqueNm: 269, zeroToHundred: 7.5, topSpeedKmh: kmh(99), energyKwh100: miPerKwh(4.3), rangeKm: km(353), weightKg: 1995, id: "lexus-rz-lci-350e" });
  car({ ...rz, variant: "RZ 500e", engine: "Dual motor", layout: "Dual motor", drivetrain: "AWD", powerKw: 280, powerPs: 380, zeroToHundred: 4.6, topSpeedKmh: kmh(112), energyKwh100: miPerKwh(3.7), rangeKm: km(311), weightKg: 2100, id: "lexus-rz-lci-500e" });
  car({ ...rz, variant: "RZ 550e F Sport", engine: "Dual motor", layout: "Dual motor", drivetrain: "AWD", powerKw: 300, powerPs: 408, zeroToHundred: 4.4, topSpeedKmh: kmh(112), energyKwh100: miPerKwh(3.4), weightKg: 2135, id: "lexus-rz-lci-550e" });

  // Lexus RX technical specifications, October 2024 (UK). Power is the full
  // system output; economy and CO₂ are the better end of the WLTP range (the plug-in's
  // CO₂ is the weighted figure). The
  // sheet gives no electric range for the RX 450h+, so it is blank.
  const rx = {
    brand: "Lexus", model: "RX", generation: "AL30", years: "2022–", body: "SUV", drivetrain: "AWD", cylinders: 4,
    economyBasis: "WLTP combined", lengthMm: 4890, widthMm: 1920, heightMm: 1695, wheelbaseMm: 2850, bootL: 461,
  };
  car({ ...rx, variant: "RX 350h", engine: "A25A-FXS 2.5 hybrid", layout: "Inline-4 + electric motors", displacementCc: 2487, fuel: "Hybrid", transmission: "e-CVT", powerKw: 184, powerPs: 250, zeroToHundred: 7.9, topSpeedKmh: kmh(124), economyL100: mpgUk(44.8), co2: 143, tankL: 65, weightKg: 1965, id: "lexus-rx-al30-350h" });
  car({ ...rx, variant: "RX 450h+", engine: "A25A-FXS 2.5 plug-in hybrid", layout: "Inline-4 + electric motors", displacementCc: 2487, fuel: "Plug-in hybrid", transmission: "e-CVT", powerKw: 227, powerPs: 309, zeroToHundred: 6.5, topSpeedKmh: kmh(124), batteryKwh: 18.1, co2: 25, tankL: 55, weightKg: 2110, id: "lexus-rx-al30-450h-plus" });
  car({ ...rx, variant: "RX 500h F Sport", engine: "T24A-FTS 2.4 turbo hybrid", layout: "Inline-4 turbo + electric motors", displacementCc: 2393, fuel: "Hybrid", transmission: "6-speed automatic", powerKw: 273, powerPs: 371, torqueNm: 551, zeroToHundred: 6.2, topSpeedKmh: kmh(130), economyL100: mpgUk(35.3), co2: 182, tankL: 65, weightKg: 2100, id: "lexus-rx-al30-500h" });

  // ---------------------------------------------------------------------- Kia
  // Kia UK specification pages (kia.com/uk), December 2026. Consumption and
  // range are the combined WLTP figures for the entry trim of each version,
  // on the wheels named; kerb weight is the lowest published figure. A cell
  // the page leaves blank, marks TBC or gives in a way that does not line up
  // with its columns is left blank here.
  const kiaEv = { brand: "Kia", fuel: "Electric", transmission: "1-speed gearbox", rangeBasis: "WLTP", body: "SUV" };

  // EV2: the First Edition has the 42.2 kWh battery on 18-inch wheels, the
  // Air the 61.0 kWh battery on 16-inch wheels. Kia gives these in km too.
  const ev2 = { ...kiaEv, model: "EV2", generation: "Mk1", years: "2026–", drivetrain: "FWD", engine: "Front motor", layout: "Single motor",
    torqueNm: 250, topSpeedKmh: kmh(100), lengthMm: 4060, widthMm: 1800, heightMm: 1575, wheelbaseMm: 2565, bootL: 362 };
  car({ ...ev2, variant: "42.2 kWh", powerKw: 108, zeroToHundred: 8.7, batteryKwh: 42.2, rangeKm: km(195), energyKwh100: 15.2, weightKg: 1620, id: "kia-ev2-42" });
  car({ ...ev2, variant: "61.0 kWh", powerKw: 100, zeroToHundred: 9.5, batteryKwh: 61, rangeKm: 444, energyKwh100: 15.2, weightKg: 1630, id: "kia-ev2-61" });

  // EV3 on 17-inch wheels (Air) and the GT on 20-inch wheels. The page gives
  // one consumption figure across both front-drive batteries, stored only for
  // the 58.3 kWh car.
  const ev3 = { ...kiaEv, model: "EV3", generation: "Mk1", years: "2024–", topSpeedKmh: kmh(105), widthMm: 1850 };
  car({ ...ev3, variant: "58.3 kWh", engine: "Front motor", layout: "Single motor", drivetrain: "FWD", powerKw: 150, powerPs: 204, torqueNm: 283, zeroToHundred: 7.5, batteryKwh: 58.3, rangeKm: km(270), energyKwh100: miPerKwh(4.1), weightKg: 1800, lengthMm: 4300, heightMm: 1560, bootL: 460, id: "kia-ev3-58" });
  car({ ...ev3, variant: "81.4 kWh", engine: "Front motor", layout: "Single motor", drivetrain: "FWD", powerKw: 150, powerPs: 204, torqueNm: 283, zeroToHundred: 7.7, batteryKwh: 81.4, rangeKm: km(375), weightKg: 1885, lengthMm: 4300, heightMm: 1560, bootL: 460, id: "kia-ev3-81" });
  car({ ...ev3, variant: "GT", engine: "Dual motor", layout: "Dual motor", drivetrain: "AWD", powerKw: 215, torqueNm: 468, zeroToHundred: 5.7, batteryKwh: 81.4, rangeKm: km(334), energyKwh100: miPerKwh(3.7), weightKg: 2010, lengthMm: 4310, heightMm: 1575, bootL: 413, id: "kia-ev3-gt" });

  // EV4 hatchback on 17-inch wheels (Air). The GT's range is TBC and its
  // published width does not fit the other versions, so both are blank.
  const ev4 = { ...kiaEv, model: "EV4", generation: "Mk1", years: "2025–", body: "Hatchback", topSpeedKmh: kmh(105) };
  car({ ...ev4, variant: "58.3 kWh", engine: "Front motor", layout: "Single motor", drivetrain: "FWD", powerKw: 150, powerPs: 204, torqueNm: 283, zeroToHundred: 7.5, batteryKwh: 58.3, rangeKm: km(273), energyKwh100: miPerKwh(4.2), weightKg: 1811, lengthMm: 4430, widthMm: 1860, heightMm: 1485, bootL: 435, id: "kia-ev4-58" });
  car({ ...ev4, variant: "81.4 kWh", engine: "Front motor", layout: "Single motor", drivetrain: "FWD", powerKw: 150, powerPs: 204, torqueNm: 283, zeroToHundred: 7.7, batteryKwh: 81.4, rangeKm: km(388), energyKwh100: miPerKwh(4.2), weightKg: 1902, lengthMm: 4430, widthMm: 1860, heightMm: 1485, bootL: 435, id: "kia-ev4-81" });
  car({ ...ev4, variant: "GT", engine: "Dual motor", layout: "Dual motor", drivetrain: "AWD", powerKw: 215, torqueNm: 468, zeroToHundred: 5.6, batteryKwh: 81.4, weightKg: 2060, lengthMm: 4450, heightMm: 1495, id: "kia-ev4-gt" });

  // EV5 with the 81.4 kWh battery: the Air on 18-inch wheels, the AWD on
  // 19-inch wheels (GT-Line) and the GT on 20-inch wheels. Size is the Air's.
  const ev5 = { ...kiaEv, model: "EV5", generation: "Mk1", years: "2025–", batteryKwh: 81.4, bootL: 566 };
  car({ ...ev5, variant: "81.4 kWh FWD", engine: "Front motor", layout: "Single motor", drivetrain: "FWD", powerKw: 160, torqueNm: 295, zeroToHundred: 8.4, topSpeedKmh: kmh(102), rangeKm: km(329), energyKwh100: miPerKwh(3.6), weightKg: 2069, lengthMm: 4610, widthMm: 1875, heightMm: 1675, wheelbaseMm: 2750, id: "kia-ev5-fwd" });
  car({ ...ev5, variant: "81.4 kWh AWD", engine: "Dual motor", layout: "Dual motor", drivetrain: "AWD", powerKw: 195, torqueNm: 385, zeroToHundred: 7.3, topSpeedKmh: kmh(111), rangeKm: km(305), energyKwh100: miPerKwh(3.4), weightKg: 2175, id: "kia-ev5-awd" });
  car({ ...ev5, variant: "GT", engine: "Dual motor", layout: "Dual motor", drivetrain: "AWD", powerKw: 225, torqueNm: 480, zeroToHundred: 6.2, topSpeedKmh: kmh(111), rangeKm: km(295), energyKwh100: miPerKwh(3.3), weightKg: 2205, id: "kia-ev5-gt" });

  // EV9 with the 99.8 kWh battery: rear drive on 19-inch wheels (Air), all
  // drive on 20-inch wheels (GT-Line). The boot is behind the third row; the
  // page gives no exterior dimensions.
  const ev9 = { ...kiaEv, model: "EV9", generation: "Mk1", years: "2023–", seats: 7, batteryKwh: 99.8, bootL: 333 };
  car({ ...ev9, variant: "99.8 kWh RWD", engine: "Rear motor", layout: "Single motor", drivetrain: "RWD", powerKw: 150, powerPs: 203, torqueNm: 350, zeroToHundred: 9.4, topSpeedKmh: kmh(114), rangeKm: km(349), energyKwh100: miPerKwh(3.1), weightKg: 2492, id: "kia-ev9-rwd" });
  car({ ...ev9, variant: "99.8 kWh AWD", engine: "Dual motor", layout: "Dual motor", drivetrain: "AWD", powerKw: 283, powerPs: 384, torqueNm: 700, zeroToHundred: 5.3, topSpeedKmh: kmh(124), rangeKm: km(316), energyKwh100: miPerKwh(2.8), weightKg: 2648, id: "kia-ev9-awd" });

  // Stonic 1.0 T-GDi on 16-inch wheels (Pure).
  const stonic = { brand: "Kia", model: "Stonic", generation: "Mk1", phase: "LCI", years: "2024–", body: "SUV", fuel: "Petrol", drivetrain: "FWD",
    variant: "1.0 T-GDi 100", engine: "1.0 T-GDi", layout: "Inline-3 turbo", displacementCc: 998, cylinders: 3, powerKw: 74, powerPs: 100, torqueNm: 172,
    topSpeedKmh: kmh(111), economyBasis: "WLTP combined", tankL: 45, lengthMm: 4165, widthMm: 1760, heightMm: 1485, wheelbaseMm: 2580, bootL: 352 };
  car({ ...stonic, transmission: "6-speed manual", zeroToHundred: 11.0, economyL100: 5.7, co2: 128, weightKg: 1205, id: "kia-stonic-lci-10-mt" });
  car({ ...stonic, transmission: "7-speed DCT", zeroToHundred: 12.1, economyL100: 5.6, co2: 127, weightKg: 1240, id: "kia-stonic-lci-10-dct" });

  // --------------------------------------------------------------- Volkswagen
  // Volkswagen ID.7 world premiere press kit, April 2023: the launch ID.7 Pro.
  // Consumption is the better end of the WLTP range (16.3–14.1 kWh/100 km);
  // the kit gives no kerb weight.
  car({
    brand: "Volkswagen", model: "ID.7", generation: "Mk1", years: "2023–", body: "Liftback", fuel: "Electric",
    variant: "Pro 77 kWh", engine: "Rear motor", layout: "Single motor", drivetrain: "RWD", transmission: "1-speed gearbox",
    powerKw: 210, powerPs: 286, torqueNm: 545, zeroToHundred: 6.5, topSpeedKmh: 180, batteryKwh: 77, rangeKm: 621, rangeBasis: "WLTP",
    energyKwh100: 14.1, lengthMm: 4961, widthMm: 1862, heightMm: 1536, wheelbaseMm: 2971, bootL: 532, id: "vw-id7-pro-77",
  });

  // ------------------------------------------------------------------ Renault
  // Renault UK technical specification sheets, October and November 2026
  // (cdn.group.renault.com). Renault's hp is metric horsepower, so it is
  // stored as PS. Hybrid power is the full system output. Economy and CO₂ are
  // the better end of the WLTP range; electric range and consumption are the
  // entry trim. Only the Austral and Clio sheets give size or weight as text.
  const renaultHybrid = { brand: "Renault", fuel: "Hybrid", transmission: "6-speed automatic", drivetrain: "FWD", economyBasis: "WLTP combined" };
  const renaultEv = { brand: "Renault", fuel: "Electric", transmission: "1-speed gearbox", drivetrain: "FWD", rangeBasis: "WLTP" };

  // Austral E-Tech full hybrid 200 after the 2025 facelift. Boot is the VDA
  // figure with the rear bench slid back; kerb weight is the minimum.
  car({ ...renaultHybrid, model: "Austral", generation: "Mk1", phase: "LCI", years: "2025–", body: "SUV",
    variant: "E-Tech Full Hybrid 200", engine: "1.2 TCe E-Tech hybrid", layout: "Inline-3 turbo + electric motors", displacementCc: 1199, cylinders: 3,
    powerPs: 200, powerKw: 147, zeroToHundred: 8.4, topSpeedKmh: 180, economyL100: 4.7, tankL: 55, weightKg: 1520,
    lengthMm: 4533, widthMm: 1830, heightMm: 1621, wheelbaseMm: 2667, bootL: 418, id: "renault-austral-lci-etech-200" });

  // Rafale E-Tech full hybrid 200.
  car({ ...renaultHybrid, model: "Rafale", generation: "Mk1", years: "2024–", body: "SUV",
    variant: "E-Tech Full Hybrid 200", engine: "1.2 TCe E-Tech hybrid", layout: "Inline-3 turbo + electric motors", displacementCc: 1199, cylinders: 3,
    powerPs: 200, powerKw: 147, zeroToHundred: 8.9, topSpeedKmh: 180, economyL100: 4.8, co2: 107, tankL: 55, id: "renault-rafale-etech-200" });

  // Symbioz E-Tech full hybrid 160 and the 140 mild hybrid with a manual box.
  const symbioz = { brand: "Renault", model: "Symbioz", generation: "Mk1", years: "2024–", body: "SUV", drivetrain: "FWD", cylinders: 4, topSpeedKmh: 180, tankL: 48, economyBasis: "WLTP combined" };
  car({ ...symbioz, variant: "E-Tech Full Hybrid 160", engine: "1.8 E-Tech hybrid", layout: "Inline-4 + electric motors", displacementCc: 1789, fuel: "Hybrid", transmission: "6-speed automatic", powerKw: 116, powerPs: 160, zeroToHundred: 9.1, economyL100: 4.4, co2: 99, id: "renault-symbioz-etech-160" });
  car({ ...symbioz, variant: "Mild Hybrid 140", engine: "1.3 TCe mild hybrid", layout: "Inline-4 turbo", displacementCc: 1333, fuel: "Petrol", transmission: "6-speed manual", powerKw: 103, powerPs: 140, torqueNm: 245, zeroToHundred: 10.6, economyL100: 5.9, co2: 134, id: "renault-symbioz-mhev-140" });

  // Captur after the 2024 facelift. The sheet gives no sprint or top speed.
  const captur = { brand: "Renault", model: "Captur", generation: "Mk2", phase: "LCI", years: "2024–", body: "SUV", drivetrain: "FWD", tankL: 48, economyBasis: "WLTP combined" };
  car({ ...captur, variant: "TCe 115", engine: "1.2 TCe", layout: "Inline-3 turbo", displacementCc: 1199, cylinders: 3, fuel: "Petrol", transmission: "6-speed manual", powerKw: 84, powerPs: 115, economyL100: 5.7, co2: 130, id: "renault-captur-lci-tce-115" });
  car({ ...captur, variant: "E-Tech Full Hybrid 160", engine: "1.8 E-Tech hybrid", layout: "Inline-4 + electric motors", displacementCc: 1789, cylinders: 4, fuel: "Hybrid", transmission: "6-speed automatic", powerKw: 116, powerPs: 160, economyL100: 4.4, co2: 99, id: "renault-captur-lci-etech-160" });

  // Clio E-Tech full hybrid 145 (fifth generation, facelift). Kerb weight is
  // the sheet's own kerb figure.
  car({ ...renaultHybrid, model: "Clio", generation: "Clio V", phase: "LCI", years: "2023–", body: "Hatchback",
    variant: "E-Tech Full Hybrid 145", engine: "H4M 1.6 E-Tech hybrid", layout: "Inline-4 + electric motors", displacementCc: 1598, cylinders: 4,
    powerKw: 105, powerPs: 145, zeroToHundred: 9.3, topSpeedKmh: 180, economyL100: 4.3, co2: 98, tankL: 39, weightKg: 1323, id: "renault-clio-v-lci-etech-145" });

  // Scenic E-Tech electric with the 89 kWh battery (EV89).
  car({ ...renaultEv, model: "Scenic", generation: "Mk5", years: "2024–", body: "SUV", variant: "E-Tech 220 hp 89 kWh", engine: "Front motor", layout: "Single motor",
    powerKw: 160, powerPs: 220, torqueNm: 300, zeroToHundred: 7.9, topSpeedKmh: 170, batteryKwh: 89, rangeKm: km(392), energyKwh100: 16.7, id: "renault-scenic-etech-89" });

  // Megane E-Tech electric with the 67 kWh LFP battery.
  car({ ...renaultEv, model: "Megane E-Tech", generation: "Mk1", years: "2026–", body: "Hatchback", variant: "220 hp 67 kWh", engine: "Front motor", layout: "Single motor",
    powerKw: 160, powerPs: 220, torqueNm: 300, zeroToHundred: 7.6, topSpeedKmh: 160, batteryKwh: 67, rangeKm: km(306), energyKwh100: 16.0, id: "renault-megane-etech-67-lfp" });

  // Twingo E-Tech electric, launched 2026.
  car({ ...renaultEv, model: "Twingo", generation: "Mk4", years: "2026–", body: "Hatchback", seats: 4, variant: "E-Tech 80 hp", engine: "Front motor", layout: "Single motor",
    powerKw: 60, powerPs: 80, torqueNm: 175, zeroToHundred: 12.1, topSpeedKmh: 130, batteryKwh: 27.5, rangeKm: km(163), energyKwh100: 12.2, id: "renault-twingo-etech-80" });

  // ------------------------------------------------- Toyota and Lexus, more
  // Toyota bZ4X Touring technical specifications, May 2026 (UK). The boot is
  // loaded to the roof with the rear seats up; kerb weight is the lowest.
  const bz4xTouring = {
    brand: "Toyota", model: "bZ4X Touring", generation: "Mk1", years: "2026–", body: "Estate", fuel: "Electric", transmission: "1-speed gearbox",
    batteryKwh: 74.7, rangeBasis: "WLTP", lengthMm: 4830, widthMm: 1860, heightMm: 1675, wheelbaseMm: 2850, bootL: 669,
  };
  car({ ...bz4xTouring, variant: "74.7 kWh FWD", engine: "Front motor", layout: "Single motor", drivetrain: "FWD", powerKw: 165, powerPs: 224, torqueNm: 269, zeroToHundred: 7.3, topSpeedKmh: kmh(99), rangeKm: km(366), energyKwh100: miPerKwh(4.44), weightKg: 1900, id: "toyota-bz4x-touring-fwd" });
  car({ ...bz4xTouring, variant: "74.7 kWh AWD", engine: "Dual motor", layout: "Dual motor", drivetrain: "AWD", powerKw: 280, powerPs: 380, zeroToHundred: 4.5, topSpeedKmh: kmh(112), rangeKm: km(297), energyKwh100: miPerKwh(3.74), weightKg: 2015, id: "toyota-bz4x-touring-awd" });

  // Toyota Hilux technical specifications, May 2026 (UK): the ninth-generation
  // double cab with the 48 V diesel and the battery-electric version. Economy
  // and CO₂ are the better end of the WLTP range; kerb weight is the lowest.
  const hilux = { brand: "Toyota", model: "Hilux", generation: "Mk9", years: "2026–", body: "Pickup", doors: 4, lengthMm: 5320, widthMm: 1855, heightMm: 1865, wheelbaseMm: 3085 };
  car({ ...hilux, variant: "2.8 D-4D 48V", engine: "1GD-FTV 2.8 48 V", layout: "Inline-4 turbo diesel", displacementCc: 2755, cylinders: 4, fuel: "Diesel", drivetrain: "4WD", transmission: "6-speed automatic", powerKw: 150, powerPs: 204, torqueNm: 500, zeroToHundred: 11.9, topSpeedKmh: kmh(109), economyL100: mpgUk(29.1), co2: 254, economyBasis: "WLTP combined", tankL: 80, weightKg: 2175, id: "toyota-hilux-mk9-28-mhev" });
  car({ ...hilux, variant: "Electric", engine: "Dual motor", layout: "Dual motor", fuel: "Electric", drivetrain: "AWD", transmission: "1-speed gearbox", powerKw: 144, powerPs: 196, zeroToHundred: 9.0, topSpeedKmh: kmh(87), batteryKwh: 54, rangeKm: km(159), rangeBasis: "WLTP", weightKg: 2420, id: "toyota-hilux-mk9-bev" });

  // Lexus ES technical specifications, 2026 (UK): the electric ES 350e. Range
  // and consumption are the Premium trim; the battery is the net figure.
  car({
    brand: "Lexus", model: "ES", generation: "Mk8", years: "2026–", body: "Sedan", doors: 4, fuel: "Electric", variant: "ES 350e",
    engine: "Front motor", layout: "Single motor", drivetrain: "FWD", transmission: "1-speed gearbox", powerKw: 165, powerPs: 224, torqueNm: 269,
    zeroToHundred: 8.0, topSpeedKmh: kmh(99), batteryKwh: 72, rangeKm: km(361), rangeBasis: "WLTP", energyKwh100: kwhPer100mi(25.6), weightKg: 2245,
    lengthMm: 5145, widthMm: 1920, heightMm: 1560, wheelbaseMm: 2950, bootL: 512, id: "lexus-es-mk8-350e",
  });

  // Lexus LM technical specifications, August 2026 (UK): the four-seat LM 350h.
  car({
    brand: "Lexus", model: "LM", generation: "Mk2", years: "2023–", body: "Minivan", seats: 4, fuel: "Hybrid", variant: "LM 350h",
    engine: "A25A-FXS 2.5 hybrid", layout: "Inline-4 + electric motors", displacementCc: 2487, cylinders: 4, drivetrain: "AWD", transmission: "e-CVT",
    powerKw: 152, powerPs: 206, zeroToHundred: 8.7, topSpeedKmh: kmh(118), economyL100: mpgUk(39.8), co2: 160, economyBasis: "WLTP combined", tankL: 60, weightKg: 2345,
    lengthMm: 5125, widthMm: 1890, heightMm: 1930, wheelbaseMm: 3000, bootL: 752, id: "lexus-lm-350h-4-seat",
  });
})();
