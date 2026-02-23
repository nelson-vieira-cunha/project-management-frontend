import { Routes } from '@angular/router';

export const allocationsRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./allocations-list/allocations-list.component')
        .then(m => m.AllocationsListComponent)
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./allocations-form/allocations-form.component')
        .then(m => m.AllocationsFormComponent)
  },
  {
    path: ':id/edit',
    loadComponent: () =>
      import('./allocations-form/allocations-form.component')
        .then(m => m.AllocationsFormComponent)
  },
  {
    path: 'history',
    loadComponent: () =>
      import('./allocation-history/allocation-history.component')
        .then(m => m.AllocationHistoryComponent)
  }
];
