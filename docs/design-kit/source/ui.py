"""Shared pieces for the lesson flow, the map header and the two sheets (Settings, My badges).

Breakpoints: phone 390 x 844, portrait 834 x 1194 (tablet portrait), landscape 1194 x 834 (tablet landscape,
the reference design, no suffix in artboard names) and desktop 1440 x 900.
"""
from components import PILL
from lesson_content import CHILD, LESSON
from parts import FONT_BODY, FONT_HEAD, INK, icon, otto, otto_avatar, shell, shell_slot

BP = {
    "phone": {"sfx": "Phone", "w": 390, "h": 844, "map": "MapPhone.dc.html"},
    "portrait": {"sfx": "TabletPortrait", "w": 834, "h": 1194, "map": "MapTabletPortrait.dc.html"},
    "landscape": {"sfx": "", "w": 1194, "h": 834, "map": "Main.dc.html"},
    "desktop": {"sfx": "Desktop", "w": 1440, "h": 900, "map": "MapDesktop.dc.html"},
}
ORDER = ["phone", "portrait", "landscape", "desktop"]
TALL = {"phone", "portrait"}
MUTED = "#6B5A48"
TEAL = "#1F6B7A"
SAFE_BOTTOM = 34  # phone home indicator: bottom actions sit above it


def board(base, bp):
    return f"{base}{BP[bp]['sfx']}.dc.html"


def btn_size(bp):
    return 48 if bp == "phone" else 56


# ---------------------------------------------------------------- buttons

def icon_button(name, label, size=56, onclick=None, href=None, icon_px=None, color=INK, bg=PILL):
    """Round icon-only button with a spoken name. Pass `onclick` (a hole name) or `href`."""
    inner = icon(name, icon_px or round(size * 0.46), color, 2.4)
    style = (f"display: flex; align-items: center; justify-content: center; width: {size}px; height: {size}px; flex-shrink: 0; "
             f"border-radius: 999px; border: none; padding: 0; {bg}; color: {color}; cursor: pointer")
    if href:
        return f'<a href="{href}" aria-label="{label}" style="{style}">{inner}</a>'
    click = f' onClick="{{{{ {onclick} }}}}"' if onclick else ""
    return f'<button aria-label="{label}"{click} style="{style}">{inner}</button>'


def gear_button(size=56):
    return icon_button("gear", "Settings", size, onclick="openSettings")


def primary(label, size_h=72, font_px=28, href=None, onclick=None, arrow=True, style="", shadow="#7E3119", bg="{{accent}}"):
    arr = icon("arrow-right", font_px, "#FFFFFF", 3) if arrow else ""
    base = (f"display: flex; align-items: center; justify-content: center; gap: 10px; height: {size_h}px; padding: 0 32px; "
            f"box-sizing: border-box; border-radius: 24px; border: none; background: {bg}; box-shadow: 0 7px 0 {shadow}; {FONT_HEAD}; "
            f"font-size: {font_px}px; font-weight: 600; color: #FFFFFF; text-decoration: none; cursor: pointer; white-space: nowrap; {style}")
    if href:
        return f'<a href="{href}" style="{base}">{label}{arr}</a>'
    click = f' onClick="{{{{ {onclick} }}}}"' if onclick else ""
    return f'<button{click} style="{base}">{label}{arr}</button>'


def disabled(label, size_h=72, font_px=28, style="", arrow=True):
    arr = icon("arrow-right", font_px, MUTED, 3) if arrow else ""
    return (f'<button disabled aria-disabled="true" style="display: flex; align-items: center; justify-content: center; gap: 10px; '
            f'height: {size_h}px; padding: 0 32px; box-sizing: border-box; border-radius: 24px; border: none; background: #E9E0CC; '
            f'{FONT_HEAD}; font-size: {font_px}px; font-weight: 600; color: {MUTED}; white-space: nowrap; {style}">{label}{arr}</button>')


def secondary(label, size_h=72, font_px=26, href=None, onclick=None, icon_name="arrow-left", style=""):
    ic = icon(icon_name, font_px, INK, 3) if icon_name else ""
    base = (f"display: flex; align-items: center; justify-content: center; gap: 8px; height: {size_h}px; padding: 0 26px; "
            f"box-sizing: border-box; border-radius: 24px; border: 3px solid #E3D3AE; background: #FFFFFF; box-shadow: 0 6px 0 #D6C49B; "
            f"{FONT_HEAD}; font-size: {font_px}px; font-weight: 600; color: {INK}; text-decoration: none; cursor: pointer; "
            f"white-space: nowrap; {style}")
    if href:
        return f'<a href="{href}" style="{base}">{ic}{label}</a>'
    click = f' onClick="{{{{ {onclick} }}}}"' if onclick else ""
    return f'<button{click} style="{base}">{ic}{label}</button>'


