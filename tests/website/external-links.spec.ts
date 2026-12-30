import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

const repository = 'https://github.com/microrealestate/microrealestate';
const donations = 'https://ko-fi.com/camelaissani/tip';

const externalLinks = [
  { name: 'Star on GitHub', url: repository, count: 2 },
  { name: 'GitHub', url: repository, count: 1 },
  { name: 'Read the full license', url: `${repository}/blob/main/LICENSE.md`, count: 1 },
  { name: 'Donate', url: donations, count: 1 },
  { name: 'Support on Ko-fi', url: donations, count: 1 },
  { name: 'Ko-fi', url: donations, count: 1 },
];

test('GitHub and Ko-fi links point to the right pages', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.open();

  for (const { name, url, count } of externalLinks) {
    await test.step(name, async () => {
      const links = homePage.link(name);
      await expect(links).toHaveCount(count);

      for (const link of await links.all()) {
        await expect(link).toHaveAttribute('href', url);
        await expect(link).toHaveAttribute('target', '_blank');
      }
    });
  }
});
