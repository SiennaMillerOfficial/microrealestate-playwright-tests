import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';
import { InstallSection } from '../../pages/InstallSection';

test.use({ permissions: ['clipboard-read', 'clipboard-write'] });

test('Copy buttons copy the command shown next to them', async ({ page }) => {
  await new HomePage(page).open();

  const install = new InstallSection(page);
  await expect(install.commands).toHaveCount(2);
  await expect(install.copyButtons).toHaveCount(2);

  for (const index of [0, 1]) {
    const command = await install.commands.nth(index).innerText();
    expect(command).toContain('install.sh');

    await page.evaluate(() => navigator.clipboard.writeText(''));
    await install.copyButtons.nth(index).click();
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(command);
  }
});
