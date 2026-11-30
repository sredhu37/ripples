"""Map and story-diagram pieces shared by every breakpoint (phone, tablet portrait, tablet landscape, desktop).

Each function returns .dc.html markup. Sizes are parameters so the same piece serves every layout;
the defaults reproduce the tablet landscape design.
"""
import json

from parts import (FONT_HEAD, INK, LANDMARK_LABELS, LESSONS, apple, apple_gone, icon, map_illustration, otter_buyer,
                   shell, shell_slot, storm)

PILL = "background: #FFFDF7; box-shadow: 0 4px 0 rgba(43,33,24,0.12)"
STONE_SHAPE = "border-radius: 48% 52% 46% 54% / 55% 48% 52% 45%"
BEST = {1: 3, 2: 2, 3: 3}  # sample best scores (shells out of 3) for the done stones on the original map
MODS = [{"n": n, "title": t, "place": p, "status": s, "blurb": b, "best": BEST.get(n, 0)} for n, t, p, s, _, _, b in LESSONS]


# ---------------------------------------------------------------- map pieces

def stones_markup(coords, small=64, big=84, check_px=30, lock_px=26, number_px=36, lessons=None):
    """Stepping-stone buttons at centre `coords` (list of (x, y)), in lesson order.
    `lessons` rows are (n, title, place, status, ...); defaults to the original 8-stone map."""
    out = []
    for (n, title, _, status, *_), (cx, cy) in zip(lessons or LESSONS, coords):
        size = big if status == "current" else small
        base = (f"position: absolute; left: {cx - size // 2}px; top: {cy - size // 2}px; width: {size}px; height: {size}px; "
                f"{STONE_SHAPE}; border: none; padding: 0; cursor: pointer; display: flex; align-items: center; justify-content: center")
        label = {"done": "finished", "current": "up next", "locked": "locked"}[status]
        attrs = f'aria-label="Lesson {n}: {title}, {label}" onClick="{{{{ pick{n} }}}}"'
        if status == "done":
            out.append(f'<button {attrs} style="{base}; background: #F2C14E; box-shadow: {{{{ ring{n} }}}}">{icon("check", check_px, INK, 3)}</button>')
        elif status == "locked":
            out.append(f'<button {attrs} style="{base}; background: #DDD4C3; box-shadow: {{{{ ring{n} }}}}">{icon("lock", lock_px, "#5B4C3C", 2.4)}</button>')
        else:
            ring = ('<span class="ripple%CLS%" style="position: absolute; inset: -6px; border-radius: 50%; '
                    'border: 4px solid {{accent}}" aria-hidden="true"></span>')
            out.append(f'<button {attrs} style="{base}; background: {{{{accent}}}}; box-shadow: {{{{ ring{n} }}}}; {FONT_HEAD}; '
                       f'font-size: {number_px}px; font-weight: 700; color: #FFFFFF">'
                       f'{ring.replace("%CLS%", "")}{ring.replace("%CLS%", " ripple-late")}{n}</button>')
    return "\n".join(out)


def labels_markup(labels, font_px=18, pad="6px 14px"):
    return "\n".join(
        f'<div style="position: absolute; left: {x}px; top: {y}px; padding: {pad}; border-radius: 999px; background: #FFFDF7; '
        f'box-shadow: 0 3px 0 rgba(43,33,24,0.12); {FONT_HEAD}; font-size: {font_px}px; font-weight: 600; color: {INK}; white-space: nowrap">{t}</div>'
        for t, x, y in labels)


SCALED_LABELS = [(t, 572 if t == "Town Hall" else x, y) for t, x, y in LANDMARK_LABELS]


def landscape_stage(label_px=18, labels=LANDMARK_LABELS, lessons=None):
    """The 1194 x 834 map: illustration, landmark labels and stones (no Otto, no chrome).
    Scaled-down copies use bigger labels (SCALED_LABELS, 21 px) so they stay readable."""
    return (f'<svg width="1194" height="834" viewBox="0 0 1194 834" style="position: absolute; left: 0; top: 0" aria-hidden="true">\n'
            f'{map_illustration()}\n</svg>\n'
            + labels_markup(labels, font_px=label_px) + "\n"
            + stones_markup([(l[4], l[5]) for l in LESSONS], lessons=lessons))


def scaled_stage(scale, extra_style="", lessons=None):
    """Landscape stage scaled into a box of 1194*scale x 834*scale."""
    w, h = round(1194 * scale), round(834 * scale)
    return (f'<div style="position: relative; width: {w}px; height: {h}px; overflow: hidden; flex-shrink: 0; {extra_style}">\n'
            f'<div style="position: absolute; left: 0; top: 0; width: 1194px; height: 834px; transform: scale({scale}); transform-origin: 0 0">\n'
            f'{landscape_stage(21, SCALED_LABELS, lessons)}\n</div>\n</div>')


