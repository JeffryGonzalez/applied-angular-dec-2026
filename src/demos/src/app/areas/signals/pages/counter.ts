import { Component, computed, effect, inject, OnDestroy, signal } from '@angular/core';
import { counterStore } from '../services/counter-store';
import { ByValues } from '../types';
import { FizzBuzz } from '../widgets/fizz-buzz';

@Component({
  selector: 'app-jeff-was-here-app-signals-counter',
  imports: [FizzBuzz],
  providers: [],
  template: `
    <p>Counter</p>

    <div class="flex flex-row gap-2" [class.border-2]="isEven()">
      <button [disabled]="disableDecrement()" (click)="service.decrement()" class="btn btn-error">
        -
      </button>
      <span class="text-xl font-bod">{{ current() }}</span>
      <button (click)="service.increment()" class="btn btn-success">+</button>
    </div>

    <app-signals-fizz-buzz [current]="service.current()" [messageIfFizzBuzz]="winnerMessage()" />
  `,
  styles: ``,
})
export class Counter implements OnDestroy {
  private readonly winnerMessage = signal('You rock!');
  private service = inject(counterStore);
  private readonly by = signal<ByValues>(1);
  // private readonly current = signal(0);
  private readonly current = computed(() => this.service.current());
  private readonly isEven = computed(() => {
    // computed (a function) creates a new signal that is based on
    // monitoring other signals it closes around.
    const current = this.service.current();
    if (current === 0) {
      return false;
    }
    return current % 2 === 0;
  });

  private readonly disableDecrement = computed(() => {
    const current = this.current();
    const by = this.service.by();
    return current - by < 0;
  });

  constructor() {
    console.log('Creating a brand new counter component!');
    // functional programming, it means 'side effect', not like cool animation or something.
    // you might think of it as "technical requirement", "non-functional requirement"
    effect(() => {
      // if you are changing the value of signals inside an effect or an computed
      // you are playing with fire. Bad things happen.
      // most of the time what you need is a "linkedSignal"
      const current = this.current();
      if (current === 10) {
        console.log('You are at 10');
      } else {
        console.log(current);
      }
    });
  }
  ngOnDestroy(): void {
    console.log('Throwing away the counter component!');
  }
}
