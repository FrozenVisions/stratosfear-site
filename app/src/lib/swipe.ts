/** Records with their own sleeve photo come first. Placeholders follow, in the same order. */
export function withPhotosFirst<T extends { photos: readonly string[] }>(items: readonly T[]): T[] {
  const pictured: T[] = [];
  const blank: T[] = [];
  for (const item of items) {
    if (item.photos[0]) pictured.push(item);
    else blank.push(item);
  }
  return [...pictured, ...blank];
}

export function swipeDecision(dx: number, limit: number): "left" | "right" | "tap" | "cancel" {
  if (Math.abs(dx) <= 12) return "tap";
  if (dx >= limit) return "right";
  if (dx <= -limit) return "left";
  return "cancel";
}
