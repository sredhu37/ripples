"""Group 1, "Money and Work": where Otto's journey begins.

The river rises in the spring pond beside Otto's Den, so this is the only map whose river starts on the map.
The trail follows a child's first steps with money: earning (Berry Fields), keeping (Savings Tree), making
(Lemonade Stand), borrowing (River Bank), the town's shared money (Town Square: Town Hall, Bakery, Mint), and
ends at the River Lock, where the water goes up and down like interest rates. The river leaves to the right
(bottom on phone) toward the next group.

Coordinates: landscape 1194 x 834 (same stage as the original map), portrait 390 x PORTRAIT_H.
"""
from parts import _path_d, _town_hall, points_along
from scenery import (AMBER, TEAL, bakery, bank, basket, berry_bush, cart, den, fence, flowers, house, lemonade_stand,
                     lily, mint, pond, river, river_lock, savings_tree, signpost, tree, tuft)

ID, NUMBER, TITLE = "money", 1, "Money and Work"
CURRENT = 1  # the very first stone: a child opening the app for the first time

# slug, title, one-line summary (draft copy, to be replaced by the lesson authors)
LESSONS = [
    ("money", "What is money?", "Why shells, coins and paper money help us swap things more easily."),
    ("work", "Work and pay", "Pick berries for the farmer and earn your first shells."),
    ("savings", "Savings", "Keep some shells in the Savings Tree for something bigger later."),
    ("business", "Starting a business", "Open a lemonade stand: lemons, cups, a price, and customers."),
    ("equity", "Assets and equity", "Your stand and your cart are things you own that help you earn."),
    ("loans", "Loans", "Borrow shells from the River Bank and pay them back later."),
    ("banks", "Banks", "What a bank does with the shells people keep there."),
    ("interest", "Interest", "Why the bank pays a little extra for keeping your shells."),
    ("taxes", "Taxes", "Everyone puts a few shells together to pay for bridges and schools."),
    ("inflation", "Prices and inflation", "Why a loaf of bread costs more shells than it used to."),
    ("printing", "Why not print money?", "If the Mint made lots more coins, would everyone be richer?"),
    ("rates", "Interest rates up and down", "Like water in the River Lock, interest rates rise and fall."),
]
PLACE_OF = {1: "Otto's Den", 2: "Berry Fields", 3: "Savings Tree", 4: "Lemonade Stand", 5: "Lemonade Stand",
            6: "River Bank", 7: "River Bank", 8: "River Bank", 9: "Town Square", 10: "Town Square",
            11: "Town Square", 12: "River Lock"}


def lesson_rows():
    """(n, title, place, status, slug, summary) in trail order, with mockup statuses."""
    rows = []
    for i, (slug, title, summary) in enumerate(LESSONS, start=1):
        status = "done" if i < CURRENT else "current" if i == CURRENT else "locked"
        rows.append((i, title, PLACE_OF[i], status, slug, summary))
    return rows


# ================================================================ landscape (1194 x 834)

ZONES = {"topBar": (0, 0, 1194, 84), "stoneCard": (0, 490, 470, 834), "otto": (950, 280, 1194, 540)}

RIVER_L = [(150, 205), ((230, 250), (300, 280), (400, 250)), ((500, 220), (560, 150), (680, 170)),
           ((800, 190), (870, 300), (810, 380)), ((750, 460), (570, 420), (530, 520)),
           ((490, 620), (560, 720), (700, 720)), ((840, 720), (920, 640), (1040, 680)),
           ((1120, 710), (1170, 720), (1230, 710))]
STONES_L = points_along(RIVER_L, [0.04 + i * (0.84 / 11) for i in range(12)])
LABELS_L = [("Otto's Den", 16, 252), ("Berry Fields", 278, 430), ("Savings Tree", 484, 356), ("Lemonade Stand", 846, 98),
            ("River Bank", 640, 352), ("Town Square", 612, 612), ("River Lock", 1062, 600)]


