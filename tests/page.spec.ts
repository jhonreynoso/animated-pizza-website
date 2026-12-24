import { expect, test } from '@playwright/test';

import { PIZZAS } from '../src/data/pizzas';
import {
  findSeriousViolations,
  heroName,
  openAfterIntro,
  scrollThroughPage,
  watchProblems,
} from './helpers';

test('the whole page scrolls without errors or horizontal overflow', async ({ page }) => {
  const problems = watchProblems(page);
  await openAfterIntro(page);
  await scrollThroughPage(page);
  await expect(page.getByText('Demostración con marca, textos')).toBeInViewport();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
  expect(problems).toEqual([]);
});

test('reloading in the middle of the page skips the intro', async ({ page }) => {
  const problems = watchProblems(page);
  await openAfterIntro(page);
  await page.locator('#builder').scrollIntoViewIfNeeded();
  await page.reload();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(1000);
  await expect(page.locator('[data-section="header"]')).toHaveClass(/is-pill/);
  await expect(page.locator('[data-ref="logo"]')).toHaveCSS('opacity', '1');
  await expect(page.locator('[data-ref="night"]')).toBeHidden();
  expect(problems).toEqual([]);
});

test('a menu panel sends its pizza to the hero', async ({ page }) => {
  await openAfterIntro(page);
  await page.locator('[data-pizza="veggie"] [data-ref="show"]').dispatchEvent('click');
  await expect(heroName(page)).toHaveText('Verduras y pesto');
});

test('choosing a craving changes its pizza', async ({ page }) => {
  await openAfterIntro(page);
  const cravings = page.locator('[data-section="cravings"]');
  await cravings.getByRole('button', { name: 'Elegante' }).click();
  await expect(cravings.getByRole('heading', { name: 'Hongos y trufa' })).toBeVisible();
  await expect(cravings.getByText('RD$ 690')).toBeVisible();
  // The new background replaces the old one instead of piling up.
  await expect(cravings.locator('[data-ref="backdrop"]')).toHaveCount(1);
});

test('without JavaScript the pizzas and prices can still be read', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(test.info().project.use.baseURL ?? '');
  await expect(heroName(page)).toBeVisible();
  for (const { name } of PIZZAS) {
    await expect(page.locator('#menu').getByRole('heading', { name })).toBeVisible();
  }
  await expect(page.locator('#process h3')).toHaveCount(5);
  await expect(page.locator('#process h3').last()).toBeVisible();
  await context.close();
});

test.describe('with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  test('everything is visible and nothing is pinned', async ({ page }) => {
    const problems = watchProblems(page);
    await page.goto('./');
    await expect(page.locator('.pin-spacer')).toHaveCount(0);
    for (const heading of await page.locator('main h2, #process h3').all()) {
      await expect(heading).toBeVisible();
    }
    await expect(page.locator('#builder [data-topping-piece]').first()).toBeAttached();
    await page.getByRole('button', { name: 'Cuatro quesos' }).click();
    await expect(heroName(page)).toHaveText('Cuatro quesos');
    expect(problems).toEqual([]);
  });

  test('has no serious accessibility problems', async ({ page }) => {
    await page.goto('./');
    expect(await findSeriousViolations(page)).toEqual([]);
  });
});

test('the animated page has no serious accessibility problems', async ({ page }) => {
  await openAfterIntro(page);
  expect(await findSeriousViolations(page)).toEqual([]);
});
