import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { expect } from '@playwright/test';

/** Collects everything that should never happen while the page is in use. */
export function watchProblems(page: Page): string[] {
  const problems: string[] = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(message.text());
  });
  page.on('response', (response) => {
    if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
  });
  return problems;
}

/** The dark kitchen of the intro goes away once the sauce has painted the hero. */
export async function openAfterIntro(page: Page): Promise<void> {
  await page.goto('./');
  await expect(page.locator('[data-ref="night"]')).toBeVisible();
  await expect(page.locator('[data-ref="night"]')).toBeHidden();
}

export function heroName(page: Page) {
  return page.locator('[data-section="hero"] h2').first();
}

/** Scrolls in small steps, so pinned scenes and lazy photos behave as with a real visitor. */
export async function scrollThroughPage(page: Page): Promise<void> {
  await page.evaluate(async () => {
    const step = window.innerHeight * 0.75;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise(requestAnimationFrame);
      await new Promise(requestAnimationFrame);
    }
  });
}

/** Accessibility problems that stop someone from using the page. */
export async function findSeriousViolations(page: Page): Promise<string[]> {
  const { violations } = await new AxeBuilder({ page }).analyze();
  return violations
    .filter(({ impact }) => impact === 'serious' || impact === 'critical')
    .map(({ id, nodes }) => `${id}: ${nodes.map(({ target }) => target.join(' ')).join(', ')}`);
}
