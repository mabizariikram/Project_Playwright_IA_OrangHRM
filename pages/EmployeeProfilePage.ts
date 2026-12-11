import { Locator, Page } from '@playwright/test';

export class EmployeeProfilePage {
  constructor(private readonly page: Page) {}

  employeeName(name: string): Locator {
    return this.page.getByRole('heading', { name, exact: true });
  }
}
