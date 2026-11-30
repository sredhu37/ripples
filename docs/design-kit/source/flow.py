"""Lesson flow, steps 1 to 3: Story, Toy and the three Questions (two choice questions, then the toy question).

Every screen shares one frame: the lesson header with the step bar, Otto with his line, one card, and the
bottom actions. The settings sheet (gear) is part of every frame.
"""
import json
import re

from components import story_panels, storm_divider
from lesson_content import LESSON
from parts import FONT_BODY, FONT_HEAD, INK, STROKE_ICONS, apple, icon, otter_buyer, shell
from scene import SCENE_CSS, SCENE_METHOD, scene_box
from screens import page, size_props
from ui import (BP, MUTED, SAFE_BOTTOM, SHEET_CSS, SHEET_METHOD, TALL, TEAL, board, disabled, hint, lesson_header,
                otto_block, primary, secondary, settings_sheet, sheet_state)

M = {
    "phone": {"pad": f"12px 16px {SAFE_BOTTOM}px", "gap": 12, "h": 56, "px": 22, "card": "12px", "radius": 24},
    "portrait": {"pad": "24px 24px 32px", "gap": 18, "h": 72, "px": 28, "card": "22px", "radius": 32},
    "landscape": {"pad": "22px 32px 28px", "gap": 18, "h": 72, "px": 28, "card": "20px 22px", "radius": 32},
    "desktop": {"pad": "28px 80px 36px", "gap": 22, "h": 76, "px": 28, "card": "24px 28px", "radius": 32},
}
CARD = "box-sizing: border-box; background: #FFFDF7; box-shadow: 0 6px 0 rgba(43,33,24,0.12)"
FOCUS_CSS = "button:focus-visible,a:focus-visible{outline:4px solid #1F6B7A;outline-offset:3px}"
FLOW_CSS = "\n".join([SCENE_CSS, SHEET_CSS])


def H(name):
    return "{{ " + name + " }}"


def js(obj):
    return json.dumps(obj, ensure_ascii=False).replace("'", "\\u0027")


def icon_path(name):
    return "".join(re.findall(r'd="([^"]+)"', STROKE_ICONS[name]))


# ---------------------------------------------------------------- frame

def card(bp, inner, style=""):
    m = M[bp]
    return f'<section style="{CARD}; flex: 1; min-width: 0; min-height: 0; padding: {m["card"]}; border-radius: {m["radius"]}px; display: flex; flex-direction: column; gap: {12 if bp == "phone" else 16}px; {style}">\n{inner}\n</section>'


def actions(bp, left="", right=""):
    if bp == "phone":
        return (f'<div style="flex-shrink: 0; display: flex; flex-direction: column; align-items: stretch; gap: 10px">\n'
                f'{left}\n{right}\n</div>')
    return (f'<div style="flex-shrink: 0; display: flex; align-items: center; justify-content: flex-end; gap: 18px; padding-bottom: 6px">\n'
            f'<div style="flex: 1; min-width: 0; display: flex; align-items: center; gap: 16px">{left}</div>\n{right}\n</div>')


def frame(bp, step, main_card, bottom, title, script, poses=("point", "think", "wave", "cheer", "encourage"), lesson=LESSON,
          css="", otto=True):
    b, m = BP[bp], M[bp]
    direction = "column" if bp in TALL else "row"
    body = f'''<div style="position: relative; width: {b["w"]}px; height: {b["h"]}px; box-sizing: border-box; padding: {m["pad"]}; display: flex; flex-direction: column; gap: {m["gap"]}px; overflow: hidden; background: #F3EAD2; {FONT_BODY}; color: {INK}">
{lesson_header(bp, step, lesson)}
<main style="flex: 1; min-height: 0; display: flex; flex-direction: {direction}; gap: {m["gap"] + 6}px">
{otto_block(bp, poses) if otto else ""}
{main_card}
</main>
{bottom}
{settings_sheet(bp, "lesson", restart_href=board("Story", bp))}
</div>'''
    return page(title, body, script, size_props(b["w"], b["h"]), "\n".join([FOCUS_CSS, FLOW_CSS, css]))


