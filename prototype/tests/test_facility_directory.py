import runpy
import tempfile
import unittest
from pathlib import Path

from openpyxl import Workbook


BUILDER = runpy.run_path(str(Path(__file__).resolve().parents[2] / "scripts" / "build-facility-directory.py"))


class FacilityDirectoryTests(unittest.TestCase):
    def test_filters_public_operational_rows_and_corrects_coordinates(self):
        headers = [
            "Code", "Name", "County", "Sub_county", "Ward", "Operation_status",
            "Approved", "Public_visible", "Closed", "Latitude", "Longitude",
        ]
        workbook = Workbook()
        sheet = workbook.active
        sheet.append(headers)
        sheet.append([101, "A Clinic", "Nairobi", "Westlands", "Parklands", "Operational", "Yes", "Yes", "No", 36.8, -1.2])
        sheet.append([101, "A Clinic", "Nairobi", "Westlands", "Parklands", "Operational", "Yes", "Yes", "No", "None", "None"])
        sheet.append([102, "Closed Clinic", "Nairobi", "Westlands", "Parklands", "Closed", "Yes", "Yes", "Yes", 36.8, -1.2])
        sheet.append([103, "Private Listing", "Nairobi", "Westlands", "Parklands", "Operational", "Yes", "No", "No", 36.8, -1.2])
        sheet.append([104, "B Clinic", "Nairobi", "Westlands", "Parklands", "Operational", "Yes", "Yes", "No", None, None])
        with tempfile.TemporaryDirectory() as folder:
            source = Path(folder) / "facilities.xlsx"
            workbook.save(source)
            records = BUILDER["build"](source)["facilities"]
        self.assertEqual([record[0] for record in records], ["101", "104"])
        self.assertEqual(records[0][5:], [-1.2, 36.8])
        self.assertEqual(records[1][5:], [None, None])


if __name__ == "__main__":
    unittest.main()
