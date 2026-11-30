"""Lesson flow, steps 4 and 5 (In real life, Meanwhile for History lessons, Ask Dad), Lesson complete in its
four states, and the parent fact card in the Parents area.
"""
import random

from flow import FOCUS_CSS, H, M, actions, card, frame, js, script
from lesson_content import LESSON, MEANWHILE
from parts import FONT_BODY, FONT_HEAD, INK, icon, otto
from screens import page, size_props
from ui import BP, MUTED, SAFE_BOTTOM, TEAL, board, medal, primary, shell_row

PANEL = "border-radius: 22px; background: #F7F1E2"


def confetti(w, h, n, seed, avoid=None):
    rnd = random.Random(seed)
    colors = ["#F2C14E", "#F0A58A", "#9FD7E0", "#FFFDF7", "#E8735A"]
    out = []
    for i in range(n):
        x, y = rnd.randint(12, w - 24), rnd.randint(12, h - 24)
        if avoid and avoid[0] < x < avoid[2] and avoid[1] < y < avoid[3]:
            y = min(h - 24, y + (avoid[3] - avoid[1]))
        pw, ph = rnd.choice([(10, 16), (12, 12), (8, 18)])
        radius = "50%" if pw == ph else "3px"
        out.append(f'<span class="confetti" style="position: absolute; left: {x}px; top: {y}px; width: {pw}px; height: {ph}px; '
                   f'border-radius: {radius}; background: {colors[i % 5]}; transform: rotate({rnd.randint(-50, 50)}deg); '
                   f'animation-delay: -{rnd.randint(0, 30) / 10}s"></span>')
    return '<div aria-hidden="true">\n' + "\n".join(out) + "\n</div>"


def rings(w, h, cx, cy, radii):
    circles = "".join(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="{o}"/>'
                      for r, o in zip(radii, [0.16, 0.11, 0.08, 0.05]))
    return f'<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" style="position: absolute; left: 0; top: 0" aria-hidden="true">{circles}</svg>'


# ---------------------------------------------------------------- 4. In real life

def _berry(x, y, s=1.0):
    return (f'<g transform="translate({x} {y}) scale({s})"><path d="M0 -14 C -14 -14, -18 0, -11 10 C -6 17, 0 21, 0 21 C 0 21, 6 17, 11 10 C 18 0, 14 -14, 0 -14 Z" fill="#D2453A"/>'
            '<path d="M-9 -15 L -3 -11 L 0 -19 L 3 -11 L 9 -15 L 6 -9 L -6 -9 Z" fill="#6FA765"/>'
            + "".join(f'<circle cx="{dx}" cy="{dy}" r="1.3" fill="#FBEFCB"/>' for dx, dy in [(-6, -3), (4, -4), (-2, 4), (7, 4), (-7, 7), (1, 12)]) + '</g>')


def seasons_svg():
    full = [(70 + c * 34 + (r % 2) * 17, 120 - r * 22) for r in range(3) for c in range(4 - (r == 2))]
    few = [(352, 120), (392, 114)]
    basket = lambda x: (f'<path d="M{x} 118 h 168 l -14 52 h -140 z" fill="#C98B4E"/><path d="M{x + 8} 136 h 152 M{x + 14} 154 h 140" stroke="#A86B32" stroke-width="3"/>')
    snow = "".join(f'<path d="M{x} {y - 9} V{y + 9} M{x - 8} {y - 5} L{x + 8} {y + 5} M{x - 8} {y + 5} L{x + 8} {y - 5}" stroke="#7FA6C2" stroke-width="2.4" stroke-linecap="round"/>'
                   for x, y in [(440, 36), (300, 52), (480, 78)])
    return f'''<svg viewBox="0 0 520 190" style="display: block; width: 100%; height: auto" role="img" aria-label="A full basket of strawberries in summer, and only two strawberries in winter">
<rect x="0" y="0" width="254" height="190" rx="20" fill="#FBEFCB"/><rect x="266" y="0" width="254" height="190" rx="20" fill="#E3F1F3"/>
<circle cx="210" cy="40" r="20" fill="#F2C14E"/>{snow}
{"".join(_berry(x, y) for x, y in full)}{basket(44)}
{"".join(_berry(x, y) for x, y in few)}{basket(310)}
</svg>'''


