import { Routes } from '@angular/router';

export const SHELL_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./shell.component').then((m) => m.ShellComponent),
    children: [
      {
        path: 'catalog',
        loadChildren: () =>
          import('../catalog/routes').then((m) => m.CATALOG_ROUTES),
      },
      { path: '', pathMatch: 'full', redirectTo: 'catalog' },
    ],
  },
];
