import tempfile
import unittest
from pathlib import Path
import xml.etree.ElementTree as ET

from illustrations_430 import build


class IllustrationExportTest(unittest.TestCase):
    def test_all_people_expressions_and_objects_are_valid_svg(self):
        with tempfile.TemporaryDirectory() as directory:
            out = Path(directory)
            build(out)
            people = list((out / 'people').glob('*/*.svg'))
            self.assertEqual(len(people), 11 * 8)
            for svg in people + list((out / 'objects').glob('*.svg')):
                self.assertEqual(ET.parse(svg).getroot().tag, '{http://www.w3.org/2000/svg}svg')
            self.assertTrue((out / 'objects' / 'coin-gone.svg').exists())
            self.assertTrue((out / 'objects' / 'ice-cream-cart.svg').exists())


if __name__ == '__main__':
    unittest.main()
