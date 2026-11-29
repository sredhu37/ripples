"""Phone (390 x 844), tablet portrait (834 x 1194) and desktop (1440 x 900) artboards.

Tablet landscape (1194 x 834) lives in screens.py and is the reference design; these reuse its pieces.
"""
import random

from components import (MAP_CSS, MAP_SCRIPT, PILL, ROW_CHOICE, choice_buttons, grownups_button, labels_markup,
                        lesson_script, logo_pill, next_button, otto_line, otto_poses, progress_pill, scaled_stage,
                        shells_pill, speech_bubble, stone_card, stones_markup, storm_divider, story_panels)
from parts import (FONT_BODY, FONT_HEAD, INK, LANDMARK_LABELS_P, PORTRAIT_SIZE, STONES_P, icon, otto,
                   portrait_map_illustration, shell)
from screens import back_pill, lesson_title, page, read_button, size_props, step_dots

TEASER = "Next stop: the market! Something funny is happening to apple prices."
CELEBRATION_CSS = ("@keyframes confetti-float{0%,100%{translate:0 0}50%{translate:6px 14px}}\n"
                   ".confetti{animation:confetti-float 3s ease-in-out infinite}\n"
                   "@media (prefers-reduced-motion: reduce){.confetti{animation:none}}")
SIMPLE_SCRIPT = '''class Component extends DCLogic {
  renderVals() {
    return { accent: this.props.accent ?? '#C24E2E' };
  }
}'''


# ================================================================ MAP

def map_phone():
    w, h = PORTRAIT_SIZE
    ox, oy = STONES_P[3]
    body = f'''<div style="position: relative; width: 390px; height: 844px; overflow: hidden; background: #F3EAD2; {FONT_BODY}; color: {INK}">
<div style="position: absolute; inset: 0; overflow-y: auto; overflow-x: hidden">
<div style="position: relative; width: {w}px; height: {h}px">
<svg width="{w}" height="{h}" viewBox="0 0 {w} {h}" style="position: absolute; left: 0; top: 0" aria-hidden="true">
{portrait_map_illustration()}
</svg>
{labels_markup(LANDMARK_LABELS_P, font_px=16, pad="5px 12px")}
{stones_markup(STONES_P, small=56, big=68, check_px=26, lock_px=22, number_px=30)}
<div style="position: absolute; left: {ox - 186}px; top: {oy - 62}px; width: 84px; height: 95px">
{otto("wave", 84, "{{accent}}", "Otto the otter waving")}
</div>
</div>
</div>

<div style="position: absolute; left: 12px; right: 12px; top: 12px; display: flex; align-items: center; gap: 8px">
{logo_pill(height=48, mark=30, show_text=False)}
{progress_pill(height=48, bar=56, text="3 of 8", text_px=16, pad="0 16px", grow=True)}
{shells_pill(height=48, shell_px=24, text="12", text_px=17, pad="0 14px 0 10px")}
{grownups_button(height=48, icon_only=True)}
</div>

{stone_card("position: absolute; left: 0; right: 0; bottom: 0", pad="10px 20px 22px", title_px=24, body_px=16, btn_h=56, btn_px=22, radius=28, tag_px=14)
     .replace("border-radius: 28px; background: #FFFDF7; box-shadow: 0 6px 0 rgba(43,33,24,0.14)",
              "border-radius: 28px 28px 0 0; background: #FFFDF7; box-shadow: 0 -6px 24px rgba(43,33,24,0.16)")
     .replace('<div style="display: flex; align-items: center; justify-content: space-between; gap: 12px">',
              '<div style="width: 40px; height: 5px; margin: 0 auto 2px; border-radius: 999px; background: #E3D7BD" aria-hidden="true"></div>\n'
              '<div style="display: flex; align-items: center; justify-content: space-between; gap: 12px">', 1)
     .replace("LESSON_HREF", "LessonPhone.dc.html")}
</div>'''
    return page("Ripples: river trail map, phone", body, MAP_SCRIPT, size_props(390, 844), MAP_CSS)


