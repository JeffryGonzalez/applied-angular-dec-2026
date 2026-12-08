export const byValues = [1, 3, 5] as const;

export type ByValues = (typeof byValues)[number];
