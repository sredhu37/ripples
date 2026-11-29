"""Group 5, "History": the river runs past places that remember the past, from the Mughal gardens to today.

Calm by design: no battles, soldiers or weapons. Hard times appear as quiet places to remember (the Peace Table
where leaders sat down to talk, a peace garden with a promise wall and doves, an old broken bridge overgrown with flowers),
and the trail then crosses a rebuilt bridge on its way to the museum. Real places are suggested by architecture
and things (a domed garden palace, a camel and a tall ship with spices, a steam train, salt pans and spinning wheels), never by flags,
logos or people.

The river enters from the left (top on phone) and leaves to the right (bottom on phone).
Coordinates: landscape 1194 x 834 (same stage as the original map), portrait 390 x PORTRAIT_H.
"""
from parts import _path_d, points_along
from scenery import (AMBER, arch_bridge_v, charbagh, cloth_line, crane, dove, flowers, garden_palace, house,
                     lanterns, little_train, museum, promise_wall, river, signpost, spice_piles,
                     spinning_wheel, station, tall_ship, track, tree, tuft, crate)
from scenery_story import camel, footpath, peace_table, salt_pans

ID, NUMBER, TITLE = "history", 5, "History"
CURRENT = 7  # stone shown as "up next" in the mockups: the rebuilt bridge

# slug, title, one-line summary (draft copy, to be replaced by the lesson authors)
LESSONS = [
    ("mughals", "The Mughals", "Emperor Akbar's domes, roads and gardens."),
    ("spicetrade", "The Spice Trade", "A sack of pepper travels by camel and by sailing ship."),
    ("britishinindia", "The British in India", "New trade rules and railways change life for India's village weavers."),
    ("independence", "The Independence Movement", "Mahatma Gandhi's walk to the sea for salt, and the spinning wheel."),
    ("ww1", "World War 1", "One quarrel spreads across Europe. Afterwards, leaders sit at one open table to talk."),
    ("ww2", "World War 2 and Human Rights", "After a very hard time, the world writes down a promise of rights for every person."),
    ("rebuilding", "Rebuilding Europe", "Six countries share coal and steel and rebuild bridges together."),
    ("whyhistory", "Why History Matters", "A museum archive of old letters and stone seals."),
]
PLACE_OF = {1: "Garden Palace", 2: "Spice Port", 3: "Old Station", 4: "Salt Road", 5: "Peace Table",
            6: "Peace Garden", 7: "New Bridge", 8: "Museum"}


def lesson_rows():
    """(n, title, place, status, slug, summary) in trail order, with mockup statuses."""
    rows = []
    for i, (slug, title, summary) in enumerate(LESSONS, start=1):
        status = "done" if i < CURRENT else "current" if i == CURRENT else "locked"
        rows.append((i, title, PLACE_OF[i], status, slug, summary))
    return rows


def _scaled(markup_fn, x, y, k, *args):
    return f'<g transform="translate({x} {y}) scale({k}) translate({-x} {-y})">{markup_fn(x, y, *args)}</g>'


def _rotated(markup, cx, cy, deg):
    return f'<g transform="rotate({deg} {cx} {cy})">{markup}</g>'


# ================================================================ landscape (1194 x 834)

ZONES = {"topBar": (0, 0, 1194, 84), "stoneCard": (0, 490, 470, 834), "otto": (950, 280, 1194, 540)}

RIVER_L = [(-30, 300), ((100, 320), (200, 250), (300, 200)), ((400, 150), (520, 130), (620, 190)),
           ((720, 250), (700, 350), (780, 400)), ((860, 450), (900, 520), (820, 600)),
           ((740, 680), (600, 640), (560, 720)), ((540, 780), (760, 800), (900, 740)),
           ((1020, 690), (1120, 640), (1230, 640))]
STONES_L = points_along(RIVER_L, [0.07 + i * (0.83 / 7) for i in range(8)])
LABELS_L = [("Garden Palace", 40, 92), ("Spice Port", 314, 284), ("Old Station", 560, 376), ("Salt Road", 790, 200),
            ("Peace Table", 1060, 548), ("Peace Garden", 606, 436), ("New Bridge", 872, 652), ("Museum", 952, 790)]


