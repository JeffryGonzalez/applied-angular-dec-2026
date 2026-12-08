import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-signals-fizz-buzz',
  imports: [],
  template: `
    @let fb = fizzBuzz();
    @switch (fb) {
      @case ('Fizz') {
        <p>You are fizzing!</p>
      }
      @case ('Buzz') {
        <p>Normally I would say you are buzzing, but this is a no drugs workplace</p>
      }
      @case ('FizzBuzz') {
        <p>{{ messageIfFizzBuzz() }}</p>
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
export class FizzBuzz {
  current = input.required<number>();
  messageIfFizzBuzz = input('Congrats! Fizzbuzz!');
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
}
