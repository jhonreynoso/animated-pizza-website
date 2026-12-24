import type { Point } from './math';
import { FULL_TURN_RAD, polarPoint } from './math';

const OUTLINE_POINTS = 240;

/** Waves around the outline, from the widest to the finest. */
type WaveCounts = readonly [number, number, number];

/** Many waves: sauce on the move. */
export const CHOPPY_WAVES: WaveCounts = [7, 12, 23];
/** Few wide waves: sauce resting on the dough. */
export const CALM_WAVES: WaveCounts = [3, 5, 11];

/** Height of each wave, as a fraction of the radius, and how fast it travels with the phase. */
const WAVE_HEIGHTS: WaveCounts = [0.06, 0.035, 0.013];
const WAVE_SPEEDS: WaveCounts = [1, -1.6, 2.3];

interface WavyCircle {
  center: Point;
  radius: number;
  /** Moves the waves along the edge. */
  phase: number;
  /** 0 is a perfect circle, 1 a splash. */
  waviness?: number;
  waves?: WaveCounts;
}

/** Outline of a circle whose edge ripples like a puddle of sauce. */
export function wavyOutline({
  center,
  radius,
  phase,
  waviness = 1,
  waves = CHOPPY_WAVES,
}: WavyCircle): Point[] {
  return Array.from({ length: OUTLINE_POINTS }, (_, i) => {
    const angle = (i / OUTLINE_POINTS) * FULL_TURN_RAD;
    const ripple =
      WAVE_HEIGHTS[0] * Math.sin(angle * waves[0] + phase * WAVE_SPEEDS[0]) +
      WAVE_HEIGHTS[1] * Math.sin(angle * waves[1] + phase * WAVE_SPEEDS[1]) +
      WAVE_HEIGHTS[2] * Math.sin(angle * waves[2] + phase * WAVE_SPEEDS[2]);
    return polarPoint(center, angle, radius * (1 + waviness * ripple));
  });
}

export function toClipPath(points: readonly Point[], unit: 'px' | '%' = 'px'): string {
  const corners = points.map(({ x, y }) => `${x.toFixed(2)}${unit} ${y.toFixed(2)}${unit}`);
  return `polygon(${corners.join(',')})`;
}

/** Radius, in % of the box, at which a layer of the pizza is fully uncovered. */
export const FULL_LAYER_RADIUS = 50;

/** Clip path that uncovers a round layer from its centre. The edge calms down as it arrives. */
export function layerClipPath(radiusPercent: number, phase: number): string {
  const waviness = 1.5 * Math.min(1, Math.max(0, (FULL_LAYER_RADIUS - radiusPercent) / 6));
  const center = { x: 50, y: 50 };
  return toClipPath(
    wavyOutline({ center, radius: radiusPercent, phase, waviness, waves: CALM_WAVES }),
    '%',
  );
}