def script(state, body, methods="", sheet=None):
    """A component script with the sheet state merged in."""
    return f'''class Component extends DCLogic {{
  constructor(props) {{
    super(props);
    this.state = {{ {state}, {sheet_state(sheet)} }};
  }}
  renderVals() {{
    const accent = this.props.accent ?? '#C24E2E';
    const pose = (p) => ({{ point: p === 'point', think: p === 'think', wave: p === 'wave', cheer: p === 'cheer', encourage: p === 'encourage' }});
{body}
    Object.assign(vals, this.sheetVals());
    return vals;
  }}
{methods}{SHEET_METHOD}}}'''


# ---------------------------------------------------------------- 1. Story

BEATS = LESSON["story"]["beats"]
FRESH = {1: ["stall", "sun"], 2: ["apples"], 3: ["otters"], 4: ["tag"], 5: ["storm"], 6: ["gone", "sun"], 7: ["tag"]}


def beat_dots(bp):
    size = 10 if bp == "phone" else 12
    return (f'<div style="display: flex; align-items: center; justify-content: center; gap: 10px; flex-shrink: 0">\n'
            f'<div style="display: flex; gap: 6px" aria-hidden="true"><sc-for list="{H("dots")}" as="d" hint-placeholder-count="7">'
            f'<span style="display: block; height: {size}px; border-radius: 999px; {H("d.style")}"></span></sc-for></div>\n'
            f'<span style="font-size: {14 if bp == "phone" else 16}px; font-weight: 800; color: {MUTED}">{H("beatNum")} of {len(BEATS)}</span>\n</div>')


def story(bp, beat, sheet=None):
    m = M[bp]
    inner = f'''<h2 style="margin: 0; {FONT_HEAD}; font-size: {18 if bp == "phone" else 24}px; font-weight: 600">{LESSON["story"]["title"]}</h2>
{scene_box("flex: 1; min-height: 0")}
{beat_dots(bp)}'''
    back_on = secondary("Back", m["h"], m["px"] - 2, onclick="back", style="flex-shrink: 0" + ("; padding: 0 18px" if bp == "phone" else ""))
    back_off = (f'<button disabled aria-disabled="true" style="display: flex; align-items: center; gap: 8px; height: {m["h"]}px; padding: 0 {18 if bp == "phone" else 26}px; '
                f'box-sizing: border-box; border-radius: 24px; border: 3px dashed #E3D3AE; background: transparent; {FONT_HEAD}; font-size: {m["px"] - 2}px; '
                f'font-weight: 600; color: #9C8B6E; flex-shrink: 0">{icon("arrow-left", m["px"] - 2, "#9C8B6E", 3)}Back</button>')
    grow = "flex: 1" if bp == "phone" else "min-width: 220px"
    nav = (f'<sc-if value="{H("first")}" hint-placeholder-val="{{{{ {"true" if beat == 1 else "false"} }}}}">{back_off}</sc-if>\n'
           f'<sc-if value="{H("notFirst")}" hint-placeholder-val="{{{{ {"false" if beat == 1 else "true"} }}}}">{back_on}</sc-if>\n'
           f'<sc-if value="{H("notLast")}" hint-placeholder-val="{{{{ true }}}}">{primary("Next", m["h"], m["px"], onclick="next", style=grow)}</sc-if>\n'
           f'<sc-if value="{H("last")}" hint-placeholder-val="{{{{ false }}}}">{primary("Next", m["h"], m["px"], href=board("Toy", bp), style=grow)}</sc-if>')
    if bp == "phone":
        bottom = f'<div style="flex-shrink: 0; display: flex; gap: 10px">\n{nav}\n</div>'
    else:
        bottom = actions(bp, "", f'<div style="display: flex; gap: 16px">\n{nav}\n</div>')
    body = f'''    const beats = {js([{"line": b["line"], "pose": b["pose"]} for b in BEATS])};
    const fresh = {js(FRESH)};
    const b = this.state.beat;
    const n = beats.length;
    const apples = b >= 6 ? 3 : b >= 2 ? 10 : 0;
    const otters = b >= 3 ? 10 : 0;
    const price = b >= 7 ? '?' : b >= 4 ? 2 : null;
    const vals = {{
      accent: accent,
      line: beats[b - 1].line,
      pose: pose(beats[b - 1].pose),
      sc: this.scene({{ stall: true, apples: apples, spots: b >= 6 ? 10 : 0, otters: otters, price: price, storm: b === 5, stormDone: b >= 6, fresh: fresh[b] }}),
      sceneLabel: 'Clara\\u0027s apple stall' + (apples ? ', ' + apples + ' apples' : '') + (otters ? ', ' + otters + ' otters' : '') + (price ? ', price ' + price + ' shells' : '') + (b === 5 ? ', a storm over the orchard' : ''),
      beatNum: b,
      dots: beats.map((x, i) => ({{ style: 'width: ' + (i + 1 === b ? 28 : 12) + 'px; background: ' + (i + 1 < b ? '#E0A23B' : i + 1 === b ? accent : '#E3D7BD') + ';' }})),
      first: b === 1, notFirst: b > 1, last: b === n, notLast: b < n,
      next: () => this.setState({{ beat: Math.min(n, b + 1) }}),
      back: () => this.setState({{ beat: Math.max(1, b - 1) }})
    }};'''
    sc = script(f"beat: {beat}", body, SCENE_METHOD, sheet)
    return frame(bp, 1, card(bp, inner), bottom, "Ripples: story", sc)


