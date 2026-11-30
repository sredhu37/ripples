"""Shared drawing parts for Ripples: palette, Otto poses, icons and the map illustration.

Every screen generator and the asset exporter import from here, so a change to
Otto or an icon lands everywhere on the next build.
"""

INK = "#2B2118"
FUR = "#8A5A3B"
FUR_SHADE = "#7A4B2E"
EAR_INNER = "#5E3A24"
MUZZLE = "#EBCFA6"
CHEEK = "#E89A80"
ACCENT = "#C24E2E"

FONT_HEAD = "font-family: Fredoka, 'Trebuchet MS', sans-serif"
FONT_BODY = "font-family: Nunito, 'Segoe UI', sans-serif"

FONTS_LINK = ('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700'
              '&amp;family=Nunito:wght@600;700;800&amp;display=swap">')


# ---------------------------------------------------------------- Otto

def _eyes(kind):
    if kind == "happy":
        return (f'<path d="M 55 58 Q 62 49 69 58" stroke="{INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
                f'<path d="M 91 58 Q 98 49 105 58" stroke="{INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>')
    dx, dy = {"open": (0, 0), "up": (-3, -4), "right": (3, 0)}[kind]
    out = ""
    for cx in (62, 98):
        out += (f'<circle cx="{cx + dx}" cy="{56 + dy}" r="6" fill="{INK}"/>'
                f'<circle cx="{cx + dx + 2}" cy="{54 + dy}" r="2" fill="#FFFFFF"/>')
    return out


def _mouth(kind):
    if kind == "open":
        return (f'<path d="M 69 76 Q 80 94 91 76 Z" fill="{INK}"/>'
                '<ellipse cx="80" cy="84.5" rx="5.5" ry="3" fill="#E07A6A"/>')
    if kind == "hmm":
        return f'<path d="M 75 80 Q 81 77 88 80" stroke="{INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
    if kind == "soft":
        return f'<path d="M 74 78 Q 80 83 86 78" stroke="{INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
    return f'<path d="M 72 77 Q 80 85 88 77" stroke="{INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/>'


def _head(eyes="open", mouth="smile", brows=False):
    brow = ""
    if brows:
        brow = (f'<path d="M 54 45 Q 61 40 68 43" stroke="{EAR_INNER}" stroke-width="3" fill="none" stroke-linecap="round"/>'
                f'<path d="M 92 43 Q 99 40 106 45" stroke="{EAR_INNER}" stroke-width="3" fill="none" stroke-linecap="round"/>')
    return (f'<circle cx="44" cy="30" r="12" fill="{FUR}"/><circle cx="44" cy="30" r="6" fill="{EAR_INNER}"/>'
            f'<circle cx="116" cy="30" r="12" fill="{FUR}"/><circle cx="116" cy="30" r="6" fill="{EAR_INNER}"/>'
            f'<ellipse cx="80" cy="60" rx="46" ry="40" fill="{FUR}"/>'
            f'<ellipse cx="80" cy="74" rx="34" ry="23" fill="{MUZZLE}"/>'
            + _eyes(eyes) + brow +
            f'<ellipse cx="80" cy="68" rx="8" ry="5.5" fill="{INK}"/>'
            + _mouth(mouth) +
            f'<circle cx="54" cy="76" r="6" fill="{CHEEK}" opacity="0.6"/><circle cx="106" cy="76" r="6" fill="{CHEEK}" opacity="0.6"/>'
            f'<path d="M 58 72 L 36 68 M 58 77 L 36 81 M 102 72 L 124 68 M 102 77 L 124 81" stroke="{EAR_INNER}" stroke-width="1.6" stroke-linecap="round"/>')


def _arm(cx, cy, rot, rx=10, ry=20):
    t = f' transform="rotate({rot} {cx} {cy})"' if rot else ""
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{FUR_SHADE}"{t}/>'


