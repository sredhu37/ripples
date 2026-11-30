"""Profile screens: first kid, profile picker, and the add and edit kid form in family settings.

Built from kit parts: cards, pills, buttons, Otto poses, tokens, and the people of Ripple Town (people.py) as
round portraits. Character names are never drawn as text: the child sees only the face.

Boards (each at the four breakpoints, see ui.BP):
  FirstKid, FirstKidFilled, FirstKidError   "Who is learning with Otto?"
  Picker1, Picker3                          "Who is playing?" with one kid and with three kids
  ProfileAdd, ProfileEdit                   the ProfileForm inside family settings (parent area, calmer style)
"""
from flow import FOCUS_CSS, M
from parts import FONT_BODY, FONT_HEAD, INK, icon, otto
from people import CAST
from screens import SIMPLE_SCRIPT, page, size_props
from ui import BP, MUTED, SAFE_BOTTOM, TEAL, board, disabled, primary, secondary
from components import PILL

SURFACE = "#FFFDF7"
CARD_SHADOW = "0 6px 0 rgba(43,33,24,0.12)"
HAIRLINE = "#E8E0CE"
PARENT_GROUND = "#F6F1E6"
MAX_KIDS = 6
PICS = len(CAST)
SKYE = 10    # Mira's picture, the sample kid "Skye"
FINN = 0     # the first picture, the default for a new kid
KIDS = [("Skye", 10), ("Bo", 4), ("Nova", 5)]  # nickname and picture index (cast order)

# Picture grid per breakpoint: columns, cell, gap, ring (surface, ink), tick badge. Child screens and parent area.
GRID = {
    "phone": dict(cols=4, cell=72, gap=12, ring=(3, 3), tick=24),
    "portrait": dict(cols=4, cell=104, gap=18, ring=(4, 4), tick=32),
    "landscape": dict(cols=6, cell=84, gap=14, ring=(4, 4), tick=28),
    "desktop": dict(cols=6, cell=96, gap=16, ring=(4, 4), tick=30),
}
PARENT_GRID = {
    "phone": dict(cols=4, cell=64, gap=10, ring=(3, 3), tick=22),
    "portrait": dict(cols=6, cell=88, gap=16, ring=(3, 3), tick=28),
    "landscape": dict(cols=6, cell=84, gap=14, ring=(3, 3), tick=28),
    "desktop": dict(cols=6, cell=96, gap=16, ring=(3, 3), tick=28),
}
# Form sizes per breakpoint: card padding, radius, field height, field font, label font, hint font, preview size
FORM = {
    "phone": dict(pad=16, radius=24, field=56, font=22, label=18, hint=14, prev=56, gap=14),
    "portrait": dict(pad=30, radius=32, field=68, font=26, label=21, hint=17, prev=88, gap=18),
    "landscape": dict(pad=28, radius=32, field=64, font=24, label=20, hint=16, prev=72, gap=16),
    "desktop": dict(pad=32, radius=32, field=68, font=26, label=21, hint=17, prev=80, gap=18),
}


def portrait(index, size="100%", expr="happy", label=None):
    """A round portrait of one person. `size` is a CSS length, so it fills the button that holds it."""
    svg = CAST[index]
    from people import portrait_svg
    out = portrait_svg(svg, expr, 100, label=label)
    return out.replace('width="100" height="100"', f'width="{size}" height="{size}"', 1)


def kicker(text, px):
    return (f'<span style="font-size: {px}px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; '
            f'color: {TEAL}">{text}</span>')


def hint_line(text, px, extra=""):
    return (f'<p style="margin: 0; display: flex; align-items: center; gap: 8px; font-size: {px}px; font-weight: 800; '
            f'color: {MUTED}; {extra}">{icon("bulb", px + 5, MUTED, 2.4)}{text}</p>')


# ---------------------------------------------------------------- language switch

