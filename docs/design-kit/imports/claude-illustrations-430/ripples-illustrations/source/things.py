"""Story objects for Ripple Town: coins, bread, fish, shoe, piggy bank, ice-cream cart and bank.

Story objects are illustrations: flat fills, soft highlights, no ink outline. That keeps them apart from the
app's UI icons, and in particular keeps coins (money in the stories) apart from shells (the child's reward,
drawn with an ink outline and used only in the app chrome, never inside a story picture).

Each object has a `gone` state: the same outline, dashed and empty, for stories where things become fewer.
"""
from parts import INK

GOLD, GOLD_DARK, GOLD_LIGHT, GOLD_EDGE = "#EDAE3A", "#B9822A", "#FBD77E", "#D39830"


def coin_art(x=0, y=0, s=1.0):
    """One coin, 48 x 48 at scale 1: a thick gold disc stamped with the Ripples ripple."""
    return (f'<g transform="translate({x} {y}) scale({s})">'
            f'<ellipse cx="24" cy="28" rx="19" ry="16" fill="{GOLD_DARK}"/>'
            f'<rect x="5" y="22" width="38" height="6" fill="{GOLD_DARK}"/>'
            f'<ellipse cx="24" cy="22" rx="19" ry="16" fill="{GOLD}"/>'
            f'<ellipse cx="24" cy="22" rx="14.5" ry="12" fill="none" stroke="{GOLD_LIGHT}" stroke-width="1.8"/>'
            f'<circle cx="24" cy="22" r="2.6" fill="{GOLD_EDGE}"/>'
            f'<path d="M 18.5 22 A 5.5 4.8 0 0 1 29.5 22 M 15 22 A 9 7.6 0 0 1 33 22" stroke="{GOLD_EDGE}" stroke-width="2" fill="none" stroke-linecap="round"/>'
            f'<path d="M 10 17 Q 14 10 22 8.5" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
            '</g>')


def coin_gone(x=0, y=0, s=1.0):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M 5 22 A 19 16 0 0 1 43 22 L 43 28 A 19 16 0 0 1 5 28 Z" '
            f'fill="none" stroke="#B5A47C" stroke-width="2.4" stroke-dasharray="4 3.5" stroke-linejoin="round"/></g>')


def coins_group_art():
    """A small heap: a stack of four and two loose coins, 96 x 72."""
    def flat(i):
        stamp = (f'<path d="M 19 23 A 5 2.6 0 0 1 29 23 M 16 23 A 8 4.2 0 0 1 32 23" stroke="{GOLD_EDGE}" stroke-width="1.8" fill="none" '
                 f'stroke-linecap="round"/>') if i == 3 else ""
        return (f'<g transform="translate(30 {38 - i * 7}) scale(0.8)">'
                f'<ellipse cx="24" cy="28" rx="19" ry="9" fill="{GOLD_DARK}"/><rect x="5" y="23" width="38" height="5" fill="{GOLD_DARK}"/>'
                f'<ellipse cx="24" cy="23" rx="19" ry="9" fill="{GOLD}"/>'
                f'<ellipse cx="24" cy="23" rx="14" ry="6" fill="none" stroke="{GOLD_LIGHT}" stroke-width="1.6"/>{stamp}</g>')
    stack = "".join(flat(i) for i in range(4))
    return (f'<ellipse cx="50" cy="66" rx="42" ry="5" fill="{INK}" opacity="0.08"/>'
            + coin_art(2, 32, 0.78) + stack + coin_art(62, 34, 0.72))


def bread_art():
    """A round loaf with three cuts, 80 x 56."""
    return (f'<ellipse cx="40" cy="51" rx="34" ry="4" fill="{INK}" opacity="0.08"/>'
            '<path d="M 6 42 C 6 14, 74 14, 74 42 Q 74 50 66 50 L 14 50 Q 6 50 6 42 Z" fill="#C9823C"/>'
            '<path d="M 9 38 C 10 17, 70 17, 71 38 Q 60 44 40 44 Q 20 44 9 38 Z" fill="#DD9A50"/>'
            '<path d="M 24 23 l 6 13 M 38 20 l 4 15 M 52 22 l 2 14" stroke="#F3D29B" stroke-width="4.5" stroke-linecap="round"/>'
            '<path d="M 15 30 Q 20 22 30 19" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="3" fill="none" stroke-linecap="round"/>')


def bread_gone():
    return ('<path d="M 6 42 C 6 14, 74 14, 74 42 Q 74 50 66 50 L 14 50 Q 6 50 6 42 Z" fill="none" stroke="#B5A47C" '
            'stroke-width="2.4" stroke-dasharray="4 3.5"/>')


