"""Reusable screen pieces shared by every breakpoint (phone, tablet portrait, tablet landscape, desktop).

Each function returns .dc.html markup. Sizes are parameters so the same piece serves every layout;
the defaults reproduce the tablet landscape design.
"""
import json

from parts import (FONT_BODY, FONT_HEAD, INK, LANDMARK_LABELS, LESSONS, apple, apple_gone, icon,
                   map_illustration, otter_buyer, otto, shell, storm)

PILL = "background: #FFFDF7; box-shadow: 0 4px 0 rgba(43,33,24,0.12)"
STONE_SHAPE = "border-radius: 48% 52% 46% 54% / 55% 48% 52% 45%"
MODS = [{"n": n, "title": t, "place": p, "status": s, "blurb": b} for n, t, p, s, _, _, b in LESSONS]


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


def landscape_stage(label_px=18, labels=LANDMARK_LABELS):
    """The 1194 x 834 map: illustration, landmark labels and stones (no Otto, no chrome).
    Scaled-down copies use bigger labels (SCALED_LABELS, 21 px) so they stay readable."""
    return (f'<svg width="1194" height="834" viewBox="0 0 1194 834" style="position: absolute; left: 0; top: 0" aria-hidden="true">\n'
            f'{map_illustration()}\n</svg>\n'
            + labels_markup(labels, font_px=label_px) + "\n"
            + stones_markup([(l[4], l[5]) for l in LESSONS]))


def scaled_stage(scale, extra_style=""):
    """Landscape stage scaled into a box of 1194*scale x 834*scale."""
    w, h = round(1194 * scale), round(834 * scale)
    return (f'<div style="position: relative; width: {w}px; height: {h}px; overflow: hidden; flex-shrink: 0; {extra_style}">\n'
            f'<div style="position: absolute; left: 0; top: 0; width: 1194px; height: 834px; transform: scale({scale}); transform-origin: 0 0">\n'
            f'{landscape_stage(21, SCALED_LABELS)}\n</div>\n</div>')


def logo_pill(height=56, mark=36, text_px=28, show_text=True):
    from parts import logo_mark
    text = (f'<span style="{FONT_HEAD}; font-size: {text_px}px; font-weight: 700; color: #1F6B7A">Ripples</span>'
            if show_text else "")
    pad = "0 20px 0 12px" if show_text else "0"
    width = "" if show_text else f"width: {height}px; justify-content: center;"
    aria = "" if show_text else ' role="img" aria-label="Ripples"'
    return (f'<div{aria} style="display: flex; align-items: center; {width} gap: 10px; height: {height}px; padding: {pad}; '
            f'border-radius: 999px; {PILL}">\n{logo_mark(mark)}\n{text}\n</div>')


def progress_pill(height=56, bar=160, text="3 of 8 stones", text_px=18, pad="0 22px", grow=False):
    g = "flex: 1; min-width: 0;" if grow else ""
    return (f'<div style="display: flex; align-items: center; {g} gap: 12px; height: {height}px; padding: {pad}; border-radius: 999px; {PILL}">\n'
            f'<span style="font-size: {text_px}px; font-weight: 800; white-space: nowrap">{text}</span>\n'
            f'<div style="width: {bar}px; flex-shrink: 1; min-width: 40px; height: 14px; border-radius: 999px; background: #EADFC6; overflow: hidden" '
            f'role="img" aria-label="3 of 8 lessons finished"><div style="width: 37.5%; height: 100%; border-radius: 999px; background: #E0A23B"></div></div>\n</div>')


def shells_pill(height=56, shell_px=30, text="12 shells", text_px=20, pad="0 20px 0 14px"):
    return (f'<div style="display: flex; align-items: center; gap: 8px; height: {height}px; padding: {pad}; border-radius: 999px; {PILL}">\n'
            f'{shell(shell_px)}\n<span style="font-size: {text_px}px; font-weight: 800; white-space: nowrap">{text}</span>\n</div>')


def grownups_button(height=56, icon_only=False, text_px=18):
    if icon_only:
        return (f'<button aria-label="Grown-ups" style="display: flex; align-items: center; justify-content: center; width: {height}px; '
                f'height: {height}px; flex-shrink: 0; border-radius: 999px; border: none; {PILL}; cursor: pointer">\n'
                f'{icon("lock", 22, "#5B4C3C", 2.4)}\n</button>')
    return (f'<button style="display: flex; align-items: center; gap: 8px; height: {height}px; padding: 0 20px; border-radius: 999px; '
            f'border: none; {PILL}; {FONT_BODY}; font-size: {text_px}px; font-weight: 800; color: #5B4C3C; cursor: pointer; white-space: nowrap">\n'
            f'{icon("lock", 22, "#5B4C3C", 2.4)}\nGrown-ups\n</button>')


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
<span style="flex: 1; display: flex; align-items: center; gap: 8px; height: {btn_h}px; padding: 0 16px; border-radius: 20px; background: #FBEFCB; font-size: {body_px}px; font-weight: 800">
{icon("check", 24, INK, 3)}
Finished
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