def map_tablet_portrait():
    scale = round(834 / 1194, 4)
    body = f'''<div style="width: 834px; height: 1194px; box-sizing: border-box; display: flex; flex-direction: column; background: #F3EAD2; {FONT_BODY}; color: {INK}">
<div style="display: flex; align-items: center; gap: 10px; padding: 20px 24px 16px">
{logo_pill(height=56, mark=34, text_px=26)}
{progress_pill(height=56, bar=110, grow=True)}
{shells_pill()}
{grownups_button(icon_only=True)}
</div>
{scaled_stage(scale)}
<div style="flex: 1; min-height: 0; box-sizing: border-box; padding: 28px 24px 32px; display: grid; grid-template-columns: 250px minmax(0, 1fr); gap: 24px; align-items: center">
<div style="display: flex; flex-direction: column; align-items: center; gap: 18px">
{speech_bubble(TEASER, tail="down", tail_at=115, extra="align-self: stretch")}
{otto("wave", 150, "{{accent}}", "Otto the otter waving")}
</div>
{stone_card("", pad="30px 32px", title_px=36, body_px=20, btn_h=72, btn_px=28).replace("LESSON_HREF", "LessonTabletPortrait.dc.html")}
</div>
</div>'''
    return page("Ripples: river trail map, tablet portrait", body, MAP_SCRIPT, size_props(834, 1194), MAP_CSS)


def map_desktop():
    scale = 0.84
    body = f'''<div style="width: 1440px; height: 900px; box-sizing: border-box; display: flex; flex-direction: column; background: #EADFC6; {FONT_BODY}; color: {INK}">
<div style="display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 20px 40px">
{logo_pill()}
{progress_pill(bar=220)}
<div style="display: flex; align-items: center; gap: 12px">
{shells_pill()}
{grownups_button()}
</div>
</div>
<div style="flex: 1; min-height: 0; display: flex; align-items: center; gap: 24px; padding: 0 40px 28px">
{scaled_stage(scale, "border-radius: 32px; box-shadow: 0 8px 0 rgba(43,33,24,0.12)")}
<aside style="flex: 1; min-width: 0; height: STAGE_Hpx; display: flex; flex-direction: column; justify-content: flex-end; gap: 20px">
<div style="display: flex; flex-direction: column; align-items: center; gap: 16px">
{speech_bubble(TEASER, tail="down", tail_at=150, pad="16px 18px", font_px=18, extra="align-self: stretch")}
{otto("wave", 130, "{{accent}}", "Otto the otter waving")}
</div>
{stone_card("", pad="24px 24px", title_px=28)}
</aside>
</div>
</div>'''
    body = body.replace("LESSON_HREF", "LessonDesktop.dc.html").replace("STAGE_H", str(round(834 * scale)))
    return page("Ripples: river trail map, desktop", body, MAP_SCRIPT, size_props(1440, 900), MAP_CSS)


# ================================================================ LESSON

QUESTION = "What happens to the price of one apple?"


def diagram_card(style, pad="26px 28px", title_px=24, question_px=27, divider_w=72, gap=16, panel_kw=None, cloud=60, arrow=40):
    before, after = story_panels(**(panel_kw or {}))
    return f'''<section aria-label="Story diagram: the apple stall" style="box-sizing: border-box; padding: {pad}; border-radius: 32px; background: #FFFDF7; box-shadow: 0 6px 0 rgba(43,33,24,0.12); display: flex; flex-direction: column; justify-content: space-between; gap: 18px; {style}">
<h2 style="margin: 0; {FONT_HEAD}; font-size: {title_px}px; font-weight: 600">The apple stall</h2>
<div style="display: grid; grid-template-columns: minmax(0, 1fr) {divider_w}px minmax(0, 1fr); gap: {gap}px; align-items: center">
{before}
{storm_divider(cloud, arrow)}
{after}
</div>
<p style="margin: 0; {FONT_HEAD}; font-size: {question_px}px; font-weight: 600; text-align: center; text-wrap: balance">{QUESTION}</p>
</section>'''


