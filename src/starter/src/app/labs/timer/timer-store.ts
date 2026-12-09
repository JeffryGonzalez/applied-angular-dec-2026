import { computed, effect } from '@angular/core';
import { withStellarDevtools } from '@hypertheory-labs/stellar-ng-devtools';
import {
  patchState,
  signalStore,
  withComputed,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { clampMinutes } from './clampMinutes';
import { withTimerPresets } from './timer-store-presets-feature';

export const timerStore = signalStore(
  withTimerPresets(),
  withStellarDevtools('timerStore', {
    description: 'The store for managing time and session for the timer.',
  }),
  withState({
    sessionMinutes: 25,
    remaining: 25 * 60,
    running: false,
  }),
  withMethods((store) => ({
    setMinutes: (mins: number) => {
      const clamped = clampMinutes(mins);
      patchState(store, {
        sessionMinutes: clamped,
        remaining: clamped * 60,
      });
    },
    toggle: () => patchState(store, { running: !store.running() }),
    reset: () =>
      patchState(store, {
        running: false,
        remaining: store.sessionMinutes() * 60,
      }),
  })),
  withComputed((store) => ({
    display: computed(() => {
      const total = store.remaining();
      const minutes = Math.floor(total / 60);
      const seconds = total % 60;
      return `${minutes}:${String(seconds).padStart(2, '0')}`;
    }),
  })),
  withHooks({
    onInit(store) {
      effect((onCleanup) => {
        if (!store.running()) return;

        const id = setInterval(() => {
          patchState(store, { remaining: store.remaining() - 1 });
        }, 1000);

        onCleanup(() => clearInterval(id));
      });
    },
  }),
);
