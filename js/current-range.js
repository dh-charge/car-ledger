/*
 * Current European models, added December 2026 from manufacturer material.
 * Only figures the manufacturer (or ADAC/the maker's national site) published
 * are stored. Anything the sources disagreed on, or did not state, is blank.
 * The footer in index.html names the source for each model.
 */
(function () {
  const psFromKw = (powerKw) => Math.round(powerKw * 1.35962);
  const kwFromPs = (powerPs) => Math.round(powerPs * 0.73549875);

  function car(row) {
    const next = { market: "Europe", seats: 5, doors: 5, phase: row.generation, ...row };
    if (next.powerKw != null && next.powerPs == null) next.powerPs = psFromKw(next.powerKw);
    if (next.powerPs != null && next.powerKw == null) next.powerKw = kwFromPs(next.powerPs);
    if (next.fuel === "Electric" && next.co2 == null) next.co2 = 0;
    CARS.push(next);
  }

  // Kia EV6 (CV), 2021 launch until the 2024 facelift moved to an 84 kWh pack.
  const ev6 = {
    brand: "Kia", model: "EV6", generation: "CV", years: "2021–2024", body: "SUV",
    fuel: "Electric", transmission: "1-speed gearbox", lengthMm: 4680, wheelbaseMm: 2900,
    batteryBasis: "Published battery capacity",
  };
  car({ ...ev6, variant: "58 kWh RWD", engine: "Rear motor", layout: "Single motor", drivetrain: "RWD", powerKw: 125, powerPs: 170, zeroToHundred: 8.5, batteryKwh: 58, rangeKm: 394, rangeBasis: "WLTP", bootL: 520, id: "kia-ev6-cv-58-rwd" });
  car({ ...ev6, variant: "77.4 kWh RWD", engine: "Rear motor", layout: "Single motor", drivetrain: "RWD", powerKw: 168, powerPs: 229, torqueNm: 350, zeroToHundred: 7.3, topSpeedKmh: 185, batteryKwh: 77.4, energyKwh100: 16.5, rangeKm: 528, rangeBasis: "WLTP", bootL: 520, id: "kia-ev6-cv-77-rwd" });
  car({ ...ev6, variant: "77.4 kWh AWD", engine: "Dual motor", layout: "Dual motor", drivetrain: "AWD", powerKw: 239, powerPs: 325, torqueNm: 605, zeroToHundred: 5.2, topSpeedKmh: 185, batteryKwh: 77.4, energyKwh100: 17.2, rangeKm: 506, rangeBasis: "WLTP", bootL: 520, id: "kia-ev6-cv-77-awd" });
  car({ ...ev6, variant: "GT", engine: "Dual motor", layout: "Dual motor", drivetrain: "AWD", powerKw: 430, powerPs: 585, torqueNm: 740, zeroToHundred: 3.5, topSpeedKmh: 260, batteryKwh: 77.4, rangeKm: 424, rangeBasis: "WLTP", id: "kia-ev6-cv-gt" });

  // Hyundai IONIQ 6 (CE), 2022 launch with the 53 and 77.4 kWh packs.
  const ioniq6 = {
    brand: "Hyundai", model: "Ioniq 6", generation: "CE", years: "2022–2025", body: "Sedan", doors: 4,
    fuel: "Electric", transmission: "1-speed gearbox", topSpeedKmh: 185, lengthMm: 4855, wheelbaseMm: 2950, bootL: 401,
    batteryBasis: "Published battery capacity",
  };
  car({ ...ioniq6, variant: "53 kWh RWD", engine: "Rear motor", layout: "Single motor", drivetrain: "RWD", powerKw: 111, torqueNm: 350, batteryKwh: 53, id: "hyundai-ioniq6-ce-53-rwd" });
  car({ ...ioniq6, variant: "77.4 kWh RWD", engine: "Rear motor", layout: "Single motor", drivetrain: "RWD", powerKw: 168, powerPs: 229, torqueNm: 350, batteryKwh: 77.4, rangeKm: 614, rangeBasis: "WLTP, 18-inch wheels", id: "hyundai-ioniq6-ce-77-rwd" });
  car({ ...ioniq6, variant: "77.4 kWh AWD", engine: "Dual motor", layout: "Dual motor", drivetrain: "AWD", powerKw: 239, powerPs: 325, torqueNm: 605, zeroToHundred: 5.1, batteryKwh: 77.4, rangeKm: 519, rangeBasis: "WLTP, 20-inch wheels", id: "hyundai-ioniq6-ce-77-awd" });

  // Renault 5 E-Tech electric, 2024 onwards. Renault gives kW; PS is the metric equivalent.
  const r5 = {
    brand: "Renault", model: "5 E-Tech", generation: "2024", years: "2024–", body: "Hatchback",
    fuel: "Electric", engine: "Front motor", layout: "Single motor", drivetrain: "FWD", transmission: "1-speed gearbox",
    lengthMm: 3922, wheelbaseMm: 2540, bootL: 326, batteryBasis: "Net battery energy", rangeBasis: "WLTP",
  };
  car({ ...r5, variant: "40 kWh 120 hp", powerKw: 90, torqueNm: 225, batteryKwh: 40, rangeKm: 312, id: "renault-5-etech-40-120" });
  car({ ...r5, variant: "52 kWh 150 hp", powerKw: 110, torqueNm: 245, zeroToHundred: 8.0, topSpeedKmh: 150, batteryKwh: 52, rangeKm: 410, id: "renault-5-etech-52-150" });

  // Ford Puma, second generation, January 2020 German technical data. Torque is the published overboost maximum.
  const puma = {
    brand: "Ford", model: "Puma", generation: "II", body: "SUV", fuel: "Hybrid", drivetrain: "FWD",
    engine: "1.0 EcoBoost Hybrid", layout: "Inline-3 turbo", cylinders: 3, displacementCc: 998,
  };
  car({ ...puma, years: "2020–2024", variant: "1.0 EcoBoost Hybrid 125", powerKw: 92, powerPs: 125, torqueNm: 200, transmission: "6-speed manual", zeroToHundred: 9.8, topSpeedKmh: 191, id: "ford-puma-ii-10-hybrid-125-mt" });
  car({ ...puma, years: "2020–2024", variant: "1.0 EcoBoost Hybrid 155", powerKw: 114, powerPs: 155, torqueNm: 220, transmission: "6-speed manual", zeroToHundred: 9.0, topSpeedKmh: 205, id: "ford-puma-ii-10-hybrid-155-mt" });
  car({ ...puma, years: "2023–", variant: "ST 1.0 EcoBoost Hybrid", powerPs: 170, transmission: "7-speed DCT", zeroToHundred: 7.4, topSpeedKmh: 210, id: "ford-puma-ii-st-10-hybrid-170" });

  // Toyota RAV4 (XA50) 2.5 Hybrid, Toyota Motor Europe launch material. Power is the system output in DIN hp (PS).
  const rav4 = {
    brand: "Toyota", model: "RAV4", generation: "XA50", years: "2019–", body: "SUV", fuel: "Hybrid",
    engine: "2.5 Dynamic Force Hybrid", layout: "Inline-4 + electric motor", cylinders: 4, displacementCc: 2487, transmission: "e-CVT",
  };
  car({ ...rav4, variant: "2.5 Hybrid FWD", drivetrain: "FWD", powerPs: 218, id: "toyota-rav4-xa50-25-hybrid-fwd" });
  car({ ...rav4, variant: "2.5 Hybrid AWD-i", drivetrain: "AWD", powerPs: 222, id: "toyota-rav4-xa50-25-hybrid-awd" });

  // Nissan Qashqai (J12) e-POWER, Nissan newsroom powertrain table. The engine only generates; the front motor drives.
  car({
    brand: "Nissan", model: "Qashqai", generation: "J12", years: "2022–", variant: "e-POWER", body: "SUV", fuel: "Hybrid",
    engine: "1.5 VC-T e-POWER", layout: "Inline-3 turbo + electric motor", cylinders: 3, drivetrain: "FWD", transmission: "1-speed gearbox",
    powerKw: 140, powerPs: 190, torqueNm: 330, id: "nissan-qashqai-j12-epower-190",
  });
  // Volvo EX30, the 2024 Volvo Cars global media technical specification. Range is the sheet's "electric range".
  const ex30 = {
    brand: "Volvo", model: "EX30", generation: "2024", years: "2024–", body: "SUV", fuel: "Electric",
    transmission: "1-speed gearbox", topSpeedKmh: 180, rangeBasis: "Published range",
  };
  car({ ...ex30, variant: "Single Motor Extended Range", engine: "Rear motor", layout: "Single motor", drivetrain: "RWD", powerKw: 200, powerPs: 272, torqueNm: 343, zeroToHundred: 5.3, rangeKm: 476, id: "volvo-ex30-single-extended" });
  car({ ...ex30, variant: "Twin Motor Performance", engine: "Dual motor", layout: "Dual motor", drivetrain: "AWD", powerKw: 315, powerPs: 428, torqueNm: 543, zeroToHundred: 3.6, rangeKm: 450, id: "volvo-ex30-twin-performance" });

  // Volkswagen ID.4 Pro Performance, the launch press kit. Later model years moved to a 210 kW motor.
  car({
    brand: "Volkswagen", model: "ID.4", generation: "MEB", years: "2021–2023", variant: "Pro Performance", body: "SUV", fuel: "Electric",
    engine: "Rear motor", layout: "Single motor", drivetrain: "RWD", transmission: "1-speed gearbox",
    powerKw: 150, powerPs: 204, torqueNm: 310, zeroToHundred: 8.5, topSpeedKmh: 160,
    batteryKwh: 77, batteryBasis: "Net battery energy", rangeKm: 531, rangeBasis: "WLTP", lengthMm: 4584, bootL: 543,
    id: "vw-id4-pro-performance-150",
  });

  // Škoda Elroq, the September 2024 world premiere press kit. Range was published only as "more than", so it is blank.
  const elroq = {
    brand: "Škoda", model: "Elroq", generation: "MEB", years: "2024–", body: "SUV", fuel: "Electric",
    engine: "Rear motor", layout: "Single motor", drivetrain: "RWD", transmission: "1-speed gearbox", bootL: 470,
    batteryBasis: "Net battery energy",
  };
  car({ ...elroq, variant: "50", powerKw: 125, powerPs: 170, torqueNm: 310, zeroToHundred: 9.0, topSpeedKmh: 160, batteryKwh: 52, id: "skoda-elroq-50" });
  car({ ...elroq, variant: "60", powerKw: 150, powerPs: 204, torqueNm: 310, zeroToHundred: 8.5, topSpeedKmh: 160, batteryKwh: 59, id: "skoda-elroq-60" });
  car({ ...elroq, variant: "85", powerKw: 210, powerPs: 286, torqueNm: 545, zeroToHundred: 6.6, topSpeedKmh: 180, batteryKwh: 77, id: "skoda-elroq-85" });
})();
