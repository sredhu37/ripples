"""Scenery pieces for the group maps. Same flat, shadow-under style as the original map in parts.py.

Every function draws at absolute map coordinates; (x, y) is the piece's top-left unless noted.
Pieces are reusable across groups so every region of Otto's world shares one look.
"""
import math

from parts import ACCENT, FUR, INK

CREAM = "#FBF5E6"
STONE = "#F7F0DE"
STONE_DARK = "#E5D8BA"
WOOD = "#B9875A"
WOOD_DARK = "#8A5A3B"
TEAL = "#1F6B7A"
SUN = "#F2C14E"
AMBER = "#E0A23B"
LEAF = "#6FA765"
LEAF_LIGHT = "#93C47D"
WATER = "#7CC6D3"


def shadow(cx, cy, rx, ry=6, o=0.09):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{INK}" opacity="{o}"/>'


def river(d, width=60):
    """River band in three strokes plus flow dashes (same recipe as the original map)."""
    bank = width + 24
    return (f'<path d="{d}" fill="none" stroke="#E6D3A3" stroke-width="{bank}" stroke-linecap="round"/>'
            f'<path d="{d}" fill="none" stroke="#7CC6D3" stroke-width="{width}" stroke-linecap="round"/>'
            f'<path d="{d}" fill="none" stroke="#A3D9E2" stroke-width="{round(width * 0.4)}" stroke-linecap="round" opacity="0.7"/>'
            f'<path d="{d}" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="14 52" stroke-linecap="round" opacity="0.75"/>')


def tree(x, y, r, fruit=None):
    """Round tree; (x, y) is the trunk base centre. `fruit` adds five fruit dots in that colour."""
    out = (shadow(x, y + 14, r, 4, 0.08) + f'<rect x="{x-3}" y="{y}" width="6" height="14" fill="{WOOD_DARK}"/>'
           f'<circle cx="{x}" cy="{y-4}" r="{r}" fill="{LEAF}"/>'
           f'<circle cx="{x-r/3:.1f}" cy="{y-4-r/3:.1f}" r="{r/2.6:.1f}" fill="{LEAF_LIGHT}"/>')
    if fruit:
        for dx, dy in [(-0.45, -0.1), (0.35, -0.45), (0.5, 0.2), (-0.1, 0.4), (0.05, -0.65)]:
            out += f'<circle cx="{x + dx * r:.1f}" cy="{y - 4 + dy * r:.1f}" r="{max(2.2, r * 0.14):.1f}" fill="{fruit}"/>'
    return out


def tuft(x, y):
    return f'<path d="M {x} {y} l -4 -9 M {x} {y} l 0 -11 M {x} {y} l 4 -9" stroke="#8DBA74" stroke-width="2.5" stroke-linecap="round"/>'


def flowers(x, y, colors=("#E8735A", SUN, "#F0A58A")):
    out = ""
    for i, (dx, dy) in enumerate([(0, 0), (9, -4), (17, 2), (6, 7)]):
        out += f'<circle cx="{x+dx}" cy="{y+dy}" r="3.2" fill="{colors[i % len(colors)]}"/>'
    return out


def house(x, y, roof, w=44):
    return (shadow(x + w / 2, y + 35, w * 0.68, 5, 0.08) + f'<rect x="{x}" y="{y}" width="{w}" height="34" fill="{CREAM}"/>'
            f'<path d="M {x-6} {y+2} L {x+w/2} {y-22} L {x+w+6} {y+2} Z" fill="{roof}"/>'
            f'<rect x="{x+w-18}" y="{y+14}" width="11" height="20" rx="2" fill="{WOOD_DARK}"/>'
            f'<rect x="{x+7}" y="{y+10}" width="10" height="10" rx="2" fill="#9FD7E0"/>')


# ---------------------------------------------------------------- farms

def barn(x, y):
    """Barn, 76 x 66."""
    return (shadow(x + 38, y + 66, 46, 6) +
            f'<rect x="{x}" y="{y+22}" width="76" height="44" fill="#B8543A"/>'
            f'<path d="M {x-6} {y+24} L {x+10} {y+4} L {x+38} {y-6} L {x+66} {y+4} L {x+82} {y+24} Z" fill="#7A4B2E"/>'
            f'<rect x="{x+26}" y="{y+34}" width="24" height="32" fill="{CREAM}"/>'
            f'<path d="M {x+28} {y+36} L {x+48} {y+64} M {x+48} {y+36} L {x+28} {y+64}" stroke="#B8543A" stroke-width="3"/>'
            f'<rect x="{x+32}" y="{y+10}" width="12" height="12" fill="{SUN}"/>')


def wheat(x, y, w, h):
    """Wheat field: rows of golden stalks inside w x h."""
    out = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="10" fill="#EFD98F"/>'
    for row in range(y + 10, y + h - 4, 12):
        for col in range(x + 8, x + w - 4, 10):
            out += f'<path d="M {col} {row+6} l 0 -8" stroke="{AMBER}" stroke-width="2.4" stroke-linecap="round"/>'
    return out


def logs(x, y):
    """Stacked log pile, 54 x 36."""
    out = shadow(x + 27, y + 36, 32, 5)
    for cx, cy in [(x + 10, y + 28), (x + 27, y + 28), (x + 44, y + 28), (x + 18, y + 13), (x + 36, y + 13)]:
        out += (f'<circle cx="{cx}" cy="{cy}" r="9" fill="#C98B5A"/><circle cx="{cx}" cy="{cy}" r="5" fill="none" '
                f'stroke="{WOOD_DARK}" stroke-width="1.6"/>')
    return out


def sacks(x, y, n=3):
    out = shadow(x + n * 9, y + 26, n * 11, 4)
    for i in range(n):
        sx = x + i * 17
        out += (f'<path d="M {sx} {y+26} C {sx-2} {y+10}, {sx+4} {y+4}, {sx+10} {y+4} C {sx+16} {y+4}, {sx+22} {y+10}, {sx+20} {y+26} Z" fill="#E8D5AC"/>'
                f'<path d="M {sx+5} {y+8} L {sx+15} {y+8}" stroke="#C3A877" stroke-width="2" stroke-linecap="round"/>')
    return out


def cart(x, y, load="#D2453A"):
    """Hand cart with a load of fruit, 60 x 40."""
    return (shadow(x + 30, y + 40, 34, 4) +
            f'<rect x="{x}" y="{y+10}" width="46" height="20" rx="3" fill="#C98B5A"/>'
            f'<path d="M {x+46} {y+16} L {x+62} {y+8}" stroke="{WOOD_DARK}" stroke-width="3" stroke-linecap="round"/>'
            + "".join(f'<circle cx="{x+8+i*10}" cy="{y+8}" r="5" fill="{load}"/>' for i in range(4)) +
            f'<circle cx="{x+12}" cy="{y+32}" r="8" fill="{WOOD_DARK}"/><circle cx="{x+12}" cy="{y+32}" r="3" fill="{SUN}"/>'
            f'<circle cx="{x+36}" cy="{y+32}" r="8" fill="{WOOD_DARK}"/><circle cx="{x+36}" cy="{y+32}" r="3" fill="{SUN}"/>')


def crate(x, y, fruit=None):
    """Crate 26 x 20, optionally heaped with fruit."""
    top = "".join(f'<circle cx="{x+6+i*7}" cy="{y}" r="4" fill="{fruit}"/>' for i in range(3)) if fruit else ""
    return (f'<rect x="{x}" y="{y}" width="26" height="20" rx="2" fill="#C98B5A"/>'
            f'<path d="M {x} {y+10} L {x+26} {y+10}" stroke="{WOOD_DARK}" stroke-width="1.6"/>' + top)


# ---------------------------------------------------------------- money places

def coins(x, y, n=4, color=SUN):
    """Stack of n coins, base centre (x, y)."""
    out = ""
    for i in range(n):
        out += (f'<ellipse cx="{x}" cy="{y - i*5}" rx="10" ry="4" fill="#C9962A"/>'
                f'<ellipse cx="{x}" cy="{y - i*5 - 2}" rx="10" ry="4" fill="{color}"/>')
    return out


def vault(x, y):
    """Shell Vault: round-topped stone strongroom with a big round door, 96 x 78."""
    return (shadow(x + 48, y + 78, 58, 7) +
            f'<path d="M {x} {y+78} L {x} {y+30} A 48 30 0 0 1 {x+96} {y+30} L {x+96} {y+78} Z" fill="#D8CDB8"/>'
            f'<path d="M {x+10} {y+30} A 38 22 0 0 1 {x+86} {y+30}" fill="none" stroke="#C3B490" stroke-width="3"/>'
            f'<circle cx="{x+48}" cy="{y+52}" r="20" fill="{SUN}"/><circle cx="{x+48}" cy="{y+52}" r="14" fill="#C9962A"/>'
            f'<path d="M {x+48} {y+42} L {x+48} {y+62} M {x+38} {y+52} L {x+58} {y+52}" stroke="{SUN}" stroke-width="3" stroke-linecap="round"/>'
            f'<circle cx="{x+48}" cy="{y+52}" r="4" fill="{SUN}"/>'
            f'<path d="M {x+30} {y+12} L {x+48} {y+2} L {x+66} {y+12}" fill="none" stroke="{SUN}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>')


def balance(x, y, color=INK):
    """Balance scale, about 40 x 34, base centre (x, y)."""
    return (f'<path d="M {x} {y} L {x} {y-30} M {x-18} {y-26} L {x+18} {y-26} M {x-8} {y} L {x+8} {y}" stroke="{color}" stroke-width="2.6" stroke-linecap="round"/>'
            f'<path d="M {x-18} {y-26} L {x-24} {y-14} L {x-12} {y-14} Z M {x+18} {y-26} L {x+12} {y-14} L {x+24} {y-14} Z" fill="none" stroke="{color}" stroke-width="2" stroke-linejoin="round"/>'
            f'<ellipse cx="{x-18}" cy="{y-14}" rx="7" ry="2.5" fill="{SUN}"/><ellipse cx="{x+18}" cy="{y-14}" rx="7" ry="2.5" fill="#9FD7E0"/>')


def bridge_v(cx, y1, y2, w=46):
    """Wooden footbridge running top to bottom across a river, centred on cx."""
    x = cx - w / 2
    out = shadow(cx, y2 + 4, w * 0.7, 5, 0.12) + f'<rect x="{x}" y="{y1}" width="{w}" height="{y2-y1}" rx="6" fill="{WOOD}"/>'
    for yy in range(int(y1) + 8, int(y2) - 2, 9):
        out += f'<line x1="{x+3}" y1="{yy}" x2="{x+w-3}" y2="{yy}" stroke="{WOOD_DARK}" stroke-width="1.6" opacity="0.7"/>'
    out += (f'<rect x="{x-3}" y="{y1}" width="5" height="{y2-y1}" rx="2" fill="{WOOD_DARK}"/>'
            f'<rect x="{x+w-2}" y="{y1}" width="5" height="{y2-y1}" rx="2" fill="{WOOD_DARK}"/>')
    return out


def booth(x, y, awning=TEAL, sign="balance"):
    """Small kiosk with striped awning, 52 x 60. sign: 'balance' or 'coins'."""
    out = shadow(x + 26, y + 60, 32, 5)
    out += f'<rect x="{x+4}" y="{y+22}" width="44" height="38" fill="{CREAM}"/><rect x="{x+4}" y="{y+40}" width="44" height="20" fill="#C98B5A"/>'
    for i in range(4):
        c = awning if i % 2 == 0 else CREAM
        out += f'<rect x="{x+i*13}" y="{y+8}" width="13" height="16" fill="{c}"/><circle cx="{x+6.5+i*13}" cy="{y+24}" r="6.5" fill="{c}"/>'
    if sign == "balance":
        out += (f'<rect x="{x+8}" y="{y-18}" width="36" height="26" rx="4" fill="{SUN}"/>'
                f'<g transform="translate({x+26} {y+4}) scale(0.6) translate({-(x+26)} {-(y+4)})">{balance(x + 26, y + 4)}</g>')
    else:
        out += f'<rect x="{x+10}" y="{y-14}" width="32" height="22" rx="4" fill="{SUN}"/>' + coins(x + 26, y + 3, 2)
    return out


def trading_hall(x, y, roof=TEAL):
    """Trading Hall: columned hall with a price board, 150 x 104."""
    out = shadow(x + 75, y + 104, 92, 8, 0.1)
    out += (f'<path d="M {x} {y+30} L {x+75} {y} L {x+150} {y+30} Z" fill="{roof}"/>'
            f'<rect x="{x}" y="{y+28}" width="150" height="8" fill="{STONE_DARK}"/>'
            f'<rect x="{x+6}" y="{y+36}" width="138" height="58" fill="{STONE}"/>')
    for cx in (x + 14, x + 34, x + 108, x + 128):
        out += f'<rect x="{cx}" y="{y+38}" width="9" height="54" fill="{STONE_DARK}"/>'
    out += (f'<rect x="{x+50}" y="{y+42}" width="50" height="34" rx="3" fill="#2F5E4E"/>'
            f'<path d="M {x+58} {y+66} l 7 -9 l 7 9 M {x+65} {y+57} l 0 14" stroke="#B9E3A0" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<path d="M {x+80} {y+52} l 7 9 l 7 -9 M {x+87} {y+61} l 0 -14" stroke="#F0A58A" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<rect x="{x+66}" y="{y+80}" width="18" height="14" fill="{WOOD_DARK}"/>'
            f'<rect x="{x-4}" y="{y+94}" width="158" height="10" fill="#D8C7A2"/>'
            f'<circle cx="{x+75}" cy="{y+18}" r="6" fill="{SUN}"/>')
    return out


