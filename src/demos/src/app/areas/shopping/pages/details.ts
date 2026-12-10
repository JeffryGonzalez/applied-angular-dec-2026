import { JsonPipe } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { Component, input } from '@angular/core';
import { GiftItemSchema } from '../types';

@Component({
  selector: 'app-shopping-details',
  imports: [JsonPipe],
  template: `
    <p>Details for {{ id() }}</p>
    @if (detailsResource.hasValue()) {
      <pre>{{ detailsResource.value() | json }}</pre>
    } @else if (detailsResource.error()) {
      <p class="alert alert-error">Error! {{ detailsResource.statusCode() }}</p>
    } @else if (detailsResource.isLoading()) {
      <p class="loading loading-bars">loading...</p>
    }
  `,
  styles: ``,
})
export class Details {
  id = input.required<string>();

  detailsResource = httpResource(() => `/api/gift-plans/${this.id()}`, {
    parse: GiftItemSchema.parse,
  });
}
