"""Review sheet for the people and story objects of Ripple Town (artboard PeopleSheet.dc.html)."""
import re

from parts import FONT_BODY, FONT_HEAD, INK, otto_avatar, shell
from people import CAST, EXPRESSIONS, figure_svg, portrait_svg
from screens import page, size_props
from things import OBJECTS, object_svg

W, H = 2400, 4870
MUTED, TEAL = "#6B5A48", "#1F6B7A"
CARD = "box-sizing: border-box; border-radius: 28px; background: #FFFDF7; box-shadow: 0 5px 0 rgba(43,33,24,0.1)"
KICK = f"font-size: 16px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: {TEAL}"
H2 = f"margin: 0; {FONT_HEAD}; font-size: 40px; font-weight: 600; line-height: 1.1"
P = "margin: 0; font-size: 19px; font-weight: 700; line-height: 1.45; color: #5B4C3C"
SCRIPT = '''class Component extends DCLogic {
  renderVals() {
    return {};
  }
}'''


def clean(svg):
    """Drop layer ids inside the sheet (they repeat across copies); clip-path ids stay unique."""
    return re.sub(r' id="(?!clip-)[^"]*"', "", svg)


def section(kicker, title, text, body, style=""):
    return f'''<section style="display: flex; flex-direction: column; gap: 22px; {style}">
<div style="display: flex; flex-direction: column; gap: 6px; max-width: 1500px">
<span style="{KICK}">{kicker}</span>
<h2 style="{H2}">{title}</h2>
{f'<p style="{P}">{text}</p>' if text else ""}
</div>
{body}
</section>'''


def lineup():
    order = ["moss", "bea", "finn", "pip", "sam", "clara", "leo", "maya", "pim", "luca", "mira"]
    people = {p.id: p for p in CAST}
    figs = "".join(
        f'''<div style="display: flex; flex-direction: column; align-items: center; width: 196px">
{clean(figure_svg(people[i], "happy", 196, label=people[i].name))}
<span style="margin-top: 6px; {FONT_HEAD}; font-size: 30px; font-weight: 600">{people[i].name}</span>
<span style="font-size: 16px; font-weight: 700; line-height: 1.35; color: #5B4C3C; text-align: center; height: 44px">{people[i].blurb}</span>
<span style="margin-top: 6px; padding: 3px 12px; border-radius: 999px; background: #F7F1E2; font-size: 14px; font-weight: 800; color: {MUTED}">{"age " + people[i].age if people[i].age.isdigit() else people[i].age}</span>
</div>''' for i in order)
    return (f'<div style="{CARD}; padding: 30px 26px 30px; background: linear-gradient(#FFFDF7 0 60%, #F1E8D0 60%); display: flex; '
            f'justify-content: space-between; align-items: flex-end">\n{figs}\n</div>')


def expressions():
    cards = []
    for p in CAST:
        cells = "".join(f'<div style="display: flex; flex-direction: column; align-items: center; gap: 6px">{clean(portrait_svg(p, e, 112, label=f"{p.name}, {e}"))}'
                        f'<span style="font-size: 14px; font-weight: 800; color: {MUTED}; text-transform: capitalize">{e}</span></div>' for e in EXPRESSIONS)
        cards.append(f'<div style="{CARD}; padding: 18px 20px 16px; display: flex; flex-direction: column; gap: 10px">'
                     f'<span style="{FONT_HEAD}; font-size: 24px; font-weight: 600">{p.name}</span>'
                     f'<div style="display: flex; justify-content: space-between">{cells}</div></div>')
    guide = f'''<div style="{CARD}; padding: 22px 24px; background: #E3F1F3; display: flex; flex-direction: column; gap: 10px">
<span style="{FONT_HEAD}; font-size: 24px; font-weight: 600">How the faces change</span>
<ul style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 6px; font-size: 17px; font-weight: 700; line-height: 1.4">
<li><b>Happy</b>: open eyes, soft brows, smile.</li>
<li><b>Curious</b>: eyes glance up, one brow lifts, small round mouth.</li>
<li><b>Worried</b>: inner brows lift, small wavy mouth. Concerned, never crying or scared.</li>
<li><b>Excited</b>: smiling closed eyes, brows high, open laugh.</li>
</ul>
<p style="margin: 0; font-size: 16px; font-weight: 700; color: #5B4C3C">Only eyes, brows and mouth change, so a child learns one face language for everyone.</p>
</div>'''
    return '<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px">\n' + "\n".join(cards) + "\n" + guide + "\n</div>"


