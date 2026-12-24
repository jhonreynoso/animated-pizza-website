"""Remove the white background from product photos and size them for the page.

Usage:     python3 tools/remove_background.py PHOTOS_FOLDER OUTPUT_FOLDER
Requires:  pip install pillow numpy scipy

Each photo (pepperoni.jpg) becomes:
  pepperoni.webp        1000 px, for the large views
  pepperoni-mini.webp   280 px, for thumbnails

If a pale edge of the product is lost, lower --color (for example 16).
If a shadow remains around it, raise --color (for example 48).
"""

import argparse
from pathlib import Path

import numpy as np
from PIL import Image, ImageOps
from scipy import ndimage

PHOTO_EXTENSIONS = {".jpg", ".jpeg", ".png", ".webp"}
FULL_SIZE = 1000
MINI_SIZE = 280
MASK_PADDING = 20
CROP_MARGIN = 1.02


def find_product(photo: Image.Image, min_color: int, max_dark: int) -> np.ndarray:
    """Return a mask of the largest area that is colorful or dark. The rest is background."""
    pixels = np.asarray(photo).astype(np.int16)
    brightest, darkest = pixels.max(axis=2), pixels.min(axis=2)
    mask = ((brightest - darkest) > min_color) | (brightest < max_dark)

    # The padding keeps the closing from leaking through the borders of the photo.
    mask = ndimage.binary_closing(np.pad(mask, MASK_PADDING), iterations=8)
    mask = mask[MASK_PADDING:-MASK_PADDING, MASK_PADDING:-MASK_PADDING]
    mask = ndimage.binary_opening(ndimage.binary_fill_holes(mask), iterations=4)

    areas, area_count = ndimage.label(mask)
    if area_count == 0:
        raise ValueError("no product found: check that the background is white")
    sizes = ndimage.sum(mask, areas, range(1, area_count + 1))
    return areas == 1 + np.argmax(sizes)


def cut_out(photo: Image.Image, min_color: int, max_dark: int) -> Image.Image:
    """Return the product on a transparent square, centered and with soft edges."""
    mask = find_product(photo, min_color, max_dark)
    inner_mask = ndimage.binary_erosion(mask, iterations=4).astype(np.float32)
    alpha = (ndimage.gaussian_filter(inner_mask, 2) * 255).astype(np.uint8)

    rows, columns = np.nonzero(mask)
    center_x = (columns.min() + columns.max()) / 2
    center_y = (rows.min() + rows.max()) / 2
    half_side = max(np.ptp(columns), np.ptp(rows)) / 2 * CROP_MARGIN
    box = (
        int(center_x - half_side),
        int(center_y - half_side),
        int(center_x + half_side),
        int(center_y + half_side),
    )
    return Image.fromarray(np.dstack([np.asarray(photo), alpha])).crop(box)


def save_versions(product: Image.Image, output_folder: Path, name: str) -> None:
    full = product.resize((FULL_SIZE, FULL_SIZE), Image.Resampling.LANCZOS)
    full.save(output_folder / f"{name}.webp", quality=86, method=6)
    mini = product.resize((MINI_SIZE, MINI_SIZE), Image.Resampling.LANCZOS)
    mini.save(output_folder / f"{name}-mini.webp", quality=84)


def parse_arguments() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Remove the white background from photos.")
    parser.add_argument("photos", type=Path, help="folder with the original photos")
    parser.add_argument("output", type=Path, help="folder for the results")
    parser.add_argument(
        "--color", type=int, default=38, help="how colorful a pixel must be to count as product"
    )
    parser.add_argument(
        "--dark", type=int, default=135, help="anything darker than this is always product"
    )
    arguments = parser.parse_args()
    if not arguments.photos.is_dir():
        parser.error(f"folder not found: {arguments.photos}")
    return arguments


def main() -> None:
    arguments = parse_arguments()
    photos = sorted(
        path for path in arguments.photos.iterdir() if path.suffix.lower() in PHOTO_EXTENSIONS
    )
    if not photos:
        raise SystemExit(f"no photos in {arguments.photos}")

    arguments.output.mkdir(parents=True, exist_ok=True)
    for path in photos:
        with Image.open(path) as original:
            photo = ImageOps.exif_transpose(original).convert("RGB")
        try:
            product = cut_out(photo, arguments.color, arguments.dark)
        except ValueError as error:
            print(f"{path.name}: {error}")
            continue
        save_versions(product, arguments.output, path.stem)
        print(f"{path.name}: done")


if __name__ == "__main__":
    main()
