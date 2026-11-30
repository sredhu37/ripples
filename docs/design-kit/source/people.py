"""The people of Ripple Town: eleven recurring characters, drawn as layered SVG rigs.

Every figure shares one construction so the set reads as one family: a shaped face with a soft chin, eyes with
whites, coloured irises and highlights, tapered brows, a small nose line and tinted lips. They differ in height,
build, age, hair, clothes and one signature detail, so each person is recognisable as a silhouette and as a
small portrait. Skin tones run from fair to warm medium brown.

Coordinate system: viewBox 0 0 200 300, feet on y = 292, figure centred on x = 100.
Layer ids (prefixed with the person's id, e.g. finn-head) are stable so scenes can animate parts:
  shadow, legs, body, arm-left, arm-right (rotate around data-pivot), head (rotate around data-pivot),
  hair-back, face, expr-<name> (one per expression; all but one hidden), hair-front, extras.
Left and right are the viewer's.
"""
import math
from dataclasses import dataclass, field

from parts import INK

GROUND = 292
CX = 100
EXPRESSIONS = ["happy", "curious", "worried", "excited"]
BLUSH = "#F08C78"


@dataclass
class Person:
    id: str
    name: str
    blurb: str          # one line of personality, shown on the sheet
    age: str
    height: int         # top of the head (not the hair) to the soles
    head: tuple         # half width, half height of the face
    width: int          # shoulder width
    waist: float        # side curve of the body: negative pulls the waist in, positive rounds it out
    skin: str
    skin_dark: str
    hair: str
    hair_dark: str
    iris: str
    lips: str
    top: str
    top_dark: str
    legs: str
    shoes: str
    bg: str             # portrait background
    outfit: str = "plain"
    hair_style: str = ""
    sleeve: float = 1.0  # sleeve length as a share of the arm
    arms: tuple = (6, 6)  # degrees from hanging; positive swings outwards
    extras: dict = field(default_factory=dict)


FAIR, FAIR_D = "#FBDCC6", "#EDB797"
LIGHT, LIGHT_D = "#F5CFB0", "#E2AA86"
OLIVE, OLIVE_D = "#EEC39E", "#D49E77"
TAN, TAN_D = "#E6B48C", "#CC9168"
MEDIUM, MEDIUM_D = "#D8A077", "#BC8058"
WARM, WARM_D = "#C98E63", "#AC7148"

CAST = [
    Person("finn", "Finn", "Fisher, tinkerer, always has a plan", "30s", 268, (31, 36), 66, 2, FAIR, FAIR_D,
           "#D9773A", "#B95E28", "#4A86B0", "#B8574A", "#2F6E94", "#245878", "#8A6A52", "#4A3328", "#DCEEF1", "stripes",
           "beanie", extras={"beanie": "#F2B544", "beanie_dark": "#DD9B2C", "freckles": True}),
    Person("bea", "Bea", "Baker, warm, counts every crumb", "30s", 246, (30, 35), 56, -4, TAN, TAN_D,
           "#7A4A2A", "#5E3820", "#7A5230", "#C9594C", "#EE7E64", "#D86A52", "#EE7E64", "#B65A44", "#FBE3D9", "dress",
           "bun", sleeve=0.45, extras={"scarf": "#F6C64E", "lashes": True}),
    Person("sam", "Sam", "Shoemaker, patient, quietly funny", "50s", 250, (31, 36), 68, 3, LIGHT, LIGHT_D,
           "#D8D4CC", "#B4AEA4", "#6A87A0", "#B0604E", "#F8F3E8", "#E2D8C2", "#6E7380", "#4A3328", "#EFE7D6", "vest",
           "silver", sleeve=0.6, extras={"vest": "#9A6A42", "vest_dark": "#7D5332", "specs": "#7D5332"}),
    Person("pim", "Pim", "Neighbour, kind, remembers everything", "70s", 246, (30, 36), 60, 0, LIGHT, LIGHT_D,
           "#F3F0EA", "#CFC9BE", "#6B4A35", "#B0604E", "#86CBD6", "#62B0BD", "#D3BF98", "#5B4C3C", "#E3F1F3", "cardigan",
           "cap", extras={"cap": "#9A7656", "cap_dark": "#7C5C40", "lines": True}),
    Person("moss", "Moss", "Mayor, big ideas, bigger laugh", "40s", 274, (32, 37), 76, 4, WARM, WARM_D,
           "#3A2A20", "#261A12", "#5A3A24", "#A8543F", "#F8F3E8", "#E2D8C2", "#38405A", "#2B2118", "#E4ECC6", "vest",
           "sidepart", sleeve=1.0, arms=(10, 10), extras={"vest": "#4C9A67", "vest_dark": "#3A7D51", "bowtie": "#D8513A"}),
    Person("pip", "Pip", "Eight years old, curious, saving up", "8", 192, (35, 37), 54, 0, TAN, TAN_D,
           "#8A4F2A", "#6C3B1E", "#7A4A2A", "#D0614F", "#F6C64E", "#E0AC35", "#2585A0", "#D8513A", "#FBEFCB", "overalls",
           "puffs", sleeve=0.4, arms=(8, 150), extras={"ties": "#EE7E64", "freckles": True, "lashes": True}),
    Person("clara", "Clara", "Fruit seller, quick, loves a challenge", "20s", 250, (30, 35), 56, -4, FAIR, FAIR_D,
           "#C4552C", "#9E401E", "#5E8C4A", "#D0544A", "#E2554A", "#C4443A", "#4A6A8A", "#2B2118", "#FBE9E2", "plain",
           "ponytail", sleeve=0.55, arms=(6, 12), extras={"band": "#7DB56E", "freckles": True, "lashes": True}),
    Person("luca", "Luca", "New in town, stylish, friendly rival", "20s", 262, (30, 36), 66, 0, OLIVE, OLIVE_D,
           "#5A3A22", "#40281A", "#6A4426", "#B0604E", "#A8DCE5", "#86CBD6", "#2F3A4E", "#7A5238", "#E3F1F3", "scarf",
           "wavy", extras={"scarf": "#F2B544", "scarf_dark": "#DD9B2C"}),
    Person("leo", "Leo", "Teen helper, eager, learns fast", "16", 256, (29, 35), 60, 0, MEDIUM, MEDIUM_D,
           "#3A281C", "#281A10", "#5A3A24", "#A8543F", "#7E5BBE", "#6848A4", "#2F4A6E", "#F7F1E2", "#EDE6F6", "hoodie",
           "curls", extras={"phones": "#1F8A9A"}),
    Person("maya", "Maya", "Farmer, plans for every season", "30s", 248, (30, 35), 56, -4, MEDIUM, MEDIUM_D,
           "#2E211A", "#1E1510", "#5A3A24", "#C2564A", "#F2B544", "#DD9B2C", "#7A8A44", "#6B4A35", "#FBEFCB", "collar",
           "braid", sleeve=0.6, extras={"hoops": "#E8A93A", "lashes": True}),
    Person("mira", "Mira", "Investor, sharp, asks good questions", "40s", 244, (30, 35), 58, -3, FAIR, FAIR_D,
           "#E9C47C", "#CDA35A", "#5D7FA3", "#C9504A", "#238394", "#1A6878", "#2F3646", "#2B2118", "#E3F1F3", "blazer",
           "bob", extras={"glasses": "#D8513A", "inner": "#FBF5E6", "lashes": True}),
]
BY_ID = {p.id: p for p in CAST}


def _f(v):
    return f"{v:.1f}".rstrip("0").rstrip(".")


