import { formatPrice } from './format-price';

describe('formatPrice', () => {
  it.each([
    [109.95, '$109.95'],
    [22.3, '$22.30'],
    [695, '$695.00'],
    [1234.5, '$1,234.50'],
    [0, '$0.00'],
  ])('formats %d as %s', (price, expected) => {
    expect(formatPrice(price)).toBe(expected);
  });
});