def real_life(bp):
    m = M[bp]
    r = LESSON["realLife"]
    phone = bp == "phone"
    labels = (f'<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 8px; text-align: center; font-size: {14 if phone else 17}px; font-weight: 800; color: {MUTED}">'
              f'<span>Summer: lots</span><span>Winter: a few</span></div>')
    pic = f'<div style="{"" if phone else "flex: 1; min-width: 0;"} display: flex; flex-direction: column; justify-content: center">{seasons_svg()}{labels}</div>'
    text = f'''<div style="{"" if phone else "flex: 1; min-width: 0;"} display: flex; flex-direction: column; justify-content: center; gap: {10 if phone else 16}px">
<span style="display: inline-flex; align-self: flex-start; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 999px; background: #E3F1F3; font-size: {14 if phone else 16}px; font-weight: 800; color: {TEAL}">{icon("globe", 18, TEAL, 2.4)}In real life</span>
<h2 style="margin: 0; {FONT_HEAD}; font-size: {26 if phone else 36}px; font-weight: 600; line-height: 1.1; text-wrap: balance">{r["title"]}</h2>
<p style="margin: 0; font-size: {18 if phone else 23}px; font-weight: 700; line-height: 1.5; text-wrap: pretty">{r["text"]}</p>
</div>'''
    layout = "flex-direction: column; justify-content: center" if bp in ("phone", "portrait") else "flex-direction: row; align-items: center"
    inner = f'<div style="flex: 1; min-height: 0; display: flex; {layout}; gap: {18 if phone else 36}px">\n{pic}\n{text}\n</div>'
    bottom = actions(bp, "", primary("Next", m["h"], m["px"], href=board("AskDad", bp), style="" if phone else "min-width: 220px"))
    body = f'''    const vals = {{ accent: accent, line: {js(r["line"])}, pose: pose('point') }};'''
    return frame(bp, 4, card(bp, inner), bottom, "Ripples: in real life", script("step: 4", body))


# ---------------------------------------------------------------- 4b. Meanwhile (History lessons only)

