export function swipeDecision(dx: number, limit: number): "left" | "right" | "tap" | "cancel" {
  if (Math.abs(dx) <= 12) return "tap";
  if (dx >= limit) return "right";
  if (dx <= -limit) return "left";
  return "cancel";
}
