import { expect, test } from '@playwright/test';

test('searches for an employee in PIM', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com');

  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/\/dashboard\/index$/);

  await page.getByRole('link', { name: 'PIM' }).click();
  await expect(page).toHaveURL(/\/pim\/viewEmployeeList$/);

  const employeeInformationHeading = page.getByRole('heading', {
    name: 'Employee Information',
  });
  await expect(employeeInformationHeading).toBeVisible();

  const employeeNameField = page
    .locator('.oxd-input-group')
    .filter({ has: page.getByText('Employee Name', { exact: true }) })
    .getByPlaceholder('Type for hints...');
  await employeeNameField.fill('Anas');

  const employeeSuggestion = page.getByRole('option', {
    name: 'Anas Fahad Alharbi',
  });
  await expect(employeeSuggestion).toBeVisible();
  await employeeSuggestion.click();

  await page.getByRole('button', { name: 'Search' }).click();

  const matchingEmployee = page
    .getByRole('row')
    .filter({ hasText: 'Anas Fahad' })
    .filter({ hasText: 'Alharbi' });
  await expect(matchingEmployee).toHaveCount(1);
  await expect(matchingEmployee).toBeVisible();
});
