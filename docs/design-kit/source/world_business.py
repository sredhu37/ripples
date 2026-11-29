"""Group 2, "Business": the makers' quarter between Otto's home village and the market town.

The river enters from the left (top on phone) and leaves to the right (bottom on phone). Each place shows its
lesson's story: Bea's Bakery, Finn's Fish Market table, sweet rolls and boots on Shop Lane, two Apple Stands
sharing buyers, Two Bakeries facing each other, Sam's Big Sign, the Busy Bakery hiring Leo, and the Boot
Factory beside Sam's one-otter stall.

Coordinates: landscape 1194 x 834 (same stage as the original map), portrait 390 x PORTRAIT_H.
"""
from parts import _path_d, points_along
from scenery import AMBER, TEAL, bench, flowers, house, river, shop, signpost, tree, tuft
from scenery_story import (apple_stand, bakery_front, bea_bakery, big_billboard, boot_factory, boot_shop, busy_bakery,
                           cobbler_stall, crossroads, fish_table, sweet_roll_stall)


def _scaled_billboard(x, y, k=0.95):
    return f'<g transform="translate({x} {y}) scale({k}) translate({-x} {-y})">{big_billboard(x, y)}</g>'

ID, NUMBER, TITLE = "business", 2, "Business"
CURRENT = 3  # stone shown as "up next" in the mockups

# slug, title, one-line summary (draft copy, to be replaced by the lesson authors)
LESSONS = [
    ("profit", "Costs and profit", "From each loaf, Bea pays for flour and rent. The rest is her profit."),
    ("sales", "Making sales", "Finn waits at his fish table at the harbour market for buyers."),
    ("ticketsize", "Small and big prices", "Bea sells many cheap sweet rolls; Sam sells one expensive pair of boots."),
    ("marketshare", "Market share", "Finn's and Clara's apple stands share the same buyers."),
    ("competition", "Friendly competition", "Luca opens a second bakery across the street from Bea's."),
    ("marketing", "Spreading the word", "Sam paints a big sign at the harbour crossroads for his dry boots."),
    ("hiring", "Hiring and risk", "Bea's bakery is too busy for one, so she hires Leo."),
    ("scale", "Big and small business", "Sam sews one pair of boots a week; a big boot factory opens across the bay."),
]
PLACE_OF = {1: "Bea's Bakery", 2: "Fish Market", 3: "Shop Lane", 4: "Apple Stands", 5: "Two Bakeries",
            6: "Big Sign", 7: "Busy Bakery", 8: "Boot Factory"}


def lesson_rows():
    """(n, title, place, status, slug, summary) in trail order, with mockup statuses."""
    rows = []
    for i, (slug, title, summary) in enumerate(LESSONS, start=1):
        status = "done" if i < CURRENT else "current" if i == CURRENT else "locked"
        rows.append((i, title, PLACE_OF[i], status, slug, summary))
    return rows


# ================================================================ landscape (1194 x 834)

ZONES = {"topBar": (0, 0, 1194, 84), "stoneCard": (0, 490, 470, 834), "otto": (950, 280, 1194, 540)}

RIVER_L = [(-30, 420), ((90, 400), (170, 360), (240, 300)), ((320, 230), (360, 150), (500, 160)),
           ((640, 170), (700, 260), (820, 230)), ((900, 210), (930, 300), (860, 390)),
           ((790, 480), (640, 500), (640, 600)), ((640, 700), (800, 740), (940, 700)),
           ((1060, 666), (1150, 690), (1230, 700))]
STONES_L = points_along(RIVER_L, [0.06 + i * (0.84 / 7) for i in range(8)])
LABELS_L = [("Bea's Bakery", 24, 156), ("Fish Market", 176, 150), ("Shop Lane", 396, 334), ("Apple Stands", 900, 230),
            ("Two Bakeries", 636, 396), ("Big Sign", 492, 566), ("Busy Bakery", 876, 600), ("Boot Factory", 1040, 596)]


