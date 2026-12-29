import test, { expect } from '@playwright/test';
import { mockProductsApi } from './mock-api';

test.beforeEach(async ({ page }) => {
  await mockProductsApi(page);
});

test('keeps the dark theme on another page', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: /switch to/iu }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByRole('link', { name: 'Cart', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});
