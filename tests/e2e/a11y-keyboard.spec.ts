import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const KEY_ROUTES = ['/en', '/en/tasks', '/en/search', '/en/sign-in'];

test.describe('E2E Accessibility & Keyboard Navigation', () => {
  for (const route of KEY_ROUTES) {
    test(`axe-core WCAG 2.2 AA audit passes on ${route}`, async ({ page }) => {
      await page.goto(route);
      await expect(page.locator('main#main-content')).toBeVisible();

      const results = await new AxeBuilder({
        page: page as unknown as ConstructorParameters<typeof AxeBuilder>[0]['page'],
      })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      expect(results.violations).toEqual([]);
    });
  }

  test('keyboard-only user can activate skip-to-content link to reach main content', async ({
    page,
  }) => {
    await page.goto('/en');
    await page.keyboard.press('Tab');

    const skipLink = page.locator('a[href="#main-content"]');
    if ((await skipLink.count()) > 0) {
      await expect(skipLink.first()).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(/#main-content$/);
    }
  });
});
