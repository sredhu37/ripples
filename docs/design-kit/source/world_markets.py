"""Group 3, "Markets": the busy market town downstream of the farms.

Each place shows its lesson's story: Finn's fish at the Town Pier, wheat at the Grain Silo, the gold
bar in the Shell Vault, the Exchange Bridge, Maya's Cider Mill, Sam's Harbour Wall scroll, Captain Coral's
ship, Windmill Farm, the Swim and Read fund, lesson 11's apple stall on Market Street, and the Engine Shop. The river enters from the left (top on phone) and leaves to the right (bottom on
phone), so neighbouring group maps can join on.

Coordinates: landscape 1194 x 834 (same stage as the original map), portrait 390 x PORTRAIT_H.
"""
from parts import _path_d, _stall, points_along
from scenery import (AMBER, TEAL, barge, booth, bridge_v, bunting, coins, crate, duck, house, lanterns, logs, pier, sacks,
                     river, shop, signpost, tall_ship, tree, tuft, vault, wheat, windmill)
from scenery_story import cider_mill, engine_shop, fish_table, grain_silo, harbour_wall, scroll, swim_and_read


def _scaled(markup_fn, x, y, k, *args):
    return f'<g transform="translate({x} {y}) scale({k}) translate({-x} {-y})">{markup_fn(x, y, *args)}</g>'

ID, NUMBER, TITLE = "markets", 3, "Markets"
CURRENT = 11  # stone shown as "up next" in the mockups

# slug, title, one-line summary (draft copy, to be replaced by the lesson authors)
LESSONS = [
    ("supplydemand", "Supply and demand", "Finn sells six fish at the Ripple Town pier and tries different prices."),
    ("commodities", "Raw commodities", "Maya and Tom bring wheat to the town silo. The weather changes the harvest."),
    ("gold", "Gold and safe harbors", "Captain Coral shows Otto an old gold bar in the vault."),
    ("currencies", "Currencies", "Finn's gold coins are too heavy, so he keeps them in a vault and pays with a paper note."),
    ("fx", "Exchange rates", "A child takes their money to another country to buy a toy car."),
    ("stocks", "Shares and dividends", "Neighbours help pay for Maya's cider mill and own a share of it."),
    ("bonds", "Bonds and debt", "Sam lends coins to the town for a harbour wall, written on a scroll."),
    ("stocksvsbonds", "Stocks vs bonds", "Finn owns part of Captain Coral's ship, Bea lends it coins. Who does better?"),
    ("derivatives", "Contracts and risk hedging", "In spring, Maya and Bea agree today on the wheat price for autumn."),
    ("philanthropy", "Giving back forever", "Captain Coral's fund pays for reading and swimming lessons for years."),
    ("supply_demand", "Prices and Scarcity", "A storm hits the apple orchard. What happens at the market?"),
    ("scarcity_prices", "Salaries and Assets", "Few can fix a jet engine, many can carry boxes. Rare skills cost more."),
]
PLACE_OF = {1: "Town Pier", 2: "Grain Silo", 3: "Shell Vault", 4: "Exchange Bridge", 5: "Exchange Bridge",
            6: "Cider Mill", 7: "Harbour Wall", 8: "Coral's Ship", 9: "Windmill Farm", 10: "Swim and Read",
            11: "Market Street", 12: "Engine Shop"}


def lesson_rows():
    """(n, title, place, status, slug, summary) in trail order, with mockup statuses."""
    rows = []
    for i, (slug, title, summary) in enumerate(LESSONS, start=1):
        status = "done" if i < CURRENT else "current" if i == CURRENT else "locked"
        rows.append((i, title, PLACE_OF[i], status, slug, summary))
    return rows


# ================================================================ landscape (1194 x 834)

# Overlay zones the map keeps stones and labels out of (x1, y1, x2, y2).
ZONES = {"topBar": (0, 0, 1194, 84), "stoneCard": (0, 490, 470, 834), "otto": (950, 280, 1194, 540)}

RIVER_L = [(-30, 200), ((150, 150), (300, 250), (450, 210)), ((600, 170), (760, 170), (870, 260)),
           ((960, 330), (900, 420), (760, 420)), ((640, 420), (500, 360), (500, 440)),
           ((480, 520), (540, 680), (690, 700)), ((820, 710), (960, 640), (1060, 690)),
           ((1130, 720), (1160, 740), (1230, 730))]
