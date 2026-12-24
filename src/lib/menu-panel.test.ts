import { expect, test } from 'vitest';

import { getCoverClipPath, getPanelOffset, getRevealProgress, isPanelNear } from './menu-panel';

test('offset is zero when the panel is centered', () => {
  expect(getPanelOffset({ left: 1200, width: 600 }, 1000, 1000)).toBe(0);
});

test('only panels near the screen are painted', () => {
  expect(isPanelNear(0.9)).toBe(true);
  expect(isPanelNear(-1.3)).toBe(false);
});

test('the cover shrinks as the panel crosses the center', () => {
  expect(getRevealProgress(0.5, false)).toBe(0);
  expect(getRevealProgress(-0.2, false)).toBeCloseTo(0.5);
  expect(getRevealProgress(-0.6, false)).toBe(1);
  expect(getRevealProgress(0, true)).toBe(0);
});

test('the cover goes from no clip to an empty circle', () => {
  const center = { x: 300, y: 400 };
  expect(getCoverClipPath(center, 0)).toBe('none');
  expect(getCoverClipPath(center, 1)).toBe('circle(0.0px at 300px 400px)');
});
