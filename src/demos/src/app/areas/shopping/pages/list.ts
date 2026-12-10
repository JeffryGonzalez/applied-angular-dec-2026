import { DatePipe } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GiftListItem } from '../types';
import { ListSorter } from '../widgets/list-sorter';
import { giftsStore } from '../stores/gifts-store';
@Component({
  selector: 'app-shopping-list',
  imports: [RouterLink, DatePipe, ListSorter],
  template: `
    <p class="text-2xl font-extrabold text-accent">Plan</p>
    @if (store.resource.hasValue()) {
      @if (store.resource.error()) {
        <p>Something bad happened with the API!</p>
      }
    }
    @if (store.resource.isLoading()) {
      <span class="loading loading-ball loading-xl">Getting your stuff!</span>
    } @else {
      <app-list-sorter />
      <div class="grid grid-flow-row grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        @for (gift of store.sortedList(); track gift.id) {
          <div class="card w-96 bg-base-100 card-md shadow-sm">
            <div class="card-body">
              <h2 class="card-title">{{ gift.recipient }}</h2>
              <p>For {{ gift.holiday }} on {{ gift.date | date: 'longDate' }}</p>

              @if (gift.ideas) {
                <ul>
                  @for (thingy of gift?.ideas; track $index) {
                    <li>{{ thingy?.description }}</li>
                  }
                </ul>
              } @else {
                <p>No ideas. Add one?</p>
              }

              <div class="justify-end card-actions">
                <a [routerLink]="['..', 'details', gift.id]" class="btn btn-primary">Details</a>
              </div>
            </div>
          </div>
        } @empty {
          <li><div class="alert alert-info">No Gift Thingies! Add some?</div></li>
        }
      </div>
    }
  `,
  styles: ``,
})
export class List {
  private readonly store = inject(giftsStore);
}
