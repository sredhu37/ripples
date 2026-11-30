"""The apple stall picture used by Story, Toy and Question 3.

One SVG (viewBox 640 x 480, 4:3) whose parts are switched by style holes under `sc`, computed by SCENE_METHOD:
sc.stall, sc.orchard, sc.treeApples, sc.storm, sc.night, sc.sun, sc.tag, sc.up, sc.down,
sc.a0..a9 (apple i on the counter), sc.g0..g9 (empty dashed spot i), sc.o0..o9 (otter i), and the text sc.price.
"""
from parts import APPLE_PATH, FUR, INK, MUZZLE

SKY, GROUND = "#DDF0F2", "#EFE3C4"


def _apple(x, y, s=26):
    k = s / 34
    return (f'<g transform="translate({x} {y}) scale({k:.3f})"><path d="{APPLE_PATH}" fill="#D2453A"/>'
            '<path d="M17 9 L 18 3" stroke="#5E3A24" stroke-width="2.2" stroke-linecap="round"/>'
            '<path d="M18 6 C 21 2, 26 3, 27 5 C 24 8, 20 8, 18 6 Z" fill="#6FA765"/>'
            '<ellipse cx="11" cy="15" rx="2.5" ry="4" fill="#FFFFFF" opacity="0.35"/></g>')


def _apple_gone(x, y, s=26):
    k = s / 34
    return (f'<g transform="translate({x} {y}) scale({k:.3f})"><path d="{APPLE_PATH}" fill="none" stroke="#B5A47C" '
            f'stroke-width="2.4" stroke-dasharray="3.5 3"/></g>')


def _otter(x, y, s=38, flip=False):
    k = s / 34
    f = " translate(34 0) scale(-1 1)" if flip else ""
    return (f'<g transform="translate({x} {y}) scale({k:.3f}){f}">'
            f'<ellipse cx="17" cy="34" rx="12" ry="9" fill="{FUR}"/><ellipse cx="17" cy="35" rx="7" ry="6" fill="{MUZZLE}"/>'
            f'<circle cx="8" cy="9" r="4" fill="{FUR}"/><circle cx="26" cy="9" r="4" fill="{FUR}"/>'
            f'<ellipse cx="17" cy="18" rx="13" ry="12" fill="{FUR}"/><ellipse cx="17" cy="22.5" rx="9" ry="6.5" fill="{MUZZLE}"/>'
            f'<circle cx="12" cy="16" r="1.8" fill="{INK}"/><circle cx="22" cy="16" r="1.8" fill="{INK}"/>'
            f'<ellipse cx="17" cy="20.5" rx="2.6" ry="1.8" fill="{INK}"/></g>')


def _tree(x, y):
    return (f'<rect x="{x - 4}" y="{y}" width="8" height="40" rx="3" fill="#8A5A3B"/>'
            f'<circle cx="{x}" cy="{y - 4}" r="32" fill="#6FA765"/><circle cx="{x - 12}" cy="{y - 14}" r="14" fill="#82B877" opacity="0.6"/>')


def _tree_apples(x, y):
    return "".join(f'<circle cx="{x + dx}" cy="{y + dy}" r="4.6" fill="#D2453A"/>'
                   for dx, dy in [(-14, -10), (8, -18), (16, 2), (-4, 8), (-20, 8)])


APPLE_SPOTS = [(300 + i * 30, 252) for i in range(5)] + [(285 + i * 30, 264) for i in range(5)]
OTTER_SPOTS = [(236 + i * 50, 414) for i in range(5)] + [(261 + i * 50, 372) for i in range(5)]