def fish_art():
    """A friendly fish, nose to the left, 84 x 44."""
    return (f'<ellipse cx="40" cy="41" rx="30" ry="3" fill="{INK}" opacity="0.08"/>'
            '<path d="M 62 22 L 80 8 Q 78 22 80 36 Z" fill="#4C8FA8"/>'
            '<path d="M 4 22 C 10 6, 50 2, 66 22 C 50 42, 10 38, 4 22 Z" fill="#6FB1C8"/>'
            '<path d="M 4 22 C 10 6, 50 2, 66 22 Q 40 16 4 22 Z" fill="#4C8FA8"/>'
            '<path d="M 8 24 C 20 34, 46 34, 60 26 Q 34 30 8 24 Z" fill="#CFE8EE"/>'
            '<path d="M 30 10 Q 38 2 48 9 Z" fill="#4C8FA8"/>'
            '<path d="M 24 15 Q 20 22 24 29" stroke="#3F7C93" stroke-width="2" fill="none" stroke-linecap="round"/>'
            + "".join(f'<path d="M {x} {y} q 3 3 0 6" stroke="#A3D9E2" stroke-width="1.6" fill="none" stroke-linecap="round"/>' for x, y in [(34, 17), (42, 19), (50, 17), (40, 24)])
            + f'<circle cx="14" cy="19" r="4" fill="#FFFFFF"/><circle cx="13.4" cy="19.4" r="2.4" fill="{INK}"/>'
            '<path d="M 5 24 q 3 1 5 0" stroke="#3F7C93" stroke-width="1.6" fill="none" stroke-linecap="round"/>')


def fish_gone():
    return ('<path d="M 4 22 C 10 6, 50 2, 66 22 L 80 8 Q 78 22 80 36 L 66 22 C 50 42, 10 38, 4 22 Z" fill="none" stroke="#B5A47C" '
            'stroke-width="2.4" stroke-dasharray="4 3.5" stroke-linejoin="round"/>')


def shoe_art():
    """A lace-up shoe, toe to the left, 80 x 52."""
    return (f'<ellipse cx="40" cy="48" rx="34" ry="3.5" fill="{INK}" opacity="0.08"/>'
            '<path d="M 6 38 Q 4 28 14 26 L 34 22 L 42 8 Q 46 4 54 6 L 70 8 Q 74 9 74 16 L 74 38 Z" fill="#A0612F"/>'
            '<path d="M 6 38 Q 4 28 14 26 L 26 24 Q 30 34 22 38 Z" fill="#B8763F"/>'
            '<path d="M 70 8 Q 74 9 74 16 L 74 38 L 64 38 L 64 8 Z" fill="#8A5226"/>'
            '<rect x="3" y="37" width="73" height="8" rx="4" fill="#4A3328"/>'
            '<path d="M 36 24 L 50 12 M 38 30 L 54 16 M 40 18 L 52 26 M 46 12 L 56 20" stroke="#FBF5E6" stroke-width="2.4" stroke-linecap="round"/>'
            '<path d="M 12 30 Q 16 27 22 27" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="2.4" fill="none" stroke-linecap="round"/>')


def shoe_gone():
    return ('<path d="M 6 38 Q 4 28 14 26 L 34 22 L 42 8 Q 46 4 54 6 L 70 8 Q 74 9 74 16 L 76 45 L 3 45 Z" fill="none" stroke="#B5A47C" '
            'stroke-width="2.4" stroke-dasharray="4 3.5" stroke-linejoin="round"/>')


def piggy_art():
    """A piggy bank with a coin slot on top, 84 x 64."""
    return (f'<ellipse cx="42" cy="60" rx="30" ry="3.5" fill="{INK}" opacity="0.08"/>'
            '<path d="M 70 30 q 10 -6 8 4 q -2 6 -6 2" stroke="#E0857E" stroke-width="3" fill="none" stroke-linecap="round"/>'
            '<rect x="20" y="44" width="10" height="14" rx="4" fill="#E0857E"/><rect x="52" y="44" width="10" height="14" rx="4" fill="#E0857E"/>'
            '<ellipse cx="42" cy="34" rx="30" ry="22" fill="#F2A7A0"/>'
            '<path d="M 24 16 L 20 4 L 32 12 Z" fill="#E0857E"/>'
            '<ellipse cx="13" cy="36" rx="7" ry="8" fill="#E9918A"/>'
            '<ellipse cx="11" cy="34" rx="1.4" ry="2" fill="#B85E58"/><ellipse cx="15" cy="34" rx="1.4" ry="2" fill="#B85E58"/>'
            f'<circle cx="24" cy="27" r="2.8" fill="{INK}"/><circle cx="25" cy="26" r="0.9" fill="#FFFFFF"/>'
            '<rect x="36" y="12.5" width="18" height="4" rx="2" fill="#B85E58"/>'
            '<path d="M 34 22 Q 46 16 60 22" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="3" fill="none" stroke-linecap="round"/>')


def piggy_gone():
    return ('<ellipse cx="42" cy="34" rx="30" ry="22" fill="none" stroke="#B5A47C" stroke-width="2.4" stroke-dasharray="4 3.5"/>'
            '<ellipse cx="13" cy="36" rx="7" ry="8" fill="none" stroke="#B5A47C" stroke-width="2.4" stroke-dasharray="4 3.5"/>')


