import { Component, effect, inject, input } from '@angular/core';
import { timerStore } from './timer-store';
import { RouterLink } from '@angular/router';
import { Settings } from './settings';

@Component({
  selector: 'app-timer',
  imports: [RouterLink, Settings],
  template: `
    <div class="card bg-base-100 w-96 shadow-sm">
      <div class="card-body items-center">
        <h2 class="card-title">Focus session {{ mins() }}</h2>

        <p class="font-mono text-7xl tabular-nums">{{ store.display() }}</p>

        <div class="card-actions">
          <button class="btn btn-primary" (click)="store.toggle()">
            {{ store.running() ? 'Pause' : 'Start' }}
          </button>
          <button class="btn btn-ghost" (click)="store.reset()">Reset</button>
        </div>

        <a class="link link-hover text-sm" [routerLink]="['settings']">Settings</a>
      </div>
    </div>

    @if (store.running() === false) {
      <app-settings />
    }
  `,
  styles: ``,
})
export class Timer {
  mins = input.required<number>();
  private readonly store = inject(timerStore);

  constructor() {
    effect(() => {
      const mins = this.mins();
      if (mins && !isNaN(mins)) {
        this.store.setMinutes(mins);
      }
    });
  }
}
