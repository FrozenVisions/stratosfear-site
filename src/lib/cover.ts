import type { Product } from "../../shared/types.ts";

const cache = new Map<string, string>();

function clamp(n: number): number {
  return Math.max(0, Math.min(255, n));
}

/** Photographic sleeve, generated per example record. Not a real album cover. */
export function coverUrl(product: Product, size = 640): string {
  const photo = product.photos[0];
  if (photo) return photo;
  const key = `${product.id}:${size}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  const { a, b, c } = product.cover;
  ctx.fillStyle = c;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 6; i += 1) {
    const seed = product.id.charCodeAt(i % product.id.length) + i * 17;
    const x = ((Math.sin(seed * 12.3) * 43758.5453) % 1) * size;
    const y = ((Math.sin(seed * 4.7) * 24634.123) % 1) * size;
    const radius = size * (0.25 + (i % 3) * 0.12);
    const gradient = ctx.createRadialGradient(Math.abs(x), Math.abs(y), radius * 0.04, Math.abs(x), Math.abs(y), radius);
    gradient.addColorStop(0, i % 2 ? a : b);
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    ctx.globalCompositeOperation = i % 3 === 0 ? "screen" : "lighten";
    ctx.globalAlpha = 0.48;
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  ctx.save();
  ctx.translate(size * 0.5, size * 0.55);
  ctx.rotate(-0.5);
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = 0.22;
  ctx.fillStyle = a;
  ctx.fillRect(-size, -size * 0.04, size * 2, size * 0.09);
  ctx.restore();
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";

  const horizon = ctx.createLinearGradient(0, size * 0.35, 0, size);
  horizon.addColorStop(0, "rgba(0,0,0,0)");
  horizon.addColorStop(0.42, a);
  horizon.addColorStop(1, c);
  ctx.globalAlpha = 0.32;
  ctx.fillStyle = horizon;
  ctx.fillRect(0, 0, size, size);
  ctx.globalAlpha = 1;

  const image = ctx.getImageData(0, 0, size, size);
  let seed = 13;
  for (const char of product.id) seed = (seed + char.charCodeAt(0) * 17) >>> 0;
  const data = image.data;
  for (let p = 0; p < data.length; p += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const grain = ((seed & 255) / 255 - 0.5) * 18;
    data[p] = clamp(data[p] + grain);
    data[p + 1] = clamp(data[p + 1] + grain * 0.95);
    data[p + 2] = clamp(data[p + 2] + grain * 0.88);
  }
  ctx.putImageData(image, 0, 0);

  const vignette = ctx.createRadialGradient(size / 2, size * 0.45, size * 0.25, size / 2, size / 2, size * 0.72);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,0.5)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, size, size);

  const url = canvas.toDataURL("image/jpeg", 0.86);
  cache.set(key, url);
  return url;
}
