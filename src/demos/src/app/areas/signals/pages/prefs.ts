import { Component } from '@angular/core';
import { CountBySelector } from '../widgets/count-by-selector';

@Component({
  selector: 'app-signals-preferences',
  imports: [CountBySelector],
  template: ` <app-signals-count-by-selector /> `,
  styles: ``,
})
export class Prefs {}
