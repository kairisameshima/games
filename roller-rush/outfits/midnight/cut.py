from dressing import Clothes, without_jacket_and_shorts
from outfits.shared.mainstage import belt_and_loops, fishnets, halter_top, hot_pants, jersey, thigh_straps
from outfits.shared.rave import finish


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = jersey(night=True)
    halter = halter_top()
    nets = fishnets()
    straps = thigh_straps()
    shorts = hot_pants()
    belt = belt_and_loops(shorts[0], night=True)
    return finish(Clothes([top, *edges, *halter, *shorts, *belt, *straps], nets), bloom=False)