def scene_svg(label_hole="sceneLabel"):
    stripes = []
    x0, w = 262, 236 / 6
    for i in range(6):
        c = "#E8735A" if i % 2 == 0 else "#FFF6E8"
        x = x0 + i * w
        stripes.append(f'<rect x="{x:.1f}" y="160" width="{w + 0.5:.1f}" height="30" fill="{c}"/>'
                       f'<path d="M{x:.1f} 190 a {w / 2:.2f} 13 0 0 0 {w:.2f} 0 Z" fill="{c}"/>')
    trees = [(96, 262), (164, 240), (230, 266)]
    rain = "".join(f'<path class="rain" d="M{x} {178 + (i % 2) * 8} l -8 26" stroke="#6E9BBE" stroke-width="3" stroke-linecap="round" stroke-dasharray="8 10"/>'
                   for i, x in enumerate(range(112, 262, 20)))
    apples = "\n".join(f'<g class="layer" style="{{{{ sc.g{i} }}}}">{_apple_gone(x, y)}</g>'
                       f'<g class="layer" style="{{{{ sc.a{i} }}}}">{_apple(x, y)}</g>' for i, (x, y) in enumerate(APPLE_SPOTS))
    otters = "\n".join(f'<g class="layer" style="{{{{ sc.o{i} }}}}">{_otter(x, y, flip=i % 3 == 1)}</g>'
                       for i, (x, y) in reversed(list(enumerate(OTTER_SPOTS))))
    clara = (f'<g transform="translate(352 206) scale(1.5)">'
             f'<ellipse cx="17" cy="18" rx="13" ry="12" fill="{FUR}"/><circle cx="8" cy="9" r="4" fill="{FUR}"/><circle cx="26" cy="9" r="4" fill="{FUR}"/>'
             f'<ellipse cx="17" cy="22.5" rx="9" ry="6.5" fill="{MUZZLE}"/><circle cx="12" cy="16" r="1.8" fill="{INK}"/><circle cx="22" cy="16" r="1.8" fill="{INK}"/>'
             f'<ellipse cx="17" cy="20.5" rx="2.6" ry="1.8" fill="{INK}"/><path d="M24 6 C 27 1, 32 2, 33 4 C 30 7, 26 8, 24 6 Z" fill="#6FA765"/>'
             f'<path d="M6 30 L 28 30 L 17 40 Z" fill="#6FA765"/></g>')
    tag = (f'<path d="M466 190 L 484 214" stroke="{INK}" stroke-width="2"/>'
           f'<g class="tag-swing"><rect x="446" y="212" width="84" height="52" rx="12" fill="#FFFDF7" stroke="{INK}" stroke-width="2.4"/>'
           f'<circle cx="484" cy="220" r="3" fill="{INK}"/>'
           f'<g transform="translate(454 226) scale(1.1)"><path d="M12 20.5 L3.5 9.5 C 6.5 3.5, 17.5 3.5, 20.5 9.5 Z" fill="#F2C14E" stroke="{INK}" stroke-width="1.6" stroke-linejoin="round"/>'
           f'<path d="M12 20.5 L8 6.2 M12 20.5 L12 5 M12 20.5 L16 6.2" stroke="{INK}" stroke-width="1.4" stroke-linecap="round"/></g>'
           f'<text x="504" y="252" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="30" font-weight="700" fill="{INK}">{{{{ sc.price }}}}</text></g>')
    arrows = (f'<g class="layer" style="{{{{ sc.up }}}}"><circle cx="556" cy="238" r="20" fill="#FBEFCB" stroke="{INK}" stroke-width="2"/>'
              f'<path d="M556 249 V228 M547 236 l9 -9 9 9" stroke="{INK}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'
              f'<g class="layer" style="{{{{ sc.down }}}}"><circle cx="556" cy="238" r="20" fill="#E3F1F3" stroke="#1F6B7A" stroke-width="2"/>'
              f'<path d="M556 227 V248 M547 240 l9 9 9 -9" stroke="#1F6B7A" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>')
    clouds = ('<g fill="#FFFFFF" opacity="0.85"><ellipse cx="330" cy="70" rx="38" ry="14"/><ellipse cx="352" cy="60" rx="24" ry="14"/>'
              '<ellipse cx="460" cy="112" rx="30" ry="11"/><ellipse cx="476" cy="104" rx="18" ry="11"/></g>')
    return f'''<svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid meet" style="display: block; width: 100%; height: 100%" role="img" aria-label="{{{{ {label_hole} }}}}">
<rect x="0" y="0" width="640" height="480" fill="{SKY}"/>
{clouds}
<g class="layer" style="{{{{ sc.sun }}}}"><circle cx="560" cy="72" r="28" fill="#F2C14E"/><circle cx="560" cy="72" r="40" fill="#F2C14E" opacity="0.25"/></g>
<ellipse cx="185" cy="318" rx="165" ry="58" fill="#D3E4B0"/>
<path d="M0 312 C 120 294, 250 304, 360 308 C 470 312, 560 300, 640 306 L 640 480 L 0 480 Z" fill="{GROUND}"/>
<path d="M40 440 q 6 -10 12 0 M574 400 q 6 -10 12 0 M600 452 q 6 -10 12 0 M150 410 q 6 -10 12 0 M80 372 q 6 -10 12 0" stroke="#B9C98F" stroke-width="3" fill="none" stroke-linecap="round"/>
<g class="layer" style="{{{{ sc.orchard }}}}">{"".join(_tree(x, y) for x, y in trees)}</g>
<g class="layer" style="{{{{ sc.treeApples }}}}">{"".join(_tree_apples(x, y) for x, y in trees)}</g>
<g class="layer" style="{{{{ sc.stall }}}}">
<rect x="276" y="156" width="10" height="200" rx="3" fill="#8A5A3B"/><rect x="474" y="156" width="10" height="200" rx="3" fill="#8A5A3B"/>
{clara}
<rect x="258" y="150" width="244" height="14" rx="7" fill="#B8452A"/>
{"".join(stripes)}
<rect x="266" y="290" width="228" height="12" rx="4" fill="#A86B32"/>
<rect x="272" y="300" width="216" height="62" rx="6" fill="#C98B4E"/>
<path d="M272 322 H488 M272 342 H488" stroke="#B07640" stroke-width="2.5"/>
</g>
{apples}
<g class="layer" style="{{{{ sc.tag }}}}">{tag}</g>
{arrows}
{otters}
<g class="layer" style="{{{{ sc.night }}}}"><rect x="0" y="0" width="640" height="480" fill="#3E4F6E" opacity="0.32"/>
<circle cx="560" cy="72" r="18" fill="#FFF6E8"/><circle cx="568" cy="65" r="16" fill="#7E8FA8"/></g>
<g class="layer" style="{{{{ sc.storm }}}}">
<path d="M116 176 C 94 176, 90 152, 110 148 C 112 126, 140 120, 150 136 C 158 120, 190 122, 192 142 C 216 138, 226 164, 206 176 Z" fill="#8E9AA6"/>
<path d="M176 172 L 168 188 L 177 188 L 171 202 L 186 184 L 177 184 L 182 172 Z" fill="#F2C14E" stroke="{INK}" stroke-width="1.2" stroke-linejoin="round"/>
{rain}
</g>
</svg>'''