def boatyard(x, y):
    """Slipway with a boat being built, 100 x 64."""
    out = shadow(x + 50, y + 62, 56, 6)
    out += f'<path d="M {x} {y+40} L {x+100} {y+56} L {x+100} {y+64} L {x} {y+48} Z" fill="{WOOD}"/>'
    for i in range(6):
        out += f'<line x1="{x+8+i*16}" y1="{y+41+i*2.6}" x2="{x+8+i*16}" y2="{y+49+i*2.6}" stroke="{WOOD_DARK}" stroke-width="1.6"/>'
    out += (f'<path d="M {x+18} {y+36} Q {x+50} {y+50} {x+84} {y+40} L {x+80} {y+22} Q {x+50} {y+32} {x+22} {y+20} Z" fill="#C98B5A"/>'
            f'<path d="M {x+22} {y+20} Q {x+50} {y+32} {x+80} {y+22}" fill="none" stroke="{WOOD_DARK}" stroke-width="2"/>')
    for i in range(5):
        bx = x + 30 + i * 12
        out += f'<path d="M {bx} {y+40} L {bx} {y+10}" stroke="{WOOD_DARK}" stroke-width="2.4" stroke-linecap="round"/>'
    out += (f'<path d="M {x+94} {y+40} L {x+94} {y-4} L {x+70} {y-4}" fill="none" stroke="{WOOD_DARK}" stroke-width="3" stroke-linecap="round"/>'
            f'<path d="M {x+72} {y-4} L {x+72} {y+8}" stroke="{INK}" stroke-width="1.4"/><rect x="{x+67}" y="{y+8}" width="10" height="8" fill="#C98B5A"/>')
    return out


def windmill(x, y):
    """Windmill: tower base at (x, y + 110) centre; sails hub at (x, y + 34). About 120 x 120."""
    out = shadow(x, y + 112, 40, 7, 0.1)
    out += (f'<path d="M {x-26} {y+110} L {x-16} {y+34} L {x+16} {y+34} L {x+26} {y+110} Z" fill="{STONE}"/>'
            f'<path d="M {x-20} {y+36} L {x} {y+14} L {x+20} {y+36} Z" fill="{ACCENT}"/>'
            f'<path d="M {x-7} {y+110} L {x-7} {y+92} A 7 7 0 0 1 {x+7} {y+92} L {x+7} {y+110} Z" fill="{WOOD_DARK}"/>'
            f'<rect x="{x-5}" y="{y+56}" width="10" height="10" rx="2" fill="#9FD7E0"/>')
    sails = ""
    for ang in (20, 110, 200, 290):
        sails += (f'<g transform="rotate({ang} {x} {y+30})"><rect x="{x-1.5}" y="{y-28}" width="3" height="58" fill="{WOOD_DARK}"/>'
                  f'<rect x="{x+2}" y="{y-26}" width="14" height="40" fill="{CREAM}" stroke="{WOOD}" stroke-width="1.4"/>'
                  f'<path d="M {x+2} {y-12} L {x+16} {y-12} M {x+2} {y+2} L {x+16} {y+2} M {x+9} {y-26} L {x+9} {y+14}" stroke="{WOOD}" stroke-width="1"/></g>')
    out += f'<g class="sails">{sails}</g><circle cx="{x}" cy="{y+30}" r="5" fill="{WOOD_DARK}"/>'
    return out


def fountain(cx, cy):
    """Round fountain centred on (cx, cy), about 70 x 50."""
    return (shadow(cx, cy + 16, 40, 7) +
            f'<ellipse cx="{cx}" cy="{cy+6}" rx="36" ry="14" fill="#D8CDB8"/>'
            f'<ellipse cx="{cx}" cy="{cy+3}" rx="30" ry="10" fill="{WATER}"/>'
            f'<rect x="{cx-4}" y="{cy-16}" width="8" height="18" fill="#D8CDB8"/>'
            f'<ellipse cx="{cx}" cy="{cy-16}" rx="14" ry="5" fill="#D8CDB8"/>'
            f'<path d="M {cx} {cy-20} C {cx-4} {cy-34}, {cx-14} {cy-30}, {cx-16} {cy-8} M {cx} {cy-20} C {cx+4} {cy-34}, {cx+14} {cy-30}, {cx+16} {cy-8}" '
            f'fill="none" stroke="#A3D9E2" stroke-width="3" stroke-linecap="round"/>'
            f'<circle cx="{cx}" cy="{cy-24}" r="4" fill="#A3D9E2"/>')


def bench(x, y):
    return (f'<rect x="{x}" y="{y}" width="34" height="6" rx="2" fill="{WOOD}"/>'
            f'<rect x="{x}" y="{y-8}" width="34" height="4" rx="2" fill="{WOOD}"/>'
            f'<rect x="{x+3}" y="{y+6}" width="3" height="8" fill="{WOOD_DARK}"/><rect x="{x+28}" y="{y+6}" width="3" height="8" fill="{WOOD_DARK}"/>')


def heart(cx, cy, s=8, color="#E8735A"):
    return (f'<path d="M {cx} {cy+s*0.9} C {cx-s*1.4} {cy-s*0.1}, {cx-s*0.8} {cy-s*1.2}, {cx} {cy-s*0.4} '
            f'C {cx+s*0.8} {cy-s*1.2}, {cx+s*1.4} {cy-s*0.1}, {cx} {cy+s*0.9} Z" fill="{color}"/>')


def giving_tree(x, y, r=30):
    """Big tree hung with little heart lanterns; (x, y) trunk base."""
    out = tree(x, y, r)
    for dx, dy in [(-0.5, 0.1), (0.45, -0.25), (0.1, 0.45), (-0.15, -0.55), (0.55, 0.35)]:
        out += heart(x + dx * r, y - 4 + dy * r, 4.5, "#F0A58A")
    return out


def shop(x, y, awning, sign):
    """Workshop with awning and a simple shape sign. sign: 'loaf', 'wheel', 'spool' or 'none' (add your own). 60 x 66."""
    out = shadow(x + 30, y + 66, 38, 5)
    out += (f'<rect x="{x}" y="{y+14}" width="60" height="52" fill="{CREAM}"/>'
            f'<path d="M {x-4} {y+16} L {x+30} {y-6} L {x+64} {y+16} Z" fill="{WOOD_DARK}"/>'
            f'<rect x="{x+22}" y="{y+40}" width="16" height="26" rx="2" fill="{WOOD_DARK}"/>')
    for i in range(4):
        c = awning if i % 2 == 0 else CREAM
        out += f'<rect x="{x+2+i*14}" y="{y+22}" width="14" height="10" fill="{c}"/><circle cx="{x+9+i*14}" cy="{y+32}" r="7" fill="{c}"/>'
    sx, sy = x + 30, y + 4
    if sign == "loaf":
        out += f'<ellipse cx="{sx}" cy="{sy}" rx="10" ry="6" fill="{AMBER}"/><path d="M {sx-5} {sy-2} l 3 3 M {sx} {sy-3} l 3 3 M {sx+5} {sy-2} l 2 3" stroke="#C9962A" stroke-width="1.4"/>'
    elif sign == "wheel":
        out += f'<circle cx="{sx}" cy="{sy}" r="8" fill="none" stroke="{WOOD_DARK}" stroke-width="2.6"/><path d="M {sx-8} {sy} L {sx+8} {sy} M {sx} {sy-8} L {sx} {sy+8}" stroke="{WOOD_DARK}" stroke-width="1.8"/>'
    elif sign == "spool":
        out += f'<rect x="{sx-7}" y="{sy-8}" width="14" height="16" rx="2" fill="{TEAL}"/><rect x="{sx-9}" y="{sy-9}" width="18" height="3" fill="{WOOD}"/><rect x="{sx-9}" y="{sy+6}" width="18" height="3" fill="{WOOD}"/>'
    return out


def bunting(x1, y1, x2, y2, sag=12, colors=(ACCENT, SUN, TEAL, "#F0A58A")):
    """String of plain triangle pennants between two poles."""
    out = (f'<rect x="{x1-2}" y="{y1}" width="4" height="40" fill="{WOOD_DARK}"/><rect x="{x2-2}" y="{y2}" width="4" height="40" fill="{WOOD_DARK}"/>'
           f'<path d="M {x1} {y1} Q {(x1+x2)/2} {(y1+y2)/2 + sag*2} {x2} {y2}" fill="none" stroke="{WOOD_DARK}" stroke-width="1.4"/>')
    n = max(3, int(abs(x2 - x1) / 16))
    for i in range(1, n):
        t = i / n
        px = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * (x1 + x2) / 2 + t * t * x2
        py = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * ((y1 + y2) / 2 + sag * 2) + t * t * y2
        out += f'<path d="M {px-5:.1f} {py:.1f} L {px+5:.1f} {py:.1f} L {px:.1f} {py+10:.1f} Z" fill="{colors[i % len(colors)]}"/>'
    return out


def barge(x, y, load="#E8D5AC"):
    """Flat river barge with cargo, 70 x 26, drawn on the water."""
    return (f'<path d="M {x} {y+12} L {x+70} {y+12} L {x+62} {y+26} L {x+8} {y+26} Z" fill="{WOOD_DARK}"/>'
            f'<rect x="{x+10}" y="{y}" width="16" height="13" rx="3" fill="{load}"/><rect x="{x+28}" y="{y+2}" width="16" height="11" rx="3" fill="{load}"/>'
            f'<rect x="{x+46}" y="{y}" width="14" height="13" rx="2" fill="#C98B5A"/>')


def duck(x, y, flip=False):
    t = f' transform="translate({2*x} 0) scale(-1 1)"' if flip else ""
    return (f'<g{t}><ellipse cx="{x}" cy="{y}" rx="9" ry="6" fill="#FFFDF7"/><circle cx="{x+7}" cy="{y-6}" r="4.5" fill="#FFFDF7"/>'
            f'<path d="M {x+11} {y-6} l 5 1 l -5 2 Z" fill="{AMBER}"/><circle cx="{x+8}" cy="{y-7}" r="1" fill="{INK}"/></g>')


def signpost(x, y, right=True):
    """Signpost with a blank arrow board; base at (x, y)."""
    if right:
        board = f'<path d="M {x-14} {y-46} L {x+18} {y-46} L {x+28} {y-37} L {x+18} {y-28} L {x-14} {y-28} Z" fill="{WOOD}"/>'
    else:
        board = f'<path d="M {x+14} {y-46} L {x-18} {y-46} L {x-28} {y-37} L {x-18} {y-28} L {x+14} {y-28} Z" fill="{WOOD}"/>'
    return shadow(x, y, 14, 4) + f'<rect x="{x-3}" y="{y-50}" width="6" height="50" fill="{WOOD_DARK}"/>' + board


def lanterns(x1, y1, x2, y2, n=5):
    out = f'<path d="M {x1} {y1} Q {(x1+x2)/2} {(y1+y2)/2+14} {x2} {y2}" fill="none" stroke="{WOOD_DARK}" stroke-width="1.2"/>'
    for i in range(1, n + 1):
        t = i / (n + 1)
        px = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * (x1 + x2) / 2 + t * t * x2
        py = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * ((y1 + y2) / 2 + 14) + t * t * y2
        out += f'<rect x="{px-3.5:.1f}" y="{py+1:.1f}" width="7" height="9" rx="3" fill="{SUN}"/>'
    return out


# ---------------------------------------------------------------- home and first steps

def pond(cx, cy, rx, ry):
    """Spring pond with a sandy rim and a little sparkle."""
    return (f'<ellipse cx="{cx}" cy="{cy}" rx="{rx + 12}" ry="{ry + 10}" fill="#E6D3A3"/>'
            f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{WATER}"/>'
            f'<ellipse cx="{cx - rx * 0.2:.0f}" cy="{cy - ry * 0.15:.0f}" rx="{rx * 0.5:.0f}" ry="{ry * 0.42:.0f}" fill="#A3D9E2" opacity="0.8"/>'
            f'<path d="M {cx - rx * 0.4:.0f} {cy + ry * 0.25:.0f} q 8 -6 16 0 M {cx + rx * 0.2:.0f} {cy - ry * 0.3:.0f} q 8 -6 16 0" '
            f'stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0.8"/>')


def lily(cx, cy):
    return (f'<path d="M {cx} {cy} m -9 0 a 9 6 0 1 0 18 0 a 9 6 0 1 0 -18 0 Z" fill="{LEAF}"/>'
            f'<path d="M {cx} {cy} L {cx + 9} {cy - 2}" stroke="{WATER}" stroke-width="2"/>'
            f'<circle cx="{cx - 3}" cy="{cy - 2}" r="2.6" fill="#F0A58A"/>')


def den(x, y, w=150):
    """Otto's Den: grassy mound with a round wooden door and a little window; (x, y) top-left, about w x 74."""
    h = round(w * 0.5)
    cx = x + w / 2
    return (shadow(cx, y + h + 2, w * 0.55, 6) +
            f'<path d="M {x} {y+h} C {x + w*0.08} {y - h*0.15}, {x + w*0.92} {y - h*0.15}, {x+w} {y+h} Z" fill="#A8CF8A"/>'
            f'<path d="M {x + w*0.18} {y + h*0.35} C {x + w*0.3} {y + h*0.12}, {x + w*0.5} {y + h*0.08}, {x + w*0.62} {y + h*0.14}" '
            f'fill="none" stroke="#C6DDA4" stroke-width="6" stroke-linecap="round"/>'
            f'<path d="M {cx - 17} {y+h} L {cx - 17} {y + h - 18} A 17 17 0 0 1 {cx + 17} {y + h - 18} L {cx + 17} {y+h} Z" fill="{WOOD}"/>'
            f'<path d="M {cx - 17} {y+h} L {cx - 17} {y + h - 18} A 17 17 0 0 1 {cx + 17} {y + h - 18} L {cx + 17} {y+h} Z" fill="none" stroke="{WOOD_DARK}" stroke-width="2.4"/>'
            f'<circle cx="{cx + 9}" cy="{y + h - 12}" r="2.4" fill="{SUN}"/>'
            f'<circle cx="{cx + 34}" cy="{y + h - 26}" r="8" fill="#9FD7E0" stroke="{WOOD_DARK}" stroke-width="2.4"/>'
            f'<rect x="{cx - 46}" y="{y + h - 6}" width="20" height="6" rx="2" fill="{WOOD}"/>'
            + flowers(x + w * 0.12, y + h - 8))


