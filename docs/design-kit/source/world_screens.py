"""Map artboards for the lesson groups (one landscape and one phone artboard per group).

A group module (e.g. world_markets) provides: ID, NUMBER, TITLE, CURRENT, lesson_rows(),
landscape_illustration(), STONES_L, LABELS_L, ZONES, portrait_illustration(), PORTRAIT_H, STONES_P, LABELS_P.
Overlays (top bar, stone card, Otto and his bubble) match the original Main and MapPhone artboards.
"""
import json

from components import MAP_CSS, labels_markup, speech_bubble, stone_card, stones_markup
from parts import FONT_BODY, INK, otto
from flow import FOCUS_CSS
from screens import page, size_props
from ui import SHEET_CSS, map_header, medal_sheet, settings_sheet, with_sheets

PHONE_SHEET_TOP = 560     # approximate top of the stone sheet in the 844 px phone viewport
PHONE_STONE_SCREEN_Y = 300  # where the current stone lands on screen after the initial scroll


def _script(group, scroll_to=None):
    mods = [{"n": n, "title": t, "place": p, "status": s, "blurb": b, "best": (2 if n % 4 == 0 else 3) if s == "done" else 0}
            for n, t, p, s, _, b in group.lesson_rows()]
    mods_js = json.dumps(mods, ensure_ascii=False).replace("'", "\\u0027")
    scroll = ""
    if scroll_to is not None:
        scroll = f'''
    vals.scrollRef = (el) => {{
      if (el && !this.scrolled) {{
        this.scrolled = true;
        el.scrollTop = {scroll_to};
      }}
    }};'''
    return f'''class Component extends DCLogic {{
  constructor(props) {{
    super(props);
    this.state = {{ selected: {group.CURRENT} }};
  }}
  renderVals() {{
    const accent = this.props.accent ?? '#C24E2E';
    const mods = {mods_js};
    const shadow = {{ done: '#C9962A', locked: '#B3A890', current: '#7E3119' }};
    const vals = {{ accent: accent }};
    mods.forEach((m) => {{
      const base = '0 6px 0 ' + shadow[m.status];
      const on = this.state.selected === m.n;
      vals['ring' + m.n] = on ? base + ', 0 0 0 6px #FFFDF7, 0 0 0 10px #2B2118' : base;
      vals['pick' + m.n] = () => this.setState({{ selected: m.n }});
    }});
    const s = mods[this.state.selected - 1];
    vals.sel = Object.assign({{}}, s, {{
      slots: [1, 2, 3].map((i) => ({{ full: i <= s.best, empty: i > s.best }})),
      isDone: s.status === 'done',
      isCurrent: s.status === 'current',
      isLocked: s.status === 'locked'
    }});{scroll}
    return vals;
  }}
}}'''


def _card(group, style, lesson_href, **kw):
    n = len(group.LESSONS)
    return (stone_card(style, **kw).replace("LESSON_HREF", lesson_href)
            .replace("Lesson {{ sel.n }} of 8", f"Lesson {{{{ sel.n }}}} of {n}")
            .replace("Finish lesson 4 to open this stone", f"Finish lesson {group.CURRENT} to open this stone"))


CSS = "\n".join([MAP_CSS, SHEET_CSS, FOCUS_CSS])


def _sheets(bp):
    parents = "ParentFactsPhone.dc.html" if bp == "phone" else "ParentFacts.dc.html"
    return settings_sheet(bp, "map", parents_href=parents) + "\n" + medal_sheet(bp)


def _rows(group):
    return [(n, t, p, s) for n, t, p, s, _, _ in group.lesson_rows()]


def map_landscape(group, teaser):
    body = f'''<div style="position: relative; width: 1194px; height: 834px; overflow: hidden; background: #F3EAD2; {FONT_BODY}; color: {INK}">
<svg width="1194" height="834" viewBox="0 0 1194 834" style="position: absolute; left: 0; top: 0" aria-hidden="true">
{group.landscape_illustration()}
</svg>
{labels_markup(group.LABELS_L)}
{stones_markup(group.STONES_L, lessons=_rows(group))}
<div style="position: absolute; left: 990px; top: 300px; width: 104px; height: 117px">
{otto("wave", 104, "{{accent}}", "Otto the otter waving")}
</div>
{speech_bubble(teaser, extra="position: absolute; left: 972px; top: 424px; width: 206px")}

<div style="position: absolute; left: 24px; top: 20px; right: 24px">
{map_header("landscape")}
</div>

{_card(group, "position: absolute; left: 24px; bottom: 24px; width: 430px", "Story.dc.html")}
{_sheets("landscape")}
</div>'''
    return page(f"Ripples: {group.TITLE} map", body, with_sheets(_script(group)), size_props(1194, 834), CSS)


