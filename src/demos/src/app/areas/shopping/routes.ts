import { Routes } from '@angular/router';
import { Shopping } from './shopping';
import { Home } from './pages/home';
import { Add } from './pages/add';
import { List } from './pages/list';
import { Details } from './pages/details';

export const shoppingRoutes: Routes = [
  {
    path: '',
    component: Shopping,
    children: [
      {
        path: '',
        component: Home,
      },

      {
        path: 'add',
        component: Add,
      },
      {
        path: 'list',
        component: List,
      },
      {
        path: 'details/:id',
        component: Details,
      },
    ],
  },
];
