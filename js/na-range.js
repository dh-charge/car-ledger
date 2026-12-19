/*
 * North American models, added December 2026 from the makers' own US press
 * material: Stellantis North America product specification sheets
 * (media.stellantisnorthamerica.com), Honda and Acura "Specifications &
 * Features" releases (hondanews.com), and GM, Ford, Toyota and other makers'
 * newsroom releases where those are named below.
 *
 * Power and torque are stored from the published hp and lb-ft (SAE net), the
 * same way as js/us-range.js, so kW, PS and Nm are metric conversions.
 * Economy is the EPA combined mpg the maker quotes for that model year, and
 * CO₂ is worked out from it the way the EPA does (8,887 g per US gallon of
 * petrol). US makers publish 0–60 mph, not 0–100 km/h, so sprint times stay
 * blank. Sizes, weights and tanks come from the same sheet; where a model has
 * several cabs, wheelbases or trims, the comment says which one is stored.
 * The footer in index.html names the source for each model.
 */
(function () {
  const fromHp = (hp, lbft) => ({
    powerKw: Math.round(hp * 0.745699872),
    powerPs: Math.round(hp * 1.0138696654),
    ...(lbft == null ? {} : { torqueNm: Math.round(lbft * 1.3558179483) }),
  });
  const mm = (inches) => Math.round(inches * 25.4);
  const kg = (lb) => Math.round(lb * 0.45359237);
  const litres = (gallons) => Math.round(gallons * 3.785411784);
  const cuFt = (cubicFeet) => Math.round(cubicFeet * 28.316846592);
  const km = (miles) => Math.round(miles * 1.609344);
  const kmh = (mph) => Math.round(mph * 1.609344);
  // EPA combined mpg as L/100 km, plus tailpipe CO₂ in g/km.
  const epa = (mpg, year) => ({
    economyL100: Math.round((235.215 / mpg) * 10) / 10,
    co2: Math.round(8887 / mpg / 1.609344),
    economyBasis: `EPA combined, ${year} model year`,
  });

  function car(row) {
    const next = { market: "USA", fuel: "Petrol", phase: row.generation, ...row };
    if (next.fuel === "Electric" && next.co2 == null) next.co2 = 0;
    CARS.push(next);
  }

  // ---------------------------------------------------------------- Stellantis
  // 2025 Ram 1500 specifications. Sizes are the Crew Cab with the 5 ft 7 in box,
  // 275/55R20 tyres; tank is the standard 26 gal. The sheet gives no curb weight.
  const ram1500 = {
    brand: "RAM", model: "1500", generation: "DT", years: "2025", body: "Pickup", doors: 4, seats: 6,
    transmission: "8-speed automatic", lengthMm: 5903, widthMm: 2062, wheelbaseMm: 3672, tankL: 98,
  };
  car({ ...ram1500, variant: "3.6 Pentastar V6 eTorque", engine: "3.6 Pentastar V6 eTorque", layout: "V6", displacementCc: 3604, cylinders: 6, ...fromHp(305, 271), drivetrain: "RWD", heightMm: 1968, ...epa(22, 2025), id: "ram-1500-dt-2025-36-etorque-rwd" });
  car({ ...ram1500, variant: "3.6 Pentastar V6 eTorque", engine: "3.6 Pentastar V6 eTorque", layout: "V6", displacementCc: 3604, cylinders: 6, ...fromHp(305, 271), drivetrain: "4WD", heightMm: 1972, ...epa(21, 2025), id: "ram-1500-dt-2025-36-etorque-4wd" });
  car({ ...ram1500, variant: "3.0 Hurricane SST", engine: "3.0 Hurricane twin-turbo I6", layout: "Inline-6 twin-turbo", displacementCc: 2993, cylinders: 6, ...fromHp(420, 469), drivetrain: "RWD", heightMm: 1968, ...epa(21, 2025), id: "ram-1500-dt-2025-30-hurricane-rwd" });
  car({ ...ram1500, variant: "3.0 Hurricane SST", engine: "3.0 Hurricane twin-turbo I6", layout: "Inline-6 twin-turbo", displacementCc: 2993, cylinders: 6, ...fromHp(420, 469), drivetrain: "4WD", heightMm: 1972, ...epa(19, 2025), id: "ram-1500-dt-2025-30-hurricane-4wd" });
  car({ ...ram1500, variant: "3.0 Hurricane SST HO", engine: "3.0 Hurricane HO twin-turbo I6", layout: "Inline-6 twin-turbo", displacementCc: 2993, cylinders: 6, ...fromHp(540, 521), drivetrain: "4WD", heightMm: 1972, ...epa(17, 2025), id: "ram-1500-dt-2025-30-hurricane-ho-4wd" });

  // 2025 Jeep Wrangler and Wrangler 4xe specifications. Four-door rows; weights
  // are the Sport (Sport S for the 4xe, Rubicon 392 for the V8).
  const wrangler = {
    brand: "Jeep", model: "Wrangler", generation: "JL", years: "2025", body: "SUV", doors: 4, seats: 5,
    drivetrain: "4WD", lengthMm: 4785, widthMm: 1877, heightMm: 1868, wheelbaseMm: 3008, tankL: litres(21.5),
  };
  car({ ...wrangler, variant: "3.6 Pentastar V6", engine: "3.6 Pentastar V6", layout: "V6", displacementCc: 3604, cylinders: 6, ...fromHp(285, 260), transmission: "6-speed manual", weightKg: 1944, ...epa(19, 2025), id: "jeep-wrangler-jl-2025-36-6mt" });
  car({ ...wrangler, variant: "2.0 Turbo", engine: "2.0 turbo I4", layout: "Inline-4 turbo", displacementCc: 1995, cylinders: 4, ...fromHp(270, 295), transmission: "8-speed automatic", weightKg: 1949, ...epa(21, 2025), id: "jeep-wrangler-jl-2025-20t-8at" });
  car({ ...wrangler, variant: "Rubicon 392", engine: "6.4 HEMI V8", layout: "V8", displacementCc: 6417, cylinders: 8, ...fromHp(470, 470), transmission: "8-speed automatic", weightKg: 2390, lengthMm: 4890, ...epa(14, 2025), id: "jeep-wrangler-jl-2025-392" });
  car({ ...wrangler, variant: "4xe", engine: "2.0 turbo I4 plug-in hybrid", layout: "Inline-4 turbo + two electric motors", displacementCc: 1995, cylinders: 4, fuel: "Plug-in hybrid", ...fromHp(375, 470), transmission: "8-speed automatic", weightKg: 2290, tankL: litres(17.2), batteryKwh: 17.3, batteryBasis: "Gross battery capacity", id: "jeep-wrangler-jl-2025-4xe" });

  // 2025 Jeep Gladiator specifications. Hardtop height; Sport weight.
  car({ brand: "Jeep", model: "Gladiator", generation: "JT", years: "2025", variant: "3.6 Pentastar V6", body: "Pickup", doors: 4, seats: 5, engine: "3.6 Pentastar V6", layout: "V6", displacementCc: 3604, cylinders: 6, ...fromHp(285, 260), drivetrain: "4WD", transmission: "8-speed automatic", weightKg: 2114, lengthMm: 5539, widthMm: 1875, heightMm: 1857, wheelbaseMm: 3487, tankL: litres(22), ...epa(19, 2025), id: "jeep-gladiator-jt-2025-36-8at" });

  // 2025 Jeep Wagoneer / Grand Wagoneer specifications. Standard wheelbase,
  // body width without mirrors, height at the antenna, 4x4 base-trim weights.
  const wagoneer = {
    brand: "Jeep", generation: "WS", years: "2025", body: "SUV", doors: 5, engine: "3.0 Hurricane twin-turbo I6", layout: "Inline-6 twin-turbo",
    displacementCc: 2993, cylinders: 6, drivetrain: "4WD", transmission: "8-speed automatic", wheelbaseMm: 3124, tankL: 100,
  };
  car({ ...wagoneer, model: "Wagoneer", variant: "3.0 Hurricane", seats: 8, ...fromHp(420, 468), weightKg: kg(6190), lengthMm: 5453, widthMm: 2124, heightMm: 1964, ...epa(19, 2025), id: "jeep-wagoneer-ws-2025-30-4wd" });
  car({ ...wagoneer, model: "Grand Wagoneer", variant: "3.0 Hurricane HO", ...fromHp(540, 521), weightKg: kg(6340), ...epa(17, 2025), id: "jeep-grand-wagoneer-ws-2025-30ho" });

  // 2025 Dodge Durango specifications. Body width without mirrors.
  const durango = {
    brand: "Dodge", model: "Durango", generation: "WD", years: "2025", body: "SUV", doors: 5, seats: 7,
    transmission: "8-speed automatic", lengthMm: 5101, widthMm: 1924, heightMm: 1831, wheelbaseMm: 3042, tankL: 93,
  };
  car({ ...durango, variant: "3.6 GT", engine: "3.6 Pentastar V6", layout: "V6", displacementCc: 3604, cylinders: 6, ...fromHp(295, 260), drivetrain: "RWD", weightKg: 2212, ...epa(21, 2025), id: "dodge-durango-wd-2025-36-rwd" });
  car({ ...durango, variant: "3.6 GT", engine: "3.6 Pentastar V6", layout: "V6", displacementCc: 3604, cylinders: 6, ...fromHp(295, 260), drivetrain: "AWD", weightKg: 2261, heightMm: 1851, ...epa(21, 2025), id: "dodge-durango-wd-2025-36-awd" });
  car({ ...durango, variant: "5.7 R/T", engine: "5.7 HEMI V8", layout: "V8", displacementCc: 5654, cylinders: 8, ...fromHp(360, 390), drivetrain: "AWD", weightKg: 2411, ...epa(17, 2025), id: "dodge-durango-wd-2025-57-rt" });
  car({ ...durango, variant: "SRT Hellcat", seats: 6, engine: "6.2 HEMI Hellcat", layout: "V8 supercharged", displacementCc: 6166, cylinders: 8, ...fromHp(710, 645), drivetrain: "AWD", weightKg: 2529, lengthMm: 5104, widthMm: 1940, ...epa(13, 2025), id: "dodge-durango-wd-2025-hellcat" });

  // 2025 Dodge Charger Daytona (electric) specifications. Base output (Power
  // Shot adds 40 hp for 15 s), EPA range, total battery 100.5 kWh (93.9 usable).
  const daytona = {
    brand: "Dodge", model: "Charger", generation: "LB", years: "2024–", body: "Coupe", doors: 2, seats: 5, fuel: "Electric",
    engine: "Dual motor", layout: "Dual motor", drivetrain: "AWD", transmission: "1-speed gearbox", topSpeedKmh: kmh(135),
    lengthMm: 5248, widthMm: 2028, wheelbaseMm: 3074, bootL: 644, batteryKwh: 100.5, batteryBasis: "Total battery capacity", rangeBasis: "EPA",
  };
  car({ ...daytona, variant: "Daytona R/T", ...fromHp(456, 404), weightKg: kg(5698), heightMm: 1497, rangeKm: km(308), id: "dodge-charger-lb-daytona-rt" });
  car({ ...daytona, variant: "Daytona Scat Pack", ...fromHp(630, 627), weightKg: kg(5767), heightMm: 1499, rangeKm: km(241), id: "dodge-charger-lb-daytona-scat-pack" });

  // 2023 Dodge Challenger / Challenger SRT specifications (the last model year).
  // Width without mirrors; narrow-body figures.
  const challenger = {
    brand: "Dodge", model: "Challenger", generation: "LC", years: "2023", body: "Coupe", doors: 2, seats: 5,
    lengthMm: 5027, widthMm: 1923, heightMm: 1465, wheelbaseMm: 2946, tankL: 70, bootL: cuFt(16.2),
  };
  car({ ...challenger, variant: "3.6 SXT", engine: "3.6 Pentastar V6", layout: "V6", displacementCc: 3604, cylinders: 6, ...fromHp(303, 268), drivetrain: "RWD", transmission: "8-speed automatic", weightKg: 1742, ...epa(23, 2023), id: "dodge-challenger-lc-2023-36-rwd" });
  car({ ...challenger, variant: "3.6 SXT AWD", engine: "3.6 Pentastar V6", layout: "V6", displacementCc: 3604, cylinders: 6, ...fromHp(303, 268), drivetrain: "AWD", transmission: "8-speed automatic", weightKg: 1837, heightMm: 1482, ...epa(21, 2023), id: "dodge-challenger-lc-2023-36-awd" });
  car({ ...challenger, variant: "5.7 R/T", engine: "5.7 HEMI V8", layout: "V8", displacementCc: 5654, cylinders: 8, ...fromHp(372, 400), drivetrain: "RWD", transmission: "8-speed automatic", weightKg: 1877, ...epa(19, 2023), id: "dodge-challenger-lc-2023-57-rt-8at" });
  car({ ...challenger, variant: "5.7 R/T", engine: "5.7 HEMI V8", layout: "V8", displacementCc: 5654, cylinders: 8, ...fromHp(375, 410), drivetrain: "RWD", transmission: "6-speed manual", weightKg: 1885, ...epa(18, 2023), id: "dodge-challenger-lc-2023-57-rt-6mt" });
  car({ ...challenger, variant: "SRT Hellcat Redeye", engine: "6.2 HEMI Hellcat HO", layout: "V8 supercharged", displacementCc: 6166, cylinders: 8, ...fromHp(797, 707), drivetrain: "RWD", transmission: "8-speed automatic", weightKg: 2009, lengthMm: 5017, heightMm: 1454, ...epa(16, 2023), id: "dodge-challenger-lc-2023-redeye" });
  car({ ...challenger, variant: "SRT Super Stock", engine: "6.2 HEMI Hellcat HO", layout: "V8 supercharged", displacementCc: 6166, cylinders: 8, ...fromHp(807, 707), drivetrain: "RWD", transmission: "8-speed automatic", weightKg: 2014, lengthMm: 5017, heightMm: 1454, ...epa(16, 2023), id: "dodge-challenger-lc-2023-super-stock" });

  // 2017 Dodge Viper specifications and spec/performance comparison. The sheet
  // gives only city and highway mpg, so economy stays blank.
  car({ brand: "Dodge", model: "Viper", generation: "VX", years: "2013–2017", variant: "8.4 V10", body: "Coupe", doors: 2, seats: 2, engine: "8.4 V10", layout: "V10", displacementCc: 8390, cylinders: 10, ...fromHp(645, 600), drivetrain: "RWD", transmission: "6-speed manual", topSpeedKmh: kmh(206), weightKg: 1537, lengthMm: 4463, widthMm: 1941, heightMm: 1246, wheelbaseMm: 2510, tankL: 70, id: "dodge-viper-vx-84-v10" });

  // 2027 Dodge Charger (SIXPACK engine) specifications: the petrol Charger on
  // the same LB platform as the Daytona. Width without mirrors; cargo is
  // seatbacks up. Curb weights as the sheet gives them for each body.
  const sixpack = {
    brand: "Dodge", model: "Charger", generation: "LB", years: "2027", seats: 5, transmission: "8-speed automatic",
    displacementCc: 2993, cylinders: 6, layout: "Inline-6 twin-turbo", drivetrain: "AWD",
    lengthMm: 5248, widthMm: 2030, heightMm: 1504, wheelbaseMm: 3074, tankL: litres(17.5),
  };
  const sixpackRt = { variant: "R/T SIXPACK", engine: "3.0 SIXPACK twin-turbo I6", ...fromHp(420, 468), topSpeedKmh: kmh(127), ...epa(20, 2027) };
  const sixpackScat = { variant: "Scat Pack SIXPACK", engine: "3.0 SIXPACK HO twin-turbo I6", ...fromHp(550, 531), topSpeedKmh: kmh(177), ...epa(19, 2027) };
  car({ ...sixpack, ...sixpackRt, body: "Coupe", doors: 2, weightKg: kg(4741), bootL: 628, id: "dodge-charger-lb-2027-sixpack-rt-2dr" });
  car({ ...sixpack, ...sixpackRt, body: "Liftback", doors: 5, weightKg: kg(4791), bootL: 644, id: "dodge-charger-lb-2027-sixpack-rt-4dr" });
  car({ ...sixpack, ...sixpackScat, body: "Coupe", doors: 2, weightKg: kg(4865), bootL: 628, id: "dodge-charger-lb-2027-sixpack-scat-2dr" });
  car({ ...sixpack, ...sixpackScat, body: "Liftback", doors: 5, weightKg: kg(4915), bootL: 644, id: "dodge-charger-lb-2027-sixpack-scat-4dr" });

  // 2025 Dodge Hornet specifications. Width is only given with mirrors, so it
  // stays blank. The R/T plug-in hybrid's 29 mpg is its EPA figure on petrol
  // alone; its range is the EPA all-electric estimate. Torque is left blank on
  // the R/T because the sheet gives only the engine and motor added together.
  const hornet = {
    brand: "Dodge", model: "Hornet", generation: "Mk1", years: "2025", body: "SUV", doors: 5, seats: 5, drivetrain: "AWD",
    lengthMm: 4528, wheelbaseMm: 2636,
  };
  car({ ...hornet, variant: "GT 2.0 Hurricane4", engine: "2.0 Hurricane4 turbo", layout: "Inline-4 turbo", displacementCc: 1995, cylinders: 4, transmission: "9-speed automatic", ...fromHp(268, 295), topSpeedKmh: kmh(140), heightMm: 1620, weightKg: kg(3715), tankL: 51, bootL: 765, ...epa(24, 2025), id: "dodge-hornet-2025-gt" });
  car({ ...hornet, variant: "R/T 1.3 PHEV", fuel: "Plug-in hybrid", engine: "1.3 turbo + rear motor", layout: "Inline-4 turbo", displacementCc: 1332, cylinders: 4, transmission: "6-speed automatic", ...fromHp(288), topSpeedKmh: kmh(128), heightMm: 1601, weightKg: kg(4140), tankL: 42, bootL: 650, ...epa(29, 2025), economyBasis: "EPA combined on petrol alone, 2025 model year", batteryKwh: 15.5, rangeKm: km(32), rangeBasis: "EPA", id: "dodge-hornet-2025-rt-phev" });

  // 2027 Jeep Compass specifications (the US Compass: 2.0 turbo, 4x4 only).
  // Width with mirrors folded; height without roof rails.
  car({ brand: "Jeep", model: "Compass", generation: "Mk3", years: "2027", body: "SUV", doors: 5, seats: 5, variant: "2.0 Turbo 4x4", engine: "2.0 turbo I4", layout: "Inline-4 turbo", displacementCc: 1995, cylinders: 4, transmission: "8-speed automatic", drivetrain: "4WD", ...fromHp(200, 221), lengthMm: 4404, widthMm: 1874, heightMm: 1641, wheelbaseMm: 2636, weightKg: kg(3620), tankL: 51, bootL: cuFt(27.2), ...epa(24, 2027), id: "jeep-compass-mk3-2027-us-20t" });

  // 2027 Jeep Cherokee Trailhawk specifications: the new Cherokee, a hybrid
  // only. The sheet gives width only at the mirrors, so it stays blank.
  car({ brand: "Jeep", model: "Cherokee", generation: "2026–", years: "2027", body: "SUV", doors: 5, seats: 5, fuel: "Hybrid", variant: "1.6 Turbo Hybrid Trailhawk", engine: "1.6 turbo I4 hybrid", layout: "Inline-4 turbo", cylinders: 4, transmission: "e-CVT", drivetrain: "4WD", ...fromHp(177, 221), lengthMm: 4778, heightMm: 1739, wheelbaseMm: 2869, weightKg: kg(4545), tankL: 52, bootL: 835, ...epa(31, 2027), id: "jeep-cherokee-2026-trailhawk-hybrid" });

  // 2027 Jeep Grand Cherokee specifications (WL). Width with mirrors folded;
  // height on standard suspension. Weights are the Laredo for the V6; the sheet
  // gives no EPA figure for the Hurricane four.
  const grandCherokee = {
    brand: "Jeep", model: "Grand Cherokee", generation: "WL", years: "2027", body: "SUV", doors: 5, seats: 5,
    transmission: "8-speed automatic", lengthMm: 4914, widthMm: 1968, heightMm: 1799, wheelbaseMm: 2964, tankL: 87, bootL: cuFt(37.7),
  };
  car({ ...grandCherokee, variant: "3.6 Pentastar V6", engine: "3.6 Pentastar V6", layout: "V6", displacementCc: 3604, cylinders: 6, ...fromHp(293, 260), drivetrain: "RWD", weightKg: kg(4238), ...epa(22, 2027), id: "jeep-grand-cherokee-wl-2027-36-rwd" });
  car({ ...grandCherokee, variant: "3.6 Pentastar V6", engine: "3.6 Pentastar V6", layout: "V6", displacementCc: 3604, cylinders: 6, ...fromHp(293, 260), drivetrain: "4WD", weightKg: kg(4365), ...epa(22, 2027), id: "jeep-grand-cherokee-wl-2027-36-4wd" });
  car({ ...grandCherokee, variant: "2.0 Hurricane4", engine: "2.0 Hurricane turbo I4", layout: "Inline-4 turbo", displacementCc: 1995, cylinders: 4, ...fromHp(324, 332), drivetrain: "RWD", id: "jeep-grand-cherokee-wl-2027-20-hurricane-rwd" });
  car({ ...grandCherokee, variant: "2.0 Hurricane4", engine: "2.0 Hurricane turbo I4", layout: "Inline-4 turbo", displacementCc: 1995, cylinders: 4, ...fromHp(324, 332), drivetrain: "4WD", id: "jeep-grand-cherokee-wl-2027-20-hurricane" });

  // 2026 Jeep Grand Cherokee L preliminary specifications: the three-row,
  // long-wheelbase WL. Width with mirrors folded; cargo behind the third row;
  // weights are the Laredo. No EPA figure is given for the Hurricane four.
  const grandCherokeeL = {
    brand: "Jeep", model: "Grand Cherokee L", generation: "WL", years: "2026", body: "SUV", doors: 5, seats: 7,
    transmission: "8-speed automatic", lengthMm: 5204, widthMm: 1968, heightMm: 1815, wheelbaseMm: 3091, tankL: 87, bootL: cuFt(17.2),
  };
  car({ ...grandCherokeeL, variant: "3.6 Pentastar V6", engine: "3.6 Pentastar V6", layout: "V6", displacementCc: 3604, cylinders: 6, ...fromHp(293, 260), drivetrain: "RWD", weightKg: kg(4524), ...epa(21, 2026), id: "jeep-grand-cherokee-l-wl-2026-36-rwd" });
  car({ ...grandCherokeeL, variant: "3.6 Pentastar V6", engine: "3.6 Pentastar V6", layout: "V6", displacementCc: 3604, cylinders: 6, ...fromHp(293, 260), drivetrain: "4WD", weightKg: kg(4658), ...epa(21, 2026), id: "jeep-grand-cherokee-l-wl-2026-36-4wd" });
  car({ ...grandCherokeeL, variant: "2.0 Hurricane4", engine: "2.0 Hurricane turbo I4", layout: "Inline-4 turbo", displacementCc: 1995, cylinders: 4, ...fromHp(324, 332), drivetrain: "4WD", id: "jeep-grand-cherokee-l-wl-2026-20-hurricane" });

  // 2025 Jeep Wagoneer S and 2026 Jeep Recon specifications: the electric
  // STLA Large models, 100.5 kWh battery, two motors. Widths are given only at
  // the mirrors, so they stay blank; heights are at the roof rails; cargo is
  // behind the second row. Ranges are Jeep's estimates (the Recon's is the Moab,
  // the only trim with a published weight).
  const stlaLarge = { brand: "Jeep", body: "SUV", doors: 5, seats: 5, fuel: "Electric", engine: "Dual motor", layout: "Dual motor", drivetrain: "AWD", transmission: "1-speed gearbox", batteryKwh: 100.5, rangeBasis: "Maker estimate" };
  const wagoneerS = { ...stlaLarge, model: "Wagoneer S", generation: "Mk1", years: "2025", topSpeedKmh: kmh(124), lengthMm: 4886, heightMm: 1645, wheelbaseMm: 2870, weightKg: kg(5667), bootL: cuFt(30.6), rangeKm: km(294) };
  car({ ...wagoneerS, variant: "Limited", ...fromHp(500, 524), id: "jeep-wagoneer-s-2025-limited" });
  car({ ...wagoneerS, variant: "Launch Edition", ...fromHp(600, 617), id: "jeep-wagoneer-s-2025-launch" });
  car({ ...stlaLarge, model: "Recon", generation: "Mk1", years: "2026", variant: "Moab", ...fromHp(670, 620), topSpeedKmh: kmh(112), lengthMm: 4911, heightMm: 1875, wheelbaseMm: 2868, weightKg: kg(6112), bootL: cuFt(30.3), rangeKm: km(222), id: "jeep-recon-2026-moab" });

  // 2027 Chrysler Pacifica and 2026 Pacifica Plug-in Hybrid specifications.
  // Width without mirrors; cargo behind the third row. The hybrid's 30 mpg is
  // its EPA figure on petrol alone; the sheet gives no electric range.
  const pacifica = {
    brand: "Chrysler", model: "Pacifica", generation: "RU", body: "Minivan", doors: 5, seats: 7, engine: "3.6 Pentastar V6", layout: "V6",
    displacementCc: 3605, cylinders: 6, lengthMm: 5189, widthMm: 2022, wheelbaseMm: 3089, bootL: cuFt(32.3),
  };
  car({ ...pacifica, years: "2027", variant: "3.6 Pentastar V6", transmission: "9-speed automatic", ...fromHp(287, 262), drivetrain: "FWD", heightMm: 1777, weightKg: kg(4521), tankL: 72, ...epa(22, 2027), id: "chrysler-pacifica-ru-2027-36-fwd" });
  car({ ...pacifica, years: "2027", variant: "3.6 Pentastar V6", transmission: "9-speed automatic", ...fromHp(287, 262), drivetrain: "AWD", heightMm: 1796, weightKg: kg(4883), tankL: 72, ...epa(20, 2027), id: "chrysler-pacifica-ru-2027-36-awd" });
  car({ ...pacifica, years: "2026", variant: "Plug-in Hybrid", fuel: "Plug-in hybrid", engine: "3.6 Pentastar V6 plug-in hybrid", transmission: "e-CVT", ...fromHp(260), drivetrain: "FWD", heightMm: 1777, weightKg: kg(5010), tankL: 62.5, batteryKwh: 16, ...epa(30, 2026), economyBasis: "EPA combined on petrol alone, 2026 model year", id: "chrysler-pacifica-ru-2026-phev" });

  // 2026 Chrysler Voyager specifications (the lower-priced Pacifica).
  // Width without mirrors; cargo behind the third row.
  car({ brand: "Chrysler", model: "Voyager", generation: "RU", years: "2026", body: "Minivan", doors: 5, seats: 7, variant: "3.6 Pentastar V6", engine: "3.6 Pentastar V6", layout: "V6", displacementCc: 3605, cylinders: 6, transmission: "9-speed automatic", drivetrain: "FWD", ...fromHp(287, 262), lengthMm: 5176, widthMm: 2022, heightMm: 1777, wheelbaseMm: 3089, weightKg: kg(4330), tankL: 72, bootL: cuFt(32.3), ...epa(22, 2026), id: "chrysler-voyager-ru-2026-36" });

  // ---------------------------------------------------------------------- Ford
  // 2025 Ford technical specifications (fromtheroad.ford.com). Ford rates the
  // Bronco on premium fuel; those are the figures stored. Ford gives no curb
  // weight, tank or EPA figure on the Bronco sheet. Four-door rows; width is
  // with the mirrors folded.
  const bronco = {
    brand: "Ford", model: "Bronco", generation: "U725", years: "2021–", body: "SUV", doors: 4, seats: 5, drivetrain: "4WD",
    wheelbaseMm: mm(116.1),
  };
  car({ ...bronco, variant: "2.3 EcoBoost", engine: "2.3 EcoBoost I4", layout: "Inline-4 turbo", cylinders: 4, ...fromHp(300, 325), transmission: "10-speed automatic", lengthMm: mm(189.4), widthMm: mm(75.9), heightMm: mm(73.0), id: "ford-bronco-u725-23-10at" });
  car({ ...bronco, variant: "2.3 EcoBoost", engine: "2.3 EcoBoost I4", layout: "Inline-4 turbo", cylinders: 4, ...fromHp(300, 325), transmission: "7-speed manual", lengthMm: mm(189.4), widthMm: mm(75.9), heightMm: mm(73.0), id: "ford-bronco-u725-23-7mt" });
  car({ ...bronco, variant: "2.7 EcoBoost V6", engine: "2.7 EcoBoost V6", layout: "V6 twin-turbo", cylinders: 6, ...fromHp(330, 415), transmission: "10-speed automatic", lengthMm: mm(190.5), widthMm: mm(76.3), heightMm: mm(73.9), id: "ford-bronco-u725-27" });
  car({ ...bronco, variant: "Raptor", engine: "3.0 EcoBoost V6", layout: "V6 twin-turbo", cylinders: 6, ...fromHp(418, 440), transmission: "10-speed automatic", lengthMm: mm(191.0), heightMm: mm(77.8), id: "ford-bronco-u725-raptor" });

  // 2025 F-150 Lightning technical specifications (SuperCrew, preproduction
  // dimensions, usable battery energy). Ford's sheet gives EPA range only
  // for the standard pack without naming the extended-pack trims clearly.
  const lightning = {
    brand: "Ford", model: "F-150 Lightning", generation: "Gen 14", years: "2022–", body: "Pickup", doors: 4, seats: 5, fuel: "Electric",
    engine: "Dual motor", layout: "Dual motor", drivetrain: "4WD", transmission: "1-speed gearbox",
    lengthMm: mm(232.7), widthMm: mm(80.0), heightMm: mm(78.5), wheelbaseMm: mm(145.5), batteryBasis: "Usable battery energy",
  };
  car({ ...lightning, variant: "Standard Range", ...fromHp(452, 775), batteryKwh: 98, rangeKm: km(240), rangeBasis: "EPA", id: "ford-f150-lightning-sr" });
  car({ ...lightning, variant: "Extended Range", ...fromHp(580, 775), batteryKwh: 131, id: "ford-f150-lightning-er" });

  // 2025 Ford Expedition technical specs. Standard wheelbase; body width.
  const expedition = {
    brand: "Ford", model: "Expedition", generation: "Gen 5", years: "2025–", body: "SUV", doors: 5, engine: "3.5 EcoBoost V6", layout: "V6 twin-turbo",
    cylinders: 6, transmission: "10-speed automatic", lengthMm: mm(209.9), widthMm: mm(80), heightMm: mm(78.1), wheelbaseMm: mm(122.5), tankL: litres(23.2),
  };
  car({ ...expedition, variant: "3.5 EcoBoost", ...fromHp(400, 480), drivetrain: "RWD", weightKg: kg(5404), id: "ford-expedition-gen5-35-rwd" });
  car({ ...expedition, variant: "3.5 EcoBoost", ...fromHp(400, 480), drivetrain: "4WD", weightKg: kg(5668), id: "ford-expedition-gen5-35-4wd" });
  car({ ...expedition, variant: "3.5 EcoBoost HO", ...fromHp(440, 510), drivetrain: "4WD", id: "ford-expedition-gen5-35-ho" });

  // 2025 Bronco Sport technical specifications. Ford rates both engines on
  // premium fuel; base-trim weights and the sheet gives no EPA figure.
  const broncoSport = {
    brand: "Ford", model: "Bronco Sport", generation: "CX430", years: "2021–", body: "SUV", doors: 5, seats: 5, drivetrain: "4WD",
    transmission: "8-speed automatic", widthMm: mm(74.3), wheelbaseMm: mm(105.1), tankL: litres(15.7),
  };
  car({ ...broncoSport, variant: "1.5 EcoBoost", engine: "1.5 EcoBoost I3", layout: "Inline-3 turbo", displacementCc: 1497, cylinders: 3, ...fromHp(180, 200), weightKg: kg(3458), lengthMm: mm(173.1), heightMm: mm(70.4), bootL: cuFt(32.5), id: "ford-bronco-sport-cx430-15" });
  car({ ...broncoSport, variant: "2.0 EcoBoost", engine: "2.0 EcoBoost I4", layout: "Inline-4 turbo", displacementCc: 1995, cylinders: 4, ...fromHp(250, 280), weightKg: kg(3809), lengthMm: mm(173.4), heightMm: mm(71.5), bootL: cuFt(29.4), id: "ford-bronco-sport-cx430-20" });

  // -------------------------------------------------------------------- Toyota
  // Toyota US eBrochures (toyota.com): 2025 Tundra and Sequoia, 2024 4Runner,
  // Tacoma, Grand Highlander and Sienna. The 2025 brochures for the last four
  // were not published at the same address.
  // Tundra: CrewMax with the 5.5 ft bed; SR5 weights for the i-FORCE, Limited for the i-FORCE MAX.
  const tundra = {
    brand: "Toyota", model: "Tundra", generation: "XK70", years: "2022–", body: "Pickup", doors: 4, seats: 5, engine: "3.4 twin-turbo V6",
    layout: "V6 twin-turbo", displacementCc: 3445, cylinders: 6, transmission: "10-speed automatic",
    lengthMm: mm(233.6), widthMm: mm(80.2), heightMm: mm(78.0), wheelbaseMm: mm(145.7),
  };
  car({ ...tundra, variant: "i-FORCE", ...fromHp(389, 479), drivetrain: "RWD", weightKg: kg(5160), tankL: litres(22.5), ...epa(20, 2025), id: "toyota-tundra-xk70-iforce-rwd" });
  car({ ...tundra, variant: "i-FORCE", ...fromHp(389, 479), drivetrain: "4WD", weightKg: kg(5390), tankL: litres(22.5), ...epa(19, 2025), id: "toyota-tundra-xk70-iforce-4wd" });
  car({ ...tundra, variant: "i-FORCE MAX", engine: "3.4 twin-turbo V6 hybrid", fuel: "Hybrid", ...fromHp(437, 583), drivetrain: "RWD", weightKg: kg(5710), tankL: litres(32.2), ...epa(22, 2025), id: "toyota-tundra-xk70-iforce-max-rwd" });
  car({ ...tundra, variant: "i-FORCE MAX", engine: "3.4 twin-turbo V6 hybrid", fuel: "Hybrid", ...fromHp(437, 583), drivetrain: "4WD", weightKg: kg(6010), tankL: litres(32.2), ...epa(21, 2025), id: "toyota-tundra-xk70-iforce-max-4wd" });

  // Sequoia: hybrid only. SR5 weights; the brochure gives no length or wheelbase.
  const sequoia = {
    brand: "Toyota", model: "Sequoia", generation: "XK80", years: "2023–", variant: "i-FORCE MAX", body: "SUV", doors: 5, seats: 8,
    engine: "3.4 twin-turbo V6 hybrid", layout: "V6 twin-turbo", displacementCc: 3445, cylinders: 6, fuel: "Hybrid", ...fromHp(437, 583),
    transmission: "10-speed automatic", widthMm: mm(79.8), tankL: litres(22.5),
  };
  car({ ...sequoia, drivetrain: "RWD", weightKg: kg(5620), heightMm: mm(74.5), ...epa(22, 2025), id: "toyota-sequoia-xk80-rwd" });
  car({ ...sequoia, drivetrain: "4WD", weightKg: kg(6030), heightMm: mm(74.2), ...epa(20, 2025), id: "toyota-sequoia-xk80-4wd" });

  // 4Runner, final year of the fifth generation. SR5 (RWD) and TRD Off-Road (4WD) weights.
  const fourRunner = {
    brand: "Toyota", model: "4Runner", generation: "N280", years: "2010–2024", variant: "4.0 V6", body: "SUV", doors: 5, seats: 5,
    engine: "4.0 V6", layout: "V6", cylinders: 6, ...fromHp(270, 278), transmission: "5-speed automatic",
    lengthMm: mm(190.2), widthMm: mm(75.8), heightMm: mm(71.5), wheelbaseMm: mm(109.8), tankL: litres(23), bootL: cuFt(47.2), ...epa(17, 2024),
  };
  car({ ...fourRunner, drivetrain: "RWD", weightKg: kg(4400), id: "toyota-4runner-n280-40-rwd" });
  car({ ...fourRunner, drivetrain: "4WD", weightKg: kg(4750), lengthMm: mm(191.3), id: "toyota-4runner-n280-40-4wd" });

  // Tacoma, fourth generation. Double Cab with the 5 ft bed. The brochure's
  // weight and economy tables do not say clearly which trim each figure is.
  const tacoma = {
    brand: "Toyota", model: "Tacoma", generation: "2024–", years: "2024–", body: "Pickup", doors: 4, seats: 5, engine: "2.4 turbo I4",
    layout: "Inline-4 turbo", cylinders: 4, lengthMm: mm(213), widthMm: mm(76.9), wheelbaseMm: mm(131.9),
  };
  car({ ...tacoma, variant: "i-FORCE 228 hp", ...fromHp(228, 243), drivetrain: "RWD", transmission: "8-speed automatic", ...epa(23, 2024), id: "toyota-tacoma-2024-iforce-228" });
  car({ ...tacoma, variant: "i-FORCE", ...fromHp(278, 317), transmission: "8-speed automatic", id: "toyota-tacoma-2024-iforce-8at" });
  car({ ...tacoma, variant: "i-FORCE", ...fromHp(270, 310), drivetrain: "4WD", transmission: "6-speed manual", id: "toyota-tacoma-2024-iforce-6mt" });
  car({ ...tacoma, variant: "i-FORCE MAX", engine: "2.4 turbo I4 hybrid", fuel: "Hybrid", ...fromHp(326, 465), drivetrain: "4WD", transmission: "8-speed automatic", widthMm: mm(77.9), id: "toyota-tacoma-2024-iforce-max" });

  // Grand Highlander. Weights are not tied to a powertrain in the brochure.
  const grandHighlander = {
    brand: "Toyota", model: "Grand Highlander", generation: "Gen 1", years: "2024–", body: "SUV", doors: 5, seats: 7,
    lengthMm: mm(201.4), widthMm: mm(78.3), heightMm: mm(70.1), wheelbaseMm: mm(116.1),
  };
  car({ ...grandHighlander, variant: "2.4 Turbo", engine: "2.4 turbo I4", layout: "Inline-4 turbo", cylinders: 4, ...fromHp(265, 310), drivetrain: "FWD", transmission: "8-speed automatic", tankL: litres(17.83), ...epa(24, 2024), id: "toyota-grand-highlander-24t-fwd" });
  car({ ...grandHighlander, variant: "Hybrid MAX", engine: "2.4 turbo I4 hybrid", layout: "Inline-4 turbo", cylinders: 4, fuel: "Hybrid", ...fromHp(362, 400), drivetrain: "AWD", transmission: "6-speed automatic", tankL: litres(17.17), ...epa(27, 2024), id: "toyota-grand-highlander-hybrid-max" });

  // Sienna, hybrid only. LE FWD weight; height without roof rails.
  car({ brand: "Toyota", model: "Sienna", generation: "Gen 4", years: "2021–", variant: "2.5 Hybrid", body: "Minivan", doors: 4, seats: 8, engine: "2.5 hybrid I4", layout: "Inline-4", cylinders: 4, fuel: "Hybrid", powerKw: Math.round(245 * 0.745699872), powerPs: Math.round(245 * 1.0138696654), drivetrain: "FWD", transmission: "e-CVT", weightKg: kg(4610), lengthMm: mm(203.7), widthMm: mm(78.5), heightMm: mm(68.5), wheelbaseMm: mm(120.5), tankL: litres(18), bootL: cuFt(33.5), ...epa(36, 2024), id: "toyota-sienna-gen4-hybrid" });

  // Camry, ninth generation: hybrid only. 2025 eBrochure; LE and SE weights,
  // trunk with the rear seats up. Toyota gives no combined torque.
  const camry = {
    brand: "Toyota", model: "Camry", generation: "XV80", years: "2025–", body: "Sedan", doors: 4, seats: 5, engine: "2.5 hybrid I4",
    layout: "Inline-4", displacementCc: 2487, cylinders: 4, fuel: "Hybrid", transmission: "e-CVT",
    lengthMm: mm(193.5), widthMm: mm(72.4), heightMm: mm(56.9), wheelbaseMm: mm(111.2), tankL: litres(13), bootL: cuFt(15.1),
  };
  car({ ...camry, variant: "LE Hybrid", ...fromHp(225), drivetrain: "FWD", weightKg: kg(3450), ...epa(51, 2025), id: "toyota-camry-xv80-le-fwd" });
  car({ ...camry, variant: "LE Hybrid", ...fromHp(232), drivetrain: "AWD", weightKg: kg(3594), ...epa(50, 2025), id: "toyota-camry-xv80-le-awd" });
  car({ ...camry, variant: "SE Hybrid", ...fromHp(225), drivetrain: "FWD", weightKg: kg(3494), ...epa(47, 2025), id: "toyota-camry-xv80-se-fwd" });
  car({ ...camry, variant: "SE Hybrid", ...fromHp(232), drivetrain: "AWD", weightKg: kg(3627), ...epa(46, 2025), id: "toyota-camry-xv80-se-awd" });

  // Corolla, 2025 eBrochure. LE and Hybrid LE (FWD) rows; trunk volume.
  const corolla = {
    brand: "Toyota", model: "Corolla", generation: "E210", years: "2025", body: "Sedan", doors: 4, seats: 5, drivetrain: "FWD",
    lengthMm: mm(182.3), widthMm: mm(70.1), heightMm: mm(56.5), wheelbaseMm: mm(106.3), bootL: cuFt(13.1),
  };
  car({ ...corolla, variant: "2.0 LE", engine: "2.0 I4", layout: "Inline-4", cylinders: 4, ...fromHp(169), transmission: "CVT", weightKg: kg(2955), tankL: litres(13.2), ...epa(35, 2025), id: "toyota-corolla-e210-2025-20-le" });
  car({ ...corolla, variant: "Hybrid LE", engine: "1.8 hybrid I4", layout: "Inline-4", cylinders: 4, fuel: "Hybrid", ...fromHp(138), transmission: "e-CVT", weightKg: kg(2850), tankL: litres(11.3), ...epa(50, 2025), id: "toyota-corolla-e210-2025-hybrid-le" });

  // Prius, fifth generation, 2024 eBrochure. LE weights; cargo with seats up.
  const prius = {
    brand: "Toyota", model: "Prius", generation: "XW60", years: "2023–", variant: "2.0 Hybrid LE", body: "Liftback", doors: 5, seats: 5,
    engine: "2.0 hybrid I4", layout: "Inline-4", cylinders: 4, fuel: "Hybrid", transmission: "e-CVT",
    lengthMm: mm(181.1), widthMm: mm(70.2), heightMm: mm(55.9), wheelbaseMm: mm(108.3), bootL: cuFt(23.8),
  };
  car({ ...prius, ...fromHp(196), drivetrain: "FWD", weightKg: kg(3097), tankL: litres(11.3), ...epa(57, 2024), id: "toyota-prius-xw60-us-le-fwd" });
  car({ ...prius, ...fromHp(194), drivetrain: "AWD", weightKg: kg(3230), tankL: litres(10.5), ...epa(54, 2024), id: "toyota-prius-xw60-us-le-awd" });

  // Corolla Cross, 2024 eBrochure. LE FWD and Hybrid S weights. The brochure
  // gives no wheelbase.
  const corollaCross = {
    brand: "Toyota", model: "Corolla Cross", generation: "XG10", years: "2022–", body: "SUV", doors: 5, seats: 5,
    layout: "Inline-4", cylinders: 4, lengthMm: mm(175.6), widthMm: mm(71.9), heightMm: mm(64.8),
  };
  car({ ...corollaCross, variant: "2.0 LE", engine: "2.0 I4", ...fromHp(169, 151), drivetrain: "FWD", transmission: "CVT", weightKg: kg(3125), tankL: litres(12.4), bootL: cuFt(24), ...epa(32, 2024), id: "toyota-corolla-cross-xg10-20-fwd" });
  car({ ...corollaCross, variant: "2.0 Hybrid", engine: "2.0 hybrid I4", fuel: "Hybrid", ...fromHp(196), drivetrain: "AWD", transmission: "e-CVT", weightKg: kg(3340), tankL: litres(10.6), bootL: cuFt(21.5), ...epa(42, 2024), id: "toyota-corolla-cross-xg10-hybrid" });

  // RAV4, fifth generation, 2024 eBrochure. LE, Adventure, Hybrid LE and
  // Prime SE rows; cargo behind the rear seats. The Prime's 94 MPGe is
  // combined electricity and petrol, so no economy figure is stored for it.
  const rav4 = {
    brand: "Toyota", model: "RAV4", generation: "XA50", years: "2019–2025", body: "SUV", doors: 5, seats: 5, layout: "Inline-4", cylinders: 4,
    lengthMm: mm(180.9), widthMm: mm(73.0), heightMm: mm(67.0), wheelbaseMm: mm(105.9), tankL: litres(14.5), bootL: cuFt(37.6),
  };
  car({ ...rav4, variant: "2.5 LE", engine: "2.5 Dynamic Force I4", displacementCc: 2487, ...fromHp(203, 184), drivetrain: "FWD", transmission: "8-speed automatic", weightKg: kg(3370), ...epa(30, 2024), id: "toyota-rav4-xa50-us-25-le" });
  car({ ...rav4, variant: "2.5 Adventure", engine: "2.5 Dynamic Force I4", displacementCc: 2487, ...fromHp(203, 184), drivetrain: "AWD", transmission: "8-speed automatic", weightKg: kg(3615), lengthMm: mm(181.5), widthMm: mm(73.4), heightMm: mm(68.6), ...epa(28, 2024), id: "toyota-rav4-xa50-us-25-adventure" });
  car({ ...rav4, variant: "Hybrid LE", engine: "2.5 hybrid I4", displacementCc: 2487, fuel: "Hybrid", ...fromHp(219), drivetrain: "AWD", transmission: "e-CVT", weightKg: kg(3690), ...epa(39, 2024), id: "toyota-rav4-xa50-us-hybrid-le" });
  car({ ...rav4, variant: "Prime SE", engine: "2.5 plug-in hybrid I4", displacementCc: 2487, fuel: "Plug-in hybrid", ...fromHp(302), drivetrain: "AWD", transmission: "e-CVT", weightKg: kg(4235), bootL: cuFt(33.5), id: "toyota-rav4-xa50-us-prime-se" });

  // Highlander, fourth generation, 2024 eBrochure. LE and Hybrid LE (FWD)
  // weights; cargo behind the third row.
  const highlander = {
    brand: "Toyota", model: "Highlander", generation: "XU70", years: "2020–", body: "SUV", doors: 5, seats: 8, drivetrain: "FWD",
    layout: "Inline-4", cylinders: 4, lengthMm: mm(194.9), widthMm: mm(76.0), heightMm: mm(68.1), wheelbaseMm: mm(112.2), bootL: cuFt(16.0),
  };
  car({ ...highlander, variant: "2.4 Turbo LE", engine: "2.4 turbo I4", layout: "Inline-4 turbo", ...fromHp(265, 310), transmission: "8-speed automatic", weightKg: kg(4155), tankL: litres(17.9), ...epa(25, 2024), id: "toyota-highlander-xu70-24t-le" });
  car({ ...highlander, variant: "Hybrid LE", engine: "2.5 hybrid I4", displacementCc: 2487, fuel: "Hybrid", ...fromHp(243), transmission: "e-CVT", weightKg: kg(4330), tankL: litres(17.1), ...epa(36, 2024), id: "toyota-highlander-xu70-hybrid-le" });

  // ------------------------------------------------------------------------ GM
  // GM newsroom (news.gm.com) specification sections and media.gm.com fact
  // sheets. GM quotes dry weight for the Corvettes, so no weight is stored.
  const corvette = {
    brand: "Chevrolet", model: "Corvette", generation: "C8", body: "Coupe", doors: 2, seats: 2, cylinders: 8, transmission: "8-speed DCT",
    widthMm: 2025, heightMm: 1234, wheelbaseMm: 2723, tankL: 70,
  };
  // 2024 Corvette Z06 fact sheet.
  car({ ...corvette, years: "2023–", variant: "Z06", engine: "5.5 LT6 V8", layout: "V8", ...fromHp(670, 460), drivetrain: "RWD", id: "chevrolet-corvette-c8-z06" });
  // 2024 Corvette E-Ray release: 495 hp V8 plus a 160 hp front motor, 655 hp combined.
  car({ ...corvette, years: "2024–", variant: "E-Ray", engine: "6.2 LT2 V8 hybrid", layout: "V8 + front electric motor", fuel: "Hybrid", powerKw: Math.round(655 * 0.745699872), powerPs: Math.round(655 * 1.0138696654), drivetrain: "AWD", lengthMm: 4699, heightMm: 1235, wheelbaseMm: 2722, bootL: 355, id: "chevrolet-corvette-c8-e-ray" });
  // 2025 Corvette ZR1 release.
  car({ ...corvette, years: "2025–", variant: "ZR1", engine: "5.5 LT7 twin-turbo V8", layout: "V8 twin-turbo", ...fromHp(1064, 828), drivetrain: "RWD", lengthMm: 4722, bootL: 258, id: "chevrolet-corvette-c8-zr1" });

  // 2025 Tahoe & Suburban preliminary specifications: outputs, weights and tanks.
  const t1 = { brand: "Chevrolet", generation: "T1XX", years: "2025–", body: "SUV", doors: 5, transmission: "10-speed automatic" };
  const t1Engines = [
    { key: "53", variant: "5.3 V8", engine: "5.3 V8", layout: "V8", cylinders: 8, ...fromHp(355, 383) },
    { key: "62", variant: "6.2 V8", engine: "6.2 V8", layout: "V8", cylinders: 8, ...fromHp(420, 460) },
    { key: "30d", variant: "3.0 Duramax", engine: "3.0 Duramax I6 turbo-diesel", layout: "Inline-6 turbo", cylinders: 6, fuel: "Diesel", ...fromHp(305, 495) },
  ];
  const t1Weights = {
    Tahoe: { 53: [5509, 5705], 62: [5681, 5877], "30d": [5686, 5882] },
    Suburban: { 53: [5680, 5873], 62: [5858, 6051], "30d": [5859, 6053] },
  };
  for (const model of ["Tahoe", "Suburban"]) {
    for (const { key, ...engine } of t1Engines) {
      ["RWD", "4WD"].forEach((drivetrain, i) => {
        car({ ...t1, model, ...engine, drivetrain, weightKg: kg(t1Weights[model][key][i]), tankL: model === "Tahoe" ? 91 : 106, id: `chevrolet-${model.toLowerCase()}-t1xx-2025-${key}-${drivetrain.toLowerCase()}` });
      });
    }
  }

  // 2025 Silverado EV release: LT with the Extended Range pack, Wide Open Watts output.
  car({ brand: "Chevrolet", model: "Silverado EV", generation: "Gen 1", years: "2024–", variant: "LT Extended Range", body: "Pickup", doors: 4, seats: 5, fuel: "Electric", engine: "Dual motor", layout: "Dual motor", drivetrain: "AWD", transmission: "1-speed gearbox", ...fromHp(645, 765), rangeKm: km(408), rangeBasis: "EPA", id: "chevrolet-silverado-ev-lt-er" });

  // 2025 Escalade and Escalade-V specifications: standard wheelbase; GM gives
  // width only with the mirrors folded, so width is blank.
  const escalade = {
    brand: "Cadillac", model: "Escalade", generation: "Gen 5", years: "2021–", body: "SUV", doors: 5, cylinders: 8, transmission: "10-speed automatic",
    lengthMm: 5383, heightMm: 1938, wheelbaseMm: 3071, tankL: 91, bootL: 722,
  };
  car({ ...escalade, variant: "6.2 V8", engine: "6.2 V8", layout: "V8", ...fromHp(420, 460), drivetrain: "RWD", weightKg: 2634, id: "cadillac-escalade-gen5-62-rwd" });
  car({ ...escalade, variant: "6.2 V8", engine: "6.2 V8", layout: "V8", ...fromHp(420, 460), drivetrain: "4WD", weightKg: 2728, id: "cadillac-escalade-gen5-62-4wd" });
  car({ ...escalade, variant: "Escalade-V", engine: "6.2 supercharged V8", layout: "V8 supercharged", ...fromHp(682, 653), drivetrain: "4WD", weightKg: 2885, lengthMm: 5410, id: "cadillac-escalade-gen5-v" });

  // ------------------------------------------------------------- Rivian / Lucid
  // Rivian R1T and R1S pages (rivian.com, 2027 model year figures). The
  // Premium's range depends on the battery chosen, so only the tri- and
  // quad-motor ranges are stored. Width is with the mirrors folded.
  const r1 = { brand: "Rivian", generation: "Gen 2", years: "2025–", fuel: "Electric", drivetrain: "AWD", transmission: "1-speed gearbox", widthMm: mm(82.0), rangeBasis: "EPA" };
  const r1Models = {
    R1T: { model: "R1T", body: "Pickup", doors: 4, seats: 5, lengthMm: mm(217.1), heightMm: mm(78.2), wheelbaseMm: mm(135.8) },
    R1S: { model: "R1S", body: "SUV", doors: 5, seats: 7, lengthMm: mm(200.8), heightMm: mm(77.3), wheelbaseMm: mm(121.1) },
  };
  for (const [name, body] of Object.entries(r1Models)) {
    const slug = name.toLowerCase();
    car({ ...r1, ...body, variant: "Dual-Motor", engine: "Dual motor", layout: "Dual motor", ...fromHp(533, 610), id: `rivian-${slug}-gen2-dual` });
    car({ ...r1, ...body, variant: "Tri-Motor", engine: "Tri motor", layout: "Three motors", ...fromHp(850, 1103), rangeKm: km(371), id: `rivian-${slug}-gen2-tri` });
    car({ ...r1, ...body, variant: "Quad-Motor", engine: "Quad motor", layout: "Four motors", ...fromHp(1025, 1198), rangeKm: km(374), id: `rivian-${slug}-gen2-quad` });
  }

  // Lucid Air page (lucidmotors.com, 2027 model year). EPA ranges on 19 in.
  // wheels (standard wheel covers for Sapphire). Lucid publishes peak power only.
  const air = {
    brand: "Lucid", model: "Air", generation: "Gen 1", years: "2021–", body: "Sedan", doors: 4, seats: 5, fuel: "Electric", transmission: "1-speed gearbox",
    lengthMm: mm(195.9), heightMm: mm(55.4), wheelbaseMm: mm(116.5), rangeBasis: "EPA",
  };
  const hpOnly = (hp) => ({ powerKw: Math.round(hp * 0.745699872), powerPs: Math.round(hp * 1.0138696654) });
  car({ ...air, variant: "Pure", engine: "Electric motor", layout: "Single motor", ...hpOnly(430), rangeKm: km(420), id: "lucid-air-pure" });
  car({ ...air, variant: "Touring", engine: "Dual motor", layout: "Dual motor", drivetrain: "AWD", ...hpOnly(620), rangeKm: km(431), id: "lucid-air-touring" });
  car({ ...air, variant: "Grand Touring", engine: "Dual motor", layout: "Dual motor", drivetrain: "AWD", ...hpOnly(819), rangeKm: km(512), id: "lucid-air-grand-touring" });
  car({ ...air, variant: "Sapphire", engine: "Three motors", layout: "Three motors", drivetrain: "AWD", ...hpOnly(1234), rangeKm: km(427), id: "lucid-air-sapphire" });

  // ------------------------------------------------------------- Honda / Acura
  // Honda and Acura 2025 "Specifications & Features" releases. Weights are the
  // lightest trim with that drive.
  const pilot = {
    brand: "Honda", model: "Pilot", generation: "Gen 4", years: "2023–", body: "SUV", doors: 5, seats: 8, engine: "3.5 V6", layout: "V6",
    displacementCc: 3471, cylinders: 6, ...fromHp(285, 262), transmission: "10-speed automatic",
    lengthMm: mm(199.9), widthMm: mm(78.5), heightMm: mm(71.0), wheelbaseMm: mm(113.8), tankL: litres(18.5), bootL: cuFt(18.6),
  };
  car({ ...pilot, variant: "3.5 V6", drivetrain: "FWD", weightKg: kg(4313), ...epa(22, 2025), id: "honda-pilot-gen4-35-fwd" });
  car({ ...pilot, variant: "3.5 V6", drivetrain: "AWD", weightKg: kg(4488), ...epa(21, 2025), id: "honda-pilot-gen4-35-awd" });

  car({ brand: "Honda", model: "Odyssey", generation: "Gen 5", years: "2018–", variant: "3.5 V6", body: "Minivan", doors: 4, seats: 8, engine: "3.5 V6", layout: "V6", displacementCc: 3471, cylinders: 6, ...fromHp(280, 262), drivetrain: "FWD", transmission: "10-speed automatic", weightKg: kg(4526), lengthMm: mm(205.2), widthMm: mm(78.5), heightMm: mm(69.6), wheelbaseMm: mm(118.1), tankL: litres(19.5), bootL: cuFt(32.8), ...epa(22, 2025), id: "honda-odyssey-gen5-35" });

  car({ brand: "Honda", model: "Ridgeline", generation: "Gen 2", years: "2017–", variant: "3.5 V6", body: "Pickup", doors: 4, seats: 5, engine: "3.5 V6", layout: "V6", displacementCc: 3471, cylinders: 6, ...fromHp(280, 262), drivetrain: "AWD", transmission: "9-speed automatic", weightKg: kg(4420), lengthMm: mm(210.2), widthMm: mm(78.6), heightMm: mm(70.8), wheelbaseMm: mm(125.2), tankL: litres(19.5), ...epa(21, 2025), id: "honda-ridgeline-gen2-35" });

  car({ brand: "Honda", model: "Passport", generation: "Gen 2", years: "2019–2025", variant: "3.5 V6", body: "SUV", doors: 5, seats: 5, engine: "3.5 V6", layout: "V6", displacementCc: 3471, cylinders: 6, ...fromHp(280, 262), drivetrain: "AWD", transmission: "9-speed automatic", weightKg: kg(4236), lengthMm: mm(189.1), widthMm: mm(78.6), heightMm: mm(72.2), wheelbaseMm: mm(110.9), tankL: litres(19.5), bootL: cuFt(41.2), ...epa(21, 2025), id: "honda-passport-gen2-35" });

  const mdx = {
    brand: "Acura", model: "MDX", generation: "Gen 4", years: "2022–", body: "SUV", doors: 5, seats: 7, transmission: "10-speed automatic",
    lengthMm: mm(198.4), widthMm: mm(78.7), heightMm: mm(67.9), wheelbaseMm: mm(113.8), tankL: litres(18.5), bootL: cuFt(16.3),
  };
  car({ ...mdx, variant: "3.5 V6", engine: "3.5 V6", layout: "V6", cylinders: 6, ...fromHp(290, 267), drivetrain: "FWD", weightKg: kg(4268), ...epa(22, 2025), id: "acura-mdx-gen4-35-fwd" });
  car({ ...mdx, variant: "3.5 V6 SH-AWD", engine: "3.5 V6", layout: "V6", cylinders: 6, ...fromHp(290, 267), drivetrain: "AWD", weightKg: kg(4510), ...epa(21, 2025), id: "acura-mdx-gen4-35-awd" });
  car({ ...mdx, variant: "Type S", engine: "3.0 turbo V6", layout: "V6 turbo", cylinders: 6, ...fromHp(355, 354), drivetrain: "AWD", weightKg: kg(4776), ...epa(19, 2025), id: "acura-mdx-gen4-type-s" });

  const integra = {
    brand: "Acura", model: "Integra", generation: "DE4", years: "2023–", body: "Liftback", doors: 5, seats: 5, drivetrain: "FWD",
    lengthMm: mm(185.8), widthMm: mm(72.0), heightMm: mm(55.5), wheelbaseMm: mm(107.7), tankL: litres(12.4), bootL: cuFt(24.3),
  };
  car({ ...integra, variant: "1.5 Turbo", engine: "1.5 turbo I4", layout: "Inline-4 turbo", cylinders: 4, ...fromHp(200, 192), transmission: "CVT", weightKg: kg(3084), ...epa(33, 2025), id: "acura-integra-de4-15t-cvt" });
  car({ ...integra, variant: "1.5 Turbo", engine: "1.5 turbo I4", layout: "Inline-4 turbo", cylinders: 4, ...fromHp(200, 192), transmission: "6-speed manual", weightKg: kg(3073), ...epa(30, 2025), id: "acura-integra-de4-15t-6mt" });
  car({ ...integra, variant: "Type S", engine: "2.0 turbo I4", layout: "Inline-4 turbo", cylinders: 4, ...fromHp(320, 310), transmission: "6-speed manual", weightKg: kg(3219), lengthMm: mm(186.0), widthMm: mm(74.8), heightMm: mm(55.4), ...epa(23, 2025), id: "acura-integra-de4-type-s" });

  // Honda and Acura 2026–2027 "Specifications & Features" releases. Weights are
  // the lightest trim with that drive; hybrids store the total system output,
  // so their torque stays blank. Electric MPGe is turned into kWh/100 km at
  // 33.705 kWh per gallon, as the EPA does.
  const mpge = (value) => Math.round((3370.5 / value / 1.609344) * 10) / 10;
  const crv = {
    brand: "Honda", model: "CR-V", generation: "Gen 6", years: "2027", body: "SUV", doors: 5, seats: 5,
    lengthMm: mm(184.8), widthMm: mm(73.5), wheelbaseMm: mm(106.3), tankL: litres(14),
  };
  const crvTurbo = { variant: "1.5 Turbo", engine: "1.5 turbo I4", layout: "Inline-4 turbo", displacementCc: 1498, cylinders: 4, ...fromHp(190, 179), transmission: "CVT", bootL: cuFt(39.3) };
  const crvHybrid = { variant: "2.0 Hybrid", fuel: "Hybrid", engine: "2.0 Atkinson I4 two-motor hybrid", layout: "Inline-4", displacementCc: 1993, cylinders: 4, ...fromHp(204), transmission: "e-CVT", bootL: cuFt(36.3) };
  car({ ...crv, ...crvTurbo, drivetrain: "FWD", heightMm: mm(66.2), weightKg: kg(3472), ...epa(30, 2027), id: "honda-cr-v-gen6-2027-15t-fwd" });
  car({ ...crv, ...crvTurbo, drivetrain: "AWD", heightMm: mm(66.5), weightKg: kg(3591), ...epa(29, 2027), id: "honda-cr-v-gen6-2027-15t-awd" });
  car({ ...crv, ...crvHybrid, drivetrain: "FWD", heightMm: mm(66.2), weightKg: kg(3752), ...epa(40, 2027), id: "honda-cr-v-gen6-2027-hybrid-fwd" });
  car({ ...crv, ...crvHybrid, drivetrain: "AWD", heightMm: mm(66.5), weightKg: kg(3869), ...epa(37, 2027), id: "honda-cr-v-gen6-2027-hybrid-awd" });
  car({ ...crv, ...crvHybrid, variant: "2.0 Hybrid TrailSport", drivetrain: "AWD", heightMm: mm(66.5), weightKg: kg(3900), ...epa(35, 2027), id: "honda-cr-v-gen6-2027-hybrid-trailsport" });

  // The US HR-V (2023–), a different car from the European e:HEV.
  const hrv = {
    brand: "Honda", model: "HR-V", generation: "Gen 3 (US)", years: "2027", body: "SUV", doors: 5, seats: 5, variant: "2.0 i-VTEC",
    engine: "2.0 I4", layout: "Inline-4", displacementCc: 1996, cylinders: 4, ...fromHp(158, 138), transmission: "CVT",
    lengthMm: mm(179.8), widthMm: mm(72.4), heightMm: mm(63.4), wheelbaseMm: mm(104.5), tankL: litres(14), bootL: cuFt(24.4),
  };
  car({ ...hrv, drivetrain: "FWD", weightKg: kg(3159), ...epa(28, 2027), id: "honda-hr-v-us-2027-20-fwd" });
  car({ ...hrv, drivetrain: "AWD", weightKg: kg(3276), ...epa(27, 2027), id: "honda-hr-v-us-2027-20-awd" });

  const accord = {
    brand: "Honda", model: "Accord", generation: "Gen 11", years: "2027", body: "Sedan", doors: 4, seats: 5, drivetrain: "FWD",
    lengthMm: mm(195.7), widthMm: mm(73.3), heightMm: mm(57.1), wheelbaseMm: mm(111.4), bootL: cuFt(16.7),
  };
  car({ ...accord, variant: "1.5 Turbo", engine: "1.5 turbo I4", layout: "Inline-4 turbo", displacementCc: 1498, cylinders: 4, ...fromHp(192, 192), transmission: "CVT", weightKg: kg(3239), tankL: litres(14.8), ...epa(32, 2027), id: "honda-accord-gen11-2027-15t" });
  const accordHybrid = { fuel: "Hybrid", engine: "2.0 Atkinson I4 two-motor hybrid", layout: "Inline-4", displacementCc: 1993, cylinders: 4, ...fromHp(204), transmission: "e-CVT", tankL: litres(12.8) };
  car({ ...accord, ...accordHybrid, variant: "2.0 Hybrid", weightKg: kg(3468), ...epa(48, 2027), id: "honda-accord-gen11-2027-hybrid" });
  car({ ...accord, ...accordHybrid, variant: "2.0 Hybrid Sport", weightKg: kg(3477), ...epa(44, 2027), id: "honda-accord-gen11-2027-hybrid-sport" });

  // 2026 Honda Prologue: electric, built with GM. EPA ranges; 85 kWh battery.
  const prologue = {
    brand: "Honda", model: "Prologue", generation: "Gen 1", years: "2026", body: "SUV", doors: 5, seats: 5, fuel: "Electric",
    transmission: "1-speed gearbox", batteryKwh: 85, rangeBasis: "EPA", lengthMm: mm(192.0), widthMm: mm(78.3), wheelbaseMm: mm(121.8),
  };
  car({ ...prologue, variant: "Single Motor", engine: "Single motor", layout: "Single motor", drivetrain: "FWD", ...fromHp(220, 243), heightMm: mm(64.7), weightKg: kg(4932), rangeKm: km(308), energyKwh100: mpge(104), id: "honda-prologue-2026-fwd" });
  car({ ...prologue, variant: "Dual Motor", engine: "Dual motor", layout: "Dual motor", drivetrain: "AWD", ...fromHp(300, 355), heightMm: mm(65.2), weightKg: kg(5086), rangeKm: km(294), energyKwh100: mpge(99), id: "honda-prologue-2026-awd" });

  // 2026 Acura RDX: SH-AWD on every trim.
  car({ brand: "Acura", model: "RDX", generation: "Gen 3", years: "2026", variant: "2.0 Turbo SH-AWD", body: "SUV", doors: 5, seats: 5, engine: "2.0 turbo I4", layout: "Inline-4 turbo", cylinders: 4, ...fromHp(272, 280), transmission: "10-speed automatic", drivetrain: "AWD", lengthMm: mm(187.4), widthMm: mm(74.8), heightMm: mm(65.7), wheelbaseMm: mm(108.3), weightKg: kg(4014), tankL: litres(17.1), bootL: cuFt(29.5), ...epa(23, 2026), id: "acura-rdx-gen3-2026-20t" });

  // 2027 Acura ADX: compact crossover on the HR-V's platform.
  const adx = {
    brand: "Acura", model: "ADX", generation: "Gen 1", years: "2027", body: "SUV", doors: 5, seats: 5, variant: "1.5 Turbo",
    engine: "1.5 turbo I4", layout: "Inline-4 turbo", cylinders: 4, ...fromHp(190, 179), transmission: "CVT",
    lengthMm: mm(185.8), widthMm: mm(72.5), heightMm: mm(63.8), wheelbaseMm: mm(104.5), tankL: litres(14), bootL: cuFt(24.4),
  };
  car({ ...adx, drivetrain: "FWD", weightKg: kg(3369), ...epa(28, 2027), id: "acura-adx-2027-15t-fwd" });
  car({ ...adx, drivetrain: "AWD", weightKg: kg(3514), ...epa(27, 2027), id: "acura-adx-2027-15t-awd" });

  // 2027 Honda Passport, third generation: RTL and TrailSport, both AWD.
  const passport = {
    brand: "Honda", model: "Passport", generation: "Gen 3", years: "2027", body: "SUV", doors: 5, seats: 5, engine: "3.5 V6", layout: "V6",
    displacementCc: 3471, cylinders: 6, ...fromHp(280, 258), drivetrain: "AWD", transmission: "10-speed automatic",
    lengthMm: mm(191.5), widthMm: mm(79.4), tankL: litres(18.5), bootL: cuFt(44),
  };
  car({ ...passport, variant: "3.5 RTL", heightMm: mm(73.1), wheelbaseMm: mm(113.6), weightKg: kg(4478), ...epa(21, 2027), id: "honda-passport-gen3-2027-rtl" });
  car({ ...passport, variant: "3.5 TrailSport", heightMm: mm(74.5), wheelbaseMm: mm(113.8), weightKg: kg(4676), ...epa(20, 2027), id: "honda-passport-gen3-2027-trailsport" });

  // 2025 Acura TLX: Technology (FWD), A-Spec (SH-AWD) and Type S.
  const tlx = {
    brand: "Acura", model: "TLX", generation: "Gen 2", years: "2025", body: "Sedan", doors: 4, seats: 5, transmission: "10-speed automatic",
    lengthMm: mm(194.6), widthMm: mm(75.2), heightMm: mm(56.4), wheelbaseMm: mm(113.0), tankL: litres(15.85), bootL: cuFt(13.5),
  };
  const tlx20 = { engine: "2.0 turbo I4", layout: "Inline-4 turbo", cylinders: 4, ...fromHp(272, 280) };
  car({ ...tlx, ...tlx20, variant: "2.0T Technology", drivetrain: "FWD", weightKg: kg(3756), ...epa(25, 2025), id: "acura-tlx-gen2-2025-20t-fwd" });
  car({ ...tlx, ...tlx20, variant: "2.0T A-Spec SH-AWD", drivetrain: "AWD", weightKg: kg(3990), ...epa(24, 2025), id: "acura-tlx-gen2-2025-20t-awd" });
  car({ ...tlx, variant: "Type S", engine: "3.0 turbo V6", layout: "V6 turbo", cylinders: 6, ...fromHp(355, 354), drivetrain: "AWD", weightKg: kg(4221), ...epa(21, 2025), id: "acura-tlx-gen2-2025-type-s" });
})();
