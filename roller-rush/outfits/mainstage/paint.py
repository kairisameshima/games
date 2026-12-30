from atlas import SKIN, Atlas, rgb
from outfits.shared.mainstage_paint import cargo_paint, hardware_paint, jersey_paint, trim_paint
from outfits.shared.rave_paint import accessories

VIOLET, LAVENDER, CYAN = rgb(0xA052F4), rgb(0xDBABFF), rgb(0x48F4F8)
BLACK, SILVER, JERSEY = rgb(0x21192F), rgb(0xE9E7FF), rgb(0x221B30)


def paint(wear: Atlas, gear: Atlas) -> None:
    jersey_paint(wear, SKIN, JERSEY, LAVENDER, VIOLET, CYAN, SILVER, BLACK, glow=0.30, front_moth=True)
    trim_paint(wear, VIOLET)
    cargo_paint(wear, JERSEY, VIOLET)
    hardware_paint(wear, gear, BLACK, VIOLET)
    accessories(wear, gear, bloom=False)