def lang_switch(bp):
    h = 44 if bp == "phone" else 52
    segs = []
    for code, name, on in (("EN", "English", True), ("DE", "Deutsch", False), ("PL", "Polski", False)):
        look = "background: #1F6B7A; color: #FFFFFF" if on else f"background: transparent; color: {INK}"
        tick = icon("check", 15, "#FFFFFF", 3.4) if on else ""
        segs.append(f'<button aria-label="{name}" aria-pressed="{"true" if on else "false"}" style="display: flex; align-items: center; '
                    f'justify-content: center; gap: 3px; min-width: {h + 6}px; height: {h - 8}px; padding: 0 10px; border-radius: 999px; '
                    f'border: none; {look}; {FONT_HEAD}; font-size: {17 if bp == "phone" else 19}px; font-weight: 600; cursor: pointer">{tick}{code}</button>')
    return (f'<div role="group" aria-label="Language" style="display: flex; align-items: center; gap: 2px; height: {h}px; padding: 0 4px; '
            f'box-sizing: border-box; border-radius: 999px; {PILL}; flex-shrink: 0">' + "".join(segs) + '</div>')


# ---------------------------------------------------------------- the picture grid and the form

def picture_grid(bp, selected, parent=False):
    """All 11 portraits. The chosen one has the kit's selected ring (surface ring, ink ring) and a teal tick.
    No names are drawn; each button is named "Picture n of 11" for screen readers."""
    g = (PARENT_GRID if parent else GRID)[bp]
    ground = "#FFFFFF" if parent else SURFACE
    r1, r2 = g["ring"]
    t = g["tick"]
    cells = []
    for i in range(PICS):
        on = i == selected
        shadow = (f"0 0 0 {r1}px {ground}, 0 0 0 {r1 + r2}px {INK}" if on else "0 4px 0 rgba(43,33,24,0.14)")
        badge = ""
        if on:
            badge = (f'<span style="position: absolute; right: -{round(t * 0.2)}px; bottom: -{round(t * 0.2)}px; width: {t}px; height: {t}px; '
                     f'display: flex; align-items: center; justify-content: center; border-radius: 50%; background: {TEAL}; '
                     f'border: 3px solid {ground}; box-sizing: border-box">{icon("check", round(t * 0.5), "#FFFFFF", 3.6)}</span>')
        cells.append(f'<button type="button" aria-label="Picture {i + 1} of {PICS}" aria-pressed="{"true" if on else "false"}" '
                     f'style="position: relative; width: {g["cell"]}px; height: {g["cell"]}px; padding: 0; border: none; border-radius: 50%; '
                     f'background: none; box-shadow: {shadow}; cursor: pointer">{portrait(i)}{badge}</button>')
    width = g["cols"] * g["cell"] + (g["cols"] - 1) * g["gap"]
    return (f'<div role="group" aria-label="Pick your picture" style="display: flex; flex-wrap: wrap; justify-content: center; '
            f'gap: {g["gap"]}px; width: {width}px; max-width: 100%; margin: 0 auto; padding: 10px 0 14px">' + "".join(cells) + '</div>')


