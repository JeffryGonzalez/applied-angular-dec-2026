import { Component, inject, signal } from '@angular/core';
import { GiftCreateItem } from '../types';
import {
  form,
  FormRoot,
  FormField,
  required,
  minLength,
  maxLength,
  validateStandardSchema,
  schema,
} from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';
import { GiftCreateItemSchema } from '../types';
import { giftsStore } from '../stores/gifts-store';

@Component({
  selector: 'app-shopping-add',
  imports: [JsonPipe, FormRoot, FormField],
  template: `
    <p class="text-2xl font-extrabold text-accent">Add</p>
    <form [formRoot]="form">
      <fieldset class="fieldset w-full">
        <legend class="fieldset-legend">Add A Gift List Item</legend>

        <div class="flex flex-row content-start w-fit gap-2 p-4">
          <label class="floating-label">
            <span>Who is the gift for?</span>
            <div class="flex flex-col gap-2">
              <input [formField]="form.recipient" class="w-full input" />
              @if (
                (form.recipient().touched() || form.recipient().dirty()) &&
                form.recipient().invalid()
              ) {
                <div class="alert alert-error">
                  @for (e of form.recipient().errors(); track $index) {
                    {{ e.message }}
                  }
                </div>
              }
            </div>
          </label>
        </div>
        <div class="flex flex-row content-start w-fit gap-2 p-4">
          <label class="floating-label">
            <span>What's the holiday?</span>
            <input [formField]="form.holiday" class="w-full input" />
          </label>
        </div>
        <div class="flex flex-row content-start w-fit gap-2 p-4">
          <label class="floating-label">
            <span>Date?</span>
            <input [formField]="form.date" type="date" class="w-full input" />
          </label>
        </div>
      </fieldset>
      <button [aria-disabled]="form().invalid()" type="submit" class="btn btn-primary">
        Add This Item
      </button>
    </form>

    <pre>
  {{ model() | json }}
</pre>
  `,
  styles: ``,
})
export class Add {
  private readonly model = signal<GiftCreateItem>({
    date: '',
    holiday: '',
    recipient: '',
  });
  private readonly store = inject(giftsStore);
  private readonly form = form(
    this.model,
    (schemaPath) => {
      validateStandardSchema(schemaPath, GiftCreateItemSchema);
      // required(schemaPath.recipient, { message: 'We need a name' });
      // minLength(schemaPath.recipient, 2, { message: 'Too short' });
      // maxLength(schemaPath.recipient, 30);
    },
    {
      submission: {
        action: async () => {
          this.store.addItem(this.model());
          this.form().reset();
        },
      },
    },
  );
}
