"""The original river trail map at all four breakpoints (Main, MapPhone, MapTabletPortrait, MapDesktop),
with the map header (logo, shells, Timeline, My badges, Settings, the child's avatar and name) and both sheets.

Variants: `sheet` opens Settings or My badges; `fresh` shows a child who has not finished a stone yet.
"""
from components import (MAP_CSS, MODS, labels_markup, landscape_stage, map_script, scaled_stage, speech_bubble,
                        stone_card, stones_markup)
from flow import FOCUS_CSS
from parts import FONT_BODY, INK, LANDMARK_LABELS_P, LESSONS, PORTRAIT_SIZE, STONES_P, otto, portrait_map_illustration
from screens import page, size_props
from ui import SHEET_CSS, board, map_header, medal_sheet, settings_sheet, with_sheets

TEASER = "Next stop: the market! Something funny is happening to apple prices."
TEASER_FRESH = "Hi, I'm Otto! Tap the first stone to start."


def _variant(fresh):
    if not fresh:
        return None, MODS, 4, 12, 5
    rows = [(n, t, p, "current" if n == 1 else "locked", x, y, b) for n, t, p, s, x, y, b in LESSONS]
    mods = [dict(m, status="current" if m["n"] == 1 else "locked", best=0) for m in MODS]
    return rows, mods, 1, 0, 0


def _card(bp, style, **kw):
    html = stone_card(style, **kw).replace("LESSON_HREF", board("Story", bp))
    return html


def _finish(html, fresh):
    return html.replace("Finish lesson 4 to open this stone", "Finish lesson 1 to open this stone") if fresh else html


def _page(title, body, bp, w, h, mods, selected, sheet, fresh, badges):
    sheets = settings_sheet(bp, "map", parents_href=board("ParentFacts", bp)) + "\n" + medal_sheet(bp, badges)
    body = body.replace("</div>SHEETS", "\n" + sheets + "\n</div>")
    script = with_sheets(map_script(mods, selected), sheet)
    return page(title, _finish(body, fresh), script, size_props(w, h), "\n".join([MAP_CSS, SHEET_CSS, FOCUS_CSS]))


def map_landscape(sheet=None, fresh=False):
    rows, mods, sel, shells, badges = _variant(fresh)
    body = f'''<div style="position: relative; width: 1194px; height: 834px; overflow: hidden; background: #F3EAD2; {FONT_BODY}; color: {INK}">
{landscape_stage(lessons=rows)}
<div style="position: absolute; left: 990px; top: 300px; width: 104px; height: 117px">
{otto("wave", 104, "{{accent}}", "Otto the otter waving")}
</div>
{speech_bubble(TEASER_FRESH if fresh else TEASER, extra="position: absolute; left: 972px; top: 424px; width: 206px")}
<div style="position: absolute; left: 24px; top: 20px; right: 24px">
{map_header("landscape", shells)}
</div>
{_card("landscape", "position: absolute; left: 24px; bottom: 24px; width: 430px")}
</div>SHEETS'''
    return _page("Ripples: river trail map", body, "landscape", 1194, 834, mods, sel, sheet, fresh, badges)


def map_phone(sheet=None, fresh=False):
    rows, mods, sel, shells, badges = _variant(fresh)
    w, h = PORTRAIT_SIZE
    ox, oy = STONES_P[3]
    card = (_card("phone", "position: absolute; left: 0; right: 0; bottom: 0", pad="10px 20px 34px", title_px=24, body_px=16, btn_h=56,
                  btn_px=22, radius=28, tag_px=14)
            .replace("border-radius: 28px; background: #FFFDF7; box-shadow: 0 6px 0 rgba(43,33,24,0.14)",
                     "border-radius: 28px 28px 0 0; background: #FFFDF7; box-shadow: 0 -6px 24px rgba(43,33,24,0.16)")
            .replace('<div style="display: flex; align-items: center; justify-content: space-between; gap: 12px">',
                     '<div style="width: 40px; height: 5px; margin: 0 auto 2px; border-radius: 999px; background: #E3D7BD" aria-hidden="true"></div>\n'
                     '<div style="display: flex; align-items: center; justify-content: space-between; gap: 12px">', 1))
    body = f'''<div style="position: relative; width: 390px; height: 844px; overflow: hidden; background: #F3EAD2; {FONT_BODY}; color: {INK}">
<div style="position: absolute; inset: 0; overflow-y: auto; overflow-x: hidden">
<div style="position: relative; width: {w}px; height: {h}px">
<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" style="position: absolute; left: 0; top: 0" aria-hidden="true">
{portrait_map_illustration()}
</svg>
{labels_markup(LANDMARK_LABELS_P, font_px=16, pad="5px 12px")}
{stones_markup(STONES_P, small=56, big=68, check_px=26, lock_px=22, number_px=30, lessons=rows)}
<div style="position: absolute; left: {ox - 186}px; top: {oy - 62}px; width: 84px; height: 95px">
{otto("wave", 84, "{{accent}}", "Otto the otter waving")}
</div>
</div>
</div>
{map_header("phone", shells)}
{card}
</div>SHEETS'''
    return _page("Ripples: river trail map, phone", body, "phone", 390, 844, mods, sel, sheet, fresh, badges)


