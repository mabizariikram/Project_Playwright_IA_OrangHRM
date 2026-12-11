import { Locator, Page } from '@playwright/test';

export class PIMPage {
  private readonly pimLink: Locator;
  private readonly addEmployeeLink: Locator;

  constructor(page: Page) {
    this.pimLink = page.getByRole('link', { name: 'PIM' });
    this.addEmployeeLink = page.getByRole('link', { name: 'Add Employee' });
  }

  async open(): Promise<void> {
    await this.pimLink.click();
  }

  async openAddEmployee(): Promise<void> {
    await this.addEmployeeLink.click();
  }
}