def meanwhile(bp, year):
    m = M[bp]
    phone = bp == "phone"
    d = MEANWHILE
    years = d["years"]
    t_px = 24 if phone else 32
    control = f'''<div style="display: flex; align-items: center; gap: {10 if phone else 16}px">
<button aria-label="Earlier year" onClick="{H("prev")}" style="width: {52 if phone else 60}px; height: {52 if phone else 60}px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; border-radius: 20px; border: 3px solid #E3D3AE; background: #FFFFFF; box-shadow: 0 4px 0 #D6C49B; cursor: pointer; {H("prevStyle")}">{icon("arrow-left", 28, INK, 3)}</button>
<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 8px">
<output aria-live="polite" style="text-align: center; {FONT_HEAD}; font-size: {34 if phone else 44}px; font-weight: 700; line-height: 1">{H("year")}</output>
<div aria-hidden="true" style="position: relative; height: 18px">
<div style="position: absolute; left: 0; right: 0; top: 7px; height: 4px; border-radius: 999px; background: #E3D7BD"></div>
<sc-for list="{H("ticks")}" as="t" hint-placeholder-count="{len(years)}"><span style="position: absolute; top: 4px; width: 10px; height: 10px; margin-left: -5px; border-radius: 50%; {H("t.style")}"></span></sc-for>
<span style="position: absolute; top: -1px; width: 20px; height: 20px; margin-left: -10px; border-radius: 50%; background: {{{{accent}}}}; box-shadow: 0 0 0 4px #FFFDF7; left: {H("pos")}"></span>
</div>
<div aria-hidden="true" style="display: flex; justify-content: space-between; font-size: 13px; font-weight: 800; color: {MUTED}"><span>{years[0]}</span><span>{years[-1]}</span></div>
</div>
<button aria-label="Later year" onClick="{H("next")}" style="width: {52 if phone else 60}px; height: {52 if phone else 60}px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; border-radius: 20px; border: 3px solid #E3D3AE; background: #FFFFFF; box-shadow: 0 4px 0 #D6C49B; cursor: pointer; {H("nextStyle")}">{icon("arrow-right", 28, INK, 3)}</button>
</div>'''
    places = (f'<ul aria-label="Places" style="margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 6px">'
              f'<sc-for list="{H("places")}" as="p" hint-placeholder-count="6"><li aria-label="{H("p.aria")}" style="display: flex; align-items: center; gap: 6px; '
              f'padding: 5px 12px 5px 8px; border-radius: 999px; font-size: {13 if phone else 15}px; font-weight: 800; {H("p.style")}">'
              f'<span style="width: 12px; height: 12px; border-radius: 50%; box-sizing: border-box; {H("p.dot")}"></span>{H("p.name")}</li></sc-for></ul>')
    cols = 1 if phone else 3
    entries = f'''<sc-if value="{H("hasEntries")}" hint-placeholder-val="{{{{ {"true" if year in d["entries"] else "false"} }}}}">
<ul style="margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat({cols}, minmax(0, 1fr)); gap: {10 if phone else 14}px">
<sc-for list="{H("entries")}" as="e" hint-placeholder-count="3"><li style="display: flex; flex-direction: column; gap: 6px; padding: {"12px 14px" if phone else "16px 18px"}; {PANEL}">
<span style="{FONT_HEAD}; font-size: {17 if phone else 20}px; font-weight: 600; color: {TEAL}">{H("e.place")}</span>
<span style="font-size: {15 if phone else 18}px; font-weight: 700; line-height: 1.4">{H("e.text")}</span></li></sc-for>
</ul>
</sc-if>
<sc-if value="{H("noEntries")}" hint-placeholder-val="{{{{ {"false" if year in d["entries"] else "true"} }}}}">
<div style="display: flex; align-items: center; gap: 14px; padding: {"14px" if phone else "20px 22px"}; border-radius: 22px; border: 3px dashed #E3D3AE">
{otto("think", 56 if phone else 70, "{{accent}}")}
<p style="margin: 0; font-size: {16 if phone else 20}px; font-weight: 800; line-height: 1.4; color: {MUTED}">{d["empty"]}</p>
</div>
</sc-if>'''
    inner = f'''<div style="display: flex; flex-direction: column; gap: 4px">
<h2 style="margin: 0; {FONT_HEAD}; font-size: {t_px}px; font-weight: 600; line-height: 1.1">{d["title"]}</h2>
<p style="margin: 0; font-size: {15 if phone else 19}px; font-weight: 700; color: {MUTED}">{d["text"]}</p>
</div>
{control}
{places}
<div style="flex: 1; min-height: 0; overflow-y: auto">
{entries}
</div>'''
    bottom = actions(bp, "", primary("Next", m["h"], m["px"], href=board("AskDad", bp), style="" if phone else "min-width: 220px"))
    data = {str(y): v for y, v in d["entries"].items()}
    body = f'''    const years = {js(years)};
    const data = {js(data)};
    const all = {js(d["places"])};
    const i = this.state.yi;
    const y = years[i];
    const list = data[String(y)] || [];
    const has = (p) => list.some((e) => e.place === p);
    const vals = {{
      accent: accent,
      line: list.length ? 'Look what else was happening in ' + y + '!' : 'Hmm, nothing for ' + y + ' yet. Try another year!',
      pose: pose(list.length ? 'point' : 'think'),
      year: y,
      pos: (100 * i / (years.length - 1)) + '%',
      ticks: years.map((t, k) => ({{ style: 'left: ' + (100 * k / (years.length - 1)) + '%; background: ' + (data[String(t)] ? '#1F6B7A' : '#E3D7BD') + ';' }})),
      places: all.map((p) => ({{ name: p, aria: p + (has(p) ? ', has a story this year' : ', nothing this year'),
        style: has(p) ? 'background: #E3F1F3; color: #1F6B7A;' : 'background: #F7F1E2; color: #6B5A48;',
        dot: has(p) ? 'background: #1F6B7A;' : 'border: 2px solid #9C8B6E;' }})),
      entries: list, hasEntries: list.length > 0, noEntries: list.length === 0,
      prev: () => this.setState({{ yi: Math.max(0, i - 1) }}), next: () => this.setState({{ yi: Math.min(years.length - 1, i + 1) }}),
      prevStyle: i === 0 ? 'opacity: 0.4;' : '', nextStyle: i === years.length - 1 ? 'opacity: 0.4;' : ''
    }};'''
    return frame(bp, 4, card(bp, inner), bottom, "Ripples: meanwhile", script(f"yi: {years.index(year)}", body),
                 lesson=d["lesson"])