def hint(text, px=17, style=""):
    return (f'<p style="margin: 0; display: flex; align-items: center; gap: 8px; font-size: {px}px; font-weight: 800; color: {MUTED}; {style}">'
            f'{icon("bulb", px + 5, MUTED, 2.4)}{text}</p>')


# ---------------------------------------------------------------- lesson header and step bar

def step_bar(bp, step, steps=LESSON["steps"]):
    """Step n of 5 with the five named steps. Done: sun with a tick; current: accent, white text; upcoming: pale."""
    n = len(steps)
    if bp == "phone":
        bars = "".join(
            f'<span style="flex: 1; height: {10 if i == step else 8}px; border-radius: 999px; background: '
            f'{"{{accent}}" if i == step else "#E0A23B" if i < step else "#E3D7BD"}"></span>'
            for i in range(1, n + 1))
        return (f'<div role="img" aria-label="Step {step} of {n}: {steps[step - 1]}" style="display: flex; flex-direction: column; gap: 6px">\n'
                f'<div style="display: flex; align-items: center; gap: 5px">{bars}</div>\n'
                f'<span style="font-size: 14px; font-weight: 800; color: {MUTED}">Step {step} of {n} · '
                f'<span style="color: {INK}">{steps[step - 1]}</span></span>\n</div>')
    px = 16 if bp == "desktop" else 15
    h = 40 if bp == "desktop" else 38
    segs = []
    for i, name in enumerate(steps, 1):
        if i < step:
            look, inner = f"background: #F2C14E; color: {INK}", icon("check", px + 2, INK, 3) + name
        elif i == step:
            look, inner = "background: {{accent}}; color: #FFFFFF; box-shadow: 0 3px 0 #7E3119", name
        else:
            look, inner = "background: #EADFC6; color: #5B4C3C", name
        state = "done" if i < step else "current step" if i == step else "to do"
        segs.append(f'<li aria-label="{name}, {state}" style="flex: 1 1 0; min-width: 0; height: {h}px; display: flex; align-items: center; '
                    f'justify-content: center; gap: 6px; padding: 0 10px; border-radius: 999px; {look}; font-size: {px}px; font-weight: 800; '
                    f'white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{inner}</li>')
    return (f'<nav aria-label="Lesson steps" style="display: flex; align-items: center; gap: 14px">\n'
            f'<span style="font-size: {px}px; font-weight: 800; color: {MUTED}; white-space: nowrap">Step {step} of {n}</span>\n'
            f'<ol style="flex: 1; min-width: 0; margin: 0; padding: 0; list-style: none; display: flex; gap: 8px">\n'
            + "\n".join(segs) + '\n</ol>\n</nav>')


def lesson_title(bp, lesson=LESSON):
    place, num, of, title = lesson["place"], lesson["number"], lesson["of"], lesson["title"]
    kpx, tpx = {"phone": (13, 20), "portrait": (15, 28), "landscape": (15, 30), "desktop": (16, 32)}[bp]
    kicker = f"{place} · Stone {num}" if bp == "phone" else f"{place} · Stone {num} of {of}"
    return (f'<div style="display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1">\n'
            f'<span style="font-size: {kpx}px; font-weight: 800; color: {TEAL}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis">{kicker}</span>\n'
            f'<h1 style="margin: 0; {FONT_HEAD}; font-size: {tpx}px; font-weight: 600; line-height: 1.1; text-wrap: balance">{title}</h1>\n</div>')


def read_button(bp):
    if bp == "phone":
        return icon_button("speaker", "Read to me", 48, icon_px=22, color="#FFFFFF",
                           bg="background: #1F6B7A; box-shadow: 0 4px 0 #134650")
    return (f'<button aria-label="Read Otto&#39;s words out loud" style="display: flex; align-items: center; gap: 8px; height: 56px; '
            f'padding: 0 22px 0 18px; border-radius: 999px; border: none; background: #1F6B7A; box-shadow: 0 5px 0 #134650; {FONT_BODY}; '
            f'font-size: 18px; font-weight: 800; color: #FFFFFF; cursor: pointer; white-space: nowrap; flex-shrink: 0">'
            f'{icon("speaker", 24, "#FFFFFF", 2.4)}Read to me</button>')


