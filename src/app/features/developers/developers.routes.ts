import { Routes } from '@angular/router';

export const developersRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./developer-list/developer-list.component')
        .then(m => m.DeveloperListComponent)
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./developer-form/developer-form.component')
        .then(m => m.DeveloperFormComponent)
  },
  {
    path: ':id/edit',
    loadComponent: () =>
     import('./developer-form/developer-form.component')
        .then(m => m.DeveloperFormComponent)
  }
];