# ---------------------------------------------------------------- 5. Ask Dad

def ask_dad(bp):
    m = M[bp]
    a = LESSON["askDad"]
    phone = bp == "phone"
    inner = f'''<div style="flex: 1; min-height: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: {16 if phone else 24}px; text-align: center; padding: {"8px" if phone else "12px 40px"}">
<span style="width: {72 if phone else 96}px; height: {72 if phone else 96}px; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: #FBEFCB">{icon("chat", 40 if phone else 52, INK, 2.2)}</span>
<span style="font-size: {15 if phone else 18}px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: {TEAL}">Ask a grown-up</span>
<p style="margin: 0; max-width: 680px; {FONT_HEAD}; font-size: {28 if phone else 40}px; font-weight: 600; line-height: 1.25; text-wrap: balance">{a["question"]}</p>
<p style="margin: 0; font-size: {16 if phone else 19}px; font-weight: 700; color: {MUTED}">Talk about it together. Then press Finish.</p>
</div>'''
    bottom = actions(bp, "", primary(a["finish"], m["h"], m["px"], href=board("Celebration", bp), style="" if phone else "min-width: 220px"))
    body = f'''    const vals = {{ accent: accent, line: {js(a["line"])}, pose: pose('wave') }};'''
    return frame(bp, 5, card(bp, inner), bottom, "Ripples: ask dad", script("step: 5", body))


# ---------------------------------------------------------------- Lesson complete

C = LESSON["completion"]
STATES = {
    "first": {"best": 2, "gain": 2, "again": False, "end": False},
    "best": {"best": 3, "gain": 1, "again": True, "end": False},
    "again": {"best": 2, "gain": 0, "again": True, "end": False},
    "mapend": {"best": 3, "gain": 3, "again": False, "end": True},
}
MAP_END = {"number": 12, "subline": "You found out why some jobs pay more.",
           "takeaway": "When only a few otters can do a job, that job pays more shells.", "chip": "Rare skill, more shells",
           "next": {"map": "Governments", "number": 1, "title": "Why Government?", "place": "Village Well"}}
KICK = "font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: #1F6B7A"
CCARD = "box-sizing: border-box; border-radius: 26px; background: #FFFDF7; box-shadow: 0 6px 0 rgba(0,0,0,0.18)"
CELEB_CSS = ("@keyframes confetti-float{0%,100%{translate:0 0}50%{translate:6px 14px}}\n.confetti{animation:confetti-float 3s ease-in-out infinite}\n"
             "@keyframes shell-in{0%{transform:scale(0) rotate(-30deg)}70%{transform:scale(1.2)}100%{transform:none}}\n"
             ".reward-shells svg{animation:shell-in .45s cubic-bezier(.2,.9,.3,1.4) both}\n"
             ".reward-shells svg:nth-child(2){animation-delay:.25s}.reward-shells svg:nth-child(3){animation-delay:.5s}\n"
             "@keyframes chip-in{0%{transform:translateY(8px) scale(.6);opacity:0}100%{transform:none;opacity:1}}\n.gain-chip{animation:chip-in .5s .85s both}\n"
             "@keyframes medal-in{0%{transform:scale(.4) rotate(-20deg);opacity:0}70%{transform:scale(1.08) rotate(4deg)}100%{transform:none;opacity:1}}\n"
             ".medal-in{animation:medal-in .7s cubic-bezier(.2,.9,.3,1.3) both}\n"
             "@media (prefers-reduced-motion: reduce){.confetti,.reward-shells svg,.gain-chip,.medal-in{animation:none}}")