def back_to_map(bp, href):
    if bp == "phone":
        return icon_button("arrow-left", "Back to the map", 48, href=href, icon_px=24)
    return (f'<a href="{href}" style="display: flex; align-items: center; gap: 8px; height: 56px; padding: 0 22px 0 16px; '
            f'border-radius: 999px; {PILL}; {FONT_HEAD}; font-size: 22px; font-weight: 600; color: {INK}; text-decoration: none; flex-shrink: 0">'
            f'{icon("arrow-left", 26, INK, 3)}Map</a>')


def lesson_header(bp, step, lesson=LESSON):
    """Header row: Map, title with place and stone, Read to me, and gear."""
    gap = 10 if bp == "phone" else 18
    return (f'<header style="display: flex; flex-direction: column; gap: {12 if bp == "phone" else 16}px; flex-shrink: 0">\n'
            f'<div style="display: flex; align-items: center; gap: {gap}px">\n'
            f'{back_to_map(bp, BP[bp]["map"])}\n{lesson_title(bp, lesson)}\n{read_button(bp)}\n{gear_button(btn_size(bp))}\n</div>\n'
            f'</header>')


# ---------------------------------------------------------------- Otto with his line

def otto_poses(width, poses=("point", "think", "wave", "cheer", "encourage")):
    labels = {"point": "Otto pointing at the picture", "think": "Otto thinking", "wave": "Otto waving",
              "cheer": "Otto cheering", "encourage": "Otto encouraging you"}
    return "\n".join(f'<sc-if value="{{{{ pose.{p} }}}}" hint-placeholder-val="{{{{ {"true" if i == 0 else "false"} }}}}">'
                     f'{otto(p, width, "{{accent}}", labels[p])}</sc-if>' for i, p in enumerate(poses))


def otto_block(bp, poses=("point", "think", "wave", "cheer", "encourage")):
    """Otto and his speech bubble. Wide screens: a column, bubble above Otto. Tall screens: a row, bubble beside."""
    if bp in TALL:
        w = 76 if bp == "phone" else 150
        font = 16 if bp == "phone" else 22
        return f'''<div style="display: flex; align-items: flex-end; gap: {10 if bp == "phone" else 16}px; flex-shrink: 0">
<div style="width: {w}px; height: {round(w * 1.125)}px; flex-shrink: 0">
{otto_poses(w, poses)}
</div>
<div style="position: relative; flex: 1; min-width: 0; margin-bottom: {8 if bp == "phone" else 20}px; padding: {"12px 14px" if bp == "phone" else "18px 22px"}; border-radius: {20 if bp == "phone" else 26}px; {PILL}">
<div style="position: absolute; left: -9px; bottom: {20 if bp == "phone" else 36}px; width: 18px; height: 18px; background: #FFFDF7; transform: rotate(45deg)" aria-hidden="true"></div>
<span style="position: relative; display: block; margin-bottom: 4px; {FONT_HEAD}; font-size: {14 if bp == "phone" else 18}px; font-weight: 600; color: {TEAL}">Otto</span>
<p style="position: relative; margin: 0; font-size: {font}px; font-weight: 800; line-height: 1.4; text-wrap: pretty" aria-live="polite">{{{{ line }}}}</p>
</div>
</div>'''
    col, w, font = (340, 180, 22) if bp == "landscape" else (380, 200, 23)
    return f'''<div style="width: {col}px; flex-shrink: 0; display: flex; flex-direction: column; align-items: center; justify-content: flex-end">
<div style="position: relative; align-self: stretch; padding: 22px 24px; border-radius: 28px; {PILL}">
<span style="display: block; margin-bottom: 6px; {FONT_HEAD}; font-size: 18px; font-weight: 600; color: {TEAL}">Otto</span>
<p style="position: relative; margin: 0; font-size: {font}px; font-weight: 800; line-height: 1.4; text-wrap: pretty" aria-live="polite">{{{{ line }}}}</p>
<div style="position: absolute; left: {col // 2 - 12}px; bottom: -11px; width: 24px; height: 24px; background: #FFFDF7; transform: rotate(45deg)" aria-hidden="true"></div>
</div>
<div style="margin-top: 14px; width: {w}px; height: {round(w * 1.125)}px">
{otto_poses(w, poses)}
</div>
</div>'''


