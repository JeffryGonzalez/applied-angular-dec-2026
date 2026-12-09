import { patchState, signalStoreFeature, withHooks, withMethods } from '@ngrx/signals';
import { withEntities, setAllEntities } from '@ngrx/signals/entities';

interface TimerPreset {
  id: string;
  minutes: number;
}

export function withTimerPresets() {
  return signalStoreFeature(
    withEntities<TimerPreset>(),
    withMethods((store) => ({
      _loadPresets: () => {
        const fakePresets: TimerPreset[] = [
          { id: '1', minutes: 5 },
          { id: '2', minutes: 10 },
          { id: '3', minutes: 15 },
        ];
        patchState(store, setAllEntities(fakePresets));
      },
    })),
    withHooks({
      onInit(store) {
        store._loadPresets();
      },
    }),
  );
}
