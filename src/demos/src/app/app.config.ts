import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  provideRouter,
  withAutoCleanupInjectors,
  withComponentInputBinding,
  withViewTransitions,
} from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // A route's providers outlive the route without this. See
      // venues/angular-22.md.
      // withExperimentalAutoCleanupInjectors(),
      withAutoCleanupInjectors(), // this means if you provide a service on a route, it will be destroyed when they leave that route.
      // Route and query parameters arrive as component inputs.
      withViewTransitions(),
      withComponentInputBinding(),
    ),
  ],
};
