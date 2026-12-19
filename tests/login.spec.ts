import { test } from '@playwright/test';
import { LoginPage } from '../pageObject/login.page';
import { AccountPage } from '../pageObject/account.page';

test('Verify login with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await page.goto('/auth/login');
  await loginPage.performLogin('customer2@practicesoftwaretesting.com', 'welcome01');

  const accountPage = new AccountPage(page);
  await accountPage.assertLoggedInUser(
    '/account', 
    'My account', 
    'Jack Howe');
});