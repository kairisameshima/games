from atlas import SKIN, Atlas, rgb
from outfits.shared.mainstage_paint import fishnet_paint, hardware_paint, halter_paint, hot_pants_paint, jersey_paint, trim_paint
from outfits.shared.rave_paint import accessories

VIOLET, LAVENDER, CYAN = rgb(0xA052F4), rgb(0xDBABFF), rgb(0x48F4F8)
BLACK, SILVER = rgb(0x21192F), rgb(0xE9E7FF)


def paint(wear: Atlas, gear: Atlas) -> None:
    jersey_paint(wear, SKIN, BLACK, LAVENDER, VIOLET, CYAN, SILVER, BLACK, glow=0.90, front_moth=False)
    trim_paint(wear, VIOLET)
    halter_paint(wear, VIOLET, BLACK, SILVER)
    hot_pants_paint(wear, BLACK, VIOLET)
    fishnet_paint(wear, SKIN, BLACK)
    hardware_paint(wear, gear, BLACK, VIOLET)
    accessories(wear, gear, bloom=False)