SCENE_METHOD = '''  scene(o) {
    const fresh = o.fresh || [];
    const v = (on, key) => on ? (fresh.indexOf(key) >= 0 ? 'opacity: 1; animation: pop-in .45s cubic-bezier(.2,.9,.3,1.3) both' : 'opacity: 1') : 'opacity: 0';
    const sc = {
      stall: v(o.stall, 'stall'), orchard: v(o.stall, 'stall'), treeApples: v(o.stall && !o.stormDone, 'stall'),
      storm: v(o.storm, 'storm'), night: v(o.storm, 'storm'), sun: v(!o.storm, 'sun'),
      tag: v(o.price != null, 'tag'), price: o.price == null ? '' : String(o.price),
      up: v(o.arrow === 'up', 'arrow'), down: v(o.arrow === 'down', 'arrow')
    };
    for (let i = 0; i < 10; i++) {
      sc['a' + i] = v(i < o.apples, 'apples');
      sc['g' + i] = v(i >= o.apples && i < (o.spots || 0), 'gone');
      sc['o' + i] = v(i < o.otters, 'otters');
    }
    return sc;
  }
  price(apples, otters) {
    return Math.min(10, Math.ceil(2 * otters / apples));
  }
'''

SCENE_CSS = ("@keyframes pop-in{0%{opacity:0;transform:translateY(10px) scale(.92)}100%{opacity:1;transform:none}}\n"
             ".layer{transform-box:fill-box;transform-origin:center bottom;transition:opacity .35s ease}\n"
             "@keyframes rain{to{stroke-dashoffset:-36}}\n.rain{animation:rain .9s linear infinite}\n"
             "@keyframes tag-swing{0%{transform:rotate(-7deg)}45%{transform:rotate(5deg)}100%{transform:none}}\n"
             ".tag-swing{transform-box:fill-box;transform-origin:50% 0;animation:tag-swing .6s ease-out}\n"
             "@media (prefers-reduced-motion: reduce){.layer{transition:none;animation:none!important}.rain,.tag-swing{animation:none}}")


def scene_box(style=""):
    """The picture in a frame whose letterbox bands continue the sky and the ground."""
    return (f'<div style="position: relative; overflow: hidden; border-radius: 22px; background: linear-gradient({SKY} 0 64%, {GROUND} 64%); {style}">\n'
            f'{scene_svg()}\n</div>')
