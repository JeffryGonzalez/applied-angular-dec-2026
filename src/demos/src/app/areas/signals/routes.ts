import { Routes } from '@angular/router';
import { Home } from './home';
import { Basics } from './pages/basics';
import { Counter } from './pages/counter';
import { ComponentCommunication } from './pages/component-communication';
import { Prefs } from './pages/prefs';
import { counterStore } from './services/counter-store';

export const signalsRoutes: Routes = [
  {
    path: '',
    component: Home,
    providers: [counterStore],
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
        title: 'Prefs',
        path: 'prefs',
        component: Prefs,
      },
      {
        path: '**',
        redirectTo: 'basics',
      },
    ],
  },
];
