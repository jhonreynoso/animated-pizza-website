import { expect, test } from 'vitest';

import { createTexturePixels } from './texture';

test('fills every pixel and keeps it opaque', () => {
  const pixels = createTexturePixels('smoke', 1, 8, 4);
  expect(pixels).toHaveLength(8 * 4 * 4);
  expect(pixels.filter((_, i) => i % 4 === 3).every((alpha) => alpha === 255)).toBe(true);
});

test('is the same for the same seed and different for another', () => {
  expect(createTexturePixels('marble', 1, 8, 4)).toEqual(createTexturePixels('marble', 1, 8, 4));
  expect(createTexturePixels('marble', 1, 8, 4)).not.toEqual(
    createTexturePixels('marble', 2, 8, 4),
  );
});
