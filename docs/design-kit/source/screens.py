"""Generates the Design canvas artboards (design/*.dc.html) and design/canvas.json.

Run: python3 source/screens.py   (writes into design/)
"""
import json
import pathlib

from parts import ACCENT, FONT_BODY, FONT_HEAD, FONTS_LINK, INK, POSE_INFO, icon, otto, otto_avatar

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

ROWS = [  # (row title, artboard base names); every row is drawn at all four breakpoints
    ("Map, sheets and parents", ["Map", "MapSettings", "MapBadges", "MapBadgesEmpty", "ParentFacts"]),
    ("Lesson flow, steps 1 to 5", ["Story", "StoryLate", "Toy", "ToyTried", "Lesson", "Question3", "Question3Hint",
                                   "Question3Right", "RealLife", "Meanwhile", "MeanwhileEmpty", "AskDad", "LessonSettings"]),
    ("Lesson complete", ["Celebration", "CelebrationBest", "CelebrationAgain", "CelebrationMapEnd"]),
    ("Profiles", ["FirstKid", "FirstKidFilled", "FirstKidError", "Picker1", "Picker3", "ProfileAdd", "ProfileEdit"]),
]
TITLES = {
    "Map": "Map", "MapSettings": "Map, Settings sheet", "MapBadges": "Map, My badges",
    "MapBadgesEmpty": "Map, My badges before the first badge", "ParentFacts": "Parents: lesson facts",
    "Story": "1 Story, early beat", "StoryLate": "1 Story, late beat", "Toy": "2 Toy, not tried yet (Ready disabled)",
    "ToyTried": "2 Toy, tried (Ready enabled)", "Lesson": "3 Questions 1 and 2 (choice)", "Question3": "3 Question 3, waiting",
    "Question3Hint": "3 Question 3, hint and retry", "Question3Right": "3 Question 3, right", "RealLife": "4 In real life",
    "Meanwhile": "4 Meanwhile (History lessons only), 3 entries", "MeanwhileEmpty": "4 Meanwhile, no entries for the year",
    "AskDad": "5 Ask Dad", "LessonSettings": "Lesson, Settings sheet",
    "Celebration": "Lesson complete, first time, 2 of 3", "CelebrationBest": "Lesson complete, replay raised 2 to 3",
    "CelebrationAgain": "Lesson complete, replay without a new best", "CelebrationMapEnd": "Lesson complete, last stone of a map",
    "FirstKid": "First kid, empty (Who is learning with Otto?)", "FirstKidFilled": "First kid, filled",
    "FirstKidError": "First kid, could not save", "Picker1": "Profile picker, one kid (Who is playing?)",
    "Picker3": "Profile picker, three kids", "ProfileAdd": "Family settings, add a kid",
    "ProfileEdit": "Family settings, edit a kid",
}
DEVICES = [  # page, breakpoint suffix, label, width, height, x gap
    ("phone", "Phone", "phone", 390, 844, 80),
    ("tablet", "", "tablet landscape", 1194, 834, 120),
    ("tablet", "TabletPortrait", "tablet portrait", 834, 1194, 120),
    ("desktop", "Desktop", "desktop", 1440, 900, 140),
]


def artboard(base, sfx):
    return ("Main" if base == "Map" and sfx == "" else base + sfx) + ".dc.html"


def canvas_layout():
    boards, notes, y_of = {}, {}, {}
    for page_id, sfx, label, w, h, gap in DEVICES:
        y = y_of.get(page_id, 0)
        for r, (row_title, bases) in enumerate(ROWS):
            notes[f"{page_id}{sfx}{r}"] = {"x": 0, "y": y - 260, "text": f"{label.capitalize()} ({w} × {h}): {row_title}",
                                           "kind": "title1", "maxW": len(bases) * (w + gap), "page": page_id}
            for i, base in enumerate(bases):
                boards[artboard(base, sfx)] = {"x": i * (w + gap), "y": y, "w": w, "h": h, "title": f"{TITLES[base]}, {label}",
                                               "page": page_id, "is_interactive": True, "radius": 24}
            y += h + 520
        y_of[page_id] = y
    return boards, notes


BOARDS, NOTES = canvas_layout()
BOARDS["OttoSheet.dc.html"] = {"x": 0, "y": 0, "w": 1440, "h": SHEET_H, "title": "Otto character sheet", "page": "otto"}

CANVAS = {
    "v": 3, "createdOnFiles": {"v": 1, "at": "2026-11-25T22:20:00Z"}, "title": "Ripples",
    "launch": {"view": "canvas", "page": "tablet"},
    "pages": PAGES,
    "boards": BOARDS,
    "order": list(BOARDS),
    "notes": NOTES,
    "designSystems": [],
}

BUILDERS = {"OttoSheet.dc.html": build_sheet}


def all_builders():
    import flow
    import flow_more
    import maps
    import profiles
    import worlds
    return dict(BUILDERS, **maps.builders(), **flow.builders(), **flow_more.builders(), **profiles.builders(),
                **worlds.builders())


if __name__ == "__main__":
    import worlds
    OUT.mkdir(parents=True, exist_ok=True)
    builders = all_builders()
    group_boards, group_notes = worlds.canvas_entries()
    CANVAS["boards"].update(group_boards)
    CANVAS["order"] = list(CANVAS["boards"])
    CANVAS["notes"].update(group_notes)
    missing = set(CANVAS["boards"]) ^ set(builders)
    assert not missing, missing
    for name, fn in builders.items():
        (OUT / name).write_text(fn())
    (OUT / "canvas.json").write_text(json.dumps(CANVAS, ensure_ascii=False))
    print("wrote", len(builders), "artboards and canvas.json to", OUT)
