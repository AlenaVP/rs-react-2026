import { test, expect } from '@playwright/test';
import { mockCharactersApi } from './mock-api';

test('pages through the list with the page kept in the URL', async ({ page }) => {
  await mockCharactersApi(page);
  const cards = page.getByRole('region', { name: 'Characters' }).getByRole('link');
  const pagination = page.getByRole('navigation', { name: 'Pagination' });

  await page.goto('/');

  await expect(page).toHaveURL(/\/characters\?page=1$/u);
  await expect(cards).toHaveCount(20);
  await expect(cards.first()).toContainText('Rick Sanchez');
  await expect(pagination.getByRole('button', { name: 'Prev' })).toBeDisabled();

  await pagination.getByRole('button', { name: 'Next' }).click();

  await expect(page).toHaveURL(/\/characters\?page=2$/u);
  await expect(cards.first()).toContainText('Citizen 21');
  await expect(pagination).toContainText('Page 2 / 3');

  await page.reload();

  await expect(cards.first()).toContainText('Citizen 21');

  await page.goBack();

  await expect(page).toHaveURL(/\/characters\?page=1$/u);
  await expect(cards.first()).toContainText('Rick Sanchez');
});
