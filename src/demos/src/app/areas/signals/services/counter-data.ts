import { OnDestroy, Service, signal } from '@angular/core';
import { ByValues } from '../types';

// this means it will be available through the entire app
// it will be created lazy
// it will never go out memory until they close the browser
// @Injectable({providedIn: 'root'})
@Service() // not a singleton, just means you don't have to explicitly provide it.
export class CounterData implements OnDestroy {
  // With This State (by, current)
  private _by = signal<ByValues>(1);
  private _current = signal(0);

  // a way to get this as readonly
  public get by() {
    return this._by.asReadonly();
  }

  // a way to get this as readonly
  public get current() {
    return this._current.asReadonly();
  }

  // a method for updating by
  public setBy(val: ByValues) {
    this._by.set(val);
  }

  // a method for incrementing
  public increment() {
    this._current.update((c) => c + this._by());
  }
  // a method for decrementing
  public decrement() {
    this._current.update((c) => c - this._by());
  }

  // run this when the service is created
  constructor() {
    console.log('Created a counterdata service!');
  }
  // run this when the service is destroyed
  ngOnDestroy(): void {
    console.log('Destroying the counter service!');
  }
}