# ---------------------------------------------------------------- shells, medals, avatar

def shell_row(n_full, size=36, total=3, gap=6):
    cells = [shell(size) if i < n_full else shell_slot(size) for i in range(total)]
    return (f'<span role="img" aria-label="{n_full} of {total} shells" style="display: inline-flex; align-items: center; gap: {gap}px">'
            + "".join(cells) + '</span>')


GROUP_STYLE = {  # medal colour and glyph colour per lesson group
    "money": ("#F2C14E", INK), "business": ("#C24E2E", "#FFFFFF"), "markets": ("#1F6B7A", "#FFFFFF"),
    "government": ("#6E4AA8", "#FFFFFF"), "history": ("#9A5F2A", "#FFFFFF"), "technology": ("#3F8A5C", "#FFFFFF"),
}
GLYPHS = {
    "money": '<circle cx="32" cy="30" r="10" fill="none" stroke="G" stroke-width="3.2"/><circle cx="32" cy="30" r="3.5" fill="G"/>',
    "business": '<path d="M20 25 L23 17 H41 L44 25 Z" fill="G"/><rect x="22" y="27" width="20" height="13" rx="2" fill="none" stroke="G" stroke-width="3"/>',
    "markets": '<path d="M32 22 C 27 18, 20 21, 21 29 C 22 37, 27 41, 32 39 C 37 41, 42 37, 43 29 C 44 21, 37 18, 32 22 Z" fill="G"/>'
               '<path d="M32 22 L 33 17" stroke="G" stroke-width="2.6" stroke-linecap="round"/>',
    "government": '<path d="M20 24 L32 17 L44 24 Z" fill="G"/><path d="M24 27 V37 M32 27 V37 M40 27 V37" stroke="G" stroke-width="3.2" stroke-linecap="round"/>'
                  '<rect x="20" y="38" width="24" height="3.5" rx="1.5" fill="G"/>',
    "history": '<path d="M24 18 H40 M24 42 H40 M26 18 C 26 26, 38 26, 38 30 C 38 34, 26 34, 26 42 M38 18 C 38 26, 26 26, 26 30" '
               'fill="none" stroke="G" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    "technology": '<path d="M32 18 A 9 9 0 0 0 26.5 34 V37 H37.5 V34 A 9 9 0 0 0 32 18 Z" fill="G"/><rect x="28" y="39" width="8" height="3" rx="1.5" fill="G"/>',
}


def medal(size, group, n, earned=True, label=None):
    """A lesson badge. Earned: group colour, glyph and ribbon. Not yet: dashed outline with the stone number."""
    h = round(size * 72 / 64)
    aria = f'role="img" aria-label="{label}"' if label else 'aria-hidden="true"'
    if not earned:
        return (f'<svg width="{size}" height="{h}" viewBox="0 0 64 72" {aria}>'
                f'<circle cx="32" cy="30" r="25" fill="#F7F1E2" stroke="#9C8B6E" stroke-width="2.4" stroke-dasharray="5 4"/>'
                f'<text x="32" y="38" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="22" font-weight="600" fill="{MUTED}">{n}</text></svg>')
    color, glyph = GROUP_STYLE[group]
    return (f'<svg width="{size}" height="{h}" viewBox="0 0 64 72" {aria}>'
            f'<path d="M18 46 L13 68 L22 63 L27 70 L31 50 Z" fill="#E8735A"/><path d="M46 46 L51 68 L42 63 L37 70 L33 50 Z" fill="#E8735A"/>'
            f'<circle cx="32" cy="32" r="26" fill="rgba(43,33,24,0.18)"/>'
            f'<circle cx="32" cy="30" r="26" fill="{color}"/><circle cx="32" cy="30" r="20.5" fill="none" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="2"/>'
            + GLYPHS[group].replace('"G"', f'"{glyph}"') + '</svg>')