def small_sizes():
    def strip(size, bg, label):
        faces = "".join(clean(portrait_svg(p, "happy", size, label=p.name)) for p in CAST)
        return (f'<div style="display: flex; align-items: center; gap: {max(8, size // 5)}px; padding: 16px 22px; border-radius: 22px; background: {bg}">'
                f'<span style="width: 70px; font-size: 15px; font-weight: 800; color: {"#E3F1F3" if bg == TEAL else MUTED}">{label}</span>{faces}</div>')
    pip, finn = CAST[5], CAST[0]
    bubble = lambda p, text, side: (
        f'<div style="display: flex; align-items: flex-end; gap: 10px; {"flex-direction: row-reverse" if side == "right" else ""}">'
        f'{clean(portrait_svg(p, "happy" if side == "left" else "curious", 56, label=p.name))}'
        f'<div style="padding: 12px 16px; border-radius: 18px; background: #FFFDF7; box-shadow: 0 3px 0 rgba(43,33,24,0.1); max-width: 300px">'
        f'<span style="display: block; {FONT_HEAD}; font-size: 15px; font-weight: 600; color: {TEAL}">{p.name}</span>'
        f'<span style="font-size: 17px; font-weight: 800; line-height: 1.35">{text}</span></div></div>')
    demo = (f'<div style="{CARD}; padding: 22px 24px; background: #F3EAD2; display: flex; flex-direction: column; gap: 14px; width: 560px">'
            f'<span style="{KICK}">In a story</span>'
            + bubble(finn, "I have a fish, but I want bread.", "left")
            + bubble(pip, "Why not just swap?", "right") + '</div>')
    return (f'<div style="display: flex; gap: 24px; align-items: stretch">\n<div style="flex: 1; display: flex; flex-direction: column; gap: 12px">\n'
            f'{strip(96, "#FFFDF7", "96 px")}\n{strip(64, TEAL, "64 px on teal")}\n{strip(40, "#FFFDF7", "40 px")}\n{strip(32, "#FFFDF7", "32 px")}\n</div>\n{demo}\n</div>')


def objects_grid():
    cells = []
    for oid, name, (w, h), _, gone, note in OBJECTS:
        big = min(220, w * 2.4)
        g = (f'<div style="display: flex; flex-direction: column; align-items: center; gap: 6px">{object_svg(oid, round(big * 0.6), gone=True)}'
             f'<span style="font-size: 13px; font-weight: 800; color: {MUTED}">gone</span></div>') if gone else ""
        cells.append(f'''<div style="{CARD}; padding: 22px 22px 18px; display: flex; flex-direction: column; gap: 12px">
<div style="height: 230px; display: flex; align-items: center; justify-content: center; gap: 26px; border-radius: 18px; background: #F7F1E2">
{object_svg(oid, round(big), label=name)}{g}
</div>
<span style="{FONT_HEAD}; font-size: 24px; font-weight: 600">{name}</span>
<span style="font-size: 16px; font-weight: 700; line-height: 1.4; color: #5B4C3C">{note}</span>
</div>''')
    return '<div style="display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px">\n' + "\n".join(cells) + "\n</div>"


def arrow(d, w=80, color=MUTED):
    return (f'<svg width="{w}" height="40" viewBox="0 0 80 40" aria-hidden="true">'
            f'<path d="{d}" stroke="{color}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>')