def landscape_illustration():
    d = _path_d(RIVER_L)
    s = ['<rect width="1194" height="834" fill="#F3EAD2"/>',
         '<ellipse cx="160" cy="220" rx="220" ry="120" fill="#E4ECC6"/>',
         '<ellipse cx="200" cy="680" rx="300" ry="160" fill="#E9EDCB"/>',
         '<ellipse cx="1040" cy="190" rx="210" ry="120" fill="#E4ECC6"/>',
         '<ellipse cx="690" cy="520" rx="130" ry="90" fill="#E4ECC6"/>',
         river(d)]
    # Garden Palace and its four-part garden
    s += [garden_palace(36, 126), charbagh(168, 304, 124, 72)]
    # Spice Port: a tall ship on the river, spices on the bank
    s += [_scaled(tall_ship, 446, 100, 0.8), spice_piles(298, 238), crate(424, 246), crate(436, 230), camel(406, 286, 0.8)]
    # Old Station with a little train
    s += [station(560, 236), track(440, 676, 346), _scaled(little_train, 470, 320, 0.7)]
    # Salt Road: the walk from the weavers' village down to the salt pans by the water, with the spinning wheel
    s += [footpath([(1010, 214), (960, 250), (920, 290), (880, 312)]), salt_pans(812, 300, 104, 44), spinning_wheel(816, 244),
          house(1000, 150, AMBER), house(1080, 186, "#1F6B7A"), house(1150, 140, "#C24E2E"), spinning_wheel(1040, 224),
          cloth_line(990, 112, 1140, 106)]
    # Peace Table: the open round table where leaders sat down to talk, with lamps of remembering
    s += [peace_table(900, 548), flowers(1040, 630), flowers(880, 640)]
    # Peace Garden: promise wall, doves, lanterns; the old broken bridge just downstream
    s += [promise_wall(612, 512), dove(650, 478, 0.9), dove(700, 466, 0.8, flip=True), dove(752, 486, 0.9),
          lanterns(604, 504, 744, 500, 5)]
    s.append(arch_bridge_v(675, 612, 710, 46, broken=True))
    # New Bridge (rebuilt) and the Museum
    s += [arch_bridge_v(848, 712, 810, 46), flowers(800, 818)]
    s.append(_scaled(museum, 1072, 740, 0.82))
    # trees and details
    s += [house(40, 420, "#1F6B7A"), house(230, 440, AMBER), house(410, 420, "#C24E2E")]
    s += [tree(x, y, r) for x, y, r in [(250, 120, 12), (340, 110, 13), (700, 120, 12), (30, 300, 12), (480, 300, 12),
                                        (540, 450, 11), (560, 800, 13), (660, 800, 11), (930, 470, 12), (300, 470, 12)]]
    s += [tuft(x, y) for x, y in [(130, 400), (500, 380), (770, 640), (920, 700), (980, 820), (360, 420)]]
    return "\n".join(s)


# ================================================================ portrait (390 x PORTRAIT_H)

PORTRAIT_H = 1800
RIVER_P = [(80, -20), ((80, 130), (310, 140), (310, 290)), ((310, 450), (80, 420), (80, 580)),
           ((80, 740), (310, 720), (310, 880)), ((310, 1040), (80, 1010), (80, 1170)),
           ((80, 1330), (300, 1300), (300, 1460)), ((300, 1580), (200, 1690), (200, 1850))]
# Stones sit on the path up to its last bend, so extending the downstream tail never moves them.
STONES_P = points_along(RIVER_P[:-1], [0.11 + i * (0.85 / 7) for i in range(8)])
LABELS_P = [("Garden Palace", 14, 296), ("Spice Port", 14, 436), ("Old Station", 232, 604), ("Salt Road", 14, 872),
            ("Peace Table", 14, 1014), ("Peace Garden", 232, 1206), ("New Bridge", 14, 1306), ("Museum", 54, 1476)]


def portrait_illustration():
    d = _path_d(RIVER_P)
    s = [f'<rect width="390" height="{PORTRAIT_H}" fill="#F3EAD2"/>',
         '<ellipse cx="90" cy="240" rx="140" ry="100" fill="#E4ECC6"/>',
         '<ellipse cx="300" cy="540" rx="120" ry="90" fill="#E9EDCB"/>',
         '<ellipse cx="300" cy="1140" rx="120" ry="100" fill="#E4ECC6"/>',
         river(d, 44)]
    s += [_scaled(garden_palace, 14, 192, 0.78), charbagh(130, 228, 76, 48)]
    s += [_scaled(tall_ship, 190, 378, 0.6), spice_piles(16, 384), camel(140, 400, 0.7)]
    s += [_scaled(station, 228, 476, 0.8), track(196, 384, 572), _scaled(little_train, 236, 548, 0.55)]
    s += [salt_pans(14, 740, 110, 40), footpath([(160, 860), (120, 820), (76, 784)]), spinning_wheel(84, 812),
          spinning_wheel(134, 802), house(300, 650, AMBER), cloth_line(240, 660, 290, 656)]
    s.append(_scaled(peace_table, 14, 910, 0.9))
    s.append(_rotated(arch_bridge_v(250, 900, 990, 40, broken=True), 250, 945, -48))
    s += [promise_wall(240, 1100), dove(262, 1080, 0.8), dove(312, 1070, 0.75, flip=True), dove(350, 1088, 0.8)]
    s.append(_rotated(arch_bridge_v(160, 1250, 1336, 40), 160, 1293, 53))
    s += [crane(250, 1330)]
    s.append(_scaled(museum, 40, 1380, 0.8))
    s += [house(40, 1620, "#1F6B7A"), house(300, 1640, AMBER), signpost(90, 1770, right=False)]
    s += [tree(x, y, r) for x, y, r in [(350, 120, 12), (360, 330, 11), (30, 640, 12), (360, 800, 11), (200, 880, 11),
                                        (30, 1120, 12), (360, 1420, 12), (220, 1560, 12), (360, 1760, 11)]]
    s += [tuft(x, y) for x, y in [(200, 200), (40, 560), (260, 760), (220, 1040), (40, 1560), (250, 1700)]]
    return "\n".join(s)