def _copy(st):
    if st["end"]:
        return MAP_END["number"], MAP_END["subline"], MAP_END["takeaway"], MAP_END["chip"]
    return LESSON["number"], C["subline"], C["takeaway"], C["takeawayChip"]


def reward_card(st, size="l"):
    medal_px, title_px, shell_px = {"s": (64, 22, 30), "m": (84, 28, 38), "l": (92, 30, 40)}[size]
    n = _copy(st)[0]
    badge = C["badgeAgain"] if st["again"] else C["badge"]
    return f'''<section aria-label="Reward" style="{CCARD}; padding: {"16px 18px" if size == "s" else "22px 26px"}; display: flex; align-items: center; gap: {14 if size == "s" else 20}px">
<div class="medal-in" style="flex-shrink: 0">{medal(medal_px, "markets", n, True, f"Markets badge for lesson {n}")}</div>
<div style="display: flex; flex-direction: column; gap: 8px; min-width: 0">
<span style="{FONT_HEAD}; font-size: {title_px}px; font-weight: 700; line-height: 1.1">{badge}</span>
<div class="reward-shells" style="display: flex">{shell_row(st["best"], shell_px)}</div>
</div>
</section>'''


def unlock_card(st, size="l"):
    stone_px, title_px = {"s": (48, 19), "m": (58, 22), "l": (64, 23)}[size]
    if st["end"]:
        nx = MAP_END["next"]
        kicker, num, title = "New map unlocked", nx["number"], nx["title"]
    else:
        nx = C["next"]
        kicker, num, title = "New lesson unlocked", nx["number"], nx["title"]
    return f'''<section aria-label="{kicker}" style="{CCARD}; padding: {"16px 18px" if size == "s" else "22px 26px"}; display: flex; align-items: center; gap: {14 if size == "s" else 18}px">
<span style="width: {stone_px}px; height: {stone_px}px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; border-radius: 48% 52% 46% 54% / 55% 48% 52% 45%; background: {{{{accent}}}}; box-shadow: 0 5px 0 #7E3119; {FONT_HEAD}; font-size: {round(stone_px * 0.45)}px; font-weight: 700; color: #FFFFFF" aria-hidden="true">{num}</span>
<div style="display: flex; flex-direction: column; gap: 3px; min-width: 0">
<span style="font-size: {13 if size == "s" else 15}px; {KICK}">{kicker}</span>
<span style="{FONT_HEAD}; font-size: {title_px}px; font-weight: 600; line-height: 1.15">{title}</span>
</div>
</section>'''


def learned_card(st, text_px=26, pad="26px 28px"):
    _, _, takeaway, _ = _copy(st)
    return (f'<section aria-label="What you learned" style="{CCARD}; padding: {pad}; display: flex; flex-direction: column; gap: 12px">\n'
            f'<span style="font-size: 14px; {KICK}">What you learned</span>\n'
            f'<p style="margin: 0; {FONT_HEAD}; font-size: {text_px}px; font-weight: 600; line-height: 1.3; text-wrap: pretty">{takeaway}</p>\n</section>')


def headline(st, title_px, sub_px):
    return (f'<div style="display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center">\n'
            f'<h1 style="margin: 0; {FONT_HEAD}; font-size: {title_px}px; font-weight: 700; color: #FFFFFF; line-height: 1.05">{C["headline"]}</h1>\n'
            f'<p style="margin: 0; font-size: {sub_px}px; font-weight: 800; color: #E3F1F3">{_copy(st)[1]}</p>\n</div>')


