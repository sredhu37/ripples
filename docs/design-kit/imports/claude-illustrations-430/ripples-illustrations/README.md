# Ripple Town illustration set, sheet 1

People and story objects for Ripples, drawn as code so every file stays editable and consistent.
Review sheet: `sheet-1.png` (live on the design canvas, page "People and things").

## Files

| Folder | Contents |
|---|---|
| `svg/people/<id>/<id>.svg` | The layered rig: every expression inside, `happy` visible, the others `display="none"`. Use this to animate or to switch expressions in code. |
| `svg/people/<id>/<id>-<expression>.svg` | The full figure with one expression, for placing straight into a scene. |
| `svg/people/<id>/<id>-portrait-<expression>.svg` | Round head-and-shoulders portrait on the person's colour, for profile pictures and speech labels. |
| `svg/objects/<id>.svg`, `<id>-gone.svg` | Story objects, each with its own soft shadow; `-gone` is the dashed outline for "used up" or "taken away". |
| `png/` | PNG previews at 2x (figures 400 x 600, portraits 256, objects 2x their size). |
| `manifest.json` | Every file, viewBox, the ground anchor, and the layer ids and pivots for animation. |
| `source/` | The Python that draws everything. `people.py` (cast and rig), `things.py` (objects). |

## Using the people

- Figures share one coordinate system: viewBox `0 0 200 300`, feet on `y = 292` at `x = 100`. Put all people on the same ground line and scale them equally, so heights stay true (Pip is a child, Finn is tall).
- Layer ids are prefixed with the person, for example `finn-head`, `finn-arm-right`, `finn-expr-worried`.
- Rotate `<id>-arm-left`, `<id>-arm-right` around their `data-pivot` (the shoulder) to wave, point or hold something; turn `<id>-head` around its `data-pivot` (the neck) for a nod or a tilt.
- Switch expressions by showing one `<id>-expr-*` group and hiding the rest. Only eyes, brows and mouth change.
- Hands sit at the end of each arm; place an object so its centre is near the hand and move both together.

## Using the objects

- Objects are separate files so a scene can make one appear, pass between people or disappear on its own.
- For "becoming fewer", swap an object for its `-gone` file in the same place, so the count stays visible.
- Coins are money in stories. Shells are the child's rewards and live only in the app's UI; never put a shell inside a story picture.

## Style rules

- Flat shapes, soft highlights, no outlines, like the map. One ink colour for eyes and mouths, one blush.
- Clothes and objects use the app palette. Each person keeps their signature shape (hat, hair, glasses) in every scene.
- Faces stay kind: worried is concern, never fear or tears. Otto stays the only otter.
