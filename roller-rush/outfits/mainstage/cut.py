from dressing import Clothes, without_jacket_and_shorts
from outfits.shared.mainstage import belt_and_loops, cargo_shorts, jersey
from outfits.shared.rave import finish


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = jersey(night=False)
    shorts = cargo_shorts()
    belt = belt_and_loops(shorts[0], night=False)
    return finish(Clothes([top, *edges, *shorts, *belt]), bloom=False)
