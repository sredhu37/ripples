"""Group 4, "Governments": the river runs through the old hill country where towns decide how to run themselves.

Neutral by design: every way of running a place gets a building of the same size, palette and care, with
lit windows, flowers and plain one-colour pennants (never real flags). Paired ideas sit side by side as
equals: the castle and the tall tower on Twin Hills, family plots and the shared field in Garden Valley.
The river enters from the left (top on phone) and leaves to the right (bottom on phone).

Coordinates: landscape 1194 x 834 (same stage as the original map), portrait 390 x PORTRAIT_H.
"""
from parts import _path_d, _town_hall, points_along
from scenery import (AMBER, TEAL, castle, council_house, counting_house, court, domed_bank, family_plots, flowers, hill,
                     house, lake_island, lookout, meeting_tree, pavilion, rescue_boat, river, shared_field, signpost,
                     tall_tower, tree, tuft, voting_tent)

ID, NUMBER, TITLE = "government", 4, "Governments"
CURRENT = 8  # stone shown as "up next" in the mockups

# slug, title, one-line summary (draft copy, to be replaced by the lesson authors)
LESSONS = [
    ("whygovernment", "Why Government?", "Why neighbours agree on rules and who looks after shared things."),
    ("elections", "How Leaders are Chosen", "Different places pick their leaders in different ways."),
    ("democracy", "Democracy", "Everyone gets a say, and the most votes decide."),
    ("monarchy", "Monarchy", "A king or queen leads, and the role passes down the family."),
    ("dictatorship", "Dictatorship", "One leader makes the decisions for everyone."),
    ("capitalism", "Capitalism", "Each family owns its own garden and sells what it grows."),
    ("communism", "Communism", "Everyone works one big field together and shares the harvest."),
    ("powertriangle", "The Power Triangle", "Who makes the rules, who carries them out, and who checks they are fair."),
    ("centralbanks", "Central Banks", "The bank for the banks, right in the middle of the river."),
    ("bailouts", "Bank bailouts", "When a bank is in trouble, who helps bail it out?"),
    ("deficit", "Deficits and national debt", "When a country spends more than it collects, it borrows the rest."),
    ("gdp", "GDP", "Everything a whole land makes in a year, seen from Lookout Hill."),
]
PLACE_OF = {1: "Meeting Tree", 2: "Voting Square", 3: "Voting Square", 4: "Twin Hills", 5: "Twin Hills",
            6: "Garden Valley", 7: "Garden Valley", 8: "Three Houses", 9: "Central Bank", 10: "Central Bank",
            11: "Counting House", 12: "Lookout Hill"}


def lesson_rows():
    """(n, title, place, status, slug, summary) in trail order, with mockup statuses."""
    rows = []
    for i, (slug, title, summary) in enumerate(LESSONS, start=1):
        status = "done" if i < CURRENT else "current" if i == CURRENT else "locked"
        rows.append((i, title, PLACE_OF[i], status, slug, summary))
    return rows


def _scaled(markup_fn, x, y, k, *args):
    return f'<g transform="translate({x} {y}) scale({k}) translate({-x} {-y})">{markup_fn(x, y, *args)}</g>'


def _triangle_path(points):
    (ax, ay), (bx, by), (cx, cy) = points
    return (f'<path d="M {ax} {ay} L {bx} {by} L {cx} {cy} Z" fill="none" stroke="#D8C7A2" stroke-width="10" '
            f'stroke-linejoin="round"/><path d="M {ax} {ay} L {bx} {by} L {cx} {cy} Z" fill="none" stroke="#E8D5AC" '
            f'stroke-width="5" stroke-dasharray="2 10" stroke-linecap="round" stroke-linejoin="round"/>')


# ================================================================ landscape (1194 x 834)

ZONES = {"topBar": (0, 0, 1194, 84), "stoneCard": (0, 490, 470, 834), "otto": (950, 280, 1194, 540)}

RIVER_L = [(-30, 170), ((120, 150), (200, 230), (320, 220)), ((440, 210), (500, 140), (640, 150)),
           ((780, 160), (900, 230), (880, 330)), ((860, 420), (720, 450), (620, 420)),
           ((520, 390), (470, 480), (540, 560)), ((610, 640), (700, 700), (830, 690)),
           ((960, 680), (1060, 640), (1230, 660))]
STONES_L = points_along(RIVER_L, [0.05 + i * (0.87 / 11) for i in range(12)])
LABELS_L = [("Meeting Tree", 62, 412), ("Voting Square", 298, 352), ("Twin Hills", 642, 344), ("Garden Valley", 966, 244),
            ("Three Houses", 606, 462), ("Central Bank", 642, 792), ("Counting House", 952, 576), ("Lookout Hill", 946, 772)]


