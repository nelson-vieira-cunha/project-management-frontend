import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layout/main-layout.component';

export const appRoutes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard'
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component')
            .then(m => m.DashboardComponent)
      },
      {
        path: 'developers',
        loadChildren: () =>
          import('./features/developers/developers.routes')
            .then(m => m.developersRoutes)
      },
      {
        path: 'projects',
        loadChildren: () =>
          import('./features/projects/projects.routes')
            .then(m => m.projectsRoutes)
      },
      {
        path: 'allocations',
        loadChildren: () =>
          import('./features/allocations/allocations.routes')
            .then(m => m.allocationsRoutes)
      }
    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