# ---------------------------------------------------------------- geometry

def frame(p):
    rx, ry = p.head
    top = GROUND - p.height
    cy = top + ry * 0.94
    shoulder = cy + ry + 7
    body = GROUND - shoulder
    torso = body * 0.42
    hip = shoulder + torso
    return {"rx": rx, "ry": ry, "top": top, "cy": cy, "sy": shoulder, "hy": hip, "torso": torso, "leg": GROUND - 8 - hip}


def _torso_path(p, g):
    w = p.width / 2
    hw = p.width * (0.92 if p.waist >= 0 else 0.86) / 2
    sy, hy, b = g["sy"], g["hy"], p.waist
    t = g["torso"]
    return (f"M {_f(CX - w)} {_f(sy + 12)} Q {_f(CX - w)} {_f(sy)} {_f(CX - w + 14)} {_f(sy)} L {_f(CX + w - 14)} {_f(sy)} "
            f"Q {_f(CX + w)} {_f(sy)} {_f(CX + w)} {_f(sy + 12)} C {_f(CX + w + b)} {_f(sy + t * 0.5)} {_f(CX + hw + b)} {_f(hy - t * 0.2)} {_f(CX + hw)} {_f(hy)} "
            f"L {_f(CX - hw)} {_f(hy)} C {_f(CX - hw - b)} {_f(hy - t * 0.2)} {_f(CX - w - b)} {_f(sy + t * 0.5)} {_f(CX - w)} {_f(sy + 12)} Z")


def _width_at(p, g, y):
    k = (y - g["sy"]) / max(1, g["hy"] - g["sy"])
    hw = p.width * (0.92 if p.waist >= 0 else 0.86)
    return p.width + (hw - p.width) * k + p.waist * 2 * (1 - abs(k - 0.5) * 2) * 0.8


# ---------------------------------------------------------------- body parts

def legs(p, g):
    hy, leg = g["hy"], g["leg"]
    lw = max(13, p.width * 0.22)
    gap = 3
    out = []
    for s in (-1, 1):
        x = CX + s * (gap / 2 + lw / 2) - lw / 2
        if p.outfit == "dress":
            out.append(f'<rect x="{_f(x + 2.5)}" y="{_f(hy)}" width="{_f(lw - 5)}" height="{_f(leg + 2)}" rx="5" fill="{p.skin}"/>')
        else:
            out.append(f'<rect x="{_f(x)}" y="{_f(hy - 6)}" width="{_f(lw)}" height="{_f(leg + 8)}" rx="6.5" fill="{p.legs}"/>')
    if p.outfit != "dress":
        out.append(f'<rect x="{_f(CX + gap / 2 + lw - 4)}" y="{_f(hy)}" width="4" height="{_f(leg)}" rx="2" fill="{INK}" opacity="0.08"/>')
    for s in (-1, 1):
        x = CX + s * (gap / 2 + lw / 2)
        out.append(f'<path d="M {_f(x - lw / 2 - 1)} {GROUND} Q {_f(x - lw / 2 - 1)} {GROUND - 11} {_f(x)} {GROUND - 11} '
                   f'Q {_f(x + lw / 2 + 4 * s + 1)} {GROUND - 11} {_f(x + lw / 2 + 4 * s + 2)} {GROUND} Z" fill="{p.shoes}"/>'
                   f'<path d="M {_f(x - lw / 2 + 2)} {GROUND - 7} Q {_f(x)} {GROUND - 10} {_f(x + 3)} {GROUND - 9}" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="1.6" fill="none" stroke-linecap="round"/>')
    return "".join(out)


def arm(p, g, side, rest=False):
    """One arm as a capsule hanging from the shoulder, rotated `angle` degrees outwards (6 degrees when `rest`)."""
    s = -1 if side == "left" else 1
    sx = CX + s * (p.width / 2 - 7)
    sy = g["sy"] + 7
    length = g["torso"] * 0.98 + 8
    w = 13 if p.age == "8" else (13 if p.waist < 0 else 14.5)
    angle = 6 if rest else p.arms[0 if side == "left" else 1]
    sleeve_len = length * p.sleeve
    hand = f'<circle cx="{_f(sx)}" cy="{_f(sy + length)}" r="{_f(w * 0.56)}" fill="{p.skin}"/>'
    skin = f'<rect x="{_f(sx - w / 2 + 1)}" y="{_f(sy)}" width="{_f(w - 2)}" height="{_f(length)}" rx="{_f(w / 2)}" fill="{p.skin}"/>'
    cloth = f'<rect x="{_f(sx - w / 2)}" y="{_f(sy - 4)}" width="{w}" height="{_f(sleeve_len + 4)}" rx="{_f(w / 2)}" fill="{p.top}"/>'
    cuff = ""
    if p.sleeve < 1:
        cuff = f'<rect x="{_f(sx - w / 2 - 0.5)}" y="{_f(sy + sleeve_len - 5)}" width="{w + 1}" height="6" rx="3" fill="{p.top_dark}"/>'
    rot = -s * angle
    return (f'<g id="{p.id}-arm-{side}" data-pivot="{_f(sx)} {_f(sy)}" transform="rotate({_f(rot)} {_f(sx)} {_f(sy)})">'
            f'{skin}{cloth}{cuff}{hand}</g>')