def berry_bush(x, y, r=16, berry="#6E4AA8"):
    """Round bush dotted with berries; (x, y) is the base centre."""
    out = shadow(x, y + 2, r, 4, 0.08) + f'<circle cx="{x}" cy="{y - r * 0.8:.1f}" r="{r}" fill="#5E9A55"/>'
    out += f'<circle cx="{x - r * 0.35:.1f}" cy="{y - r * 1.1:.1f}" r="{r * 0.4:.1f}" fill="{LEAF}"/>'
    for dx, dy in [(-0.5, -0.6), (0.3, -1.2), (0.55, -0.5), (-0.1, -0.3), (0.05, -0.95), (-0.55, -1.05)]:
        out += f'<circle cx="{x + dx * r:.1f}" cy="{y + dy * r:.1f}" r="{max(2.2, r * 0.13):.1f}" fill="{berry}"/>'
    return out


def basket(x, y, fill="#6E4AA8"):
    """Woven basket full of berries, 34 x 26; (x, y) top-left."""
    out = (f'<path d="M {x+4} {y+10} Q {x+17} {y-8} {x+30} {y+10}" fill="none" stroke="{WOOD_DARK}" stroke-width="2.6"/>'
           + "".join(f'<circle cx="{x + 8 + i * 6}" cy="{y + 10}" r="4" fill="{fill}"/>' for i in range(4)) +
           f'<path d="M {x} {y+10} L {x+34} {y+10} L {x+29} {y+26} L {x+5} {y+26} Z" fill="#C98B5A"/>'
           f'<path d="M {x+3} {y+16} L {x+31} {y+16} M {x+4} {y+21} L {x+30} {y+21}" stroke="{WOOD_DARK}" stroke-width="1.4" opacity="0.7"/>')
    return out


def savings_tree(x, y, r=40):
    """Big old tree with a hollow holding a jar of shells; (x, y) trunk base centre."""
    out = shadow(x, y + 4, r * 0.95, 7, 0.1)
    out += (f'<path d="M {x - 20} {y + 4} C {x - 14} {y - 14}, {x - 14} {y - 40}, {x - 16} {y - 58} L {x + 16} {y - 58} '
            f'C {x + 14} {y - 40}, {x + 14} {y - 14}, {x + 20} {y + 4} Z" fill="{WOOD_DARK}"/>'
            f'<circle cx="{x}" cy="{y - 74}" r="{r}" fill="{LEAF}"/>'
            f'<circle cx="{x - r * 0.55:.1f}" cy="{y - 60}" r="{r * 0.6:.1f}" fill="{LEAF}"/>'
            f'<circle cx="{x + r * 0.55:.1f}" cy="{y - 62}" r="{r * 0.62:.1f}" fill="{LEAF}"/>'
            f'<circle cx="{x - r * 0.3:.1f}" cy="{y - 88}" r="{r * 0.42:.1f}" fill="{LEAF_LIGHT}"/>'
            f'<ellipse cx="{x}" cy="{y - 22}" rx="11" ry="15" fill="#4A2E1C"/>'
            f'<rect x="{x - 7}" y="{y - 30}" width="14" height="16" rx="3" fill="#CFEAF0" opacity="0.9"/>'
            f'<rect x="{x - 8}" y="{y - 33}" width="16" height="4" rx="1.5" fill="{WOOD}"/>'
            f'<circle cx="{x - 2}" cy="{y - 18}" r="3" fill="{SUN}"/><circle cx="{x + 3}" cy="{y - 22}" r="3" fill="#F0A58A"/>'
            f'<circle cx="{x}" cy="{y - 25}" r="2.6" fill="{SUN}"/>')
    return out


def lemonade_stand(x, y):
    """Little lemonade stand with a striped awning, a pitcher and a lemon sign; 84 x 76."""
    out = shadow(x + 42, y + 76, 50, 6)
    out += (f'<rect x="{x+6}" y="{y+18}" width="5" height="48" fill="{WOOD_DARK}"/><rect x="{x+73}" y="{y+18}" width="5" height="48" fill="{WOOD_DARK}"/>'
            f'<rect x="{x}" y="{y+46}" width="84" height="30" rx="3" fill="{SUN}"/>'
            f'<rect x="{x}" y="{y+46}" width="84" height="7" fill="{AMBER}"/>')
    for i in range(6):
        c = SUN if i % 2 == 0 else CREAM
        out += f'<rect x="{x - 4 + i * 15.3:.1f}" y="{y+6}" width="15.3" height="18" fill="{c}"/><circle cx="{x + 3.6 + i * 15.3:.1f}" cy="{y+24}" r="7.6" fill="{c}"/>'
    out += (f'<path d="M {x+24} {y+46} L {x+24} {y+30} L {x+38} {y+30} L {x+38} {y+46} Z" fill="#FFF4B8" stroke="{WOOD_DARK}" stroke-width="1.6"/>'
            f'<path d="M {x+38} {y+34} q 6 3 0 8" fill="none" stroke="{WOOD_DARK}" stroke-width="1.6"/>'
            f'<rect x="{x+48}" y="{y+36}" width="8" height="10" rx="1.5" fill="#FFF4B8" stroke="{WOOD_DARK}" stroke-width="1.2"/>'
            f'<rect x="{x+60}" y="{y+36}" width="8" height="10" rx="1.5" fill="#FFF4B8" stroke="{WOOD_DARK}" stroke-width="1.2"/>'
            f'<ellipse cx="{x+42}" cy="{y+64}" rx="12" ry="8" fill="#FFE066"/><ellipse cx="{x+42}" cy="{y+64}" rx="7" ry="4.5" fill="#FFF4B8"/>'
            f'<path d="M {x+42} {y+56} L {x+42} {y+72} M {x+34} {y+64} L {x+50} {y+64}" stroke="#F2C14E" stroke-width="1.2"/>')
    return out


def bank(x, y, roof=TEAL):
    """River Bank: stone bank with columns, a shell emblem on the pediment and a big door; 150 x 110."""
    out = shadow(x + 75, y + 110, 92, 8, 0.1)
    out += (f'<path d="M {x} {y+34} L {x+75} {y} L {x+150} {y+34} Z" fill="{roof}"/>'
            f'<path d="M {x+62} {y+28} L {x+75} {y+12} L {x+88} {y+28} Z" fill="{SUN}"/>'
            f'<path d="M {x+75} {y+28} L {x+69} {y+17} M {x+75} {y+28} L {x+75} {y+14} M {x+75} {y+28} L {x+81} {y+17}" stroke="#C9962A" stroke-width="1.4"/>'
            f'<rect x="{x}" y="{y+32}" width="150" height="9" fill="{STONE_DARK}"/>'
            f'<rect x="{x+6}" y="{y+41}" width="138" height="58" fill="{STONE}"/>')
    for cx in (x + 14, x + 38, x + 103, x + 127):
        out += f'<rect x="{cx}" y="{y+43}" width="10" height="54" fill="{STONE_DARK}"/>'
    out += (f'<path d="M {x+60} {y+99} L {x+60} {y+66} A 15 15 0 0 1 {x+90} {y+66} L {x+90} {y+99} Z" fill="{WOOD_DARK}"/>'
            f'<circle cx="{x+84}" cy="{y+82}" r="2.4" fill="{SUN}"/>'
            f'<rect x="{x-4}" y="{y+99}" width="158" height="11" fill="#D8C7A2"/>')
    return out


def mint(x, y):
    """The Mint: brick workshop with a chimney, a big coin over the door and a coin press; 120 x 96."""
    out = shadow(x + 60, y + 96, 72, 7, 0.1)
    out += (f'<rect x="{x+86}" y="{y}" width="16" height="34" fill="#B8543A"/><rect x="{x+83}" y="{y-4}" width="22" height="7" fill="#7A4B2E"/>'
            f'<circle cx="{x+98}" cy="{y-14}" r="7" fill="#FFFFFF" opacity="0.7"/><circle cx="{x+108}" cy="{y-26}" r="9" fill="#FFFFFF" opacity="0.55"/>'
            f'<path d="M {x-4} {y+34} L {x+60} {y+8} L {x+124} {y+34} Z" fill="#7A4B2E"/>'
            f'<rect x="{x}" y="{y+32}" width="120" height="64" fill="#D9825B"/>')
    for row in range(3):
        for col in range(5):
            out += f'<rect x="{x + 4 + col * 24 + (12 if row % 2 else 0)}" y="{y + 40 + row * 16}" width="18" height="2" fill="#B8543A" opacity="0.6"/>'
    out += (f'<circle cx="{x+60}" cy="{y+50}" r="13" fill="{SUN}" stroke="#C9962A" stroke-width="3"/>'
            f'<circle cx="{x+60}" cy="{y+50}" r="6" fill="none" stroke="#C9962A" stroke-width="2"/>'
            f'<rect x="{x+48}" y="{y+68}" width="24" height="28" rx="2" fill="{WOOD_DARK}"/>'
            f'<rect x="{x+10}" y="{y+64}" width="22" height="16" rx="2" fill="#9FD7E0"/><rect x="{x+88}" y="{y+64}" width="22" height="16" rx="2" fill="#9FD7E0"/>')
    return out


def bakery(x, y):
    """Bakery with a price board out front; 74 x 76."""
    out = shop(x, y, AMBER, "loaf")
    out += (f'<path d="M {x+64} {y+66} L {x+72} {y+38} L {x+92} {y+38} L {x+98} {y+66}" fill="none" stroke="{WOOD_DARK}" stroke-width="2.4"/>'
            f'<rect x="{x+68}" y="{y+36}" width="28" height="22" rx="2" fill="#2F5E4E"/>'
            f'<path d="M {x+74} {y+51} l 4 -6 l 4 6 M {x+78} {y+45} l 0 9" stroke="#F0A58A" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<circle cx="{x+89}" cy="{y+47}" r="3.5" fill="{SUN}"/>')
    return out


def river_lock(cx, cy, length=96, width=60, angle=0):
    """Canal lock on a river at (cx, cy), drawn for left-to-right flow and turned by `angle`; the up and down arrows stay upright."""
    half = length / 2
    out = (f'<g transform="rotate({angle} {cx} {cy})">'
           f'<rect x="{cx - half}" y="{cy - width/2 - 12}" width="{length}" height="12" rx="3" fill="#D8CDB8"/>'
           f'<rect x="{cx - half}" y="{cy + width/2}" width="{length}" height="12" rx="3" fill="#D8CDB8"/>'
           f'<rect x="{cx - half + 18}" y="{cy - width/2}" width="{length - 36}" height="{width}" fill="#5FB4C4"/>')
    for gx in (cx - half + 14, cx + half - 22):
        out += (f'<rect x="{gx}" y="{cy - width/2 - 6}" width="8" height="{width + 12}" rx="2" fill="{WOOD}"/>'
                f'<line x1="{gx}" y1="{cy - width/2 + 6}" x2="{gx + 8}" y2="{cy + width/2 - 6}" stroke="{WOOD_DARK}" stroke-width="2"/>'
                f'<line x1="{gx + 8}" y1="{cy - width/2 + 6}" x2="{gx}" y2="{cy + width/2 - 6}" stroke="{WOOD_DARK}" stroke-width="2"/>')
    for wx in (cx - half - 4, cx + half - 4):
        out += f'<rect x="{wx}" y="{cy - width/2 - 26}" width="8" height="16" rx="2" fill="{WOOD_DARK}"/><circle cx="{wx + 4}" cy="{cy - width/2 - 28}" r="6" fill="none" stroke="{WOOD_DARK}" stroke-width="2.4"/>'
    out += ('</g>'
            f'<path d="M {cx - 12} {cy + 7} L {cx - 12} {cy - 9} M {cx - 18} {cy - 3} L {cx - 12} {cy - 9} L {cx - 6} {cy - 3}" stroke="#FFFFFF" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.95"/>'
            f'<path d="M {cx + 12} {cy - 7} L {cx + 12} {cy + 9} M {cx + 6} {cy + 3} L {cx + 12} {cy + 9} L {cx + 18} {cy + 3}" stroke="#FFFFFF" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.95"/>')
    return out


def fence(x, y, w, posts=None):
    n = posts or max(2, int(w / 18) + 1)
    out = f'<rect x="{x}" y="{y+6}" width="{w}" height="4" rx="2" fill="{WOOD}"/><rect x="{x}" y="{y+16}" width="{w}" height="4" rx="2" fill="{WOOD}"/>'
    for i in range(n):
        out += f'<rect x="{x + i * (w - 6) / (n - 1):.1f}" y="{y}" width="6" height="26" rx="2" fill="{WOOD_DARK}"/>'
    return out


# ---------------------------------------------------------------- business quarter

def toy_boat(x, y, s=1.0, sail="#F0A58A"):
    """Small toy sailboat; (x, y) is the hull's top-left, about 26 x 26 at s=1."""
    return (f'<g transform="translate({x} {y}) scale({s})">'
            f'<path d="M 0 16 L 26 16 L 21 24 L 5 24 Z" fill="#C98B5A"/>'
            f'<line x1="13" y1="16" x2="13" y2="0" stroke="{WOOD_DARK}" stroke-width="1.6"/>'
            f'<path d="M 14 1 L 14 14 L 23 14 Z" fill="{sail}"/></g>')


