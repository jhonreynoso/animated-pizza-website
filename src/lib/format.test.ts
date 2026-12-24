import { expect, test } from 'vitest';

import { formatOrdinal, formatPrice } from './format';

test('prices carry the currency', () => {
  expect(formatPrice(480)).toBe('RD$ 480');
});

test('ordinals start at 01 and keep two digits', () => {
  expect(formatOrdinal(0)).toBe('01');
  expect(formatOrdinal(9)).toBe('10');
});