# ---------------------------------------------------------------- 2. Toy and the toy question share the steppers

def stepper(bp, label, value, dec, inc, dec_style, inc_style, glyph, less, more):
    phone = bp == "phone"
    s = 48 if phone else 56
    btn = ("width: {s}px; height: {s}px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; border-radius: 18px; "
           "border: 3px solid #E3D3AE; background: #FFFFFF; box-shadow: 0 4px 0 #D6C49B; cursor: pointer; padding: 0; ").format(s=s)
    return f'''<div role="group" aria-label="{label}" style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px; padding: {"10px 10px" if phone else "12px 16px"}; border-radius: 20px; background: #F7F1E2">
<span style="display: flex; align-items: center; gap: 6px; font-size: {13 if phone else 16}px; font-weight: 800; line-height: 1.2; color: {MUTED}"><span style="display: flex; flex-shrink: 0">{glyph}</span><span>{label}</span></span>
<div style="display: flex; align-items: center; justify-content: space-between; gap: 6px">
<button aria-label="{less}" onClick="{H(dec)}" style="{btn}{H(dec_style)}">{icon("minus", 26, INK, 3.4)}</button>
<output aria-live="polite" style="{FONT_HEAD}; font-size: {30 if phone else 38}px; font-weight: 700; line-height: 1; min-width: 1.4em; text-align: center">{H(value)}</output>
<button aria-label="{more}" onClick="{H(inc)}" style="{btn}{H(inc_style)}">{icon("plus", 26, INK, 3.4)}</button>
</div>
</div>'''


def steppers(bp):
    g = 20 if bp == "phone" else 22
    a = stepper(bp, LESSON["toy"]["applesLabel"], "apples", "decA", "incA", "decAStyle", "incAStyle", apple(g), "Fewer apples", "More apples")
    o = stepper(bp, LESSON["toy"]["ottersLabel"], "otters", "decO", "incO", "decOStyle", "incOStyle", otter_buyer(g), "Fewer otters", "More otters")
    return a, o


def price_panel(bp):
    phone = bp == "phone"
    return f'''<div role="status" aria-label="One apple costs {H("price")} shells" style="flex: 1; min-width: 0; display: flex; {"align-items: center; gap: 12px" if phone else "flex-direction: column; gap: 6px"}; padding: {"10px 14px" if phone else "12px 16px"}; border-radius: 20px; background: #FBEFCB">
<span style="font-size: {13 if phone else 16}px; font-weight: 800; color: {MUTED}; white-space: nowrap">{LESSON["toy"]["priceLabel"]}</span>
<div style="display: flex; align-items: center; gap: 10px">
<span class="price-pop" style="{FONT_HEAD}; font-size: {30 if phone else 38}px; font-weight: 700; line-height: 1">{H("price")}</span>
<span style="display: flex; flex-wrap: wrap; gap: 2px; max-width: {130 if phone else 150}px" aria-hidden="true"><sc-for list="{H("priceShells")}" as="p" hint-placeholder-count="2">{shell(18 if phone else 22)}</sc-for></span>
</div>
</div>'''