MAP_SCRIPT = '''class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { selected: 4 };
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
      isDone: s.status === 'done',
      isCurrent: s.status === 'current',
      isLocked: s.status === 'locked'
    });
    return vals;
  }
}'''.replace("MODS", json.dumps(MODS, ensure_ascii=False).replace("'", "\\u0027"))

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
    before = story_panel("Before the storm", "Before the storm: 10 apples, 4 otters want one, 2 shells each",
                         "beforeApples", "beforeOtters", "2 shells each", "#FBEFCB", **kw)
    after = story_panel("After the storm", "After the storm: 3 apples, 10 otters want one, price unknown",
                        "afterApples", "afterOtters", "? shells each", "#F6DCD2", **kw)
    return before, after


def storm_divider(cloud=60, arrow=40):
    return (f'<div style="display: flex; flex-direction: column; align-items: center; gap: 8px" aria-hidden="true">\n'
            f'{storm(cloud)}\n{icon("arrow-right", arrow, "#6B5A48", 3)}\n</div>')


def otto_poses(width):
    return "\n".join(
        f'<sc-if value="{{{{ pose.{p} }}}}" hint-placeholder-val="{{{{ {"true" if p == "point" else "false"} }}}}">'
        f'{otto(p, width, "{{accent}}", label)}</sc-if>'
        for p, label in [("point", "Otto pointing at the story"), ("cheer", "Otto cheering"), ("encourage", "Otto encouraging you")])


def otto_line(font_px=23, name_px=18):
    return (f'<span style="display: block; margin-bottom: 6px; {FONT_HEAD}; font-size: {name_px}px; font-weight: 600; color: #1F6B7A">Otto</span>\n'
            f'<p style="margin: 0; font-size: {font_px}px; font-weight: 800; line-height: 1.4; text-wrap: pretty" aria-live="polite">{{{{ line }}}}</p>')


def choice_buttons(icon_circle=60, icon_px=32, label_px=25, note_px=15):
    """The three answer buttons; layout comes from the per-breakpoint CHOICE_BASE in the script."""
    return f'''<sc-for list="{{{{ choices }}}}" as="c" hint-placeholder-count="3">
<button onClick="{{{{ c.pick }}}}" style="{{{{ c.style }}}}">
<span style="width: {icon_circle}px; height: {icon_circle}px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; border-radius: 50%; background: {{{{ c.iconBg }}}}">
<svg width="{icon_px}" height="{icon_px}" viewBox="0 0 24 24" fill="none" stroke="{INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{{{{ c.icon }}}}"/></svg>
</span>
<span style="display: flex; flex-direction: column; align-items: {{{{ c.align }}}}; gap: 2px; text-align: {{{{ c.textAlign }}}}">
<span style="{FONT_HEAD}; font-size: {label_px}px; font-weight: 600; line-height: 1.1">{{{{ c.label }}}}</span>
<sc-if value="{{{{ c.showNote }}}}" hint-placeholder-val="{{{{ false }}}}"><span style="font-size: {note_px}px; font-weight: 800; color: {{{{ c.noteColor }}}}">{{{{ c.note }}}}</span></sc-if>
</span>
</button>
</sc-for>'''


def next_button(href, style, font_px=28, arrow=28, radius=26):
    return f'''<sc-if value="{{{{ solved }}}}" hint-placeholder-val="{{{{ false }}}}">
<a href="{href}" style="display: flex; align-items: center; justify-content: center; gap: 10px; border-radius: {radius}px; background: {{{{accent}}}}; box-shadow: 0 8px 0 #7E3119; {FONT_HEAD}; font-size: {font_px}px; font-weight: 600; color: #FFFFFF; text-decoration: none; {style}">Next
{icon("arrow-right", arrow, "#FFFFFF", 3)}
</a>
</sc-if>
<sc-if value="{{{{ unsolved }}}}" hint-placeholder-val="{{{{ true }}}}">
<button disabled style="display: flex; align-items: center; justify-content: center; gap: 10px; border-radius: {radius}px; border: none; background: #E9E0CC; {FONT_HEAD}; font-size: {font_px}px; font-weight: 600; color: #6B5A48; {style}">Next
{icon("arrow-right", arrow, "#6B5A48", 3)}
</button>
</sc-if>'''


