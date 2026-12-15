"""Build js/cars.js from the published F30 LCI spec extract plus sourced pre-LCI rows.

Usage:

    python scripts/build_cars.py path/to/f30-lci-extract.txt

The extract is the saved text of the F30 LCI sedan specification tables, one
"### BMW 3 Series Sedan (F30) LCI ..." section per variant. It is not kept in
the repository. The path can also be given in the CAR_LEDGER_F30_SOURCE
environment variable.
"""

import json
import os
import re
import sys
from pathlib import Path


def source_path():
    given = sys.argv[1] if len(sys.argv) > 1 else os.environ.get("CAR_LEDGER_F30_SOURCE")
    if not given:
        raise SystemExit(__doc__)
    path = Path(given).expanduser()
    if not path.is_file():
        raise SystemExit(f"F30 extract not found: {path}")
    return path

OUT = Path(__file__).resolve().parents[1] / "js" / "cars.js"

ENGINE = {
    "318i": ("B38B15", "Inline-3 turbo"),
    "320i": ("B48B20", "Inline-4 turbo"),
    "330i": ("B48B20", "Inline-4 turbo"),
    "340i": ("B58B30", "Inline-6 turbo"),
    "330e": ("B48B20", "Inline-4 turbo + electric motor"),
    "316d": ("B47D20", "Inline-4 turbo"),
    "318d": ("B47D20", "Inline-4 turbo"),
    "320d": ("B47D20", "Inline-4 turbo"),
    "325d": ("B47D20", "Inline-4 turbo"),
    "330d": ("N57D30", "Inline-6 turbo"),
    "335d": ("N57D30", "Inline-6 turbo"),
}

CYLINDERS = {
    "318i": 3,
    "320i": 4,
    "330i": 4,
    "340i": 6,
    "330e": 4,
    "316d": 4,
    "318d": 4,
    "320d": 4,
    "325d": 4,
    "330d": 6,
    "335d": 6,
}


def top_speed(text):
    speed = num(r"([\d.]+)\s*km/h", text)
    # 155 mph is BMW's 250 km/h limiter; some sheets convert it back as 249.
    if speed == 249 and "155 mph" in text:
        return 250
    return speed


def num(pattern, text):
    if not text:
        return None
    match = re.search(pattern, text, re.I)
    if not match:
        return None
    value = float(match.group(1))
    return int(value) if value.is_integer() else value


def rows(block):
    found = {}
    for line in block.splitlines():
        match = re.match(r"\| ([^|]+): \| (.+?) \|", line.strip())
        if match:
            found[match.group(1).strip()] = match.group(2).strip()
    return found


def badge(name):
    base = name.split()[0]
    if base == "318":
        return "318d"
    return base


