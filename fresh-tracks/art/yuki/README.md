# Yuki

Yuki's face, expressions and hair strands come from **HairSample_Female** by pixiv Inc., one of the VRoid sample models
pixiv released under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The licence is written in the model
file itself and listed in [pixiv's notice](https://vroid.pixiv.help/hc/en-us/articles/4402614652569). CC0 allows
changes, redistribution and commercial use without credit. The credit here is a courtesy.

Everything else about her is made by the scripts in this folder: the repainted eyes, the hat, goggles, jacket, trousers,
boots, mittens and the penguin backpack. They are CC0 as well.

## Rebuilding her

1. Download `HairSample_Female.vrm` from [VRoid Hub](https://hub.vroid.com/en) or a mirror of pixiv's CC0 samples.
   The build was made from a file whose SHA-256 is
   `d9ef39f04e54b3684d31a8db47efe4c2537b80f1bc15dedce3ae3d1d2acebda2`.
2. Run Blender 5.2 without its window. It takes about seven seconds and writes `src/assets/yuki.glb`.

   ```sh
   blender -b --factory-startup -P art/yuki/build.py -- path/to/HairSample_Female.vrm
   ```

| File | Holds |
| --- | --- |
| `skeleton.py` | Bone positions. Limbs follow the same rules as `src/render/rig.ts`, so the game can drive them. |
| `outfit.py` | Every garment as a solid shape, with its colours and how it follows the bones. |
| `head.py` | The parts taken from the base model, the repainted face texture and the list of expressions. |
| `hair.py` | Fringe, side locks and twin tails. |
| `shapes.py`, `glb.py` | The shape toolkit and the model file format. |