LESSON_SCRIPT = '''class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { picked: null };
  }
  renderVals() {
    const accent = this.props.accent ?? '#C24E2E';
    const picked = this.state.picked;
    const solved = picked === 'up';
    const lines = {
      none: 'Oh no! A storm blew through the orchard. Now the apple stall has only 3 apples, but 10 otters want one!',
      up: 'You got it! When lots of otters want only a few apples, the seller can ask for more shells. That is how prices change.',
      down: 'Hmm, look again. 10 otters want an apple, but there are only 3. Would the seller make them cheaper?',
      same: 'Good guess! But something changed: fewer apples, and more otters who want one. Try another answer.'
    };
    const base = 'CHOICE_BASE';
    const look = {
      idle: 'background: #FFFFFF; border: 3px solid #E3D3AE; box-shadow: 0 8px 0 #D6C49B;',
      right: 'background: #E3F1F3; border: 3px solid #1F6B7A; box-shadow: 0 8px 0 #1F6B7A;',
      wrong: 'background: #FBE9E2; border: 3px solid #C24E2E; box-shadow: 0 8px 0 #C24E2E;',
      faded: 'background: #FFFFFF; border: 3px solid #E3D3AE; box-shadow: 0 8px 0 #D6C49B; opacity: 0.5;'
    };
    const options = [
      { id: 'up', label: 'It goes up', icon: 'M12 19V5M5 12l7-7 7 7', iconBg: '#FBEFCB' },
      { id: 'down', label: 'It goes down', icon: 'M12 5v14M19 12l-7 7-7-7', iconBg: '#E3F1F3' },
      { id: 'same', label: 'It stays the same', icon: 'M5 9h14M5 15h14', iconBg: '#EFE7D6' }
    ];
    const choices = options.map((o) => {
      const isPicked = picked === o.id;
      const state = isPicked ? (o.id === 'up' ? 'right' : 'wrong') : (solved ? 'faded' : 'idle');
      return Object.assign({}, o, {
        style: base + look[state],
        align: 'CHOICE_ALIGN',
        textAlign: 'CHOICE_TEXT_ALIGN',
        showNote: isPicked,
        note: o.id === 'up' ? 'NOTE_RIGHT' : 'NOTE_WRONG',
        noteColor: o.id === 'up' ? '#1F6B7A' : '#A8401F',
        pick: () => this.setState({ picked: o.id })
      });
    });
    const dot = (bg, w) => 'display: block; height: DOT_Hpx; border-radius: 999px; DOT_WIDTH' + w + 'px; background: ' + bg + ';';
    const dots = [1, 2, 3, 4, 5].map((i) => ({
      style: i === 1 || (i === 2 && solved) ? dot('#E0A23B', DOT_W) : i === 2 ? dot(accent, DOT_W_CURRENT) : dot('#E3D7BD', DOT_W)
    }));
    const fill = (n, full) => Array.from({ length: n }, () => ({ full: full, gone: !full }));
    return {
      accent: accent,
      line: lines[picked || 'none'],
      pose: { point: !picked, cheer: solved, encourage: !!picked && !solved },
      choices: choices,
      solved: solved,
      unsolved: !solved,
      dots: dots,
      beforeApples: fill(10, true),
      afterApples: fill(3, true).concat(fill(7, false)),
      beforeOtters: fill(4, true),
      afterOtters: fill(10, true)
    };
  }
}'''

ROW_CHOICE = ('display: flex; align-items: center; gap: 16px; padding: 0 20px; border-radius: 26px; cursor: pointer; '
              'font-family: Nunito, sans-serif; color: #2B2118; ')


def lesson_script(choice_base=ROW_CHOICE, align="flex-start", text_align="left", dot_h=12, dot_w=24, dot_w_current=36,
                  fluid_dots=False, note_right="Yes, that is right!", note_wrong="Not quite, try again"):
    width = "flex: 1; width: " if fluid_dots else "width: "
    return (LESSON_SCRIPT.replace("CHOICE_BASE", choice_base).replace("CHOICE_ALIGN", align)
            .replace("CHOICE_TEXT_ALIGN", text_align).replace("DOT_H", str(dot_h)).replace("DOT_WIDTH", width)
            .replace("DOT_W_CURRENT", str(dot_w_current)).replace("DOT_W", str(dot_w))
            .replace("NOTE_RIGHT", note_right).replace("NOTE_WRONG", note_wrong))
