export interface GiftListItem {
  id: string;
  recipient: string;
  holiday: string;
  date: string;
  ideas: { id: string; description: string }[];
}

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