def nickname_field(bp, name, parent, selected, focus):
    f = FORM[bp]
    label_font = f"{FONT_BODY}; font-weight: 800" if parent else f"{FONT_HEAD}; font-weight: 600"
    border = f"1.5px solid {HAIRLINE}" if parent else "3px solid #E3D3AE"
    outline = f"outline: 4px solid {TEAL}; outline-offset: 3px;" if focus else ""
    value = f' value="{name}"' if name else ""
    shown = "Your nickname" if not parent else "Nickname"
    placeholder = "Type here" if not parent else "Nickname"
    count = f'<span style="font-size: {f["hint"]}px; font-weight: 800; color: {MUTED}; white-space: nowrap">{len(name)} / 20</span>'
    return f'''<div style="display: flex; flex-direction: column; gap: 8px">
<label for="profile-nickname" style="{label_font}; font-size: {f["label"]}px">{shown}</label>
<div style="display: flex; align-items: center; gap: {f["gap"]}px">
<span style="width: {f["prev"]}px; height: {f["prev"]}px; flex-shrink: 0; display: block" role="img" aria-label="Your picture">{portrait(selected, expr="excited")}</span>
<input id="profile-nickname" type="text"{value} placeholder="{placeholder}" maxlength="20" autocomplete="off" aria-describedby="profile-nickname-hint" style="flex: 1; min-width: 0; height: {f["field"]}px; box-sizing: border-box; padding: 0 18px; border-radius: 18px; border: {border}; background: #FFFFFF; {FONT_BODY}; font-size: {f["font"]}px; font-weight: 800; color: {INK}; {outline}">
</div>
<div id="profile-nickname-hint" style="display: flex; align-items: center; justify-content: space-between; gap: 12px">
{hint_line("A real name is not needed.", f["hint"])}
{count}
</div>
</div>'''


def error_panel(bp, text):
    f = FORM[bp]
    return (f'<div role="alert" style="display: flex; align-items: center; gap: 12px; padding: {10 if bp == "phone" else 14}px 16px; '
            f'border-radius: 18px; background: #FBEFCB; border: 3px dashed #B8860B; font-size: {f["hint"] + 1}px; font-weight: 800; color: #7A4B00">'
            f'{icon("bulb", f["hint"] + 8, "#7A4B00", 2.4)}<span>{text}</span></div>')


def child_actions(bp, label, off):
    m = M[bp]
    stretch = "" if bp != "phone" else "width: 100%"
    btn = (disabled(label, m["h"], m["px"], style=stretch) if off
           else primary(label, m["h"], m["px"], style=stretch + ("; min-width: 240px" if bp != "phone" else "")))
    return f'<div style="display: flex; justify-content: flex-end; padding-bottom: 6px">{btn}</div>'


def parent_actions(bp, label, off, cancel):
    h = 48 if bp == "phone" else 52
    look = ("background: #E9E0CC; color: #6B5A48" if off else "background: {{accent}}; color: #FFFFFF")
    submit = (f'<button type="submit"{" disabled aria-disabled=" + chr(34) + "true" + chr(34) if off else ""} style="height: {h}px; padding: 0 28px; '
              f'border-radius: 16px; border: none; {look}; {FONT_BODY}; font-size: 18px; font-weight: 800; white-space: nowrap; cursor: pointer">{label}</button>')
    quiet = (f'<button type="button" style="height: {h}px; padding: 0 22px; border-radius: 16px; border: 1.5px solid {HAIRLINE}; background: #FFFFFF; '
             f'{FONT_BODY}; font-size: 18px; font-weight: 800; color: {INK}; white-space: nowrap; cursor: pointer">Cancel</button>') if cancel else ""
    return f'<div style="display: flex; align-items: center; gap: 12px">{submit}{quiet}</div>'


def profile_form(bp, name="", selected=FINN, parent=False, label="Let's go!", off=True, error=None, focus=False, cancel=False,
                 heading=None, width=None):
    """The shared form. Child look on the first-kid screen, calm parent look inside family settings."""
    f = FORM[bp]
    if parent:
        shell = (f"box-sizing: border-box; padding: {16 if bp == 'phone' else 28}px; border-radius: 22px; background: #FFFFFF; "
                 f"border: 1.5px solid {HAIRLINE}")
    else:
        shell = f"box-sizing: border-box; padding: {f['pad']}px; border-radius: {f['radius']}px; background: {SURFACE}; box-shadow: {CARD_SHADOW}"
    head = (f'<h2 style="margin: 0; {FONT_HEAD}; font-size: {22 if bp == "phone" else 26}px; font-weight: 600">{heading}</h2>'
            if heading else "")
    pick_label = "Pick a picture" if parent else "Pick your picture"
    pick_font = f"{FONT_BODY}; font-weight: 800" if parent else f"{FONT_HEAD}; font-weight: 600"
    err = error_panel(bp, error) if error else ""
    actions = parent_actions(bp, label, off, cancel) if parent else child_actions(bp, label, off)
    return f'''<form aria-label="{heading or "Add a kid"}" style="{shell}; display: flex; flex-direction: column; gap: {f["gap"]}px; {width or ""}">
{head}
{nickname_field(bp, name, parent, selected, focus)}
<div style="display: flex; flex-direction: column; gap: 2px">
<p style="margin: 0; {pick_font}; font-size: {f["label"]}px">{pick_label}</p>
{picture_grid(bp, selected, parent)}
</div>
{err}
{actions}
</form>'''


