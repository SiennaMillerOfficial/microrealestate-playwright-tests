import { test, expect } from '@playwright/test';

test('English home page loads', async ({ page }) => {
  const response = await page.goto('/en/');

  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle(/MicroRealEstate/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});