def landscape_illustration():
    d = _path_d(RIVER_L)
    s = ['<rect width="1194" height="834" fill="#F3EAD2"/>',
         '<ellipse cx="140" cy="250" rx="200" ry="120" fill="#E4ECC6"/>',
         '<ellipse cx="200" cy="680" rx="300" ry="160" fill="#E9EDCB"/>',
         '<ellipse cx="1060" cy="190" rx="200" ry="120" fill="#E4ECC6"/>',
         '<ellipse cx="560" cy="470" rx="110" ry="70" fill="#C6DDA4"/>',
         '<ellipse cx="560" cy="470" rx="70" ry="40" fill="#B5D493"/>',
         '<rect x="370" y="240" width="250" height="84" rx="24" fill="#E8D5AC"/>',
         '<rect x="690" y="530" width="230" height="120" rx="24" fill="#E8D5AC"/>',
         river(d)]
    # Bea's Bakery (flour, costs and profit) and Finn's fish table at the market
    s += [bea_bakery(30, 206), fish_table(176, 256)]
    # Shop Lane: many cheap sweet rolls beside one pricey pair of boots
    s += [sweet_roll_stall(388, 252), boot_shop(470, 246), flowers(560, 314)]
    # Apple Stands: Finn's and Clara's stands sharing the same buyers
    s += [apple_stand(886, 120, "#E8735A"), apple_stand(986, 128, TEAL), bench(960, 214)]
    # Two Bakeries: Luca's new bakery across the street from Bea's
    s += ['<rect x="726" y="276" width="22" height="92" rx="8" fill="#E8D5AC"/>',
          bakery_front(640, 288), bakery_front(752, 294, TEAL)]
    # Big Sign: Sam's painted sign at the crossroads
    s += [crossroads(560, 520, 50), big_billboard(504, 430)]
    # Busy Bakery: too busy for one, a helper wanted
    s += [busy_bakery(720, 548)]
    # Boot Factory (big) with Sam's one-otter boot stall (small)
    s.append(f'<g transform="translate(1016 742) scale(0.8) translate(-1016 -742)">{boot_factory(1016, 742)}</g>')
    s += [cobbler_stall(950, 772)]
    # village, trees, details
    s += [house(1070, 200, AMBER), house(1140, 150, "#1F6B7A"), house(300, 410, "#1F6B7A"), house(70, 450, AMBER)]
    s += [tree(x, y, r) for x, y, r in [(1170, 250, 15), (340, 110, 13), (700, 120, 12),
                                        (430, 440, 12), (210, 460, 12), (880, 806, 12), (560, 790, 13), (650, 780, 11)]]
    s += [tuft(x, y) for x, y in [(160, 330), (680, 440), (900, 470), (540, 650), (760, 790), (300, 200)]]
    s += [signpost(30, 470, right=False)]
    return "\n".join(s)


# ================================================================ portrait (390 x PORTRAIT_H)

PORTRAIT_H = 1760
RIVER_P = [(110, -20), ((110, 120), (300, 120), (300, 260)), ((300, 420), (80, 400), (80, 560)),
           ((80, 700), (310, 680), (310, 830)), ((310, 980), (90, 960), (90, 1110)),
           ((90, 1260), (300, 1240), (300, 1390)), ((300, 1520), (190, 1600), (200, 1810))]
# Stones sit on the path up to its last bend, so extending the downstream tail never moves them.
STONES_P = points_along(RIVER_P[:-1], [0.12 + i * (0.84 / 7) for i in range(8)])
LABELS_P = [("Bea's Bakery", 14, 296), ("Fish Market", 150, 198), ("Shop Lane", 232, 560), ("Apple Stands", 14, 836),
            ("Two Bakeries", 232, 704), ("Big Sign", 254, 1124), ("Busy Bakery", 14, 1374), ("Boot Factory", 40, 1528)]


def portrait_illustration():
    d = _path_d(RIVER_P)
    s = [f'<rect width="390" height="{PORTRAIT_H}" fill="#F3EAD2"/>',
         '<ellipse cx="80" cy="230" rx="140" ry="110" fill="#E4ECC6"/>',
         '<ellipse cx="300" cy="500" rx="130" ry="90" fill="#E9EDCB"/>',
         '<ellipse cx="310" cy="1060" rx="110" ry="70" fill="#C6DDA4"/>',
         '<ellipse cx="310" cy="1060" rx="70" ry="40" fill="#B5D493"/>',
         '<ellipse cx="80" cy="1330" rx="140" ry="100" fill="#E9EDCB"/>',
         river(d, 44)]
    s += [bea_bakery(16, 196), fish_table(160, 250)]
    s += [sweet_roll_stall(214, 470), boot_shop(290, 470)]
    s += [apple_stand(16, 712, "#E8735A"), apple_stand(96, 728, TEAL)]
    s += ['<rect x="286" y="612" width="20" height="80" rx="8" fill="#E8D5AC"/>',
          shop(226, 622, AMBER, "loaf"), bakery_front(308, 622, TEAL)]
    s += [crossroads(300, 1080, 46), _scaled_billboard(250, 1040)]
    s += [busy_bakery(40, 1262)]
    s.append(f'<g transform="translate(16 1430) scale(0.8) translate(-16 -1430)">{boot_factory(16, 1430)}</g>')
    s += [cobbler_stall(186, 1462)]
    s += [house(300, 160, "#C24E2E"), house(30, 640, "#1F6B7A"), house(300, 1200, AMBER), house(40, 1620, "#C24E2E"),
          house(300, 1640, "#1F6B7A"), signpost(90, 1730, right=False)]
    s += [tree(x, y, r) for x, y, r in [(350, 330, 12), (30, 420, 12), (360, 720, 11), (210, 900, 11), (30, 960, 12),
                                        (360, 1440, 12), (150, 1590, 12), (360, 1730, 11), (220, 1700, 12)]]
    s += [tuft(x, y) for x, y in [(200, 230), (40, 600), (260, 760), (50, 1090), (240, 1420), (120, 1700)]]
    return "\n".join(s)
