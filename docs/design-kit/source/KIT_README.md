# Ripples design kit

Responsive web app for 8-year-olds about money, markets, trade and history, guided by Otto the river otter.

Live design canvas: https://claude.ai/artifact/CiHmCq7yVmQ75zaDTa5SDS (pages: Phone, Tablet, Desktop, Otto)

## What is in here

| Folder | Contents |
|---|---|
| `screens/` | PNG renders (@2x) of every screen and state, one subfolder per breakpoint. Start here. |
| `prototype/` | Clickable offline prototype. Open `prototype/index.html`; "Open the layout for this screen size" picks the breakpoint from the window width. |
| `design/` | Source of all 13 artboards (`.dc.html`) and the canvas layout. Source of truth for layout, copy and states. |
| `assets/otto/` | Otto in 5 poses plus avatar, as SVG and PNG (1024 px, transparent). |
| `assets/icons/` | UI icons (SVG). Stroke icons use `currentColor`; illustrated ones (shell, apple, otter-buyer, storm, logo) carry their own colors. |
| `assets/illustrations/` | River map backgrounds: landscape (1194 x 834) and portrait for phones (390 x 1500), SVG and PNG. Stones, labels and Otto are UI layered on top. |
| `tokens/` | Colors, type, radii, shadows, sizes, breakpoints as `tokens.json` and CSS variables in `tokens.css`. |
| `content/` | `lessons.json` (all 8 stones with positions on both maps) and `lesson-04.json` (full script for the built lesson). |
| `fonts/` | Fredoka and Nunito, Latin subset, variable weight (SIL Open Font License, from Google Fonts). |
| `source/` | Python scripts that generate everything above. See "Rebuilding". |

## Breakpoints

Pick the layout by viewport width. Reference sizes are the artboard sizes; between references, layouts stretch (cards, grids) while the map scales as one picture.

| Breakpoint | Width | Reference | Artboards |
|---|---|---|---|
| Phone | < 600 | 390 x 844 | `MapPhone`, `LessonPhone`, `CelebrationPhone` |
| Tablet portrait | 600 to 1023 | 834 x 1194 | `MapTabletPortrait`, `LessonTabletPortrait`, `CelebrationTabletPortrait` |
| Tablet landscape | 1024 to 1279 | 1194 x 834 | `Main`, `Lesson`, `Celebration` (the original reference design) |
| Desktop | 1280 and up | 1440 x 900 | `MapDesktop`, `LessonDesktop`, `CelebrationDesktop` |

### How each screen adapts

**Map**

- The map is a fixed coordinate picture (the "stage") with stones and labels placed in its coordinates (`content/lessons.json`). Scale the whole stage with `transform: scale()` to fit; never move stones independently.
- Phone: a separate portrait map (390 x 1500) that scrolls vertically, trail running top to bottom from Otto's Den to the Harbor. Stones 56 px (current 68). Top bar collapses to logo mark, "3 of 8" progress, shell count and an icon-only Grown-ups button. The selected-stone card becomes a bottom sheet. On open, scroll so the current stone sits above the sheet.
- Tablet portrait: landscape stage scaled to the full width (0.7), top bar above it, Otto with his teaser and a large stone card below.
- Tablet landscape: stage at 1:1, top bar, Otto and card float over the map.
- Desktop: stage scaled to 0.84 inside a rounded frame on the left; Otto, teaser and stone card in a side column on the right.
- Scaled stages use 21 px landmark labels (18 px at 1:1) so labels stay readable. Stones must never render smaller than 44 px.

**Lesson**

- Phone: compact header (icon-only back and Read to me), full-width step bar, small Otto beside his bubble, compact story diagram (22 px icons). Answers are three square tiles pinned to the bottom with Next under them; the story area scrolls if needed.
- Tablet portrait: Otto and bubble in a row, story diagram fills the middle, three answers in a row, full-width Next.
- Tablet landscape and desktop: Otto column on the left, diagram on the right, answers and Next in one row. Desktop adds side margins and slightly larger diagram icons.