def body(p, g):
    sy, hy = g["sy"], g["hy"]
    ry, cy = p.head[1], g["cy"]
    t = g["torso"]
    neck = f'<rect x="{CX - 7}" y="{_f(cy + ry * 0.55)}" width="14" height="{_f(sy - cy - ry * 0.55 + 8)}" rx="5" fill="{p.skin_dark}"/>'
    out = [neck]
    if p.outfit == "dress":
        skirt_y = hy + g["leg"] * 0.52
        w2 = p.width * 1.25 / 2
        out.append(f'<path d="M {_f(CX - p.width * 0.43)} {_f(hy - 4)} L {_f(CX - w2)} {_f(skirt_y)} Q {CX} {_f(skirt_y + 8)} {_f(CX + w2)} {_f(skirt_y)} '
                   f'L {_f(CX + p.width * 0.43)} {_f(hy - 4)} Z" fill="{p.top}"/>'
                   f'<path d="M {_f(CX + 6)} {_f(hy)} L {_f(CX + w2 - 6)} {_f(skirt_y + 1)} L {_f(CX + w2)} {_f(skirt_y)} L {_f(CX + p.width * 0.43)} {_f(hy - 4)} Z" fill="{p.top_dark}" opacity="0.6"/>')
    out.append(f'<path d="{_torso_path(p, g)}" fill="{p.top}"/>')
    out.append(f'<path d="M {_f(CX + p.width / 2 - 2)} {_f(sy + 14)} C {_f(CX + p.width / 2 + p.waist)} {_f(sy + t * 0.5)} {_f(CX + p.width * 0.43 + p.waist)} {_f(hy - t * 0.2)} {_f(CX + p.width * 0.42)} {_f(hy)} '
               f'L {_f(CX + p.width * 0.32)} {_f(hy)} C {_f(CX + p.width * 0.36)} {_f(sy + t * 0.6)} {_f(CX + p.width * 0.4)} {_f(sy + t * 0.3)} {_f(CX + p.width / 2 - 2)} {_f(sy + 14)} Z" '
               f'fill="{INK}" opacity="0.07"/>')
    x = p.extras
    if p.outfit == "stripes":
        for i in range(1, 6):
            y = sy + 10 + i * (t - 12) / 6
            w = _width_at(p, g, y) - 2
            out.append(f'<rect x="{_f(CX - w / 2)}" y="{_f(y)}" width="{_f(w)}" height="5" fill="#FBF5E6" opacity="0.95"/>')
        out.append(f'<path d="M {CX - 12} {_f(sy)} Q {CX} {_f(sy + 9)} {CX + 12} {_f(sy)}" fill="{p.top_dark}"/>')
    elif p.outfit == "dress":
        out.append(f'<path d="M {CX - 14} {_f(sy - 1)} Q {CX} {_f(sy + 16)} {CX + 14} {_f(sy - 1)} Q {CX} {_f(sy + 6)} {CX - 14} {_f(sy - 1)} Z" fill="#FFF8EE"/>')
        out.append(f'<rect x="{_f(CX - p.width * 0.42)}" y="{_f(hy - 9)}" width="{_f(p.width * 0.84)}" height="7" rx="3.5" fill="{p.top_dark}"/>')
        out.append(f'<circle cx="{_f(CX + p.width * 0.3)}" cy="{_f(hy - 5.5)}" r="4" fill="{x["scarf"]}"/>')
    elif p.outfit == "vest":
        w = p.width / 2
        out.append(f'<path d="M {_f(CX - w + 4)} {_f(sy + 4)} Q {_f(CX - w + 2)} {_f(sy)} {_f(CX - 10)} {_f(sy)} L {CX} {_f(sy + t * 0.42)} '
                   f'L {_f(CX + 10)} {_f(sy)} Q {_f(CX + w - 2)} {_f(sy)} {_f(CX + w - 4)} {_f(sy + 4)} '
                   f'C {_f(CX + w + p.waist)} {_f(sy + t * 0.5)} {_f(CX + w * 0.92 + p.waist)} {_f(hy - t * 0.12)} {_f(CX + w * 0.92)} {_f(hy + 2)} '
                   f'L {_f(CX - w * 0.92)} {_f(hy + 2)} C {_f(CX - w * 0.92 - p.waist)} {_f(hy - t * 0.12)} {_f(CX - w - p.waist)} {_f(sy + t * 0.5)} {_f(CX - w + 4)} {_f(sy + 4)} Z" '
                   f'fill="{x["vest"]}"/>')
        out.append(f'<path d="M {CX} {_f(sy + t * 0.42)} L {CX} {_f(hy + 2)}" stroke="{x["vest_dark"]}" stroke-width="2"/>')
        for i in range(3):
            out.append(f'<circle cx="{CX + 5}" cy="{_f(sy + t * (0.52 + i * 0.15))}" r="2.3" fill="{x["vest_dark"]}"/>')
        out.append(f'<path d="M {CX - 10} {_f(sy)} L {CX - 3} {_f(sy + 9)} L {CX} {_f(sy + 2)} L {CX + 3} {_f(sy + 9)} L {CX + 10} {_f(sy)} Z" fill="{p.top_dark}"/>')
        if x.get("bowtie"):
            by = sy + 6
            out.append(f'<path d="M {CX} {_f(by)} L {CX - 10} {_f(by - 6)} L {CX - 10} {_f(by + 6)} Z M {CX} {_f(by)} L {CX + 10} {_f(by - 6)} L {CX + 10} {_f(by + 6)} Z" fill="{x["bowtie"]}"/>'
                       f'<circle cx="{CX}" cy="{_f(by)}" r="3.2" fill="{x["bowtie"]}"/>')
        else:
            out.append(f'<rect x="{_f(CX - w + 10)}" y="{_f(sy + t * 0.3)}" width="11" height="2.5" rx="1.2" fill="{x["vest_dark"]}"/>')
    elif p.outfit == "cardigan":
        out.append(f'<path d="M {CX - 9} {_f(sy)} L {CX} {_f(sy + t * 0.5)} L {CX + 9} {_f(sy)} Z" fill="#FBF5E6"/>')
        out.append(f'<path d="M {CX} {_f(sy + t * 0.5)} L {CX} {_f(hy)}" stroke="{p.top_dark}" stroke-width="2.4"/>')
        for i in range(3):
            out.append(f'<circle cx="{CX + 4}" cy="{_f(sy + t * (0.58 + i * 0.13))}" r="2.2" fill="#FBF5E6"/>')
        for s in (-1, 1):
            out.append(f'<rect x="{_f(CX + s * 14 - 7)}" y="{_f(hy - t * 0.3)}" width="14" height="11" rx="3" fill="{p.top_dark}"/>')
    elif p.outfit == "overalls":
        bib_top = sy + t * 0.35
        out.append(f'<rect x="{CX - 17}" y="{_f(bib_top)}" width="34" height="{_f(hy - bib_top + 4)}" rx="5" fill="{p.legs}"/>')
        for s in (-1, 1):
            out.append(f'<path d="M {_f(CX + s * 13)} {_f(bib_top + 2)} L {_f(CX + s * (p.width / 2 - 8))} {_f(sy + 1)}" stroke="{p.legs}" stroke-width="7" stroke-linecap="round"/>')
            out.append(f'<circle cx="{_f(CX + s * 11)}" cy="{_f(bib_top + 6)}" r="2.6" fill="{p.top}"/>')
        out.append(f'<path d="M {CX - 6} {_f(bib_top + 14)} h 12 v 7 q -6 3 -12 0 Z" fill="#FFFFFF" opacity="0.25"/>')
        out.append(f'<rect x="{_f(CX - p.width * 0.45)}" y="{_f(hy - 6)}" width="{_f(p.width * 0.9)}" height="10" rx="4" fill="{p.legs}"/>')
    elif p.outfit == "hoodie":
        out.append(f'<path d="M {CX - 22} {_f(sy + 2)} Q {CX} {_f(sy - 12)} {CX + 22} {_f(sy + 2)} Q {CX} {_f(sy + 13)} {CX - 22} {_f(sy + 2)} Z" fill="{p.top_dark}"/>')
        out.append(f'<path d="M {CX - 6} {_f(sy + 8)} L {CX - 7} {_f(sy + 28)} M {CX + 6} {_f(sy + 8)} L {CX + 7} {_f(sy + 28)}" stroke="#FBF5E6" stroke-width="2.4" stroke-linecap="round"/>')
        out.append(f'<path d="M {CX - 19} {_f(hy - 24)} L {CX + 19} {_f(hy - 24)} L {CX + 22} {_f(hy - 6)} L {CX - 22} {_f(hy - 6)} Z" fill="{p.top_dark}"/>')
        ph = x["phones"]
        out.append(f'<path d="M {CX - 20} {_f(sy + 4)} Q {CX} {_f(sy + 19)} {CX + 20} {_f(sy + 4)}" stroke="{ph}" stroke-width="4.5" fill="none" stroke-linecap="round"/>'
                   f'<rect x="{CX - 28}" y="{_f(sy - 5)}" width="12" height="15" rx="5" fill="{ph}"/><rect x="{CX + 16}" y="{_f(sy - 5)}" width="12" height="15" rx="5" fill="{ph}"/>')
    elif p.outfit == "collar":
        out.append(f'<path d="M {CX - 13} {_f(sy - 1)} L {CX} {_f(sy + 12)} L {CX + 13} {_f(sy - 1)} L {CX + 6} {_f(sy + 14)} L {CX} {_f(sy + 10)} L {CX - 6} {_f(sy + 14)} Z" fill="{p.top_dark}"/>')
        for i in range(3):
            out.append(f'<circle cx="{CX}" cy="{_f(sy + 20 + i * 13)}" r="2" fill="{p.top_dark}"/>')
        out.append(f'<rect x="{_f(CX - p.width * 0.43)}" y="{_f(hy - 6)}" width="{_f(p.width * 0.86)}" height="7" rx="3" fill="#5E6E30"/>')
    elif p.outfit == "blazer":
        out.append(f'<path d="M {CX - 12} {_f(sy)} L {CX} {_f(sy + t * 0.55)} L {CX + 12} {_f(sy)} Z" fill="{x["inner"]}"/>')
        for s in (-1, 1):
            out.append(f'<path d="M {_f(CX + s * 12)} {_f(sy)} L {_f(CX + s * 2)} {_f(sy + t * 0.55)} L {_f(CX + s * 17)} {_f(sy + t * 0.3)} L {_f(CX + s * 14)} {_f(sy + 10)} Z" fill="{p.top_dark}"/>')
        out.append(f'<circle cx="{CX}" cy="{_f(sy + t * 0.68)}" r="2.6" fill="{p.top_dark}"/>')
        out.append(f'<circle cx="{CX}" cy="{_f(sy + 12)}" r="3" fill="#F6C64E"/>')
    elif p.outfit == "scarf":
        out.append(f'<path d="M {CX - 12} {_f(sy - 1)} L {CX} {_f(sy + 12)} L {CX + 12} {_f(sy - 1)} Z" fill="{p.top_dark}"/>')
        sc, sd = x["scarf"], x["scarf_dark"]
        out.append(f'<path d="M {CX - 20} {_f(sy - 2)} Q {CX} {_f(sy + 12)} {CX + 20} {_f(sy - 2)} L {CX + 19} {_f(sy + 7)} Q {CX} {_f(sy + 20)} {CX - 19} {_f(sy + 7)} Z" fill="{sc}"/>')
        out.append(f'<rect x="{CX + 4}" y="{_f(sy + 8)}" width="13" height="{_f(t * 0.6)}" rx="4" fill="{sc}" transform="rotate(-6 {CX + 10} {_f(sy + 8)})"/>')
        for i in range(3):
            out.append(f'<rect x="{CX + 4}" y="{_f(sy + 16 + i * t * 0.16)}" width="13" height="4" fill="{sd}" transform="rotate(-6 {CX + 10} {_f(sy + 8)})"/>')
    else:
        out.append(f'<path d="M {CX - 11} {_f(sy - 1)} Q {CX} {_f(sy + 11)} {CX + 11} {_f(sy - 1)}" fill="{p.skin_dark}"/>')
        out.append(f'<rect x="{_f(CX - p.width * 0.42)}" y="{_f(hy - 6)}" width="{_f(p.width * 0.84)}" height="7" rx="3" fill="{p.top_dark}"/>')
    return "".join(out)