def parse_lci():
    text = source_path().read_text(encoding="utf-8")
    cars = []
    for chunk in re.split(r"(?=^### )", text, flags=re.M):
        if not chunk.startswith("### BMW 3 Series Sedan (F30) LCI"):
            continue
        title = chunk.splitlines()[0].replace("### ", "")
        name = title.split("LCI", 1)[1].strip()
        name = re.sub(r"\s*\(\d+\s*HP\)\s*$", "", name)
        name = re.sub(r"\b(6MT|8AT|RWD|AWD)\b", "", name)
        name = re.sub(r"\s+", " ", name).strip()
        data = rows(chunk)
        cc = num(r"([\d.]+)\s*cm3", data.get("Displacement", ""))
        if name.startswith("350d") and cc and cc < 2500:
            # The published sheet mislabels a 2.0-litre 190 PS diesel as a 350d.
            name = "320d xDrive"
        if name == "318 xDrive":
            name = "318d xDrive"
        key = badge(name)
        code, layout = ENGINE[key]
        cylinders = CYLINDERS[key]
        power_line = data.get("Total maximum power") or data.get("Power", "")
        power_kw = num(r"([\d.]+)\s*kW", power_line)
        power_ps = num(r"([\d.]+)\s*HP", power_line)
        # The 190 PS 320d is often printed as 139 kW / 189 PS after rounding.
        if key == "320d" and "Efficient" not in name and power_kw == 139:
            power_kw = 140
            power_ps = 190
        torque = num(r"([\d.]+)\s*Nm", data.get("Torque", ""))
        if key == "330e":
            torque = 420
        fuel_raw = data.get("Fuel", "")
        if "Hybrid" in fuel_raw:
            fuel = "Plug-in hybrid"
        elif fuel_raw == "Diesel":
            fuel = "Diesel"
        else:
            fuel = "Petrol"
        drive = "xDrive" if "All Wheel" in data.get("Drive Type", "") else "RWD"
        if drive == "xDrive" and "xDrive" not in name:
            name = f"{name} xDrive"
        gearbox = data.get("Gearbox", "")
        if gearbox.startswith("6-speed"):
            transmission = "6-speed manual"
        elif gearbox.startswith("8-speed"):
            transmission = "8-speed automatic"
        else:
            transmission = gearbox
        cars.append(
            {
                "brand": "BMW",
                "model": "3 Series",
                "generation": "F30",
                "phase": "LCI",
                "years": "2015–2018",
                "variant": name,
                "body": "Sedan",
                "doors": 4,
                "seats": 5,
                "market": "Europe",
                "engine": code,
                "layout": layout,
                "displacementCc": cc,
                "cylinders": cylinders,
                "powerKw": power_kw,
                "powerPs": power_ps,
                "torqueNm": torque,
                "fuel": fuel,
                "drivetrain": drive,
                "transmission": transmission,
                "zeroToHundred": num(r"([\d.]+)\s*s", data.get("Acceleration 0-62 Mph (0-100 kph)", "")),
                "topSpeedKmh": top_speed(data.get("Top Speed", "")),
                "weightKg": num(r"([\d.]+)\s*kg", data.get("Unladen Weight", "")),
                "economyL100": num(r"([\d.]+)\s*L/100", data.get("Combined", "")),
                "co2": num(r"([\d.]+)\s*g/km", data.get("CO2 Emissions", "")),
                "lengthMm": num(r"([\d.]+)\s*mm", data.get("Length", "")),
                "widthMm": num(r"([\d.]+)\s*mm", data.get("Width", "")),
                "heightMm": num(r"([\d.]+)\s*mm", data.get("Height", "")),
                "wheelbaseMm": num(r"([\d.]+)\s*mm", data.get("Wheelbase", "")),
                "bootL": num(r"([\d.]+)\s*L", data.get("Cargo Volume", "")),
            }
        )
    return cars


def pre(variant, engine, layout, cc, cylinders, kw, ps, nm, fuel, drive, transmission, sprint, top, economy, years, market="Europe"):
    return {
        "brand": "BMW",
        "model": "3 Series",
        "generation": "F30",
        "phase": "Pre-LCI",
        "years": years,
        "variant": variant,
        "body": "Sedan",
        "doors": 4,
        "seats": 5,
        "market": market,
        "engine": engine,
        "layout": layout,
        "displacementCc": cc,
        "cylinders": cylinders,
        "powerKw": kw,
        "powerPs": ps,
        "torqueNm": nm,
        "fuel": fuel,
        "drivetrain": drive,
        "transmission": transmission,
        "zeroToHundred": sprint,
        "topSpeedKmh": top,
        "weightKg": None,
        "economyL100": economy,
        "co2": None,
        "lengthMm": 4624,
        "widthMm": 1811,
        "heightMm": 1429,
        "wheelbaseMm": 2810,
        "bootL": 480,
    }


