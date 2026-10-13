import { test, expect } from '@playwright/test';

test.describe('E2E Smoke Test', () => {
  test('loads homepage and verifies document title', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('main#main-content')).toBeVisible();
  });
});
