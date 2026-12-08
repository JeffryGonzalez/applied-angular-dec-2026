import { Routes } from '@angular/router';
import { Home } from './home';
import { Basics } from './pages/basics';
import { Counter } from './pages/counter';
import { ComponentCommunication } from './pages/component-communication';

export const signalsRoutes: Routes = [
  {
    path: '',
    component: Home,
    children: [
      {
        title: 'Basics',
        path: 'basics',
        component: Basics,
      },
      {
        title: 'Counter',
        path: 'counter',
        component: Counter,
      },
      {
        title: 'Comp. Comms.',
        path: 'cc',
        component: ComponentCommunication,
      },
      {
        path: '**',
        redirectTo: 'basics',
      },
    ],
  },
];
