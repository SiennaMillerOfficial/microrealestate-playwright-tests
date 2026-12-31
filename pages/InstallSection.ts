import type { Locator, Page } from '@playwright/test';

export class InstallSection {
  readonly commands: Locator;
  readonly copyButtons: Locator;

  constructor(page: Page) {
    const section = page.getByRole('region', { name: 'Install' });
    this.commands = section.locator('code');
    // Not located by name: a button's label changes for a moment after a click.
    this.copyButtons = section.getByRole('button');
  }
}