def logo_pill(height=56, mark=36, text_px=28, show_text=True):
    from parts import logo_mark
    text = (f'<span style="{FONT_HEAD}; font-size: {text_px}px; font-weight: 700; color: #1F6B7A">Ripples</span>'
            if show_text else "")
    pad = "0 20px 0 12px" if show_text else "0"
    width = "" if show_text else f"width: {height}px; justify-content: center;"
    aria = "" if show_text else ' role="img" aria-label="Ripples"'
    return (f'<div{aria} style="display: flex; align-items: center; {width} gap: 10px; height: {height}px; padding: {pad}; '
            f'border-radius: 999px; {PILL}">\n{logo_mark(mark)}\n{text}\n</div>')


def shells_pill(height=56, shell_px=30, text="12 shells", text_px=20, pad="0 20px 0 14px"):
    return (f'<div style="display: flex; align-items: center; gap: 8px; height: {height}px; padding: {pad}; border-radius: 999px; {PILL}">\n'
            f'{shell(shell_px)}\n<span style="font-size: {text_px}px; font-weight: 800; white-space: nowrap">{text}</span>\n</div>')


def speech_bubble(text, tail="up", tail_at=60, pad="14px 16px", font_px=17, radius=20, extra=""):
    """Otto's speech bubble. `tail` is the side the pointer sits on: up, down, left or right."""
    t = {"up": f"left: {tail_at}px; top: -10px;", "down": f"left: {tail_at}px; bottom: -10px;",
         "left": f"left: -10px; top: {tail_at}px;", "right": f"right: -10px; top: {tail_at}px;"}[tail]
    return (f'<div style="position: relative; box-sizing: border-box; padding: {pad}; border-radius: {radius}px; {PILL}; '
            f'font-size: {font_px}px; font-weight: 800; line-height: 1.35; {extra}">\n'
            f'<div style="position: absolute; {t} width: 20px; height: 20px; background: #FFFDF7; transform: rotate(45deg)" aria-hidden="true"></div>\n'
            f'<p style="position: relative; margin: 0">{text}</p>\n</div>')


def stone_card(style, pad="24px 26px", title_px=30, body_px=18, btn_h=64, btn_px=26, radius=28, tag_px=15):
    """Selected-stone card. `style` positions and sizes it."""
    lock_icon = icon("lock", 24, "#5B4C3C", 2.4)
    return f'''<section aria-label="Selected stepping stone" style="{style}; box-sizing: border-box; padding: {pad}; border-radius: {radius}px; background: #FFFDF7; box-shadow: 0 6px 0 rgba(43,33,24,0.14); display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; align-items: center; justify-content: space-between; gap: 12px">
<span style="display: flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 999px; background: #E3F1F3; font-size: {tag_px}px; font-weight: 800; color: #1F6B7A; white-space: nowrap">
{icon("pin", 16, "#1F6B7A")}
{{{{ sel.place }}}}
</span>
<span style="font-size: {tag_px}px; font-weight: 800; color: #6B5A48; white-space: nowrap">Lesson {{{{ sel.n }}}} of 8</span>
</div>
<h2 style="margin: 0; {FONT_HEAD}; font-size: {title_px}px; font-weight: 600; line-height: 1.1; text-wrap: balance">{{{{ sel.title }}}}</h2>
<p style="margin: 0; font-size: {body_px}px; font-weight: 700; line-height: 1.4; color: #5B4C3C; text-wrap: pretty">{{{{ sel.blurb }}}}</p>
<sc-if value="{{{{ sel.isCurrent }}}}" hint-placeholder-val="{{{{ true }}}}">
<a href="LESSON_HREF" style="margin-top: 6px; display: flex; align-items: center; justify-content: center; gap: 10px; height: {btn_h}px; border-radius: 20px; background: {{{{accent}}}}; box-shadow: 0 6px 0 #7E3119; {FONT_HEAD}; font-size: {btn_px}px; font-weight: 600; color: #FFFFFF; text-decoration: none">Let's go!
{icon("arrow-right", btn_px, "#FFFFFF", 3)}
</a>
</sc-if>
<sc-if value="{{{{ sel.isDone }}}}" hint-placeholder-val="{{{{ false }}}}">
<div style="margin-top: 6px; display: flex; align-items: center; gap: 12px">
<span role="img" aria-label="Finished. Your best: {{{{ sel.best }}}} of 3 shells" style="flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 3px; height: {btn_h}px; padding: 0 14px; border-radius: 20px; background: #FBEFCB">
<span style="display: flex; align-items: center; gap: 4px; font-size: {tag_px - 1}px; font-weight: 800; color: #6B5A48">{icon("check", 16, "#6B5A48", 3)}Your best</span>
<span style="display: flex; align-items: center; gap: 4px"><sc-for list="{{{{ sel.slots }}}}" as="sl" hint-placeholder-count="3"><sc-if value="{{{{ sl.full }}}}" hint-placeholder-val="{{{{ true }}}}">{shell(round(btn_h * 0.4))}</sc-if><sc-if value="{{{{ sl.empty }}}}" hint-placeholder-val="{{{{ false }}}}">{shell_slot(round(btn_h * 0.4))}</sc-if></sc-for></span>
</span>
<button style="flex: 1; height: {btn_h}px; border-radius: 20px; border: none; background: #1F6B7A; box-shadow: 0 6px 0 #134650; {FONT_HEAD}; font-size: {btn_px - 4}px; font-weight: 600; color: #FFFFFF; cursor: pointer">Play again</button>
</div>
</sc-if>
<sc-if value="{{{{ sel.isLocked }}}}" hint-placeholder-val="{{{{ false }}}}">
<div style="margin-top: 6px; display: flex; align-items: center; gap: 10px; min-height: {btn_h}px; padding: 0 18px; border-radius: 20px; background: #EFE7D6; font-size: {body_px}px; font-weight: 800; color: #5B4C3C">
{lock_icon}
Finish lesson 4 to open this stone
</div>
</sc-if>
</section>'''


