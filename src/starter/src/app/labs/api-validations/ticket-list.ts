import { Component, computed, inject, signal } from '@angular/core';
import { TicketsApi } from './tickets-api';
import { TicketFromApi } from './wire';
import { HttpErrorResponse } from '@angular/common/http';
import { ZodError } from 'zod';

@Component({
  selector: 'app-ticket-list',
  imports: [],
  template: `
    <div class="flex flex-col gap-4">
      <h2 class="text-xl">Ticket queue</h2>

      <table class="table w-fit bg-base-100">
        <thead>
          <tr>
            <th>#</th>
            <th>Subject</th>
            <th>Status</th>
            <th>Opened</th>
            <th>Priority</th>
          </tr>
        </thead>
        <tbody>
          @for (row of rows(); track row.id) {
            <tr>
              <td class="font-mono">{{ row.id }}</td>
              <td>{{ row.subject }}</td>
              <td>{{ row.status }}</td>
              <td>{{ row.openedOn }}</td>
              <td>{{ row.priority }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: ``,
})
export class TicketList {
  private readonly api = inject(TicketsApi);

  private readonly tickets = signal<TicketFromApi[]>([]);

  protected readonly rows = computed(() =>
    this.tickets().map((t) => ({
      id: t.id,
      subject: t.subject ?? '(no subject)',
      status: t.status,
      openedOn: typeof t.openedOn === 'number' ? new Date(t.openedOn).toISOString() : t.openedOn,
      priority: t.priority ?? 'normal',
    })),
  );

  constructor() {
    this.api
      .load()
      .then((tickets) => this.tickets.set(tickets))
      .catch(describe);
  }
}
function describe(e: unknown) {
  if (e instanceof HttpErrorResponse) {
    console.log({ httpError: e });
    return e.status === 404
      ? 'That queue does not exist.'
      : `The ticket service is not answering right now (${e.status}). Nothing is wrong with your data.`;
  }
  if (e instanceof ZodError) {
    console.log({ zodError: e });
    return 'The ticket service answered with something we do not recognise. This is a bug on our side or theirs, not a network problem.';
  }
  return 'Something went wrong loading tickets.';
}
