export const RADIANS_PER_DEGREE = Math.PI / 180;
export const FULL_TURN_RAD = Math.PI * 2;

export interface Point {
  x: number;
  y: number;
}

export function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

/** Eases 0-1 so it starts and ends slowly. */
export function smoothstep(value: number): number {
  return value * value * (3 - 2 * value);
}

/** Point at `distance` from `center`, in the direction of `angleRad`. */
export function polarPoint(center: Point, angleRad: number, distance: number): Point {
  return {
    x: center.x + Math.cos(angleRad) * distance,
    y: center.y + Math.sin(angleRad) * distance,
  };
}

/** Looks random but always gives the same 0-1 value for the same seed, so layouts are stable. */
export function seededRandom(seed: number): number {
  const value = Math.sin(seed * 127.1 + 11.7) * 43758.5453;
  return value - Math.floor(value);
}
