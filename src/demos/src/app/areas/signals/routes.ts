import { Routes } from '@angular/router';
import { Home } from './home';
import { Basics } from './pages/basics';

export const signalsRoutes: Routes = [
  {
    path: '',
    component: Home,
    children: [
      {
        path: '',
        component: Basics,
      },
    ],
  },
];