def toy_workshop(x, y):
    """Toy Workshop: timber house with a big shop window full of toy boats and a boat sign; 112 x 92."""
    out = shadow(x + 56, y + 92, 66, 7)
    out += (f'<rect x="{x+4}" y="{y+30}" width="104" height="62" fill="#E9C9A0"/>'
            f'<path d="M {x-4} {y+32} L {x+56} {y} L {x+116} {y+32} Z" fill="{TEAL}"/>'
            f'<rect x="{x+76}" y="{y+6}" width="12" height="20" fill="#B8543A"/>')
    for i in range(5):
        out += f'<line x1="{x+4}" y1="{y + 42 + i * 11}" x2="{x+108}" y2="{y + 42 + i * 11}" stroke="#D2AE82" stroke-width="1.4"/>'
    out += (f'<rect x="{x+14}" y="{y+46}" width="52" height="30" rx="3" fill="#CFEAF0" stroke="{WOOD_DARK}" stroke-width="3"/>'
            + toy_boat(x + 18, y + 50, 0.8, "#F0A58A") + toy_boat(x + 40, y + 52, 0.7, SUN) +
            f'<rect x="{x+76}" y="{y+56}" width="20" height="36" rx="2" fill="{WOOD_DARK}"/>'
            f'<rect x="{x+38}" y="{y+12}" width="36" height="16" rx="3" fill="{CREAM}"/>' + toy_boat(x + 46, y + 11, 0.62, ACCENT))
    return out


def sales_table(x, y):
    """Trestle table with toy boats for sale; 70 x 34."""
    return (shadow(x + 35, y + 34, 40, 4) + f'<rect x="{x}" y="{y+12}" width="70" height="8" rx="2" fill="{WOOD}"/>'
            f'<path d="M {x+6} {y+20} L {x+2} {y+34} M {x+64} {y+20} L {x+68} {y+34}" stroke="{WOOD_DARK}" stroke-width="3"/>'
            + toy_boat(x + 4, y - 4, 0.62, "#F0A58A") + toy_boat(x + 24, y - 4, 0.62, SUN) + toy_boat(x + 44, y - 4, 0.62, "#9FD7E0"))


def sweet_kiosk(x, y):
    """Round sweet kiosk with a candy jar sign; 56 x 70. Small prices."""
    out = shadow(x + 28, y + 70, 34, 5)
    out += (f'<rect x="{x+6}" y="{y+30}" width="44" height="40" rx="4" fill="#F7C6D0"/>'
            f'<path d="M {x} {y+32} Q {x+28} {y+4} {x+56} {y+32} Z" fill="#E8735A"/>'
            f'<path d="M {x+14} {y+32} Q {x+28} {y+10} {x+42} {y+32}" fill="none" stroke="{CREAM}" stroke-width="3"/>'
            f'<rect x="{x+12}" y="{y+40}" width="32" height="12" rx="3" fill="{CREAM}"/>'
            + "".join(f'<circle cx="{x + 17 + i * 7}" cy="{y + 46}" r="3" fill="{c}"/>' for i, c in enumerate(["#E8735A", SUN, "#9FD7E0", LEAF, "#6E4AA8"])) +
            f'<rect x="{x+20}" y="{y-6}" width="16" height="14" rx="4" fill="#CFEAF0" stroke="{WOOD_DARK}" stroke-width="1.6"/>'
            f'<circle cx="{x+25}" cy="{y+3}" r="2.6" fill="#E8735A"/><circle cx="{x+31}" cy="{y+2}" r="2.6" fill="{SUN}"/>')
    return out


def bicycle(x, y, color=TEAL):
    """Bicycle, 44 x 26; (x, y) top-left."""
    return (f'<circle cx="{x+9}" cy="{y+17}" r="8.5" fill="none" stroke="{INK}" stroke-width="2.4"/>'
            f'<circle cx="{x+35}" cy="{y+17}" r="8.5" fill="none" stroke="{INK}" stroke-width="2.4"/>'
            f'<path d="M {x+9} {y+17} L {x+18} {y+6} L {x+30} {y+6} L {x+35} {y+17} M {x+18} {y+6} L {x+22} {y+17} L {x+30} {y+6} M {x+22} {y+17} L {x+9} {y+17}" '
            f'fill="none" stroke="{color}" stroke-width="3" stroke-linejoin="round"/>'
            f'<path d="M {x+15} {y+3} L {x+21} {y+3} M {x+29} {y+6} L {x+31} {y} L {x+35} {y}" stroke="{INK}" stroke-width="2.2" stroke-linecap="round" fill="none"/>')


def bike_shop(x, y):
    """Bike shop with a bicycle out front; 92 x 72. Big prices."""
    return shop(x, y, TEAL, "wheel") + bicycle(x + 56, y + 44, ACCENT)


def ice_cream_cart(x, y, umbrella=ACCENT, flip=False):
    """Ice cream cart with a parasol and a cone sign; 64 x 80."""
    t = f' transform="translate({2 * x + 64} 0) scale(-1 1)"' if flip else ""
    out = f'<g{t}>' + shadow(x + 30, y + 80, 36, 5)
    out += (f'<line x1="{x+30}" y1="{y+18}" x2="{x+30}" y2="{y+52}" stroke="{WOOD_DARK}" stroke-width="2.4"/>'
            f'<path d="M {x} {y+20} Q {x+30} {y-10} {x+60} {y+20} Z" fill="{umbrella}"/>'
            f'<path d="M {x+15} {y+20} Q {x+30} {y-2} {x+45} {y+20}" fill="none" stroke="{CREAM}" stroke-width="3"/>'
            f'<rect x="{x+4}" y="{y+48}" width="50" height="22" rx="4" fill="{CREAM}"/>'
            f'<path d="M {x+54} {y+54} L {x+66} {y+48}" stroke="{WOOD_DARK}" stroke-width="3" stroke-linecap="round"/>'
            f'<circle cx="{x+14}" cy="{y+74}" r="6" fill="{WOOD_DARK}"/><circle cx="{x+44}" cy="{y+74}" r="6" fill="{WOOD_DARK}"/>'
            f'<path d="M {x+24} {y+56} L {x+29} {y+67} L {x+34} {y+56} Z" fill="{AMBER}"/>'
            f'<circle cx="{x+29}" cy="{y+54}" r="5" fill="#F7C6D0"/></g>')
    return out


def kite(x, y, color, tail_dir=1):
    """Diamond kite with a bow tail; (x, y) is the kite centre."""
    out = (f'<path d="M {x} {y-16} L {x+12} {y} L {x} {y+18} L {x-12} {y} Z" fill="{color}"/>'
           f'<path d="M {x} {y-16} L {x} {y+18} M {x-12} {y} L {x+12} {y}" stroke="{CREAM}" stroke-width="1.4"/>'
           f'<path d="M {x} {y+18} q {6 * tail_dir} 10 0 20 t 0 20" fill="none" stroke="{INK}" stroke-width="1.2"/>')
    for i, dy in enumerate((26, 38)):
        out += f'<path d="M {x - 4} {y + dy} L {x + 4} {y + dy + 4} M {x + 4} {y + dy} L {x - 4} {y + dy + 4}" stroke="{SUN if i else ACCENT}" stroke-width="2.6"/>'
    return out


def kite_line(x1, y1, x2, y2):
    return f'<path d="M {x1} {y1} Q {(x1 + x2) / 2 + 10} {(y1 + y2) / 2 + 20} {x2} {y2}" fill="none" stroke="{INK}" stroke-width="1" opacity="0.6"/>'


def notice_board(x, y):
    """Notice board covered in colourful posters (no text); 58 x 60."""
    out = (shadow(x + 29, y + 60, 32, 4) + f'<rect x="{x+6}" y="{y+30}" width="5" height="30" fill="{WOOD_DARK}"/><rect x="{x+47}" y="{y+30}" width="5" height="30" fill="{WOOD_DARK}"/>'
           f'<rect x="{x}" y="{y}" width="58" height="40" rx="3" fill="{WOOD}"/><path d="M {x-4} {y+2} L {x+29} {y-12} L {x+62} {y+2}" fill="none" stroke="{WOOD_DARK}" stroke-width="4" stroke-linecap="round"/>')
    for px, py, pw, ph, c in [(4, 4, 18, 14, "#F7C6D0"), (25, 6, 14, 18, SUN), (42, 4, 12, 14, "#9FD7E0"), (6, 21, 16, 15, CREAM), (40, 21, 14, 15, "#F0A58A")]:
        out += f'<rect x="{x+px}" y="{y+py}" width="{pw}" height="{ph}" rx="1.5" fill="{c}"/>'
    return out


def scaffold_house(x, y):
    """House being built: brick walls part way up, timber frame, scaffold, ladder, brick pile; 110 x 100."""
    out = shadow(x + 55, y + 100, 64, 7)
    out += (f'<rect x="{x+10}" y="{y+56}" width="80" height="44" fill="#D9825B"/>'
            f'<path d="M {x+10} {y+56} L {x+10} {y+24} L {x+90} {y+24} L {x+90} {y+56} M {x+50} {y+24} L {x+50} {y+56} M {x+10} {y+24} L {x+50} {y+2} L {x+90} {y+24}" '
            f'fill="none" stroke="{WOOD}" stroke-width="4" stroke-linejoin="round"/>')
    for row in range(3):
        out += f'<line x1="{x+10}" y1="{y + 66 + row * 11}" x2="{x+90}" y2="{y + 66 + row * 11}" stroke="#B8543A" stroke-width="1.4"/>'
    out += (f'<path d="M {x+94} {y+100} L {x+94} {y+20} M {x+108} {y+100} L {x+108} {y+20} M {x+92} {y+40} L {x+110} {y+40} M {x+92} {y+64} L {x+110} {y+64}" '
            f'stroke="{WOOD_DARK}" stroke-width="3"/>'
            f'<path d="M {x-2} {y+100} L {x+10} {y+40} M {x+8} {y+100} L {x+20} {y+40}" stroke="{WOOD}" stroke-width="2.6"/>')
    for i in range(4):
        out += f'<line x1="{x + 0.5 + i * 2.6:.1f}" y1="{y + 88 - i * 14}" x2="{x + 10.5 + i * 2.6:.1f}" y2="{y + 88 - i * 14}" stroke="{WOOD}" stroke-width="2.2"/>'
    for bx, by in [(x - 14, y + 92), (x - 2, y + 92), (x - 8, y + 85)]:
        out += f'<rect x="{bx}" y="{by}" width="11" height="7" rx="1" fill="#D9825B" stroke="#B8543A" stroke-width="1"/>'
    return out


def hard_hat_board(x, y):
    """Small 'helpers wanted' board showing two little otter heads; 40 x 46."""
    out = (f'<rect x="{x+18}" y="{y+24}" width="4" height="22" fill="{WOOD_DARK}"/>'
           f'<rect x="{x}" y="{y}" width="40" height="28" rx="3" fill="{SUN}"/>')
    for hx in (x + 12, x + 28):
        out += (f'<circle cx="{hx}" cy="{y+16}" r="6" fill="{FUR}"/><ellipse cx="{hx}" cy="{y+18}" rx="4" ry="2.6" fill="#EBCFA6"/>'
                f'<path d="M {hx-7} {y+12} Q {hx} {y+3} {hx+7} {y+12} Z" fill="{AMBER}"/>')
    return out


def boatworks(x, y):
    """Boatworks: big factory with a sawtooth roof, chimney and a boat in the doorway; 190 x 96. Big business."""
    out = shadow(x + 95, y + 96, 110, 8, 0.1)
    out += (f'<rect x="{x+150}" y="{y-10}" width="18" height="44" fill="#B8543A"/><rect x="{x+147}" y="{y-14}" width="24" height="7" fill="#7A4B2E"/>'
            f'<circle cx="{x+162}" cy="{y-24}" r="7" fill="#FFFFFF" opacity="0.7"/><circle cx="{x+172}" cy="{y-36}" r="9" fill="#FFFFFF" opacity="0.55"/>'
            f'<rect x="{x}" y="{y+34}" width="190" height="62" fill="#E9C9A0"/>')
    for i in range(4):
        sx = x + i * 47.5
        out += (f'<path d="M {sx} {y+34} L {sx + 47.5} {y+12} L {sx + 47.5} {y+34} Z" fill="{TEAL}"/>'
                f'<path d="M {sx + 40} {y+20} L {sx + 47.5} {y+16} L {sx + 47.5} {y+34} L {sx + 40} {y+34} Z" fill="#CFEAF0"/>')
    out += (f'<path d="M {x+66} {y+96} L {x+66} {y+56} A 29 20 0 0 1 {x+124} {y+56} L {x+124} {y+96} Z" fill="#7A4B2E"/>'
            f'<path d="M {x+74} {y+86} L {x+116} {y+86} L {x+110} {y+94} L {x+80} {y+94} Z" fill="#C98B5A"/>'
            f'<line x1="{x+95}" y1="{y+86}" x2="{x+95}" y2="{y+62}" stroke="{CREAM}" stroke-width="2"/>'
            f'<path d="M {x+97} {y+64} L {x+97} {y+84} L {x+110} {y+84} Z" fill="{CREAM}"/>')
    for wx in (x + 12, x + 36, x + 140, x + 164):
        out += f'<rect x="{wx}" y="{y+50}" width="16" height="14" rx="2" fill="#9FD7E0"/>'
    return out


