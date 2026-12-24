import { expect, test } from '@playwright/test';

import { heroName, openAfterIntro } from './helpers';

test.beforeEach(async ({ page }) => {
  await openAfterIntro(page);
});

test('a thumbnail changes the pizza and stops autoplay', async ({ page }) => {
  const thumbnail = page.getByRole('button', { name: 'Cuatro quesos' });
  await thumbnail.click();
  await expect(heroName(page)).toHaveText('Cuatro quesos');
  await expect(page.locator('[data-ref="price"]').first()).toHaveText('RD$ 620');
  await expect(thumbnail).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: 'Reproducir el avance' })).toBeVisible();
});

test('arrow keys move through the pizzas in both directions', async ({ page }) => {
  await page.keyboard.press('ArrowRight');
  await expect(heroName(page)).toHaveText('Pepperoni con miel picante');
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  await expect(heroName(page)).toHaveText('Hongos y trufa');
});

test('rapid clicks settle on the last pizza, with nothing left over', async ({ page }) => {
  for (const name of ['Verduras y pesto', 'Cuatro quesos', 'Pollo BBQ y cebolla']) {
    await page.getByRole('button', { name }).click();
  }
  await expect(heroName(page)).toHaveText('Pollo BBQ y cebolla');
  await expect(page.locator('[data-ref="words"] > *')).toHaveCount(1);
  await expect(page.locator('[data-ref="ingredients"] > *')).toHaveCount(1);
  await expect(page.locator('[data-ref="words"]')).toHaveText('Ahumada');
});

test('autoplay moves on by itself', async ({ page }) => {
  await expect(heroName(page)).toHaveText('Pepperoni con miel picante', { timeout: 10_000 });
});
