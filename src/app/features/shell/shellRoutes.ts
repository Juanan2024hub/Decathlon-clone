import { Routes } from '@angular/router';

export const SHELL_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./shell.component').then(m => m.ShellComponent),
    children: [
      {
        path: 'catalog',
        loadChildren: () =>
          import('../catalog/catalogRoutes').then(m => m.CATALOG_ROUTES),
      },
      {
        path: 'item/:id',
        loadChildren: () =>
          import('../item-detail/itemDetailRoutes').then(m => m.ITEM_DETAIL_ROUTES),
      },
      {
        path: 'cart',
        loadChildren: () =>
          import('../cart/cartRoutes').then(m => m.CART_ROUTES),
      },
      {
        path: 'checkout',
        loadChildren: () =>
          import('../checkout/checkoutRoutes').then(m => m.CHECKOUT_ROUTES),
      },
      { path: '', redirectTo: 'catalog', pathMatch: 'full' },
    ],
  },
];

