import { test, expect } from '@playwright/test';
import { mockCharactersApi } from './mock-api';

test('unknown URL shows the 404 page inside the layout and leads back to the list', async ({
  page,
}) => {
  await mockCharactersApi(page);
  await page.goto('/this-page-does-not-exist');

  await expect(page.getByRole('heading', { level: 1, name: /another dimension/iu })).toBeVisible();
  await expect(page.getByText('/this-page-does-not-exist', { exact: true })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible();

  await page.getByRole('link', { name: /back to characters/iu }).click();

  await expect(page).toHaveURL(/\/characters\?page=1$/u);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Characters', exact: true }),
  ).toBeVisible();
});
