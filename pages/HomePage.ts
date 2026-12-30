import type { Locator, Page, Response } from '@playwright/test';

export class HomePage {
  readonly html: Locator;
  readonly heading: Locator;
  readonly menuLinks: Locator;

  constructor(private readonly page: Page) {
    this.html = page.locator('html');
    this.heading = page.getByRole('heading', { level: 1 });
    this.menuLinks = page.getByRole('banner').getByRole('navigation').getByRole('link');
  }

  async open(language = 'en'): Promise<Response | null> {
    return this.page.goto(`/${language}/`);
  }

  link(name: string): Locator {
    return this.page.getByRole('link', { name, exact: true });
  }

  sectionHeading(id: string): Locator {
    return this.page.locator(`#${id}`).getByRole('heading', { level: 2 });
  }
}
