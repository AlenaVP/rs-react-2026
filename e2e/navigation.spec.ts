import { test, expect } from '@playwright/test';

test('app shows the Products page on the root URL', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Products', exact: true }),
  ).toBeVisible();
});

test('app shows the Cart page by navigation link click', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('link', { name: 'Cart', exact: true }).click();

  await expect(page).toHaveURL('/cart');
  await expect(page.getByRole('heading', { level: 1, name: 'Cart', exact: true })).toBeVisible();
});

test('app returns to the Products page by return link click when the user is turned on the unknown address', async ({
  page,
}) => {
  await page.goto('/unknown/page');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Page not found', exact: true }),
  ).toBeVisible();

  await page.getByRole('link', { name: 'Back to products' }).click();

  await expect(page).toHaveURL('/');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Products', exact: true }),
  ).toBeVisible();
});
