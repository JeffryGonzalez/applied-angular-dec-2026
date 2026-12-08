import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { signalsRoutes } from './routes';
import { CurrencyPipe, JsonPipe } from '@angular/common';
@Component({
  selector: 'app-signals-home',
  imports: [RouterOutlet, RouterLinkWithHref, JsonPipe, CurrencyPipe],
  template: `
    <h2 class="text-2xl font-bold">Signals in Components</h2>
    <div class="flex flex-row gap-4 p-4">
      @for (link of links; track link.href) {
        <a routerLink="{{ link.title }}" class="btn btn-xs btn-accent">{{ link.title }}</a>
      }
    </div>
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
    <router-outlet />
    <pre>

      {{ links | json }}
    </pre>
    <p>You get paid {{ hourlyRate() | currency }} per hour!</p>
  `,

  styles: ``,
})
export class Home {
  private readonly hourlyRate = signal(1.83);
  private readonly shouldBeDisabled = signal(true);
  private readonly links = (signalsRoutes[0]?.children || [])
    .filter((r) => r.title) // if there is a title, I want it
    .map((r) => ({ href: r.path, title: r.title })); // turn it into one of these
}
