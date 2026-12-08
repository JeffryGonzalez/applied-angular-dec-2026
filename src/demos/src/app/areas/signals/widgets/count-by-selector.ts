import { Component, inject } from '@angular/core';
import { counterStore } from '../services/counter-store';
import { byValues } from '../types';

@Component({
  selector: 'app-signals-count-by-selector',
  imports: [],
  providers: [],
  template: `
    <div class="join py-4">
      @for (by of byvals; track by) {
        <button [disabled]="service.by() === by" (click)="service.setBy(by)" class="btn join-item">
          {{ by }}
        </button>
      }
    </div>
  `,
  styles: ``,
})
export class CountBySelector {
  private readonly service = inject(counterStore);
  private readonly byvals = byValues;
}
