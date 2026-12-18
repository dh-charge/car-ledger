/*
 * Figures added to rows that come from generated files (js/cars.js is built by
 * scripts/build_cars.py, so it is not edited by hand, and the F30 Touring and
 * Gran Turismo rows are made from it in js/app.js). Each entry fills or
 * corrects fields on one row by id. js/app.js applies them once every row
 * exists. The Sources dialog in index.html names where each figure comes from.
 */
const FIGURE_UPDATES = {
  // BMW 335d xDrive (F30/F31/F34). Weights are DIN unladen, as in the rest of the F30 rows.
  // Saloon, 07/2013 BMW specifications; Touring, 10/2013 BMW media information (valid from 11/2013).
  "335d-xdrive-pre-lci-8-speed-automatic-xdrive": { weightKg: 1630, co2: 143, tankL: 57 },
  "335d-xdrive-lci-8-speed-automatic-xdrive": { tankL: 57 },
  "335d-xdrive-pre-lci-8-speed-automatic-xdrive-touring": {
    zeroToHundred: 4.9, topSpeedKmh: 250, weightKg: 1690, economyL100: 5.6, co2: 148, tankL: 57,
  },
  // LCI Touring: 4.9 s in the 09/2015 BMW release, 1,735 kg DIN and 57 L in the 11/2018 F31 LCI technical data.
  "335d-xdrive-lci-8-speed-automatic-xdrive-touring": { zeroToHundred: 4.9, topSpeedKmh: 250, weightKg: 1735, tankL: 57 },
  // Gran Turismo: 4.9 s and 250 km/h (limited) in the 2014 BMW UK press release; 250 km/h in the 2016 LCI release.
  // Consumption was published only as a range, so it stays blank.
  "335d-xdrive-pre-lci-8-speed-automatic-xdrive-gran-turismo": { zeroToHundred: 4.9, topSpeedKmh: 250 },
  "335d-xdrive-lci-8-speed-automatic-xdrive-gran-turismo": { topSpeedKmh: 250 },

  // RAM 1500 TRX: 2021 Ram 1500 TRX specifications (Stellantis North America).
  "ram-trx": { seats: 5, weightKg: 2880, lengthMm: 5916, widthMm: 2235, heightMm: 2055, wheelbaseMm: 3686, tankL: 125 },
  // Challenger R/T Scat Pack (392): 2023 Dodge Challenger / Challenger SRT specifications.
  // EPA combined 17 mpg (manual) and 18 mpg (automatic); width without mirrors.
  "dodge-challenger-392-6mt": {
    seats: 5, weightKg: 1915, economyL100: 13.8, co2: 325, economyBasis: "EPA combined, 2023 model year",
    lengthMm: 5027, widthMm: 1923, heightMm: 1465, wheelbaseMm: 2946, tankL: 70, bootL: 459,
  },
  "dodge-challenger-392-8at": {
    seats: 5, weightKg: 1918, economyL100: 13.1, co2: 307, economyBasis: "EPA combined, 2023 model year",
    lengthMm: 5027, widthMm: 1923, heightMm: 1465, wheelbaseMm: 2946, tankL: 70, bootL: 459,
  },
  // Mustang S650: 2025 Ford Mustang technical specs (fromtheroad.ford.com). Fastback
  // sizes, width without mirrors. Only the EcoBoost row has one gearbox, so only it gets a weight.
  "us-ford-mustang-s650-23ecoboosti4-319-rwd10speedautomatic": {
    body: "Coupe", seats: 4, displacementCc: 2300, weightKg: 1627, lengthMm: 4811, widthMm: 1915, heightMm: 1397, wheelbaseMm: 2718, bootL: 377,
  },
  "us-ford-mustang-s650-50gtv8-487": { body: "Coupe", seats: 4, displacementCc: 5038, lengthMm: 4811, widthMm: 1915, heightMm: 1397, wheelbaseMm: 2718, bootL: 377 },
  "us-ford-mustang-s650-50gtwithactiveexhaustv8-493": { body: "Coupe", seats: 4, displacementCc: 5038, lengthMm: 4811, widthMm: 1915, heightMm: 1397, wheelbaseMm: 2718, bootL: 377 },
  "us-ford-mustang-s650-50darkhorsev8-507": { body: "Coupe", seats: 4, displacementCc: 5038, lengthMm: 4818, widthMm: 1918, heightMm: 1402, wheelbaseMm: 2718, bootL: 377 },
};
