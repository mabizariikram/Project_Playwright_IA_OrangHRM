import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parse } from 'csv-parse/sync';
import { expect, test } from '@playwright/test';

type ExpectedResult = 'Dashboard' | 'Invalid credentials';

interface LoginCase {
  Username: string;
  Password: string;
  Expected: ExpectedResult;
}

const loginCases = parse<LoginCase>(
  readFileSync(resolve(__dirname, '../test_data/loginData.csv')),
  {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  },
);

if (loginCases.length === 0) {
  throw new Error('No login cases found in test_data/loginData.csv');
}

for (const loginCase of loginCases) {
  if (
    !loginCase.Username ||
    !loginCase.Password ||
    !['Dashboard', 'Invalid credentials'].includes(loginCase.Expected)
  ) {
    throw new Error(`Invalid login data row: ${JSON.stringify(loginCase)}`);
  }
}

test.describe('CSV-driven login validation', () => {
  for (const loginCase of loginCases) {
    test(`${loginCase.Username} expects ${loginCase.Expected}`, async ({
      page,
    }) => {
      let result = 'FAIL';

      try {
        await page.goto(
          'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
        );
        await page
          .getByRole('textbox', { name: 'Username' })
          .fill(loginCase.Username);
        await page
          .getByRole('textbox', { name: 'Password' })
          .fill(loginCase.Password);
        await page.getByRole('button', { name: 'Login' }).click();

        if (loginCase.Expected === 'Dashboard') {
          await expect(page).toHaveURL(/\/dashboard\/index$/);
          await expect(
            page.getByRole('heading', { name: 'Dashboard' }),
          ).toBeVisible();
        } else {
          await expect(page.getByRole('alert')).toContainText(
            loginCase.Expected,
          );
        }

        result = 'PASS';
      } finally {
        console.log(
          `${result}: username=${loginCase.Username}, expected=${loginCase.Expected}`,
        );
      }
    });
  }
});