# ---------------------------------------------------------------- head, hair, face

def face_path(p, g):
    rx, ry, cy = p.head[0], p.head[1], g["cy"]
    chin = 0.5 if p.age == "8" else 0.42
    return (f"M {_f(CX - rx)} {_f(cy - ry * 0.12)} C {_f(CX - rx)} {_f(cy - ry * 1.06)} {_f(CX + rx)} {_f(cy - ry * 1.06)} {_f(CX + rx)} {_f(cy - ry * 0.12)} "
            f"C {_f(CX + rx)} {_f(cy + ry * 0.5)} {_f(CX + rx * chin)} {_f(cy + ry * 0.98)} {CX} {_f(cy + ry)} "
            f"C {_f(CX - rx * chin)} {_f(cy + ry * 0.98)} {_f(CX - rx)} {_f(cy + ry * 0.5)} {_f(CX - rx)} {_f(cy - ry * 0.12)} Z")


def head_shape(p, g):
    rx, ry, cy = p.head[0], p.head[1], g["cy"]
    ears = "".join(f'<ellipse cx="{_f(CX + s * (rx - 0.5))}" cy="{_f(cy + ry * 0.12)}" rx="5.5" ry="7.5" fill="{p.skin}"/>'
                   f'<ellipse cx="{_f(CX + s * (rx + 0.2))}" cy="{_f(cy + ry * 0.12)}" rx="2.6" ry="4.2" fill="{p.skin_dark}"/>' for s in (-1, 1))
    return ears + f'<path d="{face_path(p, g)}" fill="{p.skin}"/>'


