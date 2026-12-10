import { Component } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';

@Component({
  selector: 'app-shopping-home',
  imports: [RouterOutlet, RouterLinkWithHref],
  template: `
    <div class="flex flex-row gap-4">
      <div class="flex flex-col gap-4 border-2 border-secondary rounded-2xl w-24 p-2">
        <a class="btn btn-sm btn-info" routerLink=".">Home</a>
        <a class="btn btn-sm btn-info" routerLink="add">Add</a>
        <a class="btn btn-sm btn-info" routerLink="list">List</a>
      </div>
      <div class="w-full">
        <router-outlet />
      </div>
    </div>
  `,
  styles: ``,
})
export class Shopping {}
