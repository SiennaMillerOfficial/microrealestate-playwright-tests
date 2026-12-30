import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { languages } from '../../test-data/languages';

for (const { code, menu } of languages) {
  test(`${code} page loads with a translated menu`, async ({ page }) => {
    const homePage = new HomePage(page);
    const response = await homePage.open(code);

    expect(response?.status()).toBe(200);
    await expect(homePage.html).toHaveAttribute('lang', code);
    await expect(homePage.heading).toBeVisible();
    await expect(homePage.menuLinks).toHaveText(menu);
  });
}
