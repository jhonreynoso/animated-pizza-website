import { expect, test } from 'vitest';

import { getSlicePose, getStrandEnds, toSliceTransform } from './slice-geometry';

test('the slice starts in place', () => {
  const pose = getSlicePose(0);
  expect(pose.pull).toBe(0);
  expect(pose.offset.y).toBeCloseTo(0);
  const { onSlice, onPizza } = getStrandEnds(0.5, 395, pose);
  expect(onSlice.x).toBeCloseTo(onPizza.x);
  expect(onSlice.y).toBeCloseTo(onPizza.y);
});

test('pulling lifts the slice and stops before the end of the scroll', () => {
  expect(getSlicePose(0.5).offset.y).toBeLessThan(0);
  expect(getSlicePose(0.92)).toEqual(getSlicePose(1));
});

test('strands hang from the cut on their side', () => {
  const pose = getSlicePose(1);
  expect(getStrandEnds(-1, 395, pose).onPizza.x).toBeLessThan(500);
  expect(getStrandEnds(1, 395, pose).onPizza.x).toBeGreaterThan(500);
  expect(getStrandEnds(1, 395, pose).onSlice.y).toBeLessThan(getStrandEnds(1, 395, pose).onPizza.y);
});

test('the pose becomes a CSS transform relative to the photo', () => {
  expect(
    toSliceTransform({ pull: 1, offset: { x: 20, y: -300 }, rotationDeg: 9, scale: 1.05 }),
  ).toBe('translate(2%,-30%) rotate(9deg) scale(1.05)');
});
