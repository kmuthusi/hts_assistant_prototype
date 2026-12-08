"""Build the public pilot directory from the supplied MFL workbook.

Usage: python scripts/build-facility-directory.py path/to/facilities.xlsx
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

from openpyxl import load_workbook


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "prototype" / "facilities.json"
FIELDS = ["code", "name", "county", "subcounty", "ward", "latitude", "longitude"]


def text(value):
    return str(value or "").strip()


def kenya_coordinates(latitude_value, longitude_value):
    try:
        first = float(latitude_value)
        second = float(longitude_value)
    except (TypeError, ValueError):
        return None, None
    if -5 <= first <= 6 and 33 <= second <= 42:
        return round(first, 6), round(second, 6)
    # This workbook stores longitude under Latitude and latitude under Longitude.
    if 33 <= first <= 42 and -5 <= second <= 6:
        return round(second, 6), round(first, 6)
    return None, None


def build(source):
    workbook = load_workbook(source, read_only=True, data_only=True)
    try:
        sheet = workbook.active
        rows = sheet.values
        headers = next(rows)
        index = {name: headers.index(name) for name in (
            "Code", "Name", "County", "Sub_county", "Ward", "Operation_status",
            "Approved", "Public_visible", "Closed", "Latitude", "Longitude",
        )}
        selected = {}
        for row in rows:
            if not (
                row[index["Operation_status"]] == "Operational"
                and row[index["Approved"]] == "Yes"
                and row[index["Public_visible"]] == "Yes"
                and row[index["Closed"]] == "No"
            ):
                continue
            code = row[index["Code"]]
            name = text(row[index["Name"]])
            if not code or not name:
                continue
            latitude, longitude = kenya_coordinates(
                row[index["Latitude"]], row[index["Longitude"]]
            )
            record = [
                str(code), name, text(row[index["County"]]),
                text(row[index["Sub_county"]]), text(row[index["Ward"]]),
                latitude, longitude,
            ]
            key = str(code)
            previous = selected.get(key)
            if previous is None or (previous[5] is None and latitude is not None):
                selected[key] = record
    finally:
        workbook.close()
    facilities = sorted(selected.values(), key=lambda row: (row[2], row[1], row[0]))
    return {"source": Path(source).name, "fields": FIELDS, "facilities": facilities}


if __name__ == "__main__":
    if len(sys.argv) != 2:
        raise SystemExit("Usage: python scripts/build-facility-directory.py workbook.xlsx")
    directory = build(Path(sys.argv[1]))
    OUTPUT.write_text(json.dumps(directory, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    located = sum(row[5] is not None for row in directory["facilities"])
    print(f"Wrote {len(directory['facilities'])} facilities; {located} have coordinates: {OUTPUT}")
