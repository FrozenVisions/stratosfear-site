import { cardPhoto } from "../../../shared/images.ts";
import { filterProducts, type Product, type ProductQuery } from "../../../shared/types.ts";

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

/** Horizontal travel must clearly beat vertical travel before a swipe counts. */
const HORIZONTAL_RATIO = 1.5;
const AXIS_LOCK = 10;

export type GestureAxis = "none" | "x" | "y";

/** Lock a drag once it is clearly horizontal or clearly not. A locked axis stays locked. */
export function gestureAxis(dx: number, dy: number, current: GestureAxis): GestureAxis {
  if (current !== "none") return current;
  if (Math.hypot(dx, dy) <= AXIS_LOCK) return "none";
  return Math.abs(dx) > Math.abs(dy) * HORIZONTAL_RATIO ? "x" : "y";
}

export type CrateMove = "next" | "prev";

/**
 * Left (negative dx) steps to the next record. Right steps back.
 * A vertical or diagonal drag returns "scroll" so the page can move.
 */
export function crateGesture(dx: number, dy: number, limit: number): "next" | "prev" | "scroll" | "tap" | "cancel" {
  const ax = Math.abs(dx);
  const ay = Math.abs(dy);
  if (ax <= 12 && ay <= 12) return "tap";
  if (ax < ay * HORIZONTAL_RATIO) return "scroll";
  if (dx <= -limit) return "next";
  if (dx >= limit) return "prev";
  return "cancel";
}

export function crateIndex(index: number, length: number, move: CrateMove): number {
  if (length <= 0) return 0;
  const current = Math.max(0, Math.min(index, length - 1));
  if (move === "next") return Math.min(length - 1, current + 1);
  return Math.max(0, current - 1);
}

export function crateCanStep(index: number, length: number, move: CrateMove): boolean {
  if (length <= 0) return false;
  return move === "next" ? index < length - 1 : index > 0;
}

export function crateLabel(index: number, length: number): string {
  if (length <= 0) return "0 / 0";
  const current = Math.max(0, Math.min(index, length - 1));
  return `${current + 1} / ${length}`;
}

/** In-stock pressings only. Records already in the basket stay in the crate. */
export function buildCrate(products: readonly Product[], query: ProductQuery): Product[] {
  return withPhotosFirst(filterProducts(products, { ...query, status: "in_stock" }));
}

/** Sleeve URLs either side of the current record, nearest first within `radius`. */
export function neighbourPhotos(items: readonly { photos: readonly string[] }[], index: number, radius = 2): string[] {
  const urls: string[] = [];
  const seen = new Set<string>();
  for (let offset = -radius; offset <= radius; offset += 1) {
    if (offset === 0) continue;
    const url = items[index + offset]?.photos[0];
    if (!url || seen.has(url)) continue;
    seen.add(url);
    urls.push(cardPhoto(url));
  }
  return urls;
}

export function stepRecordId(ids: readonly string[], currentId: string, move: CrateMove): string | null {
  const index = ids.indexOf(currentId);
  if (index < 0) return null;
  const next = crateIndex(index, ids.length, move);
  if (next === index) return null;
  return ids[next] ?? null;
}
