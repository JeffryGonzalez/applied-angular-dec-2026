export function clampMinutes(mins: number): number {
  return Math.max(1, Math.min(120, mins));
}
