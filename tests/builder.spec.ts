import type { Locator } from '@playwright/test';
import { expect, test } from '@playwright/test';

let builder: Locator;

test.beforeEach(async ({ page }) => {
  await page.goto('./');
  builder = page.locator('#builder');
  await builder.getByRole('button', { name: 'Pedir esta pizza' }).scrollIntoViewIfNeeded();
});

test('the total and the order follow the choices', async () => {
  const total = builder.locator('[data-ref="total"]');
  await expect(total).toHaveText('RD$ 490');

  await builder.getByRole('button', { name: 'Integral' }).click();
  await builder.getByRole('button', { name: 'Sin salsa' }).click();
  await builder.getByRole('button', { name: 'Doble queso' }).click();
  await builder.getByRole('button', { name: 'Aceituna' }).click();
  await builder.getByRole('button', { name: 'Pepperoni' }).click();
  await expect(total).toHaveText('RD$ 570');

  await builder.getByRole('button', { name: 'Pedir esta pizza' }).click();
  await expect(builder.getByRole('status')).toHaveText(
    'Quiero una pizza de masa integral, sin salsa, doble queso y albahaca, aceituna. Total: RD$ 570. (Demostración: no se envió nada.)',
  );
});

test('the pieces on the pizza match the selected toppings', async () => {
  const pieces = builder.locator('[data-ref="piles"] [data-topping-piece]');
  await builder.locator('[data-ref="preview"]').scrollIntoViewIfNeeded();
  await expect(pieces).toHaveCount(11 + 8);
  await builder.getByRole('button', { name: 'Pepperoni' }).click();
  await expect(pieces).toHaveCount(8);
});

test('the surprise picks two to four toppings', async () => {
  await builder.getByRole('button', { name: 'Sorpréndeme' }).click();
  const selected = builder.locator('[data-group="toppings"][aria-pressed="true"]');
  const count = await selected.count();
  expect(count).toBeGreaterThanOrEqual(2);
  expect(count).toBeLessThanOrEqual(4);
});