STEPPER_JS = '''    const st = this.state;
    const lock = !!st.locked;
    const clamp = (x) => Math.max(1, Math.min(10, x));
    const set = (k, d) => () => { const v = clamp(st[k] + d); if (!lock && v !== st[k]) this.setState({ [k]: v, tried: true }); };
    const dim = (off) => off || lock ? 'opacity: 0.4; cursor: default;' : '';
    const stepVals = {
      apples: st.apples, otters: st.otters,
      decA: set('apples', -1), incA: set('apples', 1), decO: set('otters', -1), incO: set('otters', 1),
      decAStyle: dim(st.apples <= 1), incAStyle: dim(st.apples >= 10), decOStyle: dim(st.otters <= 1), incOStyle: dim(st.otters >= 10)
    };'''


def toy_card(bp, extra_panel):
    a, o = steppers(bp)
    phone = bp == "phone"
    if phone:
        controls = (f'<div style="display: flex; gap: 8px; flex-shrink: 0">\n{a}\n{o}\n</div>\n'
                    f'<div style="display: flex; flex-shrink: 0">\n{extra_panel}\n</div>')
    else:
        controls = f'<div style="display: flex; gap: 14px; flex-shrink: 0">\n{a}\n{o}\n{extra_panel}\n</div>'
    return scene_box("flex: 1; min-height: 0") + "\n" + controls


def toy(bp, tried):
    m = M[bp]
    t = LESSON["toy"]
    inner = f'''<h2 style="margin: 0; {FONT_HEAD}; font-size: {18 if bp == "phone" else 24}px; font-weight: 600">Play with the apple stall</h2>
{toy_card(bp, price_panel(bp))}'''
    grow = "" if bp == "phone" else "min-width: 220px"
    ready = (f'<sc-if value="{H("tried")}" hint-placeholder-val="{{{{ {str(tried).lower()} }}}}">{primary(t["ready"], m["h"], m["px"], href=board("Lesson", bp), style=grow)}</sc-if>\n'
             f'<sc-if value="{H("notTried")}" hint-placeholder-val="{{{{ {str(not tried).lower()} }}}}">{disabled(t["ready"], m["h"], m["px"], style=grow)}</sc-if>')
    tip = f'<sc-if value="{H("notTried")}" hint-placeholder-val="{{{{ {str(not tried).lower()} }}}}">{hint(t["readyHint"], 15 if bp == "phone" else 18, "justify-content: center" if bp == "phone" else "")}</sc-if>'
    bottom = actions(bp, tip, ready)
    body = f'''{STEPPER_JS}
    const p = this.price(st.apples, st.otters);
    const vals = Object.assign(stepVals, {{
      accent: accent,
      line: st.tried ? {js(t["lineTried"])} : {js(t["line"])},
      pose: pose(st.tried ? 'cheer' : 'point'),
      price: p,
      priceShells: Array.from({{ length: p }}, () => ({{}})),
      sc: this.scene({{ stall: true, apples: st.apples, spots: 10, otters: st.otters, price: p }}),
      sceneLabel: 'Clara\\u0027s apple stall: ' + st.apples + ' apples, ' + st.otters + ' otters want one, one apple costs ' + p + ' shells',
      tried: !!st.tried, notTried: !st.tried
    }});'''
    start = (4, 10) if tried else (t["start"]["apples"], t["start"]["otters"])
    sc = script(f"apples: {start[0]}, otters: {start[1]}, tried: {str(tried).lower()}", body, SCENE_METHOD)
    return frame(bp, 2, card(bp, inner), bottom, "Ripples: toy", sc)


# ---------------------------------------------------------------- 3. Questions