def map_phone(group, teaser):
    w, h = 390, group.PORTRAIT_H
    cy = group.STONES_P[group.CURRENT - 1][1]
    scroll_to = max(0, min(h - 844, cy - PHONE_STONE_SCREEN_Y))
    otto_overlay = (f'<div style="position: absolute; right: 14px; top: -84px; width: 84px; height: 95px">\n'
                    f'{otto("wave", 84, "{{accent}}", "Otto the otter waving")}\n</div>\n'
                    + speech_bubble(teaser, tail="right", tail_at=22, pad="10px 12px", font_px=14, radius=16,
                                    extra="position: absolute; right: 108px; top: -86px; width: 178px"))
    sheet = (_card(group, "position: absolute; left: 0; right: 0; bottom: 0", "StoryPhone.dc.html", pad="10px 20px 34px",
                   title_px=24, body_px=16, btn_h=56, btn_px=22, radius=28, tag_px=14)
             .replace("border-radius: 28px; background: #FFFDF7; box-shadow: 0 6px 0 rgba(43,33,24,0.14)",
                      "border-radius: 28px 28px 0 0; background: #FFFDF7; box-shadow: 0 -6px 24px rgba(43,33,24,0.16)")
             .replace('<div style="display: flex; align-items: center; justify-content: space-between; gap: 12px">',
                      otto_overlay + '\n<div style="width: 40px; height: 5px; margin: 0 auto 2px; border-radius: 999px; background: #E3D7BD" aria-hidden="true"></div>\n'
                      '<div style="display: flex; align-items: center; justify-content: space-between; gap: 12px">', 1))
    body = f'''<div style="position: relative; width: 390px; height: 844px; overflow: hidden; background: #F3EAD2; {FONT_BODY}; color: {INK}">
<div ref="{{{{ scrollRef }}}}" style="position: absolute; inset: 0; overflow-y: auto; overflow-x: hidden">
<div style="position: relative; width: {w}px; height: {h}px">
<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" style="position: absolute; left: 0; top: 0" aria-hidden="true">
{group.portrait_illustration()}
</svg>
{labels_markup(group.LABELS_P, font_px=16, pad="5px 12px")}
{stones_markup(group.STONES_P, small=56, big=68, check_px=26, lock_px=22, number_px=30, lessons=_rows(group))}
</div>
</div>

{map_header("phone")}

{sheet}
{_sheets("phone")}
</div>'''
    return page(f"Ripples: {group.TITLE} map, phone", body, with_sheets(_script(group, scroll_to)), size_props(390, 844), CSS)


def group_data(group):
    """The entry for content/lessons.json: stone and label positions for both map sizes."""
    rows = group.lesson_rows()
    return {
        "id": group.ID, "number": group.NUMBER, "title": group.TITLE,
        "lessons": [{"n": n, "slug": slug, "title": t, "place": p, "summary": b,
                     "map": {"x": group.STONES_L[n - 1][0], "y": group.STONES_L[n - 1][1]},
                     "mapPortrait": {"x": group.STONES_P[n - 1][0], "y": group.STONES_P[n - 1][1]}}
                    for n, t, p, _, slug, b in rows],
        "map": {
            "size": {"width": 1194, "height": 834},
            "background": f"assets/illustrations/map-{group.ID}.svg",
            "labels": [{"name": t, "x": x, "y": y} for t, x, y in group.LABELS_L],
            "overlayZones": {k: {"x1": a, "y1": b, "x2": c, "y2": d} for k, (a, b, c, d) in group.ZONES.items()},
        },
        "mapPortrait": {
            "size": {"width": 390, "height": group.PORTRAIT_H},
            "background": f"assets/illustrations/map-{group.ID}-portrait.svg",
            "labels": [{"name": t, "x": x, "y": y} for t, x, y in group.LABELS_P],
            "scrollCurrentStoneToScreenY": PHONE_STONE_SCREEN_Y,
        },
    }
