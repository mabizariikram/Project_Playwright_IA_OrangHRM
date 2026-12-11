import { expect, test } from '@playwright/test';

test('logs out and displays the login page', async ({ page }) => {
  await page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
  );

  const usernameInput = page.getByRole('textbox', { name: 'Username' });
  const passwordInput = page.getByRole('textbox', { name: 'Password' });
  const loginButton = page.getByRole('button', { name: 'Login' });

  await expect(page).toHaveURL(/\/auth\/login$/);
  await expect(usernameInput).toHaveCount(1);
  await expect(usernameInput).toBeVisible();
  await expect(usernameInput).toBeEnabled();
  await expect(passwordInput).toHaveCount(1);
  await expect(passwordInput).toBeVisible();
  await expect(passwordInput).toBeEnabled();
  await expect(loginButton).toHaveCount(1);
  await expect(loginButton).toBeVisible();
  await expect(loginButton).toBeEnabled();

  await usernameInput.fill('Admin');
  await passwordInput.fill('admin123');
  await loginButton.click();
  await expect(page).toHaveURL(/\/dashboard\/index$/);

  const profileIcon = page
    .getByRole('banner')
    .getByRole('img', { name: 'profile picture' });
  await expect(profileIcon).toHaveCount(1);
  await expect(profileIcon).toBeVisible();
  await profileIcon.click();

  const logoutItem = page.getByRole('menuitem', { name: 'Logout' });
  await expect(logoutItem).toHaveCount(1);
  await expect(logoutItem).toBeVisible();
  await expect(logoutItem).toBeEnabled();
  await logoutItem.click();

  await expect(page).toHaveURL(/\/auth\/login$/);
  await expect(usernameInput).toHaveCount(1);
  await expect(usernameInput).toBeVisible();
});
