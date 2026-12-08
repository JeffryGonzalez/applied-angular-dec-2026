import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-signals-counter',
  imports: [],
  template: `
    <p>Counter</p>

    <div class="flex flex-row gap-2" [class.border-2]="isEven()">
      <button (click)="current.update((c) => c - 1)" class="btn btn-error">-</button>
      <span class="text-xl font-bod">{{ current() }}</span>
      <button (click)="current.update((c) => c + 1)" class="btn btn-success">+</button>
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