POSES = {
    "wave": dict(back="", front=_arm(38, 118, 25) + _arm(128, 86, -35), eyes="open", mouth="smile"),
    "point": dict(back="", front=_arm(40, 122, 15) + _arm(131, 90, 59, ry=22), eyes="right", mouth="smile"),
    "think": dict(back="", front=_arm(40, 122, 15) + _arm(112, 116, 35, ry=18), eyes="up", mouth="hmm",
                  over=f'<circle cx="101" cy="98" r="10" fill="{FUR_SHADE}"/>'
                       f'<circle cx="130" cy="24" r="3.5" fill="{FUR_SHADE}" opacity="0.5"/>'
                       f'<circle cx="140" cy="12" r="5" fill="{FUR_SHADE}" opacity="0.5"/>'),
    "encourage": dict(back="", front=f'<ellipse cx="68" cy="128" rx="12" ry="9" fill="{FUR_SHADE}"/>'
                                     f'<ellipse cx="92" cy="128" rx="12" ry="9" fill="{FUR_SHADE}"/>',
                      eyes="open", mouth="soft", brows=True, tilt=-8),
    "cheer": dict(back=_arm(26, 76, -25, ry=24) + _arm(134, 76, 25, ry=24), front="", eyes="happy", mouth="open"),
}

POSE_INFO = [
    ("wave", "Wave", "Greetings, the map, and pointing out the next stone."),
    ("point", "Point", "Introducing a story diagram or something on screen."),
    ("think", "Think", "Asking a question and waiting for the answer."),
    ("encourage", "Encourage", "After a wrong answer. Gentle, never sad or disappointed."),
    ("cheer", "Cheer", "Right answers and finished lessons."),
]


def otto(pose="wave", width=160, accent=ACCENT, label=None):
    """Full-body Otto, viewBox 160 x 180. `accent` may be a hex or a DC hole like {{accent}}."""
    p = POSES[pose]
    head = _head(p["eyes"], p["mouth"], p.get("brows", False))
    if p.get("tilt"):
        head = f'<g transform="rotate({p["tilt"]} 80 90)">{head}</g>'
    height = round(width * 180 / 160)
    aria = f'role="img" aria-label="{label}"' if label else 'aria-hidden="true"'
    return (f'<svg width="{width}" height="{height}" viewBox="0 0 160 180" {aria}>'
            f'<path d="M 118 150 C 150 140, 158 110, 146 92 C 140 112, 128 128, 108 134 Z" fill="{FUR_SHADE}"/>'
            + p["back"] +
            f'<ellipse cx="80" cy="128" rx="46" ry="44" fill="{FUR}"/>'
            f'<ellipse cx="80" cy="138" rx="30" ry="31" fill="{MUZZLE}"/>'
            f'<ellipse cx="60" cy="170" rx="14" ry="8" fill="{FUR_SHADE}"/>'
            f'<ellipse cx="100" cy="170" rx="14" ry="8" fill="{FUR_SHADE}"/>'
            + p["front"] +
            f'<path d="M 48 94 L 112 94 L 80 124 Z" fill="{accent}"/>'
            + head + p.get("over", "") +
            '</svg>')


def otto_avatar(size=64, ring="#F2C14E", label=None):
    """Head-only Otto inside a round badge, for sizes under 64 px."""
    aria = f'role="img" aria-label="{label}"' if label else 'aria-hidden="true"'
    return (f'<svg width="{size}" height="{size}" viewBox="20 6 120 120" {aria}>'
            f'<circle cx="80" cy="66" r="60" fill="{ring}"/>'
            f'<g transform="translate(0 8)">{_head()}</g></svg>')


# ---------------------------------------------------------------- icons
# Stroke icons on a 24 grid; `color` defaults to currentColor for export.