def cart_art():
    """An ice-cream cart with a striped umbrella, 120 x 120."""
    stripes = "".join(f'<path d="M 60 14 L {12 + i * 16} 40 L {28 + i * 16} 40 Z" fill="{"#E8735A" if i % 2 == 0 else "#FFF6E8"}"/>' for i in range(6))
    scallops = "".join(f'<path d="M {12 + i * 16} 40 a 8 5 0 0 0 16 0 Z" fill="{"#E8735A" if i % 2 == 0 else "#FFF6E8"}"/>' for i in range(6))
    return (f'<ellipse cx="60" cy="114" rx="46" ry="4.5" fill="{INK}" opacity="0.08"/>'
            '<rect x="58" y="16" width="4" height="54" rx="2" fill="#8A5A3B"/>'
            + stripes + scallops +
            '<circle cx="60" cy="13" r="3.5" fill="#C24E2E"/>'
            '<rect x="20" y="64" width="72" height="34" rx="8" fill="#FBF5E6"/>'
            '<rect x="20" y="64" width="72" height="9" rx="4" fill="#7CC6D3"/>'
            '<ellipse cx="38" cy="64" rx="9" ry="3.5" fill="#DDE6E8"/><ellipse cx="62" cy="64" rx="9" ry="3.5" fill="#DDE6E8"/>'
            '<path d="M 50 80 L 56 94 L 62 80 Z" fill="#D9954A"/><circle cx="53" cy="79" r="4.5" fill="#F2A7A0"/><circle cx="59" cy="79" r="4.5" fill="#FBF0D4"/>'
            '<path d="M 92 72 L 108 66" stroke="#5B4C3C" stroke-width="4" stroke-linecap="round"/>'
            '<circle cx="34" cy="101" r="10" fill="#3B2A22"/><circle cx="34" cy="101" r="4" fill="#BDB4A6"/>'
            '<circle cx="80" cy="101" r="10" fill="#3B2A22"/><circle cx="80" cy="101" r="4" fill="#BDB4A6"/>')


def bank_art():
    """A small bank: steps, four columns, a coin on the pediment, 140 x 120."""
    cols = "".join(f'<rect x="{26 + i * 24}" y="54" width="12" height="44" fill="#F7F0DE"/><rect x="{24 + i * 24}" y="52" width="16" height="5" fill="#E5D8BA"/>'
                   f'<rect x="{24 + i * 24}" y="95" width="16" height="4" fill="#E5D8BA"/>' for i in range(4))
    return (f'<ellipse cx="70" cy="114" rx="62" ry="5" fill="{INK}" opacity="0.08"/>'
            '<rect x="16" y="46" width="108" height="56" fill="#E5D8BA"/>'
            '<path d="M 70 46 L 64 46 L 64 98 L 76 98 L 76 46 Z" fill="#E5D8BA"/>'
            + cols +
            '<path d="M 58 98 L 58 76 A 12 12 0 0 1 82 76 L 82 98 Z" fill="#1F6B7A"/>'
            '<path d="M 10 48 L 70 16 L 130 48 Z" fill="#1F6B7A"/>'
            '<rect x="8" y="44" width="124" height="7" rx="2" fill="#174F5A"/>'
            + coin_art(56, 18, 0.58) +
            '<rect x="10" y="98" width="120" height="6" fill="#D8CDB8"/><rect x="4" y="104" width="132" height="7" fill="#CFC2A8"/>')


OBJECTS = [  # id, name, viewBox (w, h), art, gone or None, note for the sheet
    ("coin", "Coin", (48, 48), coin_art, coin_gone, "Money in the stories. Gold, thick, stamped with the ripple."),
    ("coins", "Coins, a small heap", (96, 72), coins_group_art, None, "A stack and two loose coins."),
    ("bread", "Bread", (80, 56), bread_art, bread_gone, "Bea's round loaf."),
    ("fish", "Fish", (84, 44), fish_art, fish_gone, "Finn's catch. Always alive-looking, eyes open."),
    ("shoe", "Shoe", (80, 52), shoe_art, shoe_gone, "Sam's lace-up shoe."),
    ("piggy-bank", "Piggy bank", (84, 64), piggy_art, piggy_gone, "Coin slot on top, for saving stories."),
    ("ice-cream-cart", "Ice-cream cart", (120, 120), cart_art, None, "Finn's cart: striped umbrella, two lids."),
    ("bank", "Bank", (140, 120), bank_art, None, "Generic stone bank with a coin on the pediment."),
]


def object_svg(obj_id, width=None, gone=False, standalone=False, label=None):
    o = next(x for x in OBJECTS if x[0] == obj_id)
    _, name, (w, h), art, gone_fn, _ = o
    width = width or w
    ns = ' xmlns="http://www.w3.org/2000/svg"' if standalone else ""
    aria = f' role="img" aria-label="{label}"' if label else ' aria-hidden="true"'
    inner = gone_fn() if gone else art()
    return (f'<svg{ns} width="{width}" height="{round(width * h / w)}" viewBox="0 0 {w} {h}"{aria}>'
            f'<g id="{obj_id}{"-gone" if gone else ""}">{inner}</g></svg>')
