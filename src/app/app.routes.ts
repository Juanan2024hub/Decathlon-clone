import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./features/shell/shellRoutes').then(m => m.SHELL_ROUTES),
  },
  { path: '**', redirectTo: '' },
];