STROKE_ICONS = {
    "arrow-left": '<path d="M15 18l-6-6 6-6"/>',
    "arrow-right": '<path d="M5 12h14M13 6l6 6-6 6"/>',
    "arrow-up": '<path d="M12 19V5M5 12l7-7 7 7"/>',
    "arrow-down": '<path d="M12 5v14M19 12l-7 7-7-7"/>',
    "equals": '<path d="M5 9h14M5 15h14"/>',
    "check": '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    "lock": '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>',
    "speaker": '<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9.5 9.5 0 0 1 0 13"/>',
    "pin": '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    "unlock": '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 7.6-1.7"/>',
    "gear": '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    "medal": '<circle cx="12" cy="15" r="6"/><path d="M8.6 10.1L6 3h4.2l1.8 4.6M15.4 10.1L18 3h-4.2"/><path d="M12 12.6l.9 1.6 1.7.3-1.2 1.2.3 1.7-1.7-.8-1.7.8.3-1.7-1.2-1.2 1.7-.3z"/>',
    "timeline": '<path d="M3 18h18"/><circle cx="6" cy="18" r="1.6"/><circle cx="12" cy="18" r="1.6"/><circle cx="18" cy="18" r="1.6"/><path d="M12 14V4l6 2.5-6 2.5"/>',
    "globe": '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9M12 3C9.5 5.6 8.2 8.6 8.2 12s1.3 6.4 3.8 9"/>',
    "restart": '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4v4.5H9"/>',
    "chevron-right": '<path d="M9 5l7 7-7 7"/>',
    "plus": '<path d="M12 5v14M5 12h14"/>',
    "minus": '<path d="M5 12h14"/>',
    "bulb": '<path d="M9.5 18h5M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>',
    "speaker-off": '<path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M16 10l4 4M20 10l-4 4"/>',
    "chat": '<path d="M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-5 4v-4a1.5 1.5 0 0 1-1.5-1.5V6A1.5 1.5 0 0 1 5 4.5z"/>',
    "link-out": '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>',
}


def icon(name, size=24, color="currentColor", width=2.6):
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="{color}" '
            f'stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
            f'{STROKE_ICONS[name]}</svg>')


def shell(size=24):
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" aria-hidden="true">'
            f'<path d="M12 20.5 L3.5 9.5 C 6.5 3.5, 17.5 3.5, 20.5 9.5 Z" fill="#F2C14E" stroke="{INK}" stroke-width="1.6" stroke-linejoin="round"/>'
            f'<path d="M12 20.5 L8 6.2 M12 20.5 L12 5 M12 20.5 L16 6.2" stroke="{INK}" stroke-width="1.4" stroke-linecap="round"/></svg>')


APPLE_PATH = "M17 9 C 12 5, 4 8, 5 17 C 6 26, 12 31, 17 29 C 22 31, 28 26, 29 17 C 30 8, 22 5, 17 9 Z"


def apple(size=34):
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 34 34" aria-hidden="true">'
            f'<path d="{APPLE_PATH}" fill="#D2453A"/><path d="M17 9 L 18 3" stroke="#5E3A24" stroke-width="2.2" stroke-linecap="round"/>'
            '<path d="M18 6 C 21 2, 26 3, 27 5 C 24 8, 20 8, 18 6 Z" fill="#6FA765"/>'
            '<ellipse cx="11" cy="15" rx="2.5" ry="4" fill="#FFFFFF" opacity="0.35"/></svg>')


def shell_slot(size=24):
    """An empty shell slot: same outline as the shell, dashed and unfilled."""
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" aria-hidden="true">'
            f'<path d="M12 20.5 L3.5 9.5 C 6.5 3.5, 17.5 3.5, 20.5 9.5 Z" fill="#FFFDF7" stroke="#9C8B6E" stroke-width="1.6" '
            f'stroke-dasharray="2.6 2" stroke-linejoin="round"/></svg>')


def apple_gone(size=34):
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 34 34" aria-hidden="true">'
            f'<path d="{APPLE_PATH}" fill="none" stroke="#C3B490" stroke-width="2" stroke-dasharray="3 3"/></svg>')


