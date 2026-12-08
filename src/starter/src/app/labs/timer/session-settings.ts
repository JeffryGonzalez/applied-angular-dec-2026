import { signal } from '@angular/core';

export class SessionSettings {
  // TODO: What does readonly mean here?
  readonly sessionMinutes = signal(25);

  setMinutes(minutes: number) {
    this.sessionMinutes.set(Math.max(1, Math.min(120, minutes)));
  }
}
