import { test, expect } from '@playwright/test';

test.describe('Pseudo-Locale Text Expansion Overflow E2E', () => {
  test('expanded UI strings (~40% longer) do not cause horizontal overflow on mobile (375px)', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/en');
    await expect(page.locator('main#main-content')).toBeVisible();

    // Simulate ~40% text expansion across buttons, nav links, and headings
    await page.evaluate(() => {
      const targets = document.querySelectorAll('a, button, h1, h2, h3, label');
      targets.forEach((el) => {
        if (el.childElementCount === 0 && el.textContent && el.textContent.trim().length > 0) {
          const text = el.textContent.trim();
          const padLength = Math.max(4, Math.ceil(text.length * 0.4));
          el.textContent = `[${text} ${'·'.repeat(padLength)}]`;
        }
      });
    });

    const hasOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth + 1;
    });
    expect(hasOverflow).toBe(false);
  });
});
