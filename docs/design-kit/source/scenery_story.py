"""Story props for the group maps: the things that happen in each lesson, so a child recognises the story.

Same flat, shadow-under style as scenery.py; (x, y) is the top-left unless noted. No people are drawn:
the story shows through the objects (Finn's fish, Bea's bread, Sam's boots, Pip's piggy bank...).
"""
import math

from parts import ACCENT, INK, _stall, _town_hall
from scenery import (AMBER, CREAM, LEAF, LEAF_LIGHT, STONE, STONE_DARK, SUN, TEAL, WATER, WOOD, WOOD_DARK, barn,
                     bicycle, coins, domed_bank, fence, flowers, house, sacks, shadow, shop, tall_ship, toy_boat, tree,
                     veg_rows)

FISH = "#7FA8B8"
BREAD = "#E0A23B"
PINK = "#F2A7B5"


# ---------------------------------------------------------------- small things

def fish(cx, cy, s=1.0, color=FISH, flip=False):
    t = f"translate({cx} {cy}) scale({-s if flip else s} {s})"
    return (f'<g transform="{t}"><ellipse cx="0" cy="0" rx="10" ry="5" fill="{color}"/>'
            f'<path d="M 8 0 L 15 -5 L 15 5 Z" fill="{color}"/><circle cx="-5" cy="-1" r="1.3" fill="{INK}"/></g>')


def loaf(cx, cy, s=1.0):
    return (f'<g transform="translate({cx} {cy}) scale({s})"><ellipse cx="0" cy="0" rx="10" ry="6" fill="{BREAD}"/>'
            f'<path d="M -5 -2 l 3 3 M 0 -3 l 3 3 M 5 -2 l 2 3" stroke="#C9962A" stroke-width="1.3"/></g>')


def boot(cx, cy, s=1.0, color="#7A4B2E"):
    return (f'<g transform="translate({cx} {cy}) scale({s})"><path d="M -6 -12 L 4 -12 L 4 2 L 12 4 Q 14 8 12 10 L -6 10 Z" fill="{color}"/>'
            f'<rect x="-7" y="8" width="20" height="3" rx="1" fill="{INK}"/><path d="M -6 -6 L 4 -6" stroke="{SUN}" stroke-width="1.4"/></g>')


def basket_of(x, y, item="fish"):
    """Small basket (30 x 22) heaped with fish, bread or apples."""
    top = {"fish": fish(x + 10, y + 4, 0.7) + fish(x + 20, y + 2, 0.7, flip=True),
           "bread": loaf(x + 10, y + 4, 0.8) + loaf(x + 21, y + 3, 0.8),
           "apple": "".join(f'<circle cx="{x + 7 + i * 8}" cy="{y + 4}" r="4.2" fill="#D2453A"/>' for i in range(3)),
           "pear": "".join(f'<ellipse cx="{x + 7 + i * 8}" cy="{y + 3}" rx="3.4" ry="4.6" fill="#B9D46A"/>' for i in range(3))}[item]
    return top + (f'<path d="M {x} {y+6} L {x+30} {y+6} L {x+26} {y+22} L {x+4} {y+22} Z" fill="#C98B5A"/>'
                  f'<path d="M {x+3} {y+12} L {x+27} {y+12} M {x+4} {y+17} L {x+26} {y+17}" stroke="{WOOD_DARK}" stroke-width="1.2" opacity="0.7"/>')


def table(x, y, w=80):
    return (shadow(x + w / 2, y + 26, w * 0.55, 4) + f'<rect x="{x}" y="{y+8}" width="{w}" height="7" rx="2" fill="{WOOD}"/>'
            f'<path d="M {x+6} {y+15} L {x+3} {y+26} M {x+w-6} {y+15} L {x+w-3} {y+26}" stroke="{WOOD_DARK}" stroke-width="3"/>')


def price_tag(x, y, dots=1, color=SUN):
    out = f'<rect x="{x}" y="{y}" width="{8 + dots * 6}" height="11" rx="3" fill="{CREAM}" stroke="{WOOD_DARK}" stroke-width="1"/>'
    return out + "".join(f'<circle cx="{x + 7 + i * 6}" cy="{y + 5.5}" r="2.3" fill="{color}"/>' for i in range(dots))


def rain_cloud(cx, cy, s=1.0):
    return (f'<g transform="translate({cx} {cy}) scale({s})"><path d="M -16 6 C -24 6, -24 -6, -14 -6 C -12 -16, 2 -18, 6 -8 '
            f'C 14 -12, 22 -4, 18 6 Z" fill="#AFBAC4"/>'
            + "".join(f'<path d="M {dx} 10 l -2 6" stroke="#7CC6D3" stroke-width="2.2" stroke-linecap="round"/>' for dx in (-10, -2, 6, 14))
            + '</g>')


