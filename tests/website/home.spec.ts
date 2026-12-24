import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

test('English home page loads', async ({ page }) => {
  const homePage = new HomePage(page);
  const response = await homePage.open();

  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle(/MicroRealEstate/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(homePage.heading).toBeVisible();
});

test('main menu lists the page sections', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.open();

  await expect(homePage.menuLinks).toHaveText(['Features', 'Install', 'License', 'Support']);
});