# ---------------------------------------------------------------- first kid

def frame(bp, inner, title, parent=False):
    b = BP[bp]
    ground = PARENT_GROUND if parent else "#F3EAD2"
    body = (f'<div style="position: relative; width: {b["w"]}px; height: {b["h"]}px; box-sizing: border-box; overflow: hidden; '
            f'background: {ground}; {FONT_BODY}; color: {INK}">\n{inner}\n</div>')
    return page(title, body, SIMPLE_SCRIPT, size_props(b["w"], b["h"]), FOCUS_CSS)


def first_kid(bp, state):
    """state: empty (Finn picked, button off), filled (Skye with Mira), error (could not save)."""
    sel, name = (FINN, "") if state == "empty" else (SKYE, "Skye")
    err = "That did not save. Try again in a minute." if state == "error" else None
    form = profile_form(bp, name, sel, label="Let's go!", off=(state == "empty"), error=err, focus=(state == "filled"))
    pose = "encourage" if state == "error" else "wave"
    wide = bp in ("landscape", "desktop")
    lang = (f'<div style="position: absolute; top: {16 if bp == "phone" else 28}px; right: {16 if bp == "phone" else 40}px; z-index: 2">'
            f'{lang_switch(bp)}</div>')
    otto_px = {"phone": 92, "portrait": 130, "landscape": 220, "desktop": 250}[bp]
    t_px = {"phone": 28, "portrait": 46, "landscape": 46, "desktop": 54}[bp]
    p_px = {"phone": 17, "portrait": 24, "landscape": 23, "desktop": 25}[bp]
    intro_text = "Hi, I am Otto! Type a nickname and pick a picture."
    later = f'<p style="margin: 0; font-size: {p_px - 4 if bp != "phone" else 14}px; font-weight: 700; color: {MUTED}; text-align: center">You can add more kids later.</p>'
    head = f'''<div style="display: flex; flex-direction: column; align-items: center; gap: {8 if bp == "phone" else 14}px; text-align: center">
{otto(pose, otto_px, "{{accent}}", "Otto the otter " + ("encouraging you" if state == "error" else "waving"))}
<h1 style="margin: 0; {FONT_HEAD}; font-size: {t_px}px; font-weight: 600; line-height: 1.1; text-wrap: balance">Who is learning with Otto?</h1>
<p style="margin: 0; max-width: {420 if wide else 560}px; font-size: {p_px}px; font-weight: 700; line-height: 1.4; color: #5B4C3C; text-wrap: balance">{intro_text}</p>
</div>'''
    if wide:
        card_w = {"landscape": 640, "desktop": 720}[bp]
        inner = f'''{lang}
<main style="position: absolute; inset: 0; box-sizing: border-box; padding: 40px; display: flex; align-items: center; justify-content: center; gap: {56 if bp == "landscape" else 80}px">
<div style="width: {420 if bp == "landscape" else 460}px; flex-shrink: 0">{head}</div>
<div style="width: {card_w}px; display: flex; flex-direction: column; gap: 14px">{form}{later}</div>
</main>'''
    else:
        pad = {"phone": f"16px 16px {SAFE_BOTTOM}px", "portrait": "40px 96px 40px"}[bp]
        inner = f'''{lang}
<main style="position: absolute; inset: 0; box-sizing: border-box; padding: {pad}; display: flex; flex-direction: column; align-items: stretch; justify-content: {"flex-start" if bp == "phone" else "center"}; gap: {10 if bp == "phone" else 28}px; overflow-y: auto">
<div style="padding-top: {44 if bp == "phone" else 0}px">{head}</div>
<div style="display: flex; flex-direction: column; gap: 12px">{form}{later}</div>
</main>'''
    return frame(bp, inner, "Ripples: first kid, " + state)


