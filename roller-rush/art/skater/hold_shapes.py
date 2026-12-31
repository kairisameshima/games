"""Sculpt handles, in mm, per leg in the skater's own left/right convention.

One row per distinct lower-body hold. Width is positive outwards on either side;
height and depth displace the upper seat in the pelvis frame. The fold follows
half the turn of the thigh. Binding and ease control the fabric. Thigh lifts
the front of a compressed hip bend together with the fabric over it.
A single set of handles means symmetry.
"""
from typing import NamedTuple


class Shape(NamedTuple):
    width: float
    height: float
    depth: float
    fold: float
    binding: float
    ease: float
    thigh: float = 0


HOLDS = {
    # Standing, approach and skating. Leave the neutral proportions alone.
    'stand': (Shape(0, 0, 0, 0, 0, 0),),
    'idle': (Shape(1, 1, 1, 1, 1, 0), Shape(0, 0, 0, 0, 0, 0)),
    'change': (Shape(2, 1, 2, 1, 2, 1), Shape(0, -1, 0, 0, 0, 0)),
    'carve': (Shape(1, -1, 1, 1, 1, 0), Shape(3, 2, 4, 3, 3, 1)),
    'slide': (Shape(4, 3, 7, 4, 5, 2), Shape(2, 0, 6, 3, 3, 1)),
    'landing': (Shape(5, 1, 7, 5, 4, 2), Shape(4, 2, 5, 4, 4, 2)),
    'wall': (Shape(3, 3, 6, 4, 4, 1), Shape(2, -1, 2, 2, 2, 1)),
    'loop': (Shape(4, 2, 5, 4, 4, 2), Shape(3, 1, 4, 3, 3, 1)),
    'load': (Shape(4, 1, 4, 4, 3, 2),),
    'throw': (Shape(0, 1, -1, -1, -1, 0), Shape(0, 0, 0, 0, 0, 0)),
    'launch': (Shape(0, 0, 1, 1, 1, 0), Shape(1, 1, 2, 1, 2, 1)),
    'reach': (Shape(2, 2, 3, 2, 2, 1), Shape(1, 1, 2, 1, 2, 0)),
    'stag': (Shape(1, -1, 1, 1, 1, 1), Shape(3, 4, 6, 4, 5, 2)),
    'tuck': (Shape(4, 3, 6, 4, 5, 2), Shape(3, 2, 5, 3, 4, 1)),
    'star': (Shape(2, 3, 5, 3, 4, 1),),

    # Rails. The recorded balances travel between the two extremes of each take.
    'low grind': (Shape(4, 2, 9, 6, 5, 3), Shape(3, 1, 8, 5, 6, 2)),
    'hand-high grind': (Shape(5, 0, 11, 7, 7, 3), Shape(1, 2, 7, 4, 5, 2)),
    'tightrope': (Shape(2, 2, 4, 3, 3, 1, thigh=16), Shape(1, 1, 3, 2, 2, 1, thigh=9)),
    'soul grind': (Shape(3, 3, 6, 4, 4, 2), Shape(2, 1, 3, 3, 3, 1)),
    'makio': (Shape(4, 2, 9, 6, 6, 3), Shape(4, 3, 5, 4, 4, 2)),
    'unity': (Shape(4, 0, 4, 2, 2, 2), Shape(4, 2, 5, 3, 3, 2)),
    'backslide': (Shape(0, 3, 5, 2, 5, 1), Shape(4, 2, 6, 5, 4, 2)),
    'backward grind': (Shape(2, 1, 3, 3, 3, 1), Shape(1, 0, 2, 2, 2, 1)),
    'rail-one foot': (Shape(-1, 4, 6, 2, 6, 1), Shape(1, 0, 1, 1, 1, 0)),
    'rail-low rider': (Shape(1, 4, 8, 4, 6, 2), Shape(3, 0, 5, 4, 3, 2)),
    'rail-superstar': (Shape(3, 4, 5, 4, 5, 1), Shape(0, -1, 0, 0, 0, 0)),
    'rail-arabesque': (Shape(0, 1, -2, -2, -1, 0), Shape(3, 1, 3, 2, 2, 1)),
    'rail-fishbrain': (Shape(1, -1, 10, 5, 7, 3), Shape(5, 2, 6, 4, 4, 2)),
    'rail-switch-up': (Shape(3, 2, 5, 4, 3, 2),),
    'rail-biellmann': (Shape(4, 1, -13, -9, 1, 3), Shape(2, 1, 2, -3, 2, 1)),
    'rail-shoot the duck': (Shape(2, 1, 6, 3, 3, 1), Shape(5, 3, 7, 5, 5, 2)),
    'rail-rail handstand': (Shape(0, 2, 3, 1, 4, 1), Shape(1, 2, 3, 2, 4, 1)),

    # Aerials. A flexed hip with a straight knee still needs a full return.
    'flip-front': (Shape(4, 2, 8, 6, 6, 2),),
    'flip-spin': (Shape(4, 3, 5, 4, 4, 2), Shape(3, 1, 7, 4, 5, 2)),
    'flip-side': (Shape(1, 3, 8, 4, 7, 2),),
    'flip-webster': (Shape(3, 3, 6, 4, 4, 1), Shape(0, 0, 0, 0, 2, 1)),
    'flip-spire': (Shape(1, 0, 1, 1, 1, 0), Shape(1, 0, 1, 0, 1, 0)),
    'flip-layout': (Shape(0, 1, -1, -1, -1, 0),),
    'flip-superman': (Shape(0, 0, 1, 0, 1, 0), Shape(1, 1, 2, 2, 1, 1)),
    'flip-pike': (Shape(2, 1, 7, 3, 4, 1),),
    'flip-cork': (Shape(4, 3, 6, 5, 5, 2), Shape(3, 2, 7, 5, 6, 2)),
    'flip-twist': (Shape(1, 0, 1, 1, 1, 0),),
    'flip-flat': (Shape(1, 1, 3, 2, 2, 1), Shape(3, 3, 5, 3, 4, 1)),
    'flip-misty': (Shape(4, 3, 7, 5, 5, 2), Shape(4, 2, 8, 5, 6, 2)),
    'flip-butterfly': (Shape(-1, 2, 1, -1, 3, 1), Shape(1, 0, 1, 1, 1, 0)),
    'flip-gainer': (Shape(3, 2, 8, 5, 5, 2), Shape(0, -1, 0, 0, 0, 1)),
    'air-toe touch': (Shape(-2, 4, 7, 2, 7, 2),),
    'air-twirl': (Shape(0, 0, 1, 1, 1, 0), Shape(2, 3, 4, 3, 4, 2)),
    'air-daffy': (Shape(2, 3, 5, 3, 4, 1), Shape(-1, 2, 2, 0, 4, 1)),
    'air-cannonball': (Shape(5, 2, 8, 6, 6, 3),),
    'air-method': (Shape(0, 1, 0, 1, 1, 1), Shape(0, 2, 2, 2, 3, 1)),
    'air-superstar': (Shape(3, 4, 5, 4, 5, 1), Shape(0, -1, 0, 0, 0, 0)),
    'air-iron cross': (Shape(2, 1, 1, 1, 1, 1), Shape(1, 0, 1, 0, 1, 0)),
    'air-eagle': (Shape(-1, 2, 2, 1, 4, 1),),
    'air-scorpion': (Shape(3, -4, -8, -7, -4, 2), Shape(2, 1, 2, 1, 2, 1)),
    'air-russian split': (Shape(-2, 2, 10, 3, 8, 2),),

    'wall-wall 360': (Shape(3, 3, 6, 4, 5, 2), Shape(2, 1, 4, 3, 3, 1)),
    'wall-handplant': (Shape(0, 0, -1, 0, -1, 0), Shape(2, 3, 4, 3, 4, 1)),
    'wall-spiral': (Shape(0, 1, -2, -2, -1, 0), Shape(3, 2, 4, 2, 3, 1)),
    'wall-cartwheel': (Shape(0, 2, 2, 1, 3, 1),),
    'wall-layback': (Shape(3, 3, 5, 4, 4, 2), Shape(2, 0, 3, 2, 2, 1)),
    'wall-wall splits': (Shape(-1, 3, 6, 3, 6, 2),),
    'slide-hydroblade': (Shape(0, 2, 3, 1, 4, 1), Shape(5, 1, 9, 6, 6, 3)),
    'slide-sit spin': (Shape(5, 2, 9, 6, 6, 3), Shape(3, 0, 10, 5, 6, 2)),
    'slide-knee slide': (Shape(0, 2, 0, -1, 2, 1),),
    'slide-coffin': (Shape(3, 2, 4, 3, 3, 1),),
    'loop-handstand': (Shape(1, 2, 2, 2, 2, 1), Shape(0, 1, 0, -1, 1, 0)),

    # The lead foot on the deck doesn't switch when the camera or wall does.
    'board-stance': (Shape(3, 2, 3, 2, 3, 1), Shape(1, 1, 2, 2, 2, 1)),
    'board-crouch': (Shape(4, 2, 5, 4, 4, 2), Shape(2, 1, 4, 3, 3, 1)),
    'board-left': (Shape(4, 2, 5, 3, 4, 2), Shape(2, 1, 4, 3, 3, 1)),
    'board-right': (Shape(2, 2, 4, 3, 3, 1), Shape(2, 0, 2, 2, 2, 1)),
    'board-manual': (Shape(3, 3, 5, 3, 4, 1), Shape(2, 0, 3, 2, 2, 1)),
    'board-nose manual': (Shape(3, 1, 4, 3, 3, 1), Shape(1, 2, 3, 3, 3, 2)),
    'board-slide': (Shape(4, 2, 7, 5, 5, 2), Shape(3, 1, 7, 5, 5, 2)),
    'board-wall left': (Shape(4, 2, 5, 4, 4, 2), Shape(2, 2, 4, 3, 3, 1)),
    'board-wall right': (Shape(4, 3, 6, 4, 4, 2), Shape(2, 1, 4, 3, 3, 1)),
    'board-loop': (Shape(4, 2, 5, 4, 4, 2), Shape(2, 1, 4, 3, 3, 1)),
    'board-pop': (Shape(3, 3, 5, 4, 4, 2), Shape(2, 0, 2, 1, 2, 1)),
    'board-extend': (Shape(2, 1, 3, 2, 2, 1), Shape(1, 0, 2, 1, 1, 0)),
    'board-land': (Shape(5, 1, 6, 5, 5, 2), Shape(3, 1, 5, 4, 4, 2)),
    'board-ollie': (Shape(4, 3, 5, 4, 4, 2), Shape(2, 2, 4, 3, 3, 1)),
    'board-boned ollie': (Shape(3, 3, 5, 3, 4, 1), Shape(3, 2, 4, 4, 3, 2)),
    'board-shifty': (Shape(3, 3, 5, 4, 4, 2), Shape(3, 1, 4, 3, 3, 1)),
    'board-flick': (Shape(2, 4, 6, 4, 5, 2), Shape(2, 0, 3, 2, 2, 1)),
    'board-heel': (Shape(4, 3, 6, 4, 5, 2), Shape(2, 0, 2, 2, 2, 1)),
    'board-scoop': (Shape(3, 3, 6, 4, 5, 2), Shape(2, 1, 3, 2, 3, 1)),
    'board-flick scoop': (Shape(2, 4, 6, 4, 5, 2), Shape(2, 1, 3, 2, 2, 1)),
    'board-heel scoop': (Shape(4, 3, 6, 4, 5, 2), Shape(2, 1, 3, 2, 2, 1)),

    # In a grind the tap changes which foot carries the load.
    'board-50-50': (Shape(3, 2, 5, 3, 4, 1, thigh=27), Shape(2, 1, 3, 3, 3, 1, thigh=15)),
    'board-50-50 tap': (Shape(3, 2, 8, 5, 5, 2),),
    'board-boardslide': (Shape(3, 2, 4, 3, 3, 1), Shape(2, 2, 4, 3, 3, 1)),
    'board-boardslide tap': (Shape(2, 2, 3, 2, 2, 1), Shape(1, 1, 3, 2, 2, 1)),
    'board-5-0': (Shape(3, 3, 6, 4, 5, 2), Shape(3, 1, 3, 3, 2, 1)),
    'board-5-0 tap': (Shape(4, 1, 9, 6, 7, 3), Shape(2, 2, 6, 4, 6, 2)),
    'board-crooked grind': (Shape(4, 1, 5, 3, 3, 2), Shape(1, 3, 5, 3, 5, 1)),
    'board-crooked grind tap': (Shape(4, 2, 6, 5, 4, 2), Shape(1, 3, 6, 4, 6, 2)),
    'board-tailslide': (Shape(2, 3, 5, 3, 5, 1), Shape(3, 1, 4, 3, 3, 2)),
    'board-tailslide tap': (Shape(1, 3, 6, 3, 5, 1), Shape(4, 1, 4, 4, 3, 2)),
    'board-nosegrind': (Shape(3, 1, 5, 3, 3, 1), Shape(1, 3, 4, 3, 4, 2)),
    'board-nosegrind tap': (Shape(3, 1, 9, 6, 6, 3), Shape(-1, 4, 6, 3, 7, 2)),
    'board-smith grind': (Shape(2, 2, 4, 3, 3, 1), Shape(3, 1, 4, 3, 3, 2)),
    'board-smith grind tap': (Shape(2, 2, 4, 3, 4, 1), Shape(3, 1, 4, 4, 3, 2)),
    'board-bluntslide': (Shape(1, 3, 6, 4, 5, 2), Shape(3, 0, 4, 3, 3, 1)),
    'board-bluntslide tap': (Shape(2, 1, 9, 6, 7, 3), Shape(3, 2, 6, 4, 5, 2)),
    'board-darkslide': (Shape(2, 2, 4, 3, 3, 1), Shape(2, 1, 4, 3, 3, 1)),
    'board-darkslide tap': (Shape(1, 1, 2, 1, 2, 1), Shape(1, 0, 1, 1, 1, 0)),
    'board-noseslide': (Shape(3, 1, 4, 3, 3, 1), Shape(1, 3, 5, 3, 4, 2)),
    'board-noseslide tap': (Shape(4, 1, 5, 4, 3, 2), Shape(1, 3, 5, 3, 5, 2)),

    'board-air-kickflip': (Shape(3, 3, 6, 4, 5, 2), Shape(2, 1, 4, 3, 3, 1)),
    'board-air-pop shove-it': (Shape(3, 3, 6, 4, 5, 2), Shape(3, 2, 5, 4, 4, 2)),
    'board-air-heelflip': (Shape(4, 3, 6, 5, 5, 2), Shape(1, 2, 3, 2, 3, 1)),
    'board-air-varial kickflip': (Shape(4, 3, 6, 5, 5, 2), Shape(2, 1, 4, 3, 3, 1)),
    'board-air-hardflip': (Shape(2, 3, 8, 5, 6, 2), Shape(1, 2, 4, 3, 4, 1)),
    'board-air-japan air': (Shape(1, 2, 5, 2, 4, 2), Shape(2, 1, 4, 2, 3, 1)),
    'board-air-360 flip': (Shape(3, 3, 8, 5, 6, 2), Shape(1, 2, 5, 3, 5, 2)),
    'board-air-christ air': (Shape(1, 1, 2, 1, 2, 1), Shape(1, 1, 2, 1, 1, 1)),
    'board-air-impossible': (Shape(-1, 4, 7, 3, 7, 2), Shape(2, 1, 4, 3, 3, 1)),
    'board-air-airwalk': (Shape(3, 3, 6, 3, 4, 1), Shape(0, 2, 3, 1, 4, 1)),
    'board-air-benihana': (Shape(3, 2, 5, 4, 4, 2), Shape(-1, 3, 5, 2, 6, 1)),
    'board-wall-wall grab': (Shape(4, 1, 9, 6, 6, 3), Shape(1, 3, 6, 4, 6, 2)),
    'board-wall-wall 360': (Shape(4, 1, 9, 6, 6, 3), Shape(1, 3, 6, 4, 6, 2)),
    'board-wall-bert slide': (Shape(3, 2, 8, 6, 6, 3), Shape(2, 2, 4, 4, 4, 2)),
    'board-wall-invert': (Shape(1, 4, 7, 5, 6, 2), Shape(1, 1, 3, 2, 3, 1)),
    'board-wall-wall stalefish': (Shape(3, 2, 5, 4, 4, 2), Shape(-2, 3, 2, 1, 6, 1)),
    'board-slide-layback': (Shape(3, 2, 4, 3, 4, 2), Shape(2, 1, 4, 3, 3, 1)),
    'board-slide-coleman slide': (Shape(4, 3, 6, 5, 5, 2), Shape(0, 2, 7, 3, 6, 2)),
    'board-slide-slide 360': (Shape(4, 2, 7, 5, 6, 2), Shape(2, 2, 7, 4, 6, 2)),
    'board-slide-coffin': (Shape(2, 1, 3, 2, 2, 1),),
    'board-loop-stalefish 720': (Shape(3, 2, 5, 4, 4, 2), Shape(-2, 3, 2, 1, 6, 1)),
    'board-loop-nosebone roll': (Shape(3, 1, 9, 5, 6, 2), Shape(2, 2, 7, 5, 6, 2)),
    'board-loop-melon side flip': (Shape(2, 0, 10, 6, 8, 3), Shape(2, 2, 5, 3, 4, 2)),
    'board-loop-nosegrab front flip': (Shape(3, 1, 9, 6, 7, 3), Shape(3, 2, 5, 4, 4, 2)),
    'board-loop-rocket 720': (Shape(4, 1, 10, 6, 7, 3), Shape(3, 2, 6, 4, 5, 2)),
    'board-loop-mute misty': (Shape(4, 1, 10, 7, 7, 3), Shape(1, 3, 6, 4, 6, 2)),
    'board-grab-back': (Shape(-2, 3, 4, 0, 7, 2), Shape(-2, 1, 1, -2, 5, 1)),
    'board-grab-pike': (Shape(4, 0, 11, 7, 7, 3), Shape(1, 3, 6, 4, 6, 2)),
    'board-grab-layout': (Shape(4, 2, 7, 5, 4, 2), Shape(-3, 3, 6, 2, 8, 2)),
    'board-grab-webster': (Shape(4, 1, 10, 6, 7, 3), Shape(1, 3, 7, 4, 7, 2)),
    'board-grab-misty': (Shape(3, 1, 9, 6, 7, 3), Shape(2, 2, 5, 4, 5, 2)),
}
