import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styles: [],
  template: `
    <h1>Hello, {{ title() }}</h1>
<div class="badge badge-primary">Primary</div>
<div class="badge badge-lg badge-outline">Secondary</div>
<div class="badge badge-accent">Accent</div>
<div class="badge badge-neutral">Neutral</div>
<div class="badge badge-info">Info</div>
<div class="badge badge-success">Success</div>
<div class="badge badge-warning">Warning</div>
<div class="badge badge-error">Error</div>

<div class="aura aura-rainbow">
  <div class="card bg-base-100">
    <div class="card-body">
      <p>Anything is possible!</p>
    </div>
  </div>
</div>
    <router-outlet />
  `,
})
export class App {
  protected readonly title = signal('frontend');
}