def story_uses():
    sparkle = "".join(f'<path d="M {60 + dx} {60 + dy} l {sx} {sy}" stroke="{TEAL}" stroke-width="4" stroke-linecap="round"/>'
                      for dx, dy, sx, sy in [(-42, -30, -10, -8), (40, -30, 10, -8), (-46, 6, -12, 0), (44, 6, 12, 0)])
    appear = (f'<div style="display: flex; align-items: center; gap: 18px">'
              f'<div style="opacity: 0.35; transform: scale(0.6)">{object_svg("coin", 96)}</div>{arrow("M 8 20 H 70 M 58 9 L 70 20 L 58 31")}'
              f'<div style="position: relative; width: 120px; height: 120px; display: flex; align-items: center; justify-content: center">'
              f'<svg width="120" height="120" viewBox="0 0 120 120" style="position: absolute; inset: 0" aria-hidden="true">{sparkle}</svg>'
              f'{object_svg("coin", 96)}</div></div>')
    finn, bea = CAST[0], CAST[1]
    swap = (f'<div style="position: relative; display: flex; align-items: flex-end; gap: 0">'
            f'{clean(figure_svg(finn, "curious", 150))}'
            f'<div style="display: flex; flex-direction: column; align-items: center; gap: 2px; margin: 0 -10px 70px">'
            f'{object_svg("fish", 92)}{arrow("M 8 14 Q 40 0 72 14 M 62 6 L 72 14 L 61 20", 100, TEAL)}'
            f'{arrow("M 72 26 Q 40 40 8 26 M 18 34 L 8 26 L 19 20", 100, "#C24E2E")}{object_svg("bread", 92)}</div>'
            f'{clean(figure_svg(bea, "happy", 150))}</div>')
    fewer = ('<div style="display: flex; flex-direction: column; gap: 10px">'
             '<div style="display: flex; gap: 8px">' + "".join(object_svg("bread", 84) for _ in range(5)) + '</div>'
             '<div style="display: flex; gap: 8px">' + "".join(object_svg("bread", 84) for _ in range(2)) + "".join(object_svg("bread", 84, gone=True) for _ in range(3)) + '</div>'
             f'<span style="font-size: 16px; font-weight: 800; color: {MUTED}">5 loaves, then 2 left. The missing ones stay as dashed outlines, so children can count what changed.</span></div>')
    card = lambda t, body, note: (f'<div style="{CARD}; padding: 24px 26px; display: flex; flex-direction: column; gap: 14px">'
                                  f'<span style="{FONT_HEAD}; font-size: 26px; font-weight: 600">{t}</span>'
                                  f'<div style="flex: 1; display: flex; align-items: center; justify-content: center">{body}</div>'
                                  f'<span style="font-size: 16px; font-weight: 700; line-height: 1.4; color: #5B4C3C">{note}</span></div>')
    return ('<div style="display: grid; grid-template-columns: 1fr 1.25fr 1.25fr; gap: 20px">'
            + card("Appearing", appear, "Each object is its own file, so it can pop in on its own: scale 0.6 to 1 with a small overshoot and four short sparkle ticks.")
            + card("Exchanged", swap, "Objects travel between people along a curved arrow, each arrow in its own color.")
            + card("Becoming fewer", fewer, "Every object that can run out has a matching dashed gone state.")
            + '</div>')


def coins_vs_shells():
    cell = "width: 130px; display: flex; justify-content: center"
    row = lambda size: (f'<div style="display: flex; align-items: center; gap: 10px"><span style="{cell}">{object_svg("coin", size)}</span>'
                        f'<span style="{cell}">{shell(size)}</span><span style="font-size: 15px; font-weight: 800; color: {MUTED}">{size} px</span></div>')
    head = (f'<div style="display: flex; gap: 10px; font-size: 16px; font-weight: 800; color: {MUTED}"><span style="{cell}">Coin (story)</span>'
            f'<span style="{cell}">Shell (reward)</span></div>')
    return f'''<div style="{CARD}; padding: 28px 30px; display: grid; grid-template-columns: 1fr 1fr; gap: 30px; align-items: center">
<div style="display: flex; flex-direction: column; gap: 14px">
{head}{row(96)}{row(48)}{row(24)}
</div>
<div style="display: flex; flex-direction: column; gap: 14px">
<div style="display: flex; gap: 14px; align-items: flex-start">{object_svg("coin", 44)}<p style="{P}"><b style="color: {INK}">Coins are money inside the stories.</b> Round, thick and shaded, stamped with the ripple, no outline. People hold them, pay with them and save them.</p></div>
<div style="display: flex; gap: 14px; align-items: flex-start">{shell(44)}<p style="{P}"><b style="color: {INK}">Shells are the child's rewards.</b> A flat fan with an ink outline, only in the app around the story (shell pill, reward slots, stone cards), never inside a story picture.</p></div>
<p style="{P}">Different shape, edge and place, so the two never get mixed up, even in black and white.</p>
</div>
</div>'''