def otter_buyer(size=34):
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 34 34" aria-hidden="true">'
            f'<circle cx="8" cy="9" r="4" fill="{FUR}"/><circle cx="26" cy="9" r="4" fill="{FUR}"/>'
            f'<ellipse cx="17" cy="18" rx="13" ry="12" fill="{FUR}"/><ellipse cx="17" cy="22.5" rx="9" ry="6.5" fill="{MUZZLE}"/>'
            f'<circle cx="12" cy="16" r="1.8" fill="{INK}"/><circle cx="22" cy="16" r="1.8" fill="{INK}"/>'
            f'<ellipse cx="17" cy="20.5" rx="2.6" ry="1.8" fill="{INK}"/></svg>')


def storm(width=60):
    return (f'<svg width="{width}" height="{round(width * 0.9)}" viewBox="0 0 60 54" aria-hidden="true">'
            '<path d="M16 34 C 6 34, 4 22, 13 20 C 13 10, 26 6, 31 14 C 35 8, 48 10, 47 20 C 56 20, 56 34, 46 34 Z" fill="#8E9AA6"/>'
            f'<path d="M30 30 L 24 42 L 31 42 L 27 52 L 38 38 L 31 38 L 35 30 Z" fill="#F2C14E" stroke="{INK}" stroke-width="1.2" stroke-linejoin="round"/></svg>')


def logo_mark(size=36, color="#1F6B7A"):
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 36 36" fill="none" aria-hidden="true">'
            f'<circle cx="18" cy="18" r="5" fill="{color}"/>'
            f'<circle cx="18" cy="18" r="10.5" stroke="{color}" stroke-width="3" opacity="0.6"/>'
            f'<circle cx="18" cy="18" r="16" stroke="{color}" stroke-width="2.5" opacity="0.3"/></svg>')


# ---------------------------------------------------------------- map illustration (1194 x 834)

RIVER = ("M -20 175 C 110 140, 220 255, 340 240 C 450 225, 520 280, 640 270 C 770 258, 880 250, 930 340 "
         "C 975 420, 900 500, 790 520 C 680 540, 560 520, 540 600 C 520 680, 610 740, 740 740 "
         "C 850 740, 900 700, 990 730 C 1060 752, 1120 800, 1220 850")
SEA = "M 760 834 C 860 790, 960 720, 1060 650 C 1120 610, 1160 570, 1194 550 L 1194 834 Z"

# Lesson stones: number, title, place, default status, centre x/y on the 1194 x 834 map.
LESSONS = [
    (1, "What is money?", "Otto's Den", "done", 183, 207,
     "Why shells, coins and paper money help us get the things we need."),
    (2, "Swap it!", "Otto's Den", "done", 387, 238,
     "How people traded with each other before money existed."),
    (3, "Needs or wants?", "Market Square", "done", 688, 266,
     "Sort the things we must have from the things we would like to have."),
    (4, "Why do prices change?", "Market Square", "current", 891, 295,
     "A storm hits the apple orchard. What happens at the market?"),
    (5, "Who pays for the bridge?", "Town Hall", "locked", 837, 507,
     "How a town shares money to build things that everyone uses."),
    (6, "The very first coins", "Town Hall", "locked", 654, 534,
     "Travel back in time to see how the very first coins were made."),
    (7, "Ships full of spices", "Harbor", "locked", 603, 711,
     "Why boats carried goods across the sea a long time ago."),
    (8, "Everyone is good at something", "Harbor", "locked", 830, 731,
     "How trading helps two towns end up with more than they could make alone."),
]

LANDMARK_LABELS = [("Otto's Den", 30, 310), ("Market Square", 672, 96), ("Town Hall", 588, 380), ("Harbor", 884, 626)]


def _house(x, y, roof):
    return (f'<ellipse cx="{x+22}" cy="{y+35}" rx="30" ry="5" fill="{INK}" opacity="0.08"/>'
            f'<rect x="{x}" y="{y}" width="44" height="34" fill="#FBF5E6"/>'
            f'<path d="M {x-6} {y+2} L {x+22} {y-22} L {x+50} {y+2} Z" fill="{roof}"/>'
            f'<rect x="{x+26}" y="{y+14}" width="11" height="20" rx="2" fill="{FUR}"/>'
            f'<rect x="{x+7}" y="{y+10}" width="10" height="10" rx="2" fill="#9FD7E0"/>')


