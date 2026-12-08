import { Component, inject } from '@angular/core';
import { CounterData } from '../services/counter-data';

@Component({
  selector: 'app-signals-component-communication',
  imports: [],
  providers: [CounterData], // the injected service will be bound to the life of this component
  template: ` <p>Component Communication</p> `,
  styles: ``,
})
export class ComponentCommunication {
  private service = inject(CounterData);
}
