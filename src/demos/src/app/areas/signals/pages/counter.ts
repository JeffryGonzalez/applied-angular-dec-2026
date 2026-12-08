import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-signals-counter',
  imports: [],
  template: `
    <p>Counter</p>

    <div class="join py-4">
      <button [disabled]="by() === 1" (click)="by.set(1)" class="btn join-item">1</button>
      <button [disabled]="by() === 3" (click)="by.set(3)" class="btn join-item">3</button>
      <button [disabled]="by() === 5" (click)="by.set(5)" class="btn join-item">5</button>
    </div>

    <div class="flex flex-row gap-2" [class.border-2]="isEven()">
      <button
        [disabled]="disableDecrement()"
        (click)="current.update((c) => c - by())"
        class="btn btn-error"
      >
        -
      </button>
      <span class="text-xl font-bod">{{ current() }}</span>
      <button (click)="current.update((c) => c + by())" class="btn btn-success">+</button>
    </div>

    @let fb = fizzBuzz();
    @switch (fb) {
      @case ('Fizz') {
        <p>You are fizzing!</p>
      }
      @case ('Buzz') {
        <p>Normally I would say you are buzzing, but this is a no drugs workplace</p>
      }
      @case ('FizzBuzz') {
        <p>Congratulations! FizzBuzz!</p>
      }
      @case ('Nothing') {
        <p>Nothing to see here!</p>
      }
      @case ('Good Job') {
        <p>Keep going...</p>
      }
      @default never;
    }
  `,
  styles: ``,
})
export class Counter {
  private readonly by = signal<1 | 3 | 5>(1);
  private readonly current = signal(0);
  private readonly isEven = computed(() => {
    // computed (a function) creates a new signal that is based on
    // monitoring other signals it closes around.
    const current = this.current();
    if (current === 0) {
      return false;
    }
    return current % 2 === 0;
  });

  private readonly disableDecrement = computed(() => {
    const current = this.current();
    const by = this.by();
    return current - by < 0;
  });

  private readonly fizzBuzz = computed(() => {
    const current = this.current();
    if (current === 1) {
      return 'Good Job';
    }
    if (current === 0) return 'Nothing';
    if (current % 3 === 0 && current % 5 === 0) {
      return 'FizzBuzz';
    }
    if (current % 3 === 0) {
      return 'Fizz';
    }
    if (current % 5 === 0) {
      return 'Buzz';
    }
    return 'Nothing';
  });

  constructor() {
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
}