def hair(p, g):
    """(back, front) hair and headwear layers."""
    rx, ry, cy = p.head[0], p.head[1], g["cy"]
    h, hd, x = p.hair, p.hair_dark, p.extras
    shine = lambda x0, y0, x1, y1, xm, ym: (f'<path d="M {_f(x0)} {_f(y0)} Q {_f(xm)} {_f(ym)} {_f(x1)} {_f(y1)}" stroke="#FFFFFF" stroke-opacity="0.28" '
                                            f'stroke-width="3" fill="none" stroke-linecap="round"/>')
    dome = (f'M {_f(CX - rx - 3)} {_f(cy - ry * 0.05)} C {_f(CX - rx - 4)} {_f(cy - ry * 1.3)} {_f(CX + rx + 4)} {_f(cy - ry * 1.3)} '
            f'{_f(CX + rx + 3)} {_f(cy - ry * 0.05)}')
    back, front = "", ""
    st = p.hair_style
    if st == "beanie":
        front += (f'<path d="M {_f(CX - rx)} {_f(cy - ry * 0.35)} q -5 12 -1 22 q 6 -3 7 -14 Z M {_f(CX + rx)} {_f(cy - ry * 0.35)} q 5 12 1 22 q -6 -3 -7 -14 Z" fill="{h}"/>'
                  f'<path d="M {_f(CX - rx * 0.6)} {_f(cy - ry * 0.5)} q 8 10 20 6 q 8 -1 12 -8 Z" fill="{h}"/>'
                  f'<path d="M {_f(CX - rx - 3)} {_f(cy - ry * 0.38)} C {_f(CX - rx - 3)} {_f(cy - ry * 1.5)} {_f(CX + rx + 3)} {_f(cy - ry * 1.5)} {_f(CX + rx + 3)} {_f(cy - ry * 0.38)} Z" fill="{x["beanie"]}"/>'
                  f'<rect x="{_f(CX - rx - 5)}" y="{_f(cy - ry * 0.62)}" width="{_f(2 * rx + 10)}" height="{_f(ry * 0.32)}" rx="6" fill="{x["beanie_dark"]}"/>'
                  + "".join(f'<path d="M {_f(CX - rx + 3 + i * (2 * rx - 6) / 6)} {_f(cy - ry * 0.58)} v {_f(ry * 0.22)}" stroke="{x["beanie"]}" stroke-width="2.4" stroke-linecap="round"/>' for i in range(7))
                  + f'<circle cx="{CX}" cy="{_f(cy - ry * 1.28)}" r="7.5" fill="{x["beanie_dark"]}"/>'
                  + shine(CX - rx * 0.6, cy - ry * 0.9, CX - rx * 0.05, cy - ry * 1.12, CX - rx * 0.4, cy - ry * 1.1))
    elif st == "bun":
        back += (f'<path d="M {_f(CX - rx - 6)} {_f(cy - ry * 0.2)} C {_f(CX - rx - 10)} {_f(cy + ry * 0.6)} {_f(CX - rx - 2)} {_f(cy + ry * 0.95)} {_f(CX - rx * 0.6)} {_f(cy + ry * 0.9)} '
                 f'L {_f(CX + rx * 0.6)} {_f(cy + ry * 0.9)} C {_f(CX + rx + 2)} {_f(cy + ry * 0.95)} {_f(CX + rx + 10)} {_f(cy + ry * 0.6)} {_f(CX + rx + 6)} {_f(cy - ry * 0.2)} Z" fill="{hd}"/>'
                 f'<circle cx="{CX}" cy="{_f(cy - ry * 1.12)}" r="15" fill="{h}"/>'
                 f'<path d="{dome} Z" fill="{h}"/>')
        front += (f'<path d="M {CX - 15} {_f(cy - ry * 1.0)} Q {CX} {_f(cy - ry * 1.12)} {CX + 15} {_f(cy - ry * 1.0)} L {CX + 14} {_f(cy - ry * 1.0 + 8)} Q {CX} {_f(cy - ry * 1.02)} {CX - 14} {_f(cy - ry * 1.0 + 8)} Z" fill="{x["scarf"]}"/>'
                  f'<path d="M {CX + 12} {_f(cy - ry * 1.04)} l 11 -8 l 2 10 Z M {CX + 12} {_f(cy - ry * 1.0)} l 12 3 l -7 8 Z" fill="{x["scarf"]}"/>'
                  f'<path d="M {_f(CX - rx - 3)} {_f(cy + ry * 0.05)} C {_f(CX - rx - 4)} {_f(cy - ry * 1.2)} {_f(CX + rx + 4)} {_f(cy - ry * 1.2)} {_f(CX + rx + 3)} {_f(cy + ry * 0.05)} '
                  f'C {_f(CX + rx - 2)} {_f(cy - ry * 0.4)} {_f(CX + rx * 0.4)} {_f(cy - ry * 0.55)} {_f(CX + rx * 0.05)} {_f(cy - ry * 0.75)} '
                  f'C {_f(CX - rx * 0.2)} {_f(cy - ry * 0.45)} {_f(CX - rx * 0.8)} {_f(cy - ry * 0.45)} {_f(CX - rx - 3)} {_f(cy + ry * 0.05)} Z" fill="{h}"/>'
                  + shine(CX - rx * 0.55, cy - ry * 0.75, CX + rx * 0.1, cy - ry * 0.98, CX - rx * 0.3, cy - ry * 1.0)
                  + shine(CX - 8, cy - ry * 1.25, CX + 4, cy - ry * 1.32, CX - 3, cy - ry * 1.34))
    elif st == "silver":
        front += (f'<path d="{dome} L {_f(CX + rx + 1)} {_f(cy - ry * 0.25)} C {_f(CX + rx * 0.6)} {_f(cy - ry * 0.75)} {_f(CX - rx * 0.1)} {_f(cy - ry * 0.85)} {_f(CX - rx * 0.4)} {_f(cy - ry * 0.68)} '
                  f'C {_f(CX - rx * 0.7)} {_f(cy - ry * 0.55)} {_f(CX - rx)} {_f(cy - ry * 0.4)} {_f(CX - rx - 1)} {_f(cy - ry * 0.25)} Z" fill="{h}"/>'
                  f'<path d="M {_f(CX - rx * 0.4)} {_f(cy - ry * 0.68)} C {_f(CX - rx * 0.2)} {_f(cy - ry * 1.05)} {_f(CX + rx * 0.5)} {_f(cy - ry * 1.08)} {_f(CX + rx * 0.9)} {_f(cy - ry * 0.75)}" stroke="{hd}" stroke-width="2" fill="none" stroke-linecap="round"/>'
                  + shine(CX + rx * 0.05, cy - ry * 1.02, CX + rx * 0.7, cy - ry * 0.88, CX + rx * 0.4, cy - ry * 1.06))
    elif st == "sidepart":
        front += (f'<path d="{dome} L {_f(CX + rx + 1)} {_f(cy - ry * 0.3)} C {_f(CX + rx * 0.7)} {_f(cy - ry * 0.68)} {_f(CX + rx * 0.1)} {_f(cy - ry * 0.75)} {_f(CX - rx * 0.35)} {_f(cy - ry * 0.62)} '
                  f'L {_f(CX - rx * 0.45)} {_f(cy - ry * 0.85)} C {_f(CX - rx * 0.7)} {_f(cy - ry * 0.7)} {_f(CX - rx)} {_f(cy - ry * 0.5)} {_f(CX - rx - 1)} {_f(cy - ry * 0.3)} Z" fill="{h}"/>'
                  + shine(CX - rx * 0.2, cy - ry * 1.0, CX + rx * 0.6, cy - ry * 0.95, CX + rx * 0.2, cy - ry * 1.1))
    elif st == "cap":
        front += (f'<path d="M {_f(CX - rx + 1)} {_f(cy - ry * 0.4)} q -5 12 -1 24 q 5 -6 7 -20 Z M {_f(CX + rx - 1)} {_f(cy - ry * 0.4)} q 5 12 1 24 q -5 -6 -7 -20 Z" fill="{h}"/>'
                  f'<path d="M {_f(CX - rx - 4)} {_f(cy - ry * 0.45)} C {_f(CX - rx - 2)} {_f(cy - ry * 1.38)} {_f(CX + rx + 6)} {_f(cy - ry * 1.4)} {_f(CX + rx + 5)} {_f(cy - ry * 0.5)} Z" fill="{x["cap"]}"/>'
                  f'<path d="M {_f(CX - rx - 6)} {_f(cy - ry * 0.52)} Q {CX} {_f(cy - ry * 0.72)} {_f(CX + rx + 8)} {_f(cy - ry * 0.56)} Q {_f(CX + rx + 4)} {_f(cy - ry * 0.32)} {CX} {_f(cy - ry * 0.36)} '
                  f'Q {_f(CX - rx - 4)} {_f(cy - ry * 0.34)} {_f(CX - rx - 6)} {_f(cy - ry * 0.52)} Z" fill="{x["cap_dark"]}"/>'
                  f'<circle cx="{CX + 2}" cy="{_f(cy - ry * 1.18)}" r="3" fill="{x["cap_dark"]}"/>'
                  + shine(CX - rx * 0.6, cy - ry * 0.9, CX + rx * 0.2, cy - ry * 1.15, CX - rx * 0.3, cy - ry * 1.12))
    elif st == "puffs":
        back += "".join(f'<circle cx="{_f(CX + s * (rx + 6))}" cy="{_f(cy - ry * 0.7)}" r="15" fill="{h}"/>'
                        f'<path d="M {_f(CX + s * (rx + 1))} {_f(cy - ry * 0.95)} q {_f(s * 6)} -5 {_f(s * 11)} -2" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="2.6" fill="none" stroke-linecap="round"/>' for s in (-1, 1))
        front += (f'<path d="{dome} L {_f(CX + rx + 1)} {_f(cy - ry * 0.2)} C {_f(CX + rx * 0.7)} {_f(cy - ry * 0.55)} {_f(CX + rx * 0.2)} {_f(cy - ry * 0.45)} {CX} {_f(cy - ry * 0.62)} '
                  f'C {_f(CX - rx * 0.3)} {_f(cy - ry * 0.4)} {_f(CX - rx * 0.8)} {_f(cy - ry * 0.5)} {_f(CX - rx - 1)} {_f(cy - ry * 0.2)} Z" fill="{h}"/>'
                  + "".join(f'<circle cx="{_f(CX + s * (rx - 2))}" cy="{_f(cy - ry * 0.62)}" r="5" fill="{x["ties"]}"/>' for s in (-1, 1))
                  + shine(CX - rx * 0.5, cy - ry * 0.85, CX + rx * 0.3, cy - ry * 0.98, CX - rx * 0.1, cy - ry * 1.05))
    elif st == "ponytail":
        back += (f'<path d="M {_f(CX + rx * 0.5)} {_f(cy - ry * 1.0)} C {_f(CX + rx * 1.9)} {_f(cy - ry * 1.3)} {_f(CX + rx * 2.0)} {_f(cy + ry * 0.4)} {_f(CX + rx * 1.35)} {_f(cy + ry * 1.3)} '
                 f'C {_f(CX + rx * 1.55)} {_f(cy + ry * 0.3)} {_f(CX + rx * 1.2)} {_f(cy - ry * 0.5)} {_f(CX + rx * 0.4)} {_f(cy - ry * 0.7)} Z" fill="{h}"/>'
                 + shine(CX + rx * 1.2, cy - ry * 0.9, CX + rx * 1.65, cy + ry * 0.2, CX + rx * 1.7, cy - ry * 0.5))
        front += (f'<path d="{dome} L {_f(CX + rx + 1)} {_f(cy - ry * 0.15)} C {_f(CX + rx * 0.7)} {_f(cy - ry * 0.55)} {_f(CX + rx * 0.2)} {_f(cy - ry * 0.65)} {_f(CX - rx * 0.1)} {_f(cy - ry * 0.55)} '
                  f'C {_f(CX - rx * 0.45)} {_f(cy - ry * 0.45)} {_f(CX - rx * 0.85)} {_f(cy - ry * 0.4)} {_f(CX - rx - 1)} {_f(cy - ry * 0.12)} Z" fill="{h}"/>'
                  f'<path d="M {_f(CX - rx - 2)} {_f(cy - ry * 0.62)} Q {CX} {_f(cy - ry * 1.02)} {_f(CX + rx + 2)} {_f(cy - ry * 0.62)} L {_f(CX + rx + 1)} {_f(cy - ry * 0.45)} '
                  f'Q {CX} {_f(cy - ry * 0.85)} {_f(CX - rx - 1)} {_f(cy - ry * 0.45)} Z" fill="{x["band"]}"/>'
                  f'<path d="M {_f(CX - rx - 1)} {_f(cy - ry * 0.54)} l -9 -6 l 2 10 Z M {_f(CX - rx - 1)} {_f(cy - ry * 0.52)} l -10 4 l 8 5 Z" fill="{x["band"]}"/>'
                  + shine(CX - rx * 0.6, cy - ry * 0.98, CX + rx * 0.1, cy - ry * 1.15, CX - rx * 0.3, cy - ry * 1.12))
    elif st == "wavy":
        front += (f'<path d="{dome} L {_f(CX + rx + 1)} {_f(cy - ry * 0.25)} C {_f(CX + rx * 0.7)} {_f(cy - ry * 0.7)} {_f(CX)} {_f(cy - ry * 0.62)} {_f(CX - rx * 0.4)} {_f(cy - ry * 0.7)} '
                  f'C {_f(CX - rx * 0.8)} {_f(cy - ry * 0.55)} {_f(CX - rx)} {_f(cy - ry * 0.45)} {_f(CX - rx - 1)} {_f(cy - ry * 0.25)} Z" fill="{h}"/>'
                  f'<path d="M {_f(CX - rx * 0.85)} {_f(cy - ry * 0.85)} C {_f(CX - rx * 0.9)} {_f(cy - ry * 1.55)} {_f(CX + rx * 0.8)} {_f(cy - ry * 1.6)} {_f(CX + rx * 0.95)} {_f(cy - ry * 0.95)} '
                  f'C {_f(CX + rx * 0.5)} {_f(cy - ry * 1.18)} {_f(CX - rx * 0.1)} {_f(cy - ry * 1.05)} {_f(CX - rx * 0.85)} {_f(cy - ry * 0.85)} Z" fill="{h}"/>'
                  f'<path d="M {_f(CX - rx * 0.4)} {_f(cy - ry * 1.2)} Q {_f(CX + rx * 0.1)} {_f(cy - ry * 1.42)} {_f(CX + rx * 0.6)} {_f(cy - ry * 1.15)}" stroke="{hd}" stroke-width="2.2" fill="none" stroke-linecap="round"/>'
                  + shine(CX - rx * 0.6, cy - ry * 1.05, CX + rx * 0.2, cy - ry * 1.4, CX - rx * 0.3, cy - ry * 1.38))
    elif st == "curls":
        curls = "".join(f'<circle cx="{_f(CX + math.cos(a) * rx * 0.86)}" cy="{_f(cy - ry * 0.55 - math.sin(a) * ry * 0.55)}" r="{_f(rx * 0.34)}" fill="{h}"/>'
                        for a in [math.radians(d) for d in range(0, 181, 30)])
        front += (f'<path d="{dome} L {_f(CX + rx + 1)} {_f(cy - ry * 0.3)} Q {CX} {_f(cy - ry * 0.75)} {_f(CX - rx - 1)} {_f(cy - ry * 0.3)} Z" fill="{h}"/>' + curls
                  + "".join(f'<path d="M {_f(CX + math.cos(a) * rx * 0.86 - 4)} {_f(cy - ry * 0.55 - math.sin(a) * ry * 0.55 - 2)} q 4 -4 8 0" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="2" fill="none" stroke-linecap="round"/>'
                            for a in [math.radians(d) for d in range(30, 151, 40)]))
    elif st == "braid":
        back += (f'<path d="M {_f(CX - rx - 4)} {_f(cy - ry * 0.2)} C {_f(CX - rx - 7)} {_f(cy + ry * 0.6)} {_f(CX - rx - 4)} {_f(cy + ry * 1.0)} {_f(CX - rx + 4)} {_f(cy + ry * 1.15)} '
                 f'L {_f(CX + rx - 4)} {_f(cy + ry * 1.15)} C {_f(CX + rx + 4)} {_f(cy + ry * 1.0)} {_f(CX + rx + 7)} {_f(cy + ry * 0.6)} {_f(CX + rx + 4)} {_f(cy - ry * 0.2)} Z" fill="{hd}"/>')
        front += (f'<path d="{dome} Q {_f(CX + rx * 0.55)} {_f(cy - ry * 0.72)} {CX} {_f(cy - ry * 0.9)} Q {_f(CX - rx * 0.55)} {_f(cy - ry * 0.72)} {_f(CX - rx - 3)} {_f(cy - ry * 0.05)} Z" fill="{h}"/>'
                  + shine(CX - rx * 0.7, cy - ry * 0.75, CX - rx * 0.15, cy - ry * 1.08, CX - rx * 0.55, cy - ry * 1.05)
                  + shine(CX + rx * 0.2, cy - ry * 1.05, CX + rx * 0.75, cy - ry * 0.7, CX + rx * 0.6, cy - ry * 1.0))
    elif st == "bob":
        back += (f'<path d="M {_f(CX - rx - 6)} {_f(cy - ry * 0.3)} C {_f(CX - rx - 8)} {_f(cy - ry * 1.4)} {_f(CX + rx + 8)} {_f(cy - ry * 1.4)} {_f(CX + rx + 6)} {_f(cy - ry * 0.3)} '
                 f'L {_f(CX + rx + 7)} {_f(cy + ry * 0.75)} Q {_f(CX + rx * 0.6)} {_f(cy + ry * 0.9)} {_f(CX + rx * 0.55)} {_f(cy + ry * 0.6)} L {_f(CX - rx * 0.55)} {_f(cy + ry * 0.6)} '
                 f'Q {_f(CX - rx * 0.6)} {_f(cy + ry * 0.9)} {_f(CX - rx - 7)} {_f(cy + ry * 0.75)} Z" fill="{hd}"/>')
        front += (f'<path d="M {_f(CX - rx - 4)} {_f(cy + ry * 0.7)} C {_f(CX - rx - 6)} {_f(cy - ry * 1.4)} {_f(CX + rx + 6)} {_f(cy - ry * 1.42)} {_f(CX + rx + 4)} {_f(cy - ry * 0.1)} '
                  f'C {_f(CX + rx * 0.4)} {_f(cy - ry * 0.4)} {_f(CX - rx * 0.4)} {_f(cy - ry * 0.75)} {_f(CX - rx * 0.6)} {_f(cy - ry * 0.4)} '
                  f'C {_f(CX - rx * 0.8)} {_f(cy - ry * 0.1)} {_f(CX - rx * 0.85)} {_f(cy + ry * 0.4)} {_f(CX - rx - 4)} {_f(cy + ry * 0.7)} Z" fill="{h}"/>'
                  + shine(CX - rx * 0.55, cy - ry * 0.95, CX + rx * 0.45, cy - ry * 1.0, CX, cy - ry * 1.22))
    return back, front


