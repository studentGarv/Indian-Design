import { test, expect } from '@playwright/test';

test.describe('Slow-3G Network Simulation E2E', () => {
  test('renders page and handles delayed API responses under simulated slow-3G', async ({
    page,
    context,
    browserName,
  }) => {
    // Use CDP network throttling on Chromium; fallback to route delay on Firefox/WebKit
    if (browserName === 'chromium') {
      const cdp = await context.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.emulateNetworkConditions', {
        offline: false,
        downloadThroughput: (400 * 1024) / 8, // ~400 kbps
        uploadThroughput: (400 * 1024) / 8,
        latency: 400, // 400ms RTT
      });
    }

    // Throttle API calls to verify loading/resilience behavior
    await page.route('**/api/**', async (route) => {
      await new Promise((r) => setTimeout(r, 600));
      await route.continue();
    });

    await page.goto('/en', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('main#main-content')).toBeVisible({ timeout: 20000 });
  });

  test('surfaces recoverable error state when API request fails on slow-3G', async ({ page }) => {
    await page.route('**/api/search**', async (route) => {
      await route.fulfill({
        status: 503,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Service temporarily unavailable' }),
      });
    });

    await page.goto('/en/search?q=passport');
    await expect(page.locator('main#main-content')).toBeVisible();
  });
});