def tiny_stall(x, y):
    """A one-otter stall, to sit beside the Boatworks as the small business; 40 x 46."""
    out = shadow(x + 20, y + 46, 24, 4)
    out += f'<rect x="{x+4}" y="{y+16}" width="3" height="20" fill="{WOOD_DARK}"/><rect x="{x+33}" y="{y+16}" width="3" height="20" fill="{WOOD_DARK}"/>'
    for i in range(3):
        c = "#9FD7E0" if i % 2 == 0 else CREAM
        out += f'<rect x="{x + i * 13.3:.1f}" y="{y+6}" width="13.3" height="12" fill="{c}"/>'
    out += f'<rect x="{x}" y="{y+30}" width="40" height="16" rx="2" fill="#C98B5A"/>' + toy_boat(x + 8, y + 18, 0.55, SUN)
    return out


# ---------------------------------------------------------------- civic places (drawn with equal warmth)

def hill(cx, cy, rx, ry, fill="#C6DDA4"):
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{fill}"/><ellipse cx="{cx - rx * 0.25:.0f}" cy="{cy - ry * 0.3:.0f}" rx="{rx * 0.45:.0f}" ry="{ry * 0.35:.0f}" fill="#D3E6B5"/>'


def meeting_tree(x, y, r=46):
    """Big shady tree with a ring of stools where neighbours meet; (x, y) trunk base."""
    out = shadow(x, y + 8, r * 1.3, 12, 0.08)
    for ang in range(0, 360, 45):
        sx = x + math.cos(math.radians(ang)) * r * 1.05
        sy = y + 6 + math.sin(math.radians(ang)) * r * 0.36
        if 200 < ang < 340:
            continue
        out += f'<ellipse cx="{sx:.1f}" cy="{sy:.1f}" rx="8" ry="4.5" fill="{WOOD}"/><rect x="{sx - 2:.1f}" y="{sy:.1f}" width="4" height="7" fill="{WOOD_DARK}"/>'
    out += (f'<path d="M {x - 14} {y + 6} C {x - 10} {y - 12}, {x - 10} {y - 30}, {x - 12} {y - 44} L {x + 12} {y - 44} '
            f'C {x + 10} {y - 30}, {x + 10} {y - 12}, {x + 14} {y + 6} Z" fill="{WOOD_DARK}"/>'
            f'<circle cx="{x}" cy="{y - 62}" r="{r * 0.82:.0f}" fill="{LEAF}"/><circle cx="{x - r * 0.6:.0f}" cy="{y - 48}" r="{r * 0.55:.0f}" fill="{LEAF}"/>'
            f'<circle cx="{x + r * 0.62:.0f}" cy="{y - 50}" r="{r * 0.55:.0f}" fill="{LEAF}"/><circle cx="{x - r * 0.3:.0f}" cy="{y - 78}" r="{r * 0.35:.0f}" fill="{LEAF_LIGHT}"/>')
    return out


def ballot_box(x, y):
    """Wooden ballot box with a paper going into the slot; (x, y) top-left, 26 x 26."""
    return (f'<rect x="{x}" y="{y+8}" width="26" height="18" rx="2" fill="{WOOD}"/><rect x="{x+7}" y="{y+8}" width="12" height="2.6" fill="{WOOD_DARK}"/>'
            f'<rect x="{x+9}" y="{y-2}" width="8" height="11" rx="1" fill="#FFFFFF" stroke="#C3B490" stroke-width="1"/>'
            f'<path d="M {x+11} {y+3} l 2 2 l 3 -4" stroke="{TEAL}" stroke-width="1.4" fill="none"/>')


def voting_tent(x, y, color=TEAL):
    """Striped voting tent with a ballot box at the door; 90 x 70."""
    out = shadow(x + 45, y + 70, 52, 6)
    out += f'<path d="M {x} {y+70} L {x+45} {y} L {x+90} {y+70} Z" fill="{CREAM}"/>'
    for i in range(1, 6, 2):
        out += f'<path d="M {x + 45} {y} L {x + i * 15} {y + 70} L {x + (i + 1) * 15} {y + 70} Z" fill="{color}"/>'
    out += (f'<path d="M {x+36} {y+70} L {x+45} {y+40} L {x+54} {y+70} Z" fill="#7A4B2E"/>'
            f'<line x1="{x+45}" y1="{y}" x2="{x+45}" y2="{y-14}" stroke="{WOOD_DARK}" stroke-width="2"/>'
            f'<circle cx="{x+45}" cy="{y-16}" r="4" fill="{SUN}"/>' + ballot_box(x + 62, y + 46))
    return out


def pavilion(x, y, roof=ACCENT):
    """Round open pavilion with a dome, 96 x 84 (assembly where everyone has a say)."""
    out = shadow(x + 48, y + 84, 56, 7)
    out += (f'<ellipse cx="{x+48}" cy="{y+80}" rx="50" ry="8" fill="#D8C7A2"/>'
            f'<path d="M {x+4} {y+34} Q {x+48} {y-12} {x+92} {y+34} Z" fill="{roof}"/>'
            f'<rect x="{x}" y="{y+32}" width="96" height="7" rx="3" fill="{STONE_DARK}"/>')
    for cx in (x + 8, x + 30, x + 58, x + 80):
        out += f'<rect x="{cx}" y="{y+39}" width="8" height="40" fill="{STONE}"/>'
    out += f'<circle cx="{x+48}" cy="{y+6}" r="5" fill="{SUN}"/>'
    for sx in (x + 40, x + 48, x + 56):
        out += f'<ellipse cx="{sx}" cy="{y+72}" rx="4" ry="2.5" fill="{WOOD}"/>'
    return out


def pennant(x, y, color):
    """Plain one-colour pennant on a pole (not a real flag); (x, y) is the top of the pole."""
    return (f'<line x1="{x}" y1="{y}" x2="{x}" y2="{y+20}" stroke="{WOOD_DARK}" stroke-width="2"/>'
            f'<path d="M {x} {y} L {x+16} {y+5} L {x} {y+10} Z" fill="{color}"/>')


def castle(x, y):
    """Friendly castle: two round towers, a gate and a crown-shaped weather vane; 120 x 110."""
    out = shadow(x + 60, y + 110, 70, 8, 0.1)
    out += (f'<rect x="{x+20}" y="{y+50}" width="80" height="60" fill="{STONE}"/>'
            f'<path d="M {x+20} {y+50} l 0 -10 l 12 0 l 0 10 l 12 0 l 0 -10 l 12 0 l 0 10 l 12 0 l 0 -10 l 12 0 l 0 10 l 8 0 l 0 -10 l 12 0 l 0 10" fill="{STONE}"/>'
            f'<path d="M {x+48} {y+110} L {x+48} {y+86} A 12 12 0 0 1 {x+72} {y+86} L {x+72} {y+110} Z" fill="{WOOD_DARK}"/>')
    for tx in (x + 4, x + 92):
        out += (f'<rect x="{tx}" y="{y+40}" width="24" height="70" fill="{STONE_DARK}"/>'
                f'<path d="M {tx - 4} {y+42} L {tx + 12} {y+8} L {tx + 28} {y+42} Z" fill="{TEAL}"/>'
                f'<rect x="{tx+8}" y="{y+62}" width="8" height="12" rx="4" fill="#FFE9A8"/>' + pennant(tx + 12, y - 8, SUN))
    out += (f'<path d="M {x+48} {y+30} l 4 -10 l 4 6 l 4 -8 l 4 8 l 4 -6 l 4 10 Z" fill="{SUN}"/>'
            f'<line x1="{x+60}" y1="{y+30}" x2="{x+60}" y2="{y+40}" stroke="{WOOD_DARK}" stroke-width="2"/>'
            f'<rect x="{x+30}" y="{y+64}" width="10" height="12" rx="5" fill="#FFE9A8"/><rect x="{x+80}" y="{y+64}" width="10" height="12" rx="5" fill="#FFE9A8"/>')
    return out + flowers(x + 6, y + 112) + flowers(x + 94, y + 112)


def tall_tower(x, y):
    """Tall round tower with a balcony and a big window, where one leader decides; 120 x 110 like the castle."""
    out = shadow(x + 60, y + 110, 70, 8, 0.1)
    out += (f'<rect x="{x+20}" y="{y+82}" width="80" height="28" fill="{STONE}"/>'
            f'<rect x="{x+40}" y="{y+20}" width="40" height="90" fill="{STONE_DARK}"/>'
            f'<path d="M {x+34} {y+22} L {x+60} {y-12} L {x+86} {y+22} Z" fill="{ACCENT}"/>'
            f'<rect x="{x+34}" y="{y+46}" width="52" height="6" rx="2" fill="{WOOD}"/>'
            f'<path d="M {x+36} {y+46} L {x+36} {y+38} M {x+46} {y+46} L {x+46} {y+38} M {x+56} {y+46} L {x+56} {y+38} M {x+66} {y+46} L {x+66} {y+38} M {x+76} {y+46} L {x+76} {y+38} M {x+84} {y+46} L {x+84} {y+38} M {x+34} {y+38} L {x+86} {y+38}" stroke="{WOOD_DARK}" stroke-width="1.8"/>'
            f'<rect x="{x+52}" y="{y+26}" width="16" height="12" rx="6" fill="#FFE9A8"/>'
            f'<rect x="{x+50}" y="{y+60}" width="20" height="16" rx="8" fill="#FFE9A8"/>'
            f'<path d="M {x+50} {y+110} L {x+50} {y+92} A 10 10 0 0 1 {x+70} {y+92} L {x+70} {y+110} Z" fill="{WOOD_DARK}"/>'
            + pennant(x + 60, y - 28, SUN))
    return out + flowers(x + 6, y + 112) + flowers(x + 94, y + 112)


def veg_rows(x, y, w, h, colors=("#E8735A", SUN, LEAF)):
    out = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="6" fill="#B98A5E"/>'
    rows = max(2, int(h / 12))
    for r in range(rows):
        ry = y + 7 + r * (h - 10) / max(1, rows - 1) * 0.95
        for cx in range(int(x) + 8, int(x + w) - 4, 12):
            out += f'<circle cx="{cx}" cy="{ry:.1f}" r="3.6" fill="{LEAF}"/><circle cx="{cx + 1}" cy="{ry - 1:.1f}" r="1.6" fill="{colors[r % len(colors)]}"/>'
    return out


def family_plots(x, y):
    """Three cottages, each with its own fenced veggie plot and a little stall; 210 x 120."""
    out = ""
    for i, roof in enumerate(["#C24E2E", "#1F6B7A", AMBER]):
        px = x + i * 72
        out += house(px + 8, y + 22, roof, 40) + veg_rows(px + 2, y + 66, 56, 34) + fence(px, y + 96, 60, 4)
    out += f'<rect x="{x+60}" y="{y+108}" width="20" height="12" rx="2" fill="#C98B5A"/><circle cx="{x+66}" cy="{y+107}" r="3.4" fill="#E8735A"/><circle cx="{x+74}" cy="{y+107}" r="3.4" fill="{SUN}"/>'
    return out


def shared_field(x, y):
    """One big field everyone tends, with one shared barn and a row of baskets; 210 x 120."""
    out = veg_rows(x, y + 50, 150, 64) + barn(x + 150, y + 30)
    out += "".join(f'<rect x="{x + 6 + i * 30}" y="{y + 36}" width="22" height="12" rx="3" fill="#C98B5A"/>'
                   f'<circle cx="{x + 12 + i * 30}" cy="{y + 36}" r="3.4" fill="{"#E8735A" if i % 2 else SUN}"/>'
                   f'<circle cx="{x + 20 + i * 30}" cy="{y + 36}" r="3.4" fill="{LEAF}"/>' for i in range(5))
    return out


def court(x, y):
    """Court house with a balance-scale sign; 100 x 90."""
    out = shadow(x + 50, y + 90, 60, 6)
    out += (f'<path d="M {x} {y+28} L {x+50} {y} L {x+100} {y+28} Z" fill="#6E4AA8"/>'
            f'<rect x="{x}" y="{y+26}" width="100" height="7" fill="{STONE_DARK}"/><rect x="{x+6}" y="{y+33}" width="88" height="50" fill="{STONE}"/>')
    for cx in (x + 12, x + 30, x + 62, x + 80):
        out += f'<rect x="{cx}" y="{y+35}" width="8" height="46" fill="{STONE_DARK}"/>'
    out += (f'<rect x="{x+42}" y="{y+56}" width="16" height="27" fill="{WOOD_DARK}"/><rect x="{x-2}" y="{y+82}" width="104" height="8" fill="#D8C7A2"/>'
            f'<g transform="translate({x+50} {y+24}) scale(0.5) translate({-(x+50)} {-(y+24)})">{balance(x + 50, y + 24, SUN)}</g>')
    return out


def council_house(x, y):
    """Council house with a round window and a long table seen through the door; 100 x 90."""
    out = shadow(x + 50, y + 90, 60, 6)
    out += (f'<path d="M {x+4} {y+34} Q {x+50} {y-14} {x+96} {y+34} Z" fill="{TEAL}"/>'
            f'<rect x="{x+4}" y="{y+32}" width="92" height="52" fill="{STONE}"/>'
            f'<circle cx="{x+50}" cy="{y+20}" r="8" fill="#FFE9A8" stroke="{STONE_DARK}" stroke-width="3"/>'
            f'<rect x="{x+34}" y="{y+52}" width="32" height="32" rx="2" fill="#7A4B2E"/>'
            f'<rect x="{x+38}" y="{y+68}" width="24" height="5" rx="2" fill="{WOOD}"/>'
            + "".join(f'<circle cx="{x + 41 + i * 6}" cy="{y + 64}" r="2.6" fill="{SUN}"/>' for i in range(4)) +
            f'<rect x="{x+12}" y="{y+46}" width="14" height="14" rx="2" fill="#9FD7E0"/><rect x="{x+74}" y="{y+46}" width="14" height="14" rx="2" fill="#9FD7E0"/>'
            f'<rect x="{x-2}" y="{y+82}" width="104" height="8" fill="#D8C7A2"/>')
    return out


