import { JsonPipe } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-shopping-details',
  imports: [JsonPipe],
  template: `
    <p>Details for {{ id() }}</p>

    @if (detailsResource.value()) {
      <pre>{{ detailsResource.value() | json }}</pre>
    }

    @if (detailsResource.error()) {
      <pre>{{ detailsResource.error() }} </pre>
    }
  `,
  styles: ``,
})
export class Details {
  id = input.required<string>();

  detailsResource = httpResource(() => `/api/gift-plans/${this.id()}`);
}
