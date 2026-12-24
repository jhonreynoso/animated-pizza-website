import { expect, test } from 'vitest';

import { clamp01, polarPoint, seededRandom, smoothstep } from './math';

test('clamp01 keeps values between 0 and 1', () => {
  expect([-2, 0.4, 3].map(clamp01)).toEqual([0, 0.4, 1]);
});

test('smoothstep keeps the ends and the middle in place', () => {
  expect([0, 0.5, 1].map(smoothstep)).toEqual([0, 0.5, 1]);
});

test('polarPoint walks from the center in the given direction', () => {
  const point = polarPoint({ x: 10, y: 10 }, Math.PI / 2, 5);
  expect(point.x).toBeCloseTo(10);
  expect(point.y).toBeCloseTo(15);
});

test('seededRandom is repeatable, between 0 and 1, and varies with the seed', () => {
  const values = Array.from({ length: 50 }, (_, i) => seededRandom(i));
  expect(values).toEqual(Array.from({ length: 50 }, (_, i) => seededRandom(i)));
  expect(values.every((value) => value >= 0 && value < 1)).toBe(true);
  expect(new Set(values).size).toBe(50);
});