def child_avatar(size=44):
    """The child's avatar: a friendly frog in a round badge."""
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 48 48" aria-hidden="true">'
            f'<circle cx="24" cy="24" r="24" fill="#E3F1F3"/>'
            f'<circle cx="16" cy="16" r="6.5" fill="#6FA765"/><circle cx="32" cy="16" r="6.5" fill="#6FA765"/>'
            f'<ellipse cx="24" cy="28" rx="15" ry="11.5" fill="#6FA765"/>'
            f'<circle cx="16" cy="15.5" r="3.6" fill="#FFFFFF"/><circle cx="32" cy="15.5" r="3.6" fill="#FFFFFF"/>'
            f'<circle cx="16.6" cy="16" r="1.9" fill="{INK}"/><circle cx="32.6" cy="16" r="1.9" fill="{INK}"/>'
            f'<path d="M17 29 Q 24 35 31 29" stroke="{INK}" stroke-width="2" fill="none" stroke-linecap="round"/>'
            f'<circle cx="13" cy="28" r="2.4" fill="#E89A80" opacity="0.7"/><circle cx="35" cy="28" r="2.4" fill="#E89A80" opacity="0.7"/></svg>')


# ---------------------------------------------------------------- map header

def map_header(bp, shells=CHILD["shells"]):
    """Logo, shell pill, Timeline, Medal and Gear, and the child's avatar and name at the far right."""
    from components import logo_pill, shells_pill
    if bp == "phone":
        s = 44
        left = (logo_pill(height=s, mark=28, show_text=False) + "\n"
                + shells_pill(height=s, shell_px=22, text=str(shells), text_px=17, pad="0 12px 0 9px"))
        name_html = (f'<span style="max-width: 52px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 15px; '
                     f'font-weight: 800">{CHILD["name"]}</span>')
        avatar = (f'<button aria-label="{CHILD["name"]}, your profile" style="display: flex; align-items: center; gap: 5px; height: {s}px; '
                  f'padding: 0 10px 0 3px; border-radius: 999px; border: none; {PILL}; {FONT_BODY}; color: {INK}; cursor: pointer; '
                  f'flex-shrink: 1; min-width: 0">{child_avatar(38)}{name_html}</button>')
        icons = "\n".join([icon_button("timeline", "Timeline", s, icon_px=22), icon_button("medal", "My badges", s, onclick="openMedals", icon_px=22),
                           icon_button("gear", "Settings", s, onclick="openSettings", icon_px=22)])
        return (f'<div style="position: absolute; left: 10px; right: 10px; top: 12px; display: flex; align-items: center; gap: 6px; z-index: 2">\n'
                f'{left}\n<span style="flex: 1"></span>\n{icons}\n{avatar}\n</div>')
    s = 56
    left = logo_pill() + "\n" + shells_pill(text=f"{shells} shells")
    icons = "\n".join([icon_button("timeline", "Timeline", s), icon_button("medal", "My badges", s, onclick="openMedals"),
                       icon_button("gear", "Settings", s, onclick="openSettings")])
    avatar = (f'<button aria-label="{CHILD["name"]}, your profile" style="display: flex; align-items: center; gap: 10px; height: {s}px; '
              f'padding: 0 20px 0 6px; border-radius: 999px; border: none; {PILL}; {FONT_BODY}; font-size: 19px; font-weight: 800; '
              f'color: {INK}; cursor: pointer; white-space: nowrap">{child_avatar(46)}{CHILD["name"]}</button>')
    return (f'<div style="display: flex; align-items: center; gap: 12px">\n{left}\n<span style="flex: 1"></span>\n'
            f'<div style="display: flex; align-items: center; gap: 10px">\n{icons}\n{avatar}\n</div>\n</div>')


# ---------------------------------------------------------------- sheets

def sheet_shell(bp, inner, label, hole, width=None):
    """Bottom sheet on phones, centred panel elsewhere, over a dimmed screen. Tapping the dim area closes it."""
    dim = '<div onClick="{{ closeSheet }}" aria-hidden="true" style="position: absolute; inset: 0; background: rgba(43,33,24,0.48)"></div>'
    if bp == "phone":
        panel = (f'<section role="dialog" aria-modal="true" aria-label="{label}" class="sheet-up" style="position: absolute; left: 0; right: 0; bottom: 0; '
                 f'max-height: 88%; box-sizing: border-box; display: flex; flex-direction: column; padding: 10px 20px {SAFE_BOTTOM}px; '
                 f'border-radius: 28px 28px 0 0; background: #FFFDF7; box-shadow: 0 -8px 30px rgba(43,33,24,0.25)">\n'
                 f'<div style="width: 40px; height: 5px; margin: 0 auto 12px; border-radius: 999px; background: #E3D7BD; flex-shrink: 0" aria-hidden="true"></div>\n'
                 f'{inner}\n</section>')
    else:
        w = width or {"portrait": 640, "landscape": 640, "desktop": 680}[bp]
        panel = (f'<section role="dialog" aria-modal="true" aria-label="{label}" class="sheet-pop" style="position: absolute; left: 50%; top: 50%; '
                 f'width: {w}px; max-height: calc(100% - 64px); box-sizing: border-box; display: flex; flex-direction: column; padding: 28px 32px 32px; '
                 f'border-radius: 32px; background: #FFFDF7; box-shadow: 0 10px 0 rgba(43,33,24,0.16), 0 20px 50px rgba(43,33,24,0.25); '
                 f'transform: translate(-50%, -50%)">\n{inner}\n</section>')
    return f'<sc-if value="{{{{ {hole} }}}}" hint-placeholder-val="{{{{ false }}}}">\n<div style="position: absolute; inset: 0; z-index: 20">\n{dim}\n{panel}\n</div>\n</sc-if>'