# ---------------------------------------------------------------- picker

TILE = {"phone": 156, "portrait": 172, "landscape": 200, "desktop": 224}


def kid_tile(bp, nickname, index):
    w = TILE[bp]
    pad = 14 if bp == "phone" else 18
    face = w - 2 * pad
    name_px = 22 if bp == "phone" else 26
    return (f'<button type="button" aria-label="{nickname}" style="width: {w}px; box-sizing: border-box; padding: {pad}px; display: flex; '
            f'flex-direction: column; align-items: center; gap: 10px; border-radius: 28px; border: none; background: {SURFACE}; '
            f'box-shadow: 0 6px 0 rgba(43,33,24,0.14); cursor: pointer; color: {INK}">'
            f'<span style="display: block; width: {face}px; height: {face}px">{portrait(index)}</span>'
            f'<span style="max-width: 100%; {FONT_HEAD}; font-size: {name_px}px; font-weight: 600; line-height: 1.15; white-space: nowrap; '
            f'overflow: hidden; text-overflow: ellipsis">{nickname}</span></button>')


def add_tile(bp):
    w = TILE[bp]
    pad = 14 if bp == "phone" else 18
    face = w - 2 * pad - 6
    name_px = 22 if bp == "phone" else 26
    lock = 30 if bp == "phone" else 36
    return (f'<button type="button" aria-label="Add a kid, a grown-up helps" style="width: {w}px; box-sizing: border-box; padding: {pad - 3}px; display: flex; '
            f'flex-direction: column; align-items: center; gap: 10px; border-radius: 28px; border: 3px dashed #B3A890; '
            f'background: rgba(255,253,247,0.55); cursor: pointer; color: {INK}">'
            f'<span style="position: relative; display: flex; align-items: center; justify-content: center; width: {face}px; height: {face}px; '
            f'border-radius: 50%; background: #F7F1E2">{icon("plus", round(face * 0.4), INK, 2.6)}'
            f'<span style="position: absolute; right: 0; bottom: 0; width: {lock}px; height: {lock}px; display: flex; align-items: center; '
            f'justify-content: center; border-radius: 50%; background: {SURFACE}; box-shadow: 0 3px 0 rgba(43,33,24,0.14)">'
            f'{icon("lock", round(lock * 0.55), INK, 2.6)}</span></span>'
            f'<span style="{FONT_HEAD}; font-size: {name_px}px; font-weight: 600; line-height: 1.15; white-space: nowrap">Add a kid</span></button>')


