import { expect, test } from '@playwright/test';
import { AddEmployeePage } from '../pages/AddEmployeePage';
import { EmployeeProfilePage } from '../pages/EmployeeProfilePage';
import { LoginPage } from '../pages/LoginPage';
import { PIMPage } from '../pages/PIMPage';

test('adds an employee and displays the employee profile', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const pimPage = new PIMPage(page);
  const addEmployeePage = new AddEmployeePage(page);
  const employeeProfilePage = new EmployeeProfilePage(page);
  const employeeId = Math.floor(
    1_000_000_000 + Math.random() * 9_000_000_000,
  ).toString();

  await loginPage.open();
  await loginPage.login('Admin', 'admin123');
  await pimPage.open();
  await expect(page).toHaveURL(/\/pim\/viewEmployeeList$/);

  await pimPage.openAddEmployee();
  await expect(page).toHaveURL(/\/pim\/addEmployee$/);
  await addEmployeePage.addEmployee('John123', 'Doe456', employeeId);

  await expect(page).toHaveURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+$/);
  await expect(employeeProfilePage.employeeName('John123 Doe456')).toBeVisible();
});
