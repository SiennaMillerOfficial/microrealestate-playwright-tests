import type { Locator, Page, Response } from '@playwright/test';

export class HomePage {
  readonly heading: Locator;
  readonly menuLinks: Locator;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole('heading', { level: 1 });
    this.menuLinks = page.getByRole('navigation', { name: 'Main' }).getByRole('link');
  }

  async open(): Promise<Response | null> {
    return this.page.goto('/en/');
  }
}
