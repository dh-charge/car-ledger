(function () {
  const GENERATION = {
    "Alfa Romeo|147|I": { body: "Hatchback", drivetrain: "FWD" },
    "Alfa Romeo|Giulia|I": { body: "Sedan", doors: 4, years: "2016–", drivetrain: "RWD" },
    "Alfa Romeo|Giulietta|I": { body: "Hatchback", doors: 5, drivetrain: "FWD" },
    "Alfa Romeo|MiTo|I": { body: "Hatchback", doors: 3, drivetrain: "FWD" },
    "Alfa Romeo|Stelvio|I": { body: "SUV", doors: 5, drivetrain: "AWD" },
    "Audi|A1|Mk1": { body: "Hatchback", drivetrain: "FWD" },
    "Audi|A1|A1": { body: "Hatchback", drivetrain: "FWD" },
    "Audi|Q2|I": { body: "SUV", doors: 5, drivetrain: "FWD" },
    "Audi|Q5|Mk3": { body: "SUV", doors: 5 },
    "Audi|TT|Mk1": { drivetrain: "FWD" },
    "Audi|TT|Mk2": { drivetrain: "FWD" },
    "Audi|TT|Mk3": { drivetrain: "FWD" },
    "BMW|1 Series|E87": { drivetrain: "RWD" },
    "BMW|1 Series|F20": { body: "Hatchback", drivetrain: "RWD" },
    "BMW|1 Series|F40": { body: "Hatchback", doors: 5, drivetrain: "FWD" },
    "BMW|2 Series|F22": { body: "Coupe", doors: 2, drivetrain: "RWD" },
    "BMW|2 Series|G42": { body: "Coupe", doors: 2, drivetrain: "RWD" },
    "BMW|2 Series|F44": { body: "Sedan", doors: 4, drivetrain: "FWD" },
    "BMW|3 Series|E21": { doors: 2, drivetrain: "RWD" },
    "BMW|3 Series|E30": { drivetrain: "RWD" },
    "BMW|3 Series|E36": { drivetrain: "RWD" },
    "BMW|3 Series|E46": { drivetrain: "RWD" },
    "BMW|3 Series|E91": { body: "Estate", doors: 5, drivetrain: "RWD" },
    "BMW|3 Series|F34": { body: "Liftback", doors: 5, drivetrain: "RWD" },
    "BMW|3 Series|G20": { body: "Sedan", doors: 4, drivetrain: "RWD" },
    "BMW|4 Series|F32": { body: "Coupe", doors: 2, drivetrain: "RWD" },
    "BMW|4 Series|G22": { body: "Coupe", doors: 2, drivetrain: "RWD" },
    "BMW|5 Series|E12": { body: "Sedan", doors: 4, drivetrain: "RWD" },
    "BMW|5 Series|E28": { body: "Sedan", doors: 4, drivetrain: "RWD" },
    "BMW|5 Series|E34": { drivetrain: "RWD" },
    "BMW|5 Series|E39": { drivetrain: "RWD" },
    "BMW|5 Series|E60": { drivetrain: "RWD" },
    "BMW|5 Series|F07": { body: "Liftback", doors: 5, drivetrain: "RWD" },
    "BMW|X1|E84": { body: "SUV", doors: 5 },
    "BMW|X1|F48": { body: "SUV", doors: 5, drivetrain: "FWD" },
    "BMW|X1|U11": { body: "SUV", doors: 5, drivetrain: "FWD" },
    "BMW|X3|E83": { body: "SUV", doors: 5, drivetrain: "AWD" },
    "BMW|X3|F25": { body: "SUV", doors: 5, drivetrain: "AWD" },
    "BMW|X3|X3": { body: "SUV", doors: 5, drivetrain: "AWD" },
    "BMW|X5|X5": { body: "SUV", doors: 5, drivetrain: "AWD" },
    "Citroën|C1|AB40": { body: "Hatchback", drivetrain: "FWD" },
    "Citroën|C1|Mk1": { body: "Hatchback", drivetrain: "FWD" },
    "Citroën|C3|SC": { body: "Hatchback", doors: 5, drivetrain: "FWD" },
    "Citroën|C3|C3": { body: "Hatchback", drivetrain: "FWD" },
    "Citroën|C3|Mk3": { body: "Hatchback", doors: 5, drivetrain: "FWD" },
    "Citroën|C3|CC21": { body: "Hatchback", doors: 5, drivetrain: "FWD" },
    "Citroën|C3 Aircross|C3": { body: "SUV", doors: 5, drivetrain: "FWD" },
    "Citroën|Berlingo|M49": { body: "Minivan", doors: 5, drivetrain: "FWD" },
    "Citroën|Berlingo|B9": { body: "Minivan", doors: 5, drivetrain: "FWD" },
    "CUPRA|Leon|Mk3": { years: "2012–2020", drivetrain: "FWD" },
    "Dacia|Duster|P1310": { body: "SUV", doors: 5 },
    "Dacia|Duster|HS": { body: "SUV", doors: 5, years: "2010–2017" },
    "Dacia|Duster|HM": { body: "SUV", doors: 5, years: "2017–2024" },
    "Dacia|Logan|Mk1": { body: "Sedan", doors: 4, drivetrain: "FWD" },
    "Fiat|500X|I": { body: "SUV", doors: 5, years: "2014–2024", drivetrain: "FWD" },
    "Fiat|Panda|Mk2": { body: "Hatchback", doors: 5, drivetrain: "FWD" },
    "Fiat|Panda|Mk3": { body: "Hatchback", doors: 5, drivetrain: "FWD" },
    "Fiat|Punto|Mk2": { body: "Hatchback", drivetrain: "FWD" },
    "Fiat|Punto|Mk3": { body: "Hatchback", drivetrain: "FWD" },
    "Ford|C-Max|Mk1": { body: "Minivan", doors: 5, years: "2003–2010", drivetrain: "FWD" },
    "Ford|C-Max|Mk2": { body: "Minivan", doors: 5, years: "2010–2019", drivetrain: "FWD" },
    "Ford|Fiesta|Mk6": { body: "Hatchback", years: "2008–2017", drivetrain: "FWD" },
    "Ford|Focus|Mk2": { years: "2004–2011", drivetrain: "FWD" },
    "Ford|Focus|Mk4": { years: "2018–2025", drivetrain: "FWD" },
    "Ford|Puma|I": { body: "SUV", doors: 5, drivetrain: "FWD" },
    "Ford|S-Max|CD340": { body: "Minivan", doors: 5, drivetrain: "FWD" },
    "Ford|S-Max|CD539": { body: "Minivan", doors: 5, drivetrain: "FWD" },
    "Jaguar|F-Pace|I": { body: "SUV", doors: 5, years: "2016–2025", drivetrain: "AWD" },
    "Jaguar|XE|I": { body: "Sedan", doors: 4, drivetrain: "RWD" },
    "Jaguar|XF|X250": { body: "Sedan", doors: 4, drivetrain: "RWD" },
    "Jaguar|X-Type|I": { body: "Sedan", doors: 4 },
    "Mercedes-Benz|A-Class|W168": { body: "Hatchback", doors: 5, drivetrain: "FWD" },
    "Mercedes-Benz|A-Class|W177": { body: "Hatchback", doors: 5, years: "2018–", drivetrain: "FWD" },
    "Mercedes-Benz|B-Class|W245": { body: "Hatchback", doors: 5, drivetrain: "FWD" },
    "Mercedes-Benz|B-Class|W247": { body: "Hatchback", doors: 5, drivetrain: "FWD" },
    "Mercedes-Benz|C-Class|W202": { drivetrain: "RWD" },
    "Mercedes-Benz|C-Class|W203": { drivetrain: "RWD" },
    "Mercedes-Benz|C-Class|W205": { years: "2014–2021", drivetrain: "RWD" },
    "Mercedes-Benz|C-Class|W206": { years: "2021–", drivetrain: "RWD" },
    "Mercedes-Benz|CLA|C117": { body: "Sedan", doors: 4, drivetrain: "FWD" },
    "Mercedes-Benz|CLA|C118": { body: "Sedan", doors: 4, drivetrain: "FWD" },
    "Mercedes-Benz|E-Class|C207": { body: "Coupe", doors: 2, drivetrain: "RWD" },
    "Mercedes-Benz|E-Class|W211": { drivetrain: "RWD" },
    "Mercedes-Benz|E-Class|W212": { drivetrain: "RWD" },
    "Mercedes-Benz|E-Class|W213": { drivetrain: "RWD" },
    "Mercedes-Benz|S-Class|W220": { body: "Sedan", doors: 4, drivetrain: "RWD" },
    "Mercedes-Benz|S-Class|W222": { body: "Sedan", doors: 4, drivetrain: "RWD" },
    "Mercedes-Benz|S-Class|W223": { body: "Sedan", doors: 4, drivetrain: "RWD" },
    "Mercedes-Benz|GLA|X156": { body: "SUV", doors: 5, drivetrain: "FWD" },
    "Mercedes-Benz|GLA|H247": { body: "SUV", doors: 5, drivetrain: "FWD" },
    "MINI|Countryman|U25": { body: "SUV", doors: 5 },
    "MINI|Clubman|Mk2": { body: "Estate", doors: 5 },
    "Opel|Adam|I": { body: "Hatchback", doors: 3, drivetrain: "FWD" },
    "Opel|Corsa|P2JO": { body: "Hatchback", doors: 5, drivetrain: "FWD" },
    "Opel|Corsa|X01": { body: "Hatchback", drivetrain: "FWD" },
    "Opel|Corsa|S07": { body: "Hatchback", drivetrain: "FWD" },
    "Opel|Corsa|X15": { body: "Hatchback", drivetrain: "FWD" },
    "Opel|Crossland|I": { body: "SUV", doors: 5, drivetrain: "FWD" },
    "Opel|Grandland|Mk2": { body: "SUV", doors: 5 },
    "Opel|Insignia|G09": { years: "2008–2017", drivetrain: "FWD" },
    "Opel|Insignia|Z18": { doors: 5, drivetrain: "FWD" },
    "Opel|Meriva|Mk1": { body: "Minivan", doors: 5, years: "2003–2010", drivetrain: "FWD" },
    "Opel|Meriva|Mk2": { body: "Minivan", doors: 5, years: "2010–2017", drivetrain: "FWD" },
    "Opel|Mokka|J13": { body: "SUV", doors: 5, drivetrain: "FWD" },
    "Opel|Mokka|P2QO": { body: "SUV", doors: 5, drivetrain: "FWD" },
    "Opel|Zafira|I": { body: "Minivan", doors: 5, drivetrain: "FWD" },
    "Peugeot|108|I": { body: "Hatchback", drivetrain: "FWD" },
    "Peugeot|3008|P64": { body: "SUV", doors: 5 },
    "Peugeot|3008|T84": { body: "SUV", doors: 5, drivetrain: "FWD" },
    "Peugeot|307|I": { years: "2001–2008", drivetrain: "FWD" },
    "Peugeot|407|I": { drivetrain: "FWD" },
    "Peugeot|5008|P67": { body: "SUV", doors: 5 },
    "Peugeot|5008|T87": { body: "Minivan", doors: 5, drivetrain: "FWD" },
    "Porsche|Cayenne|Mk3": { body: "SUV", doors: 5, years: "2017–", drivetrain: "AWD" },
    "Porsche|Macan|Mk1": { body: "SUV", doors: 5, drivetrain: "AWD" },
    "Porsche|Panamera|Mk1": { body: "Liftback", doors: 5 },
    "Porsche|Panamera|Mk2": { body: "Liftback", doors: 5 },
    "Porsche|Panamera|Mk3": { body: "Liftback", doors: 5 },
    "Renault|Captur|J87": { body: "SUV", doors: 5, drivetrain: "FWD" },
    "Renault|Captur|HA": { body: "SUV", doors: 5, drivetrain: "FWD" },
    "Renault|Clio|X57": { body: "Hatchback", drivetrain: "FWD" },
    "Renault|Clio|X65": { body: "Hatchback", drivetrain: "FWD" },
    "Renault|Clio|X85": { body: "Hatchback", drivetrain: "FWD" },
    "Renault|Kadjar|I": { body: "SUV", doors: 5, drivetrain: "FWD" },
    "Renault|Laguna|X56": { doors: 5, drivetrain: "FWD" },
    "Renault|Laguna|X74": { doors: 5, drivetrain: "FWD" },
    "Renault|Megane|B32": { years: "2008–2016", drivetrain: "FWD" },
    "Renault|Megane|X84": { years: "2002–2008", drivetrain: "FWD" },
    "Renault|Scenic|Mk1": { body: "Minivan", doors: 5, years: "1996–2003", drivetrain: "FWD" },
    "Renault|Twingo|Mk2": { body: "Hatchback", drivetrain: "FWD" },
    "Renault|Twingo|Mk3": { body: "Hatchback", drivetrain: "RWD" },
    "SEAT|Arona|I": { body: "SUV", doors: 5, drivetrain: "FWD" },
    "SEAT|Ateca|I": { body: "SUV", doors: 5 },
    "SEAT|Ibiza|Mk1": { body: "Hatchback", drivetrain: "FWD" },
    "SEAT|Ibiza|Mk2": { body: "Hatchback", years: "1993–2002", drivetrain: "FWD" },
    "SEAT|Ibiza|Mk3": { body: "Hatchback", years: "2002–2008", drivetrain: "FWD" },
    "SEAT|Ibiza|Mk4": { years: "2008–2017", drivetrain: "FWD" },
    "SEAT|Leon|Mk3": { years: "2012–2020", drivetrain: "FWD" },
    "Škoda|Fabia|Mk2": { doors: 5, years: "2007–2014", drivetrain: "FWD" },
    "Škoda|Karoq|I": { body: "SUV", doors: 5 },
    "Škoda|Octavia|Mk1": { doors: 5, drivetrain: "FWD" },
    "Škoda|Octavia|Mk2": { doors: 5, drivetrain: "FWD" },
    "Škoda|Octavia|Mk3": { doors: 5, years: "2012–2019", drivetrain: "FWD" },
    "Škoda|Octavia|Mk4": { doors: 5, years: "2019–", drivetrain: "FWD" },
    "Škoda|Scala|I": { body: "Hatchback", doors: 5, drivetrain: "FWD" },
    "Škoda|Superb|B6": { years: "2008–2015", drivetrain: "FWD" },
    "Škoda|Superb|B8": { doors: 5, years: "2015–2024", drivetrain: "FWD" },
    "Škoda|Superb|B9": { doors: 5, years: "2023–", drivetrain: "FWD" },
    "Volkswagen|Golf|Mk2": { body: "Hatchback", drivetrain: "FWD" },
    "Volkswagen|Golf|Mk4": { body: "Hatchback", years: "1997–2006", drivetrain: "FWD" },
    "Volkswagen|Golf|Mk6": { body: "Hatchback", years: "2008–2013", drivetrain: "FWD" },
    "Volkswagen|Golf|Mk7": { body: "Hatchback", years: "2012–2020", drivetrain: "FWD" },
    "Volkswagen|Golf|Mk8": { body: "Hatchback", doors: 5, years: "2019–", drivetrain: "FWD" },
    "Volkswagen|Polo|Mk1": { body: "Hatchback", drivetrain: "FWD" },
    "Volkswagen|Polo|Mk2": { body: "Hatchback", drivetrain: "FWD" },
    "Volkswagen|Polo|Mk3": { body: "Hatchback", drivetrain: "FWD" },
    "Volkswagen|Polo|Mk4": { body: "Hatchback", drivetrain: "FWD" },
    "Volkswagen|Polo|Mk5": { body: "Hatchback", drivetrain: "FWD" },
    "Volkswagen|Scirocco|Mk3": { body: "Coupe", doors: 3, drivetrain: "FWD" },
    "Volkswagen|T-Roc|Mk1": { body: "SUV", doors: 5, drivetrain: "FWD" },
    "Volkswagen|Tiguan|Mk2": { body: "SUV", doors: 5, drivetrain: "FWD" },
    "Volkswagen|Touareg|V6": { body: "SUV", doors: 5, drivetrain: "AWD" },
    "Volkswagen|Touareg|Mk2": { body: "SUV", doors: 5, drivetrain: "AWD" },
    "Volkswagen|Touran|Mk1": { body: "Minivan", doors: 5, drivetrain: "FWD" },
    "Volkswagen|Touran|Mk2": { body: "Minivan", doors: 5, drivetrain: "FWD" },
    "Volkswagen|up!|I": { body: "Hatchback", doors: 5, drivetrain: "FWD" },
    "Volvo|S40|Mk1": { body: "Sedan", doors: 4, drivetrain: "FWD" },
    "Volvo|S40|Mk2": { body: "Sedan", doors: 4, drivetrain: "FWD" },
    "Volvo|S60|S60": { body: "Sedan", doors: 4, drivetrain: "FWD" },
    "Volvo|V40|Mk1": { body: "Estate", doors: 5, drivetrain: "FWD" },
    "Volvo|V40|Mk2": { body: "Estate", doors: 5, drivetrain: "FWD" },
    "Volvo|V40|V40": { body: "Hatchback", doors: 5, drivetrain: "FWD" },
    "Volvo|V60|V60": { body: "Estate", doors: 5, drivetrain: "FWD" },
    "Volvo|XC40|XC40": { body: "SUV", doors: 5 },
    "Volvo|XC60|XC60": { body: "SUV", doors: 5 },
    "Volvo|XC60|Mk2": { body: "SUV", doors: 5 },
  };
  const MODEL = {
    "Alfa Romeo|159": { drivetrain: "FWD" },
    "Audi|A3": { drivetrain: "FWD" },
    "Audi|A4": { drivetrain: "FWD" },
    "Audi|A6": { drivetrain: "FWD" },
    "Citroën|C4": { drivetrain: "FWD" },
    "Citroën|C5": { drivetrain: "FWD" },
    "Fiat|Tipo": { drivetrain: "FWD" },
    "Ford|Mondeo": { drivetrain: "FWD" },
    "Opel|Astra": { drivetrain: "FWD" },
    "Renault|Laguna": { drivetrain: "FWD" },
    "Renault|Megane": { drivetrain: "FWD" },
    "SEAT|Leon": { drivetrain: "FWD" },
    "Volkswagen|Passat": { drivetrain: "FWD" },
  };
  const FWD_BRAND = new Set(["Citroën", "CUPRA", "Dacia", "Fiat", "Ford", "Opel", "Peugeot", "Renault", "SEAT", "Škoda", "Volkswagen", "Smart"]);
  const RWD_BRAND = new Set(["BMW"]);
  const BY_ID = {
    "mercedes-benz-g-class-w463a-g-500": { torqueNm: 610, zeroToHundred: 5.9, topSpeedKmh: 210, displacementCc: 3982 },
  };
  const DIESEL = new Set([
    "wiki-alfa-romeo-159-i-1-9-jtdm-16v-150",
    "wiki-alfa-romeo-159-i-1-9-jtdm-8v-120",
    "wiki-alfa-romeo-159-i-2-0-jtdm-16v-136",
    "wiki-alfa-romeo-159-i-2-0-jtdm-16v-170",
    "wiki-alfa-romeo-159-i-2-4-jtdm-200",
    "wiki-alfa-romeo-159-i-2-4-jtdm-210",
    "wiki-bmw-3-series-e30-324d-86",
    "wiki-bmw-x1-u11-xdrive23d-211",
    "wiki-bmw-x3-e83-2-0d-xdrive20d-150",
    "wiki-bmw-x3-e83-3-0d-xdrive30d-204",
    "wiki-bmw-x3-e83-3-0sd-xdrive35d-286",
    "wiki-bmw-x3-e83-xdrive18d-150",
    "wiki-bmw-x3-f25-sdrive18d-143",
    "wiki-bmw-x3-f25-xdrive20d-184",
    "wiki-bmw-x3-f25-xdrive30d-258",
    "wiki-bmw-x3-x3-sdrive18d-152",
    "wiki-bmw-x3-x3-xdrive30d-265",
    "wiki-citroen-c3-sc-1-4hdi-8v-70",
    "wiki-citroen-c3-sc-1-4hdi-8v-sc-70",
    "wiki-ford-focus-mk4-1-5-l-ecoblue-120-ps-120",
    "wiki-ford-focus-mk4-1-5-l-ecoblue-95-ps-95",
    "wiki-ford-focus-mk4-2-0-l-ecoblue-150-ps-150",
    "wiki-ford-focus-mk4-2-0-l-ecoblue-190-ps-190",
    "wiki-jaguar-xe-i-20d-163-ps-e-performance-163",
    "wiki-mercedes-benz-a-class-w177-a-180-d-116",
    "wiki-mercedes-benz-a-class-w177-a-200-d-150",
    "wiki-mercedes-benz-a-class-w177-a-220-d-190",
    "wiki-mercedes-benz-b-class-w247-b-180-d-116",
    "wiki-mercedes-benz-b-class-w247-b-200-d-150",
    "wiki-mercedes-benz-cla-w247-b-180-d-116",
    "wiki-mercedes-benz-cla-w247-b-200-d-150",
    "wiki-mercedes-benz-e-class-w212-e-350-bluetec-211",
    "wiki-mercedes-benz-gla-h247-gla-180-d-116",
    "wiki-mercedes-benz-gla-x156-gla-180-d-109",
    "wiki-mercedes-benz-gla-x156-gla-200-d-136",
    "wiki-opel-astra-mk1-17d-57",
    "wiki-opel-astra-mk6-1-5-d-130",
    "wiki-opel-corsa-x01-1-7-dti-16v-75",
    "wiki-seat-ibiza-mk2-1-9-d-64",
    "wiki-seat-ibiza-mk2-1-9-sdi-68",
    "wiki-seat-ibiza-mk3-1-9-sdi-64",
    "wiki-skoda-octavia-mk1-1-9-8v-sdi-68",
    "wiki-volkswagen-golf-mk4-1-9-sdi-68",
    "wiki-volkswagen-passat-b4-1-9-td-75",
    "wiki-volvo-s40-mk1-1-9d-102",
    "wiki-volvo-s40-mk1-1-9d-116",
    "wiki-volvo-s40-mk1-1-9d-90",
    "wiki-volvo-s40-mk1-1-9d-95",
    "wiki-volvo-s40-mk2-1-6d-109",
    "wiki-volvo-s40-mk2-2-0d-133",
    "wiki-volvo-s40-mk2-2-0d-136",
    "wiki-volvo-s40-mk2-2-4d-163",
    "wiki-volvo-s40-mk2-d2-115",
    "wiki-volvo-s40-mk2-d3-150",
    "wiki-volvo-s40-mk2-d4-177",
    "wiki-volvo-s40-mk2-d5-163",
    "wiki-volvo-s40-mk2-d5-180",
    "wiki-volvo-s40-mk2-d5-mk2-180",
    "wiki-volvo-s60-s60-2-4d-130",
    "wiki-volvo-s60-s60-2-4d-163",
    "wiki-volvo-s60-s60-d5-163",
    "wiki-volvo-s60-s60-d5-185",
    "wiki-volvo-v40-mk1-1-9d-102",
    "wiki-volvo-v40-mk1-1-9d-116",
    "wiki-volvo-v40-mk1-1-9d-90",
    "wiki-volvo-v40-mk1-1-9d-95",
    "wiki-volvo-v40-mk2-1-6d-109",
    "wiki-volvo-v40-mk2-2-0d-133",
    "wiki-volvo-v40-mk2-2-0d-136",
    "wiki-volvo-v40-mk2-2-4d-163",
    "wiki-volvo-v40-mk2-d2-115",
    "wiki-volvo-v40-mk2-d3-150",
    "wiki-volvo-v40-mk2-d4-177",
    "wiki-volvo-v40-mk2-d5-163",
    "wiki-volvo-v40-mk2-d5-180",
    "wiki-volvo-v40-mk2-d5-mk2-180",
    "wiki-volvo-v40-v40-d2-121",
    "wiki-volvo-v40-v40-d2-v40-115",
    "wiki-volvo-v40-v40-d3-150",
    "wiki-volvo-v40-v40-d3-152",
    "wiki-volvo-v40-v40-d4-177",
    "wiki-volvo-v40-v40-d4-192",
  ]);
  const AWD = /(?:^|[\s(,])(?:quattro|xDrive\d*[a-z]*|4MATIC\+?|4MOTION|4Motion|4x4|4×4|ALL4|Q4|AWD|Syncro)(?=$|[\s),/])/i;
  const ESTATE = /(?:^|\s)(?:Avant|Estate|Variant|Combi|Kombi|Sports Tourer|Sportstourer|Sportwagon|Sportbrake|Shooting Brake|Break)(?=$|\s)/i;
  const CONVERTIBLE = /(?:^|\s)(?:Cabriolet|Cabrio|Convertible|Roadster)(?=$|\s)/i;
  const DIESEL_NAME = /\b(?:TDI|SDI|CDI|dCi|HDi|TDCi|JTD|JTDM|CDTI|EcoBlue|BlueHDi|BlueTEC|CRDi|MultiJet|Multijet|dTi|CRD|TD\b|DTI)\b/i;
  const blank = (value) => value == null || value === "";
  const label = (car) => `${car.variant || ""} ${car.engine || ""}`;

  function litresOf(engine) {
    const match = String(engine || "").match(/\b(\d\.\d)(?:\s*L)?\b/i);
    return match ? Number(match[1]) : null;
  }

  function inferLayout(engine) {
    const e = String(engine || "");
    if (/\bVR6\b/i.test(e)) return { layout: "VR6", cylinders: 6 };
    if (/\bVR5\b/i.test(e)) return { layout: "VR5", cylinders: 5 };
    if (/\bV12\b/i.test(e)) return { layout: /turbo|biturbo|twin[-\s]?turbo/i.test(e) ? "V12 turbo" : "V12", cylinders: 12 };
    if (/\bV8\b/i.test(e)) {
      if (/kompressor|supercharg/i.test(e)) return { layout: "V8 supercharged", cylinders: 8 };
      return { layout: /turbo|biturbo|twin[-\s]?turbo/i.test(e) ? "V8 turbo" : "V8", cylinders: 8 };
    }
    if (/\bV-?6\b/i.test(e)) return { layout: /turbo|biturbo|twin[-\s]?turbo/i.test(e) ? "V6 turbo" : "V6", cylinders: 6 };
    if (/\b(?:I6|Inline-6|inline 6)\b/i.test(e)) return { layout: /turbo|twin[-\s]?turbo/i.test(e) ? "Inline-6 turbo" : "Inline-6", cylinders: 6 };
    if (/\b(?:I5|Inline-5|inline 5)\b/i.test(e)) return { layout: /turbo/i.test(e) ? "Inline-5 turbo" : "Inline-5", cylinders: 5 };
    if (/\b(?:I4|Inline-4|inline 4)\b/i.test(e)) return { layout: /turbo|tfsi|tsi|tdi|ecoboost|tce|cdi|dci|multijet|puretech/i.test(e) ? "Inline-4 turbo" : "Inline-4", cylinders: 4 };
    if (/\b(?:I3|Inline-3|inline 3)\b/i.test(e)) return { layout: /turbo|tsi|ecoboost|tce|puretech/i.test(e) ? "Inline-3 turbo" : "Inline-3", cylinders: 3 };
    if (/EcoBoost/i.test(e) && litresOf(e) === 1.5) return null;
    const litres = litresOf(e);
    const turbo = /\b(?:TSI|eTSI|TFSI|TDI|TCe|EcoBoost|CDI|dCi|Turbo|CDTI|TDCi|BlueHDi|MultiJet|SIDI|EcoTSI)\b/i.test(e);
    if (litres === 1.0 && /TSI|eTSI|MPI|EcoBoost|SCe|PureTech|TCe/i.test(e)) return { layout: turbo || /TSI|eTSI|EcoBoost|TCe/i.test(e) ? "Inline-3 turbo" : "Inline-3", cylinders: 3 };
    if (litres === 1.4 && /TSI|TFSI|TDI|TCe|Turbo/i.test(e)) return { layout: "Inline-4 turbo", cylinders: 4 };
    if (litres === 1.5 && /TSI|eTSI|TGI|TDI|dCi|EcoBlue|BlueHDi|TCe/i.test(e)) return { layout: "Inline-4 turbo", cylinders: 4 };
    if (litres === 1.6 && /TSI|TFSI|TDI|HDi|dCi|16v|MPI|VVT|VTi|Duratec|FSI/i.test(e)) return { layout: /TSI|TFSI|TDI|HDi|dCi/i.test(e) ? "Inline-4 turbo" : "Inline-4", cylinders: 4 };
    if (litres === 1.8 && /TSI|TFSI|T\b|Turbo|FSI/i.test(e)) return { layout: /TSI|TFSI|Turbo|\bT\b/i.test(e) ? "Inline-4 turbo" : "Inline-4", cylinders: 4 };
    if (litres === 1.9 && /TDI|SDI|dTi|dCi/i.test(e)) return { layout: /SDI/i.test(e) ? "Inline-4" : "Inline-4 turbo", cylinders: 4 };
    if (litres === 2.0 && /TSI|TFSI|TDI|EcoTSI|dCi|EcoBlue|CDTI|TDCi|Turbo/i.test(e)) return { layout: "Inline-4 turbo", cylinders: 4 };
    if (litres === 2.0 && /FSI/i.test(e)) return { layout: "Inline-4", cylinders: 4 };
    if (litres === 2.5 && /TFSI/i.test(e)) return { layout: "Inline-5 turbo", cylinders: 5 };
    if (litres === 3.0 && /TDI|TFSI|CDI/i.test(e)) return { layout: "V6 turbo", cylinders: 6 };
    if (litres === 3.2 && /FSI|V6|TFSI/i.test(e)) return { layout: "V6", cylinders: 6 };
    return null;
  }

  function cylindersFromLayout(layout) {
    const text = String(layout || "");
    if (/\bV12\b/.test(text)) return 12;
    if (/\bV8\b/.test(text)) return 8;
    if (/\bVR6\b|\bV-?6\b|\bInline-6\b/.test(text)) return 6;
    if (/\bVR5\b|\bInline-5\b/.test(text)) return 5;
    if (/\bInline-4\b/.test(text)) return 4;
    if (/\bInline-3\b/.test(text)) return 3;
    return null;
  }

  function apply(car, fill) {
    if (!fill) return;
    for (const [field, value] of Object.entries(fill)) if (blank(car[field])) car[field] = value;
  }

  for (const car of CARS) {
    if (car.market === "USA") continue;
    const name = label(car);
    if (DIESEL.has(car.id) || DIESEL_NAME.test(name) || (car.brand === "Volvo" && /\b(?:D2|D3|D4|D5)\b/.test(car.variant || "")) || (car.brand === "BMW" && /\b(?:xDrive|sDrive)?\d{2}d\b/i.test(car.variant || "")) || (car.brand === "Mercedes-Benz" && /\b\d{2,3}\s*d\b/i.test(car.variant || ""))) {
      if (car.fuel === "Petrol" || blank(car.fuel)) car.fuel = "Diesel";
    }
    if (blank(car.drivetrain) && AWD.test(name)) car.drivetrain = "AWD";
    if (blank(car.body) && (ESTATE.test(car.variant || "") || (car.brand === "BMW" && /(?:^|\s)Touring(?=$|\s)/.test(car.variant || "")))) car.body = "Estate";
    if (blank(car.body) && CONVERTIBLE.test(car.variant || "")) car.body = "Convertible";
    if (blank(car.body) && /(?:^|\s)(?:Coupe|Coupé)(?=$|\s)/i.test(car.variant || "")) car.body = "Coupe";
    apply(car, GENERATION[`${car.brand}|${car.model}|${car.generation}`]);
    apply(car, MODEL[`${car.brand}|${car.model}`]);
    if (blank(car.drivetrain) && car.brand === "Porsche" && car.model === "911") {
      if (/Carrera 4|\bTurbo\b|4S|4 GTS/i.test(name) && !/GT3/.test(name)) car.drivetrain = "AWD";
      else if (/GT3|Carrera|Targa/i.test(name)) car.drivetrain = "RWD";
    }
    if (blank(car.drivetrain) && FWD_BRAND.has(car.brand)) car.drivetrain = "FWD";
    if (blank(car.drivetrain) && RWD_BRAND.has(car.brand)) car.drivetrain = "RWD";
    if (blank(car.drivetrain) && car.brand === "MINI") car.drivetrain = "FWD";
    if (blank(car.drivetrain) && car.brand === "Alfa Romeo") car.drivetrain = /Giulia|Stelvio/.test(car.model) ? "RWD" : "FWD";
    // T6, T8 and the Polestar cars are all-wheel drive, except the T6 Drive-E sold as FWD.
    // T5 Twin Engine (XC40, Chinese V60) is front-wheel drive, so it is not matched here.
    if (car.brand === "Volvo" && /\b(?:T6|T8|Polestar)\b/i.test(name) && !/\bFWD\b/.test(name)) car.drivetrain = "AWD";
    if (blank(car.drivetrain) && car.brand === "Jaguar" && /^(XE|XF|XJ)$/.test(car.model)) car.drivetrain = "RWD";
    if (car.brand === "BMW" && /\bxDrive/i.test(name)) car.drivetrain = "AWD";
    if (car.brand === "BMW" && /\bsDrive/i.test(name)) {
      const fwdSdrive = (car.model === "X1" && /F48|U11/.test(car.generation || "")) || car.model === "X2" || car.model === "2 Series Gran Coupe" || (car.model === "1 Series" && car.generation === "F40");
      car.drivetrain = fwdSdrive ? "FWD" : "RWD";
    }
    if (blank(car.body) && car.brand === "Audi" && car.model === "TT" && /Roadster/i.test(name)) car.body = "Convertible";
    if (blank(car.body) && car.brand === "Audi" && car.model === "TT") car.body = "Coupe";
    if (blank(car.doors) && car.body === "Coupe" && car.brand === "Audi" && car.model === "TT") car.doors = 2;
    const inferred = inferLayout(car.engine);
    if (inferred) {
      if (blank(car.layout)) car.layout = inferred.layout;
      if (blank(car.cylinders)) car.cylinders = inferred.cylinders;
    }
    if (blank(car.cylinders)) {
      const fromLayout = cylindersFromLayout(car.layout);
      if (fromLayout) car.cylinders = fromLayout;
    }
    if (blank(car.doors)) {
      if (car.body === "SUV" || car.body === "Estate" || car.body === "Minivan" || car.body === "Liftback") car.doors = 5;
      else if (car.body === "Sedan") car.doors = 4;
      else if (car.body === "Coupe" || car.body === "Convertible") car.doors = 2;
    }
    if (blank(car.transmission)) {
      if (/\bAT8\b/.test(name)) car.transmission = "8-speed automatic";
      else if (/\bAT6\b/.test(name)) car.transmission = "6-speed automatic";
      else if (/\bMT6\b/.test(name)) car.transmission = "6-speed manual";
      else if (/\bMT5\b/.test(name)) car.transmission = "5-speed manual";
      else if (/\bCVT\b/i.test(name)) car.transmission = "CVT";
      else if (/7-speed DSG/i.test(name)) car.transmission = "7-speed DSG";
      else if (/6-speed DSG/i.test(name)) car.transmission = "6-speed DSG";
      else if (/8-speed automatic/i.test(name)) car.transmission = "8-speed automatic";
      else if (/9-speed automatic/i.test(name)) car.transmission = "9-speed automatic";
    }
    if (blank(car.displacementCc) && /^\d{4}$/.test(String(car.engine || ""))) {
      const cc = Number(car.engine);
      if (cc >= 599 && cc <= 8500) car.displacementCc = cc;
    }
    apply(car, BY_ID[car.id]);
  }
})();
