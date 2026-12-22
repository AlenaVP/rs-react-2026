import { test, expect } from '@playwright/test';
import { mockCharactersApi } from './mock-api';

test.beforeEach(async ({ page }) => {
  await mockCharactersApi(page);
});

test('opens details next to the list and closes them', async ({ page }) => {
  const details = page.getByRole('complementary', { name: 'Character details' });

  await page.goto('/characters?page=1');
  await page.getByRole('link', { name: /rick sanchez/iu }).click();

  await expect(page).toHaveURL(/\/characters\/1\?page=1$/u);
  await expect(details.getByRole('heading', { name: 'Rick Sanchez' })).toBeVisible();
  await expect(page.getByRole('region', { name: 'Characters' })).toBeVisible();

  await details.getByRole('link', { name: 'Close details' }).click();

  await expect(page).toHaveURL(/\/characters\?page=1$/u);
  await expect(details).toBeHidden();
});

test('opens details from a direct link and after a reload', async ({ page }) => {
  const details = page.getByRole('complementary', { name: 'Character details' });

  await page.goto('/characters/2?page=1');

  await expect(details.getByRole('heading', { name: 'Morty Smith' })).toBeVisible();

  await page.reload();

  await expect(details.getByRole('heading', { name: 'Morty Smith' })).toBeVisible();
});

test('says the character is not found for an unknown id', async ({ page }) => {
  await page.goto('/characters/99999?page=1');

  await expect(
    page.getByRole('complementary', { name: 'Character details' }).getByText('Character not found'),
  ).toBeVisible();
});
