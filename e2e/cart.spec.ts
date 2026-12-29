import test, { expect } from '@playwright/test';
import { mockProductsApi } from './mock-api';

test.beforeEach(async ({ page }) => {
  await mockProductsApi(page);
});

test('adds a product to the cart', async ({ page }) => {
  await page.goto('/');
  const card = page.getByRole('listitem').filter({ hasText: 'Backpack' });

  await card.getByRole('button', { name: 'Add to cart' }).click();

  await expect(card.getByText('In cart')).toBeVisible();
  await expect(page.getByRole('complementary', { name: 'Cart summary' })).toContainText('1 item');
});