STONES_L = points_along(RIVER_L, [0.05 + i * (0.86 / 11) for i in range(12)])
LABELS_L = [("Town Pier", 40, 300), ("Grain Silo", 226, 372), ("Shell Vault", 384, 344), ("Exchange Bridge", 548, 98),
            ("Cider Mill", 754, 366), ("Harbour Wall", 560, 232), ("Coral's Ship", 556, 440), ("Windmill Farm", 566, 604),
            ("Swim and Read", 664, 790), ("Market Street", 812, 790), ("Engine Shop", 1060, 786)]


def landscape_illustration():
    d = _path_d(RIVER_L)
    s = ['<rect width="1194" height="834" fill="#F3EAD2"/>',
         '<ellipse cx="200" cy="420" rx="260" ry="120" fill="#E4ECC6"/>',
         '<ellipse cx="1060" cy="190" rx="210" ry="120" fill="#E4ECC6"/>',
         '<ellipse cx="700" cy="530" rx="190" ry="90" fill="#E9EDCB"/>',
         '<ellipse cx="660" cy="800" rx="220" ry="70" fill="#E4ECC6"/>',
         '<path d="M 0 84 C 120 70, 300 92, 420 128 C 300 150, 120 144, 0 150 Z" fill="#C6DDA4"/>',
         # Market Street cobbles
         '<rect x="760" y="586" width="434" height="70" rx="20" fill="#E8D5AC"/>',
         river(d)]
    # Town Pier: Finn's six fish with price tags; Grain Silo with the wheat and a weather vane
    s += [pier(128, 176, 26, 84), fish_table(40, 252)]
    s += [tree(x, y, r) for x, y, r in [(196, 124, 14), (330, 138, 13), (372, 128, 12)]]
    s += [wheat(40, 346, 140, 46), grain_silo(196, 250)]
    s += [house(300, 430, "#E0A23B"), house(120, 470, "#C24E2E")]
    # Shell Vault
    s += [vault(396, 258), coins(512, 336, 4), coins(530, 340, 3), coins(520, 352, 2)]
    # Exchange Bridge with booth and coins on each bank
    s += [bridge_v(740, 136, 246), booth(782, 100, TEAL, "balance"), coins(858, 156, 3), coins(770, 270, 3, "#9FD7E0")]
    # Harbour Wall with Sam's scroll, Maya's Cider Mill, Captain Coral's ship on the river
    s += [harbour_wall(560, 282, 100), scroll(668, 278), cider_mill(740, 268)]
    s += [barge(330, 205), _scaled(tall_ship, 590, 356, 0.65)]
    # Windmill Farm
    s += [windmill(700, 476), wheat(770, 500, 110, 54)]
    # Swim and Read: Captain Coral's fund for reading and swimming lessons
    s.append(_scaled(swim_and_read, 520, 760, 0.85))
    # Market Street: lesson 11 apple stall, then workshops
    s.append(f'<g transform="translate(-6 428)">{_stall(790, "#C24E2E", "#D2453A")}</g>')
    s += [crate(744, 630, "#D2453A"), crate(758, 612, "#D2453A")]
    s += [shop(900, 568, AMBER, "loaf"), engine_shop(976, 568), house(1136, 606, "#1F6B7A")]
    s += [bunting(870, 566, 1192, 560, 8)]
    # Top right village and trees
    s += [house(960, 150, "#C24E2E"), house(1040, 180, "#E0A23B"), house(1120, 140, "#1F6B7A")]
    s += [tree(x, y, r) for x, y, r in [(1010, 250, 14), (1170, 230, 16), (920, 130, 13), (230, 520, 13),
                                        (560, 150, 12), (450, 470, 12), (1000, 816, 12)]]
    s += [tuft(x, y) for x, y in [(160, 230), (420, 410), (600, 640), (900, 470), (860, 160), (1000, 790), (520, 760)]]
    return "\n".join(s)


# ================================================================ portrait (390 x PORTRAIT_H)

PORTRAIT_H = 2200
RIVER_P = [(300, -20), ((300, 130), (80, 110), (80, 260)), ((80, 410), (310, 370), (310, 520)),
           ((310, 670), (80, 630), (80, 780)), ((80, 930), (310, 890), (310, 1040)),
           ((310, 1190), (80, 1150), (80, 1300)), ((80, 1450), (310, 1410), (310, 1560)),
           ((310, 1710), (80, 1670), (80, 1820)), ((80, 1960), (200, 2020), (220, 2240))]
