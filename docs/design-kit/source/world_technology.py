"""Group 6, "Technology": the last stretch of the river, from the first machines to AI, ending at the sea.

Friendly and hopeful. Each place shows its lesson's story: the ox plow beside the Steam Mill, bikes and clocks
on the Bike Factory line, counting beads by the Computer House, tape reels by post and cables on Cable Hill,
robot arms behind a light curtain in the Robot Workshop, apples and pears in the Idea Lab, the lamplighter's
ladder on Lamp Street. The river enters from the left (top on phone)
and, as the end of the journey, flows out into the sea at Lighthouse Point, echoing the harbor on the original map.

Coordinates: landscape 1194 x 834 (same stage as the original map), portrait 390 x PORTRAIT_H.
"""
from parts import _path_d, points_along
from scenery import (AMBER, TEAL, computer_house, easel, flowers, hill, house, lighthouse, music_notes, new_shop, river,
                     steam_mill, tree, tuft)
from scenery_story import (abacus, bike_factory, cable, cable_pole, idea_lab_learning, lamplighter_ladder, ox_plow,
                           post_cart, robot_workshop, street_lamp)

ID, NUMBER, TITLE = "technology", 6, "Technology"
CURRENT = 6  # stone shown as "up next" in the mockups: the Idea Lab

# slug, title, one-line summary (draft copy, to be replaced by the lesson authors)
LESSONS = [
    ("tools", "Tools to Steam", "From ox-pulled plows to the first steam engines."),
    ("massproduction", "Mass Production", "Clocks and bicycles built on a production line instead of by hand."),
    ("computers", "Computers", "From wooden counting beads to computers."),
    ("internet", "The Internet", "Data once went by post on tape. Now messages travel through cables."),
    ("automation", "Robots and Automation", "Robot arms weld and paint in a factory, behind a safety light curtain."),
    ("ai", "Artificial Intelligence", "A computer learns to tell an apple from a pear from many examples."),
    ("jobs", "Changing Jobs", "Someone once lit every street lamp by hand. Jobs keep changing."),
    ("humanedge", "The Human Edge", "What only people can do, like caring and imagining."),
]
PLACE_OF = {1: "Steam Mill", 2: "Bike Factory", 3: "Computer House", 4: "Cable Hill", 5: "Robot Workshop", 6: "Idea Lab",
            7: "Lamp Street", 8: "Lighthouse Point"}


def lesson_rows():
    """(n, title, place, status, slug, summary) in trail order, with mockup statuses."""
    rows = []
    for i, (slug, title, summary) in enumerate(LESSONS, start=1):
        status = "done" if i < CURRENT else "current" if i == CURRENT else "locked"
        rows.append((i, title, PLACE_OF[i], status, slug, summary))
    return rows


def _scaled(markup_fn, x, y, k, *args):
    return f'<g transform="translate({x} {y}) scale({k}) translate({-x} {-y})">{markup_fn(x, y, *args)}</g>'


def _wave(x, y):
    return f'<path d="M {x} {y} q 10 -8 20 0 t 20 0" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.55"/>'


def _sailboat(x, y):
    return (f'<path d="M {x} {y+14} L {x+52} {y+14} L {x+44} {y+26} L {x+8} {y+26} Z" fill="#8A5A3B"/>'
            f'<line x1="{x+26}" y1="{y+14}" x2="{x+26}" y2="{y-24}" stroke="#5E3A24" stroke-width="2.6"/>'
            f'<path d="M {x+29} {y-20} L {x+29} {y+10} L {x+50} {y+10} Z" fill="#FBF5E6"/>')


# ================================================================ landscape (1194 x 834)

ZONES = {"topBar": (0, 0, 1194, 84), "stoneCard": (0, 490, 470, 834), "otto": (950, 280, 1194, 540)}

RIVER_L = [(-30, 260), ((100, 250), (220, 150), (380, 160)), ((540, 170), (700, 130), (840, 190)),
           ((940, 240), (920, 380), (800, 420)), ((680, 460), (520, 420), (520, 540)),
           ((520, 650), (640, 720), (800, 730)), ((900, 736), (980, 760), (1060, 790))]
SEA_L = "M 960 834 C 1000 780, 1060 740, 1120 716 C 1150 704, 1176 698, 1194 694 L 1194 834 Z"
STONES_L = points_along(RIVER_L, [0.06 + i * (0.89 / 7) for i in range(8)])
LABELS_L = [("Steam Mill", 140, 318), ("Bike Factory", 366, 312), ("Computer House", 566, 312), ("Cable Hill", 876, 100),
            ("Robot Workshop", 776, 364), ("Idea Lab", 392, 456), ("Lamp Street", 700, 640), ("Lighthouse Point", 976, 556)]