def landscape_illustration():
    d = _path_d(RIVER_L)
    s = ['<rect width="1194" height="834" fill="#F3EAD2"/>',
         '<ellipse cx="200" cy="400" rx="270" ry="130" fill="#E4ECC6"/>',
         '<ellipse cx="200" cy="700" rx="300" ry="150" fill="#E9EDCB"/>',
         '<ellipse cx="1060" cy="200" rx="200" ry="130" fill="#E4ECC6"/>',
         '<ellipse cx="560" cy="300" rx="110" ry="70" fill="#E9EDCB"/>',
         '<path d="M 0 84 C 110 74, 240 96, 300 130 C 200 140, 90 136, 0 142 Z" fill="#C6DDA4"/>',
         '<rect x="580" y="470" width="330" height="170" rx="40" fill="#E8D5AC"/>',
         pond(140, 200, 62, 32), river(d), lily(112, 192), lily(170, 214)]
    # Otto's Den on the hill above the spring
    s += [den(-6, 86, 150), tree(196, 136, 14), tree(232, 150, 11)]
    # Berry Fields: rows of berry bushes, baskets, a fence
    s += [berry_bush(x, y, 15) for x, y in [(282, 330), (322, 324), (362, 330), (402, 326), (300, 372), (340, 378), (380, 372), (420, 376)]]
    s += [basket(424, 300), basket(258, 388), fence(262, 404, 180)]
    s += [berry_bush(x, y, 13) for x, y in [(300, 160), (340, 150), (380, 160)]]
    # village cottages
    s += [house(40, 330, "#C24E2E"), house(140, 372, "#1F6B7A"), house(54, 430, AMBER)]
    # Savings Tree
    s += [savings_tree(560, 340, 40)]
    # Lemonade Stand and its lemon cart
    s += [lemonade_stand(860, 170), cart(880, 254, "#FFE066")]
    # River Bank
    s.append(f'<g transform="translate(628 246) scale(0.9) translate(-628 -246)">{bank(628, 246)}</g>')
    # Town Square: Town Hall, Bakery, Mint
    s.append(f'<g transform="translate(600 490) scale(0.8) translate(-702 -318)">{_town_hall()}</g>')
    s.append(bakery(784, 554))
    s.append(f'<g transform="translate(796 754) scale(0.76) translate(-796 -754)">{mint(796, 754)}</g>')
    s += [house(560, 780, "#1F6B7A"), house(660, 790, AMBER)]
    # River Lock and the way on to the next region
    s += [river_lock(1110, 711, 100, 60, 4), signpost(1150, 812)]
    # trees, top right village, details
    s += [house(990, 160, "#1F6B7A"), house(1070, 196, "#C24E2E"), house(1140, 150, AMBER)]
    s += [tree(x, y, r) for x, y, r in [(1010, 250, 14), (1170, 236, 15), (960, 120, 12), (470, 150, 12), (920, 470, 13),
                                        (1000, 790, 13), (900, 800, 12), (240, 470, 13), (430, 470, 12), (720, 120, 11)]]
    s += [tuft(x, y) for x, y in [(250, 200), (470, 420), (860, 430), (900, 610), (1060, 800), (520, 760), (200, 300)]]
    s += [flowers(600, 400), flowers(760, 620)]
    return "\n".join(s)


# ================================================================ portrait (390 x PORTRAIT_H)

PORTRAIT_H = 2240
RIVER_P = [(200, 150), ((200, 250), (320, 250), (320, 370)), ((320, 500), (70, 460), (70, 600)),
           ((70, 740), (320, 700), (320, 850)), ((320, 1000), (70, 960), (70, 1110)),
           ((70, 1260), (320, 1220), (320, 1370)), ((320, 1520), (70, 1480), (70, 1630)),
           ((70, 1780), (300, 1760), (300, 1900)), ((300, 2000), (200, 2120), (190, 2290))]
# Stones sit on the path up to its last bend, so extending the downstream tail never moves them.
STONES_P = points_along(RIVER_P[:-1], [0.035 + i * (0.925 / 11) for i in range(12)])
LABELS_P = [("Otto's Den", 14, 232), ("Berry Fields", 14, 410), ("Savings Tree", 232, 616), ("Lemonade Stand", 14, 874),
            ("River Bank", 252, 1160), ("Town Square", 18, 1414), ("River Lock", 112, 1932)]


def portrait_illustration():
    d = _path_d(RIVER_P)
    s = [f'<rect width="390" height="{PORTRAIT_H}" fill="#F3EAD2"/>',
         '<ellipse cx="90" cy="360" rx="150" ry="100" fill="#E4ECC6"/>',
         '<ellipse cx="300" cy="560" rx="130" ry="100" fill="#E9EDCB"/>',
         '<ellipse cx="300" cy="1100" rx="140" ry="110" fill="#E4ECC6"/>',
         '<ellipse cx="90" cy="1360" rx="150" ry="110" fill="#E9EDCB"/>',
         '<rect x="226" y="1520" width="164" height="210" rx="30" fill="#E8D5AC"/>',
         '<path d="M 0 70 C 70 60, 160 74, 220 104 C 140 116, 60 112, 0 118 Z" fill="#C6DDA4"/>',
         pond(196, 150, 56, 28), river(d, 44), lily(172, 146), lily(220, 158)]
    s += [den(4, 160, 124), tree(330, 120, 13), tree(366, 172, 12), tree(282, 96, 11)]
    # Berry Fields
    s += [berry_bush(x, y, 13) for x, y in [(36, 330), (76, 322), (116, 330), (156, 324), (52, 372), (92, 378), (132, 372)]]
    s += [basket(168, 368), fence(16, 392, 150)]
    # Savings Tree
    s += [savings_tree(292, 598, 36)]
    # Lemonade Stand
    s += [lemonade_stand(20, 762), cart(112, 820, "#FFE066")]
    # River Bank
    s.append(f'<g transform="translate(240 1050) scale(0.9) translate(-240 -1050)">{bank(240, 1050)}</g>')
    # Town Square
    s.append(f'<g transform="translate(20 1300) scale(0.7) translate(-702 -318)">{_town_hall()}</g>')
    s.append(bakery(244, 1544))
    s.append(f'<g transform="translate(244 1646) scale(0.8) translate(-244 -1646)">{mint(244, 1646)}</g>')
    # River Lock (the river runs top to bottom here) and the way on
    s += [river_lock(298, 1956, 96, 44, 90), signpost(90, 2180, right=False)]
    s += [house(30, 980, "#1F6B7A"), house(30, 2040, AMBER), house(300, 2120, "#C24E2E"),
          house(40, 1180, AMBER)]
    s += [tree(x, y, r) for x, y, r in [(360, 440, 12), (30, 620, 12), (360, 700, 11), (200, 880, 11), (360, 930, 12),
                                        (30, 1500, 12), (200, 1430, 11), (40, 1800, 12), (360, 1800, 11), (200, 2050, 12),
                                        (360, 2200, 12)]]
    s += [tuft(x, y) for x, y in [(240, 200), (200, 520), (40, 700), (330, 1240), (150, 1660), (220, 1990)]]
    return "\n".join(s)
