"""Measurements shared between the cut and the paint of Jackpot and Jackpot After Dark, so neither
drifts from the other. No `bpy` here: the painter runs outside Blender."""

# Where the bow tie sits, pressed onto the collar in front of the throat.
CENTRE = (0.0, 0.0, 1.331)
BOW_TAG, CARD_TAG = 4, 5

# A repeating row of the four suits: spade, heart, diamond, club, one every `PITCH` metres,
# each about `SIZE` metres across.
PITCH, SIZE = 0.034, 0.0115

# Knife pleats around the night skirt: `garments.skirt` always cuts 26, whatever the hem or flare.
PLEATS = 26

