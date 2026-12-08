import { Routes } from '@angular/router';
import { Home } from './home';
import { Basics } from './pages/basics';
import { Counter } from './pages/counter';

export const signalsRoutes: Routes = [
  {
    path: '',
    component: Home,
    children: [
      {
        title: 'Home',
        path: '',
        component: Basics,
      },
      {
        title: 'Counter',
        path: 'counter',
        component: Counter,
      },
    ],
  },
];
