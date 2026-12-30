import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/HomePage';

const menuItems = [
  { link: 'Features', section: 'capabilities' },
  { link: 'Install', section: 'self-host' },
  { link: 'License', section: 'license' },
  { link: 'Support', section: 'support' },
];

for (const { link, section } of menuItems) {
  test(`${link} menu link goes to its section`, async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.open();

    const heading = homePage.sectionHeading(section);
    await expect(heading).not.toBeInViewport();

    await homePage.menuLinks.filter({ hasText: link }).click();

    await expect(page).toHaveURL(`/en/#${section}`);
    await expect(heading).toBeInViewport();
  });
}
