"""Registry of lesson-group maps. Add a group module here and rerun screens.py and export.py."""
import world_business
import world_government
import world_history
import world_technology
import world_markets
import world_money
from world_screens import group_data, map_landscape, map_phone

# group module, Otto's teaser on the landscape map, shorter teaser on phone
GROUPS = [
    (world_money, "Hi, I'm Otto! This is my den. Let's find out what money is!", "Hi, I'm Otto! Let's go!"),
    (world_business, "Next stop: Shop Lane! Lots of cheap sweet rolls, or one pricey pair of boots?", "Next stop: Shop Lane!"),
    (world_markets, "Next stop: the apple stall! Something funny is happening to apple prices.", "Next stop: the apple stall!"),
    (world_government, "Next stop: the Three Houses! How do homes, shops and the town hall keep each other in balance?", "Next stop: the Three Houses!"),
    (world_history, "Next stop: the New Bridge! Let's see how towns were mended and rebuilt.", "Next stop: the New Bridge!"),
    (world_technology, "Next stop: the Idea Lab! Let's meet computers that can learn.", "Next stop: the Idea Lab!"),
]

ROW_PITCH = 1400  # vertical distance between group rows on the canvas page


def board_name(group, phone=False):
    return f"Map{group.ID.title()}{'Phone' if phone else ''}.dc.html"


def builders():
    out = {}
    for g, teaser, teaser_phone in GROUPS:
        out[board_name(g)] = lambda g=g, t=teaser: map_landscape(g, t)
        out[board_name(g, True)] = lambda g=g, t=teaser_phone: map_phone(g, t)
    return out


def canvas_entries():
    boards, notes = {}, {}
    for g, *_ in GROUPS:
        y = (g.NUMBER - 1) * ROW_PITCH
        boards[board_name(g)] = {"x": 0, "y": y, "w": 1194, "h": 834, "title": f"{g.TITLE} map, landscape",
                                 "page": "maps", "is_interactive": True, "radius": 24}
        boards[board_name(g, True)] = {"x": 1274, "y": y, "w": 390, "h": 844, "title": f"{g.TITLE} map, phone",
                                       "page": "maps", "is_interactive": True, "radius": 24}
        notes[f"group{g.NUMBER}"] = {"x": 0, "y": y - 300, "text": f"Group {g.NUMBER}: {g.TITLE}", "kind": "title1",
                                     "maxW": 1664, "page": "maps"}
    return boards, notes


def content():
    return [group_data(g) for g, *_ in GROUPS]
