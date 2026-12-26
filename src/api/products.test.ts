import { products } from '../test/fixtures';
import { jsonResponse, mockFetch } from '../test/mock-fetch';
import { ApiError } from './api-error';
import { getProducts } from './products';

describe('getProducts', () => {
  it('requests all products and passes the signal', async () => {
    const fetchSpy = mockFetch(jsonResponse(products));
    const { signal } = new AbortController();

    const data = await getProducts(signal);

    expect(fetchSpy).toHaveBeenCalledWith('https://fakestoreapi.com/products', { signal });
    expect(data).toEqual(products);
  });

  it('throws ApiError for the status 404', async () => {
    mockFetch(jsonResponse([], 404));

    await expect(getProducts()).rejects.toBeInstanceOf(ApiError);
  });
});
