import { Component, computed, inject, input, signal } from '@angular/core';
import { TOOLS, Tool } from './tools';
import { Router } from '@angular/router';

type Discipline = Tool['discipline'] | 'all';

const OPTIONS: Discipline[] = ['all', 'electrical', 'plumbing', 'framing'];

@Component({
  selector: 'app-tool-list',
  imports: [],
  template: `
    <div class="flex flex-col gap-4">
      <div class="join" role="radiogroup" aria-label="Filter by discipline">
        @for (option of options; track option) {
          <input
            class="join-item btn"
            type="radio"
            name="discipline"
            [attr.aria-label]="option"
            [checked]="chosen() === option"
            (change)="choose(option)"
          />
        }
      </div>

      <p class="text-sm opacity-70">{{ visible().length }} of {{ all.length }}</p>

      <ul class="menu bg-base-100 w-96 rounded-box shadow-sm">
        @for (tool of visible(); track tool.id) {
          <li>
            <span>
              {{ tool.name }}
              <span class="badge badge-ghost">{{ tool.onlyAvailableFrom }}</span>
            </span>
          </li>
        } @empty {
          <li class="p-4 opacity-70">Nothing matches.</li>
        }
      </ul>
    </div>
    <p>{{ favorite() }}</p>
  `,
  styles: ``,
})
export class ToolList {
  // This is a new feature (ng 20? - for reading parameters from a route)
  // readonly discipline = querystring<string>();
  readonly favorite = input<string>();
  readonly discipline = input<string>();
  protected readonly all = TOOLS;
  protected readonly options = OPTIONS;
  private readonly router = inject(Router);

  protected readonly visible = computed(() => {
    const chosen = this.chosen();
    return chosen === 'all' ? this.all : this.all.filter((t) => t.discipline === chosen);
  });

  // protected readonly chosen = signal<Discipline>('all');
  protected readonly chosen = computed<Discipline>(() => {
    const raw = this.discipline();
    return OPTIONS.includes(raw as Discipline) ? (raw as Discipline) : 'all';
  });

  protected choose(option: Discipline) {
    this.router.navigate([], {
      queryParams: { discipline: option === 'all' ? null : option },
      queryParamsHandling: 'merge',
    });
  }
}
