import type { RouteObject } from 'react-router';
import { RootLayout } from '../layouts/root-layout/RootLayout';
import { CartPage } from '../pages/cart-page/CartPage';
import { NotFoundPage } from '../pages/not-found-page/NotFoundPage';
import { productsLoader } from '../pages/products-page/products-loader';
import { ProductsPage } from '../pages/products-page/ProductsPage';
import { PATH } from './path';
import { ProductsError } from '../pages/products-page/ProductsError';
import { Loader } from '../components/loader/Loader';

export const routes: RouteObject[] = [
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        loader: productsLoader,
        Component: ProductsPage,
        ErrorBoundary: ProductsError,
        hydrateFallbackElement: <Loader label="Loading products…" />,
      },
      { path: PATH.cart, Component: CartPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
];
