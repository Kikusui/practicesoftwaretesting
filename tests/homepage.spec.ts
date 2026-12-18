import { test, expect } from '@playwright/test';
import { HomePage } from '../pageObject/home.page';

test('Verify Combination Pliers product page', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.open();
  await homePage.performProductSearch('Combination Pliers');
  await homePage.openProduct('Combination Pliers');
  await expect(page).toHaveURL(/\/product\/[A-Z0-9]+$/);
  await expect(page.getByTestId('product-name')).toContainText('Combination Pliers');
  await expect(page.locator('app-detail')).toContainText('$14.15');
  await expect(page.getByTestId('add-to-cart')).toBeVisible();
  await expect(page.getByTestId('add-to-favorites')).toBeVisible();
});