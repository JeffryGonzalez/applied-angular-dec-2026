import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-signals-home',
  imports: [RouterOutlet],
  template: `
    <h2 class="text-2xl font-bold">Signals in Components</h2>

    <router-outlet />
  `,

  styles: ``,
})
export class Home {}
