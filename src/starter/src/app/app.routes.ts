import { Routes } from '@angular/router';

// One lazy-loaded feature per lab. `title` doubles as the nav label — see app.ts.
// You'll add your first entry here in the first lab.
export const routes: Routes = [
  {
    path: 'timer',
    title: 'Timer',
    loadChildren: () => import('./labs/timer/routes').then((r) => r),
  },
  {
    path: 'tools',
    title: 'Tools',
    loadChildren: () => import('./labs/tools/routes').then((r) => r),
  },
  {
    path: 'api-validations',
    title: 'Api Validations',
    loadChildren: () => import('./labs/api-validations/routes').then((r) => r),
  },
];
