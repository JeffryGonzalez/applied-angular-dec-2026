import { httpResource } from '@angular/common/http';
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withProps,
  withState,
} from '@ngrx/signals';
import { GiftItemsSchemas, GiftListItem } from '../types';
import { computed } from '@angular/core';
type SortOptions = 'recipient' | 'date';
export const giftsStore = signalStore(
  withProps(() => ({
    resource: httpResource<GiftListItem[]>(() => '/api/gift-plans', {
      parse: GiftItemsSchemas.parse,
    }),
  })),
  withState({
    sortBy: 'name' as SortOptions,
  }),
  withMethods((store) => ({
    setSortBy: (by: SortOptions) => patchState(store, { sortBy: by }),
  })),
  withComputed((store) => ({
    sortedList: computed(() => {
      const data = store.resource.value() || [];

      if (store.sortBy() === 'date') {
        return data.toSorted((a, b) => {
          const d1 = new Date(a.date);
          const d2 = new Date(b.date);
          if (d1 === d2) return 0;
          if (d1 < d2) return -1;
          return 1;
        });
      } else {
        return data.toSorted((a, b) => a.recipient.localeCompare(b.recipient));
      }
    }),
  })),
);
