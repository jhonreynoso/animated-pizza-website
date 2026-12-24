import type { Point } from './math';
import { polarPoint, RADIANS_PER_DEGREE, seededRandom } from './math';

const GOLDEN_ANGLE_DEG = 137.5;
/** Extra turn per phase, so two toppings never share the same spiral. */
const PHASE_TURN_DEG = 61;
const PIZZA_CENTER: Point = { x: 50, y: 50 };

export interface ToppingPiece {
  /** Top left corner and width, as percentages of the pizza. */
  left: number;
  top: number;
  size: number;
  rotationDeg: number;
}

interface ToppingLayoutOptions {
  count: number;
  sizePercent: number;
  /** Any number. Different phases give different arrangements. */
  phase: number;
  /** How far from the centre pieces can land, as a percentage of the pizza. */
  radiusPercent?: number;
}

/** Spreads pieces like sunflower seeds: even, but never in rows. */
export function layoutToppingPieces({
  count,
  sizePercent,
  phase,
  radiusPercent = 31,
}: ToppingLayoutOptions): ToppingPiece[] {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i * GOLDEN_ANGLE_DEG + phase * PHASE_TURN_DEG) * RADIANS_PER_DEGREE;
    const evenDistance = radiusPercent * Math.sqrt((i + 0.55) / count);
    const distance = evenDistance * (0.92 + 0.14 * seededRandom(i + phase * 9));
    const center = polarPoint(PIZZA_CENTER, angle, distance);
    const size = sizePercent * (0.88 + 0.26 * seededRandom(i * 3 + phase));
    return {
      left: center.x - size / 2,
      top: center.y - size / 2,
      size,
      rotationDeg: Math.round(seededRandom(i + phase * 17) * 360),
    };
  });
}