def otto_cheer(width):
    return (f'<div style="display: flex; flex-direction: column; align-items: center">\n{otto("cheer", width, "{{accent}}", "Otto cheering")}\n'
            f'<div style="width: {round(width * 0.7)}px; height: {round(width * 0.065)}px; margin-top: -{round(width * 0.035)}px; '
            f'border-radius: 50%; background: rgba(0,0,0,0.16)" aria-hidden="true"></div>\n</div>')


def buttons(bp, height=72, font_px=26, stacked=False, style=""):
    play = (f'<a href="{board("Story", bp)}" style="display: flex; align-items: center; justify-content: center; gap: 10px; height: {height}px; padding: 0 30px; '
            f'border-radius: 24px; background: #FFFDF7; box-shadow: 0 7px 0 #134650; {FONT_HEAD}; font-size: {font_px}px; font-weight: 600; '
            f'color: {INK}; text-decoration: none">{icon("restart", font_px - 2, INK, 2.8)}Play again</a>')
    back = (f'<a href="{BP[bp]["map"]}" style="display: flex; align-items: center; justify-content: center; gap: 12px; height: {height}px; '
            f'padding: 0 36px; border-radius: 24px; background: {{{{accent}}}}; box-shadow: 0 7px 0 #7E3119; {FONT_HEAD}; font-size: {font_px}px; '
            f'font-weight: 600; color: #FFFFFF; text-decoration: none">Back to the map{icon("arrow-right", font_px, "#FFFFFF", 3)}</a>')
    layout = "flex-direction: column; gap: 14px" if stacked else "justify-content: center; gap: 20px"
    return f'<div style="display: flex; {layout}; {style}">\n{back + chr(10) + play if stacked else play + chr(10) + back}\n</div>'


CELEB_SCRIPT = '''class Component extends DCLogic {
  renderVals() {
    return { accent: this.props.accent ?? '#C24E2E' };
  }
}'''


def celebration(bp, state):
    st = STATES[state]
    b = BP[bp]
    w, h = b["w"], b["h"]
    root = f'position: relative; width: {w}px; height: {h}px; overflow: hidden; background: #1F6B7A; {FONT_BODY}; color: {INK}'
    if bp == "phone":
        inner = f'''{rings(w, h, 195, 230, [100, 160, 220, 280])}
{confetti(w, h, 16, 11, avoid=(40, 30, 350, 120))}
<div style="position: relative; height: 100%; box-sizing: border-box; padding: 36px 16px {SAFE_BOTTOM}px; display: flex; flex-direction: column; gap: 12px">
{headline(st, 38, 17)}
<div style="align-self: center">{otto_cheer(112)}</div>
{reward_card(st, "s")}
{unlock_card(st, "s")}
{learned_card(st, 17, "14px 18px")}
{buttons(bp, 56, 22, stacked=True, style="margin-top: auto")}
</div>'''
    elif bp == "portrait":
        inner = f'''{rings(w, h, 417, 400, [170, 260, 350, 440])}
{confetti(w, h, 30, 5, avoid=(150, 50, 690, 200))}
<div style="position: relative; height: 100%; box-sizing: border-box; padding: 56px 48px; display: flex; flex-direction: column; justify-content: center; gap: 28px">
{headline(st, 60, 24)}
<div style="align-self: center">{otto_cheer(250)}</div>
{reward_card(st, "m")}
{unlock_card(st, "m")}
{learned_card(st)}
{buttons(bp, style="margin-top: 8px")}
</div>'''
    else:
        desk = bp == "desktop"
        inner = f'''{rings(w, h, w // 2, 460, [170, 260, 350, 450])}
{confetti(w, h, 40 if desk else 34, 3 if desk else 7, avoid=(w // 2 - 290, 40, w // 2 + 290, 200))}
<div style="position: relative; height: 100%; box-sizing: border-box; padding: {"48px 100px" if desk else "44px 56px"}; display: flex; flex-direction: column; justify-content: center; gap: {40 if desk else 30}px">
{headline(st, 68 if desk else 58, 26 if desk else 24)}
<div style="display: grid; grid-template-columns: minmax(0, 1fr) {300 if desk else 250}px minmax(0, 1fr); gap: {40 if desk else 28}px; align-items: center">
{learned_card(st, 28 if desk else 25, "30px 32px" if desk else "24px 26px")}
{otto_cheer(290 if desk else 240)}
<div style="display: flex; flex-direction: column; gap: 20px">
{reward_card(st, "l" if desk else "m")}
{unlock_card(st, "l" if desk else "m")}
</div>
</div>
{buttons(bp)}
</div>'''
    body = f'<div style="{root}">\n{inner}\n</div>'
    return page("Ripples: lesson complete", body, CELEB_SCRIPT, size_props(w, h), FOCUS_CSS + "\n" + CELEB_CSS)