def landscape_illustration():
    d = _path_d(RIVER_L)
    s = ['<rect width="1194" height="834" fill="#F3EAD2"/>',
         '<ellipse cx="150" cy="380" rx="230" ry="120" fill="#E4ECC6"/>',
         '<ellipse cx="200" cy="700" rx="300" ry="160" fill="#E9EDCB"/>',
         '<ellipse cx="790" cy="320" rx="110" ry="70" fill="#E4ECC6"/>',
         hill(1060, 240, 130, 50),
         '<rect x="690" y="546" width="220" height="92" rx="24" fill="#E8D5AC"/>',
         f'<path d="{SEA_L}" fill="none" stroke="#EFDDAE" stroke-width="36"/>',
         river(d),
         f'<path d="{SEA_L}" fill="#3E93A6"/>',
         _wave(1080, 790), _wave(1140, 750), _sailboat(1100, 774)]
    # Steam Mill
    s += [steam_mill(140, 220), ox_plow(-4, 332)]
    # Toy Factory
    s += [bike_factory(350, 214)]
    # Computer House
    s += [computer_house(590, 210), abacus(708, 254)]
    # Robot Workshop: robot arms paint a bike frame behind a safety light curtain
    s.append(robot_workshop(760, 270))
    # Cable Hill: tapes once went by post; now messages run through cables between houses
    s += [house(960, 160, "#C24E2E"), house(1130, 180, AMBER), cable_pole(1030, 230), cable_pole(1090, 244),
          cable(982, 150, 1024, 176), cable(1036, 176, 1083, 190), cable(1097, 190, 1152, 170), post_cart(964, 228)]
    # Idea Lab
    s += [idea_lab_learning(380, 352)]
    # Workshop Row: an old wheelwright beside newer workshops
    s += [street_lamp(712, 624), street_lamp(750, 624, lit=False), lamplighter_ladder(716, 624),
          new_shop(770, 560, TEAL, "gear"), new_shop(840, 560, AMBER, "screen")]
    # Lighthouse Point: where the river meets the sea
    s += [lighthouse(1150, 704), easel(1006, 600), music_notes(1066, 640), flowers(1040, 672), flowers(990, 676)]
    # village, trees, details
    s += [house(40, 430, "#1F6B7A"), house(240, 440, AMBER)]
    s += [tree(x, y, r) for x, y, r in [(260, 120, 12), (40, 200, 13), (520, 120, 12), (700, 110, 12), (560, 300, 11),
                                        (930, 460, 12), (560, 790, 13), (680, 800, 11), (860, 800, 12), (300, 470, 12)]]
    s += [tuft(x, y) for x, y in [(100, 330), (520, 380), (640, 640), (900, 700), (780, 790), (180, 460)]]
    return "\n".join(s)


# ================================================================ portrait (390 x PORTRAIT_H)

PORTRAIT_H = 1800
RIVER_P = [(300, -20), ((300, 140), (80, 140), (80, 290)), ((80, 450), (310, 420), (310, 580)),
           ((310, 740), (80, 720), (80, 880)), ((80, 1040), (310, 1010), (310, 1170)),
           ((310, 1330), (120, 1320), (120, 1460)), ((120, 1560), (200, 1620), (200, 1790))]
SEA_P = "M 0 1590 C 110 1560, 250 1620, 390 1570 L 390 1800 L 0 1800 Z"
# Stones sit on the path up to its last bend, so extending the downstream tail never moves them.
STONES_P = points_along(RIVER_P[:-1], [0.10 + i * (0.86 / 7) for i in range(8)])
LABELS_P = [("Steam Mill", 236, 300), ("Bike Factory", 232, 404), ("Computer House", 140, 556), ("Cable Hill", 14, 598),
            ("Robot Workshop", 236, 934), ("Idea Lab", 34, 1190), ("Lamp Street", 20, 1322), ("Lighthouse Point", 184, 1404)]


def portrait_illustration():
    d = _path_d(RIVER_P)
    s = [f'<rect width="390" height="{PORTRAIT_H}" fill="#F3EAD2"/>',
         '<ellipse cx="300" cy="240" rx="120" ry="100" fill="#E4ECC6"/>',
         '<ellipse cx="90" cy="540" rx="130" ry="90" fill="#E9EDCB"/>',
         hill(80, 760, 90, 40),
         '<ellipse cx="290" cy="880" rx="120" ry="90" fill="#E4ECC6"/>',
         '<rect x="8" y="1232" width="210" height="80" rx="20" fill="#E8D5AC"/>',
         f'<path d="{SEA_P}" fill="none" stroke="#EFDDAE" stroke-width="32"/>',
         river(d, 44),
         f'<path d="{SEA_P}" fill="#3E93A6"/>',
         _wave(40, 1660), _wave(240, 1700), _wave(120, 1750), _sailboat(250, 1640)]
    s += [_scaled(steam_mill, 214, 214, 0.85), _scaled(ox_plow, 6, 140, 0.6)]
    s += [_scaled(bike_factory, 204, 318, 0.85)]
    s += [computer_house(22, 480), _scaled(abacus, 146, 500, 0.8)]
    s += [house(14, 650, "#C24E2E"), house(130, 690, AMBER), cable_pole(90, 722), cable(36, 640, 84, 668), cable(97, 668, 152, 680),
          post_cart(24, 736)]
    s.append(_scaled(robot_workshop, 214, 806, 0.9))
    s += [idea_lab_learning(20, 1082)]
    s += [street_lamp(26, 1310), street_lamp(60, 1310, lit=False), lamplighter_ladder(30, 1310),
          new_shop(82, 1244, TEAL, "gear"), new_shop(148, 1244, AMBER, "screen")]
    s += [easel(232, 1446), music_notes(296, 1476), lighthouse(342, 1590), flowers(220, 1508), flowers(290, 1520)]
    s += [house(300, 1100, "#1F6B7A")]
    s += [tree(x, y, r) for x, y, r in [(30, 220, 12), (360, 420, 11), (200, 560, 11), (360, 760, 12),
                                        (200, 960, 11), (360, 1000, 12), (360, 1300, 12), (30, 1430, 12), (360, 1420, 11)]]
    s += [tuft(x, y) for x, y in [(180, 230), (40, 420), (240, 760), (60, 980), (220, 1180), (60, 1520)]]
    return "\n".join(s)
