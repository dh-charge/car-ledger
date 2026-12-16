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
};