def pre_lci():
    either = "6-speed manual or 8-speed automatic"
    manual = "6-speed manual"
    auto = "8-speed automatic"
    rows_out = [
        pre("316i", "N13B16", "Inline-4 turbo", 1598, 4, 100, 136, 220, "Petrol", "RWD", either, None, None, None, "2012–2015"),
        pre("320i", "N20B20", "Inline-4 turbo", 1997, 4, 135, 184, 270, "Petrol", "RWD", either, None, None, None, "2012–2015"),
        pre("320i EfficientDynamics", "N13B16", "Inline-4 turbo", 1598, 4, 125, 170, 250, "Petrol", "RWD", either, None, None, None, "2012–2015"),
        pre("328i", "N20B20", "Inline-4 turbo", 1997, 4, 180, 245, 350, "Petrol", "RWD", manual, 5.9, 250, 6.4, "2012–2015"),
        pre("328i", "N20B20", "Inline-4 turbo", 1997, 4, 180, 245, 350, "Petrol", "RWD", auto, 6.1, 250, 6.3, "2012–2015"),
        pre("328i xDrive", "N20B20", "Inline-4 turbo", 1997, 4, 180, 245, 350, "Petrol", "xDrive", manual, 5.7, 250, 6.8, "2012–2015"),
        pre("328i xDrive", "N20B20", "Inline-4 turbo", 1997, 4, 180, 245, 350, "Petrol", "xDrive", auto, 5.8, 250, 6.7, "2012–2015"),
        pre("335i", "N55B30", "Inline-6 turbo", 2979, 6, 225, 306, 400, "Petrol", "RWD", manual, 5.5, 250, 7.9, "2012–2015"),
        pre("335i", "N55B30", "Inline-6 turbo", 2979, 6, 225, 306, 400, "Petrol", "RWD", auto, 5.5, 250, 7.2, "2012–2015"),
        pre("335i xDrive", "N55B30", "Inline-6 turbo", 2979, 6, 225, 306, 400, "Petrol", "xDrive", manual, 5.3, 250, 8.2, "2012–2015"),
        pre("335i xDrive", "N55B30", "Inline-6 turbo", 2979, 6, 225, 306, 400, "Petrol", "xDrive", auto, 5.0, 250, 7.6, "2012–2015"),
        pre("ActiveHybrid 3", "N55B30", "Inline-6 turbo + electric motor", 2979, 6, 250, 340, 450, "Hybrid", "RWD", auto, 5.3, 250, 5.9, "2012–2015"),
        pre("316d", "N47D20", "Inline-4 turbo", 1995, 4, 85, 116, 260, "Diesel", "RWD", either, None, None, None, "2012–2015"),
        pre("318d", "N47D20", "Inline-4 turbo", 1995, 4, 105, 143, 320, "Diesel", "RWD", either, None, None, None, "2012–2015"),
        pre("320d", "N47D20", "Inline-4 turbo", 1995, 4, 135, 184, 380, "Diesel", "RWD", either, None, None, None, "2012–2015"),
        pre("320d EfficientDynamics", "N47D20", "Inline-4 turbo", 1995, 4, 120, 163, 380, "Diesel", "RWD", either, None, None, None, "2012–2015"),
        pre("325d", "N47D20", "Inline-4 turbo", 1995, 4, 160, 218, 450, "Diesel", "RWD", manual, 6.8, 245, 4.9, "2013–2015"),
        pre("325d", "N47D20", "Inline-4 turbo", 1995, 4, 160, 218, 450, "Diesel", "RWD", auto, 6.6, 245, 4.6, "2013–2015"),
        pre("328d", "N47D20", "Inline-4 turbo", 1995, 4, 135, 184, 380, "Diesel", "RWD", auto, None, 210, None, "2013–2015", "North America"),
        pre("328d xDrive", "N47D20", "Inline-4 turbo", 1995, 4, 135, 184, 380, "Diesel", "xDrive", auto, 7.7, 210, 6.7, "2013–2015", "North America"),
        pre("330d", "N57D30", "Inline-6 turbo", 2993, 6, 190, 258, 560, "Diesel", "RWD", auto, 5.6, 250, 4.9, "2012–2015"),
        pre("330d xDrive", "N57D30", "Inline-6 turbo", 2993, 6, 190, 258, 560, "Diesel", "xDrive", auto, 5.3, 250, 5.2, "2012–2015"),
        pre("335d xDrive", "N57D30", "Inline-6 turbo", 2993, 6, 230, 313, 630, "Diesel", "xDrive", auto, 4.8, 250, 5.4, "2013–2015"),
    ]
    return rows_out


def main():
    cars = parse_lci() + pre_lci()
    seen = {}
    for car in cars:
        base = re.sub(
            r"[^a-z0-9]+",
            "-",
            f"{car['variant']}-{car['phase']}-{car['transmission']}-{car['drivetrain']}".lower(),
        ).strip("-")
        seen[base] = seen.get(base, 0) + 1
        car["id"] = base if seen[base] == 1 else f"{base}-{seen[base]}"
        missing = [key for key, value in car.items() if value is None and key in ("powerKw", "powerPs", "doors", "fuel")]
        if missing:
            raise SystemExit(f"Missing {missing} on {car['variant']}")
    OUT.parent.mkdir(parents=True, exist_ok=True)
    payload = json.dumps(cars, indent=2, ensure_ascii=False)
    OUT.write_text(
        "/* European F30 sedan figures. Sprint times are official 0–100 km/h, shown as 0–62 mph. */\n"
        f"const CARS = {payload};\n",
        encoding="utf-8",
    )
    print(f"wrote {len(cars)} cars to {OUT}")


if __name__ == "__main__":
    main()
