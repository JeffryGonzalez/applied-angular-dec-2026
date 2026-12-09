import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { timerStore } from './timer-store';

@Component({
  selector: 'app-settings',
  imports: [RouterLink],
  template: `
    <div class="card bg-base-100 w-96 shadow-sm">
      <div class="card-body">
        <h2 class="card-title">Settings</h2>
        <div>
          <ul class="flex flex-row gap-2">
            @for (preset of settings.entities(); track preset.id) {
              <li class="flex flex-row gap-2">
                <!-- this is bad a11y - what else could we do here? -->
                <a
                  routerLink="."
                  [queryParams]="{ mins: preset.minutes }"
                  class="btn btn-accent btn-sm"
                >
                  {{ preset.minutes }}
                </a>
                <button
                  (click)="settings.removePreset(preset.id)"
                  class="btn btn-xs btn-error btn-circle"
                >
                  X
                </button>
                <button
                  (click)="settings.addFive(preset.id)"
                  class="btn btn-xs btn-success btn-circle"
                >
                  +5
                </button>
              </li>
            }
          </ul>
        </div>

        <label class="form-control">
          <span class="label-text">Session length (minutes)</span>
          <input
            class="input input-bordered"
            type="number"
            min="1"
            max="120"
            [value]="settings.sessionMinutes()"
            (change)="onChange($event)"
          />
        </label>

        <a class="link link-hover text-sm" routerLink="..">Back to the timer</a>
      </div>
    </div>
  `,
  styles: ``,
})
export class Settings {
  protected readonly settings = inject(timerStore);

  protected onChange(event: Event) {
    const value = Number((event.target as HTMLInputElement).value);

    this.settings.setMinutes(value);
  }

  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  setFromPreset(mins: number) {
    this.settings.setMinutes(mins);
    // this.router.navigate(['.', 'timer']);
    this.router.navigate(['../'], { relativeTo: this.route });
  }
}