def lesson_phone():
    tile = ('display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 8px 6px; '
            'border-radius: 22px; cursor: pointer; font-family: Nunito, sans-serif; color: #2B2118; ')
    panel_kw = dict(icon_px=22, gap=3, pad=10, title_px=15, label_px=12, tag_px=15, inner_gap=6, tag_pad="5px 8px", radius=16, shell_px=18)
    body = f'''<div style="width: 390px; height: 844px; box-sizing: border-box; display: flex; flex-direction: column; background: #F3EAD2; {FONT_BODY}; color: {INK}">
<header style="display: flex; align-items: center; gap: 12px; padding: 12px 16px 10px">
{back_pill("MapPhone.dc.html", height=48, icon_only=True)}
<div style="flex: 1; min-width: 0">
{lesson_title(kicker="Lesson 4 · Step 2 of 5", kicker_px=13, title_px=21)}
</div>
{read_button(height=48, icon_only=True)}
</header>
<div style="padding: 0 16px 12px">
{step_dots(grow=True, show_label=False)}
</div>

<div style="flex: 1; min-height: 0; overflow-y: auto; padding: 0 16px 12px; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; align-items: flex-end; gap: 10px">
<div style="width: 76px; height: 86px; flex-shrink: 0">
{otto_poses(76)}
</div>
<div style="position: relative; flex: 1; min-width: 0; padding: 12px 14px; border-radius: 20px; {PILL}">
<div style="position: absolute; left: -9px; bottom: 22px; width: 18px; height: 18px; background: #FFFDF7; transform: rotate(45deg)" aria-hidden="true"></div>
<div style="position: relative">
{otto_line(font_px=16, name_px=14)}
</div>
</div>
</div>
{diagram_card("", pad="14px 14px 16px", title_px=17, question_px=19, divider_w=26, gap=6, panel_kw=panel_kw, cloud=26, arrow=20)}
</div>

<div role="group" aria-label="Your answer" style="flex-shrink: 0; padding: 12px 16px 18px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; background: #F3EAD2; box-shadow: 0 -1px 0 rgba(43,33,24,0.08)">
<div style="display: contents">
{choice_buttons(icon_circle=40, icon_px=24, label_px=16, note_px=12)}
</div>
<div style="grid-column: 1 / -1; display: flex; margin-top: 6px">
{next_button("CelebrationPhone.dc.html", "flex: 1; height: 56px", font_px=22, arrow=24, radius=20)}
</div>
</div>
</div>'''
    script = lesson_script(choice_base=tile + "height: 112px; ", align="center", text_align="center", dot_h=8, dot_w=0,
                           dot_w_current=0, fluid_dots=True, note_right="Right!", note_wrong="Try again")
    return page("Ripples: lesson card, phone", body, script, size_props(390, 844))


def lesson_tablet_portrait():
    body = f'''<div style="width: 834px; height: 1194px; box-sizing: border-box; padding: 24px; display: flex; flex-direction: column; gap: 18px; background: #F3EAD2; {FONT_BODY}; color: {INK}">
<header style="display: flex; align-items: center; justify-content: space-between; gap: 16px">
<div style="display: flex; align-items: center; gap: 16px; min-width: 0">
{back_pill("MapTabletPortrait.dc.html")}
{lesson_title(title_px=28)}
</div>
{read_button()}
</header>
{step_dots(grow=True)}

<div style="display: flex; align-items: flex-end; gap: 16px">
<div style="width: 160px; height: 180px; flex-shrink: 0">
{otto_poses(160)}
</div>
<div style="position: relative; flex: 1; min-width: 0; margin-bottom: 20px; padding: 20px 24px; border-radius: 28px; {PILL}">
<div style="position: absolute; left: -11px; bottom: 40px; width: 22px; height: 22px; background: #FFFDF7; transform: rotate(45deg)" aria-hidden="true"></div>
<div style="position: relative">
{otto_line(font_px=22)}
</div>
</div>
</div>

{diagram_card("flex: 1; min-height: 0", panel_kw=dict(icon_px=44, gap=10, title_px=23, label_px=16, tag_px=23))}

<div role="group" aria-label="Your answer" style="flex-shrink: 0; display: flex; flex-direction: column; gap: 18px; padding-bottom: 8px">
<div style="height: 108px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px">
{choice_buttons(icon_circle=52, icon_px=28, label_px=22, note_px=14)}
</div>
<div style="display: flex">
{next_button("CelebrationTabletPortrait.dc.html", "flex: 1; height: 72px")}
</div>
</div>
</div>'''
    base = ROW_CHOICE.replace("gap: 16px; padding: 0 20px", "gap: 12px; padding: 0 16px")
    return page("Ripples: lesson card, tablet portrait", body, lesson_script(choice_base=base), size_props(834, 1194))


