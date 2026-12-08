import { Component, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { timerStore } from './timer-store';

@Component({
  selector: 'app-timer',
  imports: [RouterLink],
  template: `
    <div class="card bg-base-100 w-96 shadow-sm">
      <div class="card-body items-center">
        <h2 class="card-title">Focus session</h2>

        <p class="font-mono text-7xl tabular-nums">{{ store.display() }}</p>

        <div class="card-actions">
          <button class="btn btn-primary" (click)="store.toggle()">
            {{ store.running() ? 'Pause' : 'Start' }}
          </button>
          <button class="btn btn-ghost" (click)="store.reset()">Reset</button>
        </div>

        <a class="link link-hover text-sm" routerLink="settings">Settings</a>
      </div>
    </div>
  `,
  styles: ``,
})
export class Timer {
  private readonly store = inject(timerStore);

  doIt() {
    const friends = ['Sue', 'Amy', 'Tim', 'Paul', 'Brad'];
    console.log(friends.toSorted());
  }
}
