"""Paint recipes by number. The number travels through the bakes, so the painter knows what each texel is."""

COATS = [
    'skin', 'jacket', 'rib', 'zip', 'denim', 'denim_trim', 'sock', 'neoprene', 'cap', 'strap', 'glove', 'plate', 'shell', 'shell_trim',
    'liner', 'buckle', 'leather', 'sole', 'heel', 'lace', 'metal', 'wheel', 'hub', 'rubber', 'tongue', 'hair', 'scrunchie', 'brow', 'lash',
    'suit', 'tights', 'cape', 'collar', 'belt', 'clasp', 'stud', 'float', 'duck', 'crest', 'headset', 'peak', 'skirt', 'chain',
    'coat', 'lining', 'trousers', 'rope', 'towel', 'fan', 'braid', 'epaulette', 'plume', 'mask', 'fur', 'frill', 'ribbon', 'bell', 'fin', 'teeth', 'brass', 'porthole', 'hose', 'sheath', 'horn', 'whip',
    'lens',
]
# Hard parts share the second atlas and shader. Everything else that is not listed below is cloth or skin.
GEAR = (
    'shell', 'shell_trim', 'liner', 'cap', 'plate', 'buckle', 'leather', 'sole', 'heel', 'lace', 'metal', 'wheel', 'hub', 'rubber', 'tongue',
    'clasp', 'stud', 'float', 'duck', 'crest', 'headset', 'peak', 'chain', 'fan', 'braid', 'epaulette', 'plume', 'mask', 'bell', 'teeth', 'brass', 'porthole', 'hose', 'sheath', 'horn', 'whip',
    'lens',
)
# Lacquered parts of the helmet, and whatever else needs a clear coat.
LACQUERED = ('shell', 'peak', 'mask', 'bell', 'porthole', 'horn', 'whip')
# Coloured by the shader, so they need no room in an atlas.
UNPAINTED = ('hair', 'brow', 'lash')
