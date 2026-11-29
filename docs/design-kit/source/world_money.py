"""Group 1, "Money and Work": where Otto's journey begins.

The river rises in the spring pond beside Otto's Den, so this is the only map whose river starts on the map.
Each place shows its lesson's story: Finn swapping fish for bread (Swap Stall), Bea, Sam and the boat fixer
earning (Craft Lane), Pip saving for a red bike (Pip's Cottage), Finn's ice cream cart (Ice Cream Cart), the
River Bank, the town chest, ice cream prices and the Mint (Town Square), and the town bank's thermostat dial
(Big Dial). The river leaves to the right
(bottom on phone) toward the next group.

Coordinates: landscape 1194 x 834 (same stage as the original map), portrait 390 x PORTRAIT_H.
"""
from parts import _path_d, _town_hall, points_along
from scenery import AMBER, TEAL, bank, coins, den, flowers, house, lily, mint, pond, river, shop, signpost, tree, tuft
from scenery_story import (big_dial, cobbler_sign, ice_cream_cart_story, ice_cream_prices, mended_road, pip_cottage,
                           sign_shop, swap_stall, town_chest, upturned_boat)

ID, NUMBER, TITLE = "money", 1, "Money and Work"
CURRENT = 1  # the very first stone: a child opening the app for the first time

# slug, title, one-line summary (draft copy, to be replaced by the lesson authors)
LESSONS = [
    ("money", "What is money?", "Finn has fish but wants bread. Swapping is hard; coins make it easy."),
    ("work", "Work and pay", "Bea the baker, Sam the shoemaker and the boat fixer earn coins for their work."),
    ("savings", "Savings", "Pip saves pocket money in a piggy bank and a rainy-day jar for a red bike."),
    ("business", "Starting a business", "Finn builds an ice cream cart and hires Leo. But on rainy days nobody buys."),
    ("equity", "Assets and equity", "Mira pays for a waffle press for Finn's cart and owns part of it."),
    ("loans", "Loans", "Bea borrows coins from her neighbour Pim for a big oven and pays them back."),
    ("banks", "Banks", "Finn keeps his coins in the bank, not under his bed. The bank lends them to Bea."),
    ("interest", "Interest", "Finn pays back a little more than he borrowed."),
    ("taxes", "Taxes", "Everyone pays a little into the town chest to fix the harbour road."),
    ("inflation", "Prices and inflation", "A scoop of ice cream cost one coin last summer. Now it costs more."),
    ("printing", "Why not print money?", "Mayor Moss prints lots of new coins, and prices go up."),
    ("rates", "Interest rates up and down", "The town bank turns a dial, like a thermostat, when the town runs too hot or too cold."),
]
PLACE_OF = {1: "Swap Stall", 2: "Craft Lane", 3: "Pip's Cottage", 4: "Ice Cream Cart", 5: "Ice Cream Cart",
            6: "River Bank", 7: "River Bank", 8: "River Bank", 9: "Town Square", 10: "Town Square",
            11: "Town Square", 12: "Big Dial"}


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
LABELS_L = [("Swap Stall", 16, 252), ("Craft Lane", 300, 430), ("Pip's Cottage", 484, 356), ("Ice Cream Cart", 846, 98),
            ("River Bank", 640, 352), ("Town Square", 612, 612), ("Big Dial", 930, 560)]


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
    # Swap Stall: Finn's fish, Bea's bread and the coins that make swapping easy
    s += [swap_stall(16, 300)]
    # Craft Lane: Bea's bakery, Sam's shoe shop, the boat fixer, each earning coins
    s += [shop(262, 304, AMBER, "loaf"), sign_shop(330, 304, TEAL, cobbler_sign(330, 304)), upturned_boat(396, 318),
          coins(296, 382, 2), coins(364, 382, 2), coins(440, 380, 2)]
    s += [tree(x, y, 13) for x, y in [(300, 160), (360, 150)]]
    # village cottages
    s += [house(140, 384, "#1F6B7A"), house(54, 430, AMBER)]
    # Pip's Cottage: piggy bank, rainy-day jar, the red bike
    s += [pip_cottage(494, 252)]
    # Finn's ice cream cart with Mira's waffle press (and a rain cloud: rainy days, no buyers)
    s += [ice_cream_cart_story(862, 160)]
    # River Bank
    s.append(f'<g transform="translate(628 246) scale(0.9) translate(-628 -246)">{bank(628, 246)}</g>')
    # Town Square: Town Hall, Bakery, Mint
    s.append(f'<g transform="translate(600 490) scale(0.8) translate(-702 -318)">{_town_hall()}</g>')
    s += [ice_cream_prices(784, 548), town_chest(746, 612), mended_road(590, 650, 120)]
    s.append(f'<g transform="translate(796 754) scale(0.76) translate(-796 -754)">{mint(796, 754)}</g>')
    s += [house(560, 780, "#1F6B7A"), house(660, 790, AMBER)]
    # Big Dial: the town bank's thermostat for the town's money
    s += [big_dial(1030, 548), signpost(1150, 812)]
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
LABELS_P = [("Swap Stall", 262, 150), ("Craft Lane", 14, 410), ("Pip's Cottage", 232, 616), ("Ice Cream Cart", 14, 874),
            ("River Bank", 252, 1160), ("Town Square", 18, 1414), ("Big Dial", 40, 1990)]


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
    s += [den(4, 160, 124), swap_stall(270, 92), tree(366, 182, 12)]
    # Craft Lane
    s += [shop(16, 318, AMBER, "loaf"), sign_shop(82, 318, TEAL, cobbler_sign(82, 318)), upturned_boat(150, 334),
          coins(50, 396, 2), coins(116, 396, 2)]
    # Pip's Cottage
    s += [pip_cottage(236, 520)]
    # Ice Cream Cart
    s += [ice_cream_cart_story(20, 758)]
    # River Bank
    s.append(f'<g transform="translate(240 1050) scale(0.9) translate(-240 -1050)">{bank(240, 1050)}</g>')
    # Town Square
    s.append(f'<g transform="translate(20 1300) scale(0.7) translate(-702 -318)">{_town_hall()}</g>')
    s += [ice_cream_prices(244, 1540), town_chest(150, 1338), mended_road(20, 1454, 120)]
    s.append(f'<g transform="translate(244 1646) scale(0.8) translate(-244 -1646)">{mint(244, 1646)}</g>')
    # River Lock (the river runs top to bottom here) and the way on
    s += [big_dial(14, 1870), signpost(90, 2180, right=False)]
    s += [house(30, 980, "#1F6B7A"), house(30, 2040, AMBER), house(300, 2120, "#C24E2E"),
          house(40, 1180, AMBER)]
    s += [tree(x, y, r) for x, y, r in [(360, 440, 12), (30, 620, 12), (360, 700, 11), (200, 880, 11), (360, 930, 12),
                                        (30, 1500, 12), (200, 1430, 11), (40, 1800, 12), (360, 1800, 11), (200, 2050, 12),
                                        (360, 2200, 12)]]
    s += [tuft(x, y) for x, y in [(240, 200), (200, 520), (40, 700), (330, 1240), (150, 1660), (220, 1990)]]
    return "\n".join(s)
