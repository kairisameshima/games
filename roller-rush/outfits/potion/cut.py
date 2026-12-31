import bpy
import numpy as np

import garments as tailor
import parts
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bodice import ankle_sock, close_waist
from outfits.shared.dresses import puffed_dress
from outfits.shared.frills import on_cone, rose, tier
from outfits.shared.potion import charm_set, helmet_charm
from outfits.shared.uniform import covered_briefs, remove_skin_under_sleeves, skirt_cone

# The coat is shorter in front than directly behind her, like a riding habit.
SKIRT_HEM, SKIRT_FLARE, SKIRT_SHORT = 0.698, 0.43, 0.82
BUTTON_HEIGHTS = (1.185, 1.145, 1.105)


def hem_length(turn: np.ndarray) -> np.ndarray:
    behind = 0.5 + 0.5 * np.sin(turn)
    return SKIRT_SHORT + (1 - SKIRT_SHORT) * behind ** 1.3


def layered_skirt(under: bpy.types.Object) -> tuple[bpy.types.Object, list[bpy.types.Object], tailor.Bones]:
    """A single long coat-skirt, trimmed in gold at the hem, with a ruffled petal layer peeking out beneath it."""
    cone = skirt_cone(under, SKIRT_HEM, SKIRT_FLARE, 0.004)
    turn = np.linspace(0, 2 * np.pi, 220, endpoint=False)
    length = hem_length(turn)
    down = np.linspace(0, 1, 20)[:, None] * length[None, :]
    base = parts.grid('skirt', 'skirt', on_cone(cone, turn, down), wrap=True, flip=True)
    bones = tailor.swing(base, cone, np.tile(turn, len(down)), down.ravel())
    hem_loop = min(tailor.loops(base), key=lambda loop: loop[:, 2].mean())
    trim = sewn_to(base, [tailor.tape('skirtTrim', 'collar', hem_loop, tailor.UP, 0.009, 0.0026, 160)])
    petals = tier(cone, length, turn, 0.90, 0.20, 0.012, 18, 0.0)
    return base, [*trim, *petals], bones


def build() -> Clothes:
    """Elixir: an apothecary's coatdress over a puffed white blouse, with a heart flask and bubbles on her belt."""
    without_jacket_and_shorts()
    vest, vest_edges = puffed_dress()
    skirt, skirt_bits, bones = layered_skirt(vest)
    sash = tailor.belt(vest, width=0.034, ease=0.0040)
    buckle = tailor.aim(tailor.boss('buckle', 0.016, 0.013, 0.006), *tailor.front_of(sash, 0.0, tailor.WAIST))
    close_waist(vest, [sash, buckle], vest_edges)
    buttons = [tailor.aim(tailor.boss('vestButton', 0.0075, 0.0075, 0.0038, steps=18), *tailor.front_of(vest, 0.0, z)) for z in BUTTON_HEIGHTS]
    sewn_to(vest, buttons, 1)
    brooch_point, brooch_out = tailor.front_of(vest, 0.072, 1.205)
    brooch = parts.rigid(rose(brooch_point + brooch_out * 0.004, brooch_out, 0.022), 'chest')
    band, pendant = tailor.choker()
    parts.label(band, 'ribbon')
    parts.label(pendant, 'stud')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant)]
    charms = charm_set(sash)
    kneepads = legwear(bpy.data.objects['body'], socks=False)
    clothes = Clothes([vest, *vest_edges, skirt, *skirt_bits, sash, buckle, *buttons, brooch, *necklace, *charms, *helmet_charm(), *covered_briefs('trousers')],
                      [*ankle_sock(0.470, False), *kneepads, *handwear(guards=False)], bones, swinging=[skirt, *skirt_bits])
    remove_skin_under_sleeves()
    return clothes
