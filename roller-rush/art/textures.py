import io
import sys
import urllib.request
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

OUTPUT = Path(__file__).parent.parent / 'src' / 'assets' / 'tex'
CACHE = Path('/tmp/rr-art/tex/src')
SOURCE = 'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k'


def scan(name: str, kind: str) -> np.ndarray:
    path = CACHE / f'{name}_{kind}.jpg'
    if not path.exists():
        path.parent.mkdir(parents=True, exist_ok=True)
        request = urllib.request.Request(f'{SOURCE}/{name}/{name}_{kind}_1k.jpg', headers={'User-Agent': 'roller-rush-art'})
        path.write_bytes(urllib.request.urlopen(request, timeout=60).read())
    return np.asarray(Image.open(io.BytesIO(path.read_bytes())).convert('RGB'), dtype=np.float32) / 255


def scan_any(name: str, kinds: tuple[str, ...]) -> np.ndarray:
    for kind in kinds:
        try:
            return scan(name, kind)
        except urllib.error.HTTPError:
            continue
    raise FileNotFoundError(f'{name}: none of {kinds}')


def blur(image: np.ndarray, sigma: float) -> np.ndarray:
    return ndimage.gaussian_filter(image, (sigma, sigma, 0) if image.ndim == 3 else sigma, mode='wrap')


def save(name: str, image: np.ndarray, size: int, quality: int, full_chroma: bool, light: int = 0) -> None:
    """`light` is the size of a version that the game shows until the full one is here, so that it can start sooner."""
    OUTPUT.mkdir(parents=True, exist_ok=True)
    whole = Image.fromarray((np.clip(image, 0, 1) * 255 + 0.5).astype(np.uint8))
    picture = whole.resize((size, size), Image.LANCZOS)
    if light:
        whole.resize((light, light), Image.LANCZOS).save(OUTPUT / f'{name}_first.avif', quality=72, subsampling='4:4:4', speed=3)
    if full_chroma:
        picture.save(OUTPUT / f'{name}.avif', quality=quality, subsampling='4:4:4', speed=4)
    else:
        picture.save(OUTPUT / f'{name}.webp', quality=quality, method=6)


def surface(name: str, source: str, size: int, level: float, color: float, contrast: float,
            relief: float, roughness: tuple[float, float], soften: float = 0.0, turn: bool = False) -> None:
    """Writes a tintable albedo and a packed normal.xy + roughness map.

    Vertex colour carries the hue at runtime, so the scan is divided by its own mean.
    `color` keeps that fraction of the scan's hue variation.
    """
    albedo = scan(source, 'diff')
    normal = scan(source, 'nor_gl')[..., :2] * 2 - 1
    rough = scan_any(source, ('rough', 'arm'))
    rough = rough[..., 1] if rough[..., 0].std() != rough[..., 1].std() else rough[..., 0]
    occlusion = scan_any(source, ('ao', 'arm'))[..., 0]
    if turn:
        albedo, rough, occlusion = (np.rot90(a, axes=(0, 1)) for a in (albedo, rough, occlusion))
        normal = np.rot90(normal, axes=(0, 1))
        normal = np.stack([-normal[..., 1], normal[..., 0]], axis=-1)
    if soften:
        albedo, normal = blur(albedo, soften), blur(normal, soften)
    luma = albedo.mean(axis=-1, keepdims=True)
    albedo = luma + (albedo - luma) * color
    detail = albedo / albedo.mean(axis=(0, 1), keepdims=True)
    # Large blotches read as repetition once tiled along a kilometre of boardwalk.
    detail /= np.clip(blur(detail.mean(axis=-1), 90)[..., None], 0.4, 2)
    detail = np.clip(1 + (detail - 1) * contrast, 0.12, 1 / level) * level
    detail *= (0.55 + 0.45 * occlusion)[..., None]
    low, high = roughness
    rough = (rough - rough.mean()) / (rough.std() + 1e-4)
    rough = np.clip((low + high) / 2 + rough * (high - low) / 4, 0.04, 1)
    light = 512 if size > 512 else 0
    save(f'{name}_c', detail, size, 84, False, light)
    save(f'{name}_n', np.dstack([normal * relief * 0.5 + 0.5, rough]), size, 76, True, light)


def fractal(size: int, seed: int, slope: float, low: int, high: int) -> np.ndarray:
    """Tileable noise with a 1/f^slope spectrum, normalised to 0..1."""
    rng = np.random.default_rng(seed)
    f = np.fft.fftfreq(size, 1 / size)
    radius = np.hypot(*np.meshgrid(f, f))
    band = np.where((radius >= low) & (radius <= high), 1 / np.maximum(radius, 1) ** slope, 0)
    field = np.fft.ifft2(band * np.exp(2j * np.pi * rng.random((size, size)))).real
    ranks = field.ravel().argsort().argsort().reshape(size, size) / (size * size - 1)
    return ranks.astype(np.float32)


