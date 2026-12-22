import { test, expect } from '@playwright/test';
import { mockCharactersApi } from './mock-api';

test.beforeEach(async ({ page }) => {
  await mockCharactersApi(page);
});

test('searches by name from page 1 and keeps the search in the URL', async ({ page }) => {
  const searchbox = page.getByRole('searchbox', { name: 'Search by name' });
  const cards = page.getByRole('region', { name: 'Characters' }).getByRole('link');

  await page.goto('/characters?page=2');
  await searchbox.fill('rick');
  await searchbox.press('Enter');

  await expect(page).toHaveURL(/\/characters\?page=1&search=rick$/u);
  await expect(cards).toHaveCount(5);
  for (const text of await cards.allTextContents()) {
    expect(text).toMatch(/rick/iu);
  }

  await page.reload();

  await expect(searchbox).toHaveValue('rick');
  await expect(cards).toHaveCount(5);
});

test('shows an empty state for a search that matches nothing and clears it', async ({ page }) => {
  const searchbox = page.getByRole('searchbox', { name: 'Search by name' });

  await page.goto('/characters?page=1');
  await searchbox.fill('zzzz');
  await searchbox.press('Enter');

  await expect(page.getByText('No characters match “zzzz”')).toBeVisible();

  await page.getByRole('link', { name: 'Clear search' }).click();

  await expect(page).toHaveURL(/\/characters\?page=1$/u);
  await expect(searchbox).toHaveValue('');
});
