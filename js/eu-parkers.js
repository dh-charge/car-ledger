/*
 * Current European models from Parkers (parkers.co.uk), added December 2026
 * for makes whose own press and UK sites could not be read: Peugeot, Fiat,
 * Jeep, DS, Volvo, Hyundai, Dacia, Mazda, Alfa Romeo, MG, BYD and
 * Polestar. Parkers publishes the UK versions on sale with their WLTP
 * figures. One version is kept for each engine, power, gearbox and drive
 * that is still on sale new, using its entry trim.
 *
 * Parkers gives power in bhp, top speed in mph, economy in UK mpg and range
 * in miles, so those are metric conversions. Economy, CO₂ and range store
 * the better end of the range Parkers gives. Parkers times 0–60 mph rather
 * than 0–100 km/h and quotes width including the mirrors, so neither is
 * stored, and it gives no height. "Not known" on Parkers is blank here.
 * Each row's comment is the Parkers page it comes from.
 */
(function () {
  function car(row) {
    const next = { market: "Europe", seats: 5, doors: 5, phase: row.generation, ...row };
    if (next.fuel === "Electric" && next.co2 == null) next.co2 = 0;
    CARS.push(next);
  }


  // Alfa Romeo Junior
  // https://www.parkers.co.uk/alfa-romeo/junior/hybrid-2025/115kw-elettrica-luna-rossa-54kwh-5dr-auto/specs/
  car({ brand: "Alfa Romeo", model: "Junior", generation: "Mk1", years: "2026–", body: "SUV", fuel: "Electric", variant: "54 kWh 155 PS", drivetrain: "FWD", transmission: "1-speed gearbox", powerKw: 114, powerPs: 155, torqueNm: 260, batteryKwh: 54, lengthMm: 4173, wheelbaseMm: 2562, bootL: 400, id: "pk-alfa-romeo-junior-54-kwh-155-ps-1-speed-gearbox" });
  // https://www.parkers.co.uk/alfa-romeo/junior/hybrid-2025/12-turbo-145-ibrida-5dr-auto/specs/
  car({ brand: "Alfa Romeo", model: "Junior", generation: "Mk1", years: "2025–", body: "SUV", fuel: "Petrol", variant: "1.2 Turbo 145", displacementCc: 1199, cylinders: 3, drivetrain: "FWD", transmission: "6-speed automatic", powerKw: 106, powerPs: 144, torqueNm: 230, topSpeedKmh: 206, economyL100: 4.8, co2: 109, economyBasis: "WLTP combined", weightKg: 1230, lengthMm: 4173, wheelbaseMm: 2557, bootL: 415, id: "pk-alfa-romeo-junior-1-2-turbo-145-6-speed-automatic" });

  // BYD Atto 3
  // https://www.parkers.co.uk/byd/atto-3/suv-2023/150kw-comfort-60kwh-5dr-auto/specs/
  car({ brand: "BYD", model: "Atto 3", generation: "Mk1", years: "2023–2026", body: "SUV", fuel: "Electric", variant: "60.5 kWh 204 PS", drivetrain: "FWD", transmission: "1-speed gearbox", powerKw: 150, powerPs: 204, torqueNm: 310, topSpeedKmh: 159, batteryKwh: 60.5, rangeKm: 418, rangeBasis: "WLTP", energyKwh100: 15.9, weightKg: 1750, lengthMm: 4455, wheelbaseMm: 2720, bootL: 555, id: "pk-byd-atto-3-60-5-kwh-204-ps-1-speed-gearbox" });

  // BYD Dolphin
  // https://www.parkers.co.uk/byd/dolphin/hatchback-2023/150kw-comfort-604kwh-auto/specs/
  car({ brand: "BYD", model: "Dolphin", generation: "Mk1", years: "2023–", body: "Hatchback", fuel: "Electric", variant: "60.4 kWh 204 PS", drivetrain: "FWD", transmission: "1-speed gearbox", powerKw: 150, powerPs: 204, torqueNm: 310, topSpeedKmh: 159, batteryKwh: 60.4, rangeKm: 426, rangeBasis: "WLTP", energyKwh100: 15.9, weightKg: 1658, lengthMm: 4290, wheelbaseMm: 2700, bootL: 364, id: "pk-byd-dolphin-60-4-kwh-204-ps-1-speed-gearbox" });

  // Dacia Bigster
  // https://www.parkers.co.uk/dacia/bigster/suv-2025/12-hybrid-150-expression-5dr-auto-4x4/specs/
  car({ brand: "Dacia", model: "Bigster", generation: "Mk1", years: "2026–", body: "SUV", fuel: "Hybrid", variant: "1.2 Hybrid 150", displacementCc: 1199, cylinders: 3, drivetrain: "AWD", transmission: "6-speed automatic", powerKw: 113, powerPs: 153, torqueNm: 230, topSpeedKmh: 180, co2: 128, tankL: 50, weightKg: 1469, lengthMm: 4570, wheelbaseMm: 2704, id: "pk-dacia-bigster-1-2-hybrid-150-6-speed-automatic" });
  // https://www.parkers.co.uk/dacia/bigster/suv-2025/18-hybrid-155-expression-5dr-auto/specs/
  car({ brand: "Dacia", model: "Bigster", generation: "Mk1", years: "2025–", body: "SUV", fuel: "Hybrid", variant: "1.8 Hybrid 155", displacementCc: 1789, cylinders: 4, drivetrain: "FWD", transmission: "4-speed automatic", powerKw: 113, powerPs: 154, torqueNm: 172, topSpeedKmh: 180, economyL100: 4.9, co2: 105, economyBasis: "WLTP combined", tankL: 50, weightKg: 1419, lengthMm: 4570, wheelbaseMm: 2702, bootL: 612, id: "pk-dacia-bigster-1-8-hybrid-155-4-speed-automatic" });
  // https://www.parkers.co.uk/dacia/bigster/suv-2025/12-tce-130-expression-5dr-4x4/specs/
  car({ brand: "Dacia", model: "Bigster", generation: "Mk1", years: "2025–", body: "SUV", fuel: "Petrol", variant: "1.2 TCe 130", displacementCc: 1199, cylinders: 3, drivetrain: "AWD", transmission: "6-speed manual", powerKw: 95, powerPs: 130, torqueNm: 230, topSpeedKmh: 180, economyL100: 6.1, co2: 134, economyBasis: "WLTP combined", tankL: 50, weightKg: 1428, lengthMm: 4570, wheelbaseMm: 2704, bootL: 629, id: "pk-dacia-bigster-1-2-tce-130-6-speed-manual" });
  // https://www.parkers.co.uk/dacia/bigster/suv-2025/12-tce-140-expression-5dr/specs/
  car({ brand: "Dacia", model: "Bigster", generation: "Mk1", years: "2025–", body: "SUV", fuel: "Petrol", variant: "1.2 TCe 140", displacementCc: 1199, cylinders: 3, drivetrain: "FWD", transmission: "6-speed manual", powerKw: 103, powerPs: 140, torqueNm: 230, topSpeedKmh: 180, economyL100: 5.6, co2: 122, economyBasis: "WLTP combined", tankL: 50, weightKg: 1350, lengthMm: 4570, wheelbaseMm: 2702, bootL: 677, id: "pk-dacia-bigster-1-2-tce-140-6-speed-manual" });

  // Dacia Jogger
  // https://www.parkers.co.uk/dacia/jogger/suv-2022/16-hev-expression-5dr-auto/specs/
  car({ brand: "Dacia", model: "Jogger", generation: "Mk1", years: "2023–2026", body: "Estate", seats: 7, fuel: "Hybrid", variant: "1.6 HEV 142", displacementCc: 1598, cylinders: 4, drivetrain: "FWD", transmission: "4-speed automatic", powerKw: 104, powerPs: 142, torqueNm: 349, topSpeedKmh: 167, economyL100: 4.8, co2: 108, economyBasis: "WLTP combined", tankL: 50, weightKg: 1385, lengthMm: 4547, wheelbaseMm: 2898, bootL: 212, id: "pk-dacia-jogger-1-6-hev-142-4-speed-automatic" });
  // https://www.parkers.co.uk/dacia/jogger/suv-2022/18-hev-expression-5dr-auto/specs/
  car({ brand: "Dacia", model: "Jogger", generation: "Mk1", years: "2025–", body: "Estate", seats: 7, fuel: "Hybrid", variant: "1.8 HEV 158", displacementCc: 1789, cylinders: 4, drivetrain: "FWD", transmission: "4-speed automatic", powerKw: 116, powerPs: 158, torqueNm: 377, topSpeedKmh: 179, economyL100: 4.6, co2: 104, economyBasis: "WLTP combined", tankL: 50, weightKg: 1388, lengthMm: 4550, wheelbaseMm: 2898, bootL: 212, id: "pk-dacia-jogger-1-8-hev-158-4-speed-automatic" });

  // Dacia Spring
  // https://www.parkers.co.uk/dacia/spring/hatchback-2023/27kwh-expression-45-33kw-5dr-auto/specs/
  car({ brand: "Dacia", model: "Spring", generation: "Mk1", phase: "LCI", years: "2024–", body: "Hatchback", fuel: "Electric", variant: "26.8 kWh 45 PS", drivetrain: "FWD", transmission: "1-speed gearbox", powerKw: 33, powerPs: 45, torqueNm: 125, topSpeedKmh: 126, batteryKwh: 26.8, rangeKm: 225, rangeBasis: "WLTP", energyKwh100: 13.5, weightKg: 951, lengthMm: 3701, wheelbaseMm: 2423, bootL: 308, id: "pk-dacia-spring-26-8-kwh-45-ps-1-speed-gearbox" });
  // https://www.parkers.co.uk/dacia/spring/hatchback-2023/27kwh-expression-65-48kw-5dr-auto/specs/
  car({ brand: "Dacia", model: "Spring", generation: "Mk1", phase: "LCI", years: "2024–", body: "Hatchback", fuel: "Electric", variant: "26.8 kWh 65 PS", drivetrain: "FWD", transmission: "1-speed gearbox", powerKw: 48, powerPs: 65, torqueNm: 113, topSpeedKmh: 126, batteryKwh: 26.8, rangeKm: 225, rangeBasis: "WLTP", energyKwh100: 13.5, weightKg: 974, lengthMm: 3701, wheelbaseMm: 2423, bootL: 308, id: "pk-dacia-spring-26-8-kwh-65-ps-1-speed-gearbox" });
  // https://www.parkers.co.uk/dacia/spring/hatchback-2023/24kwh-expression-70-52kw-5dr-auto/specs/
  car({ brand: "Dacia", model: "Spring", generation: "Mk1", phase: "LCI", years: "2025–", body: "Hatchback", fuel: "Electric", variant: "24.3 kWh 71 PS", drivetrain: "FWD", transmission: "1-speed gearbox", powerKw: 52, powerPs: 71, batteryKwh: 24.3, rangeKm: 225, rangeBasis: "WLTP", lengthMm: 3701, wheelbaseMm: 2423, bootL: 308, id: "pk-dacia-spring-24-3-kwh-71-ps-1-speed-gearbox" });
  // https://www.parkers.co.uk/dacia/spring/hatchback-2023/24kwh-extreme-100-75kw-5dr-auto/specs/
  car({ brand: "Dacia", model: "Spring", generation: "Mk1", phase: "LCI", years: "2025–", body: "Hatchback", fuel: "Electric", variant: "24.3 kWh 101 PS", drivetrain: "FWD", transmission: "1-speed gearbox", powerKw: 75, powerPs: 101, batteryKwh: 24.3, rangeKm: 225, rangeBasis: "WLTP", lengthMm: 3701, wheelbaseMm: 2423, bootL: 308, id: "pk-dacia-spring-24-3-kwh-101-ps-1-speed-gearbox" });

  // DS DS 3
  // https://www.parkers.co.uk/ds/3/suv-2022/12-hybrid-145-etoile-5dr-e-dsc/specs/
  car({ brand: "DS", model: "DS 3", generation: "Mk1", phase: "LCI", years: "2025–", body: "SUV", fuel: "Hybrid", variant: "1.2 Hybrid 145", displacementCc: 1199, cylinders: 3, drivetrain: "FWD", transmission: "6-speed automatic", powerKw: 106, powerPs: 144, torqueNm: 230, topSpeedKmh: 203, economyL100: 4.5, co2: 102, economyBasis: "WLTP combined", tankL: 52, weightKg: 1297, lengthMm: 4118, wheelbaseMm: 2558, bootL: 350, id: "pk-ds-ds-3-1-2-hybrid-145-6-speed-automatic" });

  // DS N°4
  // https://www.parkers.co.uk/ds/no4-electric/hatchback-2025/157kw-e-tense-etoile-61kwh-5dr-auto/specs/
  car({ brand: "DS", model: "N°4", generation: "Mk1", years: "2025–", body: "Hatchback", fuel: "Electric", variant: "61 kWh 213 PS", drivetrain: "FWD", transmission: "1-speed gearbox", powerKw: 157, powerPs: 213, torqueNm: 345, topSpeedKmh: 159, batteryKwh: 61, rangeKm: 472, rangeBasis: "WLTP", energyKwh100: 14.5, weightKg: 1793, lengthMm: 4400, wheelbaseMm: 2675, bootL: 390, id: "pk-ds-n-4-61-kwh-213-ps-1-speed-gearbox" });
  // https://www.parkers.co.uk/ds/no4/hatchback-2025/15-bluehdi-130-etoile-5dr-eat8/specs/
  car({ brand: "DS", model: "N°4", generation: "Mk1", years: "2026", body: "Hatchback", fuel: "Diesel", variant: "1.5 BlueHDi 130", displacementCc: 1499, cylinders: 4, drivetrain: "FWD", transmission: "8-speed automatic", powerKw: 96, powerPs: 131, torqueNm: 300, topSpeedKmh: 208, co2: 137, tankL: 52, weightKg: 1511, lengthMm: 4400, wheelbaseMm: 2675, id: "pk-ds-n-4-1-5-bluehdi-130-8-speed-automatic" });
  // https://www.parkers.co.uk/ds/no4/hatchback-2025/12-hybrid-145-etoile-5dr-e-dsc/specs/
  car({ brand: "DS", model: "N°4", generation: "Mk1", years: "2025–", body: "Hatchback", fuel: "Hybrid", variant: "1.2 Hybrid 145", displacementCc: 1199, cylinders: 3, drivetrain: "FWD", transmission: "6-speed automatic", powerKw: 106, powerPs: 144, torqueNm: 230, topSpeedKmh: 203, economyL100: 5.2, co2: 117, economyBasis: "WLTP combined", tankL: 52, weightKg: 1454, lengthMm: 4400, wheelbaseMm: 2675, bootL: 430, id: "pk-ds-n-4-1-2-hybrid-145-6-speed-automatic" });
  // https://www.parkers.co.uk/ds/no4/hatchback-2025/16-phev-225-ds-performance-line-5dr-edct7/specs/
  car({ brand: "DS", model: "N°4", generation: "Mk1", years: "2025–2026", body: "Hatchback", fuel: "Plug-in hybrid", variant: "1.6 PHEV 225", displacementCc: 1598, cylinders: 4, drivetrain: "FWD", transmission: "7-speed automatic", powerKw: 165, powerPs: 224, torqueNm: 360, topSpeedKmh: 233, co2: 17, batteryKwh: 14.6, tankL: 40, weightKg: 1663, lengthMm: 4400, wheelbaseMm: 2675, bootL: 360, id: "pk-ds-n-4-1-6-phev-225-performance-7-speed-automatic" });
  // https://www.parkers.co.uk/ds/no4/hatchback-2025/16-phev-240-etoile-5dr-edct7/specs/
  car({ brand: "DS", model: "N°4", generation: "Mk1", years: "2026–", body: "Hatchback", fuel: "Plug-in hybrid", variant: "1.6 PHEV 240", displacementCc: 1598, cylinders: 4, drivetrain: "FWD", transmission: "7-speed automatic", powerKw: 176, powerPs: 239, torqueNm: 360, topSpeedKmh: 233, co2: 51, batteryKwh: 14.6, tankL: 40, weightKg: 1663, lengthMm: 4400, wheelbaseMm: 2675, bootL: 360, id: "pk-ds-n-4-1-6-phev-240-7-speed-automatic" });

  // DS N°7
  // https://www.parkers.co.uk/ds/no7-electric/suv-2026/191kw-etoile-74kwh-5dr-auto/specs/
  car({ brand: "DS", model: "N°7", generation: "Mk1", years: "2026–", body: "SUV", fuel: "Electric", variant: "73.7 kWh 260 PS", drivetrain: "FWD", transmission: "1-speed gearbox", powerKw: 191, powerPs: 260, torqueNm: 343, topSpeedKmh: 190, batteryKwh: 73.7, rangeKm: 518, rangeBasis: "WLTP", energyKwh100: 15.9, weightKg: 2091, lengthMm: 4660, wheelbaseMm: 2790, bootL: 560, id: "pk-ds-n-7-73-7-kwh-260-ps-1-speed-gearbox" });
  // https://www.parkers.co.uk/ds/no7-electric/suv-2026/206kw-etoile-97kwh-long-range-5dr-auto/specs/
  car({ brand: "DS", model: "N°7", generation: "Mk1", years: "2026–", body: "SUV", fuel: "Electric", variant: "97.2 kWh 280 PS Long Range", drivetrain: "FWD", transmission: "1-speed gearbox", powerKw: 206, powerPs: 280, torqueNm: 343, topSpeedKmh: 190, batteryKwh: 97.2, rangeKm: 740, rangeBasis: "WLTP", energyKwh100: 16.4, weightKg: 2138, lengthMm: 4660, wheelbaseMm: 2790, bootL: 560, id: "pk-ds-n-7-97-2-kwh-280-ps-long-range-1-speed-gearbox" });
  // https://www.parkers.co.uk/ds/no7-electric/suv-2026/276kw-etoile-97kwh-long-range-5dr-auto-awd/specs/
  car({ brand: "DS", model: "N°7", generation: "Mk1", years: "2026–", body: "SUV", fuel: "Electric", variant: "97.2 kWh 374 PS Long Range", drivetrain: "AWD", transmission: "1-speed gearbox", powerKw: 275, powerPs: 374, torqueNm: 509, topSpeedKmh: 190, batteryKwh: 97.2, rangeKm: 679, rangeBasis: "WLTP", energyKwh100: 16.8, weightKg: 2252, lengthMm: 4660, wheelbaseMm: 2790, bootL: 515, id: "pk-ds-n-7-97-2-kwh-374-ps-long-range-1-speed-gearbox" });
  // https://www.parkers.co.uk/ds/no7/suv-2026/12-hybrid-145-etoile-5dr-e-dsc/specs/
  car({ brand: "DS", model: "N°7", generation: "Mk1", years: "2026–", body: "SUV", fuel: "Hybrid", variant: "1.2 Hybrid 145", displacementCc: 1199, cylinders: 3, drivetrain: "FWD", transmission: "6-speed automatic", powerKw: 106, powerPs: 144, torqueNm: 230, topSpeedKmh: 198, economyL100: 5.4, co2: 121, economyBasis: "WLTP combined", tankL: 55, weightKg: 1556, lengthMm: 4660, wheelbaseMm: 2790, bootL: 560, id: "pk-ds-n-7-1-2-hybrid-145-6-speed-automatic" });

  // DS N°8
  // https://www.parkers.co.uk/ds/no8/coupe-suv-2025/191kw-etoile-74kwh-5dr-auto/specs/
  car({ brand: "DS", model: "N°8", generation: "Mk1", years: "2025–", body: "SUV", fuel: "Electric", variant: "74 kWh 260 PS", drivetrain: "FWD", transmission: "1-speed gearbox", powerKw: 191, powerPs: 260, torqueNm: 345, topSpeedKmh: 190, batteryKwh: 74, rangeKm: 563, rangeBasis: "WLTP", energyKwh100: 12.9, weightKg: 2132, lengthMm: 4820, bootL: 621, id: "pk-ds-n-8-74-kwh-260-ps-1-speed-gearbox" });
  // https://www.parkers.co.uk/ds/no8/coupe-suv-2025/206kw-etoile-97kwh-high-range-5dr-auto/specs/
  car({ brand: "DS", model: "N°8", generation: "Mk1", years: "2025–", body: "SUV", fuel: "Electric", variant: "97.2 kWh 280 PS", drivetrain: "FWD", transmission: "1-speed gearbox", powerKw: 206, powerPs: 280, torqueNm: 345, topSpeedKmh: 190, batteryKwh: 97.2, rangeKm: 758, rangeBasis: "WLTP", energyKwh100: 12.9, weightKg: 2180, lengthMm: 4820, bootL: 621, id: "pk-ds-n-8-97-2-kwh-280-ps-range-1-speed-gearbox" });
  // https://www.parkers.co.uk/ds/no8/coupe-suv-2025/276kw-jules-verne-97kwh-high-range-5dr-auto-awd-ni/specs/
  car({ brand: "DS", model: "N°8", generation: "Mk1", years: "2026–", body: "SUV", fuel: "Electric", variant: "97.2 kWh 374 PS", drivetrain: "AWD", transmission: "1-speed gearbox", powerKw: 275, powerPs: 374, torqueNm: 511, topSpeedKmh: 190, batteryKwh: 97.2, rangeKm: 694, rangeBasis: "WLTP", energyKwh100: 14.1, weightKg: 2289, lengthMm: 4820, bootL: 581, id: "pk-ds-n-8-97-2-kwh-374-ps-range-1-speed-gearbox" });

  // Fiat 600
  // https://www.parkers.co.uk/fiat/600/suv-2024/12-hybrid-48v-5dr-edct-6/specs/
  car({ brand: "Fiat", model: "600", generation: "Mk1", years: "2024–2026", body: "SUV", fuel: "Hybrid", variant: "1.2 Hybrid 48V 99", displacementCc: 1199, cylinders: 3, drivetrain: "FWD", transmission: "6-speed automatic", powerKw: 73, powerPs: 99, torqueNm: 205, topSpeedKmh: 183, economyL100: 4.8, co2: 109, economyBasis: "WLTP combined", tankL: 44, weightKg: 1275, lengthMm: 4171, wheelbaseMm: 2557, bootL: 385, id: "pk-fiat-600-1-2-hybrid-48v-99-6-speed-automatic" });
  // https://www.parkers.co.uk/fiat/600/suv-2024/12-hybrid-48v-110-icon-5dr-edct-6/specs/
  car({ brand: "Fiat", model: "600", generation: "Mk1", years: "2026–", body: "SUV", fuel: "Hybrid", variant: "1.2 Hybrid 48V 110", displacementCc: 1199, cylinders: 3, drivetrain: "FWD", transmission: "6-speed automatic", powerKw: 81, powerPs: 109, torqueNm: 205, topSpeedKmh: 183, economyL100: 4.8, co2: 109, economyBasis: "WLTP combined", tankL: 44, weightKg: 1275, lengthMm: 4171, wheelbaseMm: 2557, bootL: 385, id: "pk-fiat-600-1-2-hybrid-48v-110-6-speed-automatic" });
  // https://www.parkers.co.uk/fiat/600/suv-2024/12-hybrid-48v-136-5dr-edct-6/specs/
  car({ brand: "Fiat", model: "600", generation: "Mk1", years: "2024–2026", body: "SUV", fuel: "Hybrid", variant: "1.2 Hybrid 48V 136", displacementCc: 1199, cylinders: 3, drivetrain: "FWD", transmission: "6-speed automatic", powerKw: 100, powerPs: 136, torqueNm: 230, topSpeedKmh: 200, economyL100: 4.8, co2: 109, economyBasis: "WLTP combined", tankL: 44, weightKg: 1275, lengthMm: 4171, wheelbaseMm: 2557, bootL: 385, id: "pk-fiat-600-1-2-hybrid-48v-136-6-speed-automatic" });
  // https://www.parkers.co.uk/fiat/600/suv-2024/12-hybrid-48v-145-icon-5dr-edct-6/specs/
  car({ brand: "Fiat", model: "600", generation: "Mk1", years: "2026–", body: "SUV", fuel: "Hybrid", variant: "1.2 Hybrid 48V 145", displacementCc: 1199, cylinders: 3, drivetrain: "FWD", transmission: "6-speed automatic", powerKw: 106, powerPs: 144, torqueNm: 230, topSpeedKmh: 200, economyL100: 4.8, co2: 109, economyBasis: "WLTP combined", tankL: 44, weightKg: 1275, lengthMm: 4171, wheelbaseMm: 2557, bootL: 385, id: "pk-fiat-600-1-2-hybrid-48v-145-6-speed-automatic" });
  // https://www.parkers.co.uk/fiat/600/suv-2024/12t-icon-5dr/specs/
  car({ brand: "Fiat", model: "600", generation: "Mk1", years: "2026–", body: "SUV", fuel: "Petrol", variant: "1.2T 99", displacementCc: 1199, cylinders: 3, drivetrain: "FWD", transmission: "6-speed manual", powerKw: 73, powerPs: 99, torqueNm: 205, topSpeedKmh: 183, economyL100: 5.6, co2: 127, economyBasis: "WLTP combined", tankL: 44, weightKg: 1190, lengthMm: 4178, wheelbaseMm: 2557, bootL: 385, id: "pk-fiat-600-1-2t-99-6-speed-manual" });

  // Fiat Grande Panda
  // https://www.parkers.co.uk/fiat/grande-panda/hybrid-2025/12-hybrid-48v-100-icon-5dr-edct-6/specs/
  car({ brand: "Fiat", model: "Grande Panda", generation: "Mk1", years: "2025–", body: "Hatchback", fuel: "Hybrid", variant: "1.2 Hybrid 48V 100", displacementCc: 1199, cylinders: 3, drivetrain: "FWD", transmission: "6-speed automatic", powerKw: 81, powerPs: 109, torqueNm: 205, topSpeedKmh: 159, economyL100: 5.1, co2: 117, economyBasis: "WLTP combined", tankL: 44, weightKg: 1380, lengthMm: 3999, wheelbaseMm: 2540, bootL: 412, id: "pk-fiat-grande-panda-1-2-hybrid-48v-100-6-speed-automatic" });

  // Hyundai Bayon
  // https://www.parkers.co.uk/hyundai/bayon/suv-2021/10-tgdi-advance-5dr/specs/
  car({ brand: "Hyundai", model: "Bayon", generation: "Mk1", phase: "LCI", years: "2024–2026", body: "SUV", fuel: "Petrol", variant: "1.0 TGDi 99", displacementCc: 998, cylinders: 3, drivetrain: "FWD", transmission: "6-speed manual", powerKw: 73, powerPs: 99, torqueNm: 172, topSpeedKmh: 179, economyL100: 5.5, co2: 125, economyBasis: "WLTP combined", tankL: 40, weightKg: 1095, lengthMm: 4180, wheelbaseMm: 2580, bootL: 411, id: "pk-hyundai-bayon-1-0-tgdi-99-6-speed-manual" });
  // https://www.parkers.co.uk/hyundai/bayon/suv-2021/10-tgdi-advance-5dr-dct/specs/
  car({ brand: "Hyundai", model: "Bayon", generation: "Mk1", phase: "LCI", years: "2024–2026", body: "SUV", fuel: "Petrol", variant: "1.0 TGDi 99", displacementCc: 998, cylinders: 3, drivetrain: "FWD", transmission: "7-speed automatic", powerKw: 73, powerPs: 99, torqueNm: 200, topSpeedKmh: 175, economyL100: 5.5, co2: 124, economyBasis: "WLTP combined", tankL: 40, weightKg: 1120, lengthMm: 4180, wheelbaseMm: 2580, bootL: 411, id: "pk-hyundai-bayon-1-0-tgdi-99-7-speed-automatic" });

  // Hyundai Inster
  // https://www.parkers.co.uk/hyundai/inster/suv-2025/71kw-01-42kwh-5dr-auto/specs/
  car({ brand: "Hyundai", model: "Inster", generation: "Mk1", years: "2024–", body: "Hatchback", fuel: "Electric", variant: "42 kWh 96 PS", drivetrain: "FWD", transmission: "1-speed gearbox", powerKw: 71, powerPs: 96, torqueNm: 147, topSpeedKmh: 140, batteryKwh: 42, rangeKm: 327, rangeBasis: "WLTP", energyKwh100: 14.5, weightKg: 1305, lengthMm: 3825, wheelbaseMm: 2580, bootL: 280, id: "pk-hyundai-inster-42-kwh-96-ps-1-speed-gearbox" });
  // https://www.parkers.co.uk/hyundai/inster/suv-2025/85kw-01-49kwh-5dr-auto/specs/
  car({ brand: "Hyundai", model: "Inster", generation: "Mk1", years: "2024–", body: "Hatchback", fuel: "Electric", variant: "49 kWh 115 PS", drivetrain: "FWD", transmission: "1-speed gearbox", powerKw: 84, powerPs: 115, torqueNm: 147, topSpeedKmh: 150, batteryKwh: 49, rangeKm: 369, rangeBasis: "WLTP", energyKwh100: 14.8, weightKg: 1335, lengthMm: 3825, wheelbaseMm: 2580, bootL: 280, id: "pk-hyundai-inster-49-kwh-115-ps-1-speed-gearbox" });

  // Hyundai Ioniq 9
  // https://www.parkers.co.uk/hyundai/ioniq-9/suv-2025/160kw-premium-110kwh-5dr-auto/specs/
  car({ brand: "Hyundai", model: "Ioniq 9", generation: "Mk1", years: "2025–", body: "SUV", seats: 7, fuel: "Electric", variant: "110.3 kWh 217 PS", drivetrain: "RWD", transmission: "1-speed gearbox", powerKw: 160, powerPs: 217, torqueNm: 350, topSpeedKmh: 190, batteryKwh: 110.3, rangeKm: 620, rangeBasis: "WLTP", energyKwh100: 20, weightKg: 2470, lengthMm: 5060, wheelbaseMm: 3130, bootL: 338, id: "pk-hyundai-ioniq-9-110-3-kwh-217-ps-1-speed-gearbox" });
  // https://www.parkers.co.uk/hyundai/ioniq-9/suv-2025/230kw-calligraphy-110kwh-5dr-awd-auto/specs/
  car({ brand: "Hyundai", model: "Ioniq 9", generation: "Mk1", years: "2025–", body: "SUV", seats: 7, fuel: "Electric", variant: "110.3 kWh 306 PS", drivetrain: "AWD", transmission: "1-speed gearbox", powerKw: 225, powerPs: 306, torqueNm: 605, topSpeedKmh: 200, batteryKwh: 110.3, rangeKm: 599, rangeBasis: "WLTP", energyKwh100: 20.7, weightKg: 2578, lengthMm: 5060, wheelbaseMm: 3130, bootL: 338, id: "pk-hyundai-ioniq-9-110-3-kwh-306-ps-1-speed-gearbox" });
  // https://www.parkers.co.uk/hyundai/ioniq-9/suv-2025/314kw-calligraphy-black-ink-110kwh-5dr-awd-at-6-st/specs/
  car({ brand: "Hyundai", model: "Ioniq 9", generation: "Mk1", years: "2026–", body: "SUV", seats: 7, fuel: "Electric", variant: "110.3 kWh 427 PS", drivetrain: "AWD", transmission: "1-speed gearbox", powerKw: 314, powerPs: 427, torqueNm: 700, topSpeedKmh: 200, batteryKwh: 110.3, rangeKm: 599, rangeBasis: "WLTP", energyKwh100: 20.7, weightKg: 2610, lengthMm: 5060, wheelbaseMm: 3130, bootL: 338, id: "pk-hyundai-ioniq-9-110-3-kwh-427-ps-1-speed-gearbox" });

  // Hyundai Santa Fe
  // https://www.parkers.co.uk/hyundai/santa-fe/suv-2024/16-tgdi-hybrid-calligraphy-5dr-4wd-auto/specs/
  car({ brand: "Hyundai", model: "Santa Fe", generation: "Mk5", years: "2024–2026", body: "SUV", seats: 7, fuel: "Hybrid", variant: "1.6 TGDi Hybrid 214", displacementCc: 1598, cylinders: 4, drivetrain: "AWD", transmission: "6-speed automatic", powerKw: 157, powerPs: 214, torqueNm: 367, topSpeedKmh: 180, economyL100: 7.4, co2: 167, economyBasis: "WLTP combined", tankL: 67, weightKg: 1900, lengthMm: 4830, wheelbaseMm: 2815, bootL: 628, id: "pk-hyundai-santa-fe-1-6-tgdi-hybrid-214-6-speed-automatic" });
  // https://www.parkers.co.uk/hyundai/santa-fe/suv-2024/16-tgdi-hybrid-calligraphy-5dr-auto/specs/
  car({ brand: "Hyundai", model: "Santa Fe", generation: "Mk5", years: "2024–2026", body: "SUV", seats: 7, fuel: "Hybrid", variant: "1.6 TGDi Hybrid 214 FWD", displacementCc: 1598, cylinders: 4, drivetrain: "FWD", transmission: "6-speed automatic", powerKw: 157, powerPs: 214, torqueNm: 367, topSpeedKmh: 180, economyL100: 7, co2: 159, economyBasis: "WLTP combined", tankL: 67, weightKg: 1900, lengthMm: 4830, wheelbaseMm: 2815, bootL: 628, id: "pk-hyundai-santa-fe-1-6-tgdi-hybrid-214-fwd-6-speed-automatic" });
  // https://www.parkers.co.uk/hyundai/santa-fe/suv-2024/16-tgdi-239-hybrid-calligraphy-5dr-4wd-auto/specs/
  car({ brand: "Hyundai", model: "Santa Fe", generation: "Mk5", years: "2025–", body: "SUV", seats: 7, fuel: "Hybrid", variant: "1.6 TGDi 239 Hybrid", displacementCc: 1598, cylinders: 4, drivetrain: "AWD", transmission: "6-speed automatic", powerKw: 175, powerPs: 238, torqueNm: 380, topSpeedKmh: 195, economyL100: 7.2, co2: 164, economyBasis: "WLTP combined", tankL: 67, weightKg: 1965, lengthMm: 4830, wheelbaseMm: 2815, bootL: 628, id: "pk-hyundai-santa-fe-1-6-tgdi-239-hybrid-6-speed-automatic" });
  // https://www.parkers.co.uk/hyundai/santa-fe/suv-2024/16-tgdi-239-hybrid-calligraphy-5dr-auto/specs/
  car({ brand: "Hyundai", model: "Santa Fe", generation: "Mk5", years: "2025–", body: "SUV", seats: 7, fuel: "Hybrid", variant: "1.6 TGDi 239 Hybrid FWD", displacementCc: 1598, cylinders: 4, drivetrain: "FWD", transmission: "6-speed automatic", powerKw: 175, powerPs: 238, torqueNm: 380, topSpeedKmh: 195, economyL100: 6.8, co2: 155, economyBasis: "WLTP combined", tankL: 67, weightKg: 1900, lengthMm: 4830, wheelbaseMm: 2815, bootL: 628, id: "pk-hyundai-santa-fe-1-6-tgdi-239-hybrid-fwd-6-speed-automatic" });
  // https://www.parkers.co.uk/hyundai/santa-fe/suv-2024/16-tgdi-plug-in-hybrid-calligraphy-5dr-4wd-auto/specs/
  car({ brand: "Hyundai", model: "Santa Fe", generation: "Mk5", years: "2024–2026", body: "SUV", seats: 7, fuel: "Plug-in hybrid", variant: "1.6 TGDi Plug-in Hybrid 252", displacementCc: 1598, cylinders: 4, drivetrain: "AWD", transmission: "6-speed automatic", powerKw: 186, powerPs: 252, torqueNm: 367, topSpeedKmh: 180, co2: 38, batteryKwh: 13.8, tankL: 47, weightKg: 1965, lengthMm: 4830, wheelbaseMm: 2815, bootL: 621, id: "pk-hyundai-santa-fe-1-6-tgdi-plug-in-hybrid-252-6-speed-automatic" });
  // https://www.parkers.co.uk/hyundai/santa-fe/suv-2024/16-tgdi-288-phev-calligraphy-5dr-4wd-auto/specs/
  car({ brand: "Hyundai", model: "Santa Fe", generation: "Mk5", years: "2025–", body: "SUV", seats: 7, fuel: "Plug-in hybrid", variant: "1.6 TGDi 288 PHEV", displacementCc: 1598, drivetrain: "AWD", transmission: "6-speed automatic", powerKw: 211, powerPs: 287, torqueNm: 380, co2: 36, batteryKwh: 13.8, lengthMm: 4830, wheelbaseMm: 2815, bootL: 628, id: "pk-hyundai-santa-fe-1-6-tgdi-288-phev-6-speed-automatic" });

  // Jeep Avenger
  // https://www.parkers.co.uk/jeep/avenger/ev-2023/115kw-e-85th-anniversary-54kwh-5dr-auto/specs/
  car({ brand: "Jeep", model: "Avenger", generation: "Mk1", years: "2026–", body: "SUV", fuel: "Electric", variant: "54 kWh 155 PS", drivetrain: "FWD", transmission: "1-speed gearbox", powerKw: 114, powerPs: 155, torqueNm: 260, topSpeedKmh: 150, batteryKwh: 54, rangeKm: 401, rangeBasis: "WLTP", energyKwh100: 15.5, weightKg: 1520, lengthMm: 4084, wheelbaseMm: 2562, bootL: 355, id: "pk-jeep-avenger-54-kwh-155-ps-1-speed-gearbox" });

  // Jeep Compass
  // https://www.parkers.co.uk/jeep/compass/suv-2025/12-e-hybrid-altitude-5dr-dct/specs/
  car({ brand: "Jeep", model: "Compass", generation: "Mk3", years: "2025–", body: "SUV", fuel: "Hybrid", variant: "1.2 e-Hybrid 144", displacementCc: 1199, cylinders: 3, drivetrain: "FWD", transmission: "6-speed automatic", powerKw: 106, powerPs: 144, torqueNm: 230, topSpeedKmh: 195, economyL100: 5.7, co2: 129, economyBasis: "WLTP combined", tankL: 55, weightKg: 1667, lengthMm: 4552, wheelbaseMm: 2795, bootL: 483, id: "pk-jeep-compass-1-2-e-hybrid-144-6-speed-automatic" });
  // https://www.parkers.co.uk/jeep/compass/suv-2025/16-e-hybrid-plug-in-altitude-5dr-dct/specs/
  car({ brand: "Jeep", model: "Compass", generation: "Mk3", years: "2026–", body: "SUV", fuel: "Plug-in hybrid", variant: "1.6 e-Hybrid 224", displacementCc: 1596, cylinders: 4, drivetrain: "FWD", transmission: "7-speed automatic", powerKw: 165, powerPs: 224, torqueNm: 300, topSpeedKmh: 216, co2: 59, batteryKwh: 21, tankL: 55, weightKg: 1999, lengthMm: 4552, wheelbaseMm: 2795, bootL: 483, id: "pk-jeep-compass-1-6-e-hybrid-224-7-speed-automatic" });

  // Mazda 6e
  // https://www.parkers.co.uk/mazda/6e/saloon-2025/190kw-takumi-78kwh-5dr-auto/specs/
  car({ brand: "Mazda", model: "6e", generation: "Mk1", years: "2026–", body: "Liftback", fuel: "Electric", variant: "78 kWh 258 PS", drivetrain: "RWD", transmission: "1-speed gearbox", powerKw: 189, powerPs: 258, torqueNm: 290, topSpeedKmh: 175, batteryKwh: 78, rangeKm: 560, rangeBasis: "WLTP", energyKwh100: 15.9, weightKg: 2015, lengthMm: 4921, wheelbaseMm: 2895, bootL: 337, id: "pk-mazda-6e-78-kwh-258-ps-1-speed-gearbox" });

  // Mazda CX-30
  // https://www.parkers.co.uk/mazda/cx-30/suv-2019/25-e-skyactiv-g-mhev-140-exclusive-line-5dr-auto/specs/
  car({ brand: "Mazda", model: "CX-30", generation: "Mk1", phase: "LCI", years: "2024–", body: "SUV", fuel: "Petrol", variant: "2.5 e-Skyactiv MHEV 140", displacementCc: 2488, cylinders: 4, drivetrain: "FWD", transmission: "6-speed automatic", powerKw: 103, powerPs: 140, torqueNm: 238, topSpeedKmh: 192, economyL100: 6.5, co2: 147, economyBasis: "WLTP combined", tankL: 51, weightKg: 1437, lengthMm: 4395, wheelbaseMm: 2655, bootL: 422, id: "pk-mazda-cx-30-2-5-e-skyactiv-mhev-140-6-speed-automatic" });

  // Mazda CX-60
  // https://www.parkers.co.uk/mazda/cx-60/suv-2022/33d-200-exclusive-line-5dr-auto/specs/
  car({ brand: "Mazda", model: "CX-60", generation: "Mk1", years: "2022–2026", body: "SUV", fuel: "Diesel", variant: "3.3d 200", displacementCc: 3283, cylinders: 6, drivetrain: "RWD", transmission: "8-speed automatic", powerKw: 147, powerPs: 200, torqueNm: 450, topSpeedKmh: 212, economyL100: 5, co2: 130, economyBasis: "WLTP combined", tankL: 58, weightKg: 1832, lengthMm: 4745, wheelbaseMm: 2870, bootL: 570, id: "pk-mazda-cx-60-3-3d-200-8-speed-automatic" });
  // https://www.parkers.co.uk/mazda/cx-60/suv-2022/33d-254-exclusive-line-5dr-auto-awd/specs/
  car({ brand: "Mazda", model: "CX-60", generation: "Mk1", years: "2022–2026", body: "SUV", fuel: "Diesel", variant: "3.3d 254", displacementCc: 3283, cylinders: 6, drivetrain: "AWD", transmission: "8-speed automatic", powerKw: 186, powerPs: 253, torqueNm: 550, topSpeedKmh: 219, economyL100: 5.3, co2: 138, economyBasis: "WLTP combined", tankL: 58, weightKg: 1870, lengthMm: 4745, wheelbaseMm: 2870, bootL: 570, id: "pk-mazda-cx-60-3-3d-254-8-speed-automatic" });
  // https://www.parkers.co.uk/mazda/cx-60/suv-2022/25-phev-exclusive-line-5dr-auto/specs/
  car({ brand: "Mazda", model: "CX-60", generation: "Mk1", years: "2022–2026", body: "SUV", fuel: "Plug-in hybrid", variant: "2.5 PHEV 326", displacementCc: 2488, cylinders: 4, drivetrain: "AWD", transmission: "8-speed automatic", powerKw: 240, powerPs: 326, torqueNm: 500, topSpeedKmh: 200, co2: 32, batteryKwh: 17.8, tankL: 50, weightKg: 1995, lengthMm: 4745, wheelbaseMm: 2870, bootL: 570, id: "pk-mazda-cx-60-2-5-phev-326-8-speed-automatic" });

  // Mazda CX-80
  // https://www.parkers.co.uk/mazda/cx-80/suv-2024/33d-exclusive-line-5dr-auto-awd/specs/
  car({ brand: "Mazda", model: "CX-80", generation: "Mk1", years: "2024–", body: "SUV", fuel: "Diesel", variant: "3.3d 253", displacementCc: 3283, cylinders: 6, drivetrain: "AWD", transmission: "8-speed automatic", powerKw: 186, powerPs: 253, torqueNm: 550, economyL100: 5.7, co2: 148, economyBasis: "WLTP combined", weightKg: 2061, lengthMm: 4995, wheelbaseMm: 3120, bootL: 566, id: "pk-mazda-cx-80-3-3d-253-8-speed-automatic" });
  // https://www.parkers.co.uk/mazda/cx-80/suv-2024/25-phev-exclusive-line-5dr-auto-awd/specs/
  car({ brand: "Mazda", model: "CX-80", generation: "Mk1", years: "2024–", body: "SUV", fuel: "Plug-in hybrid", variant: "2.5 PHEV 326", displacementCc: 2488, cylinders: 4, drivetrain: "AWD", transmission: "8-speed automatic", powerKw: 240, powerPs: 326, torqueNm: 500, co2: 35, batteryKwh: 17.8, weightKg: 2169, lengthMm: 4995, wheelbaseMm: 3120, bootL: 566, id: "pk-mazda-cx-80-2-5-phev-326-8-speed-automatic" });

  // MG HS
  // https://www.parkers.co.uk/mg/hs/suv-2024/15-t-gdi-hybrid-se-5dr-auto/specs/
  car({ brand: "MG", model: "HS", generation: "Mk2", years: "2025–", body: "SUV", fuel: "Hybrid", variant: "1.5 T-GDI 223", displacementCc: 1496, cylinders: 4, drivetrain: "FWD", transmission: "2-speed automatic", powerKw: 164, powerPs: 223, torqueNm: 340, topSpeedKmh: 190, economyL100: 5.5, co2: 126, economyBasis: "WLTP combined", tankL: 55, weightKg: 1690, lengthMm: 4670, wheelbaseMm: 2765, bootL: 507, id: "pk-mg-hs-1-5-t-gdi-223-2-speed-automatic" });
  // https://www.parkers.co.uk/mg/hs/suv-2024/15-t-gdi-se-5dr/specs/
  car({ brand: "MG", model: "HS", generation: "Mk2", years: "2024–", body: "SUV", fuel: "Petrol", variant: "1.5 T-GDI 168", displacementCc: 1496, cylinders: 4, drivetrain: "FWD", transmission: "6-speed manual", powerKw: 124, powerPs: 168, torqueNm: 275, topSpeedKmh: 190, economyL100: 7.4, co2: 168, economyBasis: "WLTP combined", tankL: 55, weightKg: 1550, lengthMm: 4655, wheelbaseMm: 2765, bootL: 507, id: "pk-mg-hs-1-5-t-gdi-168-6-speed-manual" });
  // https://www.parkers.co.uk/mg/hs/suv-2024/15-t-gdi-se-5dr-dct/specs/
  car({ brand: "MG", model: "HS", generation: "Mk2", years: "2024–", body: "SUV", fuel: "Petrol", variant: "1.5 T-GDI 168", displacementCc: 1496, cylinders: 4, drivetrain: "FWD", transmission: "7-speed automatic", powerKw: 124, powerPs: 168, torqueNm: 275, topSpeedKmh: 195, economyL100: 7.6, co2: 173, economyBasis: "WLTP combined", tankL: 55, weightKg: 1575, lengthMm: 4655, wheelbaseMm: 2765, bootL: 507, id: "pk-mg-hs-1-5-t-gdi-168-7-speed-automatic" });
  // https://www.parkers.co.uk/mg/hs/suv-2024/15-t-gdi-phev-se-5dr-auto/specs/
  car({ brand: "MG", model: "HS", generation: "Mk2", years: "2024–", body: "SUV", fuel: "Plug-in hybrid", variant: "1.5 T-GDI PHEV 298", displacementCc: 1496, cylinders: 4, drivetrain: "FWD", transmission: "2-speed automatic", powerKw: 219, powerPs: 298, torqueNm: 350, topSpeedKmh: 190, co2: 12, batteryKwh: 24.7, tankL: 55, weightKg: 1850, lengthMm: 4670, wheelbaseMm: 2765, bootL: 507, id: "pk-mg-hs-1-5-t-gdi-phev-298-2-speed-automatic" });

  // MG MG3
  // https://www.parkers.co.uk/mg/mg3/hatchback-2024/15-se-5dr/specs/
  car({ brand: "MG", model: "MG3", generation: "Mk3", years: "2025–", body: "Hatchback", fuel: "Petrol", variant: "1.5 115", displacementCc: 1495, cylinders: 4, drivetrain: "FWD", transmission: "5-speed manual", powerKw: 84, powerPs: 115, torqueNm: 148, topSpeedKmh: 185, economyL100: 6.1, co2: 137, economyBasis: "WLTP combined", tankL: 45, weightKg: 1162, lengthMm: 4113, wheelbaseMm: 2570, bootL: 293, id: "pk-mg-mg3-1-5-115-5-speed-manual" });

  // MG ZS
  // https://www.parkers.co.uk/mg/zs/suv-2024/15-hybrid-se-5dr-auto/specs/
  car({ brand: "MG", model: "ZS", generation: "Mk2", years: "2024–", body: "SUV", fuel: "Hybrid", variant: "1.5 Hybrid 196", displacementCc: 1498, cylinders: 4, drivetrain: "FWD", transmission: "3-speed automatic", powerKw: 144, powerPs: 196, torqueNm: 465, topSpeedKmh: 167, economyL100: 5.1, co2: 115, economyBasis: "WLTP combined", tankL: 41, weightKg: 1410, lengthMm: 4430, wheelbaseMm: 2610, bootL: 443, id: "pk-mg-zs-1-5-hybrid-196-3-speed-automatic" });
  // https://www.parkers.co.uk/mg/zs/suv-2024/15-se-5dr/specs/
  car({ brand: "MG", model: "ZS", generation: "Mk2", years: "2025–", body: "SUV", fuel: "Petrol", variant: "1.5 115", displacementCc: 1495, cylinders: 4, drivetrain: "FWD", transmission: "5-speed manual", powerKw: 84, powerPs: 115, torqueNm: 148, topSpeedKmh: 179, economyL100: 6.5, co2: 145, economyBasis: "WLTP combined", tankL: 55, weightKg: 1260, lengthMm: 4430, wheelbaseMm: 2610, bootL: 443, id: "pk-mg-zs-1-5-115-5-speed-manual" });

  // Peugeot 2008
  // https://www.parkers.co.uk/peugeot/2008/estate-2020/115kw-envy-54kwh-5dr-auto/specs/
  car({ brand: "Peugeot", model: "2008", generation: "Mk2", phase: "LCI", years: "2026–", body: "SUV", fuel: "Electric", variant: "54 kWh 155 PS", drivetrain: "FWD", transmission: "1-speed gearbox", powerKw: 114, powerPs: 155, batteryKwh: 54, rangeKm: 436, rangeBasis: "WLTP", energyKwh100: 14.1, id: "pk-peugeot-2008-54-kwh-155-ps-1-speed-gearbox" });
  // https://www.parkers.co.uk/peugeot/2008/estate-2020/12-hybrid-145-allure-5dr-e-dsc6/specs/
  car({ brand: "Peugeot", model: "2008", generation: "Mk2", phase: "LCI", years: "2025–", body: "SUV", fuel: "Hybrid", variant: "1.2 Hybrid 145", displacementCc: 1199, cylinders: 3, drivetrain: "FWD", transmission: "6-speed automatic", powerKw: 106, powerPs: 144, torqueNm: 230, topSpeedKmh: 206, economyL100: 4.5, co2: 102, economyBasis: "WLTP combined", tankL: 44, weightKg: 1297, lengthMm: 4304, wheelbaseMm: 2605, bootL: 434, id: "pk-peugeot-2008-1-2-hybrid-145-6-speed-automatic" });
  // https://www.parkers.co.uk/peugeot/2008/estate-2020/12-allure-5dr/specs/
  car({ brand: "Peugeot", model: "2008", generation: "Mk2", phase: "LCI", years: "2026–", body: "SUV", fuel: "Petrol", variant: "1.2 100", displacementCc: 1199, cylinders: 3, drivetrain: "FWD", transmission: "6-speed manual", powerKw: 74, powerPs: 100, torqueNm: 205, topSpeedKmh: 183, economyL100: 5.4, co2: 129, economyBasis: "WLTP combined", tankL: 44, weightKg: 1188, lengthMm: 4304, wheelbaseMm: 2605, bootL: 434, id: "pk-peugeot-2008-1-2-100-6-speed-manual" });
  // https://www.parkers.co.uk/peugeot/2008/estate-2020/12-puretech-130-allure-5dr-eat8/specs/
  car({ brand: "Peugeot", model: "2008", generation: "Mk2", phase: "LCI", years: "2023–", body: "SUV", fuel: "Petrol", variant: "1.2 PureTech 130", displacementCc: 1199, cylinders: 3, drivetrain: "FWD", transmission: "8-speed automatic", powerKw: 96, powerPs: 131, torqueNm: 230, topSpeedKmh: 203, economyL100: 5.8, co2: 129, economyBasis: "WLTP combined", tankL: 44, weightKg: 1205, lengthMm: 4304, wheelbaseMm: 2605, bootL: 434, id: "pk-peugeot-2008-1-2-puretech-130-8-speed-automatic" });

  // Peugeot 308 SW
  // https://www.parkers.co.uk/peugeot/308/sw-2021/12-hybrid-145-allure-5dr-e-dsc6/specs/
  car({ brand: "Peugeot", model: "308 SW", generation: "Mk3", years: "2025–2026", body: "Estate", fuel: "Hybrid", variant: "1.2 Hybrid 145", displacementCc: 1199, cylinders: 3, drivetrain: "FWD", transmission: "6-speed automatic", powerKw: 106, powerPs: 144, torqueNm: 230, topSpeedKmh: 209, economyL100: 4.5, co2: 102, economyBasis: "WLTP combined", tankL: 52, weightKg: 1435, lengthMm: 4635, wheelbaseMm: 2735, bootL: 608, id: "pk-peugeot-308-sw-1-2-hybrid-145-6-speed-automatic" });
  // https://www.parkers.co.uk/peugeot/308/sw-2021/16-plug-in-hybrid-195-allure-5dr-e-dsc7/specs/
  car({ brand: "Peugeot", model: "308 SW", generation: "Mk3", years: "2025–2026", body: "Estate", fuel: "Plug-in hybrid", variant: "1.6 Plug-in Hybrid 195", displacementCc: 1598, drivetrain: "FWD", transmission: "7-speed automatic", powerKw: 143, powerPs: 195, torqueNm: 360, topSpeedKmh: 225, co2: 15, batteryKwh: 17.2, rangeKm: 80, rangeBasis: "WLTP electric", tankL: 40, weightKg: 1662, lengthMm: 4635, wheelbaseMm: 2735, bootL: 548, id: "pk-peugeot-308-sw-1-6-plug-in-hybrid-195-7-speed-automatic" });

  // Peugeot 408
  // https://www.parkers.co.uk/peugeot/408/suv-2023/12-hybrid-145-allure-5dr-e-dsc6/specs/
  car({ brand: "Peugeot", model: "408", generation: "Mk1", years: "2025–2026", body: "Liftback", fuel: "Hybrid", variant: "1.2 Hybrid 145", displacementCc: 1199, cylinders: 3, drivetrain: "FWD", transmission: "6-speed automatic", powerKw: 106, powerPs: 144, topSpeedKmh: 211, economyL100: 4.8, co2: 108, economyBasis: "WLTP combined", tankL: 52, weightKg: 1469, lengthMm: 4687, wheelbaseMm: 2787, bootL: 536, id: "pk-peugeot-408-1-2-hybrid-145-6-speed-automatic" });
  // https://www.parkers.co.uk/peugeot/408/suv-2023/16-hybrid-225-allure-5dr-e-eat8/specs/
  car({ brand: "Peugeot", model: "408", generation: "Mk1", years: "2024–2026", body: "Liftback", fuel: "Plug-in hybrid", variant: "1.6 Hybrid 225", displacementCc: 1598, cylinders: 4, drivetrain: "FWD", transmission: "8-speed automatic", powerKw: 165, powerPs: 224, torqueNm: 360, topSpeedKmh: 233, co2: 28, batteryKwh: 12.4, tankL: 40, weightKg: 1706, lengthMm: 4687, wheelbaseMm: 2787, bootL: 471, id: "pk-peugeot-408-1-6-hybrid-225-8-speed-automatic" });
  // https://www.parkers.co.uk/peugeot/408/suv-2023/16-plug-in-hybrid-225-allure-5dr-e-dsc7/specs/
  car({ brand: "Peugeot", model: "408", generation: "Mk1", years: "2025–2026", body: "Liftback", fuel: "Plug-in hybrid", variant: "1.6 Plug-in Hybrid 225", displacementCc: 1598, cylinders: 4, drivetrain: "FWD", transmission: "7-speed automatic", powerKw: 165, powerPs: 224, torqueNm: 360, topSpeedKmh: 233, co2: 19, batteryKwh: 17.2, tankL: 40, weightKg: 1707, lengthMm: 4687, wheelbaseMm: 2787, bootL: 471, id: "pk-peugeot-408-1-6-plug-in-hybrid-225-7-speed-automatic" });
  // https://www.parkers.co.uk/peugeot/408/suv-2023/16-plug-in-hybrid-allure-5dr-e-dsc7/specs/
  car({ brand: "Peugeot", model: "408", generation: "Mk1", years: "2026–", body: "Liftback", fuel: "Plug-in hybrid", variant: "1.6 Plug-in Hybrid 239", displacementCc: 1598, drivetrain: "FWD", transmission: "7-speed automatic", powerKw: 176, powerPs: 239, torqueNm: 360, co2: 56, batteryKwh: 16.2, id: "pk-peugeot-408-1-6-plug-in-hybrid-239-7-speed-automatic" });

  // Polestar 3
  // https://www.parkers.co.uk/polestar/3/suv-2023/245kw-92kwh-rear-motor-5dr-auto/specs/
  car({ brand: "Polestar", model: "3", generation: "Mk1", years: "2025–2026", body: "SUV", fuel: "Electric", variant: "92 kWh 333 PS Single Motor", drivetrain: "RWD", transmission: "1-speed gearbox", powerKw: 245, powerPs: 333, torqueNm: 480, topSpeedKmh: 209, batteryKwh: 92, rangeKm: 604, rangeBasis: "WLTP", energyKwh100: 17.8, weightKg: 2315, lengthMm: 4900, wheelbaseMm: 2985, bootL: 484, id: "pk-polestar-3-92-kwh-333-ps-motor-1-speed-gearbox" });
  // https://www.parkers.co.uk/polestar/3/suv-2023/400kw-106kwh-dual-motor-5dr-auto/specs/
  car({ brand: "Polestar", model: "3", generation: "Mk1", years: "2025–2026", body: "SUV", fuel: "Electric", variant: "106 kWh 543 PS Dual Motor", drivetrain: "AWD", transmission: "1-speed gearbox", powerKw: 400, powerPs: 543, torqueNm: 740, topSpeedKmh: 225, batteryKwh: 106, rangeKm: 634, rangeBasis: "WLTP", energyKwh100: 19.4, weightKg: 2490, lengthMm: 4900, wheelbaseMm: 2985, bootL: 484, id: "pk-polestar-3-106-kwh-543-ps-dual-motor-1-speed-gearbox" });
  // https://www.parkers.co.uk/polestar/3/suv-2023/500kw-106kwh-performance-prime-5dr-auto/specs/
  car({ brand: "Polestar", model: "3", generation: "Mk1", years: "2025–", body: "SUV", fuel: "Electric", variant: "106 kWh 679 PS Performance", drivetrain: "AWD", transmission: "1-speed gearbox", powerKw: 500, powerPs: 679, torqueNm: 870, topSpeedKmh: 225, batteryKwh: 106, rangeKm: 592, rangeBasis: "WLTP", energyKwh100: 20.7, weightKg: 2525, lengthMm: 4900, wheelbaseMm: 2985, bootL: 484, id: "pk-polestar-3-106-kwh-679-ps-performance-1-speed-gearbox" });

  // Polestar 4
  // https://www.parkers.co.uk/polestar/4/suv-2024/200kw-100kwh-rear-motor-business-5dr-auto/specs/
  car({ brand: "Polestar", model: "4", generation: "Mk1", years: "2026–", body: "SUV", fuel: "Electric", variant: "100 kWh 272 PS Single Motor", drivetrain: "RWD", transmission: "1-speed gearbox", powerKw: 200, powerPs: 272, torqueNm: 343, topSpeedKmh: 200, batteryKwh: 100, rangeKm: 620, rangeBasis: "WLTP", energyKwh100: 17.8, weightKg: 2230, lengthMm: 4840, wheelbaseMm: 2999, bootL: 526, id: "pk-polestar-4-100-kwh-272-ps-motor-1-speed-gearbox" });
  // https://www.parkers.co.uk/polestar/4/suv-2024/400kw-100kwh-dual-motor-business-5dr-auto/specs/
  car({ brand: "Polestar", model: "4", generation: "Mk1", years: "2026–", body: "SUV", fuel: "Electric", variant: "100 kWh 543 PS Dual Motor", drivetrain: "AWD", transmission: "1-speed gearbox", powerKw: 400, powerPs: 543, torqueNm: 686, topSpeedKmh: 200, batteryKwh: 100, rangeKm: 591, rangeBasis: "WLTP", energyKwh100: 18.8, weightKg: 2355, lengthMm: 4840, wheelbaseMm: 2999, bootL: 526, id: "pk-polestar-4-100-kwh-543-ps-dual-motor-1-speed-gearbox" });

  // Volvo ES90
  // https://www.parkers.co.uk/volvo/es90/saloon-2025/245kw-sm-extended-range-plus-92kwh-5dr-auto/specs/
  car({ brand: "Volvo", model: "ES90", generation: "Mk1", years: "2025–", body: "Liftback", fuel: "Electric", variant: "92 kWh 333 PS Extended Range", drivetrain: "RWD", transmission: "1-speed gearbox", powerKw: 245, powerPs: 333, torqueNm: 480, topSpeedKmh: 180, batteryKwh: 92, rangeKm: 664, rangeBasis: "WLTP", energyKwh100: 15.5, weightKg: 2335, lengthMm: 5000, wheelbaseMm: 3102, bootL: 442, id: "pk-volvo-es90-92-kwh-333-ps-extended-range-1-speed-gearbox" });
  // https://www.parkers.co.uk/volvo/es90/saloon-2025/330kw-twin-motor-ultra-106kwh-5dr-awd-auto/specs/
  car({ brand: "Volvo", model: "ES90", generation: "Mk1", years: "2025–", body: "Liftback", fuel: "Electric", variant: "106 kWh 455 PS Twin Motor", drivetrain: "AWD", transmission: "1-speed gearbox", powerKw: 335, powerPs: 455, torqueNm: 670, topSpeedKmh: 180, batteryKwh: 106, rangeKm: 696, rangeBasis: "WLTP", energyKwh100: 16.8, weightKg: 2535, lengthMm: 5000, wheelbaseMm: 3102, bootL: 442, id: "pk-volvo-es90-106-kwh-455-ps-twin-motor-1-speed-gearbox" });
  // https://www.parkers.co.uk/volvo/es90/saloon-2025/380kw-tm-performance-ultra-111kwh-5dr-awd-auto/specs/
  car({ brand: "Volvo", model: "ES90", generation: "Mk1", years: "2025–", body: "Liftback", fuel: "Electric", variant: "106 kWh 679 PS Performance", drivetrain: "AWD", transmission: "1-speed gearbox", powerKw: 500, powerPs: 679, torqueNm: 870, topSpeedKmh: 180, batteryKwh: 106, rangeKm: 696, rangeBasis: "WLTP", energyKwh100: 16.8, weightKg: 2535, lengthMm: 5000, wheelbaseMm: 3102, bootL: 442, id: "pk-volvo-es90-106-kwh-679-ps-performance-1-speed-gearbox" });

  // Volvo EX40
  // https://www.parkers.co.uk/volvo/ex40/suv-2024/175kw-single-motor-core-69kwh-5dr-auto/specs/
  car({ brand: "Volvo", model: "EX40", generation: "Mk1", years: "2024–", body: "SUV", fuel: "Electric", variant: "69 kWh 237 PS Single Motor", drivetrain: "RWD", transmission: "1-speed gearbox", powerKw: 174, powerPs: 237, torqueNm: 420, topSpeedKmh: 180, batteryKwh: 69, rangeKm: 477, rangeBasis: "WLTP", energyKwh100: 17.3, weightKg: 1959, lengthMm: 4440, wheelbaseMm: 2702, bootL: 410, id: "pk-volvo-ex40-69-kwh-237-ps-single-motor-1-speed-gearbox" });
  // https://www.parkers.co.uk/volvo/ex40/suv-2024/185kw-extended-range-core-82kwh-5dr-auto/specs/
  car({ brand: "Volvo", model: "EX40", generation: "Mk1", years: "2025–", body: "SUV", fuel: "Electric", variant: "82 kWh 251 PS Extended Range", drivetrain: "RWD", transmission: "1-speed gearbox", powerKw: 185, powerPs: 251, torqueNm: 420, topSpeedKmh: 180, batteryKwh: 82, rangeKm: 573, rangeBasis: "WLTP", energyKwh100: 16.8, weightKg: 2001, lengthMm: 4440, wheelbaseMm: 2702, bootL: 410, id: "pk-volvo-ex40-82-kwh-251-ps-extended-range-1-speed-gearbox" });
  // https://www.parkers.co.uk/volvo/ex40/suv-2024/185kw-ext-range-plus-black-editon-78kwh-5dr-auto/specs/
  car({ brand: "Volvo", model: "EX40", generation: "Mk1", years: "2024–", body: "SUV", fuel: "Electric", variant: "78 kWh 251 PS", drivetrain: "RWD", transmission: "1-speed gearbox", powerKw: 185, powerPs: 251, torqueNm: 420, topSpeedKmh: 180, batteryKwh: 78, rangeKm: 552, rangeBasis: "WLTP", energyKwh100: 16.8, weightKg: 2001, lengthMm: 4440, wheelbaseMm: 2702, bootL: 410, id: "pk-volvo-ex40-78-kwh-251-ps-range-1-speed-gearbox" });
  // https://www.parkers.co.uk/volvo/ex40/suv-2024/300kw-twin-motor-plus-82kwh-5dr-awd-auto/specs/
  car({ brand: "Volvo", model: "EX40", generation: "Mk1", years: "2024–", body: "SUV", fuel: "Electric", variant: "82 kWh 408 PS Twin Motor", drivetrain: "AWD", transmission: "1-speed gearbox", powerKw: 300, powerPs: 408, torqueNm: 670, topSpeedKmh: 180, batteryKwh: 82, rangeKm: 535, rangeBasis: "WLTP", energyKwh100: 17.8, weightKg: 2092, lengthMm: 4440, wheelbaseMm: 2702, bootL: 410, id: "pk-volvo-ex40-82-kwh-408-ps-twin-motor-1-speed-gearbox" });
  // https://www.parkers.co.uk/volvo/ex40/suv-2024/325kw-tm-perf-plus-black-edition-82kwh-5dr-auto/specs/
  car({ brand: "Volvo", model: "EX40", generation: "Mk1", years: "2024–", body: "SUV", fuel: "Electric", variant: "82 kWh 441 PS", drivetrain: "AWD", transmission: "1-speed gearbox", powerKw: 324, powerPs: 441, torqueNm: 670, topSpeedKmh: 180, batteryKwh: 82, rangeKm: 525, rangeBasis: "WLTP", energyKwh100: 17.8, weightKg: 2092, lengthMm: 4440, wheelbaseMm: 2702, bootL: 410, id: "pk-volvo-ex40-82-kwh-441-ps-1-speed-gearbox" });

  // Volvo EX90
  // https://www.parkers.co.uk/volvo/ex90/suv-2024/205kw-single-motor-plus-104kwh-5dr-auto/specs/
  car({ brand: "Volvo", model: "EX90", generation: "Mk1", years: "2025–", body: "SUV", seats: 7, fuel: "Electric", variant: "104 kWh 279 PS Single Motor", drivetrain: "RWD", transmission: "1-speed gearbox", powerKw: 205, powerPs: 279, torqueNm: 490, topSpeedKmh: 180, batteryKwh: 104, rangeKm: 612, rangeBasis: "WLTP", energyKwh100: 18.3, weightKg: 2532, lengthMm: 5037, wheelbaseMm: 2985, bootL: 310, id: "pk-volvo-ex90-104-kwh-279-ps-single-motor-1-speed-gearbox" });
  // https://www.parkers.co.uk/volvo/ex90/suv-2024/245kw-single-motor-core-92kwh-5dr-auto/specs/
  car({ brand: "Volvo", model: "EX90", generation: "Mk1", years: "2026–", body: "SUV", seats: 7, fuel: "Electric", variant: "92 kWh 333 PS Single Motor", drivetrain: "RWD", transmission: "1-speed gearbox", powerKw: 245, powerPs: 333, torqueNm: 480, topSpeedKmh: 180, batteryKwh: 92, rangeKm: 559, rangeBasis: "WLTP", energyKwh100: 18.8, weightKg: 2513, lengthMm: 5037, wheelbaseMm: 2985, bootL: 324, id: "pk-volvo-ex90-92-kwh-333-ps-single-motor-1-speed-gearbox" });
  // https://www.parkers.co.uk/volvo/ex90/suv-2024/300kw-twin-motor-plus-111kwh-5dr-auto/specs/
  car({ brand: "Volvo", model: "EX90", generation: "Mk1", years: "2025–", body: "SUV", seats: 7, fuel: "Electric", variant: "111 kWh 408 PS Twin Motor", drivetrain: "AWD", transmission: "1-speed gearbox", powerKw: 300, powerPs: 408, torqueNm: 770, topSpeedKmh: 180, batteryKwh: 111, rangeKm: 619, rangeBasis: "WLTP", energyKwh100: 20.7, weightKg: 2712, lengthMm: 5037, wheelbaseMm: 2985, bootL: 310, id: "pk-volvo-ex90-111-kwh-408-ps-twin-motor-1-speed-gearbox" });
  // https://www.parkers.co.uk/volvo/ex90/suv-2024/335kw-twin-motor-core-106kwh-5dr-auto/specs/
  car({ brand: "Volvo", model: "EX90", generation: "Mk1", years: "2026–", body: "SUV", seats: 7, fuel: "Electric", variant: "106 kWh 455 PS Twin Motor", drivetrain: "AWD", transmission: "1-speed gearbox", powerKw: 335, powerPs: 455, torqueNm: 670, topSpeedKmh: 180, batteryKwh: 106, rangeKm: 612, rangeBasis: "WLTP", energyKwh100: 19.4, weightKg: 2689, lengthMm: 5037, wheelbaseMm: 2985, bootL: 324, id: "pk-volvo-ex90-106-kwh-455-ps-twin-motor-1-speed-gearbox" });
  // https://www.parkers.co.uk/volvo/ex90/suv-2024/500kw-twin-motor-performance-ultra-106kwh-5dr-auto/specs/
  car({ brand: "Volvo", model: "EX90", generation: "Mk1", years: "2025–", body: "SUV", seats: 7, fuel: "Electric", variant: "106 kWh 679 PS Twin Motor Performance", drivetrain: "AWD", transmission: "1-speed gearbox", powerKw: 500, powerPs: 679, torqueNm: 870, topSpeedKmh: 180, batteryKwh: 106, rangeKm: 597, rangeBasis: "WLTP", energyKwh100: 20, weightKg: 2689, lengthMm: 5037, wheelbaseMm: 2985, bootL: 324, id: "pk-volvo-ex90-106-kwh-679-ps-twin-motor-performance-1-speed-gearbox" });

  // Volvo XC90
  // https://www.parkers.co.uk/volvo/xc90/suv-2024/20-b5p-ultra-black-edition-5dr-awd-geartronic/specs/
  car({ brand: "Volvo", model: "XC90", generation: "Mk2", phase: "LCI", years: "2025–", body: "SUV", seats: 7, fuel: "Petrol", variant: "2.0 B5P 249", displacementCc: 1969, cylinders: 4, drivetrain: "AWD", transmission: "8-speed automatic", powerKw: 183, powerPs: 249, torqueNm: 360, topSpeedKmh: 180, economyL100: 8.6, co2: 191, economyBasis: "WLTP combined", tankL: 71, weightKg: 2050, lengthMm: 4953, wheelbaseMm: 2984, bootL: 247, id: "pk-volvo-xc90-2-0-b5p-249-8-speed-automatic" });
  // https://www.parkers.co.uk/volvo/xc90/suv-2024/20-t8-406-phev-core-bright-5dr-awd-geartronic/specs/
  car({ brand: "Volvo", model: "XC90", generation: "Mk2", phase: "LCI", years: "2026–", body: "SUV", seats: 7, fuel: "Plug-in hybrid", variant: "2.0 T8 406 PHEV", displacementCc: 1969, cylinders: 4, drivetrain: "AWD", transmission: "8-speed automatic", powerKw: 298, powerPs: 406, torqueNm: 360, topSpeedKmh: 180, co2: 27, batteryKwh: 18.8, tankL: 71, weightKg: 2280, lengthMm: 4953, wheelbaseMm: 2984, bootL: 244, id: "pk-volvo-xc90-2-0-t8-406-phev-8-speed-automatic" });
  // https://www.parkers.co.uk/volvo/xc90/suv-2024/20-t8-phev-ultra-black-ed-5dr-awd-geartronic/specs/
  car({ brand: "Volvo", model: "XC90", generation: "Mk2", phase: "LCI", years: "2025–", body: "SUV", seats: 7, fuel: "Plug-in hybrid", variant: "2.0 T8 PHEV 454", displacementCc: 1969, cylinders: 4, drivetrain: "AWD", transmission: "8-speed automatic", powerKw: 334, powerPs: 454, torqueNm: 400, topSpeedKmh: 180, co2: 30, batteryKwh: 18.8, tankL: 71, weightKg: 2295, lengthMm: 4953, wheelbaseMm: 2984, bootL: 244, id: "pk-volvo-xc90-2-0-t8-phev-454-8-speed-automatic" });
})();