def _tree(x, y, r):
    return (f'<ellipse cx="{x}" cy="{y+14}" rx="{r}" ry="4" fill="{INK}" opacity="0.08"/>'
            f'<rect x="{x-3}" y="{y}" width="6" height="14" fill="{FUR}"/>'
            f'<circle cx="{x}" cy="{y-4}" r="{r}" fill="#6FA765"/>'
            f'<circle cx="{x-r/3:.1f}" cy="{y-4-r/3:.1f}" r="{r/2.6:.1f}" fill="#93C47D"/>')


def _stall(x, color, goods):
    s = [f'<rect x="{x+4}" y="150" width="4" height="46" fill="{FUR}"/>',
         f'<rect x="{x+62}" y="150" width="4" height="46" fill="{FUR}"/>',
         f'<rect x="{x}" y="186" width="70" height="26" rx="4" fill="#C98B5A"/>',
         f'<rect x="{x}" y="200" width="70" height="12" rx="3" fill="#A9703F"/>']
    for i in range(4):
        c = color if i % 2 == 0 else "#FBF5E6"
        s.append(f'<rect x="{x-6+20.5*i}" y="138" width="20.5" height="24" fill="{c}"/>')
        s.append(f'<circle cx="{x-6+10.25+20.5*i}" cy="162" r="10.25" fill="{c}"/>')
    for i in range(3):
        s.append(f'<circle cx="{x+17+18*i}" cy="179" r="7" fill="{goods}"/>')
    return "".join(s)


def _wave(x, y):
    return f'<path d="M {x} {y} q 10 -8 20 0 t 20 0" stroke="#FFFFFF" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.55"/>'


def _tuft(x, y):
    return f'<path d="M {x} {y} l -4 -9 M {x} {y} l 0 -11 M {x} {y} l 4 -9" stroke="#8DBA74" stroke-width="2.5" stroke-linecap="round"/>'


def _town_hall():
    """Town Hall drawn in landscape-map coordinates (x 702-878, y 318-463)."""
    s = []
    s += [f'<ellipse cx="790" cy="463" rx="96" ry="8" fill="{INK}" opacity="0.1"/>',
          '<line x1="790" y1="318" x2="790" y2="336" stroke="#5E3A24" stroke-width="2"/>',
          '<path d="M 790 318 L 808 322 L 790 327 Z" fill="#F2C14E"/>',
          '<rect x="776" y="350" width="28" height="32" fill="#F7F0DE"/>',
          '<path d="M 772 352 L 790 334 L 808 352 Z" fill="#1F6B7A"/>',
          f'<circle cx="790" cy="365" r="8" fill="#FFFFFF" stroke="{INK}" stroke-width="2"/>',
          f'<path d="M 790 360 L 790 365 L 794 367" stroke="{INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
          f'<path d="M 716 392 L 790 368 L 864 392 Z" fill="{ACCENT}"/>',
          '<rect x="716" y="390" width="148" height="8" fill="#E5D8BA"/>',
          '<rect x="722" y="398" width="136" height="52" fill="#F7F0DE"/>']
    s += [f'<rect x="{x}" y="400" width="9" height="48" fill="#E5D8BA"/>' for x in (732, 754, 817, 839)]
    s += [f'<path d="M 780 450 L 780 424 A 10 10 0 0 1 800 424 L 800 450 Z" fill="{FUR}"/>',
          '<rect x="710" y="448" width="160" height="8" fill="#D8C7A2"/>',
          '<rect x="702" y="455" width="176" height="8" fill="#CDBB93"/>']
    return "".join(s)