def rig():
    finn = CAST[0]
    labels = [("head", "Head. Turns around the neck."), ("hair-front, hair-back", "Hair and hats, in front of and behind the head."),
              ("expr-happy, expr-curious, expr-worried, expr-excited", "One layer per expression. Show one, hide the rest."),
              ("arm-left, arm-right", "Swing from the shoulder (data-pivot), for waving, pointing and holding."),
              ("body, legs, shadow", "Stay put; move the whole figure to walk it into a scene.")]
    items = "".join(f'<li style="display: flex; flex-direction: column; gap: 2px"><code style="font-size: 16px; font-weight: 700; color: {TEAL}">{a}</code>'
                    f'<span style="font-size: 17px; font-weight: 700; color: #5B4C3C">{b}</span></li>' for a, b in labels)
    skins = sorted({(p.skin, p.skin_dark) for p in CAST}, key=lambda c: c[0], reverse=True)
    sw = "".join(f'<span style="display: flex; flex-direction: column; border-radius: 12px; overflow: hidden; width: 54px"><span style="height: 40px; background: {a}"></span>'
                 f'<span style="height: 14px; background: {b}"></span></span>' for a, b in skins)
    hairs = "".join(f'<span title="{p.name}" style="width: 30px; height: 30px; border-radius: 50%; background: {p.hair}; box-shadow: inset 0 0 0 2px rgba(43,33,24,0.12)"></span>' for p in CAST)
    return f'''<div style="display: grid; grid-template-columns: 1.1fr 1fr; gap: 20px">
<div style="{CARD}; padding: 26px 30px; display: flex; gap: 30px; align-items: center">
<div style="flex-shrink: 0; border-radius: 22px; background: #F7F1E2; padding: 10px">{clean(figure_svg(finn, "excited", 230))}</div>
<div style="display: flex; flex-direction: column; gap: 12px">
<span style="{FONT_HEAD}; font-size: 26px; font-weight: 600">Every person is one layered file</span>
<ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 12px">{items}</ul>
</div>
</div>
<div style="{CARD}; padding: 26px 30px; display: flex; flex-direction: column; gap: 18px">
<span style="{FONT_HEAD}; font-size: 26px; font-weight: 600">Shared ingredients</span>
<div style="display: flex; flex-direction: column; gap: 8px"><span style="font-size: 16px; font-weight: 800; color: {MUTED}">Skin tones, fair to warm medium, with the shade for noses, ears and necks</span><div style="display: flex; gap: 8px; flex-wrap: wrap">{sw}</div></div>
<div style="display: flex; flex-direction: column; gap: 8px"><span style="font-size: 16px; font-weight: 800; color: {MUTED}">Hair</span><div style="display: flex; gap: 8px">{hairs}</div></div>
<ul style="margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 6px; font-size: 17px; font-weight: 700; line-height: 1.4">
<li>Same flat shapes, soft highlights and no outlines as the map. Faces get real eyes (whites, coloured irises, two highlights), tapered brows, a small nose line and tinted lips.</li>
<li>Clothes come from the app palette (teal, coral, sun, leaf, plum); faces use one ink and one blush.</li>
<li>A signature shape for each person: yellow beanie, bun with a scarf, silver hair and glasses, flat cap, bow tie, pigtail puffs, ponytail and band, wavy quiff, curls and headphones, long braid, blonde bob and red glasses.</li>
</ul>
</div>
</div>'''


def build_sheet():
    body = f'''<div style="width: {W}px; height: {H}px; box-sizing: border-box; padding: 72px 80px; display: flex; flex-direction: column; gap: 64px; background: #F3EAD2; {FONT_BODY}; color: {INK}">
<header style="display: flex; align-items: flex-end; justify-content: space-between; gap: 60px">
<div style="display: flex; flex-direction: column; gap: 8px">
<span style="{KICK}">Ripples illustration set · sheet 1 for review</span>
<h1 style="margin: 0; {FONT_HEAD}; font-size: 76px; font-weight: 700; line-height: 1">The people and things of Ripple Town</h1>
</div>
<div style="display: flex; align-items: center; gap: 16px; max-width: 760px">
{otto_avatar(76, label="Otto")}
<p style="{P}; font-size: 20px">Otto stays the only otter and the guide. The townsfolk are people with human faces and proportions, drawn with the map's shapes and colours so they belong in the same world.</p>
</div>
</header>
{section("Cast", "Eleven neighbours", "Friendly, good-looking neighbours with different heights, builds, ages, hair and clothes, so the town reads as a community even as silhouettes. Jobs are only hinted at; everyone can turn up in any lesson.", lineup())}
{section("Expressions", "Four faces everyone shares", "Happy, curious, worried and excited, readable at a glance and gentle enough for serious lessons.", expressions())}
{section("Small sizes", "Still recognisable as a portrait", "Each portrait keeps the person's signature shape and colour background, down to 32 px.", small_sizes())}
{section("Objects", "First story objects", "Separate files, each with its own shadow, so a scene can place, move and count them one by one.", objects_grid())}
{section("Objects in stories", "Appear, swap, run out", "", story_uses())}
{section("Money and rewards", "Coins and shells never look alike", "", coins_vs_shells())}
{section("Files", "Built for scenes and animation", "", rig())}
</div>'''
    return page("Ripples: people and things, sheet 1", body, SCRIPT, size_props(W, H, accent=False))


BUILDERS = {"PeopleSheet.dc.html": build_sheet}
