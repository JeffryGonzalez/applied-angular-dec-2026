import { z } from 'zod';

// This is a schema - a function - that validates the response.
export const TicketFromApi = z.object({
  id: z.number(),
  subject: z.string().nullable(),
  status: z.string(),
  openedOn: z.union([z.string(), z.number()]),
  priority: z.enum(['low', 'normal', 'high']).optional(),
  assignedTo: z
    .union([z.string(), z.object({ id: z.string(), name: z.string() })])
    .nullable()
    .optional(),
});

// This is a typescript type that in inferred from that schema
export type TicketFromApi = z.infer<typeof TicketFromApi>;

// Since our API is returning an array of TicketFromApi, this is the schema for that.

export const TicketsFromApi = z.array(TicketFromApi);

// What the API documentation promises. Written from the docs, by hand, before
// anyone looked at a real response.
// export interface Ticket {
//   id: number;
//   subject: string;
//   status: 'open' | 'waiting' | 'closed';
//   openedOn: string;
//   priority: 'low' | 'normal' | 'high';
//   assignedTo: string | null;
// }