def face_parts(p, g, expr):
    """Eyes, brows and mouth for one expression."""
    rx, ry, cy = p.head[0], p.head[1], g["cy"]
    child = p.age == "8"
    ey = cy + ry * 0.16
    dx = rx * 0.43
    k = 1.14 if child else 1.0
    ew, eh = 6.0 * k, 6.9 * k
    by = ey - eh - 7
    my = cy + ry * 0.62
    mw = 7.5 if p.waist < 0 or child else 8.5
    lips = p.lips
    out = []

    def eye(x, ox=0.0, oy=0.0, scale=1.0):
        w, hh = ew * scale, eh * scale
        s = -1 if x < CX else 1
        lash = (f'<path d="M {_f(x + s * (w - 0.5))} {_f(ey - hh * 0.45)} l {_f(s * 3.6)} -3" stroke="{INK}" stroke-width="2" stroke-linecap="round"/>'
                if p.extras.get("lashes") else "")
        return (f'<ellipse cx="{_f(x)}" cy="{_f(ey)}" rx="{_f(w)}" ry="{_f(hh)}" fill="#FFFFFF"/>'
                f'<circle cx="{_f(x + ox)}" cy="{_f(ey + oy + 0.8)}" r="{_f(hh * 0.66)}" fill="{p.iris}"/>'
                f'<circle cx="{_f(x + ox)}" cy="{_f(ey + oy + 0.8)}" r="{_f(hh * 0.34)}" fill="{INK}"/>'
                f'<circle cx="{_f(x + ox + 1.6)}" cy="{_f(ey + oy - 1.2)}" r="1.7" fill="#FFFFFF"/>'
                f'<circle cx="{_f(x + ox - 1.5)}" cy="{_f(ey + oy + 2.4)}" r="0.8" fill="#FFFFFF" opacity="0.8"/>'
                f'<path d="M {_f(x - w - 0.6)} {_f(ey - 0.5)} Q {_f(x)} {_f(ey - hh * 1.42)} {_f(x + w + 0.6)} {_f(ey - 0.5)}" stroke="{INK}" stroke-width="2.3" fill="none" stroke-linecap="round"/>'
                + lash)

    def brows(lh, rh, ltilt=0, rtilt=0, lift=0):
        b = []
        for s, hgt, tilt in ((-1, lh, ltilt), (1, rh, rtilt)):
            x = CX + s * dx
            y_out, y_in = by - hgt - lift + tilt * 0.4, by - hgt - lift - tilt
            b.append(f'<path d="M {_f(x + s * 7.5)} {_f(y_out + 1)} Q {_f(x + s * 1)} {_f(min(y_out, y_in) - 3)} {_f(x - s * 6)} {_f(y_in)}" '
                     f'stroke="{p.hair_dark}" stroke-width="3" fill="none" stroke-linecap="round"/>')
        return "".join(b)

    if expr == "happy":
        out += [eye(CX - dx), eye(CX + dx), brows(0, 0)]
        out.append(f'<path d="M {_f(CX - mw)} {_f(my)} Q {CX} {_f(my + mw * 0.95)} {_f(CX + mw)} {_f(my)} Q {CX} {_f(my + mw * 0.45)} {_f(CX - mw)} {_f(my)} Z" fill="{lips}"/>'
                   f'<path d="M {_f(CX - mw)} {_f(my)} Q {CX} {_f(my + mw * 0.95)} {_f(CX + mw)} {_f(my)}" stroke="{lips}" stroke-width="2.6" fill="none" stroke-linecap="round"/>')
    elif expr == "curious":
        out += [eye(CX - dx, 1.5, -1.4), eye(CX + dx, 1.5, -1.4, 1.06), brows(0, 4, 0, -1.5)]
        out.append(f'<ellipse cx="{_f(CX + 1.5)}" cy="{_f(my + 2)}" rx="3.4" ry="4" fill="#8A3A30"/><ellipse cx="{_f(CX + 1.5)}" cy="{_f(my + 3.2)}" rx="2" ry="1.6" fill="#E07A6A"/>')
    elif expr == "worried":
        out += [eye(CX - dx, 0, 1), eye(CX + dx, 0, 1), brows(0.5, 0.5, 3.5, 3.5)]
        out.append(f'<path d="M {_f(CX - 7)} {_f(my + 3)} Q {_f(CX - 3.5)} {_f(my + 0.5)} {CX} {_f(my + 2.5)} Q {_f(CX + 3.5)} {_f(my + 4.5)} {_f(CX + 7)} {_f(my + 2)}" '
                   f'stroke="{lips}" stroke-width="2.6" fill="none" stroke-linecap="round"/>')
    elif expr == "excited":
        for s in (-1, 1):
            x = CX + s * dx
            out.append(f'<path d="M {_f(x - ew)} {_f(ey + 1.5)} Q {_f(x)} {_f(ey - eh)} {_f(x + ew)} {_f(ey + 1.5)}" stroke="{INK}" stroke-width="2.8" fill="none" stroke-linecap="round"/>')
        out.append(brows(0, 0, lift=3))
        w = mw + 2.5
        out.append(f'<path d="M {_f(CX - w)} {_f(my - 1)} Q {CX} {_f(my + 15)} {_f(CX + w)} {_f(my - 1)} Z" fill="#7A2E26"/>'
                   f'<path d="M {_f(CX - w + 1.5)} {_f(my - 0.6)} L {_f(CX + w - 1.5)} {_f(my - 0.6)} Q {CX} {_f(my + 4)} {_f(CX - w + 1.5)} {_f(my - 0.6)} Z" fill="#FFFFFF"/>'
                   f'<ellipse cx="{CX}" cy="{_f(my + 8)}" rx="5" ry="2.6" fill="#E8806E"/>')
    return "".join(out)


