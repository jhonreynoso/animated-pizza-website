import { expect, test } from 'vitest';

import { layoutToppingPieces } from './topping-layout';

const distanceToCenter = (piece: { left: number; top: number; size: number }) =>
  Math.hypot(piece.left + piece.size / 2 - 50, piece.top + piece.size / 2 - 50);

test('places every piece inside the allowed circle', () => {
  const pieces = layoutToppingPieces({ count: 13, sizePercent: 7, phase: 3, radiusPercent: 31 });
  expect(pieces).toHaveLength(13);
  // The spread adds up to 6% of random noise on top of the radius.
  expect(pieces.every((piece) => distanceToCenter(piece) <= 31 * 1.06)).toBe(true);
});

test('pieces do not land on top of each other', () => {
  const pieces = layoutToppingPieces({ count: 11, sizePercent: 15, phase: 1 });
  const gaps = pieces.flatMap((piece, i) =>
    pieces.slice(i + 1).map((other) => Math.hypot(piece.left - other.left, piece.top - other.top)),
  );
  expect(Math.min(...gaps)).toBeGreaterThan(8);
});

test('each phase gives its own stable arrangement', () => {
  const options = { count: 5, sizePercent: 10 };
  expect(layoutToppingPieces({ ...options, phase: 1 })).toEqual(
    layoutToppingPieces({ ...options, phase: 1 }),
  );
  expect(layoutToppingPieces({ ...options, phase: 1 })).not.toEqual(
    layoutToppingPieces({ ...options, phase: 2 }),
  );
});
