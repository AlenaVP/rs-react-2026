import test, { expect } from '@playwright/test';
import { mockProductsApi } from './mock-api';

test.beforeEach(async ({ page }) => {
  await mockProductsApi(page);
});

test('changes the quantity', async ({ page }) => {
  await page.goto('/');
  const card = page.getByRole('listitem').filter({ hasText: 'Backpack' });

  await card.getByRole('button', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'View cart' }).click();
  await page.getByRole('button', { name: 'Increase quantity' }).click();
  await page.getByRole('link', { name: 'Products', exact: true }).click();

  await expect(page.getByRole('complementary', { name: 'Cart summary' })).toContainText('2 items');
  await expect(page.getByRole('complementary', { name: 'Cart summary' })).toContainText('$219.90');

  await page.reload();
  await expect(page.getByRole('complementary', { name: 'Cart summary' })).toContainText('2 items');
});
