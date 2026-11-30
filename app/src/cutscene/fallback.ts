/** Lightweight causeway, used when WebGL is missing. Original drawing, no game assets. */

const DURATION = 7;

function curve(z: number): number {
  return Math.sin(z * 0.09) * 90 + Math.sin(z * 0.03) * 40;
}

export function drawFlatFlight(
  ctx: CanvasRenderingContext2D,
  seconds: number,
  width: number,
  height: number,
): boolean {
  const t = Math.max(0, seconds);
  const cam = 10 + t * 28 + t * t * 1.4;
  ctx.fillStyle = "#0b0d14";
  ctx.fillRect(0, 0, width, height);

  const horizon = height * 0.42;
  const sky = ctx.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, "#121826");
  sky.addColorStop(0.45, "#0b0d14");
  sky.addColorStop(1, "#07080c");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = "rgba(232, 220, 200, 0.75)";
  for (let i = 0; i < 80; i += 1) {
    const x = ((i * 97) % width) + Math.sin(t + i) * 2;
    const y = ((i * 53) % height) * 0.7;
    ctx.globalAlpha = 0.25 + ((i * 17) % 10) / 18;
    ctx.fillRect(x, y, 1.2, 1.2);
  }
  ctx.globalAlpha = 1;

  const focal = Math.max(width, height) * 0.72;
  for (let i = 28; i >= 1; i -= 1) {
    const z = cam + i * 6.5;
    const dist = z - cam;
    const scale = focal / Math.max(dist, 0.8);
    const x = width / 2 + (curve(z) - curve(cam)) * (scale / 80);
    const y = horizon + scale * 0.55;
    const w = scale * 1.55;
    const h = scale * 0.42;
    ctx.fillStyle = i % 2 ? "#6d6256" : "#574e45";
    ctx.fillRect(x - w / 2, y, w, h * 0.35);
    ctx.fillStyle = "#3c342c";
    ctx.fillRect(x - w / 2, y + h * 0.18, w, h * 0.16);
    if (i % 3 === 0) {
      ctx.fillStyle = "#5a5148";
      ctx.fillRect(x - w * 0.62, y - h * 1.4, w * 0.08, h * 1.4);
      ctx.fillRect(x + w * 0.54, y - h * 1.1, w * 0.08, h * 1.1);
    }
  }

  const bank = Math.sin(t * 0.7) * 0.35;
  ctx.save();
  ctx.translate(width / 2, height * 0.62);
  ctx.rotate(bank);
  const grd = ctx.createLinearGradient(-80, 0, 80, 0);
  grd.addColorStop(0, "#8e97a6");
  grd.addColorStop(0.5, "#d5dbe6");
  grd.addColorStop(1, "#6e7684");
  ctx.fillStyle = grd;
  ctx.beginPath();
  ctx.moveTo(0, -36);
  ctx.lineTo(16, -6);
  ctx.lineTo(70, 8);
  ctx.lineTo(18, 14);
  ctx.lineTo(10, 28);
  ctx.lineTo(-10, 28);
  ctx.lineTo(-18, 14);
  ctx.lineTo(-70, 8);
  ctx.lineTo(-16, -6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#102028";
  ctx.beginPath();
  ctx.ellipse(0, -10, 10, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  const glow = ctx.createRadialGradient(0, 30, 2, 0, 30, 28);
  glow.addColorStop(0, "rgba(255,210,160,0.95)");
  glow.addColorStop(1, "rgba(255,140,60,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(-30, 16, 60, 40);
  ctx.restore();

  const vignette = ctx.createRadialGradient(width / 2, height / 2, width * 0.2, width / 2, height / 2, width * 0.7);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,0.55)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);
  return t >= DURATION;
}

export const FLAT_SECONDS = DURATION;