**Lesson complete**

- Phone: everything stacks; reward and unlocked stone side by side; buttons stacked full width with Back to the trail first.
- Tablet portrait: stacked and centered; takeaway card full width, reward and unlocked stone side by side.
- Tablet landscape and desktop: takeaway, Otto and rewards in three columns.

## Behavior (all breakpoints)

### Map

- Stone states:
  - **done**: `sun` fill, check icon, `sunShadow` drop.
  - **current**: `accent` fill, white number, two pulsing ripple rings (2.4 s loop, second ring delayed 1.2 s).
  - **locked**: `stoneLocked` fill, lock icon.
  - **selected** (any state): adds a 6 px surface ring and a 4 px ink ring outside it.
- Stone shape: `border-radius: 48% 52% 46% 54% / 55% 48% 52% 45%` (pebble). Shadows are hard offsets without blur, for a tactile "press me" feel.
- Tapping a stone selects it and updates the card: current shows **Let's go!**; done shows "Finished" and **Play again**; locked explains which lesson opens it. Default selection is the current stone.
- Grown-ups opens a parent gate (not designed yet).

### Lesson

- Otto's line and pose follow the answer state: no answer, **point** pose and intro line; right answer, **cheer** and the explanation; wrong answer, **encourage** and a hint specific to that wrong choice.
- Wrong pick: coral border and tint plus "Not quite, try again" ("Try again" on phone). The child can pick again.
- Right pick: teal border and tint plus "Yes, that is right!" ("Right!" on phone); other choices fade to 50%; Next turns accent and leads to Lesson complete; step 2 turns done.
- Next is disabled until the right answer. **Read to me** reads Otto's current line aloud.
- All lines and feedback are in `content/lesson-04.json`.

### Lesson complete

- Ripple rings and drifting confetti (3 s loop). **Play again** returns to the lesson; **Back to the trail** returns to the map, where stone 4 should now be done and stone 5 current.

### Otto

See `screens/otto-character-sheet.png`: poses and when to use them, colors, rules. Always wears the neckerchief (it follows the accent color); never sad or angry; use the avatar below 64 px.

## Implementation notes

- **Prototype runtime**: `prototype/dc-mini.js` is a tiny interpreter so the design files run as-is. Review only; build the real app in your own framework from the screens, tokens and content files.
- **Touch targets**: at least 48 px on phone, 56 px elsewhere (hard minimum 44 px).
- **Contrast**: all text meets WCAG AA (4.5:1). White on `accent` is 4.6:1; do not lighten the accent.
- **Motion**: respect `prefers-reduced-motion` (stone pulse and confetti stop).
- **Audio**: every Otto line needs a recorded voice clip for Read to me.
- **Color is never the only signal**: right and wrong answers also differ in text.
- **Phone safe areas**: keep the bottom sheet and answer bar above the home indicator (`env(safe-area-inset-bottom)`); the designs do not draw device status bars.
- **Accent**: `#C24E2E` (coral) is the default; teal `#1F6B7A` and purple `#6E4AA8` are alternatives.

## Placeholders to decide

- Lesson titles 1 to 3 and 5 to 8, their summaries, and the 5-step structure of a lesson (only step 2 of lesson 4 is designed).
- Shell rewards (+3 per lesson) and the starting balance (12).
- The Grown-ups area, sign-in and settings are not designed.

## Rebuilding

Requires Python 3, Playwright for Python with Chromium, and `rsvg-convert`. From the kit folder:

```
python3 source/screens.py   # regenerate design/*.dc.html (screens.py: tablet landscape, responsive.py: other breakpoints)
python3 source/export.py    # rebuild prototype, assets, renders and zip into dist/
```

Otto, icons and both maps are drawn in `source/parts.py`; shared screen pieces live in `source/components.py`. Change them there and rebuild so every breakpoint and asset stays in sync.
