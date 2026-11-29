"""Group 2, "Business": the makers' quarter between Otto's home village and the market town.

The river enters from the left (top on phone) and leaves to the right (bottom on phone). The trail follows one
small business growing up: making and selling toy boats (Toy Workshop), choosing prices (Shop Lane), sharing
customers with a rival (Ice Cream Bend), telling everyone (Kite Hill), taking on helpers (Builder's Yard), and
the big Boatworks next to a one-otter stall.

Coordinates: landscape 1194 x 834 (same stage as the original map), portrait 390 x PORTRAIT_H.
"""
from parts import _path_d, points_along
from scenery import (AMBER, TEAL, bench, bike_shop, boatworks, flowers, hard_hat_board, house, ice_cream_cart, kite,
                     kite_line, notice_board, river, sales_table, scaffold_house, signpost, sweet_kiosk, tiny_stall,
                     toy_workshop, tree, tuft)

ID, NUMBER, TITLE = "business", 2, "Business"
CURRENT = 3  # stone shown as "up next" in the mockups

# slug, title, one-line summary (draft copy, to be replaced by the lesson authors)
LESSONS = [
    ("profit", "Costs and profit", "Wood and paint cost shells. What is left after selling a toy boat?"),
    ("sales", "Making sales", "Set up a table and find otters who want your toy boats."),
    ("ticketsize", "Small and big prices", "Sell lots of sweets for a little, or one bike for a lot?"),
    ("marketshare", "Market share", "How many of the town's ice creams come from your cart?"),
    ("competition", "Friendly competition", "Two carts on one river: why a rival can make you better."),
    ("marketing", "Spreading the word", "Posters and kites: telling everyone about what you make."),
    ("hiring", "Hiring and risk", "Taking on helpers to build more, and what happens if sales slow down."),
    ("scale", "Big and small business", "The big Boatworks and the tiny stall: both can do well."),
]
PLACE_OF = {1: "Toy Workshop", 2: "Toy Workshop", 3: "Shop Lane", 4: "Ice Cream Bend", 5: "Ice Cream Bend",
            6: "Kite Hill", 7: "Builder's Yard", 8: "Boatworks"}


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
LABELS_L = [("Toy Workshop", 24, 156), ("Shop Lane", 396, 334), ("Ice Cream Bend", 636, 396), ("Kite Hill", 492, 566),
            ("Builder's Yard", 862, 598), ("Boatworks", 1040, 596)]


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
    # Toy Workshop and its sales table
    s += [toy_workshop(30, 196), sales_table(156, 250), tree(170, 200, 12)]
    # Shop Lane: small price and big price, side by side
    s += [sweet_kiosk(388, 252), bike_shop(462, 246), flowers(560, 314)]
    # Ice Cream Bend: two friendly rival carts, one on each bank
    s += [ice_cream_cart(680, 282, "#E8735A"), ice_cream_cart(890, 120, TEAL, flip=True), bench(756, 352), bench(960, 214)]
    # Kite Hill: a grassy knoll, a notice board, kites above
    s += [notice_board(520, 446)]
    s += [kite_line(560, 450, 520, 384), kite(520, 384, "#E8735A", 1), kite_line(570, 452, 610, 396), kite(610, 396, TEAL, -1),
          kite_line(552, 452, 470, 412), kite(470, 412, AMBER, 1)]
    # Builder's Yard
    s += [scaffold_house(744, 540), hard_hat_board(694, 606)]
    # Boatworks (big) with a tiny stall beside it (small)
    s.append(f'<g transform="translate(1016 742) scale(0.8) translate(-1016 -742)">{boatworks(1016, 742)}</g>')
    s += [tiny_stall(950, 772), signpost(1166, 650)]
    # village, trees, details
    s += [house(990, 150, "#C24E2E"), house(1070, 186, AMBER), house(1140, 140, "#1F6B7A"), house(300, 410, "#1F6B7A"),
          house(70, 450, AMBER)]
    s += [tree(x, y, r) for x, y, r in [(1010, 250, 14), (1170, 236, 15), (250, 120, 12), (340, 110, 13), (700, 120, 12),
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
LABELS_P = [("Toy Workshop", 14, 296), ("Shop Lane", 232, 560), ("Ice Cream Bend", 14, 836), ("Kite Hill", 254, 1124),
            ("Builder's Yard", 14, 1374), ("Boatworks", 40, 1528)]


def portrait_illustration():
    d = _path_d(RIVER_P)
    s = [f'<rect width="390" height="{PORTRAIT_H}" fill="#F3EAD2"/>',
         '<ellipse cx="80" cy="230" rx="140" ry="110" fill="#E4ECC6"/>',
         '<ellipse cx="300" cy="500" rx="130" ry="90" fill="#E9EDCB"/>',
         '<ellipse cx="310" cy="1060" rx="110" ry="70" fill="#C6DDA4"/>',
         '<ellipse cx="310" cy="1060" rx="70" ry="40" fill="#B5D493"/>',
         '<ellipse cx="80" cy="1330" rx="140" ry="100" fill="#E9EDCB"/>',
         river(d, 44)]
    s += [toy_workshop(16, 190), sales_table(150, 250)]
    s += [sweet_kiosk(214, 470), bike_shop(286, 470)]
    s += [ice_cream_cart(20, 720, "#E8735A"), ice_cream_cart(300, 610, TEAL, flip=True), bench(110, 790)]
    s += [notice_board(300, 1040), kite_line(330, 1040, 290, 960), kite(290, 960, "#E8735A", 1),
          kite_line(340, 1044, 362, 980), kite(362, 980, TEAL, -1)]
    s += [scaffold_house(24, 1262), hard_hat_board(150, 1300)]
    s.append(f'<g transform="translate(16 1430) scale(0.8) translate(-16 -1430)">{boatworks(16, 1430)}</g>')
    s += [tiny_stall(186, 1462)]
    s += [house(300, 160, "#C24E2E"), house(30, 640, "#1F6B7A"), house(300, 1200, AMBER), house(40, 1620, "#C24E2E"),
          house(300, 1640, "#1F6B7A"), signpost(90, 1730, right=False)]
    s += [tree(x, y, r) for x, y, r in [(350, 330, 12), (30, 420, 12), (360, 720, 11), (210, 900, 11), (30, 960, 12),
                                        (360, 1440, 12), (150, 1590, 12), (360, 1730, 11), (220, 1700, 12)]]
    s += [tuft(x, y) for x, y in [(200, 230), (40, 600), (260, 760), (50, 1090), (240, 1420), (120, 1700)]]
    return "\n".join(s)