def lesson_desktop():
    panel_kw = dict(icon_px=38, gap=9, pad=22, title_px=23, label_px=16, tag_px=22)
    body = f'''<div style="width: 1440px; height: 900px; box-sizing: border-box; padding: 28px 80px 36px; display: flex; flex-direction: column; gap: 22px; background: #F3EAD2; {FONT_BODY}; color: {INK}">
<header style="height: 64px; display: flex; align-items: center; justify-content: space-between; gap: 20px">
<div style="display: flex; align-items: center; gap: 20px">
{back_pill("MapDesktop.dc.html")}
{lesson_title(title_px=32)}
</div>
<div style="display: flex; align-items: center; gap: 24px">
{step_dots()}
{read_button()}
</div>
</header>

<div style="flex: 1; min-height: 0; display: flex; gap: 28px">
<div style="width: 400px; flex-shrink: 0; display: flex; flex-direction: column; align-items: center; justify-content: flex-end">
<div style="position: relative; align-self: stretch; padding: 24px 28px 26px; border-radius: 28px; {PILL}">
{otto_line(font_px=24)}
<div style="position: absolute; left: 188px; bottom: -11px; width: 24px; height: 24px; background: #FFFDF7; transform: rotate(45deg)" aria-hidden="true"></div>
</div>
<div style="margin-top: 14px; width: 200px; height: 225px">
{otto_poses(200)}
</div>
</div>
{diagram_card("flex: 1; min-width: 0", pad="28px 32px", title_px=26, question_px=30, divider_w=90, gap=20, panel_kw=panel_kw, cloud=70, arrow=44)}
</div>

<div role="group" aria-label="Your answer" style="height: 128px; flex-shrink: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)) 240px; gap: 18px; padding-bottom: 8px">
{choice_buttons(icon_circle=64, icon_px=34, label_px=26)}
{next_button("CelebrationDesktop.dc.html", "")}
</div>
</div>'''
    return page("Ripples: lesson card, desktop", body, lesson_script(), size_props(1440, 900))


# ================================================================ CELEBRATION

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


KICKER = "font-size: 14px; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; color: #1F6B7A"
CARD = "box-sizing: border-box; border-radius: 26px; background: #FFFDF7; box-shadow: 0 6px 0 rgba(0,0,0,0.18)"
TAKEAWAY = "When lots of otters want something and there is only a little of it, the price goes up."


def learned_card(style, text_px=26, pad="26px 28px", chip=True):
    chip_html = (f'<div style="align-self: flex-start; display: flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 14px; '
                 f'background: #FBEFCB; font-size: 17px; font-weight: 800">\n{icon("arrow-up", 22, INK, 3)}\n'
                 f'Fewer apples, more buyers, higher price\n</div>') if chip else ""
    return (f'<section aria-label="What you learned" style="{CARD}; padding: {pad}; display: flex; flex-direction: column; gap: 12px; {style}">\n'
            f'<span style="{KICKER}">What you learned</span>\n'
            f'<p style="margin: 0; {FONT_HEAD}; font-size: {text_px}px; font-weight: 600; line-height: 1.3; text-wrap: pretty">{TAKEAWAY}</p>\n'
            f'{chip_html}\n</section>')


