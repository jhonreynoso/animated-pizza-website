import type { TextureKind } from '../data/pizzas';
import { clamp01, seededRandom, smoothstep } from './math';

type Rgb = [red: number, green: number, blue: number];

/** Pixels per noise cell: larger values give larger clouds. */
const CELL_SIZE_PX = 46;
/** How far clouds are pushed by other clouds, which gives them their swirls. */
const SWIRL = 2.2;

/** Smooth random value between 0 and 1 at any point of the plane. */
function valueNoise(x: number, y: number, seed: number): number {
  const column = Math.floor(x);
  const row = Math.floor(y);
  const mixX = smoothstep(x - column);
  const mixY = smoothstep(y - row);
  const corner = (right: number, down: number) =>
    seededRandom((column + right) * 1.7 + (row + down) * 57.3 + seed);
  const top = corner(0, 0) * (1 - mixX) + corner(1, 0) * mixX;
  const bottom = corner(0, 1) * (1 - mixX) + corner(1, 1) * mixX;
  return top * (1 - mixY) + bottom * mixY;
}

/** Three layers of noise, each finer and fainter than the last. */
function cloudNoise(x: number, y: number, seed: number): number {
  return (
    valueNoise(x, y, seed) * 0.55 +
    valueNoise(x * 2.1, y * 2.1, seed + 3) * 0.3 +
    valueNoise(x * 4.3, y * 4.3, seed + 7) * 0.15
  );
}

function grayscale(value: number): Rgb {
  return [value, value, value];
}

interface TexturePoint {
  noise: number;
  x: number;
  y: number;
  /** 0 at the top of the texture, 1 at the bottom. */
  heightRatio: number;
}

const TEXTURE_COLORS: Record<TextureKind, (point: TexturePoint) => Rgb> = {
  marble: ({ noise, x, y }) => {
    const vein = 1 - Math.abs(Math.sin((x * 0.5 + y * 0.9 + noise * 3.4) * 2.1));
    return grayscale(70 + 90 * noise + 160 * vein ** 7);
  },
  embers: ({ noise, heightRatio }) => {
    const heightFade = clamp01((heightRatio - 0.1) * 1.3);
    const glow = (1 - Math.abs(noise - 0.5) * 2) ** 9 * heightFade;
    return [255 * glow, 110 * glow, 30 * glow];
  },
  smoke: ({ noise }) => grayscale(30 + 200 * noise),
};

/** RGBA pixels of a texture, row by row. */
export function createTexturePixels(
  kind: TextureKind,
  seed: number,
  width: number,
  height: number,
): Uint8ClampedArray<ArrayBuffer> {
  const pixels = new Uint8ClampedArray(width * height * 4);
  for (let row = 0; row < height; row++) {
    for (let column = 0; column < width; column++) {
      const x = column / CELL_SIZE_PX;
      const y = row / CELL_SIZE_PX;
      const noise = cloudNoise(
        x + SWIRL * cloudNoise(x, y, seed + 20),
        y + SWIRL * cloudNoise(y, x, seed + 40),
        seed,
      );
      const color = TEXTURE_COLORS[kind]({ noise, x, y, heightRatio: row / height });
      pixels.set([...color, 255], (row * width + column) * 4);
    }
  }
  return pixels;
}
