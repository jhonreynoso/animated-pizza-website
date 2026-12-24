import { expect, test } from 'vitest';

import { layerClipPath, toClipPath, wavyOutline } from './outline';

const center = { x: 100, y: 50 };
const distances = (waviness: number) =>
  wavyOutline({ center, radius: 40, phase: 2, waviness }).map((point) =>
    Math.hypot(point.x - center.x, point.y - center.y),
  );

test('without waviness the outline is a circle', () => {
  for (const distance of distances(0)) expect(distance).toBeCloseTo(40);
});

test('waves move the edge in and out, within their combined height', () => {
  const edge = distances(1);
  expect(Math.max(...edge)).toBeGreaterThan(41);
  expect(Math.min(...edge)).toBeLessThan(39);
  expect(Math.max(...edge)).toBeLessThanOrEqual(40 * 1.108);
});

test('clip paths list every corner with its unit', () => {
  const corners = [
    { x: 0, y: 1.239 },
    { x: 50, y: 100 },
  ];
  expect(toClipPath(corners)).toBe('polygon(0.00px 1.24px,50.00px 100.00px)');
  expect(toClipPath(corners, '%')).toBe('polygon(0.00% 1.24%,50.00% 100.00%)');
});

test('a covered layer collapses into its center', () => {
  expect(new Set(layerClipPath(0, 1).slice('polygon('.length, -1).split(','))).toEqual(
    new Set(['50.00% 50.00%']),
  );
});
