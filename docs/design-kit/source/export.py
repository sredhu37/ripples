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

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, PROJECT = ROOT / "source", ROOT / "design"
DIST = ROOT / "dist"
KIT = DIST / "ripples-design-kit"
DEVICES = [  # folder, label, viewport, (map, lesson, celebration) stems
    ("phone", "Phone (390 x 844)", (390, 844), ("MapPhone", "LessonPhone", "CelebrationPhone")),
    ("tablet-portrait", "Tablet portrait (834 x 1194)", (834, 1194),
     ("MapTabletPortrait", "LessonTabletPortrait", "CelebrationTabletPortrait")),
    ("tablet-landscape", "Tablet landscape (1194 x 834)", (1194, 834), ("Main", "Lesson", "Celebration")),
    ("desktop", "Desktop (1440 x 900)", (1440, 900), ("MapDesktop", "LessonDesktop", "CelebrationDesktop")),
]
SCREENS = [stem for *_, stems in DEVICES for stem in stems] + ["OttoSheet"]
GROUP_SCREENS = [name.replace(".dc.html", "") for name in worlds.builders()]
FONTS = {
    "Fredoka-latin.woff2": ("https://fonts.gstatic.com/s/fredoka/v17/X7n64b87HvSqjb_WIi2yDCRwoQ_k7367_DWu89U.woff2", "Fredoka", "300 700"),
    "Nunito-latin.woff2": ("https://fonts.gstatic.com/s/nunito/v32/XRXV3I6Li01BKofINeaB.woff2", "Nunito", "200 1000"),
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
    for name, (url, family, weight) in FONTS.items():
        dest = KIT / "fonts" / name
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        dest.write_bytes(urllib.request.urlopen(req).read())
        css.append(f"@font-face{{font-family:'{family}';font-style:normal;font-weight:{weight};"
                   f"font-display:swap;src:url('{name}') format('woff2')}}")
    write(KIT / "fonts" / "fonts.css", "\n".join(css) + "\n")


def build_prototype():
    out = KIT / "prototype"
    shutil.copy(SRC / "dc-mini.js", out / "dc-mini.js")
    for s in SCREENS + GROUP_SCREENS:
        html = (PROJECT / f"{s}.dc.html").read_text()
        html = html.replace('<script src="./support.js"></script>', '<script src="./dc-mini.js"></script>')
        html = html.replace(parts.FONTS_LINK, '<link rel="stylesheet" href="../fonts/fonts.css">')
        write(out / f"{s}.html", html)
    names = ["River trail map", "Lesson (lesson 4)", "Lesson complete"]
    links = "\n".join(
        f'<h2>{label}</h2><ul>' + "".join(f'<li><a href="{stem}.html">{n}</a></li>' for stem, n in zip(stems, names)) + '</ul>'
        for _, label, _, stems in DEVICES) + '<h2>Character</h2><ul><li><a href="OttoSheet.html">Otto character sheet</a></li></ul>'
    links += '<h2>Group maps</h2><ul>' + "".join(
        f'<li>Group {g.NUMBER}: {g.TITLE}: <a href="{worlds.board_name(g)[:-8]}.html">landscape</a>, '
        f'<a href="{worlds.board_name(g, True)[:-8]}.html">phone</a></li>' for g, *_ in worlds.GROUPS) + '</ul>'
    write(out / "index.html", f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Ripples prototype</title>
<link rel="stylesheet" href="../fonts/fonts.css">
<style>body{{margin:0;padding:48px;background:#F3EAD2;color:#2B2118;font-family:Nunito,sans-serif;font-size:20px}}
h1{{font-family:Fredoka,sans-serif;font-size:44px;margin:0 0 8px}}h2{{font-family:Fredoka,sans-serif;font-size:26px;margin:28px 0 4px}}
a{{color:#1F6B7A;font-weight:800}}li{{margin:8px 0}}</style>
</head><body><h1>Ripples prototype</h1>
<p>Flow on every device: map, tap stone 4, Let's go, answer, Next, lesson complete, back to the trail.</p>
<p><a id="auto" href="Main.html">Open the layout for this screen size</a></p>
{links}
<script>
var w = window.innerWidth;
document.getElementById('auto').href = w < 600 ? 'MapPhone.html' : w < 1024 ? 'MapTabletPortrait.html' : w < 1280 ? 'Main.html' : 'MapDesktop.html';
</script>
</body></html>
''')


def build_assets():
    a = KIT / "assets"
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
        },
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
        "size": {"touchMin": 44, "buttonHeight": 64, "buttonHeightPhone": 56, "pillHeight": 56, "pillHeightPhone": 48,
                 "choiceHeight": 116, "stone": 64, "stoneCurrent": 84, "stonePhone": 56, "stoneCurrentPhone": 68},
        "breakpoint": {"phone": "0-599", "tabletPortrait": "600-1023", "tabletLandscape": "1024-1279", "desktop": "1280+"},
        "motion": {"stonePulse": "2.4s ease-out infinite, scale 1 to 1.7, fade out",
                   "confetti": "3s ease-in-out infinite, drift 6px x 14px",
                   "reducedMotion": "disable both animations"},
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


def render_screens():
    proto = (KIT / "prototype").as_uri()
    shots = KIT / "screens"
    shots.mkdir(parents=True, exist_ok=True)
    plan = []
    for folder, _, size, (m, l, c) in DEVICES:
        plan += [(f"{folder}/01-map.png", m, None, size),
                 (f"{folder}/02-map-locked-stone.png", m, 'button[aria-label^="Lesson 5"]', size),
                 (f"{folder}/03-lesson-question.png", l, None, size),
                 (f"{folder}/04-lesson-wrong-answer.png", l, 'button:has-text("It goes down")', size),
                 (f"{folder}/05-lesson-right-answer.png", l, 'button:has-text("It goes up")', size),
                 (f"{folder}/06-lesson-complete.png", c, None, size)]
    plan.append(("otto-character-sheet.png", "OttoSheet", None, (1440, SHEET_H)))
    for g, *_ in worlds.GROUPS:
        tag = f"group-{g.NUMBER}-{g.ID}"
        plan += [(f"maps/{tag}-landscape.png", worlds.board_name(g)[:-8], None, (1194, 834)),
                 (f"maps/{tag}-phone.png", worlds.board_name(g, True)[:-8], None, (390, 844))]
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for name, screen, click, (w, h) in plan:
            page = browser.new_page(viewport={"width": w, "height": h}, device_scale_factor=2)
            page.goto(f"{proto}/{screen}.html")
            page.evaluate("document.fonts.ready")
            if click:
                page.click(click)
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
    for f in ["parts.py", "components.py", "screens.py", "responsive.py", "scenery.py", "scenery_story.py", "world_screens.py", "worlds.py",
              "world_markets.py", "world_money.py", "world_business.py", "world_government.py", "world_history.py", "world_technology.py", "export.py", "dc-mini.js", "KIT_README.md"]:
        shutil.copy(SRC / f, KIT / "source" / f)
    if (SRC / "KIT_README.md").exists():
        shutil.copy(SRC / "KIT_README.md", KIT / "README.md")
    zip_path = shutil.make_archive(str(DIST / "ripples-design-kit"), "zip", DIST, "ripples-design-kit")
    print("kit:", KIT, "\nzip:", zip_path)
