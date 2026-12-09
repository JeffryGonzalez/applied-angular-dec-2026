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
        <ul class="flex flex-row gap-2">
          @for (preset of settings.entities(); track preset.id) {
            <li>
              <button (click)="setFromPreset(preset.minutes)" class="btn btn-accent btn-sm">
                {{ preset.minutes }}
              </button>
            </li>
          }
        </ul>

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