def lake_island(cx, cy, rx, ry, island_dy, irx, iry):
    """Widened river pool with an island set below centre; returns (water, island) markup."""
    water = (f'<ellipse cx="{cx}" cy="{cy}" rx="{rx + 12}" ry="{ry + 12}" fill="#E6D3A3"/>'
             f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{WATER}"/>')
    island = (f'<ellipse cx="{cx}" cy="{cy + island_dy}" rx="{irx + 6}" ry="{iry + 5}" fill="#E6D3A3"/>'
              f'<ellipse cx="{cx}" cy="{cy + island_dy}" rx="{irx}" ry="{iry}" fill="#C6DDA4"/>')
    return water, island


def domed_bank(x, y):
    """Small domed central bank for the island; 84 x 70."""
    out = shadow(x + 42, y + 70, 48, 5)
    out += (f'<path d="M {x+16} {y+28} A 26 24 0 0 1 {x+68} {y+28} Z" fill="{SUN}"/>'
            f'<rect x="{x+38}" y="{y-6}" width="8" height="10" fill="#C9962A"/><circle cx="{x+42}" cy="{y-8}" r="4" fill="{SUN}"/>'
            f'<rect x="{x+4}" y="{y+26}" width="76" height="7" fill="{STONE_DARK}"/><rect x="{x+8}" y="{y+33}" width="68" height="31" fill="{STONE}"/>')
    for cx in (x + 14, x + 28, x + 50, x + 64):
        out += f'<rect x="{cx}" y="{y+35}" width="6" height="28" fill="{STONE_DARK}"/>'
    out += f'<rect x="{x+36}" y="{y+44}" width="12" height="20" fill="{WOOD_DARK}"/><rect x="{x+2}" y="{y+63}" width="80" height="7" fill="#D8C7A2"/>'
    return out


def rescue_boat(x, y):
    """Cheerful rescue boat with a ring buoy, bailing a little leaky boat with a bucket; about 90 x 34, on water."""
    return (f'<path d="M {x} {y+14} L {x+50} {y+14} L {x+44} {y+28} L {x+6} {y+28} Z" fill="{ACCENT}"/>'
            f'<rect x="{x+14}" y="{y+2}" width="20" height="12" rx="2" fill="{CREAM}"/>'
            f'<circle cx="{x+40}" cy="{y+8}" r="6" fill="none" stroke="#FFFFFF" stroke-width="3.4"/><circle cx="{x+40}" cy="{y+8}" r="6" fill="none" stroke="{ACCENT}" stroke-width="3.4" stroke-dasharray="4.7 4.7"/>'
            f'<path d="M {x+58} {y+18} L {x+88} {y+18} L {x+84} {y+28} L {x+62} {y+28} Z" fill="#C98B5A"/>'
            f'<path d="M {x+66} {y+10} L {x+74} {y+10} L {x+72} {y+18} L {x+68} {y+18} Z" fill="#9FD7E0"/>'
            f'<path d="M {x+76} {y+8} q 4 -8 10 -4" fill="none" stroke="#A3D9E2" stroke-width="2.4" stroke-linecap="round"/>'
            f'<path d="M {x+50} {y+20} L {x+58} {y+22}" stroke="{WOOD_DARK}" stroke-width="2"/>')


def counting_house(x, y):
    """Counting House with an abacus sign and a tall stack of ledgers by the door; 100 x 92."""
    out = shadow(x + 50, y + 92, 60, 6)
    out += (f'<rect x="{x+4}" y="{y+30}" width="92" height="62" fill="#E9C9A0"/>'
            f'<path d="M {x-4} {y+32} L {x+50} {y} L {x+104} {y+32} Z" fill="#7A4B2E"/>'
            f'<rect x="{x+26}" y="{y+38}" width="48" height="24" rx="2" fill="{CREAM}" stroke="{WOOD_DARK}" stroke-width="2"/>')
    for i, n in enumerate((4, 2, 3)):
        ry = y + 44 + i * 7
        out += f'<line x1="{x+28}" y1="{ry}" x2="{x+72}" y2="{ry}" stroke="{WOOD_DARK}" stroke-width="1.2"/>'
        out += "".join(f'<circle cx="{x + 32 + j * 6}" cy="{ry}" r="2.6" fill="{[ACCENT, TEAL, SUN][i]}"/>' for j in range(n))
    out += f'<rect x="{x+40}" y="{y+68}" width="20" height="24" rx="2" fill="{WOOD_DARK}"/>'
    for i, c in enumerate([TEAL, ACCENT, SUN, "#6E4AA8", TEAL]):
        out += f'<rect x="{x + 70 - (i % 2) * 2}" y="{y + 84 - i * 6}" width="22" height="6" rx="1.5" fill="{c}"/>'
    return out


def lookout(x, y):
    """Wooden lookout tower with a telescope, to see everything the land makes; (x, y) top-left, 70 x 120."""
    out = shadow(x + 35, y + 120, 34, 5)
    out += (f'<path d="M {x+12} {y+120} L {x+22} {y+40} M {x+58} {y+120} L {x+48} {y+40} M {x+15} {y+96} L {x+55} {y+96} M {x+18} {y+70} L {x+52} {y+70} '
            f'M {x+15} {y+96} L {x+52} {y+70} M {x+55} {y+96} L {x+18} {y+70}" stroke="{WOOD_DARK}" stroke-width="3.4" stroke-linecap="round"/>'
            f'<rect x="{x+8}" y="{y+30}" width="54" height="12" rx="2" fill="{WOOD}"/>'
            f'<path d="M {x+4} {y+12} L {x+35} {y-8} L {x+66} {y+12} Z" fill="{ACCENT}"/>'
            f'<rect x="{x+10}" y="{y+12}" width="4" height="18" fill="{WOOD_DARK}"/><rect x="{x+56}" y="{y+12}" width="4" height="18" fill="{WOOD_DARK}"/>'
            f'<g transform="rotate(-20 {x+44} {y+24})"><rect x="{x+34}" y="{y+20}" width="26" height="7" rx="3" fill="{SUN}"/><rect x="{x+58}" y="{y+19}" width="5" height="9" rx="2" fill="#C9962A"/></g>')
    return out


# ---------------------------------------------------------------- history: calm places of the past

def garden_palace(x, y):
    """Domed garden pavilion with pointed arches and two slim corner towers; 140 x 110."""
    out = shadow(x + 70, y + 110, 84, 8, 0.1)
    out += (f'<rect x="{x+14}" y="{y+50}" width="112" height="56" fill="#F7EFE2"/>'
            f'<path d="M {x+40} {y+52} C {x+40} {y+14}, {x+100} {y+14}, {x+100} {y+52} Z" fill="#F7EFE2"/>'
            f'<path d="M {x+46} {y+50} C {x+48} {y+22}, {x+92} {y+22}, {x+94} {y+50}" fill="none" stroke="#E5D8BA" stroke-width="3"/>'
            f'<path d="M {x+70} {y+16} L {x+70} {y+4}" stroke="{SUN}" stroke-width="3" stroke-linecap="round"/><circle cx="{x+70}" cy="{y+2}" r="3.5" fill="{SUN}"/>')
    for ax in (x + 26, x + 58, x + 90):
        out += f'<path d="M {ax} {y+104} L {ax} {y+76} Q {ax + 12} {y+58} {ax + 24} {y+76} L {ax + 24} {y+104} Z" fill="#9FD7E0" stroke="#E5D8BA" stroke-width="2"/>'
    for tx in (x + 2, x + 126):
        out += (f'<rect x="{tx}" y="{y+30}" width="12" height="76" fill="#EFE3CF"/>'
                f'<path d="M {tx - 2} {y+32} C {tx} {y+18}, {tx + 12} {y+18}, {tx + 14} {y+32} Z" fill="#F7EFE2"/>'
                f'<circle cx="{tx + 6}" cy="{y+16}" r="2.5" fill="{SUN}"/>')
    out += f'<rect x="{x}" y="{y+104}" width="140" height="6" fill="#E5D8BA"/>'
    return out


def charbagh(x, y, w, h):
    """Four-part garden cut by water channels with a fountain in the middle."""
    cx, cy = x + w / 2, y + h / 2
    out = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="6" fill="#B5D493"/>'
    out += (f'<rect x="{cx - 4}" y="{y}" width="8" height="{h}" fill="{WATER}"/><rect x="{x}" y="{cy - 4}" width="{w}" height="8" fill="{WATER}"/>'
            f'<circle cx="{cx}" cy="{cy}" r="9" fill="#E5D8BA"/><circle cx="{cx}" cy="{cy}" r="5" fill="#A3D9E2"/>')
    for qx in (x + w * 0.25, x + w * 0.75):
        for qy in (y + h * 0.25, y + h * 0.75):
            out += f'<circle cx="{qx:.0f}" cy="{qy:.0f}" r="{min(w, h) * 0.12:.0f}" fill="{LEAF}"/>' + flowers(qx - 8, qy + 6)
    return out


def tall_ship(x, y, hull="#8A5A3B"):
    """Old sailing ship with three square sails and a plain pennant (no flag); (x, y) top-left, 96 x 86."""
    out = (f'<path d="M {x} {y+62} L {x+96} {y+62} L {x+84} {y+84} L {x+12} {y+84} Z" fill="{hull}"/>'
           f'<rect x="{x+4}" y="{y+58}" width="88" height="6" rx="2" fill="#C98B5A"/>')
    for mx, top in ((x + 26, y + 18), (x + 50, y + 6), (x + 74, y + 20)):
        out += (f'<line x1="{mx}" y1="{top}" x2="{mx}" y2="{y+60}" stroke="#5E3A24" stroke-width="2.4"/>'
                f'<path d="M {mx - 14} {top + 6} Q {mx} {top + 2} {mx + 14} {top + 6} L {mx + 12} {top + 22} Q {mx} {top + 18} {mx - 12} {top + 22} Z" fill="{CREAM}"/>'
                f'<path d="M {mx - 16} {top + 26} Q {mx} {top + 22} {mx + 16} {top + 26} L {mx + 14} {top + 42} Q {mx} {top + 38} {mx - 14} {top + 42} Z" fill="{CREAM}"/>')
    out += f'<path d="M {x+50} {y+6} L {x+50} {y-4} L {x+64} {y}" fill="{SUN}" stroke="#5E3A24" stroke-width="1.4"/>'
    for px in (x + 18, x + 40, x + 62):
        out += f'<circle cx="{px}" cy="{y+72}" r="3" fill="#5E3A24"/>'
    return out


def spice_piles(x, y):
    """Heaps of spices in baskets (turmeric, chilli, cinnamon, cardamom); 120 x 34."""
    out = shadow(x + 60, y + 34, 66, 5)
    for i, c in enumerate([SUN, "#D2453A", "#A0522D", "#7FA65A"]):
        bx = x + i * 30
        out += (f'<path d="M {bx} {y+18} Q {bx + 13} {y - 2} {bx + 26} {y+18} Z" fill="{c}"/>'
                f'<path d="M {bx - 2} {y+18} L {bx + 28} {y+18} L {bx + 24} {y+34} L {bx + 2} {y+34} Z" fill="#C98B5A"/>'
                f'<path d="M {bx} {y+25} L {bx + 26} {y+25}" stroke="{WOOD_DARK}" stroke-width="1.2" opacity="0.6"/>')
    return out


def pier(x, y, w=26, h=90):
    out = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{WOOD}"/>'
    for yy in range(int(y) + 10, int(y + h), 12):
        out += f'<line x1="{x}" y1="{yy}" x2="{x + w}" y2="{yy}" stroke="{WOOD_DARK}" stroke-width="1.6"/>'
    return out


def station(x, y):
    """Old railway station with a clock and a platform canopy; 130 x 84."""
    out = shadow(x + 65, y + 84, 76, 6)
    out += (f'<rect x="{x+10}" y="{y+28}" width="110" height="50" fill="#E9C9A0"/>'
            f'<path d="M {x+4} {y+30} L {x+65} {y+4} L {x+126} {y+30} Z" fill="#7A4B2E"/>'
            f'<circle cx="{x+65}" cy="{y+20}" r="9" fill="#FFFFFF" stroke="{WOOD_DARK}" stroke-width="2.4"/>'
            f'<path d="M {x+65} {y+14} L {x+65} {y+20} L {x+70} {y+22}" stroke="{INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>')
    for ax in (x + 20, x + 52, x + 90):
        out += f'<path d="M {ax} {y+78} L {ax} {y+52} Q {ax + 10} {y+40} {ax + 20} {y+52} L {ax + 20} {y+78} Z" fill="#9FD7E0"/>'
    out += (f'<rect x="{x}" y="{y+76}" width="130" height="8" fill="#D8C7A2"/>'
            f'<path d="M {x-14} {y+46} L {x+12} {y+40} L {x+12} {y+46} Z" fill="{TEAL}"/>')
    return out


def track(x1, x2, y):
    out = f'<rect x="{x1}" y="{y}" width="{x2 - x1}" height="4" fill="#8E8676"/><rect x="{x1}" y="{y+10}" width="{x2 - x1}" height="4" fill="#8E8676"/>'
    for xx in range(int(x1) + 4, int(x2), 12):
        out += f'<rect x="{xx}" y="{y-2}" width="5" height="18" fill="{WOOD}"/>'
    return out.replace(f'<rect x="{x1}" y="{y}"', f'<rect x="{x1}" y="{y}"', 1)


def little_train(x, y):
    """Small round steam engine with two carriages and puffs of steam; 150 x 46; (x, y) top-left."""
    out = (f'<circle cx="{x+18}" cy="{y-6}" r="6" fill="#FFFFFF" opacity="0.75"/><circle cx="{x+8}" cy="{y-18}" r="8" fill="#FFFFFF" opacity="0.6"/>'
           f'<rect x="{x+14}" y="{y}" width="10" height="14" fill="{INK}"/>'
           f'<rect x="{x+4}" y="{y+12}" width="40" height="22" rx="10" fill="{TEAL}"/>'
           f'<rect x="{x+30}" y="{y+4}" width="22" height="30" rx="3" fill="#174F5A"/><rect x="{x+35}" y="{y+9}" width="12" height="10" rx="2" fill="#FFE9A8"/>'
           f'<path d="M {x} {y+34} L {x+4} {y+24} L {x+4} {y+34} Z" fill="{SUN}"/>')
    for cx in (x + 14, x + 40):
        out += f'<circle cx="{cx}" cy="{y+38}" r="7" fill="{INK}"/><circle cx="{cx}" cy="{y+38}" r="2.6" fill="{SUN}"/>'
    for i, c in enumerate([ACCENT, AMBER]):
        cx = x + 58 + i * 46
        out += (f'<rect x="{cx}" y="{y+8}" width="42" height="26" rx="4" fill="{c}"/>'
                f'<rect x="{cx+6}" y="{y+13}" width="10" height="9" rx="2" fill="#FFE9A8"/><rect x="{cx+24}" y="{y+13}" width="10" height="9" rx="2" fill="#FFE9A8"/>'
                f'<circle cx="{cx+10}" cy="{y+38}" r="6" fill="{INK}"/><circle cx="{cx+32}" cy="{y+38}" r="6" fill="{INK}"/>')
    return out


def spinning_wheel(x, y):
    """Spinning wheel on a little stand; (x, y) top-left, 48 x 40."""
    return (f'<rect x="{x}" y="{y+34}" width="48" height="6" rx="2" fill="{WOOD}"/>'
            f'<circle cx="{x+16}" cy="{y+16}" r="14" fill="none" stroke="{WOOD_DARK}" stroke-width="3"/>'
            f'<path d="M {x+16} {y+2} L {x+16} {y+30} M {x+2} {y+16} L {x+30} {y+16} M {x+6} {y+6} L {x+26} {y+26} M {x+26} {y+6} L {x+6} {y+26}" stroke="{WOOD_DARK}" stroke-width="1.4"/>'
            f'<path d="M {x+16} {y+16} L {x+42} {y+28}" stroke="#FFFFFF" stroke-width="1.4"/>'
            f'<rect x="{x+38}" y="{y+22}" width="6" height="12" rx="2" fill="{CREAM}"/>'
            f'<path d="M {x+16} {y+30} L {x+12} {y+34} M {x+16} {y+30} L {x+20} {y+34}" stroke="{WOOD_DARK}" stroke-width="2"/>')


def cloth_line(x1, y1, x2, y2, colors=(CREAM, SUN, "#F0A58A", "#9FD7E0")):
    """Line of handwoven cloths drying between two posts."""
    out = (f'<rect x="{x1-2}" y="{y1}" width="4" height="34" fill="{WOOD_DARK}"/><rect x="{x2-2}" y="{y2}" width="4" height="34" fill="{WOOD_DARK}"/>'
           f'<line x1="{x1}" y1="{y1+2}" x2="{x2}" y2="{y2+2}" stroke="{WOOD_DARK}" stroke-width="1.2"/>')
    n = max(2, int((x2 - x1) / 22))
    for i in range(n):
        cx = x1 + 6 + i * (x2 - x1 - 12) / n
        cy = y1 + 2 + (y2 - y1) * (cx - x1) / max(1, (x2 - x1))
        out += f'<rect x="{cx:.0f}" y="{cy:.0f}" width="14" height="18" fill="{colors[i % len(colors)]}"/><path d="M {cx:.0f} {cy + 6:.0f} l 14 0" stroke="#FFFFFF" stroke-width="1" opacity="0.7"/>'
    return out


def poppies(x, y, w, h, seed=4):
    import random
    rnd = random.Random(seed)
    out = f'<ellipse cx="{x + w / 2}" cy="{y + h / 2}" rx="{w / 2}" ry="{h / 2}" fill="#C6DDA4"/>'
    for _ in range(int(w * h / 260)):
        px, py = rnd.uniform(-1, 1), rnd.uniform(-1, 1)
        if px * px + py * py > 0.85:
            continue
        cx, cy = x + w / 2 + px * w / 2, y + h / 2 + py * h / 2
        out += f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="3.6" fill="#D2453A"/><circle cx="{cx:.1f}" cy="{cy:.1f}" r="1.2" fill="{INK}"/>'
    return out


def memorial(x, y):
    """Simple stone memorial with a wreath of flowers; base centre (x, y), about 40 x 64."""
    return (shadow(x, y + 2, 26, 5, 0.1) + f'<rect x="{x-22}" y="{y-10}" width="44" height="10" rx="2" fill="#D8CDB8"/>'
            f'<path d="M {x-12} {y-10} L {x-9} {y-60} L {x+9} {y-60} L {x+12} {y-10} Z" fill="#E5DDCC"/>'
            f'<path d="M {x-9} {y-60} L {x} {y-68} L {x+9} {y-60} Z" fill="#D8CDB8"/>'
            f'<circle cx="{x}" cy="{y-32}" r="9" fill="none" stroke="{LEAF}" stroke-width="4"/>'
            + "".join(f'<circle cx="{x + dx}" cy="{y - 32 + dy}" r="2.6" fill="#D2453A"/>' for dx, dy in [(-8, 3), (8, 3), (0, -9), (-5, -7), (6, -6)]))


def dove(x, y, s=1.0, flip=False):
    t = f"translate({x} {y}) scale({-s if flip else s} {s})"
    return (f'<g transform="{t}"><path d="M -12 2 Q -2 -2 6 0 Q 12 -6 16 -4 Q 12 0 10 4 Q 0 10 -12 2 Z" fill="#FFFFFF"/>'
            f'<path d="M -2 0 Q 2 -14 10 -12 Q 6 -4 4 0 Z" fill="#F3F3F3"/><circle cx="12" cy="-3" r="1.1" fill="{INK}"/>'
            f'<path d="M 16 -4 l 3 1 l -3 1 Z" fill="{AMBER}"/></g>')


def promise_wall(x, y):
    """Low stone wall with little plaques, candles of light and flowers; 120 x 50 (a calm place to remember and promise)."""
    out = shadow(x + 60, y + 50, 66, 5)
    out += f'<rect x="{x}" y="{y+16}" width="120" height="34" rx="4" fill="#E5DDCC"/><rect x="{x}" y="{y+12}" width="120" height="7" rx="3" fill="#D8CDB8"/>'
    for i in range(4):
        out += f'<rect x="{x + 10 + i * 28}" y="{y+24}" width="20" height="14" rx="2" fill="#F7F0DE"/><path d="M {x + 14 + i * 28} {y+30} l 12 0" stroke="#C3B490" stroke-width="1.4"/>'
    for cx in (x + 16, x + 60, x + 104):
        out += f'<rect x="{cx-3}" y="{y+2}" width="6" height="10" rx="1" fill="{CREAM}"/><path d="M {cx} {y-6} q 4 4 0 8 q -4 -4 0 -8 Z" fill="{SUN}"/>'
    return out + flowers(x + 4, y + 54) + flowers(x + 92, y + 54)


def arch_bridge_v(cx, y1, y2, w=48, broken=False):
    """Stone arch footbridge running top to bottom across the river. broken=True leaves a gap in the middle,
    edged with grass and flowers: an old bridge from a hard time, calm and overgrown."""
    x = cx - w / 2
    out = shadow(cx, y2 + 4, w * 0.7, 5, 0.12)
    if not broken:
        out += f'<rect x="{x}" y="{y1}" width="{w}" height="{y2 - y1}" rx="6" fill="#D8CDB8"/>'
        for yy in range(int(y1) + 8, int(y2) - 4, 12):
            out += f'<line x1="{x + 4}" y1="{yy}" x2="{x + w - 4}" y2="{yy}" stroke="#C3B490" stroke-width="1.4"/>'
        out += (f'<rect x="{x - 3}" y="{y1}" width="6" height="{y2 - y1}" rx="2" fill="#C3B490"/>'
                f'<rect x="{x + w - 3}" y="{y1}" width="6" height="{y2 - y1}" rx="2" fill="#C3B490"/>')
        return out
    mid = (y1 + y2) / 2
    for a, b in ((y1, mid - 16), (mid + 16, y2)):
        out += f'<rect x="{x}" y="{a}" width="{w}" height="{b - a}" rx="5" fill="#D8CDB8"/>'
        for yy in range(int(a) + 8, int(b) - 4, 12):
            out += f'<line x1="{x + 4}" y1="{yy}" x2="{x + w - 4}" y2="{yy}" stroke="#C3B490" stroke-width="1.4"/>'
    out += (f'<path d="M {x} {mid - 16} l 8 6 l 10 -5 l 10 6 l 10 -4 l {w - 38} 5 L {x + w} {mid - 16} Z" fill="#D8CDB8"/>'
            f'<path d="M {x} {mid + 16} l 9 -5 l 9 4 l 11 -6 l 9 5 l {w - 38} -3 L {x + w} {mid + 16} Z" fill="#D8CDB8"/>')
    out += f'<circle cx="{x + 6}" cy="{mid - 20}" r="4" fill="{LEAF}"/><circle cx="{x + w - 8}" cy="{mid + 21}" r="4" fill="{LEAF}"/>'
    out += flowers(x + 4, y1 + 10) + flowers(x + w - 26, y2 - 10)
    return out


def crane(x, y):
    """Friendly builder's crane lifting a stone block; base at (x, y), about 60 x 90."""
    return (shadow(x, y + 2, 20, 4) + f'<rect x="{x-4}" y="{y-80}" width="8" height="80" fill="{SUN}"/>'
            + "".join(f'<line x1="{x-4}" y1="{y - 76 + i * 12}" x2="{x+4}" y2="{y - 70 + i * 12}" stroke="#C9962A" stroke-width="1.4"/>' for i in range(6)) +
            f'<rect x="{x-14}" y="{y-86}" width="62" height="7" fill="{SUN}"/>'
            f'<line x1="{x+40}" y1="{y-79}" x2="{x+40}" y2="{y-50}" stroke="{INK}" stroke-width="1.4"/>'
            f'<rect x="{x+32}" y="{y-50}" width="16" height="10" rx="1.5" fill="#D8CDB8" stroke="#C3B490" stroke-width="1"/>'
            f'<rect x="{x-12}" y="{y-6}" width="24" height="8" rx="2" fill="{WOOD_DARK}"/>')


def museum(x, y):
    """Museum with columns, a big hourglass over the door and banners of soft colour; 130 x 96."""
    out = shadow(x + 65, y + 96, 78, 7, 0.1)
    out += (f'<path d="M {x} {y+30} L {x+65} {y} L {x+130} {y+30} Z" fill="{TEAL}"/>'
            f'<rect x="{x}" y="{y+28}" width="130" height="8" fill="{STONE_DARK}"/><rect x="{x+6}" y="{y+36}" width="118" height="52" fill="{STONE}"/>')
    for cx in (x + 12, x + 32, x + 90, x + 110):
        out += f'<rect x="{cx}" y="{y+38}" width="8" height="48" fill="{STONE_DARK}"/>'
    out += (f'<path d="M {x+58} {y+10} L {x+72} {y+10} L {x+65} {y+18} Z M {x+58} {y+26} L {x+72} {y+26} L {x+65} {y+18} Z" fill="{SUN}" stroke="#C9962A" stroke-width="1.2"/>'
            f'<rect x="{x+52}" y="{y+56}" width="26" height="32" fill="{WOOD_DARK}"/>'
            f'<rect x="{x+44}" y="{y+40}" width="8" height="16" fill="#F0A58A"/><rect x="{x+78}" y="{y+40}" width="8" height="16" fill="#9FD7E0"/>'
            f'<rect x="{x-4}" y="{y+86}" width="138" height="10" fill="#D8C7A2"/>')
    return out


# ---------------------------------------------------------------- technology: friendly and hopeful

def water_wheel(cx, cy, r=22):
    out = f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{WOOD_DARK}" stroke-width="4"/><circle cx="{cx}" cy="{cy}" r="5" fill="{WOOD_DARK}"/>'
    for a in range(0, 360, 45):
        ex, ey = cx + math.cos(math.radians(a)) * r, cy + math.sin(math.radians(a)) * r
        out += f'<line x1="{cx}" y1="{cy}" x2="{ex:.1f}" y2="{ey:.1f}" stroke="{WOOD}" stroke-width="2.6"/>'
        out += f'<rect x="{ex - 4:.1f}" y="{ey - 4:.1f}" width="8" height="8" fill="{WOOD}" transform="rotate({a} {ex:.1f} {ey:.1f})"/>'
    return out


def steam_mill(x, y):
    """Mill house with a water wheel on its river side and a brick engine house with a puffing chimney; 170 x 80."""
    out = shadow(x + 90, y + 80, 96, 7, 0.1)
    out += (f'<rect x="{x+20}" y="{y+24}" width="80" height="56" fill="#E9C9A0"/>'
            f'<path d="M {x+14} {y+26} L {x+60} {y} L {x+106} {y+26} Z" fill="#7A4B2E"/>'
            f'<rect x="{x+50}" y="{y+52}" width="20" height="28" fill="{WOOD_DARK}"/><rect x="{x+28}" y="{y+36}" width="14" height="12" rx="2" fill="#9FD7E0"/>'
            f'<rect x="{x+110}" y="{y+34}" width="60" height="46" fill="#D9825B"/><rect x="{x+150}" y="{y-6}" width="14" height="42" fill="#B8543A"/>'
            f'<circle cx="{x+158}" cy="{y-16}" r="7" fill="#FFFFFF" opacity="0.75"/><circle cx="{x+168}" cy="{y-30}" r="9" fill="#FFFFFF" opacity="0.6"/>'
            f'<circle cx="{x+178}" cy="{y-46}" r="10" fill="#FFFFFF" opacity="0.45"/>'
            f'<rect x="{x+118}" y="{y+46}" width="16" height="14" rx="2" fill="#FFE9A8"/>')
    out += water_wheel(x + 12, y + 50, 24)
    return out


def toy_factory(x, y):
    """Bright factory with an open side where a conveyor carries identical toy boats out; 170 x 92."""
    out = shadow(x + 80, y + 92, 92, 7, 0.1)
    out += f'<rect x="{x}" y="{y+30}" width="130" height="62" fill="#F7C6D0"/>'
    for i in range(3):
        sx = x + i * 43.3
        out += f'<path d="M {sx:.1f} {y+30} L {sx + 43.3:.1f} {y+8} L {sx + 43.3:.1f} {y+30} Z" fill="{AMBER}"/>'
    out += (f'<rect x="{x+12}" y="{y+44}" width="22" height="18" rx="3" fill="#9FD7E0"/><rect x="{x+46}" y="{y+44}" width="22" height="18" rx="3" fill="#9FD7E0"/>'
            f'<rect x="{x+86}" y="{y+56}" width="44" height="36" fill="#7A4B2E"/>'
            f'<rect x="{x+92}" y="{y+76}" width="78" height="8" rx="4" fill="#8E8676"/>'
            + "".join(f'<circle cx="{x + 98 + i * 14}" cy="{y + 80}" r="3" fill="#CFC8B8"/>' for i in range(6)))
    for i in range(4):
        out += toy_boat(x + 92 + i * 18, y + 60, 0.62, SUN)
    return out


def computer_house(x, y):
    """House holding a big friendly old computer: a wall of blinking lights, tape reels and a glowing screen; 112 x 92."""
    out = shadow(x + 56, y + 92, 64, 6)
    out += (f'<rect x="{x+4}" y="{y+30}" width="104" height="62" fill="{STONE}"/>'
            f'<path d="M {x-4} {y+32} L {x+56} {y} L {x+116} {y+32} Z" fill="#6E4AA8"/>'
            f'<rect x="{x+14}" y="{y+40}" width="84" height="44" rx="4" fill="#CFD8DC"/>'
            f'<rect x="{x+20}" y="{y+46}" width="30" height="22" rx="3" fill="#2F5E4E"/>'
            f'<path d="M {x+24} {y+52} l 8 0 M {x+24} {y+57} l 14 0 M {x+24} {y+62} l 10 0" stroke="#B9E3A0" stroke-width="2" stroke-linecap="round"/>'
            f'<circle cx="{x+64}" cy="{y+54}" r="7" fill="none" stroke="{INK}" stroke-width="2"/><circle cx="{x+84}" cy="{y+54}" r="7" fill="none" stroke="{INK}" stroke-width="2"/>')
    for i, c in enumerate([ACCENT, SUN, "#7FA65A", TEAL, ACCENT, SUN]):
        out += f'<circle cx="{x + 58 + i * 6}" cy="{y + 74}" r="2.2" fill="{c}"/>'
    out += f'<rect x="{x+22}" y="{y+72}" width="28" height="6" rx="2" fill="#8E8676"/>'
    return out


def signal_tower(x, y):
    """Lattice radio tower with friendly signal rings; base centre (x, y), about 50 x 120."""
    out = shadow(x, y + 2, 22, 5)
    out += (f'<path d="M {x-18} {y} L {x} {y-110} L {x+18} {y} M {x-13} {y-30} L {x+13} {y-30} M {x-8} {y-60} L {x+8} {y-60} M {x-4} {y-86} L {x+4} {y-86} '
            f'M {x-13} {y-30} L {x+8} {y-60} M {x+13} {y-30} L {x-8} {y-60}" stroke="#C24E2E" stroke-width="3" fill="none" stroke-linejoin="round"/>'
            f'<circle cx="{x}" cy="{y-112}" r="5" fill="{SUN}"/>')
    for r, o in ((14, 0.9), (24, 0.6), (34, 0.35)):
        out += (f'<path d="M {x - r} {y - 112 - r * 0.2:.0f} A {r} {r} 0 0 1 {x + r} {y - 112 - r * 0.2:.0f}" fill="none" stroke="{TEAL}" '
                f'stroke-width="2.6" stroke-linecap="round" opacity="{o}"/>')
    return out


def link(x1, y1, x2, y2, dots=3):
    """Dashed connection with little message dots travelling along it."""
    out = f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{TEAL}" stroke-width="2" stroke-dasharray="5 6" opacity="0.7"/>'
    for i in range(1, dots + 1):
        t = i / (dots + 1)
        out += f'<circle cx="{x1 + (x2 - x1) * t:.1f}" cy="{y1 + (y2 - y1) * t:.1f}" r="3.2" fill="{SUN}"/>'
    return out


def helper_robot(x, y, body=TEAL, holding=None):
    """Small round helper robot with a smiling screen face and wheels; (x, y) top-left, 34 x 44."""
    out = shadow(x + 17, y + 44, 18, 3)
    out += (f'<line x1="{x+17}" y1="{y+6}" x2="{x+17}" y2="{y}" stroke="{INK}" stroke-width="1.6"/><circle cx="{x+17}" cy="{y}" r="3" fill="{SUN}"/>'
            f'<rect x="{x+3}" y="{y+6}" width="28" height="20" rx="8" fill="{CREAM}" stroke="{body}" stroke-width="2.4"/>'
            f'<circle cx="{x+12}" cy="{y+15}" r="2.2" fill="{INK}"/><circle cx="{x+22}" cy="{y+15}" r="2.2" fill="{INK}"/>'
            f'<path d="M {x+12} {y+20} Q {x+17} {y+24} {x+22} {y+20}" stroke="{INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>'
            f'<rect x="{x+5}" y="{y+26}" width="24" height="12" rx="5" fill="{body}"/>'
            f'<circle cx="{x+10}" cy="{y+40}" r="4" fill="{INK}"/><circle cx="{x+24}" cy="{y+40}" r="4" fill="{INK}"/>'
            f'<path d="M {x+5} {y+30} L {x-2} {y+26} M {x+29} {y+30} L {x+36} {y+24}" stroke="{body}" stroke-width="3" stroke-linecap="round"/>')
    if holding == "can":
        out += f'<path d="M {x+34} {y+18} L {x+44} {y+18} L {x+42} {y+28} L {x+36} {y+28} Z" fill="{SUN}"/><path d="M {x+44} {y+20} l 6 -4" stroke="{SUN}" stroke-width="2"/>'
        out += f'<path d="M {x+50} {y+18} q 2 6 0 10 M {x+53} {y+18} q 2 6 0 10" stroke="#A3D9E2" stroke-width="1.6" fill="none"/>'
    elif holding == "basket":
        out += f'<rect x="{x+34}" y="{y+20}" width="14" height="10" rx="2" fill="#C98B5A"/><circle cx="{x+38}" cy="{y+19}" r="2.6" fill="#D2453A"/><circle cx="{x+44}" cy="{y+19}" r="2.6" fill="#D2453A"/>'
    return out


def idea_lab(x, y):
    """Idea Lab: round building with a glass dome holding a big glowing light bulb; 110 x 100."""
    out = shadow(x + 55, y + 100, 62, 7, 0.1)
    out += (f'<rect x="{x+6}" y="{y+52}" width="98" height="48" fill="{STONE}"/>'
            f'<path d="M {x+14} {y+54} A 41 44 0 0 1 {x+96} {y+54} Z" fill="#CFEAF0" stroke="{STONE_DARK}" stroke-width="3"/>'
            f'<path d="M {x+34} {y+20} A 30 30 0 0 1 {x+50} {y+14}" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.8"/>'
            f'<circle cx="{x+55}" cy="{y+30}" r="14" fill="#FFE9A8"/><circle cx="{x+55}" cy="{y+30}" r="9" fill="{SUN}"/>'
            f'<rect x="{x+49}" y="{y+42}" width="12" height="8" rx="2" fill="#8E8676"/>')
    for a in (-60, -30, 0, 30, 60):
        ex, ey = x + 55 + math.sin(math.radians(a)) * 22, y + 30 - math.cos(math.radians(a)) * 22
        fx, fy = x + 55 + math.sin(math.radians(a)) * 28, y + 30 - math.cos(math.radians(a)) * 28
        out += f'<line x1="{ex:.1f}" y1="{ey:.1f}" x2="{fx:.1f}" y2="{fy:.1f}" stroke="{AMBER}" stroke-width="2.4" stroke-linecap="round"/>'
    out += (f'<rect x="{x+44}" y="{y+68}" width="22" height="32" rx="2" fill="{WOOD_DARK}"/>'
            f'<rect x="{x+14}" y="{y+64}" width="20" height="16" rx="3" fill="#9FD7E0"/><rect x="{x+76}" y="{y+64}" width="20" height="16" rx="3" fill="#9FD7E0"/>'
            f'<path d="M {x+80} {y+66} q 6 -4 12 0 q -6 8 -12 0 Z" fill="#FFFFFF"/>')
    return out


def new_shop(x, y, awning, sign):
    """Workshop with a newer sign: 'gear' (repairs), 'palette' (design) or 'screen' (app maker); 60 x 66."""
    out = shop(x, y, awning, "spool")
    sx, sy = x + 30, y + 4
    out += f'<rect x="{sx - 12}" y="{sy - 11}" width="24" height="22" rx="4" fill="{CREAM}"/>'
    if sign == "gear":
        out += f'<circle cx="{sx}" cy="{sy}" r="6" fill="none" stroke="{WOOD_DARK}" stroke-width="3" stroke-dasharray="3 2"/><circle cx="{sx}" cy="{sy}" r="2" fill="{WOOD_DARK}"/>'
    elif sign == "palette":
        out += (f'<path d="M {sx - 8} {sy} C {sx - 8} {sy - 9}, {sx + 9} {sy - 9}, {sx + 8} {sy + 2} C {sx + 7} {sy + 7}, {sx} {sy + 4}, {sx - 2} {sy + 7} C {sx - 5} {sy + 9}, {sx - 8} {sy + 5}, {sx - 8} {sy} Z" fill="{SUN}"/>'
                f'<circle cx="{sx - 3}" cy="{sy - 3}" r="1.8" fill="{ACCENT}"/><circle cx="{sx + 3}" cy="{sy - 4}" r="1.8" fill="{TEAL}"/><circle cx="{sx + 4}" cy="{sy + 1}" r="1.8" fill="#6E4AA8"/>')
    else:
        out += f'<rect x="{sx - 8}" y="{sy - 6}" width="16" height="11" rx="2" fill="#2F5E4E"/><path d="M {sx - 4} {sy - 1} l 3 3 l 5 -5" stroke="#B9E3A0" stroke-width="1.6" fill="none"/>'
    return out


def lighthouse(x, y):
    """Lighthouse on a rocky point, same look as the original harbor's; base centre (x, y), about 40 x 96."""
    return (f'<ellipse cx="{x}" cy="{y}" rx="34" ry="10" fill="#8E8676"/>'
            f'<path d="M {x-14} {y-2} L {x-9} {y-74} L {x+9} {y-74} L {x+14} {y-2} Z" fill="{CREAM}"/>'
            f'<path d="M {x-11.5} {y-28} L {x-10.5} {y-48} L {x+10.5} {y-48} L {x+11.5} {y-28} Z" fill="{ACCENT}"/>'
            f'<rect x="{x-11}" y="{y-90}" width="22" height="16" fill="{SUN}"/>'
            f'<path d="M {x-15} {y-88} L {x} {y-104} L {x+15} {y-88} Z" fill="{ACCENT}"/>'
            f'<path d="M {x+12} {y-84} L {x+46} {y-96} L {x+46} {y-72} Z" fill="#FFF4B8" opacity="0.7"/>')


def easel(x, y):
    """Painter's easel with a sunny picture; (x, y) top-left, 40 x 56."""
    return (f'<path d="M {x+6} {y+56} L {x+16} {y+6} L {x+26} {y+56} M {x+16} {y+6} L {x+34} {y+56}" stroke="{WOOD}" stroke-width="3"/>'
            f'<rect x="{x}" y="{y+10}" width="34" height="26" rx="2" fill="#FFFFFF" stroke="{WOOD_DARK}" stroke-width="2"/>'
            f'<rect x="{x+3}" y="{y+13}" width="28" height="12" fill="#CFEAF0"/><rect x="{x+3}" y="{y+25}" width="28" height="8" fill="#B5D493"/>'
            f'<circle cx="{x+24}" cy="{y+19}" r="4" fill="{SUN}"/><path d="M {x+5} {y+25} q 6 -6 12 0" fill="{LEAF}"/>')


def music_notes(x, y, color=TEAL):
    return (f'<path d="M {x} {y} L {x} {y-16} L {x+10} {y-19} L {x+10} {y-3}" fill="none" stroke="{color}" stroke-width="2"/>'
            f'<ellipse cx="{x-3}" cy="{y}" rx="4" ry="3" fill="{color}"/><ellipse cx="{x+7}" cy="{y-3}" rx="4" ry="3" fill="{color}"/>'
            f'<path d="M {x+22} {y-10} L {x+22} {y-24}" stroke="{color}" stroke-width="2"/><ellipse cx="{x+19}" cy="{y-10}" rx="4" ry="3" fill="{color}"/>'
            f'<path d="M {x+22} {y-24} q 6 2 4 8" fill="none" stroke="{color}" stroke-width="2"/>')