def sheet_title(bp, title, extra=""):
    px = 26 if bp == "phone" else 32
    done = (f'<button onClick="{{{{ closeSheet }}}}" style="height: {44 if bp == "phone" else 52}px; padding: 0 22px; border-radius: 999px; border: none; '
            f'background: #E3F1F3; {FONT_HEAD}; font-size: {20 if bp == "phone" else 22}px; font-weight: 600; color: {TEAL}; cursor: pointer; flex-shrink: 0">Done</button>')
    return (f'<div style="display: flex; align-items: center; gap: 12px; margin-bottom: {14 if bp == "phone" else 20}px; flex-shrink: 0">\n'
            f'<h2 style="flex: 1; margin: 0; {FONT_HEAD}; font-size: {px}px; font-weight: 600">{title}</h2>\n{extra}{done}\n</div>')


def _row(bp, icon_name, label, sub, control):
    ipx = 44 if bp == "phone" else 52
    sub_html = f'<span style="font-size: {14 if bp == "phone" else 15}px; font-weight: 700; color: {MUTED}">{sub}</span>' if sub else ""
    return (f'<div style="display: flex; align-items: center; gap: 14px; padding: {12 if bp == "phone" else 16}px 0; border-top: 2px solid #EFE7D6">\n'
            f'<span style="width: {ipx}px; height: {ipx}px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; '
            f'border-radius: 16px; background: #F7F1E2">{icon(icon_name, round(ipx * 0.5), INK, 2.4)}</span>\n'
            f'<span style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px">'
            f'<span style="{FONT_HEAD}; font-size: {20 if bp == "phone" else 23}px; font-weight: 600">{label}</span>{sub_html}</span>\n'
            f'{control}\n</div>')