def reward_card(style, shell_px=64, value_px=40, pad="24px 28px", compact=False):
    direction = "flex-direction: column; align-items: flex-start; gap: 6px" if compact else "align-items: center; gap: 18px"
    return (f'<section aria-label="Reward" style="{CARD}; padding: {pad}; display: flex; {direction}; {style}">\n{shell(shell_px)}\n'
            f'<div style="display: flex; flex-direction: column; gap: 2px">\n<span style="{KICKER}">You earned</span>\n'
            f'<span style="{FONT_HEAD}; font-size: {value_px}px; font-weight: 700; line-height: 1.1">+3 shells</span>\n</div>\n</section>')


def unlocked_card(style, stone=64, title_px=23, pad="24px 28px", compact=False):
    direction = "flex-direction: column; align-items: flex-start; gap: 8px" if compact else "align-items: center; gap: 18px"
    return (f'<section aria-label="New stone unlocked" style="{CARD}; padding: {pad}; display: flex; {direction}; {style}">\n'
            f'<span style="width: {stone}px; height: {stone}px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; '
            f'border-radius: 48% 52% 46% 54% / 55% 48% 52% 45%; background: #F2C14E; box-shadow: 0 5px 0 #C9962A; {FONT_HEAD}; '
            f'font-size: {round(stone * 0.47)}px; font-weight: 700" aria-hidden="true">5</span>\n'
            f'<div style="display: flex; flex-direction: column; gap: 4px">\n<span style="{KICKER}">New stone unlocked</span>\n'
            f'<span style="{FONT_HEAD}; font-size: {title_px}px; font-weight: 600; line-height: 1.15">Who pays for the bridge?</span>\n'
            f'<span style="display: flex; align-items: center; gap: 4px; font-size: 15px; font-weight: 800; color: #6B5A48">'
            f'{icon("pin", 15, "#6B5A48")}Town Hall</span>\n</div>\n</section>')


def celebration_buttons(lesson_href, map_href, style="", height=72, font_px=26, stacked=False):
    play = (f'<a href="{lesson_href}" style="display: flex; align-items: center; justify-content: center; height: {height}px; padding: 0 34px; '
            f'border-radius: 24px; background: #FFFDF7; box-shadow: 0 7px 0 #134650; {FONT_HEAD}; font-size: {font_px}px; font-weight: 600; '
            f'color: {INK}; text-decoration: none">Play again</a>')
    back = (f'<a href="{map_href}" style="display: flex; align-items: center; justify-content: center; gap: 12px; height: {height}px; '
            f'padding: 0 38px; border-radius: 24px; background: {{{{accent}}}}; box-shadow: 0 7px 0 #7E3119; {FONT_HEAD}; font-size: {font_px}px; '
            f'font-weight: 600; color: #FFFFFF; text-decoration: none">Back to the trail\n{icon("arrow-right", font_px, "#FFFFFF", 3)}\n</a>')
    layout = "flex-direction: column; gap: 14px" if stacked else "justify-content: center; gap: 20px"
    order = back + "\n" + play if stacked else play + "\n" + back
    return f'<div style="display: flex; {layout}; {style}">\n{order}\n</div>'


def headline(title_px, sub_px, style=""):
    return (f'<div style="display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; {style}">\n'
            f'<h1 style="margin: 0; {FONT_HEAD}; font-size: {title_px}px; font-weight: 700; color: #FFFFFF; line-height: 1.05">Lesson complete!</h1>\n'
            f'<p style="margin: 0; font-size: {sub_px}px; font-weight: 800; color: #E3F1F3">You figured out why prices change.</p>\n</div>')


def otto_cheer(width):
    return (f'<div style="display: flex; flex-direction: column; align-items: center">\n{otto("cheer", width, "{{accent}}", "Otto cheering")}\n'
            f'<div style="width: {round(width * 0.7)}px; height: {round(width * 0.065)}px; margin-top: -{round(width * 0.035)}px; '
            f'border-radius: 50%; background: rgba(0,0,0,0.16)" aria-hidden="true"></div>\n</div>')