def question_chip(bp, n_hole="qn", fixed=None):
    """'Question n of 3' with three dots: done (filled), current (accent, wider), to come (pale)."""
    px = 14 if bp == "phone" else 16
    label = f"Question {fixed} of 3" if fixed else f"Question {H(n_hole)} of 3"
    if fixed:
        dots = "".join(f'<span style="display: block; height: 10px; width: {22 if i == fixed else 10}px; border-radius: 999px; '
                       f'background: {"{{accent}}" if i == fixed else "#E0A23B" if i < fixed else "#E3D7BD"}"></span>' for i in (1, 2, 3))
    else:
        dots = f'<sc-for list="{H("qdots")}" as="d" hint-placeholder-count="3"><span style="display: block; height: 10px; border-radius: 999px; {H("d.style")}"></span></sc-for>'
    return (f'<span style="display: inline-flex; align-items: center; gap: 10px; padding: 6px 14px; border-radius: 999px; background: #F7F1E2; '
            f'font-size: {px}px; font-weight: 800; color: {INK}; white-space: nowrap; flex-shrink: 0">{label}'
            f'<span style="display: flex; gap: 4px" aria-hidden="true">{dots}</span></span>')


QDOTS_JS = '''      qdots: [1, 2, 3].map((i) => ({ style: 'width: ' + (i === Q ? 22 : 10) + 'px; background: ' + (i < Q ? '#E0A23B' : i === Q ? accent : '#E3D7BD') + ';' })),'''

CHOICE_LOOK = {
    "idle": "background: #FFFFFF; border: 3px solid #E3D3AE; box-shadow: 0 8px 0 #D6C49B;",
    "right": "background: #E3F1F3; border: 3px solid #1F6B7A; box-shadow: 0 8px 0 #1F6B7A;",
    "wrong": "background: #FBEFCB; border: 3px dashed #B8860B; box-shadow: 0 8px 0 #D6B15A;",
    "faded": "background: #FFFFFF; border: 3px solid #E3D3AE; box-shadow: 0 8px 0 #D6C49B; opacity: 0.5;",
}
ROW_CHOICE = ("display: flex; align-items: center; gap: 14px; padding: 0 18px; border-radius: 26px; cursor: pointer; "
              "font-family: Nunito, sans-serif; color: #2B2118; ")
TILE_CHOICE = ("display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 8px 6px; "
               "border-radius: 22px; cursor: pointer; font-family: Nunito, sans-serif; color: #2B2118; height: 108px; ")


def choice_buttons(icon_circle, icon_px, label_px, note_px):
    return f'''<sc-for list="{H("choices")}" as="c" hint-placeholder-count="3">
<button onClick="{H("c.pick")}" style="{H("c.style")}">
<span style="width: {icon_circle}px; height: {icon_circle}px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: {H("c.iconBg")}">
<svg width="{icon_px}" height="{icon_px}" viewBox="0 0 24 24" fill="none" stroke="{INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{H("c.icon")}"/></svg>
</span>
<span style="display: flex; flex-direction: column; align-items: {H("c.align")}; gap: 2px; text-align: {H("c.textAlign")}">
<span style="{FONT_HEAD}; font-size: {label_px}px; font-weight: 600; line-height: 1.1">{H("c.label")}</span>
<sc-if value="{H("c.showNote")}" hint-placeholder-val="{{{{ false }}}}"><span style="display: flex; align-items: center; gap: 4px; font-size: {note_px}px; font-weight: 800; color: {H("c.noteColor")}">{H("c.note")}</span></sc-if>
</span>
</button>
</sc-for>'''


def question_card(bp):
    phone = bp == "phone"
    kw = {"phone": dict(icon_px=21, gap=3, pad=9, title_px=15, label_px=12, tag_px=15, inner_gap=5, tag_pad="5px 8px", radius=16, shell_px=18),
          "portrait": dict(icon_px=42, gap=9, title_px=23, label_px=16, tag_px=23),
          "landscape": dict(icon_px=30, gap=7, pad=14, inner_gap=7, title_px=20, tag_px=20),
          "desktop": dict(icon_px=34, gap=8, pad=18, title_px=22, label_px=16, tag_px=21)}[bp]
    before, after = story_panels(**kw)
    div_w, cloud, arrow = {"phone": (26, 26, 20), "portrait": (72, 60, 40), "landscape": (64, 52, 34), "desktop": (80, 64, 40)}[bp]
    q_px = {"phone": 19, "portrait": 27, "landscape": 25, "desktop": 28}[bp]
    return f'''<div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap">
<h2 style="margin: 0; {FONT_HEAD}; font-size: {17 if phone else 22}px; font-weight: 600">The apple stall</h2>
{question_chip(bp)}
</div>
<div style="flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0, 1fr) {div_w}px minmax(0, 1fr); gap: {6 if phone else 14}px; align-items: center">
{before}
{storm_divider(cloud, arrow)}
{after}
</div>
<p style="margin: 0; {FONT_HEAD}; font-size: {q_px}px; font-weight: 600; text-align: center; text-wrap: balance">{H("question")}</p>'''


