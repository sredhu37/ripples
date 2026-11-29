"""Build the app fonts in web/src/kit/fonts/ from the Google Fonts sources.

Nunito.woff2: the variable font (weights 200 to 1000), Latin and Latin Extended.

Fredoka-600.woff2 and Fredoka-700.woff2: Fredoka has no precomposed Polish letters except l with
stroke. Chromium draws them from base letter plus combining accent, Safari falls back to another
font. So the two weights the design kit uses are cut as static fonts and get the 14 Polish
letters as composite glyphs: base letter plus accent, placed by the font's own mark anchors
(the same way Fredoka builds a-acute).
"""

import hashlib
import io
import pathlib
import urllib.request

from fontTools import subset
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

HERE = pathlib.Path(__file__).resolve().parent
CACHE = HERE / ".cache" / "inputs"
OUT = HERE.parent.parent / "web" / "src" / "kit" / "fonts"

RAW = "https://raw.githubusercontent.com/google/fonts"
SOURCES = {
    "Fredoka": (
        f"{RAW}/a60a77e14f28abd4ef243a1b5dfc48df0cec5205/ofl/fredoka/Fredoka%5Bwdth,wght%5D.ttf",
        "2ba02e68b152868aef9ba28e24b3648c7d457fe6f25c761f2c2c53fb61a73fc8",
    ),
    "Nunito": (
        f"{RAW}/8b0a1d0f5983c89bc2b93f1b5fb55f9e252744b5/ofl/nunito/Nunito%5Bwght%5D.ttf",
        "bb55a5ca5c2042335b3991af27c4d0705d0ef41cac6164ac737fd8f2a1e85207",
    ),
}

# Basic Latin, Latin-1, Latin Extended A and B, combining accents, general punctuation,
# euro and rupee signs, arrows, minus.
UNICODES = (
    list(range(0x20, 0x7F))
    + list(range(0xA0, 0x250))
    + list(range(0x300, 0x370))
    + list(range(0x2000, 0x2070))
    + [0x20AC, 0x20B9, 0x2190, 0x2191, 0x2192, 0x2193, 0x2212, 0xFEFF, 0xFFFD]
)


def fetch(name: str) -> pathlib.Path:
    url, sha = SOURCES[name]
    path = CACHE / f"{name}.ttf"
    if not path.exists() or hashlib.sha256(path.read_bytes()).hexdigest() != sha:
        CACHE.mkdir(parents=True, exist_ok=True)
        data = urllib.request.urlopen(url, timeout=60).read()
        got = hashlib.sha256(data).hexdigest()
        if got != sha:
            raise SystemExit(f"fonts: {name} sha256 {got}, expected {sha}")
        path.write_bytes(data)
    return path


# Polish letters missing from Fredoka: code point, glyph name, base glyph, accent glyph.
# Capitals use the accent's ".case" form when the font has one.
POLISH = [
    (0x0105, "aogonek", "a", "uni0328"),
    (0x0104, "Aogonek", "A", "uni0328"),
    (0x0119, "eogonek", "e", "uni0328"),
    (0x0118, "Eogonek", "E", "uni0328"),
    (0x0107, "cacute", "c", "acutecomb"),
    (0x0106, "Cacute", "C", "acutecomb.case"),
    (0x0144, "nacute", "n", "acutecomb"),
    (0x0143, "Nacute", "N", "acutecomb.case"),
    (0x015B, "sacute", "s", "acutecomb"),
    (0x015A, "Sacute", "S", "acutecomb.case"),
    (0x017A, "zacute", "z", "acutecomb"),
    (0x0179, "Zacute", "Z", "acutecomb.case"),
    (0x017C, "zdotaccent", "z", "uni0307"),
    (0x017B, "Zdotaccent", "Z", "uni0307.case"),
]

FREDOKA_WEIGHTS = (600, 700)


def reload(font: TTFont) -> TTFont:
    """Round-trip through bytes: the subsetter trips over tables the instancer left half loaded."""
    buffer = io.BytesIO()
    font.save(buffer)
    buffer.seek(0)
    return TTFont(buffer, lazy=False)


def mark_offset(font: TTFont, base: str, mark: str) -> tuple[int, int]:
    """Offset that puts the accent on the base letter, from the GPOS mark-to-base anchors."""
    for lookup in font["GPOS"].table.LookupList.Lookup:
        for table in lookup.SubTable:
            if lookup.LookupType == 9:
                table = table.ExtSubTable
            if getattr(table, "MarkCoverage", None) is None or not hasattr(table, "BaseCoverage"):
                continue
            marks, bases = table.MarkCoverage.glyphs, table.BaseCoverage.glyphs
            if mark not in marks or base not in bases:
                continue
            record = table.MarkArray.MarkRecord[marks.index(mark)]
            anchor = table.BaseArray.BaseRecord[bases.index(base)].BaseAnchor[record.Class]
            if anchor is None:
                continue
            return (
                round(anchor.XCoordinate - record.MarkAnchor.XCoordinate),
                round(anchor.YCoordinate - record.MarkAnchor.YCoordinate),
            )
    raise SystemExit(f"fonts: no anchor for {mark} on {base}")


def add_polish(font: TTFont) -> None:
    glyf, hmtx = font["glyf"], font["hmtx"]
    order = list(font.getGlyphOrder())
    for code, name, base, mark in POLISH:
        if mark not in glyf.keys():
            mark = mark.removesuffix(".case")
        dx, dy = mark_offset(font, base, mark)
        pen = TTGlyphPen(font.getGlyphSet())
        pen.addComponent(base, (1, 0, 0, 1, 0, 0))
        pen.addComponent(mark, (1, 0, 0, 1, dx, dy))
        glyph = pen.glyph()
        if name not in order:
            order.append(name)
        font.setGlyphOrder(order)
        glyf.glyphOrder = order
        glyf[name] = glyph
        glyph.recalcBounds(glyf)
        hmtx[name] = (hmtx[base][0], glyph.xMin)
        for table in font["cmap"].tables:
            if table.isUnicode():
                table.cmap[code] = name
        if "GDEF" in font and font["GDEF"].table.GlyphClassDef:
            font["GDEF"].table.GlyphClassDef.classDefs[name] = 1


def save(font: TTFont, target: pathlib.Path) -> None:
    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = ["*"]
    options.name_IDs = ["*"]
    options.notdef_outline = True
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=UNICODES)
    subsetter.subset(font)
    OUT.mkdir(parents=True, exist_ok=True)
    subset.save_font(font, str(target), options)
    print(f"fonts: {target.relative_to(HERE.parent.parent)} {target.stat().st_size} bytes")


def build_fredoka() -> None:
    source = fetch("Fredoka")
    for weight in FREDOKA_WEIGHTS:
        font = TTFont(source, lazy=False)
        font = reload(instancer.instantiateVariableFont(font, {"wght": weight, "wdth": 100}))
        add_polish(font)
        save(reload(font), OUT / f"Fredoka-{weight}.woff2")


def build_nunito() -> None:
    save(TTFont(fetch("Nunito"), lazy=False), OUT / "Nunito.woff2")


if __name__ == "__main__":
    build_fredoka()
    build_nunito()