def picker(bp, count):
    kids = KIDS[:count]
    tiles = "".join(f"<li>{kid_tile(bp, n, i)}</li>" for n, i in kids)
    if count < MAX_KIDS:
        tiles += f"<li>{add_tile(bp)}</li>"
    phone = bp == "phone"
    otto_px = {"phone": 100, "portrait": 170, "landscape": 150, "desktop": 190}[bp]
    t_px = {"phone": 30, "portrait": 50, "landscape": 44, "desktop": 54}[bp]
    gap = {"phone": 16, "portrait": 24, "landscape": 24, "desktop": 28}[bp]
    parents = secondary("Grown-ups", 48 if phone else 56, 20 if phone else 22, icon_name="lock")
    legal = "".join(f'<a href="#" style="color: {MUTED}; font-size: {13 if phone else 15}px; font-weight: 800; text-decoration: underline; '
                    f'text-underline-offset: 3px">{t}</a>' for t in ("Legal notice", "Privacy policy", "Terms"))
    pad = f"16px 16px {SAFE_BOTTOM}px" if phone else "32px 40px"
    lang = (f'<div style="position: absolute; top: {16 if phone else 28}px; right: {16 if phone else 40}px; z-index: 2">{lang_switch(bp)}</div>')
    inner = f'''{lang}
<main style="position: absolute; inset: 0; box-sizing: border-box; padding: {pad}; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: {gap}px; text-align: center">
{otto("wave", otto_px, "{{accent}}", "Otto the otter waving")}
<h1 style="margin: 0; {FONT_HEAD}; font-size: {t_px}px; font-weight: 600; line-height: 1.1">Who is playing?</h1>
<ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; justify-content: center; gap: {16 if phone else 24}px; max-width: {TILE[bp] * 2 + 16 if phone else 1100}px; padding-bottom: 6px">{tiles}</ul>
{parents}
<nav aria-label="Legal" style="display: flex; flex-wrap: wrap; justify-content: center; gap: 6px {18 if phone else 28}px">{legal}</nav>
</main>'''
    return frame(bp, inner, f"Ripples: profile picker, {count} kid" + ("s" if count > 1 else ""))


# ---------------------------------------------------------------- family settings: add and edit

def back_pill(bp, label="Back"):
    phone = bp == "phone"
    if phone:
        return (f'<a href="#" aria-label="Back" style="display: flex; align-items: center; justify-content: center; width: 48px; height: 48px; '
                f'border-radius: 50%; background: #FFFFFF; border: 1.5px solid {HAIRLINE}; flex-shrink: 0">{icon("arrow-left", 24, INK, 2.8)}</a>')
    return (f'<a href="#" style="display: flex; align-items: center; gap: 6px; height: {48 if phone else 52}px; padding: 0 18px 0 12px; border-radius: 999px; '
            f'background: #FFFFFF; border: 1.5px solid {HAIRLINE}; {FONT_BODY}; font-size: {16 if phone else 18}px; font-weight: 800; color: {INK}; '
            f'text-decoration: none; flex-shrink: 0">{icon("arrow-left", 22, INK, 2.8)}{label}</a>')


def settings_header(bp, title, sub):
    phone = bp == "phone"
    return f'''<header style="display: flex; align-items: center; gap: {12 if phone else 18}px; flex-shrink: 0">
{back_pill(bp)}
<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px">
{"" if phone else kicker(sub, 14)}
<h1 style="margin: 0; {FONT_HEAD}; font-size: {20 if phone else 30}px; font-weight: 600; line-height: 1.1; {"" if phone else "white-space: nowrap; overflow: hidden; text-overflow: ellipsis"}">{title}</h1>
</div>
{lang_switch(bp)}
</header>'''


def kid_rows(bp, kids):
    phone = bp == "phone"
    face = 38 if phone else 56
    rows = []
    for n, i in kids:
        edit = ("" if phone else
                f'<span style="display: flex; align-items: center; height: 44px; padding: 0 18px; border-radius: 14px; border: 1.5px solid {HAIRLINE}; '
                f'font-size: 17px; font-weight: 800">Edit</span>')
        chevron = icon("chevron-right", 24, MUTED, 2.6) if phone else ""
        rows.append(f'<li><a href="#" aria-label="Edit {n}" style="display: flex; align-items: center; gap: 14px; padding: {6 if phone else 12}px {14 if phone else 16}px; '
                    f'border-radius: 18px; background: #FFFFFF; border: 1.5px solid {HAIRLINE}; color: {INK}; text-decoration: none">'
                    f'<span style="display: block; width: {face}px; height: {face}px; flex-shrink: 0">{portrait(i)}</span>'
                    f'<span style="flex: 1; {FONT_HEAD}; font-size: {20 if phone else 24}px; font-weight: 600">{n}</span>{edit}{chevron}</a></li>')
    return f'<ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: {8 if phone else 12}px">' + "".join(rows) + "</ul>"