def _market():
    """Plaza and three stalls in landscape-map coordinates (x 580-900, y 138-228)."""
    return ('<ellipse cx="740" cy="200" rx="160" ry="28" fill="#E8D5AC"/>'
            + _stall(610, ACCENT, "#D2453A") + _stall(705, "#E0A23B", "#F2C14E") + _stall(800, "#1F6B7A", "#9FD7E0"))


def map_illustration():
    """Inner SVG markup of the river map background (no outer <svg>)."""
    houses = [(70, 380, ACCENT), (180, 350, "#1F6B7A"), (300, 330, "#E0A23B"), (110, 480, "#1F6B7A"),
              (250, 470, ACCENT), (380, 410, ACCENT), (410, 505, "#E0A23B")]
    trees = [(40, 450, 16), (230, 312, 13), (470, 340, 15), (340, 525, 14), (30, 540, 14), (1010, 150, 18),
             (1090, 122, 15), (1160, 182, 17), (1130, 252, 14), (965, 215, 12), (560, 120, 14), (520, 180, 11), (450, 470, 12)]
    tufts = [(150, 300), (420, 300), (500, 420), (980, 560), (1060, 560), (620, 610), (700, 640), (880, 600), (600, 420), (860, 420)]
    s = ['<rect width="1194" height="834" fill="#F3EAD2"/>',
         '<ellipse cx="200" cy="700" rx="300" ry="160" fill="#E4ECC6"/>',
         '<ellipse cx="1080" cy="210" rx="210" ry="130" fill="#E4ECC6"/>',
         '<ellipse cx="770" cy="405" rx="170" ry="100" fill="#E4ECC6"/>',
         '<ellipse cx="260" cy="420" rx="230" ry="120" fill="#E9EDCB"/>',
         '<path d="M 0 96 C 110 70, 240 96, 300 136 C 200 150, 90 140, 0 150 Z" fill="#C6DDA4"/>',
         _market(),
         f'<path d="{SEA}" fill="none" stroke="#EFDDAE" stroke-width="40"/>',
         f'<path d="{RIVER}" fill="none" stroke="#E6D3A3" stroke-width="84" stroke-linecap="round"/>',
         f'<path d="{RIVER}" fill="none" stroke="#7CC6D3" stroke-width="60" stroke-linecap="round"/>',
         f'<path d="{RIVER}" fill="none" stroke="#A3D9E2" stroke-width="24" stroke-linecap="round" opacity="0.7"/>',
         f'<path d="{RIVER}" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="14 52" stroke-linecap="round" opacity="0.75"/>',
         f'<path d="{SEA}" fill="#3E93A6"/>']
    s += [_wave(x, y) for x, y in [(1000, 790), (1110, 720), (1140, 800), (900, 815), (1060, 690)]]
    s += ['<path d="M 20 300 C 30 236, 150 236, 166 300 Z" fill="#A8CF8A"/>',
          '<path d="M 74 300 L 74 280 A 19 19 0 0 1 112 280 L 112 300 Z" fill="#6B4A33"/>',
          f'<ellipse cx="93" cy="301" rx="80" ry="6" fill="{INK}" opacity="0.08"/>']
    s += [_house(*h) for h in houses] + [_tree(*t) for t in trees] + [_tuft(*t) for t in tufts]
    s.append(_town_hall())
    # Harbor
    s += ['<rect x="1012" y="650" width="22" height="128" fill="#B9875A"/>']
    s += [f'<line x1="1012" y1="{y}" x2="1034" y2="{y}" stroke="{FUR}" stroke-width="2"/>' for y in range(664, 778, 14)]
    s += [f'<rect x="1006" y="770" width="6" height="16" fill="{FUR}"/>', f'<rect x="1034" y="770" width="6" height="16" fill="{FUR}"/>',
          f'<path d="M 1052 742 L 1116 742 L 1104 760 L 1062 760 Z" fill="{FUR}"/>',
          '<line x1="1082" y1="742" x2="1082" y2="696" stroke="#5E3A24" stroke-width="3"/>',
          '<path d="M 1085 700 L 1085 738 L 1112 738 Z" fill="#FBF5E6"/>',
          f'<path d="M 1082 696 L 1096 700 L 1082 704 Z" fill="{ACCENT}"/>',
          f'<path d="M 904 806 L 956 806 L 946 820 L 914 820 Z" fill="{FUR}"/>',
          '<line x1="928" y1="806" x2="928" y2="772" stroke="#5E3A24" stroke-width="3"/>',
          '<path d="M 931 776 L 931 803 L 952 803 Z" fill="#F2C14E"/>',
          '<ellipse cx="1150" cy="700" rx="32" ry="10" fill="#8E8676"/>',
          '<path d="M 1138 698 L 1142 640 L 1158 640 L 1162 698 Z" fill="#FBF5E6"/>',
          f'<path d="M 1140.5 676 L 1141.5 660 L 1158.5 660 L 1159.5 676 Z" fill="{ACCENT}"/>',
          '<rect x="1141" y="628" width="18" height="13" fill="#F2C14E"/>',
          f'<path d="M 1137 630 L 1150 617 L 1163 630 Z" fill="{ACCENT}"/>']
    return "\n".join(s)


