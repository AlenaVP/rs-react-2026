import type { Product } from '../api/products-contract';

export const backpack: Product = {
  id: 1,
  title: 'Backpack',
  price: 109.95,
  description: 'Fits a 15-inch laptop.',
  category: "men's clothing",
  image: 'https://fakestoreapi.com/img/backpack.jpg',
};

export const tShirt: Product = {
  id: 2,
  title: 'T-shirt',
  price: 22.3,
  description: 'Slim fit, long sleeves.',
  category: "men's clothing",
  image: 'https://fakestoreapi.com/img/t-shirt.jpg',
};

export const products: Product[] = [backpack, tShirt];
