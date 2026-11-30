"""Generate the supplied illustration set without deleting other kit assets."""
from pathlib import Path

from people import CAST, EXPRESSIONS, figure_svg, portrait_svg
from things import OBJECTS, object_svg


def build(out):
    out = Path(out)
    for person in CAST:
        folder = out / 'people' / person.id
        folder.mkdir(parents=True, exist_ok=True)
        for expression in EXPRESSIONS:
            (folder / f'{person.id}-{expression}.svg').write_text(
                figure_svg(person, expression, 200, label=f'{person.name}, {expression}', standalone=True))
            (folder / f'{person.id}-portrait-{expression}.svg').write_text(
                portrait_svg(person, expression, 128, label=f'{person.name}, {expression}', standalone=True))
    folder = out / 'objects'
    folder.mkdir(parents=True, exist_ok=True)
    for object_id, name, _, _, gone, _ in OBJECTS:
        (folder / f'{object_id}.svg').write_text(object_svg(object_id, standalone=True, label=name))
        if gone:
            (folder / f'{object_id}-gone.svg').write_text(
                object_svg(object_id, gone=True, standalone=True, label=f'{name}, gone'))


if __name__ == '__main__':
    build(Path(__file__).resolve().parent.parent / 'assets' / 'illustrations')
