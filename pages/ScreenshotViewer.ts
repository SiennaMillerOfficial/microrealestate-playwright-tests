import type { Locator, Page } from '@playwright/test';

export class ScreenshotViewer {
  readonly openButtons: Locator;
  readonly dialog: Locator;
  readonly image: Locator;
  readonly closeButton: Locator;

  constructor(private readonly page: Page) {
    this.openButtons = page.getByRole('button', { name: /^Open fig\./ });
    this.dialog = page.getByRole('dialog');
    this.image = this.dialog.getByRole('img');
    this.closeButton = this.dialog.getByRole('button', { name: 'Close' });
  }

  async open(figure: string): Promise<void> {
    await this.page.getByRole('button', { name: `Open fig. ${figure} full size` }).click();
  }
}