# Stones sit on the path up to its last bend, so extending the downstream tail never moves them.
STONES_P = points_along(RIVER_P[:-1], [0.07 + i * (0.90 / 11) for i in range(12)])
LABELS_P = [("Town Pier", 16, 216), ("Grain Silo", 226, 330), ("Shell Vault", 22, 494), ("Exchange Bridge", 214, 724),
            ("Cider Mill", 226, 948), ("Harbour Wall", 14, 1066), ("Coral's Ship", 250, 1060), ("Windmill Farm", 236, 1396),
            ("Swim and Read", 20, 1540), ("Market Street", 150, 1700), ("Engine Shop", 230, 1856)]

def portrait_illustration():
    d = _path_d(RIVER_P)
    s = [f'<rect width="390" height="{PORTRAIT_H}" fill="#F3EAD2"/>',
         '<ellipse cx="90" cy="440" rx="150" ry="110" fill="#E4ECC6"/>',
         '<ellipse cx="300" cy="930" rx="140" ry="120" fill="#E9EDCB"/>',
         '<ellipse cx="300" cy="1330" rx="150" ry="110" fill="#E4ECC6"/>',
         '<ellipse cx="90" cy="1500" rx="150" ry="100" fill="#E4ECC6"/>',
         '<path d="M 0 70 C 70 60, 140 80, 170 110 C 110 120, 50 118, 0 124 Z" fill="#C6DDA4"/>',
         '<rect x="0" y="1612" width="210" height="96" rx="20" fill="#E8D5AC"/>',
         river(d, 44)]
    # Town Pier and Grain Silo
    s += [f'<rect x="96" y="180" width="48" height="20" fill="#B9875A"/>', fish_table(14, 168), grain_silo(236, 152),
          wheat(220, 280, 130, 40), logs(300, 382)]
    # Shell Vault
    s += [vault(20, 392), coins(140, 462, 3), coins(150, 470, 2)]
    # Exchange Bridge: rotated to cross the diagonal river between stones 4 and 5
    s.append(f'<g transform="rotate(-48 192 650)">{bridge_v(192, 596, 704, 40)}</g>')
    s += [booth(302, 640, TEAL, "balance"), coins(56, 640, 3), coins(330, 718, 2, "#9FD7E0")]
    # Cider Mill, Harbour Wall with the scroll, Coral's Ship
    s += [cider_mill(250, 830), harbour_wall(16, 1012, 96), scroll(122, 1004), _scaled(tall_ship, 232, 1092, 0.55),
          duck(250, 1210), duck(268, 1216, flip=True)]
    # Windmill Farm
    s += [windmill(296, 1262), wheat(162, 1252, 70, 46),
          sacks(250, 1360, 2)]
    # Giving Garden
    s.append(_scaled(swim_and_read, 14, 1450, 0.85))
    # Market Street: apple stall, crates, workshops
    s.append(f'<g transform="translate(-576 1474)">{_stall(590, "#C24E2E", "#D2453A")}</g>')
    s += [crate(102, 1660, "#D2453A"), crate(132, 1664, "#D2453A")]
    s += [engine_shop(224, 1772)]
    s += [bunting(14, 1600, 200, 1600, 6), lanterns(214, 1758, 374, 1758)]
    # Downstream: houses, trees, signpost
    s += [house(40, 1900, "#1F6B7A"), house(300, 1930, "#C24E2E"), house(120, 2010, "#E0A23B"), house(300, 2100, "#1F6B7A"), signpost(90, 2150, right=False)]
    s += [tree(x, y, r) for x, y, r in [(360, 260, 12), (30, 640, 12), (370, 820, 11), (24, 1180, 12), (200, 1560, 12),
                                        (360, 1590, 12), (40, 1840, 12), (360, 2010, 13), (210, 1940, 11), (40, 2080, 13), (360, 2170, 12)]]
    s += [tuft(x, y) for x, y in [(160, 200), (60, 560), (350, 560), (130, 990), (360, 1120), (30, 1300), (200, 1710), (260, 2050)]]
    return "\n".join(s)