MAP_SCRIPT_TEMPLATE = '''class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { selected: SELECTED };
  }
  renderVals() {
    const accent = this.props.accent ?? '#C24E2E';
    const mods = MODS;
    const shadow = { done: '#C9962A', locked: '#B3A890', current: '#7E3119' };
    const vals = { accent: accent };
    mods.forEach((m) => {
      const base = '0 6px 0 ' + shadow[m.status];
      const on = this.state.selected === m.n;
      vals['ring' + m.n] = on ? base + ', 0 0 0 6px #FFFDF7, 0 0 0 10px #2B2118' : base;
      vals['pick' + m.n] = () => this.setState({ selected: m.n });
    });
    const s = mods[this.state.selected - 1];
    vals.sel = Object.assign({}, s, {
      slots: [1, 2, 3].map((i) => ({ full: i <= (s.best || 0), empty: i > (s.best || 0) })),
      isDone: s.status === 'done',
      isCurrent: s.status === 'current',
      isLocked: s.status === 'locked'
    });
    return vals;
  }
}'''


def map_script(mods=MODS, selected=4):
    return MAP_SCRIPT_TEMPLATE.replace("MODS", json.dumps(mods, ensure_ascii=False).replace("'", "\\u0027")).replace("SELECTED", str(selected))


MAP_SCRIPT = map_script()

MAP_CSS = ("@keyframes ripple-out{0%{transform:scale(1);opacity:0.7}100%{transform:scale(1.7);opacity:0}}\n"
           ".ripple{animation:ripple-out 2.4s ease-out infinite}\n.ripple-late{animation-delay:1.2s}\n"
           "@media (prefers-reduced-motion: reduce){.ripple{animation:none;opacity:0.35}}")


# ---------------------------------------------------------------- lesson pieces

def story_panel(title, aria, apples, otters, tag, tag_bg, icon_px=34, gap=8, pad=18, title_px=21, label_px=15, tag_px=21,
                inner_gap=10, tag_pad="8px 14px", radius=22, shell_px=24):
    grid = (f"display: grid; grid-template-columns: repeat(5, {icon_px}px); gap: {gap}px; "
            f"min-height: {icon_px * 2 + gap}px; align-content: start")
    label = f"font-size: {label_px}px; font-weight: 800; color: #6B5A48"
    return f'''<div role="group" aria-label="{aria}" style="display: flex; flex-direction: column; gap: {inner_gap}px; padding: {pad}px; border-radius: {radius}px; background: #F7F1E2">
<h3 style="margin: 0; {FONT_HEAD}; font-size: {title_px}px; font-weight: 600">{title}</h3>
<span style="{label}">Apples</span>
<div style="{grid}">
<sc-for list="{{{{ {apples} }}}}" as="a" hint-placeholder-count="10">
<sc-if value="{{{{ a.full }}}}" hint-placeholder-val="{{{{ true }}}}">{apple(icon_px)}</sc-if>
<sc-if value="{{{{ a.gone }}}}" hint-placeholder-val="{{{{ false }}}}">{apple_gone(icon_px)}</sc-if>
</sc-for>
</div>
<span style="{label}">Otters who want one</span>
<div style="{grid}">
<sc-for list="{{{{ {otters} }}}}" as="o" hint-placeholder-count="4">{otter_buyer(icon_px)}</sc-for>
</div>
<div style="align-self: flex-start; display: flex; align-items: center; gap: 8px; margin-top: 4px; padding: {tag_pad}; border-radius: 14px; background: {tag_bg}; {FONT_HEAD}; font-size: {tag_px}px; font-weight: 600; white-space: nowrap">{shell(shell_px)}{tag}</div>
</div>'''


def story_panels(**kw):
    before = story_panel("Before the storm", "Before the storm: 10 apples, 10 otters want one, 2 shells each",
                         "beforeApples", "beforeOtters", "2 shells each", "#FBEFCB", **kw)
    after = story_panel("After the storm", "After the storm: 3 apples, 10 otters want one, price unknown",
                        "afterApples", "afterOtters", "? shells each", "#F6DCD2", **kw)
    return before, after


def storm_divider(cloud=60, arrow=40):
    return (f'<div style="display: flex; flex-direction: column; align-items: center; gap: 8px" aria-hidden="true">\n'
            f'{storm(cloud)}\n{icon("arrow-right", arrow, "#6B5A48", 3)}\n</div>')
