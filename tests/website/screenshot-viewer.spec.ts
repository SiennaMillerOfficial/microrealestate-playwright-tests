import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { ScreenshotViewer } from '../../pages/ScreenshotViewer';

const figures = ['rents', 'leases', 'documents', 'tenants', 'collaborator', 'portal'];

test.beforeEach(async ({ page }) => {
  await new HomePage(page).open();
});

test('each screenshot opens full size and closes with the Close button', async ({ page }) => {
  const viewer = new ScreenshotViewer(page);
  await expect(viewer.openButtons).toHaveCount(figures.length);

  for (const figure of figures) {
    await test.step(figure, async () => {
      await viewer.open(figure);
      await expect(viewer.dialog).toHaveAccessibleName(`fig. ${figure}`);
      await expect(viewer.image).toBeVisible();
      await expect
        .poll(() => viewer.image.evaluate((img: HTMLImageElement) => img.naturalWidth))
        .toBeGreaterThan(0);

      await viewer.closeButton.click();
      await expect(viewer.dialog).toBeHidden();
    });
  }
});

test('Escape closes the screenshot viewer', async ({ page }) => {
  const viewer = new ScreenshotViewer(page);
  await viewer.open('rents');
  await expect(viewer.dialog).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(viewer.dialog).toBeHidden();
});
