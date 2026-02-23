import { Routes } from '@angular/router';

export const projectsRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./projects-list/projects-list.component')
        .then(m => m.ProjectsListComponent)
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./projects-form/projects-form.component')
        .then(m => m.ProjectFormComponent)
  },
  {
    path: ':id/edit',
    loadComponent: () =>
     import('./projects-form/projects-form.component')
        .then(m => m.ProjectFormComponent)
  }
];