# ---------------------------------------------------------------- portrait map (390 x 1500), phone

RIVER_P_SEGMENTS = [(300, -20), ((300, 160), (80, 180), (80, 300)), ((80, 400), (310, 370), (310, 490)),
                    ((310, 610), (80, 570), (80, 710)), ((80, 830), (310, 790), (310, 930)),
                    ((310, 1050), (80, 1020), (90, 1150)), ((100, 1250), (220, 1300), (240, 1410))]
SEA_P = "M 0 1230 C 120 1200, 260 1262, 390 1190 L 390 1500 L 0 1500 Z"
STONE_FRACTIONS_P = [0.07, 0.16, 0.26, 0.36, 0.50, 0.60, 0.72, 0.82]
LANDMARK_LABELS_P = [("Otto's Den", 16, 166), ("Market Square", 214, 196), ("Town Hall", 236, 592), ("Harbor", 244, 1118)]
PORTRAIT_SIZE = (390, 1500)


def _path_d(segments):
    d = "M %d %d" % segments[0]
    for c1, c2, e in segments[1:]:
        d += " C %d %d, %d %d, %d %d" % (c1 + c2 + e)
    return d


def points_along(segments, fractions):
    """Points at the given fractions of arc length along a cubic bezier chain."""
    import math
    pts, start = [], segments[0]
    for c1, c2, e in segments[1:]:
        for i in range(200):
            t = i / 200
            pts.append(tuple((1 - t) ** 3 * start[k] + 3 * (1 - t) ** 2 * t * c1[k] + 3 * (1 - t) * t * t * c2[k] + t ** 3 * e[k]
                             for k in (0, 1)))
        start = e
    acc = [0.0]
    for a, b in zip(pts, pts[1:]):
        acc.append(acc[-1] + math.dist(a, b))
    out = []
    for f in fractions:
        i = min(range(len(acc)), key=lambda k: abs(acc[k] - f * acc[-1]))
        out.append((round(pts[i][0]), round(pts[i][1])))
    return out


STONES_P = points_along(RIVER_P_SEGMENTS, STONE_FRACTIONS_P)


