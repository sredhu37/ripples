"""Generates the Design canvas artboards (design/*.dc.html) and design/canvas.json.

Run: python3 source/screens.py   (writes into design/)
"""
import json
import pathlib
import random

from components import (MAP_CSS, MAP_SCRIPT, PILL, choice_buttons, grownups_button,
                        landscape_stage, lesson_script, logo_pill, next_button, otto_line, otto_poses, progress_pill,
                        scaled_stage, shells_pill, speech_bubble, stone_card, storm_divider, story_panels)
from parts import ACCENT, FONT_BODY, FONT_HEAD, FONTS_LINK, INK, POSE_INFO, icon, otto, otto_avatar, shell

OUT = pathlib.Path(__file__).resolve().parent.parent / "design"
ACCENT_PROP = {"editor": "color", "default": ACCENT, "options": [ACCENT, "#1F6B7A", "#6E4AA8"]}


def page(title, body, script, props, extra_css=""):
    props_json = json.dumps(props, ensure_ascii=False).replace("'", "&#39;")
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
{FONTS_LINK}
<style>
body{{margin:0}}
a{{color:#1F6B7A}}a:hover{{color:#174F5A}}
{extra_css}
</style>
</helmet>
{body}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{props_json}'>
{script}
</script>
</body>
</html>
'''


def size_props(w, h, accent=True):
    p = {"accent": ACCENT_PROP} if accent else {}
    p["$preview"] = {"width": w, "height": h}
    return p


SIMPLE_SCRIPT = '''class Component extends DCLogic {
  renderVals() {
    return { accent: this.props.accent ?? '#C24E2E' };
  }
}'''


# ---------------------------------------------------------------- Map

def build_map():
    body = f'''<div style="position: relative; width: 1194px; height: 834px; overflow: hidden; background: #F3EAD2; {FONT_BODY}; color: {INK}">
{landscape_stage()}
<div style="position: absolute; left: 990px; top: 300px; width: 104px; height: 117px">
{otto("wave", 104, "{{accent}}", "Otto the otter waving")}
</div>
{speech_bubble("Next stop: the market! Something funny is happening to apple prices.", extra="position: absolute; left: 972px; top: 424px; width: 206px")}

<div style="position: absolute; left: 24px; top: 20px; right: 24px; display: flex; align-items: center; justify-content: space-between; gap: 16px">
{logo_pill()}
{progress_pill()}
<div style="display: flex; align-items: center; gap: 12px">
{shells_pill()}
{grownups_button()}
</div>
</div>

{stone_card("position: absolute; left: 24px; bottom: 24px; width: 430px").replace("LESSON_HREF", "Lesson.dc.html")}
</div>'''
    return page("Ripples: river trail map", body, MAP_SCRIPT, size_props(1194, 834), MAP_CSS)


# ---------------------------------------------------------------- Lesson

def build_lesson():
    before, after = story_panels()
    body = f'''<div style="width: 1194px; height: 834px; box-sizing: border-box; padding: 24px 32px; display: flex; flex-direction: column; gap: 20px; background: #F3EAD2; {FONT_BODY}; color: {INK}">

<header style="height: 64px; display: flex; align-items: center; justify-content: space-between; gap: 20px">
<div style="display: flex; align-items: center; gap: 20px">
{back_pill("Main.dc.html")}
{lesson_title()}
</div>
<div style="display: flex; align-items: center; gap: 20px">
{step_dots()}
{read_button()}
</div>
</header>

<div style="flex: 1; min-height: 0; display: flex; gap: 24px">
<div style="width: 372px; flex-shrink: 0; display: flex; flex-direction: column; align-items: center; justify-content: flex-end">
<div style="position: relative; align-self: stretch; padding: 22px 26px 24px; border-radius: 28px; {PILL}">
{otto_line()}
<div style="position: absolute; left: 172px; bottom: -11px; width: 24px; height: 24px; background: #FFFDF7; transform: rotate(45deg); box-shadow: 4px 4px 0 rgba(43,33,24,0.06)" aria-hidden="true"></div>
</div>
<div style="margin-top: 14px; width: 190px; height: 214px">
{otto_poses(190)}
</div>
</div>

<section aria-label="Story diagram: the apple stall" style="flex: 1; min-width: 0; box-sizing: border-box; padding: 26px 28px; border-radius: 32px; background: #FFFDF7; box-shadow: 0 6px 0 rgba(43,33,24,0.12); display: flex; flex-direction: column; justify-content: space-between; gap: 18px">
<h2 style="margin: 0; {FONT_HEAD}; font-size: 24px; font-weight: 600">The apple stall</h2>
<div style="display: grid; grid-template-columns: minmax(0, 1fr) 72px minmax(0, 1fr); gap: 16px; align-items: center">
{before}
{storm_divider()}
{after}
</div>
<p style="margin: 0; {FONT_HEAD}; font-size: 27px; font-weight: 600; text-align: center">What happens to the price of one apple?</p>
</section>
</div>

<div role="group" aria-label="Your answer" style="height: 124px; flex-shrink: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)) 200px; gap: 16px; padding-bottom: 8px">
{choice_buttons()}
{next_button("Celebration.dc.html", "")}
</div>
</div>'''
    return page("Ripples: lesson card", body, lesson_script(), size_props(1194, 834))


def back_pill(href, height=56, text_px=22, label="Map", icon_only=False):
    if icon_only:
        return (f'<a href="{href}" aria-label="Back to the map" style="display: flex; align-items: center; justify-content: center; '
                f'width: {height}px; height: {height}px; flex-shrink: 0; border-radius: 999px; {PILL}; color: {INK}">\n'
                f'{icon("arrow-left", 26, INK, 3)}\n</a>')
    return (f'<a href="{href}" style="display: flex; align-items: center; gap: 8px; height: {height}px; padding: 0 22px 0 16px; '
            f'border-radius: 999px; {PILL}; {FONT_HEAD}; font-size: {text_px}px; font-weight: 600; color: {INK}; text-decoration: none; flex-shrink: 0">\n'
            f'{icon("arrow-left", 26, INK, 3)}\n{label}\n</a>')


def lesson_title(kicker="Market Square · Lesson 4", kicker_px=15, title_px=30):
    return (f'<div style="display: flex; flex-direction: column; gap: 2px; min-width: 0">\n'
            f'<span style="font-size: {kicker_px}px; font-weight: 800; color: #1F6B7A">{kicker}</span>\n'
            f'<h1 style="margin: 0; {FONT_HEAD}; font-size: {title_px}px; font-weight: 600; line-height: 1.1">Why do prices change?</h1>\n</div>')


def step_dots(label_px=16, grow=False, show_label=True):
    outer = "width: 100%;" if grow else ""
    inner = "flex: 1;" if grow else ""
    lab = f'<span style="font-size: {label_px}px; font-weight: 800; color: #6B5A48; white-space: nowrap">Step 2 of 5</span>\n' if show_label else ""
    return (f'<div style="display: flex; align-items: center; gap: 10px; {outer}">\n{lab}'
            f'<div style="display: flex; align-items: center; gap: 6px; {inner}" aria-hidden="true">\n'
            f'<sc-for list="{{{{ dots }}}}" as="d" hint-placeholder-count="5"><span style="{{{{ d.style }}}}"></span></sc-for>\n'
            f'</div>\n</div>')


def read_button(height=56, icon_only=False):
    if icon_only:
        return (f'<button aria-label="Read Otto&#39;s words out loud" style="display: flex; align-items: center; justify-content: center; '
                f'width: {height}px; height: {height}px; flex-shrink: 0; border-radius: 999px; border: none; background: #1F6B7A; '
                f'box-shadow: 0 5px 0 #134650; cursor: pointer">\n{icon("speaker", 24, "#FFFFFF", 2.4)}\n</button>')
    return (f'<button aria-label="Read Otto&#39;s words out loud" style="display: flex; align-items: center; gap: 8px; height: {height}px; '
            f'padding: 0 22px 0 18px; border-radius: 999px; border: none; background: #1F6B7A; box-shadow: 0 5px 0 #134650; {FONT_BODY}; '
            f'font-size: 18px; font-weight: 800; color: #FFFFFF; cursor: pointer; white-space: nowrap; flex-shrink: 0">\n'
            f'{icon("speaker", 24, "#FFFFFF", 2.4)}\nRead to me\n</button>')


# ---------------------------------------------------------------- Celebration

def build_celebration():
    rnd = random.Random(7)
    colors = ["#F2C14E", "#F0A58A", "#9FD7E0", "#FFFDF7", "#E8735A"]
    pieces = []
    for i in range(34):
        x = rnd.randint(20, 1170)
        y = rnd.randint(16, 800)
        if 360 < x < 830 and 40 < y < 200:
            y += 180
        w, h = rnd.choice([(10, 16), (12, 12), (8, 18)])
        radius = "50%" if w == h else "3px"
        pieces.append(f'<span class="confetti" style="position: absolute; left: {x}px; top: {y}px; width: {w}px; height: {h}px; '
                      f'border-radius: {radius}; background: {colors[i % len(colors)]}; transform: rotate({rnd.randint(-50, 50)}deg); '
                      f'animation-delay: -{rnd.randint(0, 30) / 10}s"></span>')
    rings = "".join(f'<circle cx="597" cy="430" r="{r}" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="{o}"/>'
                    for r, o in [(150, 0.16), (230, 0.11), (310, 0.08), (390, 0.05)])
    card = "box-sizing: border-box; padding: 26px 28px; border-radius: 28px; background: #FFFDF7; box-shadow: 0 6px 0 rgba(0,0,0,0.18)"
    kicker = "font-size: 15px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: #1F6B7A"

    body = f'''<div style="position: relative; width: 1194px; height: 834px; overflow: hidden; background: #1F6B7A; {FONT_BODY}; color: {INK}">
<svg width="1194" height="834" viewBox="0 0 1194 834" style="position: absolute; left: 0; top: 0" aria-hidden="true">{rings}</svg>
<div aria-hidden="true">
{chr(10).join(pieces)}
</div>

<div style="position: absolute; left: 0; right: 0; top: 52px; display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center">
<h1 style="margin: 0; {FONT_HEAD}; font-size: 60px; font-weight: 700; color: #FFFFFF; line-height: 1.05">Lesson complete!</h1>
<p style="margin: 0; font-size: 24px; font-weight: 800; color: #E3F1F3">You figured out why prices change.</p>
</div>

<div style="position: absolute; left: 64px; right: 64px; top: 214px; display: grid; grid-template-columns: minmax(0, 1fr) 300px minmax(0, 1fr); gap: 32px; align-items: center">
<section aria-label="What you learned" style="{card}; display: flex; flex-direction: column; gap: 14px">
<span style="{kicker}">What you learned</span>
<p style="margin: 0; {FONT_HEAD}; font-size: 26px; font-weight: 600; line-height: 1.3; text-wrap: pretty">When lots of otters want something and there is only a little of it, the price goes up.</p>
<div style="align-self: flex-start; display: flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 14px; background: #FBEFCB; font-size: 17px; font-weight: 800">
{icon("arrow-up", 22, INK, 3)}
Fewer apples, more buyers, higher price
</div>
</section>

<div style="display: flex; flex-direction: column; align-items: center">
{otto("cheer", 280, "{{accent}}", "Otto cheering")}
<div style="width: 200px; height: 18px; margin-top: -10px; border-radius: 50%; background: rgba(0,0,0,0.16)" aria-hidden="true"></div>
</div>

<div style="display: flex; flex-direction: column; gap: 20px">
<section aria-label="Reward" style="{card}; display: flex; align-items: center; gap: 18px">
{shell(64)}
<div style="display: flex; flex-direction: column; gap: 2px">
<span style="{kicker}">You earned</span>
<span style="{FONT_HEAD}; font-size: 40px; font-weight: 700; line-height: 1.1">+3 shells</span>
</div>
</section>
<section aria-label="New stone unlocked" style="{card}; display: flex; align-items: center; gap: 18px">
<span style="width: 64px; height: 64px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; border-radius: 48% 52% 46% 54% / 55% 48% 52% 45%; background: #F2C14E; box-shadow: 0 6px 0 #C9962A; {FONT_HEAD}; font-size: 30px; font-weight: 700" aria-hidden="true">5</span>
<div style="display: flex; flex-direction: column; gap: 4px">
<span style="{kicker}">New stone unlocked</span>
<span style="{FONT_HEAD}; font-size: 23px; font-weight: 600; line-height: 1.15">Who pays for the bridge?</span>
<span style="display: flex; align-items: center; gap: 4px; font-size: 15px; font-weight: 800; color: #6B5A48">{icon("pin", 15, "#6B5A48")}Town Hall</span>
</div>
</section>
</div>
</div>

<div style="position: absolute; left: 0; right: 0; top: 680px; display: flex; justify-content: center; gap: 20px">
<a href="Lesson.dc.html" style="display: flex; align-items: center; justify-content: center; height: 72px; padding: 0 34px; border-radius: 24px; background: #FFFDF7; box-shadow: 0 7px 0 #134650; {FONT_HEAD}; font-size: 26px; font-weight: 600; color: {INK}; text-decoration: none">Play again</a>
<a href="Main.dc.html" style="display: flex; align-items: center; justify-content: center; gap: 12px; height: 72px; padding: 0 38px; border-radius: 24px; background: {{{{accent}}}}; box-shadow: 0 7px 0 #7E3119; {FONT_HEAD}; font-size: 26px; font-weight: 600; color: #FFFFFF; text-decoration: none">Back to the trail
{icon("arrow-right", 28, "#FFFFFF", 3)}
</a>
</div>
</div>'''
    css = ("@keyframes confetti-float{0%,100%{translate:0 0}50%{translate:6px 14px}}\n"
           ".confetti{animation:confetti-float 3s ease-in-out infinite}\n"
           "@media (prefers-reduced-motion: reduce){.confetti{animation:none}}")
    return page("Ripples: lesson complete", body, SIMPLE_SCRIPT, size_props(1194, 834), css)


# ---------------------------------------------------------------- Otto character sheet

SHEET_H = 1340
SWATCHES = [("Fur", "#8A5A3B"), ("Fur shade", "#7A4B2E"), ("Ear inner", "#5E3A24"), ("Muzzle and belly", "#EBCFA6"),
            ("Cheeks", "#E89A80"), ("Eyes and nose", "#2B2118"), ("Neckerchief", ACCENT)]


def build_sheet():
    cards = []
    for pose, name, use in POSE_INFO:
        cards.append((otto(pose, 170, "{{accent}}", f"Otto, {name.lower()} pose"), name, use))
    cards.append((otto_avatar(150, label="Otto avatar"), "Avatar", "Small sizes under 64 px: speech labels, progress, notifications."))
    card_html = "\n".join(
        f'''<div style="display: flex; flex-direction: column; gap: 6px; padding: 24px 28px; border-radius: 28px; background: #FFFDF7; box-shadow: 0 5px 0 rgba(43,33,24,0.1)">
<div style="height: 210px; display: flex; align-items: center; justify-content: center; border-radius: 20px; background: #F7F1E2">{svg}</div>
<h3 style="margin: 10px 0 0; {FONT_HEAD}; font-size: 26px; font-weight: 600">{name}</h3>
<p style="margin: 0; font-size: 17px; font-weight: 700; line-height: 1.4; color: #5B4C3C">{use}</p>
</div>''' for svg, name, use in cards)
    swatches = "\n".join(
        f'''<div style="display: flex; align-items: center; gap: 12px">
<span style="width: 48px; height: 48px; flex-shrink: 0; border-radius: 50%; background: {hex_}; box-shadow: inset 0 0 0 2px rgba(43,33,24,0.12)"></span>
<span style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 15px; font-weight: 800; line-height: 1.2">{name}</span>
<span style="font-size: 14px; font-weight: 700; color: #6B5A48">{hex_}</span></span>
</div>''' for name, hex_ in SWATCHES)
    rules = ["Always wears the neckerchief. It follows the app accent color.",
             "Never sad, angry or disappointed. Mistakes get the Encourage pose.",
             "Keep proportions: head as wide as the body, eyes on the head's midline.",
             "Below 64 px use the Avatar, never a shrunken full body."]
    rule_html = "\n".join(f'<li style="display: flex; gap: 10px; align-items: flex-start">{icon("check", 20, "#1F6B7A", 3)}<span>{r}</span></li>' for r in rules)

    body = f'''<div style="width: 1440px; height: SHEET_Hpx; box-sizing: border-box; padding: 64px; display: flex; flex-direction: column; gap: 36px; background: #F3EAD2; {FONT_BODY}; color: {INK}">
<header style="display: flex; align-items: flex-end; justify-content: space-between; gap: 48px">
<div style="display: flex; flex-direction: column; gap: 4px">
<span style="font-size: 16px; font-weight: 800; letter-spacing: 0.06em; text-transform: uppercase; color: #1F6B7A">Ripples character sheet</span>
<h1 style="margin: 0; {FONT_HEAD}; font-size: 72px; font-weight: 700; line-height: 1">Otto the river otter</h1>
</div>
<p style="margin: 0; max-width: 560px; font-size: 20px; font-weight: 700; line-height: 1.45; color: #5B4C3C">Curious, patient and a little goofy. Otto guides kids along the river, celebrates effort as much as right answers, and never makes anyone feel bad for a mistake.</p>
</header>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px">
{card_html}
</div>
<div style="display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 24px">
<section aria-label="Otto colors" style="display: flex; flex-direction: column; gap: 16px; padding: 24px 28px; border-radius: 28px; background: #FFFDF7">
<h2 style="margin: 0; {FONT_HEAD}; font-size: 24px; font-weight: 600">Colors</h2>
<div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px">
{swatches}
</div>
</section>
<section aria-label="Usage rules" style="display: flex; flex-direction: column; gap: 16px; padding: 24px 28px; border-radius: 28px; background: #FFFDF7">
<h2 style="margin: 0; {FONT_HEAD}; font-size: 24px; font-weight: 600">Rules</h2>
<ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 12px; font-size: 17px; font-weight: 700; line-height: 1.4">
{rule_html}
</ul>
</section>
</div>
</div>'''
    return page("Ripples: Otto character sheet", body, SIMPLE_SCRIPT, size_props(1440, SHEET_H)).replace("SHEET_H", str(SHEET_H))


# ---------------------------------------------------------------- index

PAGES = [{"id": "phone", "name": "Phone"}, {"id": "tablet", "name": "Tablet"},
         {"id": "desktop", "name": "Desktop"}, {"id": "otto", "name": "Otto"}, {"id": "maps", "name": "Group maps"}]


def _row(page, names, w, h, y, gap=80, interactive=True):
    out = {}
    for i, (name, title) in enumerate(names):
        entry = {"x": i * (w + gap), "y": y, "w": w, "h": h, "title": title, "page": page}
        if interactive:
            entry["is_interactive"] = True
        entry["radius"] = 24
        out[name] = entry
    return out


BOARDS = {}
BOARDS.update(_row("tablet", [("Main.dc.html", "Map, tablet landscape"), ("Lesson.dc.html", "Lesson, tablet landscape"),
                              ("Celebration.dc.html", "Lesson complete, tablet landscape")], 1194, 834, 0))
BOARDS.update(_row("tablet", [("MapTabletPortrait.dc.html", "Map, tablet portrait"), ("LessonTabletPortrait.dc.html", "Lesson, tablet portrait"),
                              ("CelebrationTabletPortrait.dc.html", "Lesson complete, tablet portrait")], 834, 1194, 1300))
BOARDS.update(_row("phone", [("MapPhone.dc.html", "Map, phone"), ("LessonPhone.dc.html", "Lesson, phone"),
                             ("CelebrationPhone.dc.html", "Lesson complete, phone")], 390, 844, 0))
BOARDS.update(_row("desktop", [("MapDesktop.dc.html", "Map, desktop"), ("LessonDesktop.dc.html", "Lesson, desktop"),
                               ("CelebrationDesktop.dc.html", "Lesson complete, desktop")], 1440, 900, 0))
BOARDS["OttoSheet.dc.html"] = {"x": 0, "y": 0, "w": 1440, "h": SHEET_H, "title": "Otto character sheet", "page": "otto"}

CANVAS = {
    "v": 3, "createdOnFiles": {"v": 1, "at": "2026-11-25T22:20:00Z"}, "title": "Ripples",
    "launch": {"view": "canvas", "page": "tablet"},
    "pages": PAGES,
    "boards": BOARDS,
    "order": list(BOARDS),
    "notes": {
        "heading": {"x": 0, "y": -300, "text": "Tablet landscape (1194 × 834)", "kind": "title1", "maxW": 3742, "page": "tablet"},
        "tabletPortrait": {"x": 0, "y": 1000, "text": "Tablet portrait (834 × 1194)", "kind": "title1", "maxW": 2662, "page": "tablet"},
        "phoneTitle": {"x": 0, "y": -300, "text": "Phone (390 × 844)", "kind": "title1", "maxW": 1330, "page": "phone"},
        "desktopTitle": {"x": 0, "y": -300, "text": "Desktop (1440 × 900)", "kind": "title1", "maxW": 4480, "page": "desktop"},
    },
    "designSystems": [],
}

BUILDERS = {"Main.dc.html": build_map, "Lesson.dc.html": build_lesson,
            "Celebration.dc.html": build_celebration, "OttoSheet.dc.html": build_sheet}

if __name__ == "__main__":
    import responsive
    import worlds
    OUT.mkdir(parents=True, exist_ok=True)
    builders = dict(BUILDERS, **responsive.BUILDERS, **worlds.builders())
    group_boards, group_notes = worlds.canvas_entries()
    CANVAS["boards"].update(group_boards)
    CANVAS["order"] = list(CANVAS["boards"])
    CANVAS["notes"].update(group_notes)
    for name, fn in builders.items():
        (OUT / name).write_text(fn())
    (OUT / "canvas.json").write_text(json.dumps(CANVAS, ensure_ascii=False))
    print("wrote", len(builders), "artboards and canvas.json to", OUT)
