"""Builds the Ripples design kit: design source, offline prototype, assets, renders, tokens, content.

Run after screens.py:  python3 source/export.py
Output: dist/ripples-design-kit/ and ripples/dist/ripples-design-kit.zip
Needs: rsvg-convert, Python playwright with Chromium, network for the two font files.
"""
import json
import pathlib
import shutil
import subprocess
import urllib.request

from playwright.sync_api import sync_playwright

import parts
from parts import LESSONS, POSE_INFO, STROKE_ICONS
from screens import SHEET_H
import worlds
from lesson_content import LESSON, MEANWHILE
from screens import ROWS, TITLES, artboard

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, PROJECT = ROOT / "source", ROOT / "design"
DIST = ROOT / "dist"
KIT = DIST / "ripples-design-kit"
DEVICES = [  # folder, label, viewport, artboard suffix
    ("phone", "Phone (390 x 844)", (390, 844), "Phone"),
    ("tablet-portrait", "Tablet portrait (834 x 1194)", (834, 1194), "TabletPortrait"),
    ("tablet-landscape", "Tablet landscape (1194 x 834)", (1194, 834), ""),
    ("desktop", "Desktop (1440 x 900)", (1440, 900), "Desktop"),
]
SCREENS = [artboard(base, sfx)[:-8] for *_, sfx in DEVICES for _, bases in ROWS for base in bases] + ["OttoSheet"]
GROUP_SCREENS = [name.replace(".dc.html", "") for name in worlds.builders()]
RENDERS = [  # file name, artboard base, clicks; numbered in the order the screens were added to the kit
    ("01-map", "Map", []),
    ("02-map-locked-stone", "Map", ['button[aria-label^="Lesson 5:"]']),
    ("03-lesson-question", "Lesson", []),
    ("04-lesson-wrong-answer", "Lesson", ['button:has-text("It goes down")']),
    ("05-lesson-right-answer", "Lesson", ['button:has-text("It goes up")']),
    ("06-lesson-complete", "Celebration", []),
    ("07-map-done-stone", "Map", ['button[aria-label^="Lesson 2:"]']),
    ("08-map-settings", "MapSettings", []),
    ("09-map-badges", "MapBadges", []),
    ("10-map-badges-empty", "MapBadgesEmpty", []),
    ("11-story-early-beat", "Story", []),
    ("12-story-late-beat", "StoryLate", []),
    ("13-toy-not-tried", "Toy", []),
    ("14-toy-tried", "ToyTried", []),
    ("15-question-2", "Lesson", ['button:has-text("It goes up")', 'button:has-text("Next")']),
    ("16-question-3-waiting", "Question3", []),
    ("17-question-3-hint", "Question3Hint", []),
    ("18-question-3-right", "Question3Right", []),
    ("19-in-real-life", "RealLife", []),
    ("20-meanwhile", "Meanwhile", []),
    ("21-meanwhile-empty", "MeanwhileEmpty", []),
    ("22-ask-dad", "AskDad", []),
    ("23-lesson-settings", "LessonSettings", []),
    ("24-lesson-complete-replay-new-best", "CelebrationBest", []),
    ("25-lesson-complete-replay", "CelebrationAgain", []),
    ("26-lesson-complete-map-end", "CelebrationMapEnd", []),
    ("27-parent-facts", "ParentFacts", []),
    ("28-first-kid-empty", "FirstKid", []),
    ("29-first-kid-filled", "FirstKidFilled", []),
    ("30-first-kid-error", "FirstKidError", []),
    ("31-picker-one-kid", "Picker1", []),
    ("32-picker-three-kids", "Picker3", []),
    ("33-family-add-kid", "ProfileAdd", []),
    ("34-family-edit-kid", "ProfileEdit", []),
]
LATIN = ("U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, "
         "U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD")
LATIN_EXT = ("U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, "
             "U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF")
