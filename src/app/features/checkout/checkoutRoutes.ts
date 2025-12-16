import { Routes } from '@angular/router';

export const CHECKOUT_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/checkout-layout/checkout-layout').then(
        m => m.CheckoutLayout
      ),
    children: [
      {
        path: 'address',
        loadComponent: () =>
          import('./pages/checkout-address/checkout-address').then(
            m => m.CheckoutAddress
          ),
      },
      {
        path: 'payment',
        loadComponent: () =>
          import('./pages/checkout-payment/checkout-payment').then(
            m => m.CheckoutPayment
          ),
      },
      {
        path: 'review',
        loadComponent: () =>
          import('./pages/checkout-review/checkout-review').then(
            m => m.CheckoutReview
          ),
      },
      { path: '', redirectTo: 'address', pathMatch: 'full' },
    ],
  },
];