def waves(size: int = 512) -> None:
    """Directional sea spectrum. RG hold surface slope, B holds height."""
    rng = np.random.default_rng(11)
    f = np.fft.fftfreq(size, 1 / size)
    kx, ky = np.meshgrid(f, f)
    k = np.maximum(np.hypot(kx, ky), 1e-3)
    wind = (kx * 0.45 + ky * 0.9) / k
    energy = np.exp(-(3.2 / k) ** 2) / k ** 3.3 * (0.16 + 0.84 * wind ** 2) * np.exp(-(k / 120) ** 2)
    energy[0, 0] = 0
    spectrum = np.sqrt(energy) * (rng.normal(size=k.shape) + 1j * rng.normal(size=k.shape))
    height = np.fft.ifft2(spectrum).real
    # Sharpen crests without breaking the tile.
    height = height / height.std()
    height = np.sign(height) * np.abs(height) ** 0.92 + 0.13 * height ** 2
    slope_x = (np.roll(height, -1, 1) - np.roll(height, 1, 1)) / 2
    slope_y = (np.roll(height, -1, 0) - np.roll(height, 1, 0)) / 2
    scale = 0.5 / np.percentile(np.abs(np.stack([slope_x, slope_y])), 99.7)
    level = np.clip((height - height.mean()) / (6 * height.std()) + 0.5, 0, 1)
    save('waves', np.dstack([slope_x * scale + 0.5, slope_y * scale + 0.5, level]), size, 88, True, 256)


def grunge(size: int = 512) -> None:
    """Three independent tiling masks: broad blotches, streaked scuffs, fine speckle."""
    blotches = fractal(size, 5, 1.7, 2, 90)
    scuffs = fractal(size, 9, 1.0, 6, 220)
    scuffs = ndimage.gaussian_filter1d(scuffs, 11, axis=0, mode='wrap')
    scuffs = scuffs.ravel().argsort().argsort().reshape(size, size) / size ** 2
    save('grunge', np.dstack([blotches, scuffs, fractal(size, 23, 0.55, 20, 256)]), size, 80, True, 256)


def weave(size: int = 256) -> None:
    """Satin twill for clothing: 32 threads across the tile."""
    v, u = np.mgrid[0:size, 0:size] / size
    threads = 32
    phase = (u * threads + v * threads) % 1
    height = np.abs(np.sin(np.pi * phase)) ** 0.7 + 0.35 * np.abs(np.sin(np.pi * v * threads * 2))
    height += 0.25 * (fractal(size, 3, 0.4, 8, 128) - 0.5)
    dx = (np.roll(height, -1, 1) - np.roll(height, 1, 1)) / 2
    dy = (np.roll(height, -1, 0) - np.roll(height, 1, 0)) / 2
    save('weave_n', np.dstack([0.5 - dx * 0.8, 0.5 - dy * 0.8, 0.45 + 0.35 * (1 - height / height.max())]), size, 82, True)


def main() -> None:
    surface('planks', 'wooden_planks', 1024, 0.62, 0.55, 0.95, 1.0, (0.42, 0.86))
    surface('timber', 'oak_veneer_01', 512, 0.74, 0.35, 0.85, 1.3, (0.4, 0.74), soften=0.7, turn=True)
    surface('siding', 'white_planks_clean', 512, 0.86, 0.15, 0.8, 1.0, (0.38, 0.62), turn=True)
    surface('plaster', 'white_stucco', 512, 0.88, 0.1, 0.7, 1.2, (0.6, 0.88))
    surface('court', 'clean_asphalt', 1024, 0.82, 0.05, 0.55, 0.9, (0.3, 0.56))
    surface('metal', 'blue_metal_plate', 512, 0.86, 0.1, 0.6, 1.0, (0.22, 0.52))
    surface('corrugated', 'corrugated_iron', 512, 0.84, 0.1, 0.6, 1.0, (0.3, 0.6))
    surface('bark', 'palm_tree_bark', 512, 0.66, 0.6, 1.1, 1.2, (0.7, 0.95))
    surface('sand', 'park_sand', 512, 0.8, 0.3, 0.8, 1.0, (0.8, 0.98))
    surface('denim', 'denim_fabric', 512, 0.72, 0.4, 1.0, 1.1, (0.66, 0.92))
    surface('leather', 'leather_white', 512, 0.88, 0.1, 0.7, 1.2, (0.34, 0.6))
    waves()
    grunge()
    weave()


if __name__ == '__main__':
    main()
    sizes = {p.name: p.stat().st_size // 1024 for p in sorted(OUTPUT.iterdir())}
    print(sizes, 'total KB', sum(sizes.values()), file=sys.stderr)