FONTS = {  # latin-ext carries the Polish letters (ą ę ł ś ż ź ć ń) and German umlauts beyond Latin-1
    "Fredoka-latin.woff2": ("https://fonts.gstatic.com/s/fredoka/v17/X7n64b87HvSqjb_WIi2yDCRwoQ_k7367_DWu89U.woff2", "Fredoka", "300 700", "latin"),
    "Fredoka-latin-ext.woff2": ("https://fonts.gstatic.com/s/fredoka/v17/X7n64b87HvSqjb_WIi2yDCRwoQ_k7367_DWg89XyHw.woff2", "Fredoka", "300 700", "ext"),
    "Nunito-latin.woff2": ("https://fonts.gstatic.com/s/nunito/v32/XRXV3I6Li01BKofINeaB.woff2", "Nunito", "200 1000", "latin"),
    "Nunito-latin-ext.woff2": ("https://fonts.gstatic.com/s/nunito/v32/XRXV3I6Li01BKofIO-aBXso.woff2", "Nunito", "200 1000", "ext"),
}


def standalone(svg):
    return svg.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ', 1)


def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text)


def png(svg_path, out, width):
    out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["rsvg-convert", "-w", str(width), "-o", str(out), str(svg_path)], check=True)


def build_design():
    for f in ["canvas.json"] + [f"{s}.dc.html" for s in SCREENS + GROUP_SCREENS]:
        shutil.copy(PROJECT / f, KIT / "design" / f)


def build_fonts():
    css = []
    for name, (url, family, weight, subset) in FONTS.items():
        dest = KIT / "fonts" / name
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        dest.write_bytes(urllib.request.urlopen(req).read())
        css.append(f"@font-face{{font-family:'{family}';font-style:normal;font-weight:{weight};"
                   f"font-display:swap;src:url('{name}') format('woff2');unicode-range:{LATIN if subset == 'latin' else LATIN_EXT}}}")
    write(KIT / "fonts" / "fonts.css", "\n".join(css) + "\n")


