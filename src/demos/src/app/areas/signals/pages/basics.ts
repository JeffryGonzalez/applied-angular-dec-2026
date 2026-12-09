import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-signals-basics',
  imports: [],
  template: `
    <p>Show Some Basic Stuff Here</p>

    <button
      (click)="shouldBeDisabled.update((d) => !d)"
      [disabled]="shouldBeDisabled()"
      class="btn btn-xl"
      [class.btn-primary]="shouldBeDisabled() === false"
      [class.btn-ghost]="shouldBeDisabled() === true"
    >
      Click Me
    </button>
    <button
      (click)="shouldBeDisabled.update((d) => !d)"
      [disabled]="shouldBeDisabled() === false"
      class="btn btn-lg btn-accent"
    >
      Toggle Back
    </button>
    @defer {
      <p>
        Howdy <span>{{ name() }}</span>
      </p>
      <p>
        Howdy <span>{{ name() }}</span>
      </p>
      <p>
        Howdy <span>{{ name() }}</span>
      </p>
      <p>
        Howdy <span>{{ name() }}</span>
      </p>
    }

    <div>
      <button (click)="makeBigger()" class="btn btn-secondary btn-sm">Embiggenate!</button>
      <button (click)="resetName()" class="btn btn-secondary btn-sm">Reset!</button>
    </div>

    @boundary { 
    <ul>
      @for (f of friends(); track f) {
        <li>{{ f }}</li>
      } @empty {
        <li>Sad - no friends. You should get out more</li>
      }
    </ul>
    }
    <button (click)="friends.set([])" class="btn btn-warning">Unfriend them all!</button>
  `,
  styles: ``,
})
export class Basics {
  // private is the default, readonly means don't let me reassign to this elsewhere. name is the name of the variable.
  private readonly hourlyRate = signal(1.83);
  private readonly shouldBeDisabled = signal(true);
  private readonly name = signal('Jeff');
  private readonly friends = signal(['Sue', 'Mary', 'Tim', 'Fred']);

  makeBigger() {
    // setting a signal means "here's your value now" - then it updates (signals) all the places in your code that need signaled.
    // this.name.set(this.name().toUpperCase());
    // this.name.set(1138);
    // use update if you are taking whatever the signal *is* and making it something else.
    this.name.update((n) => n.toUpperCase());
  }

  resetName() {
    this.name.set('jeff');
  }
}
