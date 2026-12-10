import { JsonPipe } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-shopping-list',
  imports: [JsonPipe],
  template: `
    <p class="text-2xl font-extrabold text-accent">Plan</p>
    <pre>
    {{ listResource.value() | json }}
</pre>
  `,
  styles: ``,
})
export class List {
  private readonly listResource = httpResource(() => 'http://localhost:3001/api/gift-plans');
}
