import type { Page } from '@playwright/test';
import { products } from '../src/test/fixtures';

const API_URL = 'https://fakestoreapi.com/products';

// The real API returns an array of products
export async function mockProductsApi(page: Page): Promise<void> {
  await page.route(API_URL, async (route) => {
    await route.fulfill({ json: products });
  });

  await page.route('https://fakestoreapi.com/img/**', async (route) => {
    await route.fulfill({ path: 'public/favicon.svg' });
  });
}
