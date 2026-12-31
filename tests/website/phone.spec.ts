import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { languages } from '../../test-data/languages';

test.use({ viewport: { width: 375, height: 812 } });

test('phone layout hides the main menu and keeps the heading and Donate link', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.open();

  await expect(homePage.heading).toBeVisible();
  await expect(homePage.link('Donate')).toBeVisible();
  await expect(homePage.menuLinks).toHaveCount(0);
});

for (const { code } of languages) {
  test(`${code} page does not scroll sideways on a phone`, async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.open(code);
    await expect(homePage.heading).toBeVisible();

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
  });
}