def settings_sheet(bp, context, parents_href="ParentFacts.dc.html", restart_href="Story.dc.html"):
    """Settings rows. Map: Language, Sound, Parents. Lesson: Language, Sound, Start over."""
    phone = bp == "phone"
    seg_w, seg_h = (70, 52) if phone else (92, 60)
    langs = (f'<div role="group" aria-label="Language" style="display: flex; gap: 6px; flex-shrink: 0">\n'
             f'<sc-for list="{{{{ langs }}}}" as="l" hint-placeholder-count="3">'
             f'<button onClick="{{{{ l.pick }}}}" aria-pressed="{{{{ l.on }}}}" style="width: {seg_w}px; height: {seg_h}px; display: flex; flex-direction: column; '
             f'align-items: center; justify-content: center; gap: 1px; border-radius: 16px; cursor: pointer; {FONT_BODY}; {{{{ l.style }}}}">'
             f'<span style="display: flex; align-items: center; gap: 3px; {FONT_HEAD}; font-size: {19 if phone else 21}px; font-weight: 600; line-height: 1">'
             f'<sc-if value="{{{{ l.on }}}}" hint-placeholder-val="{{{{ false }}}}">{icon("check", 15, "#FFFFFF", 3.4)}</sc-if>{{{{ l.code }}}}</span>'
             f'<span style="font-size: {11 if phone else 12}px; font-weight: 800; line-height: 1.1">{{{{ l.name }}}}</span></button>'
             f'</sc-for>\n</div>')
    if phone:
        lang_row = (f'<div style="display: flex; flex-direction: column; gap: 10px; padding: 12px 0; border-top: 2px solid #EFE7D6">\n'
                    f'<div style="display: flex; align-items: center; gap: 14px"><span style="width: 44px; height: 44px; display: flex; align-items: center; '
                    f'justify-content: center; border-radius: 16px; background: #F7F1E2">{icon("globe", 22, INK, 2.4)}</span>'
                    f'<span style="{FONT_HEAD}; font-size: 20px; font-weight: 600">Language</span></div>\n'
                    f'{langs.replace(f"width: {seg_w}px", "flex: 1")}\n</div>')
    else:
        lang_row = _row(bp, "globe", "Language", "", langs)
    toggle = (f'<button role="switch" aria-checked="{{{{ soundOn }}}}" aria-label="Sound" onClick="{{{{ toggleSound }}}}" style="display: flex; align-items: center; '
              f'gap: 10px; padding: 0; border: none; background: none; cursor: pointer; {FONT_BODY}; flex-shrink: 0">'
              f'<span style="font-size: 18px; font-weight: 800; color: {INK}; width: 34px; text-align: right">{{{{ soundText }}}}</span>'
              f'<span style="position: relative; width: 76px; height: 44px; border-radius: 999px; {{{{ soundTrack }}}}">'
              f'<span style="position: absolute; top: 4px; width: 36px; height: 36px; border-radius: 50%; background: #FFFFFF; '
              f'box-shadow: 0 2px 4px rgba(43,33,24,0.25); display: flex; align-items: center; justify-content: center; {{{{ soundKnob }}}}">'
              f'<sc-if value="{{{{ soundOn }}}}" hint-placeholder-val="{{{{ true }}}}">{icon("speaker", 18, TEAL, 2.6)}</sc-if>'
              f'<sc-if value="{{{{ soundOff }}}}" hint-placeholder-val="{{{{ false }}}}">{icon("speaker-off", 18, MUTED, 2.6)}</sc-if>'
              f'</span></span></button>')
    rows = [lang_row, _row(bp, "speaker", "Sound", "", toggle)]
    if context == "map":
        rows.append(f'<a href="{parents_href}" style="display: block; color: inherit; text-decoration: none">'
                    + _row(bp, "lock", "Parents", "For grown-ups", icon("chevron-right", 26, MUTED, 2.6)) + '</a>')
    else:
        restart = (f'<a href="{restart_href}" style="display: flex; align-items: center; gap: 8px; height: {48 if phone else 56}px; padding: 0 18px; '
                   f'border-radius: 18px; border: 3px solid #E3D3AE; background: #FFFFFF; box-shadow: 0 4px 0 #D6C49B; {FONT_HEAD}; '
                   f'font-size: {18 if phone else 20}px; font-weight: 600; color: {INK}; text-decoration: none; white-space: nowrap; flex-shrink: 0">'
                   f'{icon("restart", 22, INK, 2.8)}Start over</a>')
        rows.append(_row(bp, "restart", "Start over", "Back to the first step", restart))
    inner = sheet_title(bp, "Settings") + '\n<div style="display: flex; flex-direction: column">\n' + "\n".join(rows) + '\n</div>'
    return sheet_shell(bp, inner, "Settings", "sheet.settings", width={"portrait": 600, "landscape": 600, "desktop": 620}.get(bp))


GROUP_ORDER = [("money", "Money and Work", 12), ("business", "Business", 8), ("markets", "Markets", 12),
               ("government", "Governments", 12), ("history", "History", 8), ("technology", "Technology", 8)]


