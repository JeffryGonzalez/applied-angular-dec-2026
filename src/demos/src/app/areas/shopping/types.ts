import { z } from 'zod';

export const GiftCreateItemSchema = z.object({
  recipient: z.string().min(2).max(30),
  holiday: z.string(),
  date: z.string(),
});

export type GiftCreateItem = z.infer<typeof GiftCreateItemSchema>;

export const GiftItemSchema = GiftCreateItemSchema.extend({
  id: z.string(),
  ideas: z
    .array(
      z.object({
        id: z.string(),
        description: z.string(),
      }),
    )
    .optional(),
});

export const GiftItemsSchemas = z.array(GiftItemSchema);

export type GiftListItem = z.infer<typeof GiftItemSchema>;

// export interface GiftListItem {
//   id: string;
//   recipient: string;
//   holiday: string;
//   date: string;
//   ideas: { id: string; description: string }[];
// }

/* 
  {
    "id": "1",
    "recipient": "Henry Carson",
    "holiday": "Christmas",
    "date": "2026-12-25",
    "ideas": [
        {"id": "1", "description": "Bass" },
        {"id": "2", "description": "PS IV"}
      ]
    
  }
*/

// export interface GiftListItemx {
//   id: string;
//   recipient: string;
//   holiday: string;
//   date: string;
//   ideas: { id: string; description: string }[];
// }

// export type GiftListCreateThingy = Pick<GiftListItemx, 'holiday' | 'date'>;