# ---------------------------------------------------------------- Parents: fact card

def parent_facts(bp):
    b = BP[bp]
    w, h = b["w"], b["h"]
    phone = bp == "phone"
    pf = LESSON["parentFacts"]
    two = bp in ("landscape", "desktop")
    pad = {"phone": f"16px 16px {SAFE_BOTTOM}px", "portrait": "28px 40px", "landscape": "24px 40px", "desktop": "32px 120px"}[bp]
    t_px = 15 if phone else 17
    claims = "\n".join(
        f'''<li style="display: flex; gap: 12px; padding: {"12px 0" if phone else "14px 0"}; border-top: 1.5px solid #E8E0CE">
<span style="width: 28px; height: 28px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: #E3F1F3; font-size: 14px; font-weight: 800; color: {TEAL}">{i}</span>
<div style="display: flex; flex-direction: column; gap: 6px; min-width: 0">
<span style="font-size: {t_px}px; font-weight: 700; line-height: 1.45">{c["text"]}</span>
<a href="{c["url"]}" target="_blank" rel="noopener" style="align-self: flex-start; display: inline-flex; align-items: center; gap: 6px; font-size: {13 if phone else 14}px; font-weight: 800; color: {TEAL}; text-decoration: underline; text-underline-offset: 3px">{c["source"]}{icon("link-out", 14, TEAL, 2.4)}</a>
</div>
</li>''' for i, c in enumerate(pf["claims"], 1))
    simp = "\n".join(f'<li style="display: flex; gap: 10px; font-size: {t_px}px; font-weight: 700; line-height: 1.45"><span aria-hidden="true" style="width: 8px; height: 8px; margin-top: 9px; flex-shrink: 0; border-radius: 50%; background: #E0A23B"></span><span>{s}</span></li>' for s in pf["simplified"])
    section = f"box-sizing: border-box; padding: {'16px 18px' if phone else '22px 26px'}; border-radius: 20px; background: #FFFFFF; border: 1.5px solid #E8E0CE"
    facts = f'''<section aria-labelledby="facts-h" style="{section}; {"flex: 1.4; min-width: 0; overflow-y: auto" if two else ""}">
<h2 id="facts-h" style="margin: 0 0 4px; {FONT_HEAD}; font-size: {20 if phone else 24}px; font-weight: 600">Facts behind this lesson</h2>
<p style="margin: 0 0 10px; font-size: {13 if phone else 15}px; font-weight: 700; color: {MUTED}">Each claim links to its source.</p>
<ol style="margin: 0; padding: 0; list-style: none">
{claims}
</ol>
</section>'''
    side = f'''<div style="{"flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 18px" if two else "display: flex; flex-direction: column; gap: 14px"}">
<section aria-labelledby="simp-h" style="box-sizing: border-box; padding: {"16px 18px" if phone else "22px 26px"}; border-radius: 20px; background: #FBF3DC">
<h2 id="simp-h" style="margin: 0 0 12px; {FONT_HEAD}; font-size: {20 if phone else 24}px; font-weight: 600">What we simplified for a child</h2>
<ul style="margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 10px">
{simp}
</ul>
</section>
<section aria-labelledby="talk-h" style="{section}; display: flex; gap: 14px; align-items: flex-start">
<span style="width: 44px; height: 44px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: #F7F1E2">{icon("chat", 24, INK, 2.2)}</span>
<div style="display: flex; flex-direction: column; gap: 4px">
<h2 id="talk-h" style="margin: 0; font-size: {13 if phone else 14}px; {KICK}">Your child will ask you</h2>
<p style="margin: 0; font-size: {t_px + 1}px; font-weight: 800; line-height: 1.4">{LESSON["askDad"]["question"]}</p>
</div>
</section>
</div>'''
    back = (f'<a href="{b["map"]}" style="display: flex; align-items: center; gap: 6px; height: {48 if phone else 52}px; padding: 0 18px 0 12px; border-radius: 999px; '
            f'background: #FFFFFF; border: 1.5px solid #E8E0CE; {FONT_BODY}; font-size: {16 if phone else 18}px; font-weight: 800; color: {INK}; text-decoration: none; flex-shrink: 0">'
            f'{icon("arrow-left", 22, INK, 2.8)}Back</a>')
    header = f'''<header style="display: flex; align-items: center; gap: {12 if phone else 18}px; flex-shrink: 0">
{back}
<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px">
<span style="display: flex; align-items: center; gap: 6px; font-size: {13 if phone else 15}px; {KICK}">{icon("unlock", 16, TEAL, 2.6)}Parents</span>
<h1 style="margin: 0; {FONT_HEAD}; font-size: {22 if phone else 30}px; font-weight: 600; line-height: 1.15">{LESSON["title"]}</h1>
</div>
<span style="display: flex; align-items: center; gap: 6px; padding: 6px 14px; border-radius: 999px; background: #E3F1F3; font-size: {13 if phone else 15}px; font-weight: 800; color: {TEAL}; white-space: nowrap">{LESSON["groupTitle"]} · Stone {LESSON["number"]}</span>
</header>'''
    if phone:
        header = header.replace(f'<span style="display: flex; align-items: center; gap: 6px; padding: 6px 14px; border-radius: 999px; background: #E3F1F3; font-size: 13px; font-weight: 800; color: {TEAL}; white-space: nowrap">{LESSON["groupTitle"]} · Stone {LESSON["number"]}</span>', "")
    content = (f'<div style="flex: 1; min-height: 0; display: flex; gap: 22px">\n{facts}\n{side}\n</div>' if two else
               f'<div style="flex: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 14px">\n{facts}\n{side}\n</div>')
    body = f'''<div style="position: relative; width: {w}px; height: {h}px; box-sizing: border-box; padding: {pad}; display: flex; flex-direction: column; gap: {14 if phone else 22}px; overflow: hidden; background: #F6F1E6; {FONT_BODY}; color: {INK}">
{header}
{content}
</div>'''
    return page("Ripples: parents, lesson facts", body, CELEB_SCRIPT, size_props(w, h), FOCUS_CSS)


def builders():
    out = {}
    for bp in BP:
        out[board("RealLife", bp)] = lambda bp=bp: real_life(bp)
        out[board("Meanwhile", bp)] = lambda bp=bp: meanwhile(bp, 1600)
        out[board("MeanwhileEmpty", bp)] = lambda bp=bp: meanwhile(bp, 1610)
        out[board("AskDad", bp)] = lambda bp=bp: ask_dad(bp)
        out[board("Celebration", bp)] = lambda bp=bp: celebration(bp, "first")
        out[board("CelebrationBest", bp)] = lambda bp=bp: celebration(bp, "best")
        out[board("CelebrationAgain", bp)] = lambda bp=bp: celebration(bp, "again")
        out[board("CelebrationMapEnd", bp)] = lambda bp=bp: celebration(bp, "mapend")
        out[board("ParentFacts", bp)] = lambda bp=bp: parent_facts(bp)
    return out
