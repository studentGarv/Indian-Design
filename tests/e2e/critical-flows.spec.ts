import { test, expect } from '@playwright/test';

test.describe('Critical User Flows E2E', () => {
  test('locale routing redirects root to default locale and renders main landmark', async ({
    page,
  }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/(en|hi|ta|te|bn|gu|kn|ml|pa|or)(\/|$)/);
    await expect(page.locator('main#main-content')).toBeVisible();
  });

  test('language switching preserves current path across locales', async ({ page }) => {
    await page.goto('/en/tasks');
    await expect(page.locator('main#main-content')).toBeVisible();

    const langSelector = page
      .getByRole('combobox', { name: /language/i })
      .or(page.getByRole('button', { name: /language|english/i }));
    if ((await langSelector.count()) > 0) {
      await langSelector.first().click();
      const hindiOption = page
        .getByRole('option', { name: /हिन्दी|hindi/i })
        .or(page.getByRole('menuitem', { name: /हिन्दी|hindi/i }));
      if ((await hindiOption.count()) > 0) {
        await hindiOption.first().click();
        await expect(page).toHaveURL(/\/hi\/tasks/);
      }
    }
  });

  test('task discovery, search, help, and sign-in routes render without 500 errors', async ({
    page,
  }) => {
    const routes = ['/en', '/en/tasks', '/en/search', '/en/help', '/en/trust', '/en/sign-in'];
    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.status(), `Unexpected status for ${route}`).toBeLessThan(500);
      await expect(page.locator('main#main-content')).toBeVisible();
    }
  });

  test('400% zoom equivalent (320px width) has no horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/en');
    await expect(page.locator('main#main-content')).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(() => {
      return document.documentElement.scrollWidth > window.innerWidth + 1;
    });
    expect(hasHorizontalOverflow).toBe(false);
  });

  test('health API endpoint returns 200 OK', async ({ request }) => {
    const response = await request.get('/api/health');
    expect(response.status()).toBe(200);
  });
});