def build_prototype():
    out = KIT / "prototype"
    shutil.copy(SRC / "dc-mini.js", out / "dc-mini.js")
    for s in SCREENS + GROUP_SCREENS:
        html = (PROJECT / f"{s}.dc.html").read_text()
        html = html.replace('<script src="./support.js"></script>', '<script src="./dc-mini.js"></script>')
        html = html.replace(parts.FONTS_LINK, '<link rel="stylesheet" href="../fonts/fonts.css">')
        write(out / f"{s}.html", html)
    links = ""
    for _, label, _, sfx in DEVICES:
        links += f"<h2>{label}</h2>"
        for row_title, bases in ROWS:
            links += f"<h3>{row_title}</h3><ul>" + "".join(
                f'<li><a href="{artboard(b, sfx)[:-8]}.html">{TITLES[b]}</a></li>' for b in bases) + "</ul>"
    links += '<h2>Character</h2><ul><li><a href="OttoSheet.html">Otto character sheet</a></li></ul>'
    links += '<h2>Group maps</h2><ul>' + "".join(
        f'<li>Group {g.NUMBER}: {g.TITLE}: <a href="{worlds.board_name(g)[:-8]}.html">landscape</a>, '
        f'<a href="{worlds.board_name(g, True)[:-8]}.html">phone</a></li>' for g, *_ in worlds.GROUPS) + '</ul>'
    write(out / "index.html", f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Ripples prototype</title>
<link rel="stylesheet" href="../fonts/fonts.css">
<style>body{{margin:0;padding:48px;background:#F3EAD2;color:#2B2118;font-family:Nunito,sans-serif;font-size:20px}}
h1{{font-family:Fredoka,sans-serif;font-size:44px;margin:0 0 8px}}h2{{font-family:Fredoka,sans-serif;font-size:30px;margin:36px 0 4px}}h3{{font-family:Fredoka,sans-serif;font-size:22px;margin:18px 0 4px}}
a{{color:#1F6B7A;font-weight:800}}li{{margin:8px 0}}</style>
</head><body><h1>Ripples prototype</h1>
<p>Flow on every device: map, Let's go, Story (Next through 7 beats), Toy, Questions 1 to 3, In real life, Ask Dad, Finish, Lesson complete. The gear opens Settings; on the map the medal opens My badges.</p>
<p><a id="auto" href="Main.html">Open the layout for this screen size</a></p>
{links}
<script>
var w = window.innerWidth;
document.getElementById('auto').href = w < 600 ? 'MapPhone.html' : w < 1024 ? 'MapTabletPortrait.html' : w < 1280 ? 'Main.html' : 'MapDesktop.html';
</script>
</body></html>
''')


def build_assets():
    from illustrations_430 import build as build_illustrations

    a = KIT / "assets"
    build_illustrations(a / "illustrations")
    for pose, name, _ in POSE_INFO:
        p = a / "otto" / f"otto-{pose}.svg"
        write(p, standalone(parts.otto(pose, 160, label=f"Otto, {name.lower()}")))
        png(p, a / "otto" / "png" / f"otto-{pose}@1024.png", 1024)
    p = a / "otto" / "otto-avatar.svg"
    write(p, standalone(parts.otto_avatar(120, label="Otto")))
    png(p, a / "otto" / "png" / "otto-avatar@512.png", 512)

    for name in STROKE_ICONS:
        write(a / "icons" / f"{name}.svg", standalone(parts.icon(name)))
    for name, svg in [("shell", parts.shell()), ("apple", parts.apple()), ("apple-empty", parts.apple_gone()),
                      ("otter-buyer", parts.otter_buyer()), ("storm", parts.storm()), ("ripples-logo", parts.logo_mark())]:
        write(a / "icons" / f"{name}.svg", standalone(svg))

    p = a / "illustrations" / "map-background.svg"
    write(p, f'<svg xmlns="http://www.w3.org/2000/svg" width="1194" height="834" viewBox="0 0 1194 834">\n'
             f'{parts.map_illustration()}\n</svg>\n')
    png(p, a / "illustrations" / "map-background@2x.png", 2388)
    pw, ph = parts.PORTRAIT_SIZE
    p = a / "illustrations" / "map-background-portrait.svg"
    write(p, f'<svg xmlns="http://www.w3.org/2000/svg" width="{pw}" height="{ph}" viewBox="0 0 {pw} {ph}">\n'
             f'{parts.portrait_map_illustration()}\n</svg>\n')
    png(p, a / "illustrations" / "map-background-portrait@3x.png", pw * 3)
    for g, *_ in worlds.GROUPS:
        p = a / "illustrations" / f"map-{g.ID}.svg"
        write(p, f'<svg xmlns="http://www.w3.org/2000/svg" width="1194" height="834" viewBox="0 0 1194 834">\n'
                 f'{g.landscape_illustration()}\n</svg>\n')
        png(p, a / "illustrations" / f"map-{g.ID}@2x.png", 2388)
        p = a / "illustrations" / f"map-{g.ID}-portrait.svg"
        write(p, f'<svg xmlns="http://www.w3.org/2000/svg" width="390" height="{g.PORTRAIT_H}" viewBox="0 0 390 {g.PORTRAIT_H}">\n'
                 f'{g.portrait_illustration()}\n</svg>\n')
        png(p, a / "illustrations" / f"map-{g.ID}-portrait@3x.png", 1170)


def build_data():
    tokens = {
        "color": {
            "ink": "#2B2118", "inkMuted": "#5B4C3C", "inkSubtle": "#6B5A48",
            "ground": "#F3EAD2", "surface": "#FFFDF7", "surfaceSunken": "#F7F1E2",
            "accent": "#C24E2E", "accentShadow": "#7E3119", "accentTint": "#FBE9E2",
            "teal": "#1F6B7A", "tealShadow": "#134650", "tealTint": "#E3F1F3",
            "sun": "#F2C14E", "sunShadow": "#C9962A", "sunTint": "#FBEFCB", "amber": "#E0A23B",
            "stoneLocked": "#DDD4C3", "stoneLockedShadow": "#B3A890",
            "river": "#7CC6D3", "riverLight": "#A3D9E2", "sea": "#3E93A6", "meadow": "#E4ECC6",
            "choiceBorder": "#E3D3AE", "choiceShadow": "#D6C49B", "disabled": "#E9E0CC",
            "hintBorder": "#B8860B", "hintShadow": "#D6B15A", "hintInk": "#7A4B00",
            "scrim": "rgba(43,33,24,0.48)", "parentsGround": "#F6F1E6", "parentsLine": "#E8E0CE",
        },
        "groupColor": {"money": "#F2C14E", "business": "#C24E2E", "markets": "#1F6B7A",
                       "government": "#6E4AA8", "history": "#9A5F2A", "technology": "#3F8A5C"},
        "font": {
            "heading": "Fredoka, 'Trebuchet MS', sans-serif",
            "body": "Nunito, 'Segoe UI', sans-serif",
        },
        "fontSize": {"display": 60, "title": 30, "heading": 26, "bodyLarge": 23, "body": 18, "label": 15},
        "fontWeight": {"headingRegular": 600, "headingBold": 700, "body": 700, "bodyStrong": 800},
        "radius": {"pill": 999, "card": 28, "button": 20, "choice": 26, "tag": 14,
                   "stone": "48% 52% 46% 54% / 55% 48% 52% 45%"},
        "shadow": {"raised": "0 4px 0 rgba(43,33,24,0.12)", "card": "0 6px 0 rgba(43,33,24,0.14)",
                   "pressable": "0 6px 0 <colorShadow>", "choice": "0 8px 0 <colorShadow>"},
        "size": {"touchMin": 44, "touchMinLesson": 48, "safeAreaBottomPhone": 34, "buttonHeight": 64, "buttonHeightPhone": 56, "pillHeight": 56, "pillHeightPhone": 48,
                 "choiceHeight": 116, "stone": 64, "stoneCurrent": 84, "stonePhone": 56, "stoneCurrentPhone": 68},
        "breakpoint": {"phone": "0-599", "tabletPortrait": "600-1023", "tabletLandscape": "1024-1279", "desktop": "1280+"},
        "motion": {"stonePulse": "2.4s ease-out infinite, scale 1 to 1.7, fade out",
                   "confetti": "3s ease-in-out infinite, drift 6px x 14px",
                   "storyPartIn": "0.45s cubic-bezier(.2,.9,.3,1.3), rise 10px and scale .92 to 1",
                   "priceTagSwing": "0.6s ease-out, rotate -7deg to 5deg to 0 from the string",
                   "storyRain": "0.9s linear infinite dash offset",
                   "sheetIn": "phone: 0.28s rise 40px with a small overshoot; panel: 0.24s scale .96 to 1",
                   "rewardShells": "0.45s pop per filled shell, 0.25s apart; +n chip 0.5s after 0.85s; medal 0.7s spin-in",
                   "reducedMotion": "disable every animation and transition"},
    }
    write(KIT / "tokens" / "tokens.json", json.dumps(tokens, indent=2) + "\n")

    def kebab(k):
        return "".join("-" + c.lower() if c.isupper() else c for c in k)
    css = [":root {"]
    css += [f"  --color-{kebab(k)}: {v};" for k, v in tokens["color"].items()]
    css += [f"  --font-{k}: {v};" for k, v in tokens["font"].items()]
    css += [f"  --text-{kebab(k)}: {v}px;" for k, v in tokens["fontSize"].items()]
    css += [f"  --radius-{k}: {v if isinstance(v, str) else str(v) + 'px'};" for k, v in tokens["radius"].items()]
    css += [f"  --shadow-raised: {tokens['shadow']['raised']};", f"  --shadow-card: {tokens['shadow']['card']};"]
    css += [f"  --size-{kebab(k)}: {v}px;" for k, v in tokens["size"].items()]
    css.append("}")
    write(KIT / "tokens" / "tokens.css", "\n".join(css) + "\n")

    lessons = [{"id": n, "title": t, "place": p, "status": s, "summary": b, "map": {"x": x, "y": y},
                "mapPortrait": {"x": px, "y": py}}
               for (n, t, p, s, x, y, b), (px, py) in zip(LESSONS, parts.STONES_P)]
    write(KIT / "content" / "lessons.json", json.dumps({
        "mapSize": {"width": 1194, "height": 834},
        "mapPortraitSize": {"width": parts.PORTRAIT_SIZE[0], "height": parts.PORTRAIT_SIZE[1]},
        "landmarks": [{"name": n, "labelAt": {"x": x, "y": y}} for n, x, y in parts.LANDMARK_LABELS],
        "landmarksPortrait": [{"name": n, "labelAt": {"x": x, "y": y}} for n, x, y in parts.LANDMARK_LABELS_P],
        "groups": worlds.content(),
        "lessons": lessons}, indent=2, ensure_ascii=False) + "\n")

    lesson4 = {
        "id": 4, "title": "Why do prices change?", "place": "Market Square", "steps": 5, "stepShown": 2,
        "story": {
            "title": "The apple stall",
            "before": {"label": "Before the storm", "apples": 10, "buyers": 4, "price": "2 shells each"},
            "after": {"label": "After the storm", "apples": 3, "applesLost": 7, "buyers": 10, "price": "? shells each"},
        },
        "question": "What happens to the price of one apple?",
        "otto": {
            "intro": {"pose": "point", "line": "Oh no! A storm blew through the orchard. Now the apple stall has only 3 apples, but 10 otters want one!"},
        },
        "choices": [
            {"id": "up", "label": "It goes up", "icon": "arrow-up", "correct": True, "note": "Yes, that is right!",
             "otto": {"pose": "cheer", "line": "You got it! When lots of otters want only a few apples, the seller can ask for more shells. That is how prices change."}},
            {"id": "down", "label": "It goes down", "icon": "arrow-down", "correct": False, "note": "Not quite, try again",
             "otto": {"pose": "encourage", "line": "Hmm, look again. 10 otters want an apple, but there are only 3. Would the seller make them cheaper?"}},
            {"id": "same", "label": "It stays the same", "icon": "equals", "correct": False, "note": "Not quite, try again",
             "otto": {"pose": "encourage", "line": "Good guess! But something changed: fewer apples, and more otters who want one. Try another answer."}},
        ],
        "completion": {
            "headline": "Lesson complete!", "subline": "You figured out why prices change.",
            "takeaway": "When lots of otters want something and there is only a little of it, the price goes up.",
            "takeawayChip": "Fewer apples, more buyers, higher price",
            "rewardShells": 3, "unlocks": 5,
        },
    }
    write(KIT / "content" / "lesson-04.json", json.dumps(lesson4, indent=2, ensure_ascii=False) + "\n")
    write(KIT / "content" / "lesson-markets-11.json",
          json.dumps(dict(LESSON, meanwhileExample=dict(MEANWHILE, entries={str(k): v for k, v in MEANWHILE["entries"].items()})),
                     indent=2, ensure_ascii=False) + "\n")


def render_screens():
    proto = (KIT / "prototype").as_uri()
    shots = KIT / "screens"
    shots.mkdir(parents=True, exist_ok=True)
    plan = []
    for folder, _, size, sfx in DEVICES:
        plan += [(f"{folder}/{name}.png", artboard(base, sfx)[:-8], clicks, size) for name, base, clicks in RENDERS]
    plan.append(("otto-character-sheet.png", "OttoSheet", [], (1440, SHEET_H)))
    for g, *_ in worlds.GROUPS:
        tag = f"group-{g.NUMBER}-{g.ID}"
        plan += [(f"maps/{tag}-landscape.png", worlds.board_name(g)[:-8], [], (1194, 834)),
                 (f"maps/{tag}-phone.png", worlds.board_name(g, True)[:-8], [], (390, 844))]
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for name, screen, clicks, (w, h) in plan:
            page = browser.new_page(viewport={"width": w, "height": h}, device_scale_factor=2)
            page.goto(f"{proto}/{screen}.html")
            page.evaluate("document.fonts.ready")
            for click in clicks or []:
                page.click(click)
                page.wait_for_timeout(60)
            page.wait_for_timeout(150)
            (shots / name).parent.mkdir(parents=True, exist_ok=True)
            page.screenshot(path=str(shots / name), animations="disabled")
            page.close()
        browser.close()


if __name__ == "__main__":
    if KIT.exists():
        shutil.rmtree(KIT)
    for d in ["design", "prototype", "fonts", "screens", "assets", "tokens", "content"]:
        (KIT / d).mkdir(parents=True)
    build_design()
    build_fonts()
    build_prototype()
    build_assets()
    build_data()
    render_screens()
    (KIT / "source").mkdir()
    for f in sorted(p.name for p in SRC.glob("*.py")) + ["dc-mini.js", "KIT_README.md"]:
        shutil.copy(SRC / f, KIT / "source" / f)
    if (SRC / "KIT_README.md").exists():
        shutil.copy(SRC / "KIT_README.md", KIT / "README.md")
    zip_path = shutil.make_archive(str(DIST / "ripples-design-kit"), "zip", DIST, "ripples-design-kit")
    print("kit:", KIT, "\nzip:", zip_path)
