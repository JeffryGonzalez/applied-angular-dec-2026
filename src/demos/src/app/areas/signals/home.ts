import { Component } from '@angular/core';
import { RouterLinkWithHref, RouterOutlet, RouterLinkActive } from '@angular/router';
import { signalsRoutes } from './routes';
@Component({
  selector: 'app-signals-home',
  imports: [RouterOutlet, RouterLinkWithHref, RouterLinkActive],
  template: `
    <h2 class="text-2xl font-bold">Signals in Components</h2>
    <div class="flex flex-row gap-4 p-4">
      @for (link of links; track link.href) {
        <div routerLinkActive="aura aura-gold">
          <a routerLink="{{ link.href }}" class="btn btn-xs btn-accent">{{ link.title }}</a>
        </div>
      }
    </div>

    <router-outlet />
  `,

  styles: ``,
})
export class Home {
  private readonly links = (signalsRoutes[0]?.children || [])
    .filter((r) => r.title) // if there is a title, I want it
    .map((r) => ({ href: r.path, title: r.title })); // turn it into one of these
}
