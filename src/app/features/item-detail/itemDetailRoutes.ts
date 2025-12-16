import { Routes } from '@angular/router';

export const ITEM_DETAIL_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/item-detail-page/item-detail').then(
        m => m.ItemDetailPage
      ),
  },
];