def questions_js(qs):
    out = []
    for q in qs:
        out.append({"question": q["question"], "intro": q["intro"],
                    "choices": [{"id": c["id"], "label": c["label"], "icon": icon_path(c["icon"]), "correct": c["correct"], "line": c["line"],
                                 "iconBg": {"arrow-up": "#FBEFCB", "arrow-down": "#E3F1F3", "equals": "#EFE7D6"}[c["icon"]]}
                                for c in q["choices"]]})
    return js(out)


def lesson(bp, q=1, picked=None):
    """Questions 1 and 2: the choice screen. Next after question 2 goes to the toy question."""
    m = M[bp]
    phone = bp == "phone"
    base = TILE_CHOICE if phone else ROW_CHOICE
    if bp == "portrait":
        base = base.replace("gap: 14px; padding: 0 18px", "gap: 12px; padding: 0 14px")
    notes = ("Right!", "Try again") if phone else ("Yes, that is right!", "Not quite, try again")
    sizes = {"phone": (40, 24, 16, 12), "portrait": (52, 28, 22, 14), "landscape": (56, 30, 24, 15), "desktop": (62, 34, 26, 15)}[bp]
    nxt_style = "flex: 1" if phone else "height: 100%"
    nxt = (f'<sc-if value="{H("solvedQ1")}" hint-placeholder-val="{{{{ false }}}}">{primary("Next", m["h"], m["px"], onclick="nextQ", style=nxt_style)}</sc-if>\n'
           f'<sc-if value="{H("solvedQ2")}" hint-placeholder-val="{{{{ false }}}}">{primary("Next", m["h"], m["px"], href=board("Question3", bp), style=nxt_style)}</sc-if>\n'
           f'<sc-if value="{H("unsolved")}" hint-placeholder-val="{{{{ true }}}}">{disabled("Next", m["h"], m["px"], style=nxt_style)}</sc-if>')
    if phone:
        bottom = (f'<div role="group" aria-label="Your answer" style="flex-shrink: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px">\n'
                  f'{choice_buttons(*sizes)}\n<div style="grid-column: 1 / -1; display: flex; margin-top: 6px">\n{nxt}\n</div>\n</div>')
    elif bp == "portrait":
        bottom = (f'<div role="group" aria-label="Your answer" style="flex-shrink: 0; display: flex; flex-direction: column; gap: 18px">\n'
                  f'<div style="height: 104px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px">\n{choice_buttons(*sizes)}\n</div>\n'
                  f'<div style="display: flex">{nxt.replace("height: 100%", "flex: 1")}</div>\n</div>')
    else:
        h = 112 if bp == "landscape" else 120
        bottom = (f'<div role="group" aria-label="Your answer" style="height: {h}px; flex-shrink: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)) {200 if bp == "landscape" else 240}px; gap: 16px; padding-bottom: 8px">\n'
                  f'{choice_buttons(*sizes)}\n<div style="display: flex; align-items: stretch">{nxt}</div>\n</div>')
    align, text_align = ("center", "center") if phone else ("flex-start", "left")
    body = f'''    const Qs = {questions_js([x for x in LESSON["questions"] if x["kind"] == "choice"])};
    const Q = this.state.q;
    const q = Qs[Q - 1];
    const picked = this.state.picked;
    const hit = q.choices.find((c) => c.id === picked);
    const solved = !!hit && hit.correct;
    const look = {js(CHOICE_LOOK)};
    const fill = (n, full) => Array.from({{ length: n }}, () => ({{ full: full, gone: !full }}));
    const vals = {{
      accent: accent,
      line: hit ? hit.line : q.intro,
      pose: pose(!hit ? 'point' : solved ? 'cheer' : 'encourage'),
      question: q.question,
      qn: Q,
{QDOTS_JS}
      choices: q.choices.map((c) => {{
        const mine = picked === c.id;
        const state = mine ? (c.correct ? 'right' : 'wrong') : (solved ? 'faded' : 'idle');
        return Object.assign({{}}, c, {{
          style: {js(base)} + look[state],
          align: {js(align)}, textAlign: {js(text_align)},
          showNote: mine, note: c.correct ? {js(notes[0])} : {js(notes[1])}, noteColor: c.correct ? '#1F6B7A' : '#7A4B00',
          pick: () => {{ if (!solved) this.setState({{ picked: c.id }}); }}
        }});
      }}),
      solvedQ1: solved && Q === 1, solvedQ2: solved && Q === 2, unsolved: !solved,
      nextQ: () => this.setState({{ q: 2, picked: null }}),
      beforeApples: fill(10, true), afterApples: fill(3, true).concat(fill(7, false)),
      beforeOtters: fill(10, true), afterOtters: fill(10, true)
    }};'''
    sc = script(f"q: {q}, picked: {js(picked)}", body)
    return frame(bp, 3, card(bp, question_card(bp)), bottom, "Ripples: questions", sc)