def face_static(p, g):
    """Nose, cheeks, freckles, earrings and glasses: the parts that do not change with the expression."""
    rx, ry, cy = p.head[0], p.head[1], g["cy"]
    x = p.extras
    ny = cy + ry * 0.4
    under, over = [], []
    under.append("".join(f'<ellipse cx="{_f(CX + s * rx * 0.6)}" cy="{_f(cy + ry * 0.46)}" rx="6.5" ry="4.2" fill="{BLUSH}" opacity="0.32"/>' for s in (-1, 1)))
    if x.get("freckles"):
        under.append("".join(f'<circle cx="{_f(CX + s * (rx * 0.5 + dx))}" cy="{_f(cy + ry * 0.34 + dy)}" r="1.1" fill="{p.skin_dark}"/>'
                             for s in (-1, 1) for dx, dy in [(-3, 0), (2, -2), (3, 3)]))
    under.append(f'<path d="M {_f(CX + 0.5)} {_f(ny - 6)} Q {_f(CX + 3.8)} {_f(ny + 0.5)} {_f(CX - 0.5)} {_f(ny + 1.6)}" stroke="{p.skin_dark}" stroke-width="2.2" fill="none" stroke-linecap="round"/>')
    if x.get("lines"):
        ey = cy + ry * 0.16
        under.append("".join(f'<path d="M {_f(CX + s * (rx * 0.43 + 9))} {_f(ey - 2)} l {_f(s * 3.5)} -1.5 M {_f(CX + s * (rx * 0.43 + 9))} {_f(ey + 2)} l {_f(s * 3.5)} 1.5" '
                             f'stroke="{p.skin_dark}" stroke-width="1.6" stroke-linecap="round"/>' for s in (-1, 1)))
    if x.get("hoops"):
        under.append("".join(f'<circle cx="{_f(CX + s * (rx + 0.5))}" cy="{_f(cy + ry * 0.12 + 11)}" r="4.2" fill="none" stroke="{x["hoops"]}" stroke-width="2"/>' for s in (-1, 1)))
    if x.get("specs"):
        ey = cy + ry * 0.16
        d = rx * 0.43
        over.append("".join(f'<rect x="{_f(CX + s * d - 9)}" y="{_f(ey - 7)}" width="18" height="14" rx="5" fill="#FFFFFF" fill-opacity="0.12" stroke="{x["specs"]}" stroke-width="2"/>' for s in (-1, 1))
                    + f'<path d="M {_f(CX - d + 9)} {_f(ey - 2)} Q {CX} {_f(ey - 5)} {_f(CX + d - 9)} {_f(ey - 2)}" stroke="{x["specs"]}" stroke-width="2" fill="none"/>')
    if x.get("glasses"):
        ey = cy + ry * 0.16
        d = rx * 0.43
        over.append("".join(f'<circle cx="{_f(CX + s * d)}" cy="{_f(ey)}" r="10" fill="#FFFFFF" fill-opacity="0.12" stroke="{x["glasses"]}" stroke-width="2.8"/>' for s in (-1, 1))
                    + f'<path d="M {_f(CX - d + 10)} {_f(ey - 1)} Q {CX} {_f(ey - 5)} {_f(CX + d - 10)} {_f(ey - 1)}" stroke="{x["glasses"]}" stroke-width="2.6" fill="none"/>')
    return "".join(under), "".join(over)


