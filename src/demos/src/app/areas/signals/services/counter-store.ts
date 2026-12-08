import {
  patchState,
  signalStore,
  watchState,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { ByValues } from '../types';

interface CounterState {
  by: ByValues;
  current: number;
}
export const counterStore = signalStore(
  // with state (by, current)
  withState<CounterState>({
    by: 1,
    current: 0,
  }),
  // with methods = setBy, increment, decrement
  withMethods((state) => ({
    setBy: (by: ByValues) => patchState(state, { by: by }),
    increment: () => patchState(state, { current: state.by() + state.current() }),
    decrement: () => patchState(state, { current: state.by() - state.current() }),
  })),
  withHooks({
    // need something to run when this store is created
    onInit(store) {
      console.log('Created the counter store!');
      // see if we've stored their current and by, if if we have, set the state
      const savedState = localStorage.getItem('counter-data');
      if (savedState) {
        const state = JSON.parse(savedState);
        patchState(store, state);
      }
      // watch the state, any time it changes, write it.
      watchState(store, (state) => {
        const jsonified = JSON.stringify(state);
        localStorage.setItem('counter-data', jsonified);
      });
    },
    // need something to run when the store destroyed
    onDestroy() {
      console.log('Destroying the counter store!');
    },
  }),
);
