import { test, expect } from '@playwright/test';

test.use({ locale: 'en-US' });

test('the site root redirects an English browser to /en/', async ({ page }) => {
  const response = await page.goto('/');

  expect(response?.status()).toBe(200);
  await expect(page).toHaveURL('/en/');
});
