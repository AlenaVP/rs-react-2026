import type { RouteObject } from 'react-router';
import { RootLayout } from '../layouts/root-layout/RootLayout';
import { CartPage } from '../pages/cart-page/CartPage';
import { NotFoundPage } from '../pages/not-found-page/NotFoundPage';
import { ProductsPage } from '../pages/products-page/ProductsPage';
import { PATH } from './path';

export const routes: RouteObject[] = [
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: ProductsPage },
      { path: PATH.cart, Component: CartPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
];
