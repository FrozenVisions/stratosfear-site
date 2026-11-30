import type { Product } from "../../../shared/types.ts";

const cache = new Map<string, string>();

function clamp(n: number): number {
  return Math.max(0, Math.min(255, n));
}

function hash(n: number): number {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Printed example sleeve. Original composition for each fictional pressing:
 * paper stock, a simple print, type, scuffs and a sheen. Marked EXAMPLE.
 */
export function coverUrl(product: Product, size = 720): string {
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
  const seed = [...product.id].reduce((sum, char) => sum + char.charCodeAt(0), 0);

  ctx.fillStyle = "#e7dfd2";
  ctx.fillRect(0, 0, size, size);
  const paper = ctx.createLinearGradient(0, 0, size, size);
  paper.addColorStop(0, "#f3ecdf");
  paper.addColorStop(1, "#d9d0c2");
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, size, size);

  const margin = size * 0.07;
  ctx.fillStyle = c;
  ctx.fillRect(margin, margin, size - margin * 2, size - margin * 2);

  ctx.save();
  ctx.beginPath();
  ctx.rect(margin, margin, size - margin * 2, size - margin * 2);
  ctx.clip();

  const layout = seed % 3;
  if (layout === 0) {
    const g = ctx.createLinearGradient(0, margin, 0, size - margin);
    g.addColorStop(0, b);
    g.addColorStop(0.55, c);
    g.addColorStop(1, a);
    ctx.fillStyle = g;
    ctx.fillRect(margin, margin, size, size);
    ctx.fillStyle = a;
    ctx.beginPath();
    ctx.arc(size * 0.68, size * 0.38, size * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = b;
    ctx.fillRect(margin, size * 0.62, size * 0.72, size * 0.08);
  } else if (layout === 1) {
    ctx.fillStyle = b;
    ctx.fillRect(margin, margin, size, size);
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(margin, size * 0.78);
    ctx.lineTo(size * 0.72, margin);
    ctx.lineTo(size - margin, margin);
    ctx.lineTo(size - margin, size * 0.42);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = a;
    ctx.lineWidth = size * 0.012;
    for (let i = 0; i < 7; i += 1) {
      const y = size * (0.28 + i * 0.07);
      ctx.beginPath();
      ctx.moveTo(margin + size * 0.08, y);
      ctx.lineTo(size * 0.48, y);
      ctx.stroke();
    }
  } else {
    const g = ctx.createRadialGradient(size * 0.35, size * 0.4, size * 0.05, size * 0.4, size * 0.45, size * 0.62);
    g.addColorStop(0, a);
    g.addColorStop(0.45, b);
    g.addColorStop(1, c);
    ctx.fillStyle = g;
    ctx.fillRect(margin, margin, size, size);
    ctx.strokeStyle = "rgba(255,246,232,0.75)";
    ctx.lineWidth = size * 0.008;
    ctx.strokeRect(size * 0.16, size * 0.16, size * 0.68, size * 0.68);
    ctx.beginPath();
    ctx.arc(size * 0.5, size * 0.46, size * 0.16, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.fillStyle = "rgba(255, 246, 232, 0.92)";
  ctx.font = `600 ${Math.round(size * 0.078)}px Fraunces, Palatino, serif`;
  const title = product.title;
  const titleWidth = ctx.measureText(title).width;
  const titleSize = titleWidth > size * 0.78 ? size * 0.062 : size * 0.078;
  ctx.font = `600 ${Math.round(titleSize)}px Fraunces, Palatino, serif`;
  ctx.fillText(title, size * 0.12, size * 0.8);

  ctx.fillStyle = "rgba(255, 246, 232, 0.78)";
  ctx.font = `500 ${Math.round(size * 0.032)}px Outfit, sans-serif`;
  ctx.fillText(product.artist.toUpperCase(), size * 0.12, size * 0.86);
  ctx.fillText(product.catalogNumber, size * 0.12, size * 0.91);

  ctx.save();
  ctx.translate(size * 0.78, size * 0.2);
  ctx.rotate(-0.18);
  ctx.strokeStyle = "rgba(176, 64, 48, 0.9)";
  ctx.lineWidth = size * 0.006;
  ctx.strokeRect(-size * 0.16, -size * 0.045, size * 0.32, size * 0.09);
  ctx.fillStyle = "rgba(176, 64, 48, 0.92)";
  ctx.font = `600 ${Math.round(size * 0.034)}px Outfit, sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText("EXAMPLE", 0, size * 0.012);
  ctx.restore();
  ctx.restore();

  const wear = ctx.getImageData(0, 0, size, size);
  let n = seed + 19;
  const data = wear.data;
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const p = (y * size + x) * 4;
      n = (Math.imul(n, 1664525) + 1013904223) >>> 0;
      const grain = ((n & 255) / 255 - 0.5) * 14;
      const edge = Math.min(x, y, size - 1 - x, size - 1 - y) / (size * 0.08);
      const scuff = edge < 1 ? (1 - edge) * 28 : 0;
      const nick = hash(x * 0.17 + y * 0.03 + seed) > 0.992 ? 22 : 0;
      data[p] = clamp(data[p] + grain - scuff + nick);
      data[p + 1] = clamp(data[p + 1] + grain * 0.95 - scuff + nick);
      data[p + 2] = clamp(data[p + 2] + grain * 0.9 - scuff * 0.8 + nick);
    }
  }
  ctx.putImageData(wear, 0, 0);

  const sheen = ctx.createLinearGradient(0, 0, size, size * 0.4);
  sheen.addColorStop(0, "rgba(255,255,255,0.16)");
  sheen.addColorStop(0.35, "rgba(255,255,255,0)");
  sheen.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, size, size);

  const url = canvas.toDataURL("image/jpeg", 0.9);
  cache.set(key, url);
  return url;
}