def map_tablet_portrait(sheet=None, fresh=False):
    rows, mods, sel, shells, badges = _variant(fresh)
    scale = round(834 / 1194, 4)
    body = f'''<div style="position: relative; width: 834px; height: 1194px; box-sizing: border-box; display: flex; flex-direction: column; overflow: hidden; background: #F3EAD2; {FONT_BODY}; color: {INK}">
<div style="padding: 20px 24px 16px">
{map_header("portrait", shells)}
</div>
{scaled_stage(scale, lessons=rows)}
<div style="flex: 1; min-height: 0; box-sizing: border-box; padding: 28px 24px 32px; display: grid; grid-template-columns: 250px minmax(0, 1fr); gap: 24px; align-items: center">
<div style="display: flex; flex-direction: column; align-items: center; gap: 18px">
{speech_bubble(TEASER_FRESH if fresh else TEASER, tail="down", tail_at=115, extra="align-self: stretch")}
{otto("wave", 150, "{{accent}}", "Otto the otter waving")}
</div>
{_card("portrait", "", pad="30px 32px", title_px=36, body_px=20, btn_h=72, btn_px=28)}
</div>
</div>SHEETS'''
    return _page("Ripples: river trail map, tablet portrait", body, "portrait", 834, 1194, mods, sel, sheet, fresh, badges)


def map_desktop(sheet=None, fresh=False):
    rows, mods, sel, shells, badges = _variant(fresh)
    scale = 0.84
    body = f'''<div style="position: relative; width: 1440px; height: 900px; box-sizing: border-box; display: flex; flex-direction: column; overflow: hidden; background: #EADFC6; {FONT_BODY}; color: {INK}">
<div style="padding: 20px 40px">
{map_header("desktop", shells)}
</div>
<div style="flex: 1; min-height: 0; display: flex; align-items: center; gap: 24px; padding: 0 40px 28px">
{scaled_stage(scale, "border-radius: 32px; box-shadow: 0 8px 0 rgba(43,33,24,0.12)", lessons=rows)}
<aside style="flex: 1; min-width: 0; height: {round(834 * scale)}px; display: flex; flex-direction: column; justify-content: flex-end; gap: 20px">
<div style="display: flex; flex-direction: column; align-items: center; gap: 16px">
{speech_bubble(TEASER_FRESH if fresh else TEASER, tail="down", tail_at=150, pad="16px 18px", font_px=18, extra="align-self: stretch")}
{otto("wave", 130, "{{accent}}", "Otto the otter waving")}
</div>
{_card("desktop", "", pad="24px 24px", title_px=28)}
</aside>
</div>
</div>SHEETS'''
    return _page("Ripples: river trail map, desktop", body, "desktop", 1440, 900, mods, sel, sheet, fresh, badges)


MAPS = {"phone": map_phone, "portrait": map_tablet_portrait, "landscape": map_landscape, "desktop": map_desktop}
MAP_NAMES = {"phone": "MapPhone", "portrait": "MapTabletPortrait", "landscape": "Main", "desktop": "MapDesktop"}


def builders():
    out = {}
    for bp, fn in MAPS.items():
        sfx = board("", bp)[:-8]
        out[MAP_NAMES[bp] + ".dc.html"] = fn
        out[f"MapSettings{sfx}.dc.html"] = lambda fn=fn: fn("settings")
        out[f"MapBadges{sfx}.dc.html"] = lambda fn=fn: fn("medals")
        out[f"MapBadgesEmpty{sfx}.dc.html"] = lambda fn=fn: fn("medals", fresh=True)
    return out