def sign_board(x, y, w, h, inner):
    """Board on two legs; `inner` is drawn on the board face."""
    return (shadow(x + w / 2, y + h + 22, w * 0.5, 4) + f'<rect x="{x+6}" y="{y+h-4}" width="4" height="26" fill="{WOOD_DARK}"/>'
            f'<rect x="{x+w-10}" y="{y+h-4}" width="4" height="26" fill="{WOOD_DARK}"/>'
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="{CREAM}" stroke="{WOOD}" stroke-width="3"/>' + inner)


def sign_shop(x, y, awning, sign_markup):
    """Shop with a custom hanging sign drawn around (x + 30, y + 4)."""
    return shop(x, y, awning, "none") + f'<rect x="{x+16}" y="{y-8}" width="28" height="24" rx="4" fill="{CREAM}"/>' + sign_markup


# ---------------------------------------------------------------- Group 1: Money and Work

def swap_stall(x, y):
    """Finn's fish on one side, bread on the other, coins in the middle; 96 x 44."""
    return (table(x, y + 18, 96) + basket_of(x + 4, y + 4, "fish") + basket_of(x + 62, y + 4, "bread")
            + coins(x + 48, y + 24, 3)
            + f'<path d="M {x+36} {y+2} q 12 -10 24 0" fill="none" stroke="{TEAL}" stroke-width="2" stroke-dasharray="3 3"/>'
              f'<path d="M {x+58} {y-1} l 3 4 l -5 1" fill="none" stroke="{TEAL}" stroke-width="2"/>')


def cobbler_sign(x, y):
    return boot(x + 30, y + 6, 0.62)


def upturned_boat(x, y):
    """Boat fixer: an upturned boat on trestles, a toolbox and a coin; 90 x 50."""
    return (shadow(x + 45, y + 50, 50, 5) +
            f'<path d="M {x+10} {y+38} L {x+16} {y+50} M {x+26} {y+38} L {x+20} {y+50} M {x+64} {y+38} L {x+70} {y+50} M {x+80} {y+38} L {x+74} {y+50}" stroke="{WOOD_DARK}" stroke-width="3"/>'
            f'<path d="M {x} {y+38} Q {x+45} {y-6} {x+90} {y+38} Z" fill="#C24E2E"/>'
            f'<path d="M {x+10} {y+30} Q {x+45} {y+4} {x+80} {y+30}" fill="none" stroke="#FBF5E6" stroke-width="3"/>'
            f'<rect x="{x+36}" y="{y+40}" width="22" height="10" rx="2" fill="{TEAL}"/><rect x="{x+43}" y="{y+36}" width="8" height="5" rx="1" fill="none" stroke="{INK}" stroke-width="1.6"/>')


def piggy_bank(cx, cy, s=1.0):
    return (f'<g transform="translate({cx} {cy}) scale({s})"><ellipse cx="0" cy="0" rx="14" ry="10" fill="{PINK}"/>'
            f'<ellipse cx="13" cy="1" rx="4" ry="3.4" fill="#E88A9B"/><circle cx="12" cy="0" r="0.9" fill="{INK}"/><circle cx="14.5" cy="0" r="0.9" fill="{INK}"/>'
            f'<path d="M 3 -9 l 4 -5 l 2 6 Z" fill="#E88A9B"/><circle cx="6" cy="-4" r="1.3" fill="{INK}"/>'
            f'<rect x="-7" y="-11" width="8" height="2" rx="1" fill="{INK}"/><rect x="-9" y="7" width="4" height="6" fill="{PINK}"/><rect x="4" y="7" width="4" height="6" fill="{PINK}"/>'
            f'<path d="M -14 -2 q -5 -2 -3 -6" fill="none" stroke="#E88A9B" stroke-width="2"/></g>')


def rain_jar(x, y):
    return (f'<rect x="{x}" y="{y+4}" width="18" height="22" rx="4" fill="#CFEAF0" stroke="#9FC3CC" stroke-width="1.4"/>'
            f'<rect x="{x-1}" y="{y}" width="20" height="5" rx="2" fill="{WOOD}"/>'
            f'<path d="M {x+9} {y+9} q 4 6 0 8 q -4 -2 0 -8 Z" fill="#7CC6D3"/>'
            f'<circle cx="{x+6}" cy="{y+21}" r="2.6" fill="{SUN}"/><circle cx="{x+12}" cy="{y+22}" r="2.6" fill="{SUN}"/>')


def pip_cottage(x, y):
    """Pip's cottage: a big window with a piggy bank and a rainy-day jar, a red bike outside; 120 x 84."""
    out = shadow(x + 56, y + 84, 66, 6)
    out += (f'<rect x="{x}" y="{y+24}" width="100" height="60" fill="{CREAM}"/>'
            f'<path d="M {x-8} {y+26} L {x+50} {y-6} L {x+108} {y+26} Z" fill="#C24E2E"/>'
            f'<rect x="{x+10}" y="{y+36}" width="54" height="34" rx="3" fill="#CFEAF0" stroke="{WOOD_DARK}" stroke-width="3"/>'
            f'<rect x="{x+8}" y="{y+68}" width="58" height="5" rx="1" fill="{WOOD}"/>'
            + piggy_bank(x + 27, y + 56, 0.85) + rain_jar(x + 44, y + 42) +
            f'<rect x="{x+74}" y="{y+50}" width="18" height="34" rx="2" fill="{WOOD_DARK}"/>')
    return out + bicycle(x + 84, y + 60, ACCENT) + flowers(x + 2, y + 88)


def waffle_press(x, y):
    return (f'<rect x="{x}" y="{y+6}" width="20" height="10" rx="2" fill="#8E8676"/>'
            f'<rect x="{x}" y="{y}" width="20" height="7" rx="2" fill="#A39C8C"/>'
            f'<path d="M {x+4} {y+3} L {x+16} {y+3} M {x+10} {y} L {x+10} {y+7}" stroke="#6E685C" stroke-width="1"/>'
            f'<path d="M {x+20} {y+2} l 8 -3" stroke="{INK}" stroke-width="2" stroke-linecap="round"/>')


def ice_cream_cart_story(x, y, umbrella=ACCENT):
    """Finn's ice cream cart with a waffle press on the counter, and a small rain cloud nearby; 100 x 84."""
    from scenery import ice_cream_cart
    return (ice_cream_cart(x, y, umbrella) + waffle_press(x + 8, y + 36) + rain_cloud(x + 84, y + 2, 0.75))


def town_chest(x, y):
    """The town chest everyone pays a little into; 34 x 26."""
    return (shadow(x + 17, y + 26, 20, 3) + f'<rect x="{x}" y="{y+8}" width="34" height="18" rx="3" fill="{WOOD}"/>'
            f'<path d="M {x} {y+10} Q {x+17} {y-4} {x+34} {y+10} Z" fill="#C98B5A"/>'
            f'<rect x="{x}" y="{y+12}" width="34" height="3" fill="{SUN}"/><rect x="{x+14}" y="{y+10}" width="6" height="8" rx="1" fill="{SUN}"/>'
            f'<rect x="{x+12}" y="{y+4}" width="10" height="2" rx="1" fill="{INK}"/>'
            f'<circle cx="{x+30}" cy="{y-2}" r="3.4" fill="{SUN}"/><circle cx="{x+36}" cy="{y-8}" r="3" fill="{SUN}"/>')


def mended_road(x, y, w=150):
    """Stretch of harbour road with two patched holes and a traffic cone; w x 26."""
    return (f'<rect x="{x}" y="{y}" width="{w}" height="26" rx="8" fill="#CFC6B5"/>'
            f'<path d="M {x+8} {y+13} L {x+w-8} {y+13}" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="10 8"/>'
            f'<ellipse cx="{x + w*0.3:.0f}" cy="{y+9}" rx="10" ry="4" fill="#8E8676"/>'
            f'<rect x="{x + w*0.62:.0f}" y="{y+4}" width="20" height="10" rx="3" fill="#B3A890"/>'
            f'<path d="M {x + w*0.45:.0f} {y+24} l 5 -16 l 5 16 Z" fill="{AMBER}"/><path d="M {x + w*0.45 + 2:.0f} {y+17} l 6 0" stroke="#FFFFFF" stroke-width="2"/>')


def ice_cream_prices(x, y):
    """Ice cream shop with a board: one scoop cost one coin last summer, two coins now; 100 x 70."""
    cone = (f'<path d="M {x+24} {y+4} L {x+30} {y+16} L {x+36} {y+4} Z" fill="{AMBER}"/><circle cx="{x+30}" cy="{y+2}" r="6" fill="#F7C6D0"/>')
    board = (f'<path d="M {x+70} {y+36} l 4 -6 l 4 6" fill="none"/>'
             f'<circle cx="{x+73}" cy="{y+38}" r="2.6" fill="{SUN}"/><path d="M {x+79} {y+38} l 6 0 l -2 -2 m 2 2 l -2 2" stroke="{INK}" stroke-width="1.4" fill="none"/>'
             f'<circle cx="{x+90}" cy="{y+38}" r="2.6" fill="{SUN}"/><circle cx="{x+96}" cy="{y+38}" r="2.6" fill="{SUN}"/>'
             f'<path d="M {x+82} {y+48} l 3 -6 l 3 6 Z" fill="{AMBER}"/><circle cx="{x+85}" cy="{y+42}" r="3" fill="#F7C6D0"/>')
    return (sign_shop(x, y, "#F7C6D0", cone) +
            f'<path d="M {x+64} {y+66} L {x+68} {y+30} L {x+100} {y+30} L {x+104} {y+66}" fill="none" stroke="{WOOD_DARK}" stroke-width="2.4"/>'
            f'<rect x="{x+66}" y="{y+28}" width="36" height="26" rx="2" fill="#2F5E4E"/>' + board)


def big_dial(x, y):
    """The town bank's big dial, like a thermostat: cold blue to hot red, a needle in the middle; 150 x 110."""
    bank = f'<g transform="translate({x} {y+20}) scale(0.8) translate({-x} {-(y+20)})">{domed_bank(x, y + 20)}</g>'
    cx, cy, r = x + 112, y + 74, 30
    arcs = ""
    for i, c in enumerate(["#4A90C2", "#7CC6D3", "#B9D46A", "#F2C14E", "#E8735A"]):
        a0, a1 = math.radians(180 + i * 36), math.radians(180 + (i + 1) * 36)
        arcs += (f'<path d="M {cx + r * math.cos(a0):.1f} {cy + r * math.sin(a0):.1f} A {r} {r} 0 0 1 {cx + r * math.cos(a1):.1f} {cy + r * math.sin(a1):.1f}" '
                 f'fill="none" stroke="{c}" stroke-width="9"/>')
    return (bank + shadow(cx, cy + 34, 30, 5) + f'<rect x="{cx-4}" y="{cy}" width="8" height="34" fill="{WOOD_DARK}"/>'
            f'<path d="M {cx-38} {cy+2} A 38 38 0 0 1 {cx+38} {cy+2} Z" fill="{CREAM}" stroke="{WOOD}" stroke-width="3"/>' + arcs +
            f'<path d="M {cx} {cy} L {cx+10} {cy-22}" stroke="{INK}" stroke-width="3" stroke-linecap="round"/><circle cx="{cx}" cy="{cy}" r="4" fill="{INK}"/>')


# ---------------------------------------------------------------- Group 2: Business

def bea_bakery(x, y):
    """Bea's bakery with flour sacks by the door and today's coins split in two piles (costs and profit); 120 x 76."""
    from scenery import bakery
    return (bakery(x, y) + sacks(x - 4, y + 48, 2)
            + coins(x + 106, y + 86, 3, "#C9C2B4") + coins(x + 126, y + 86, 2)
            + f'<line x1="{x+116}" y1="{y+70}" x2="{x+116}" y2="{y+88}" stroke="{WOOD_DARK}" stroke-width="2"/>')


def fish_table(x, y):
    """Finn's fish table at the market with price tags; 86 x 40."""
    return (table(x, y + 14, 86) + fish(x + 14, y + 18, 0.8) + fish(x + 34, y + 17, 0.8, flip=True) + fish(x + 54, y + 18, 0.8)
            + fish(x + 72, y + 17, 0.8, flip=True) + price_tag(x + 4, y + 2, 1) + price_tag(x + 52, y, 2)
            + f'<rect x="{x+38}" y="{y-14}" width="4" height="30" fill="{WOOD_DARK}"/><path d="M {x+28} {y-14} L {x+52} {y-14} L {x+46} {y-6} L {x+34} {y-6} Z" fill="{TEAL}"/>')


def sweet_roll_stall(x, y):
    """Bea's stall of many cheap sweet rolls; 70 x 62."""
    out = (f'<g transform="translate({x - 4} {y - 136})">{_stall(4, AMBER, "#F2C14E")}</g>')
    for i in range(7):
        out += loaf(x + 6 + (i % 4) * 16, y + 38 + (i // 4) * 8, 0.55)
    return out + price_tag(x + 52, y + 46, 1)


def boot_shop(x, y):
    """Sam's boot shop: one fine pair of boots in the window and a pricey tag; 60 x 66."""
    return (sign_shop(x, y, TEAL, boot(x + 30, y + 6, 0.62))
            + f'<rect x="{x+4}" y="{y+40}" width="16" height="18" fill="#CFEAF0"/>' + boot(x + 11, y + 52, 0.42) + boot(x + 15, y + 53, 0.42, "#5E3A24")
            + price_tag(x + 36, y + 66, 4))


def apple_stand(x, y, awning):
    """Apple stand (70 x 74), drawn from the original market stall."""
    return f'<g transform="translate({x - 610} {y - 138})">{_stall(610, awning, "#D2453A")}</g>'


def bakery_front(x, y, awning=AMBER):
    from scenery import bakery
    return bakery(x, y) if awning == AMBER else sign_shop(x, y, awning, loaf(x + 30, y + 5, 0.9))


def big_billboard(x, y):
    """Sam's big painted sign at the crossroads: dry boots under rain; 110 x 96 with ladder and paint pots."""
    inner = (boot(x + 46, y + 30, 1.1) + boot(x + 62, y + 31, 1.1, "#5E3A24")
             + rain_cloud(x + 54, y + 4, 0.55).replace('stroke="#7CC6D3"', 'stroke="#4A90C2"')
             + f'<path d="M {x+28} {y+44} q 26 10 52 0" fill="none" stroke="{SUN}" stroke-width="3" stroke-linecap="round"/>')
    out = sign_board(x, y - 8, 108, 64, inner)
    out += (f'<path d="M {x+92} {y+80} L {x+104} {y+10} M {x+102} {y+80} L {x+114} {y+10}" stroke="{WOOD}" stroke-width="2.6"/>'
            + "".join(f'<line x1="{x + 93 + i * 2:.0f}" y1="{y + 72 - i * 14}" x2="{x + 103 + i * 2:.0f}" y2="{y + 72 - i * 14}" stroke="{WOOD}" stroke-width="2"/>' for i in range(5)) +
            f'<rect x="{x-14}" y="{y+70}" width="12" height="12" rx="2" fill="{TEAL}"/><rect x="{x}" y="{y+72}" width="12" height="10" rx="2" fill="{ACCENT}"/>'
            f'<path d="M {x-14} {y+72} l 12 0 M {x} {y+74} l 12 0" stroke="#FFFFFF" stroke-width="1.4"/>')
    return out


def crossroads(cx, cy, r=46):
    return (f'<rect x="{cx - r}" y="{cy - 9}" width="{2 * r}" height="18" rx="9" fill="#E8D5AC"/>'
            f'<rect x="{cx - 9}" y="{cy - r}" width="18" height="{2 * r}" rx="9" fill="#E8D5AC"/>')


def apron(cx, cy, s=1.0):
    return (f'<g transform="translate({cx} {cy}) scale({s})"><path d="M -6 -10 L 6 -10 L 6 -4 L 10 -2 L 8 12 L -8 12 L -10 -2 L -6 -4 Z" fill="#FFFFFF" stroke="#C3B490" stroke-width="1.2"/>'
            f'<path d="M -6 -10 Q 0 -18 6 -10" fill="none" stroke="#C3B490" stroke-width="1.4"/><rect x="-4" y="2" width="8" height="5" rx="1" fill="#F0A58A"/></g>')


def busy_bakery(x, y):
    """Bea's bakery too busy for one: baskets of bread stacked outside and a 'helper wanted' board with an apron; 150 x 80."""
    from scenery import bakery
    out = bakery(x, y)
    for i, (bx, by) in enumerate([(x - 34, y + 50), (x - 30, y + 30), (x + 100, y + 54)]):
        out += basket_of(bx, by, "bread")
    out += sign_board(x + 112, y + 2, 34, 28, apron(x + 129, y + 16, 0.9))
    return out


def boot_factory(x, y):
    """Big boot factory with a sawtooth roof, a boot sign and boots coming out on a belt; 190 x 96."""
    out = shadow(x + 95, y + 96, 110, 8, 0.1)
    out += (f'<rect x="{x+150}" y="{y-10}" width="18" height="44" fill="#B8543A"/><rect x="{x+147}" y="{y-14}" width="24" height="7" fill="#7A4B2E"/>'
            f'<circle cx="{x+162}" cy="{y-24}" r="7" fill="#FFFFFF" opacity="0.7"/><circle cx="{x+172}" cy="{y-36}" r="9" fill="#FFFFFF" opacity="0.55"/>'
            f'<rect x="{x}" y="{y+34}" width="190" height="62" fill="#E9C9A0"/>')
    for i in range(4):
        sx = x + i * 47.5
        out += (f'<path d="M {sx} {y+34} L {sx + 47.5} {y+12} L {sx + 47.5} {y+34} Z" fill="{TEAL}"/>'
                f'<path d="M {sx + 40} {y+20} L {sx + 47.5} {y+16} L {sx + 47.5} {y+34} L {sx + 40} {y+34} Z" fill="#CFEAF0"/>')
    out += (f'<rect x="{x+60}" y="{y+40}" width="70" height="22" rx="4" fill="{CREAM}"/>' + boot(x + 84, y + 51, 0.6) + boot(x + 104, y + 51, 0.6)
            + f'<rect x="{x+20}" y="{y+66}" width="44" height="30" fill="#7A4B2E"/><rect x="{x+10}" y="{y+84}" width="120" height="6" rx="3" fill="#8E8676"/>')
    for i in range(4):
        out += boot(x + 76 + i * 16, y + 80, 0.45)
    for wx in (x + 140, x + 164):
        out += f'<rect x="{wx}" y="{y+56}" width="16" height="14" rx="2" fill="#9FD7E0"/>'
    return out


def cobbler_stall(x, y):
    """Sam's one-otter boot stall; 44 x 46."""
    out = shadow(x + 22, y + 46, 24, 4)
    out += f'<rect x="{x+4}" y="{y+16}" width="3" height="20" fill="{WOOD_DARK}"/><rect x="{x+37}" y="{y+16}" width="3" height="20" fill="{WOOD_DARK}"/>'
    for i in range(3):
        c = TEAL if i % 2 == 0 else CREAM
        out += f'<rect x="{x + i * 14.7:.1f}" y="{y+6}" width="14.7" height="12" fill="{c}"/>'
    return out + f'<rect x="{x}" y="{y+30}" width="44" height="16" rx="2" fill="#C98B5A"/>' + boot(x + 22, y + 26, 0.5)


# ---------------------------------------------------------------- Group 3: Markets

def pier_with_fish(x, y, length=70):
    """Ripple Town pier with Finn's six fish and price tags, running down into the water; (x, y) is the land end."""
    out = f'<rect x="{x}" y="{y}" width="26" height="{length}" fill="{WOOD}"/>'
    for yy in range(int(y) + 8, int(y + length), 10):
        out += f'<line x1="{x}" y1="{yy}" x2="{x + 26}" y2="{yy}" stroke="{WOOD_DARK}" stroke-width="1.4"/>'
    out += table(x - 70, y - 6, 66)
    for i in range(6):
        out += fish(x - 62 + (i % 3) * 20, y + 2 - (i // 3) * 7, 0.6, flip=bool(i % 2))
    return out + price_tag(x - 70, y - 18, 1) + price_tag(x - 48, y - 20, 2) + price_tag(x - 22, y - 18, 3)


def grain_silo(x, y):
    """Town silo with a wheat cart and a weather vane; 90 x 110."""
    out = shadow(x + 40, y + 110, 52, 7)
    out += (f'<rect x="{x+20}" y="{y+24}" width="44" height="86" fill="#D8CDB8"/>'
            f'<path d="M {x+20} {y+26} A 22 18 0 0 1 {x+64} {y+26} Z" fill="{TEAL}"/>'
            + "".join(f'<line x1="{x+20}" y1="{y + 44 + i * 16}" x2="{x+64}" y2="{y + 44 + i * 16}" stroke="#C3B490" stroke-width="1.6"/>' for i in range(4)) +
            f'<rect x="{x+34}" y="{y+86}" width="16" height="24" fill="{WOOD_DARK}"/>'
            f'<line x1="{x+42}" y1="{y+8}" x2="{x+42}" y2="{y-12}" stroke="{WOOD_DARK}" stroke-width="2"/>'
            f'<path d="M {x+32} {y-10} L {x+52} {y-10} L {x+56} {y-14} L {x+52} {y-6} Z" fill="{SUN}"/>'
            f'<path d="M {x+38} {y-2} L {x+46} {y-2} M {x+42} {y-6} L {x+42} {y+2}" stroke="{WOOD_DARK}" stroke-width="1.4"/>')
    from scenery import cart
    return out + cart(x + 64, y + 72, "#E0A23B")


def cider_mill(x, y):
    """Maya's cider mill: timber mill with an apple press, barrels and apples; 130 x 90."""
    out = shadow(x + 64, y + 90, 74, 7)
    out += (f'<rect x="{x}" y="{y+30}" width="90" height="60" fill="#E9C9A0"/>'
            f'<path d="M {x-6} {y+32} L {x+45} {y} L {x+96} {y+32} Z" fill="#7A4B2E"/>'
            f'<rect x="{x+34}" y="{y+58}" width="22" height="32" fill="{WOOD_DARK}"/>'
            f'<circle cx="{x+45}" cy="{y+20}" r="7" fill="#D2453A"/><path d="M {x+45} {y+13} l 2 -4" stroke="{LEAF}" stroke-width="2"/>'
            f'<rect x="{x+96}" y="{y+40}" width="26" height="8" fill="{WOOD}"/><rect x="{x+106}" y="{y+22}" width="5" height="20" fill="#8E8676"/>'
            f'<rect x="{x+98}" y="{y+48}" width="22" height="26" rx="3" fill="#C98B5A"/>')
    for bx in (x + 96, x + 112):
        out += (f'<ellipse cx="{bx + 6}" cy="{y + 84}" rx="8" ry="9" fill="{WOOD}"/><path d="M {bx - 2} {y + 80} L {bx + 14} {y + 80} M {bx - 2} {y + 88} L {bx + 14} {y + 88}" stroke="{WOOD_DARK}" stroke-width="1.4"/>')
    return out + basket_of(x - 32, y + 66, "apple")


def scroll(x, y):
    """Rolled-out scroll on a little stand (Sam's loan to the town, written down); 34 x 40."""
    return (f'<path d="M {x+8} {y+40} L {x+17} {y+22} L {x+26} {y+40}" stroke="{WOOD_DARK}" stroke-width="2.4" fill="none"/>'
            f'<rect x="{x+4}" y="{y}" width="26" height="24" fill="#FBF0D6"/>'
            f'<rect x="{x}" y="{y-3}" width="34" height="6" rx="3" fill="#E5D3A8"/><rect x="{x}" y="{y+21}" width="34" height="6" rx="3" fill="#E5D3A8"/>'
            f'<path d="M {x+8} {y+7} l 16 0 M {x+8} {y+12} l 12 0" stroke="#B8A47A" stroke-width="1.4"/><circle cx="{x+22}" cy="{y+16}" r="3" fill="{ACCENT}"/>')


def harbour_wall(x, y, w=110):
    """Harbour wall being built from stone blocks, with a little crane of blocks waiting; w x 40."""
    out = shadow(x + w / 2, y + 40, w * 0.55, 4)
    for row in range(3):
        n = int((w - row * 18) / 22)
        for i in range(n):
            out += f'<rect x="{x + i * 22 + (11 if row % 2 else 0)}" y="{y + 26 - row * 12}" width="20" height="11" rx="1.5" fill="#D8CDB8" stroke="#C3B490" stroke-width="1"/>'
    return out + f'<rect x="{x + w - 6}" y="{y + 28}" width="16" height="10" rx="1.5" fill="#D8CDB8" stroke="#C3B490" stroke-width="1"/>'


def swim_and_read(x, y):
    """Captain Coral's fund at work: a little library kiosk with books and a swimming pond with lane ropes; 160 x 80."""
    out = shadow(x + 30, y + 72, 34, 5)
    out += (f'<rect x="{x}" y="{y+22}" width="60" height="50" fill="{CREAM}"/>'
            f'<path d="M {x-4} {y+24} L {x+30} {y} L {x+64} {y+24} Z" fill="{TEAL}"/>'
            f'<rect x="{x+8}" y="{y+32}" width="44" height="30" fill="#E9C9A0"/>')
    for row in range(2):
        for i, c in enumerate([ACCENT, SUN, TEAL, "#6E4AA8", "#7FA65A"]):
            out += f'<rect x="{x + 11 + i * 8}" y="{y + 35 + row * 14}" width="6" height="11" fill="{c}"/>'
    px = x + 74
    out += (f'<rect x="{px - 4}" y="{y + 18}" width="92" height="58" rx="16" fill="#D8CDB8"/>'
            f'<rect x="{px}" y="{y + 22}" width="84" height="50" rx="12" fill="{WATER}"/>')
    for i in range(1, 3):
        ly = y + 22 + i * 16.7
        out += f'<line x1="{px + 4}" y1="{ly:.0f}" x2="{px + 80}" y2="{ly:.0f}" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="5 4"/>'
    out += (f'<circle cx="{px + 70}" cy="{y + 14}" r="7" fill="none" stroke="#FFFFFF" stroke-width="3.6"/>'
            f'<circle cx="{px + 70}" cy="{y + 14}" r="7" fill="none" stroke="{ACCENT}" stroke-width="3.6" stroke-dasharray="5.5 5.5"/>'
            f'<path d="M {px + 12} {y + 48} q 8 -6 16 0" stroke="#FFFFFF" stroke-width="2" fill="none"/>')
    return out


def jet_engine(cx, cy, s=1.0):
    return (f'<g transform="translate({cx} {cy}) scale({s})"><rect x="-22" y="-12" width="40" height="24" rx="6" fill="#B8C2C8"/>'
            f'<ellipse cx="-22" cy="0" rx="6" ry="14" fill="#8E9AA6"/><circle cx="-22" cy="0" r="4" fill="#5E6B75"/>'
            + "".join(f'<line x1="-22" y1="0" x2="{-22 + 5 * math.cos(math.radians(a)):.1f}" y2="{12 * math.sin(math.radians(a)):.1f}" stroke="#D5DDE2" stroke-width="1.4"/>' for a in range(0, 360, 45))
            + '<path d="M 18 -9 L 26 -6 L 26 6 L 18 9 Z" fill="#8E9AA6"/><rect x="-14" y="12" width="4" height="10" fill="#5E3A24"/><rect x="6" y="12" width="4" height="10" fill="#5E3A24"/>'
            '<rect x="-18" y="20" width="32" height="4" rx="2" fill="#5E3A24"/></g>')


def engine_shop(x, y):
    """Workshop with a jet engine on its stand beside piles of boxes and a hand cart; 140 x 76."""
    out = shop(x, y, "#6E4AA8", "none") + f'<rect x="{x+16}" y="{y-8}" width="28" height="24" rx="4" fill="{CREAM}"/>'
    out += f'<g transform="translate({x+30} {y+4}) scale(0.4)"><circle r="14" fill="none" stroke="{INK}" stroke-width="3"/><circle r="4" fill="{INK}"/></g>'
    for bx, by in [(x + 112, y + 62), (x + 134, y + 62), (x + 123, y + 48)]:
        out += f'<rect x="{bx}" y="{by}" width="20" height="14" rx="1.5" fill="#C98B5A" stroke="{WOOD_DARK}" stroke-width="1"/>'
    out += jet_engine(x + 84, y + 44, 0.8)
    return out


# ---------------------------------------------------------------- Group 4: Governments

def village_well(x, y):
    """The village well everyone shares: stone ring, little roof, a broken rope and a bucket on its side; 70 x 80."""
    cx = x + 35
    out = shadow(cx, y + 80, 42, 6)
    out += (f'<rect x="{x+6}" y="{y+46}" width="58" height="34" rx="4" fill="#D8CDB8"/>'
            f'<ellipse cx="{cx}" cy="{y+46}" rx="29" ry="8" fill="#5FB4C4"/><ellipse cx="{cx}" cy="{y+46}" rx="29" ry="8" fill="none" stroke="#C3B490" stroke-width="3"/>'
            + "".join(f'<line x1="{x + 6 + i * 14}" y1="{y + 56}" x2="{x + 6 + i * 14}" y2="{y + 80}" stroke="#C3B490" stroke-width="1.4"/>' for i in range(1, 4)) +
            f'<rect x="{x+8}" y="{y+8}" width="5" height="40" fill="{WOOD_DARK}"/><rect x="{x+57}" y="{y+8}" width="5" height="40" fill="{WOOD_DARK}"/>'
            f'<path d="M {x} {y+12} L {cx} {y-6} L {x+70} {y+12} Z" fill="#C24E2E"/>'
            f'<rect x="{x+12}" y="{y+18}" width="46" height="5" rx="2" fill="{WOOD}"/>'
            f'<path d="M {cx} {y+23} L {cx} {y+32} L {cx+3} {y+36}" fill="none" stroke="#C98B5A" stroke-width="2"/>'
            f'<g transform="rotate(70 {x+80} {y+74})"><path d="M {x+72} {y+66} L {x+88} {y+66} L {x+86} {y+80} L {x+74} {y+80} Z" fill="#8E8676"/></g>'
            f'<path d="M {x+74} {y+70} q 8 -10 14 -4" fill="none" stroke="#C98B5A" stroke-width="2"/>')
    return out + flowers(x - 4, y + 84)


def moat_ring(cx, cy, rx, ry):
    return (f'<ellipse cx="{cx}" cy="{cy}" rx="{rx + 10}" ry="{ry + 8}" fill="#E6D3A3"/>'
            f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{WATER}"/>'
            f'<ellipse cx="{cx}" cy="{cy}" rx="{rx - 14}" ry="{ry - 10}" fill="#E6D3A3"/>'
            f'<ellipse cx="{cx}" cy="{cy}" rx="{rx - 20}" ry="{ry - 14}" fill="#C6DDA4"/>')


def leaky_pipe(x, y):
    """A pipe along the ground with a slow drip into a puddle (the leak nobody may mention); 70 x 24."""
    return (f'<rect x="{x}" y="{y}" width="70" height="8" rx="4" fill="#9AA5AE"/><rect x="{x+30}" y="{y-2}" width="8" height="12" rx="2" fill="#7E8A93"/>'
            f'<path d="M {x+40} {y+10} q 3 5 0 7 q -3 -2 0 -7 Z" fill="#7CC6D3"/>'
            f'<ellipse cx="{x+42}" cy="{y+22}" rx="14" ry="4" fill="#A3D9E2"/>')


def little_dock(x, y):
    return (f'<rect x="{x}" y="{y}" width="56" height="16" fill="{WOOD}"/>'
            + "".join(f'<line x1="{x + i * 9}" y1="{y}" x2="{x + i * 9}" y2="{y + 16}" stroke="{WOOD_DARK}" stroke-width="1.4"/>' for i in range(1, 7)) +
            f'<rect x="{x+2}" y="{y+16}" width="5" height="8" fill="{WOOD_DARK}"/><rect x="{x+49}" y="{y+16}" width="5" height="8" fill="{WOOD_DARK}"/>')


def planning_desk(x, y):
    """High Valley planning office: a desk with a ledger and shelves of equal piles of coats and shoes; 150 x 96."""
    out = shadow(x + 75, y + 96, 84, 6)
    out += (f'<rect x="{x}" y="{y+26}" width="150" height="70" fill="{STONE}"/>'
            f'<path d="M {x-6} {y+28} L {x+75} {y} L {x+156} {y+28} Z" fill="#7FA65A"/>'
            f'<rect x="{x+8}" y="{y+34}" width="84" height="56" fill="#E9C9A0"/>')
    for row, colors in enumerate([("#C24E2E", "#C24E2E", "#C24E2E", "#C24E2E"), ("#7A4B2E", "#7A4B2E", "#7A4B2E", "#7A4B2E")]):
        for i, c in enumerate(colors):
            bx, by = x + 14 + i * 20, y + 40 + row * 26
            if row == 0:
                out += f'<path d="M {bx} {by+18} L {bx} {by+4} L {bx+5} {by} L {bx+11} {by} L {bx+16} {by+4} L {bx+16} {by+18} Z" fill="{c}"/><path d="M {bx+8} {by+2} L {bx+8} {by+18}" stroke="#FFFFFF" stroke-width="1" opacity="0.6"/>'
            else:
                out += boot(bx + 6, by + 10, 0.42, c) + boot(bx + 11, by + 11, 0.42, c)
        out += f'<rect x="{x+10}" y="{y + 60 + row * 26}" width="80" height="3" fill="{WOOD}"/>'
    out += (f'<rect x="{x+98}" y="{y+62}" width="46" height="6" rx="2" fill="{WOOD}"/><rect x="{x+102}" y="{y+68}" width="4" height="22" fill="{WOOD_DARK}"/>'
            f'<rect x="{x+136}" y="{y+68}" width="4" height="22" fill="{WOOD_DARK}"/><rect x="{x+108}" y="{y+52}" width="24" height="10" rx="1" fill="#FBF0D6" stroke="#C3B490" stroke-width="1"/>'
            f'<path d="M {x+120} {y+52} L {x+120} {y+62}" stroke="#C3B490" stroke-width="1"/>'
            f'<rect x="{x+104}" y="{y+34}" width="34" height="16" rx="2" fill="#9FD7E0"/>')
    return out


def dominoes(x, y, n=6):
    """Row of tiles tipping one after another, stopped by a sturdy post at the end; about n*14 + 20 x 32."""
    out = ""
    for i in range(n):
        ang = max(0, 56 - i * 14)
        tx = x + i * 14
        out += (f'<g transform="rotate({ang} {tx + 8} {y + 28})"><rect x="{tx}" y="{y}" width="8" height="28" rx="1.5" fill="{CREAM}" '
                f'stroke="{WOOD_DARK}" stroke-width="1.4"/><circle cx="{tx + 4}" cy="{y + 8}" r="1.4" fill="{INK}"/>'
                f'<circle cx="{tx + 4}" cy="{y + 20}" r="1.4" fill="{INK}"/></g>')
    px = x + n * 14 + 2
    return (out + f'<rect x="{px}" y="{y - 6}" width="10" height="36" rx="2" fill="{ACCENT}"/>'
            f'<rect x="{px - 4}" y="{y + 28}" width="18" height="4" rx="1" fill="{WOOD_DARK}"/>')


def tax_pot(x, y):
    """A small pot of tax coins beside a wish board: school, road, park and harbour wall; 130 x 84."""
    inner = ""
    icons = [  # school, road, park, wall
        f'<rect x="{x+8}" y="{y+12}" width="18" height="12" fill="{ACCENT}"/><path d="M {x+6} {y+13} L {x+17} {y+5} L {x+28} {y+13} Z" fill="{TEAL}"/>',
        f'<rect x="{x+36}" y="{y+12}" width="22" height="10" fill="#B3A890"/><path d="M {x+39} {y+17} l 16 0" stroke="#FFFFFF" stroke-width="1.4" stroke-dasharray="3 3"/>',
        f'<circle cx="{x+17}" cy="{y+36}" r="7" fill="{LEAF}"/><rect x="{x+16}" y="{y+40}" width="3" height="6" fill="{WOOD_DARK}"/>',
        f'<rect x="{x+36}" y="{y+34}" width="9" height="6" fill="#D8CDB8"/><rect x="{x+46}" y="{y+34}" width="9" height="6" fill="#D8CDB8"/><rect x="{x+40}" y="{y+40}" width="9" height="6" fill="#D8CDB8"/>',
    ]
    inner += "".join(icons)
    out = sign_board(x, y, 64, 52, inner)
    out += (shadow(x + 98, y + 74, 22, 4) + f'<path d="M {x+82} {y+52} Q {x+80} {y+76} {x+98} {y+76} Q {x+116} {y+76} {x+114} {y+52} Z" fill="#C98B5A"/>'
            f'<ellipse cx="{x+98}" cy="{y+52}" rx="17" ry="5" fill="#A9703F"/><circle cx="{x+94}" cy="{y+50}" r="3.4" fill="{SUN}"/><circle cx="{x+101}" cy="{y+51}" r="3.4" fill="{SUN}"/>')
    return out


def tally_hill(x, y):
    """Tally board counting the year's fish, bread and shoes, with full crates below; 130 x 100."""
    rows = [(fish(x + 18, y + 14, 0.7), 5), (loaf(x + 18, y + 32, 0.8), 4), (boot(x + 18, y + 52, 0.55), 3)]
    inner = ""
    for i, (icon, marks) in enumerate(rows):
        ty = y + 8 + i * 19
        inner += icon
        for m in range(marks):
            inner += f'<line x1="{x + 34 + m * 7}" y1="{ty}" x2="{x + 34 + m * 7}" y2="{ty + 12}" stroke="{INK}" stroke-width="2"/>'
        inner += f'<line x1="{x + 31}" y1="{ty + 10}" x2="{x + 64}" y2="{ty + 2}" stroke="{ACCENT}" stroke-width="2"/>' if marks == 5 else ""
    out = sign_board(x, y, 80, 62, inner)
    out += basket_of(x + 90, y + 54, "fish") + basket_of(x + 90, y + 74, "bread")
    out += f'<rect x="{x+92}" y="{y+40}" width="28" height="14" rx="2" fill="#C98B5A"/>' + boot(x + 100, y + 38, 0.4) + boot(x + 112, y + 38, 0.4)
    return out


# ---------------------------------------------------------------- Group 5: History

def camel(x, y, s=1.0):
    """Friendly camel carrying sacks of pepper; (x, y) top-left, about 70 x 60 at s=1."""
    return (f'<g transform="translate({x} {y}) scale({s})">' + shadow(34, 60, 30, 4) +
            '<path d="M 10 30 C 10 12, 22 10, 28 18 C 32 6, 44 6, 46 20 L 52 18 C 52 8, 60 4, 64 10 L 66 14 L 60 16 L 56 28 C 56 34, 50 36, 46 36 L 14 36 Z" fill="#D9A866"/>'
            '<rect x="14" y="34" width="5" height="24" fill="#C99456"/><rect x="24" y="34" width="5" height="24" fill="#C99456"/>'
            '<rect x="38" y="34" width="5" height="24" fill="#C99456"/><rect x="47" y="34" width="5" height="24" fill="#C99456"/>'
            '<circle cx="61" cy="11" r="1.3" fill="#2B2118"/><path d="M 58 16 q 3 2 6 0" stroke="#2B2118" stroke-width="1" fill="none"/>'
            '<rect x="16" y="14" width="14" height="16" rx="4" fill="#E8D5AC"/><rect x="30" y="16" width="14" height="14" rx="4" fill="#E8D5AC"/>'
            '<circle cx="23" cy="20" r="1.6" fill="#2B2118"/><circle cx="21" cy="24" r="1.6" fill="#2B2118"/><circle cx="37" cy="22" r="1.6" fill="#2B2118"/>'
            '<path d="M 18 14 L 42 16" stroke="#C24E2E" stroke-width="2"/></g>')


def salt_pans(x, y, w=110, h=46):
    out = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="6" fill="#E6D3A3"/>'
    cols, rows = 3, 2
    for r in range(rows):
        for c in range(cols):
            px = x + 6 + c * (w - 12) / cols
            py = y + 6 + r * (h - 12) / rows
            out += f'<rect x="{px:.0f}" y="{py:.0f}" width="{(w - 12) / cols - 6:.0f}" height="{(h - 12) / rows - 4:.0f}" rx="3" fill="#BFE3EA"/>'
            if (r + c) % 2 == 0:
                out += f'<path d="M {px + 6:.0f} {py + 12:.0f} l 4 -6 l 4 6 Z" fill="#FFFFFF"/>'
    return out


def footpath(points):
    """Dotted footpath with little footprints between points."""
    d = "M " + " L ".join(f"{x} {y}" for x, y in points)
    out = f'<path d="{d}" fill="none" stroke="#E8D5AC" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>'
    for (x1, y1), (x2, y2) in zip(points, points[1:]):
        n = max(2, int(math.dist((x1, y1), (x2, y2)) / 16))
        for i in range(n):
            t = (i + 0.5) / n
            fx, fy = x1 + (x2 - x1) * t, y1 + (y2 - y1) * t
            off = 2.5 if i % 2 else -2.5
            out += f'<ellipse cx="{fx:.1f}" cy="{fy + off:.1f}" rx="2.4" ry="1.6" fill="#C9B387"/>'
    return out


def diya(cx, cy):
    """Small clay lamp with a flame (a candle light for remembering)."""
    return (f'<path d="M {cx-7} {cy} Q {cx} {cy+7} {cx+7} {cy} Z" fill="#C98B5A"/>'
            f'<path d="M {cx} {cy-8} q 3 4 0 7 q -3 -3 0 -7 Z" fill="{SUN}"/>')


def peace_table(x, y):
    """An open round table where leaders sat down to talk, empty chairs, lamps of remembering and a dove; 140 x 90."""
    cx, cy = x + 70, y + 50
    out = shadow(cx, cy + 26, 66, 9, 0.08)
    for ang in range(0, 360, 45):
        sx, sy = cx + math.cos(math.radians(ang)) * 58, cy + math.sin(math.radians(ang)) * 26
        out += f'<rect x="{sx - 7:.1f}" y="{sy - 9:.1f}" width="14" height="14" rx="3" fill="{WOOD}"/><rect x="{sx - 7:.1f}" y="{sy - 13:.1f}" width="14" height="5" rx="2" fill="{WOOD_DARK}"/>'
    out += (f'<ellipse cx="{cx}" cy="{cy + 4}" rx="44" ry="18" fill="#C98B5A"/><ellipse cx="{cx}" cy="{cy}" rx="44" ry="18" fill="#E9C9A0"/>'
            f'<path d="M {cx-14} {cy-2} l 28 0" stroke="#C3A877" stroke-width="2"/>' + diya(cx - 22, cy + 2) + diya(cx + 22, cy + 2) + diya(cx, cy + 8))
    from scenery import dove
    return out + dove(cx + 4, y + 6, 1.0)


# ---------------------------------------------------------------- Group 6: Technology

def ox_plow(x, y):
    """Friendly ox pulling a wooden plow across furrows; (x, y) top-left, about 130 x 56."""
    out = ""
    for i in range(4):
        out += f'<path d="M {x} {y + 40 + i * 6} L {x + 70} {y + 40 + i * 6}" stroke="#B98A5E" stroke-width="3" stroke-linecap="round"/>'
    out += (shadow(x + 100, y + 54, 26, 4) +
            f'<rect x="{x+80}" y="{y+18}" width="44" height="22" rx="10" fill="#B07A4F"/>'
            f'<rect x="{x+84}" y="{y+38}" width="5" height="16" fill="#9A6A44"/><rect x="{x+94}" y="{y+38}" width="5" height="16" fill="#9A6A44"/>'
            f'<rect x="{x+106}" y="{y+38}" width="5" height="16" fill="#9A6A44"/><rect x="{x+116}" y="{y+38}" width="5" height="16" fill="#9A6A44"/>'
            f'<ellipse cx="{x+128}" cy="{y+22}" rx="10" ry="9" fill="#B07A4F"/><ellipse cx="{x+132}" cy="{y+26}" rx="6" ry="4.5" fill="#E9C9A0"/>'
            f'<circle cx="{x+128}" cy="{y+19}" r="1.5" fill="{INK}"/><path d="M {x+122} {y+14} q -4 -6 2 -8 M {x+134} {y+14} q 4 -6 -2 -8" stroke="#E5DDCC" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
            f'<path d="M {x+80} {y+24} L {x+60} {y+34}" stroke="{WOOD_DARK}" stroke-width="2.4"/>'
            f'<path d="M {x+60} {y+34} L {x+44} {y+30} M {x+52} {y+32} L {x+50} {y+46} L {x+58} {y+48}" stroke="{WOOD}" stroke-width="3.4" stroke-linecap="round" fill="none"/>')
    return out


def clock_face(cx, cy, r=7):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#FFFFFF" stroke="{WOOD_DARK}" stroke-width="2"/>'
            f'<path d="M {cx} {cy - r * 0.6:.1f} L {cx} {cy} L {cx + r * 0.5:.1f} {cy}" stroke="{INK}" stroke-width="1.4" fill="none"/>')


def bike_factory(x, y):
    """Factory with a production line carrying identical bicycles and clocks out of its door; 170 x 92."""
    out = shadow(x + 80, y + 92, 92, 7, 0.1)
    out += f'<rect x="{x}" y="{y+30}" width="120" height="62" fill="#CFEAF0"/>'
    for i in range(3):
        sx = x + i * 40
        out += f'<path d="M {sx} {y+30} L {sx + 40} {y+8} L {sx + 40} {y+30} Z" fill="{TEAL}"/>'
    out += (clock_face(x + 26, y + 52, 9) + f'<rect x="{x+76}" y="{y+52}" width="44" height="40" fill="#7A4B2E"/>'
            f'<rect x="{x+62}" y="{y+80}" width="116" height="8" rx="4" fill="#8E8676"/>'
            + "".join(f'<circle cx="{x + 68 + i * 14}" cy="{y + 84}" r="3" fill="#CFC8B8"/>' for i in range(8)))
    out += f'<g transform="translate({x+84} {y+62}) scale(0.6) translate({-(x+84)} {-(y+62)})">{bicycle(x + 84, y + 62, ACCENT)}</g>'
    out += f'<g transform="translate({x+118} {y+62}) scale(0.6) translate({-(x+118)} {-(y+62)})">{bicycle(x + 118, y + 62, ACCENT)}</g>'
    out += clock_face(x + 156, y + 72, 7) + clock_face(x + 172, y + 72, 7)
    return out


def abacus(x, y):
    """Big wooden counting-bead frame; 56 x 50."""
    out = (shadow(x + 28, y + 50, 30, 4) + f'<rect x="{x}" y="{y}" width="56" height="44" rx="3" fill="none" stroke="{WOOD_DARK}" stroke-width="4"/>'
           f'<rect x="{x+4}" y="{y+44}" width="5" height="6" fill="{WOOD_DARK}"/><rect x="{x+47}" y="{y+44}" width="5" height="6" fill="{WOOD_DARK}"/>')
    for r, (n, c) in enumerate([(5, ACCENT), (3, SUN), (6, TEAL), (2, "#7FA65A")]):
        ry = y + 8 + r * 9.5
        out += f'<line x1="{x+2}" y1="{ry:.1f}" x2="{x+54}" y2="{ry:.1f}" stroke="{WOOD}" stroke-width="1.4"/>'
        out += "".join(f'<circle cx="{x + 8 + i * 6.4:.1f}" cy="{ry:.1f}" r="3" fill="{c}"/>' for i in range(n))
    return out


def tape_reel(cx, cy, r=7):
    return (f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#5E6B75"/><circle cx="{cx}" cy="{cy}" r="{r * 0.4:.1f}" fill="#CFD8DC"/>'
            + "".join(f'<circle cx="{cx + r * 0.65 * math.cos(math.radians(a)):.1f}" cy="{cy + r * 0.65 * math.sin(math.radians(a)):.1f}" r="1.3" fill="#CFD8DC"/>' for a in (0, 120, 240)))


def post_cart(x, y):
    """Old post cart carrying data on tape reels; 70 x 44."""
    out = (shadow(x + 34, y + 44, 36, 4) + f'<rect x="{x}" y="{y+12}" width="54" height="20" rx="3" fill="{ACCENT}"/>'
           f'<path d="M {x+8} {y+18} l 10 7 l 10 -7" stroke="#FFFFFF" stroke-width="1.6" fill="none"/>'
           f'<path d="M {x+54} {y+18} L {x+70} {y+10}" stroke="{WOOD_DARK}" stroke-width="3" stroke-linecap="round"/>'
           f'<circle cx="{x+12}" cy="{y+36}" r="7" fill="{WOOD_DARK}"/><circle cx="{x+42}" cy="{y+36}" r="7" fill="{WOOD_DARK}"/>')
    return out + tape_reel(x + 34, y + 6) + tape_reel(x + 48, y + 7)


def cable_pole(x, y, h=56):
    return (f'<rect x="{x-2}" y="{y-h}" width="5" height="{h}" fill="{WOOD_DARK}"/><rect x="{x-9}" y="{y-h+4}" width="19" height="4" rx="1" fill="{WOOD_DARK}"/>'
            f'<circle cx="{x-6}" cy="{y-h+3}" r="2" fill="#CFD8DC"/><circle cx="{x+7}" cy="{y-h+3}" r="2" fill="#CFD8DC"/>')


def cable(x1, y1, x2, y2, dots=2):
    mx, my = (x1 + x2) / 2, max(y1, y2) + 12
    out = f'<path d="M {x1} {y1} Q {mx} {my} {x2} {y2}" fill="none" stroke="{INK}" stroke-width="1.6" opacity="0.7"/>'
    for i in range(1, dots + 1):
        t = i / (dots + 1)
        px = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * mx + t * t * x2
        py = (1 - t) ** 2 * y1 + 2 * (1 - t) * t * my + t * t * y2
        out += f'<circle cx="{px:.1f}" cy="{py:.1f}" r="3" fill="{SUN}"/>'
    return out


def robot_arm(x, y, color=AMBER, flip=False):
    """Factory robot arm on a round base; base centre (x, y), reaching about 50 up and 40 across."""
    sgn = -1 if flip else 1
    return (f'<ellipse cx="{x}" cy="{y}" rx="14" ry="5" fill="#8E8676"/><rect x="{x-8}" y="{y-12}" width="16" height="12" rx="3" fill="{color}"/>'
            f'<path d="M {x} {y-10} L {x + sgn * 8} {y-44} L {x + sgn * 34} {y-36}" fill="none" stroke="{color}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<circle cx="{x + sgn * 8}" cy="{y-44}" r="5" fill="#5E6B75"/><circle cx="{x}" cy="{y-10}" r="4" fill="#5E6B75"/>'
            f'<rect x="{x + sgn * 34 - 4}" y="{y-36}" width="8" height="10" rx="2" fill="#5E6B75"/>')


def robot_workshop(x, y):
    """Open factory bay: two robot arms painting a bike frame, behind a light curtain of two posts and beams; 170 x 90."""
    out = shadow(x + 85, y + 90, 92, 7, 0.1)
    out += (f'<rect x="{x}" y="{y+20}" width="170" height="70" fill="#E5DDCC"/><path d="M {x-6} {y+22} L {x+176} {y+22} L {x+164} {y} L {x+6} {y} Z" fill="#6E4AA8"/>'
            f'<rect x="{x+6}" y="{y+28}" width="158" height="56" fill="#F7F3EA"/>'
            f'<rect x="{x+70}" y="{y+72}" width="30" height="6" fill="#8E8676"/>')
    out += f'<g transform="translate({x+64} {y+50}) scale(0.9) translate({-(x+64)} {-(y+50)})">{bicycle(x + 64, y + 50, "#9AA5AE")}</g>'
    out += robot_arm(x + 34, y + 82, AMBER) + robot_arm(x + 136, y + 82, TEAL, flip=True)
    out += f'<circle cx="{x+70}" cy="{y+46}" r="3" fill="{ACCENT}" opacity="0.8"/><circle cx="{x+98}" cy="{y+46}" r="3" fill="{SUN}" opacity="0.9"/>'
    for px in (x + 12, x + 158):
        out += f'<rect x="{px}" y="{y+30}" width="5" height="56" rx="2" fill="{SUN}"/>'
    for i in range(5):
        out += f'<line x1="{x+17}" y1="{y + 36 + i * 11}" x2="{x+158}" y2="{y + 36 + i * 11}" stroke="#E8735A" stroke-width="1.2" stroke-dasharray="4 6" opacity="0.55"/>'
    return out


def learning_screen(x, y):
    """Screen showing a pear and an apple, each with a tick, as the computer learns to tell them apart; 58 x 40."""
    return (f'<rect x="{x}" y="{y}" width="58" height="40" rx="4" fill="#2F5E4E"/>'
            f'<circle cx="{x+16}" cy="{y+18}" r="8" fill="#D2453A"/><path d="M {x+16} {y+10} l 1 -4" stroke="{LEAF}" stroke-width="2"/>'
            f'<ellipse cx="{x+42}" cy="{y+19}" rx="6.5" ry="8.5" fill="#B9D46A"/><path d="M {x+42} {y+10} l 1 -4" stroke="{WOOD_DARK}" stroke-width="2"/>'
            f'<path d="M {x+10} {y+33} l 3 3 l 6 -6 M {x+36} {y+33} l 3 3 l 6 -6" stroke="#B9E3A0" stroke-width="2" fill="none"/>')


def idea_lab_learning(x, y):
    """Idea Lab where a computer learns apples from pears: dome with the bulb, a screen and baskets sorted outside; 150 x 100."""
    from scenery import idea_lab
    return (idea_lab(x, y) + learning_screen(x + 112, y + 46)
            + basket_of(x + 114, y + 92, "apple") + basket_of(x + 150, y + 92, "pear"))


def street_lamp(x, y, lit=True):
    """Old street lamp on a post; base at (x, y), 64 tall."""
    flame = f'<path d="M {x} {y-58} q 3 4 0 7 q -3 -3 0 -7 Z" fill="{SUN}"/>' if lit else ""
    return (shadow(x, y, 8, 3) + f'<rect x="{x-2}" y="{y-50}" width="4" height="50" fill="#5E6B75"/>'
            f'<path d="M {x-7} {y-50} L {x+7} {y-50} L {x+5} {y-62} L {x-5} {y-62} Z" fill="#CFEAF0" stroke="#5E6B75" stroke-width="1.6"/>'
            f'<path d="M {x-7} {y-62} L {x} {y-68} L {x+7} {y-62} Z" fill="#5E6B75"/>' + flame)


def lamplighter_ladder(x, y):
    return (f'<path d="M {x} {y} L {x+10} {y-54} M {x+10} {y} L {x+20} {y-54}" stroke="{WOOD}" stroke-width="2.6"/>'
            + "".join(f'<line x1="{x + 1 + i * 1.9:.1f}" y1="{y - 6 - i * 10}" x2="{x + 11 + i * 1.9:.1f}" y2="{y - 6 - i * 10}" stroke="{WOOD}" stroke-width="2"/>' for i in range(5))
            + f'<path d="M {x+22} {y-50} L {x+30} {y-66}" stroke="{WOOD_DARK}" stroke-width="2"/><circle cx="{x+30}" cy="{y-67}" r="2.4" fill="{SUN}"/>')
