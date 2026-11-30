import re
import unittest

import profiles
from people import CAST
from ui import BP


class ProfileScreensTest(unittest.TestCase):
    def test_seven_boards_at_four_breakpoints(self):
        self.assertEqual(len(profiles.builders()), 7 * len(BP))

    def test_no_character_name_or_em_dash_in_any_board(self):
        for name, build in profiles.builders().items():
            html = build()
            self.assertNotIn("\u2014", html, name)
            visible = re.sub(r"<[^>]+>", " ", html)
            for person in CAST:
                self.assertNotIn(person.name, visible, name)

    def test_grid_offers_all_eleven_pictures_and_marks_one(self):
        html = profiles.picture_grid("phone", 3)
        self.assertEqual(html.count('aria-label="Picture '), 11)
        self.assertEqual(html.count('aria-pressed="true"'), 1)


if __name__ == "__main__":
    unittest.main()
