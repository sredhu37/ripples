"""Writes the Ripple Town illustration set: one SVG per person, expression, portrait and object, PNG previews,
a manifest for scenes and animation, and a zip.

Run after screens.py:  python3 source/export_illustrations.py
Output: dist/ripples-illustrations/ and dist/ripples-illustrations.zip (also copied into the design kit by export.py).
Needs: rsvg-convert, Python playwright with Chromium (for the sheet render).
"""
import json
import pathlib
import re
import shutil
import subprocess

from people import CAST, EXPRESSIONS, figure_svg, frame, portrait_svg
from things import OBJECTS, object_svg

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "dist" / "ripples-illustrations"
SOURCES = ["parts.py", "people.py", "things.py", "illustration_sheet.py", "screens.py", "export_illustrations.py"]

README = """# Ripple Town illustration set, sheet 1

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
"""


def standalone(svg):
    return svg if 'xmlns="http://www.w3.org/2000/svg"' in svg else svg.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ', 1)


def write(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text)


def png(svg_path, out, width):
    out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["rsvg-convert", "-w", str(width), "-o", str(out), str(svg_path)], check=True)


def layers(svg):
    return [{"id": i, **({"pivot": [float(v) for v in p.split()]} if p else {})}
            for i, p in re.findall(r'<(?:g|ellipse) id="([^"]+)"(?: data-name="[^"]*")?(?: data-pivot="([^"]+)")?', svg)]


def build(out=OUT):
    if out.exists():
        shutil.rmtree(out)
    manifest = {"people": [], "objects": [], "expressions": EXPRESSIONS,
                "figureViewBox": [0, 0, 200, 300], "groundY": 292, "centreX": 100}
    for p in CAST:
        d = out / "svg" / "people" / p.id
        rig = standalone(figure_svg(p, "happy", 200, all_expressions=True, label=p.name))
        write(d / f"{p.id}.svg", rig)
        files = {"rig": f"svg/people/{p.id}/{p.id}.svg", "figure": {}, "portrait": {}}
        for e in EXPRESSIONS:
            f = d / f"{p.id}-{e}.svg"
            write(f, standalone(figure_svg(p, e, 200, label=f"{p.name}, {e}")))
            png(f, out / "png" / "people" / f"{p.id}-{e}@2x.png", 400)
            pf = d / f"{p.id}-portrait-{e}.svg"
            write(pf, standalone(portrait_svg(p, e, 128, label=f"{p.name}, {e}")))
            png(pf, out / "png" / "people" / f"{p.id}-portrait-{e}@2x.png", 256)
            files["figure"][e] = f"svg/people/{p.id}/{p.id}-{e}.svg"
            files["portrait"][e] = f"svg/people/{p.id}/{p.id}-portrait-{e}.svg"
        g = frame(p)
        manifest["people"].append({
            "id": p.id, "name": p.name, "about": p.blurb, "age": p.age, "height": p.height,
            "headTopY": round(g["top"], 1), "portraitBackground": p.bg, "files": files, "layers": layers(rig)})
    for oid, name, (w, h), _, gone, note in OBJECTS:
        d = out / "svg" / "objects"
        write(d / f"{oid}.svg", standalone(object_svg(oid, label=name)))
        png(d / f"{oid}.svg", out / "png" / "objects" / f"{oid}@2x.png", w * 2)
        entry = {"id": oid, "name": name, "note": note, "viewBox": [0, 0, w, h], "files": {"default": f"svg/objects/{oid}.svg"}}
        if gone:
            write(d / f"{oid}-gone.svg", standalone(object_svg(oid, gone=True, label=f"{name}, gone")))
            png(d / f"{oid}-gone.svg", out / "png" / "objects" / f"{oid}-gone@2x.png", w * 2)
            entry["files"]["gone"] = f"svg/objects/{oid}-gone.svg"
        manifest["objects"].append(entry)
    write(out / "manifest.json", json.dumps(manifest, indent=2, ensure_ascii=False) + "\n")
    write(out / "README.md", README)
    src = pathlib.Path(__file__).resolve().parent
    (out / "source").mkdir(parents=True, exist_ok=True)
    for f in SOURCES:
        shutil.copy(src / f, out / "source" / f)
    render_sheet(out / "sheet-1.png")
    return out


def render_sheet(dest):
    from playwright.sync_api import sync_playwright
    from illustration_sheet import H, W
    html = (ROOT / "design" / "PeopleSheet.dc.html").read_text().replace(
        '<script src="./support.js"></script>', f'<script src="{(ROOT / "source" / "dc-mini.js").as_uri()}"></script>')
    tmp = ROOT / "dist" / "people-sheet.html"
    tmp.write_text(html)
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": W, "height": H})
        pg.goto(tmp.as_uri())
        pg.evaluate("document.fonts.ready")
        pg.wait_for_timeout(300)
        pg.screenshot(path=str(dest))
        b.close()
    tmp.unlink()


if __name__ == "__main__":
    out = build()
    zip_path = shutil.make_archive(str(out), "zip", out.parent, out.name)
    print("set:", out, "\nzip:", zip_path)
