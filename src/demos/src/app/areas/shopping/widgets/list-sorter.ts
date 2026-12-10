import { Component, inject } from '@angular/core';
import { giftsStore } from '../stores/gifts-store';

@Component({
  selector: 'app-list-sorter',
  imports: [],
  template: `
    <div class="join">
      <button
        (click)="store.setSortBy('date')"
        [disabled]="store.sortBy() === 'date'"
        class="btn join-item"
      >
        Date
      </button>
      <button
        (click)="store.setSortBy('recipient')"
        [disabled]="store.sortBy() === 'recipient'"
        class="btn join-item"
      >
        Name
      </button>
    </div>
  `,
  styles: ``,
})
export class ListSorter {
  private readonly store = inject(giftsStore);
}
