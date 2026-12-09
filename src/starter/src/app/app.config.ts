import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import {
  provideRouter,
  withAutoCleanupInjectors,
  withComponentInputBinding,
  withExperimentalAutoCleanupInjectors,
} from '@angular/router';

import { routes } from './app.routes';
import { SessionSettings } from './labs/timer/session-settings';
import { timerStore } from './labs/timer/timer-store';
import { provideStellar } from '@hypertheory-labs/stellar-ng-devtools';
export const appConfig: ApplicationConfig = {
  providers: [
    SessionSettings,
    timerStore,
    provideStellar(),
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // A route's providers outlive the route without this. See
      // venues/angular-22.md.
      withAutoCleanupInjectors(),
      // Route and query parameters arrive as component inputs.
      withComponentInputBinding(),
    ),
  ],
};
