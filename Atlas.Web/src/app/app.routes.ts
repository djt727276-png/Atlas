import { Routes } from '@angular/router';

import { AppShell } from './layout/app-shell/app-shell';

/**
 * The shell is the persistent layout (header, sidebar, main region). Every
 * product area is a child route lazy-loaded via its own feature routes file, so
 * feature code is split into separate chunks. The wildcard renders a real
 * not-found page inside the shell and MUST stay last (first-match routing).
 */
export const routes: Routes = [
  {
    path: '',
    component: AppShell,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./dashboard/dashboard.routes').then((m) => m.DASHBOARD_ROUTES),
      },
      {
        path: 'users',
        loadChildren: () => import('./users/users.routes').then((m) => m.USERS_ROUTES),
      },
      {
        path: 'projects',
        loadChildren: () =>
          import('./projects/projects.routes').then((m) => m.PROJECTS_ROUTES),
      },
      {
        path: 'tasks',
        loadChildren: () => import('./tasks/tasks.routes').then((m) => m.TASKS_ROUTES),
      },
      {
        path: 'search',
        loadChildren: () => import('./search/search.routes').then((m) => m.SEARCH_ROUTES),
      },
      {
        path: 'reports',
        loadChildren: () =>
          import('./reports/reports.routes').then((m) => m.REPORTS_ROUTES),
      },
      {
        path: 'administration',
        loadChildren: () =>
          import('./administration/administration.routes').then(
            (m) => m.ADMINISTRATION_ROUTES,
          ),
      },
      {
        path: '**',
        loadComponent: () => import('./not-found/not-found').then((m) => m.NotFound),
        title: 'Page not found',
      },
    ],
  },
];
