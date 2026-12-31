import bpy

import garments as tailor
import parts
import rig
import trims
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bodice import ankle_sock, close_waist
from outfits.shared.overtime import HEM, belt_fob, glasses, necktie, vest_opening
from outfits.shared.uniform import bind_edges, covered_briefs, remove_skin_under_sleeves
from sew import stiffen

SKIRT_HEM, SKIRT_FLARE = 0.690, 0.245
# Height of each of the waistcoat's three brass buttons, the top one closing the V.
BUTTONS = (1.141, 1.096, 1.051)


def build() -> Clothes:
    """Overtime: a pinstripe waistcoat over a long-sleeved blouse and necktie, a pleated mini, the little
    brass key on her belt and cherry reading glasses."""
    without_jacket_and_shorts()

    blouse = tailor.fitted('blouse', 'suit', (*tailor.TORSO, *tailor.ARMS), [tailor.above(HEM)], 0.0046,
                           opening=lambda co: tailor.sleeve_end(co, 0.90), hips=0.009, slack=0.012, bending=8.0, frames=18)
    collar = trims.stand_collar(tailor.neckline(blouse), 'collar', [(x, z * 0.68) for x, z in trims.COLLAR])
    blouse_trims = [collar, *necktie(blouse)]
    for loop in tailor.loops(blouse):
        if abs(loop[:, 0].mean()) > 0.2:
            blouse_trims.append(tailor.tape('cuff', 'collar', loop, tailor.arm_axis(loop), 0.018))
    sewn_to(blouse, blouse_trims)

    # The outer layer must follow the settled shirt, including its skin weights at the shoulder.
    vest = blouse.copy()
    vest.data = blouse.data.copy()
    vest.name = 'waistcoat'
    bpy.context.collection.objects.link(vest)
    tailor.trim(vest, vest_opening)
    parts.shell_mesh(vest, 0.0075)
    parts.label(vest, 'jacket')
    vest_edges = bind_edges(vest)
    buttons = []
    for z in BUTTONS:
        button = tailor.aim(tailor.boss('button', 0.009, 0.009, 0.004, steps=16), *tailor.front_of(vest, 0.0, z))
        sewn_to(vest, [button], 1)
        stiffen(button)
        buttons.append(button)

    belt = tailor.belt(vest, width=0.040, ease=0.0020)
    buckle = tailor.aim(tailor.boss('buckle', 0.024, 0.018, 0.007, 0.5), *tailor.front_of(belt, 0.0, tailor.WAIST))
    close_waist(vest, [belt], vest_edges)
    sewn_to(belt, [buckle], 0)
    fob = belt_fob(belt)

    skirt, bones = tailor.skirt(vest, hem=SKIRT_HEM, flare=SKIRT_FLARE)

    clothes = Clothes([blouse, *blouse_trims, vest, *vest_edges, *buttons, belt, buckle, *fob, skirt, *glasses(), *covered_briefs('trousers')],
                      [*ankle_sock(0.80, False), *legwear(bpy.data.objects['body'], socks=False), *handwear(guards=False)],
                      bones, swinging=[skirt], sealed=(rig.UPPER_ARM,))
    remove_skin_under_sleeves()
    return clothes