def landscape_illustration():
    d = _path_d(RIVER_L)
    lake, island = lake_island(775, 722, 100, 58, 32, 62, 22)
    s = ['<rect width="1194" height="834" fill="#F3EAD2"/>',
         '<ellipse cx="160" cy="360" rx="230" ry="130" fill="#E4ECC6"/>',
         '<ellipse cx="200" cy="700" rx="300" ry="160" fill="#E9EDCB"/>',
         '<ellipse cx="1060" cy="190" rx="200" ry="120" fill="#E4ECC6"/>',
         hill(620, 312, 90, 40), hill(770, 312, 90, 40),
         '<rect x="590" y="476" width="256" height="166" rx="34" fill="#E8D5AC"/>',
         '<rect x="270" y="330" width="214" height="30" rx="14" fill="#E8D5AC"/>',
         hill(1110, 800, 120, 62),
         river(d), lake, island]
    # Meeting Tree
    s += [meeting_tree(150, 380, 46)]
    # Voting Square
    s += [voting_tent(270, 270), pavilion(382, 262)]
    # Twin Hills: castle and tall tower, same size and care
    s += [_scaled(castle, 572, 250, 0.8), _scaled(tall_tower, 722, 250, 0.8)]
    # Garden Valley: shared field and family plots side by side
    s += [_scaled(shared_field, 896, 120, 0.7), _scaled(family_plots, 1046, 120, 0.7)]
    # Three Houses: council (makes rules), mayor's hall (carries them out), court (checks), joined by a triangle path
    s += [_triangle_path([(644, 528), (794, 528), (720, 596)]),
          _scaled(council_house, 608, 488, 0.72), _scaled(court, 758, 488, 0.72),
          f'<g transform="translate(676 560) scale(0.5) translate(-702 -318)">{_town_hall()}</g>']
    # Central Bank on its island, with a rescue boat bailing out a leaky boat nearby
    s += [_scaled(domed_bank, 746, 716, 0.7), _scaled(rescue_boat, 930, 664, 0.7)]
    # Counting House
    s += [counting_house(846, 552)]
    # Lookout Hill
    s += [_scaled(lookout, 1090, 704, 0.8), signpost(1150, 612)]
    # village and trees
    s += [house(40, 460, AMBER), house(240, 440, "#1F6B7A"), house(420, 430, "#C24E2E")]
    s += [tree(x, y, r) for x, y, r in [(300, 120, 12), (380, 110, 13), (720, 110, 12), (860, 110, 11), (30, 270, 13),
                                        (500, 300, 12), (560, 790, 13), (900, 800, 12), (1000, 820, 11), (540, 680, 11)]]
    s += [tuft(x, y) for x, y in [(240, 300), (470, 400), (900, 450), (560, 640), (980, 700), (360, 440)]]
    s += [flowers(520, 380), flowers(870, 290), flowers(600, 650)]
    return "\n".join(s)


# ================================================================ portrait (390 x PORTRAIT_H)

PORTRAIT_H = 2300
RIVER_P = [(290, -20), ((290, 110), (90, 130), (90, 270)), ((90, 420), (310, 400), (310, 560)),
           ((310, 720), (80, 690), (80, 850)), ((80, 1010), (310, 980), (310, 1140)),
           ((310, 1300), (80, 1270), (80, 1430)), ((80, 1590), (300, 1560), (300, 1720)),
           ((300, 1880), (110, 1860), (110, 2000)), ((110, 2120), (200, 2220), (210, 2350))]
# Stones sit on the path up to its last bend, so extending the downstream tail never moves them.
STONES_P = points_along(RIVER_P[:-1], [0.06 + i * (0.88 / 11) for i in range(12)])
LABELS_P = [("Meeting Tree", 236, 268), ("Voting Square", 14, 534), ("Twin Hills", 26, 662), ("Garden Valley", 196, 898),
            ("Three Houses", 226, 1296), ("Central Bank", 254, 1440), ("Counting House", 16, 1748), ("Lookout Hill", 236, 2034)]


def portrait_illustration():
    d = _path_d(RIVER_P)
    lake, island = lake_island(150, 1450, 92, 52, 0, 0, 0)
    island = ('<ellipse cx="196" cy="1450" rx="50" ry="31" fill="#E6D3A3"/>'
              '<ellipse cx="196" cy="1450" rx="44" ry="26" fill="#C6DDA4"/>')
    s = [f'<rect width="390" height="{PORTRAIT_H}" fill="#F3EAD2"/>',
         '<ellipse cx="320" cy="200" rx="110" ry="100" fill="#E4ECC6"/>',
         '<ellipse cx="90" cy="440" rx="130" ry="90" fill="#E9EDCB"/>',
         hill(70, 640, 80, 34), hill(170, 640, 80, 34),
         '<ellipse cx="290" cy="840" rx="120" ry="90" fill="#E4ECC6"/>',
         '<ellipse cx="90" cy="1060" rx="120" ry="80" fill="#E9EDCB"/>',
         '<rect x="8" y="1128" width="168" height="144" rx="28" fill="#E8D5AC"/>',
         hill(320, 1980, 90, 60),
         river(d, 44), lake, island]
    s += [meeting_tree(318, 238, 38)]
    s += [voting_tent(16, 384), _scaled(pavilion, 110, 440, 0.8)]
    s += [_scaled(castle, 12, 572, 0.72), _scaled(tall_tower, 104, 572, 0.72)]
    s += [_scaled(family_plots, 200, 786, 0.8), _scaled(shared_field, 10, 1008, 0.8)]
    s += [_triangle_path([(44, 1168), (138, 1168), (90, 1230)]),
          _scaled(council_house, 16, 1140, 0.55), _scaled(court, 110, 1140, 0.55),
          f'<g transform="translate(62 1206) scale(0.32) translate(-702 -318)">{_town_hall()}</g>']
    s += [_scaled(domed_bank, 172, 1414, 0.56)]
    s += [counting_house(30, 1638)]
    s += [_scaled(lookout, 288, 1904, 0.8)]
    s += [house(40, 1880, AMBER), house(300, 2150, "#C24E2E"), house(40, 2200, "#1F6B7A"),
          signpost(320, 2270)]
    s += [tree(x, y, r) for x, y, r in [(350, 340, 12), (30, 220, 12), (360, 640, 11), (30, 780, 12), (360, 1000, 11),
                                        (30, 1320, 12), (360, 1560, 12), (200, 1640, 11), (360, 1780, 12), (30, 2060, 12),
                                        (200, 2120, 11)]]
    s += [tuft(x, y) for x, y in [(200, 200), (40, 330), (250, 720), (220, 1180), (40, 1540), (230, 1990)]]
    return "\n".join(s)