def portrait_map_illustration():
    """Inner SVG markup of the phone river map, 390 x 1500 (no outer <svg>)."""
    river = _path_d(RIVER_P_SEGMENTS)
    houses = [(22, 400, ACCENT), (28, 562, "#1F6B7A"), (20, 880, "#E0A23B"), (100, 928, ACCENT), (300, 380, "#1F6B7A")]
    trees = [(352, 112, 14), (318, 176, 11), (48, 506, 13), (150, 30, 12), (360, 800, 14), (30, 1010, 13), (175, 990, 11),
             (370, 470, 12), (190, 1190, 12)]
    tufts = [(160, 230), (60, 650), (350, 560), (120, 860), (330, 1080), (40, 760), (250, 1180)]
    s = ['<rect width="390" height="1500" fill="#F3EAD2"/>',
         '<ellipse cx="90" cy="460" rx="140" ry="110" fill="#E9EDCB"/>',
         '<ellipse cx="300" cy="680" rx="150" ry="110" fill="#E4ECC6"/>',
         '<ellipse cx="70" cy="920" rx="140" ry="100" fill="#E9EDCB"/>',
         '<path d="M 0 60 C 80 50, 160 80, 190 120 C 120 130, 50 125, 0 130 Z" fill="#C6DDA4"/>',
         f'<g transform="translate(196 238) scale(0.66) translate(-580 -138)">{_market()}</g>',
         f'<path d="{SEA_P}" fill="none" stroke="#EFDDAE" stroke-width="36"/>',
         f'<path d="{river}" fill="none" stroke="#E6D3A3" stroke-width="62" stroke-linecap="round"/>',
         f'<path d="{river}" fill="none" stroke="#7CC6D3" stroke-width="44" stroke-linecap="round"/>',
         f'<path d="{river}" fill="none" stroke="#A3D9E2" stroke-width="18" stroke-linecap="round" opacity="0.7"/>',
         f'<path d="{river}" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-dasharray="12 44" stroke-linecap="round" opacity="0.75"/>',
         f'<path d="{SEA_P}" fill="#3E93A6"/>']
    s += [_wave(x, y) for x, y in [(40, 1290), (180, 1330), (300, 1300), (90, 1420), (260, 1450)]]
    s += ['<path d="M 16 160 C 26 104, 136 104, 150 160 Z" fill="#A8CF8A"/>',
          '<path d="M 66 160 L 66 142 A 17 17 0 0 1 100 142 L 100 160 Z" fill="#6B4A33"/>',
          f'<ellipse cx="83" cy="161" rx="72" ry="5" fill="{INK}" opacity="0.08"/>']
    s += [_house(*h) for h in houses] + [_tree(*t) for t in trees] + [_tuft(*t) for t in tufts]
    s.append(f'<g transform="translate(220 628) scale(0.82) translate(-702 -318)">{_town_hall()}</g>')
    s += ['<rect x="300" y="1196" width="18" height="110" fill="#B9875A"/>']
    s += [f'<line x1="300" y1="{y}" x2="318" y2="{y}" stroke="{FUR}" stroke-width="2"/>' for y in range(1210, 1306, 12)]
    s += [f'<path d="M 40 1340 L 100 1340 L 90 1356 L 50 1356 Z" fill="{FUR}"/>',
          '<line x1="68" y1="1340" x2="68" y2="1298" stroke="#5E3A24" stroke-width="3"/>',
          '<path d="M 71 1302 L 71 1336 L 96 1336 Z" fill="#FBF5E6"/>',
          f'<path d="M 68 1298 L 81 1302 L 68 1306 Z" fill="{ACCENT}"/>',
          f'<path d="M 170 1392 L 218 1392 L 209 1405 L 179 1405 Z" fill="{FUR}"/>',
          '<line x1="192" y1="1392" x2="192" y2="1360" stroke="#5E3A24" stroke-width="3"/>',
          '<path d="M 195 1364 L 195 1389 L 214 1389 Z" fill="#F2C14E"/>',
          '<ellipse cx="350" cy="1290" rx="28" ry="9" fill="#8E8676"/>',
          '<path d="M 339 1288 L 343 1236 L 357 1236 L 361 1288 Z" fill="#FBF5E6"/>',
          f'<path d="M 341.5 1268 L 342.5 1254 L 357.5 1254 L 358.5 1268 Z" fill="{ACCENT}"/>',
          '<rect x="342" y="1225" width="16" height="12" fill="#F2C14E"/>',
          f'<path d="M 338 1227 L 350 1215 L 362 1227 Z" fill="{ACCENT}"/>']
    return "\n".join(s)
