import { Routes } from '@angular/router';

// One lazy-loaded feature per lab. `title` doubles as the nav label — see app.ts.
// You'll add your first entry here in the first lab.
export const routes: Routes = [
  {
    path: 'signals',
    title: 'Signals Demos',
    loadChildren: () => import('./areas/signals/routes').then((r) => r.signalsRoutes),
  },
  {
    path: 'shopping',
    title: 'Holiday Gifts',
    loadChildren: () => import('./areas/shopping/routes').then((r) => r.shoppingRoutes),
  },
];