def toy_question(bp, phase="waiting"):
    """Question 3: change the picture so the price goes down, then Check. Phases: waiting, hint, right."""
    m = M[bp]
    phone = bp == "phone"
    t = next(x for x in LESSON["questions"] if x["kind"] == "toy")
    q_px = {"phone": 17, "portrait": 24, "landscape": 22, "desktop": 24}[bp]
    fb_px = 14 if phone else 17
    feedback = f'''<div role="status" style="flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: center; gap: 6px; padding: {"10px 14px" if phone else "12px 16px"}; border-radius: 20px; {H("fb.style")}">
<sc-if value="{H("fb.waiting")}" hint-placeholder-val="{{{{ {str(phase == "waiting").lower()} }}}}">
<span style="font-size: {13 if phone else 16}px; font-weight: 800; color: {MUTED}">{LESSON["toy"]["priceLabel"]}</span>
<span style="{FONT_HEAD}; font-size: {30 if phone else 38}px; font-weight: 700; line-height: 1">? shells</span>
</sc-if>
<sc-if value="{H("fb.hint")}" hint-placeholder-val="{{{{ {str(phase == "hint").lower()} }}}}">
<span style="display: flex; align-items: center; gap: 8px; {FONT_HEAD}; font-size: {fb_px + 3}px; font-weight: 600">One apple costs {H("price")} shells</span>
<span style="font-size: {fb_px}px; font-weight: 800; line-height: 1.3">{t["hint"]}</span>
</sc-if>
<sc-if value="{H("fb.right")}" hint-placeholder-val="{{{{ {str(phase == "right").lower()} }}}}">
<span style="display: flex; align-items: center; gap: 8px; {FONT_HEAD}; font-size: {fb_px + 3}px; font-weight: 600; color: {TEAL}">{icon("check", 24, TEAL, 3.2)}{t["right"]}</span>
<span style="font-size: {fb_px}px; font-weight: 800; line-height: 1.3">Now one apple costs {H("price")} shells.</span>
</sc-if>
</div>'''
    inner = f'''<div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap">
{question_chip(bp, fixed=3)}
<p style="flex: 1 1 260px; margin: 0; {FONT_HEAD}; font-size: {q_px}px; font-weight: 600; line-height: 1.2; text-wrap: balance">{t["question"]}</p>
</div>
{toy_card(bp, feedback)}'''
    grow = "" if phone else "min-width: 220px"
    saved = (f'<span role="status" style="display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 999px; background: #E3F1F3; '
             f'font-size: {14 if phone else 16}px; font-weight: 800; color: {TEAL}; {"align-self: center" if phone else ""}">{icon("medal", 20, TEAL, 2.4)}{t["saved"]}</span>')
    right_side = (
        f'<sc-if value="{H("canCheck")}" hint-placeholder-val="{{{{ false }}}}">{primary(t["check"], m["h"], m["px"], onclick="check", arrow=False, style=grow, bg="#1F6B7A", shadow="#134650")}</sc-if>\n'
        f'<sc-if value="{H("cannotCheck")}" hint-placeholder-val="{{{{ {str(phase == "waiting").lower()} }}}}">{disabled(t["check"], m["h"], m["px"], style=grow, arrow=False)}</sc-if>\n'
        f'<sc-if value="{H("fb.hint")}" hint-placeholder-val="{{{{ {str(phase == "hint").lower()} }}}}">{secondary(t["retry"], m["h"], m["px"] - 2, onclick="retry", icon_name="restart", style=grow)}</sc-if>\n'
        f'<sc-if value="{H("fb.right")}" hint-placeholder-val="{{{{ {str(phase == "right").lower()} }}}}">{primary("Next", m["h"], m["px"], href=board("RealLife", bp), style=grow)}</sc-if>')
    left = (f'<sc-if value="{H("cannotCheck")}" hint-placeholder-val="{{{{ {str(phase == "waiting").lower()} }}}}">{hint(t["waitingHint"], 15 if phone else 18, "justify-content: center" if phone else "")}</sc-if>\n'
            f'<sc-if value="{H("fb.right")}" hint-placeholder-val="{{{{ {str(phase == "right").lower()} }}}}">{saved}</sc-if>')
    bottom = actions(bp, left, right_side)
    start = t["start"]
    a0, o0 = {"waiting": (start["apples"], start["otters"]), "hint": (2, 10), "right": (8, 10)}[phase]
    body = f'''{STEPPER_JS}
    const ph = st.phase;
    const p0 = this.price({start["apples"]}, {start["otters"]});
    const p = this.price(st.apples, st.otters);
    const changed = st.apples !== {start["apples"]} || st.otters !== {start["otters"]};
    const vals = Object.assign(stepVals, {{
      accent: accent,
      line: ph === 'right' ? {js(t["rightLine"])} : ph === 'hint' ? {js(t["hintLine"])} : {js(t["intro"])},
      pose: pose(ph === 'right' ? 'cheer' : ph === 'hint' ? 'encourage' : 'think'),
      price: p,
      sc: this.scene({{ stall: true, stormDone: true, apples: st.apples, spots: 10, otters: st.otters,
                        price: ph === 'waiting' ? '?' : p, arrow: ph === 'right' ? 'down' : null, fresh: ph === 'right' ? ['arrow'] : [] }}),
      sceneLabel: 'Clara\\u0027s apple stall: ' + st.apples + ' apples, ' + st.otters + ' otters want one' + (ph === 'waiting' ? ', price hidden' : ', one apple costs ' + p + ' shells'),
      fb: {{ waiting: ph === 'waiting', hint: ph === 'hint', right: ph === 'right',
             style: ph === 'right' ? 'background: #E3F1F3; box-shadow: inset 0 0 0 3px #1F6B7A;' : ph === 'hint' ? 'background: #FBEFCB; box-shadow: inset 0 0 0 3px #E0A23B;' : 'background: #FBEFCB;' }},
      canCheck: ph === 'waiting' && changed, cannotCheck: ph === 'waiting' && !changed,
      check: () => this.setState({{ phase: p < p0 ? 'right' : 'hint', locked: true }}),
      retry: () => this.setState({{ phase: 'waiting', locked: false, apples: {start["apples"]}, otters: {start["otters"]} }})
    }});'''
    locked = "true" if phase != "waiting" else "false"
    sc = script(f"apples: {a0}, otters: {o0}, phase: '{phase}', locked: {locked}", body, SCENE_METHOD)
    return frame(bp, 3, card(bp, inner), bottom, "Ripples: question 3", sc)


def builders():
    out = {}
    for bp in BP:
        out[board("Story", bp)] = lambda bp=bp: story(bp, 2)
        out[board("StoryLate", bp)] = lambda bp=bp: story(bp, 6)
        out[board("LessonSettings", bp)] = lambda bp=bp: story(bp, 2, "settings")
        out[board("Toy", bp)] = lambda bp=bp: toy(bp, False)
        out[board("ToyTried", bp)] = lambda bp=bp: toy(bp, True)
        out[board("Lesson", bp)] = lambda bp=bp: lesson(bp)
        out[board("Question3", bp)] = lambda bp=bp: toy_question(bp, "waiting")
        out[board("Question3Hint", bp)] = lambda bp=bp: toy_question(bp, "hint")
        out[board("Question3Right", bp)] = lambda bp=bp: toy_question(bp, "right")
    return out
