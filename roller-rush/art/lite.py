"""Half-size copies of the largest textures, for phones. Run after anything that writes a 2048 texture."""
from pathlib import Path

from PIL import Image

TEXTURES = Path(__file__).parent.parent / 'src' / 'assets' / 'tex'
LARGEST = 1024
# Relief maps store a direction in red and green, so they keep full colour resolution.
SETTINGS = {'.webp': {'quality': 90, 'method': 6}, '.avif': {'quality': 80, 'subsampling': '4:4:4', 'speed': 4}}


def main() -> None:
    for path in sorted(TEXTURES.iterdir()):
        if path.stem.endswith('_lite') or path.suffix not in SETTINGS:
            continue
        with Image.open(path) as image:
            if min(image.size) <= LARGEST:
                continue
            small = image.resize((LARGEST, LARGEST * image.height // image.width), Image.Resampling.LANCZOS)
            out = path.with_stem(f'{path.stem}_lite')
            small.save(out, **SETTINGS[path.suffix])
            print(out.name, small.mode, path.stat().st_size // 1024, 'KB ->', out.stat().st_size // 1024, 'KB')


main()