def braid_front(p, g):
    if p.hair_style != "braid":
        return ""
    rx, ry, cy = p.head[0], p.head[1], g["cy"]
    x0 = CX + rx * 0.66
    links = "".join(f'<ellipse cx="{_f(x0 + i * 0.6)}" cy="{_f(cy + ry * 0.8 + i * 10.5)}" rx="6.8" ry="7.2" fill="{p.hair}"/>'
                    f'<path d="M {_f(x0 - 5 + i * 0.6)} {_f(cy + ry * 0.8 + i * 10.5 - 2)} q 5 5 10 0" stroke="{p.hair_dark}" stroke-width="1.6" fill="none"/>'
                    f'<path d="M {_f(x0 - 3 + i * 0.6)} {_f(cy + ry * 0.8 + i * 10.5 - 4)} q 2 -1.5 4 0" stroke="#FFFFFF" stroke-opacity="0.25" stroke-width="1.6" fill="none" stroke-linecap="round"/>'
                    for i in range(6))
    return links + f'<rect x="{_f(x0 - 1)}" y="{_f(cy + ry * 0.8 + 59)}" width="9" height="5" rx="2.5" fill="{p.top_dark}"/>'


# ---------------------------------------------------------------- whole figure

def figure_inner(p, expr="happy", all_expressions=False, rest=False):
    """The layered figure (no <svg> wrapper). With all_expressions every expression layer is included,
    the chosen one visible and the rest display="none", for editing and animation."""
    g = frame(p)
    ry, cy = p.head[1], g["cy"]
    back, front = hair(p, g)
    under, over = face_static(p, g)
    if all_expressions:
        hidden = ' display="none"'
        exprs = "".join(
            f'<g id="{p.id}-expr-{e}"{"" if e == expr else hidden}>{face_parts(p, g, e)}</g>'
            for e in EXPRESSIONS
        )
    else:
        exprs = f'<g id="{p.id}-expr-{expr}">{face_parts(p, g, expr)}</g>'
    shadow_w = max(p.width * 0.72, 42)
    return (f'<g id="{p.id}" data-name="{p.name}">'
            f'<ellipse id="{p.id}-shadow" cx="{CX}" cy="{GROUND + 1}" rx="{_f(shadow_w)}" ry="6" fill="{INK}" opacity="0.1"/>'
            f'<g id="{p.id}-legs">{legs(p, g)}</g>'
            f'{arm(p, g, "left", rest)}{arm(p, g, "right", rest)}'
            f'<g id="{p.id}-body">{body(p, g)}</g>'
            f'<g id="{p.id}-head" data-pivot="{CX} {_f(cy + ry)}">'
            f'<g id="{p.id}-hair-back">{back}</g>'
            f'<g id="{p.id}-face">{head_shape(p, g)}{under}</g>'
            f'{exprs}'
            f'<g id="{p.id}-hair-front">{front}</g>'
            f'<g id="{p.id}-extras">{over}</g>'
            f'</g>'
            f'<g id="{p.id}-braid">{braid_front(p, g)}</g>'
            f'</g>')


def figure_svg(p, expr="happy", width=200, all_expressions=False, label=None, standalone=False):
    h = round(width * 300 / 200)
    ns = ' xmlns="http://www.w3.org/2000/svg"' if standalone else ""
    aria = f' role="img" aria-label="{label}"' if label else ' aria-hidden="true"'
    return f'<svg{ns} width="{width}" height="{h}" viewBox="0 0 200 300"{aria}>{figure_inner(p, expr, all_expressions)}</svg>'


_uid = [0]


def portrait_svg(p, expr="happy", size=96, label=None, standalone=False, ring=True):
    """Head and shoulders in a round badge, for profile pictures and story speech labels."""
    g = frame(p)
    _uid[0] += 1
    cid = f"clip-{p.id}-{expr}-{_uid[0]}"
    rx, ry, cy = p.head[0], p.head[1], g["cy"]
    span = max(2 * rx, 2 * ry) * 1.85
    x0, y0 = CX - span / 2, cy - span * 0.46
    ns = ' xmlns="http://www.w3.org/2000/svg"' if standalone else ""
    aria = f' role="img" aria-label="{label}"' if label else ' aria-hidden="true"'
    stroke = f'<circle cx="{_f(CX)}" cy="{_f(y0 + span / 2)}" r="{_f(span / 2 - 1.5)}" fill="none" stroke="#FFFDF7" stroke-width="3"/>' if ring else ""
    return (f'<svg{ns} width="{size}" height="{size}" viewBox="{_f(x0)} {_f(y0)} {_f(span)} {_f(span)}"{aria}>'
            f'<defs><clipPath id="{cid}"><circle cx="{_f(CX)}" cy="{_f(y0 + span / 2)}" r="{_f(span / 2)}"/></clipPath></defs>'
            f'<circle cx="{_f(CX)}" cy="{_f(y0 + span / 2)}" r="{_f(span / 2)}" fill="{p.bg}"/>'
            f'<g clip-path="url(#{cid})">{figure_inner(p, expr, rest=True)}</g>{stroke}</svg>')