def medal_sheet(bp, earned=CHILD["badges"]):
    """My badges: the count, then each map's badges in lesson order. Earned first `earned` lessons of Money and Work."""
    phone = bp == "phone"
    total = sum(n for *_, n in GROUP_ORDER)
    count = (f'<span style="display: flex; align-items: center; gap: 8px; height: 40px; padding: 0 14px; border-radius: 999px; background: #FBEFCB; '
             f'font-size: {16 if phone else 18}px; font-weight: 800; white-space: nowrap">{icon("medal", 20, INK, 2.4)}{earned} of {total}</span>\n')
    size = 44 if phone else 50
    if earned == 0:
        body = (f'<div style="display: flex; flex-direction: column; align-items: center; gap: 14px; padding: {20 if phone else 28}px 12px {12 if phone else 8}px; text-align: center">\n'
                f'<div class="badge-wait">{medal(110, "money", 1, earned=False)}</div>\n'
                f'<p style="margin: 0; {FONT_HEAD}; font-size: {26 if phone else 30}px; font-weight: 600">Your first badge is waiting</p>\n'
                f'<p style="margin: 0; max-width: 380px; font-size: {17 if phone else 19}px; font-weight: 700; line-height: 1.4; color: {MUTED}">'
                f'Finish a stone on the map, and its badge lands here.</p>\n'
                f'<div style="display: flex; align-items: center; gap: 10px; margin-top: 6px">{otto_avatar(52)}'
                f'<span style="font-size: 16px; font-weight: 800; color: {TEAL}">Otto saves a spot for every badge.</span></div>\n</div>')
    else:
        sections, k = [], 0
        for gid, title, n in GROUP_ORDER:
            items = []
            for i in range(1, n + 1):
                got = k < earned
                k += 1
                lab = f"{title} lesson {i}, {'earned' if got else 'not earned yet'}"
                items.append(f'<li style="display: flex; justify-content: center">{medal(size, gid, i, got, lab)}</li>')
            cols = 6 if phone else 12
            sections.append(f'<section aria-label="{title}" style="display: flex; flex-direction: column; gap: 6px">\n'
                            f'<h3 style="margin: 0; font-size: {15 if phone else 16}px; font-weight: 800; color: {MUTED}">{title}</h3>\n'
                            f'<ul style="margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat({cols}, minmax(0, 1fr)); gap: 4px">\n'
                            + "\n".join(items) + '\n</ul>\n</section>')
        body = (f'<div style="flex: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: {12 if phone else 14}px; padding-right: 4px">\n'
                + "\n".join(sections) + '\n</div>')
    inner = sheet_title(bp, "My badges", count) + "\n" + body
    return sheet_shell(bp, inner, "My badges", "sheet.medals", width={"portrait": 760, "landscape": 820, "desktop": 860}.get(bp))


SHEET_CSS = ("@keyframes sheet-up{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}\n"
             "@keyframes sheet-pop{from{transform:translate(-50%,-46%) scale(0.96);opacity:0}to{transform:translate(-50%,-50%);opacity:1}}\n"
             ".sheet-up{animation:sheet-up .28s cubic-bezier(.2,.9,.3,1.2)}\n.sheet-pop{animation:sheet-pop .24s ease-out}\n"
             "@keyframes badge-wait{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}\n"
             ".badge-wait{animation:badge-wait 2.6s ease-in-out infinite}\n"
             "@media (prefers-reduced-motion: reduce){.sheet-up,.sheet-pop,.badge-wait{animation:none}}")

SHEET_METHOD = '''  sheetVals() {
    const s = this.state;
    const on = s.sound !== false;
    return {
      sheet: { settings: s.sheet === 'settings', medals: s.sheet === 'medals' },
      openSettings: () => this.setState({ sheet: 'settings' }),
      openMedals: () => this.setState({ sheet: 'medals' }),
      closeSheet: () => this.setState({ sheet: null }),
      soundOn: on,
      soundOff: !on,
      soundText: on ? 'On' : 'Off',
      soundTrack: on ? 'background: #1F6B7A' : 'background: #DDD4C3',
      soundKnob: on ? 'left: 36px' : 'left: 4px',
      toggleSound: () => this.setState({ sound: !on }),
      langs: [['EN', 'English'], ['DE', 'Deutsch'], ['PL', 'Polski']].map((p) => ({
        code: p[0], name: p[1], on: s.lang === p[0],
        style: s.lang === p[0] ? 'border: 3px solid #1F6B7A; background: #1F6B7A; color: #FFFFFF; box-shadow: 0 4px 0 #134650;'
                               : 'border: 3px solid #E3D3AE; background: #FFFFFF; color: #2B2118; box-shadow: 0 4px 0 #D6C49B;',
        pick: () => this.setState({ lang: p[0] })
      }))
    };
  }
'''


def sheet_state(sheet=None):
    return f"sheet: {repr(sheet) if sheet else 'null'}, sound: true, lang: 'EN'"


def with_sheets(script, sheet=None):
    """Add the sheet state and sheetVals() to a component script that has `this.state = { ... };` and `return vals;`."""
    script = script.replace("this.state = { ", "this.state = { " + sheet_state(sheet) + ", ", 1)
    script = script.replace("    return vals;\n  }\n}", "    Object.assign(vals, this.sheetVals());\n    return vals;\n  }\n" + SHEET_METHOD + "}", 1)
    return script