def profile_add(bp):
    phone = bp == "phone"
    wide = bp in ("landscape", "desktop")
    kids = KIDS[:2]
    list_head = (f'<h2 style="margin: 0; display: flex; align-items: baseline; justify-content: space-between; {FONT_HEAD}; font-size: {20 if phone else 24}px; '
                 f'font-weight: 600"><span>Kid profiles</span><span style="{FONT_BODY}; font-size: 15px; font-weight: 800; color: {MUTED}">'
                 f'{len(kids)} of {MAX_KIDS}</span></h2>')
    form = profile_form(bp, "", FINN, parent=True, label="Add kid", off=True, cancel=True, heading="Add a kid")
    listing = f'<section aria-label="Kid profiles" style="display: flex; flex-direction: column; gap: 12px">{list_head}{kid_rows(bp, kids)}</section>'
    pad = {"phone": f"16px 16px {SAFE_BOTTOM}px", "portrait": "32px 56px 40px", "landscape": "28px 48px 32px", "desktop": "36px 120px 40px"}[bp]
    if wide:
        cols = f'<div style="display: flex; gap: 32px; align-items: flex-start; flex: 1; min-height: 0"><div style="width: {340 if bp == "landscape" else 400}px; flex-shrink: 0">{listing}</div><div style="flex: 1; min-width: 0">{form}</div></div>'
    else:
        cols = f'{listing}\n{form}'
    inner = f'''<div style="position: absolute; inset: 0; box-sizing: border-box; padding: {pad}; display: flex; flex-direction: column; gap: {16 if phone else 24}px; overflow-y: auto">
{settings_header(bp, "Family settings", "For grown-ups")}
{cols}
</div>'''
    return frame(bp, inner, "Ripples: family settings, add a kid", parent=True)


def profile_edit(bp):
    phone = bp == "phone"
    form = profile_form(bp, "Skye", SKYE, parent=True, label="Save", off=False)
    delete = (f'<button type="button" style="align-self: flex-start; padding: 12px 4px; border: none; background: none; {FONT_BODY}; font-size: 17px; '
              f'font-weight: 800; color: #7E3119; text-decoration: underline; text-underline-offset: 3px; cursor: pointer">Delete Skye</button>')
    pad = {"phone": f"16px 16px {SAFE_BOTTOM}px", "portrait": "32px 56px 40px", "landscape": "28px 48px 32px", "desktop": "36px 120px 40px"}[bp]
    width = {"phone": "100%", "portrait": "100%", "landscape": "760px", "desktop": "820px"}[bp]
    inner = f'''<div style="position: absolute; inset: 0; box-sizing: border-box; padding: {pad}; display: flex; flex-direction: column; gap: {16 if phone else 24}px; overflow-y: auto">
{settings_header(bp, "Edit Skye", "Family settings")}
<div style="width: {width}; max-width: 100%; margin: 0 auto; display: flex; flex-direction: column; gap: 8px">{form}{delete}</div>
</div>'''
    return frame(bp, inner, "Ripples: family settings, edit a kid", parent=True)


def builders():
    out = {}
    for bp in BP:
        out[board("FirstKid", bp)] = lambda bp=bp: first_kid(bp, "empty")
        out[board("FirstKidFilled", bp)] = lambda bp=bp: first_kid(bp, "filled")
        out[board("FirstKidError", bp)] = lambda bp=bp: first_kid(bp, "error")
        out[board("Picker1", bp)] = lambda bp=bp: picker(bp, 1)
        out[board("Picker3", bp)] = lambda bp=bp: picker(bp, 3)
        out[board("ProfileAdd", bp)] = lambda bp=bp: profile_add(bp)
        out[board("ProfileEdit", bp)] = lambda bp=bp: profile_edit(bp)
    return out