def celebration_phone():
    body = f'''<div style="position: relative; width: 390px; height: 844px; overflow: hidden; background: #1F6B7A; {FONT_BODY}; color: {INK}">
{rings(390, 844, 195, 250, [110, 170, 230, 290])}
{confetti(390, 844, 18, 11, avoid=(40, 30, 350, 120))}
<div style="position: relative; height: 100%; box-sizing: border-box; padding: 40px 16px 22px; display: flex; flex-direction: column; gap: 14px">
{headline(40, 18)}
<div style="align-self: center">{otto_cheer(150)}</div>
{learned_card("", text_px=19, pad="18px 20px", chip=False)}
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">
{reward_card("", shell_px=36, value_px=26, pad="16px 16px", compact=True)}
{unlocked_card("", stone=40, title_px=17, pad="16px 16px", compact=True)}
</div>
{celebration_buttons("LessonPhone.dc.html", "MapPhone.dc.html", "margin-top: auto", height=56, font_px=22, stacked=True)}
</div>
</div>'''
    return page("Ripples: lesson complete, phone", body, SIMPLE_SCRIPT, size_props(390, 844), CELEBRATION_CSS)


def celebration_tablet_portrait():
    body = f'''<div style="position: relative; width: 834px; height: 1194px; overflow: hidden; background: #1F6B7A; {FONT_BODY}; color: {INK}">
{rings(834, 1194, 417, 420, [170, 260, 350, 440])}
{confetti(834, 1194, 30, 5, avoid=(150, 50, 690, 200))}
<div style="position: relative; height: 100%; box-sizing: border-box; padding: 56px 48px; display: flex; flex-direction: column; justify-content: center; gap: 32px">
{headline(60, 24)}
<div style="align-self: center">{otto_cheer(270)}</div>
{learned_card("")}
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px">
{reward_card("", shell_px=52, value_px=34)}
{unlocked_card("", stone=56, title_px=21)}
</div>
{celebration_buttons("LessonTabletPortrait.dc.html", "MapTabletPortrait.dc.html", "margin-top: 8px")}
</div>
</div>'''
    return page("Ripples: lesson complete, tablet portrait", body, SIMPLE_SCRIPT, size_props(834, 1194), CELEBRATION_CSS)


def celebration_desktop():
    body = f'''<div style="position: relative; width: 1440px; height: 900px; overflow: hidden; background: #1F6B7A; {FONT_BODY}; color: {INK}">
{rings(1440, 900, 720, 470, [170, 260, 350, 450])}
{confetti(1440, 900, 40, 3, avoid=(430, 40, 1010, 200))}
<div style="position: relative; height: 100%; box-sizing: border-box; padding: 48px 100px; display: flex; flex-direction: column; justify-content: center; gap: 44px">
{headline(68, 26)}
<div style="display: grid; grid-template-columns: minmax(0, 1fr) 320px minmax(0, 1fr); gap: 40px; align-items: center">
{learned_card("", text_px=28, pad="30px 32px")}
{otto_cheer(300)}
<div style="display: flex; flex-direction: column; gap: 22px">
{reward_card("")}
{unlocked_card("")}
</div>
</div>
{celebration_buttons("LessonDesktop.dc.html", "MapDesktop.dc.html")}
</div>
</div>'''
    return page("Ripples: lesson complete, desktop", body, SIMPLE_SCRIPT, size_props(1440, 900), CELEBRATION_CSS)


BUILDERS = {
    "MapPhone.dc.html": map_phone, "LessonPhone.dc.html": lesson_phone, "CelebrationPhone.dc.html": celebration_phone,
    "MapTabletPortrait.dc.html": map_tablet_portrait, "LessonTabletPortrait.dc.html": lesson_tablet_portrait,
    "CelebrationTabletPortrait.dc.html": celebration_tablet_portrait,
    "MapDesktop.dc.html": map_desktop, "LessonDesktop.dc.html": lesson_desktop, "CelebrationDesktop.dc.html": celebration_desktop,
}
