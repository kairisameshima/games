"""Shared geometry for Winter Chalet and its After Dark pair: the ski goggles pushed up on the
helmet and the single bubble ponytail they both wear instead of the plain one."""
import hair
import parts
from outfits.shared.bodice import helmet_band
from outfits.shared.chains import Bones, chain_bones, chain_weights
from outfits.shared.headwear import visor
from outfits.shared.rave_hair import bubbles

# Continues hair.SPINE further down her back, so the bubbles reach well past her shoulder blades.
SPINE_TAIL = [*hair.SPINE, (0, 0.136, 1.028), (0, 0.118, 0.952)]
# Where the lens sits and where the elastic strap crosses, both shares from the helmet's crown (0) to its rim (1).
GOGGLE_COVER, GOGGLE_STRAP = 0.58, 0.74


def ski_goggles() -> list:
    """Mirrored lenses pushed up above her brow, held by a wide elastic strap around the shell."""
    lens = visor()
    parts.label(lens, 'lens')
    cover = helmet_band(GOGGLE_COVER, 0.028, 'strap')
    strap = helmet_band(GOGGLE_STRAP, 0.030, 'strap')
    return [lens, cover, strap]


def bubble_ponytail() -> tuple[list, Bones]:
    """One thick ponytail gathered into rounded bubbles by ties every few inches, instead of the plain braid."""
    path = parts.spline(SPINE_TAIL, 80)
    names = [f'bunchHead_bubbles_{i}' for i in range(1, 8)]
    bones = chain_bones(names, 'head', path)
    locks = bubbles(path)
    for obj in locks:
        chain_weights(obj, path, names)
    return locks, bones
