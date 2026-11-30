const TAU = Math.PI * 2;
const RES = 3;

type Star = { x: number; y: number; r: number; a: number; depth: number; tw: number };
type Tint = "cream" | "teal" | "violet";
type Body = {
  u: number;
  v: number;
  kind: "planet" | "atom";
  tint: Tint;
  size: number;
  spin: number;
  phase: number;
  depth: number;
  rings: boolean;
};

const INK = {
  cream: ["#f4ead8", "#cbbba0", "#6e6254", "rgba(214, 196, 168, 0.28)"],
  teal: ["#d5e6e2", "#6f8f8c", "#1c3334", "rgba(90, 150, 148, 0.26)"],
  violet: ["#e4d7ea", "#7d6a86", "#24182c", "rgba(120, 90, 140, 0.24)"],
} as const;

function makeStars(): Star[] {
  const stars: Star[] = [];
  for (let i = 0; i < 110; i += 1) {
    const depth = i % 5 === 0 ? 1 : i % 2 === 0 ? 0.55 : 0.28;
    stars.push({
      x: Math.random(),
      y: Math.random(),
      r: depth > 0.8 ? 1.15 : 0.45 + Math.random() * 0.7,
      a: 0.28 + depth * 0.45,
      depth,
      tw: Math.random() * TAU,
    });
  }
  return stars;
}

function makeBodies(): Body[] {
  return [
    { u: 0.16, v: 0.2, kind: "planet", tint: "cream", size: 40, spin: 0.15, phase: 0.4, depth: 0.7, rings: true },
    { u: 0.82, v: 0.28, kind: "planet", tint: "teal", size: 30, spin: 0.1, phase: 1.2, depth: 0.45, rings: false },
    { u: 0.24, v: 0.74, kind: "planet", tint: "violet", size: 26, spin: 0.12, phase: 2.1, depth: 0.85, rings: false },
    { u: 0.78, v: 0.72, kind: "atom", tint: "teal", size: 22, spin: 0.55, phase: 0.6, depth: 0.4, rings: false },
    { u: 0.48, v: 0.14, kind: "atom", tint: "violet", size: 18, spin: 0.4, phase: 1.8, depth: 0.3, rings: false },
    { u: 0.62, v: 0.86, kind: "atom", tint: "cream", size: 16, spin: 0.7, phase: 2.6, depth: 0.55, rings: false },
  ];
}

function catmull(t: number, pts: [number, number][]): { x: number; y: number } {
  const n = pts.length;
  const scaled = ((t % TAU) / TAU) * n;
  const i = Math.floor(scaled) % n;
  const u = scaled - Math.floor(scaled);
  const at = (k: number) => pts[(i + k + n) % n]!;
  const p0 = at(-1);
  const p1 = at(0);
  const p2 = at(1);
  const p3 = at(2);
  const uu = u * u;
  const uuu = uu * u;
  const axis = (k: 0 | 1) =>
    0.5 *
    (2 * p1[k] +
      (-p0[k] + p2[k]) * u +
      (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * uu +
      (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * uuu);
  return { x: axis(0), y: axis(1) };
}

function flightPoint(t: number, w: number, h: number, narrow: boolean): { x: number; y: number } {
  if (narrow) {
    const left = 42;
    const right = w - 42;
    const low = Math.min(h - 42, h * 0.78);
    const mid = h * 0.5;
    const lane = h * 0.38;
    const high = Math.max(78, Math.min(124, h * 0.15));
    const p = catmull(t, [
      [left, low],
      [w * 0.38, Math.min(h - 40, low + 28)],
      [w * 0.62, Math.min(h - 40, low + 18)],
      [right, low],
      [right, mid],
      [right, lane],
      [left, lane],
      [left, high],
      [left + 8, high],
      [w * 0.55, high - 6],
      [right, lane + 10],
      [right, mid],
    ]);
    return {
      x: Math.min(w - 30, Math.max(30, p.x)),
      y: Math.min(h - 30, Math.max(30, p.y)),
    };
  }
  return {
    x: w * (0.5 + Math.sin(t) * 0.36),
    y: h * (0.3 + Math.sin(t * 2) * 0.12),
  };
}

function canvas2d(width: number, height: number): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.ceil(width));
  canvas.height = Math.max(1, Math.ceil(height));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  return { canvas, ctx };
}

function makeBlob(color: string): HTMLCanvasElement {
  const { canvas, ctx } = canvas2d(160, 160);
  const g = ctx.createRadialGradient(80, 80, 6, 80, 80, 78);
  g.addColorStop(0, color);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 160, 160);
  return canvas;
}

function makePlanet(size: number, tint: Tint, rings: boolean): HTMLCanvasElement {
  const [hi, mid, lo, air] = INK[tint];
  const pad = Math.ceil(size * 0.85);
  const dim = (size + pad) * 2;
  const { canvas, ctx } = canvas2d(dim, dim);
  const c = dim / 2;
  const airG = ctx.createRadialGradient(c, c, size * 0.72, c, c, size + pad * 0.85);
  airG.addColorStop(0, air);
  airG.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = airG;
  ctx.beginPath();
  ctx.arc(c, c, size + pad * 0.85, 0, TAU);
  ctx.fill();
  if (rings) {
    ctx.save();
    ctx.translate(c, c);
    ctx.rotate(-0.35);
    ctx.strokeStyle = "rgba(232, 220, 196, 0.55)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 1.55, size * 0.42, 0, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = "rgba(232, 220, 196, 0.28)";
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 1.85, size * 0.52, 0, 0, TAU);
    ctx.stroke();
    ctx.restore();
  }
  const body = ctx.createRadialGradient(c - size * 0.32, c - size * 0.36, size * 0.08, c, c, size);
  body.addColorStop(0, hi);
  body.addColorStop(0.55, mid);
  body.addColorStop(1, lo);
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(c, c, size, 0, TAU);
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.arc(c, c, size, 0, TAU);
  ctx.clip();
  ctx.fillStyle = "rgba(8, 10, 16, 0.28)";
  ctx.beginPath();
  ctx.arc(c + size * 0.55, c + size * 0.1, size * 0.95, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = "rgba(244, 234, 216, 0.16)";
  ctx.lineWidth = 0.8;
  for (let band = -1; band <= 1; band += 1) {
    ctx.beginPath();
    ctx.ellipse(c, c + band * size * 0.28, size * 0.92, size * 0.16, 0, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();
  return canvas;
}

function makeCraft(): { canvas: HTMLCanvasElement; left: number; half: number } {
  const left = 32;
  const right = 36;
  const half = 18;
  const { canvas, ctx } = canvas2d((left + right) * RES, half * 2 * RES);
  const X = (x: number) => (x + left) * RES;
  const Y = (y: number) => (y + half) * RES;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  const wing = (sign: number) => {
    ctx.beginPath();
    ctx.moveTo(X(-2), Y(sign * 1.7));
    ctx.quadraticCurveTo(X(-8), Y(sign * 4.6), X(-11), Y(sign * 5.4));
    ctx.quadraticCurveTo(X(-12.5), Y(sign * 2.8), X(-16), Y(sign * 1.5));
    ctx.closePath();
  };
  const metal = ctx.createLinearGradient(0, Y(-8), 0, Y(8));
  metal.addColorStop(0, "#f6efe2");
  metal.addColorStop(0.5, "#b7a790");
  metal.addColorStop(1, "#4a4338");
  ctx.fillStyle = metal;
  wing(-1);
  ctx.fill();
  wing(1);
  ctx.fill();
  ctx.strokeStyle = "rgba(244, 234, 216, 0.9)";
  ctx.lineWidth = 2;
  wing(-1);
  ctx.stroke();
  wing(1);
  ctx.stroke();

  const hullPath = () => {
    ctx.beginPath();
    ctx.moveTo(X(26), Y(0));
    ctx.bezierCurveTo(X(16), Y(-1.15), X(6), Y(-1.85), X(-2), Y(-1.9));
    ctx.lineTo(X(-18), Y(-1.35));
    ctx.quadraticCurveTo(X(-22.4), Y(-0.7), X(-22.4), Y(0));
    ctx.quadraticCurveTo(X(-22.4), Y(0.7), X(-18), Y(1.35));
    ctx.lineTo(X(-2), Y(1.9));
    ctx.bezierCurveTo(X(6), Y(1.85), X(16), Y(1.15), X(26), Y(0));
    ctx.closePath();
  };
  hullPath();
  const hull = ctx.createLinearGradient(0, Y(-2.4), 0, Y(2.4));
  hull.addColorStop(0, "#f8f3e8");
  hull.addColorStop(0.38, "#e2d3bc");
  hull.addColorStop(0.72, "#8f816e");
  hull.addColorStop(1, "#2e2924");
  ctx.fillStyle = hull;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = "rgba(255, 250, 242, 0.95)";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(X(18), Y(-0.55));
  ctx.bezierCurveTo(X(8), Y(-1.7), X(0), Y(-2.05), X(-14), Y(-1.45));
  ctx.stroke();
  ctx.strokeStyle = "rgba(48, 40, 32, 0.55)";
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(X(6), Y(0.15));
  ctx.lineTo(X(-13), Y(0.15));
  ctx.moveTo(X(-4), Y(-2));
  ctx.lineTo(X(-4), Y(2));
  ctx.stroke();
  ctx.restore();
  hullPath();
  ctx.strokeStyle = "rgba(244, 234, 216, 0.95)";
  ctx.lineWidth = 2.2;
  ctx.stroke();

  ctx.fillStyle = "#16202a";
  ctx.beginPath();
  ctx.ellipse(X(7.5), Y(-0.25), 2.3 * RES, 1.15 * RES, 0, 0, TAU);
  ctx.fill();
  ctx.strokeStyle = "rgba(198, 228, 224, 0.85)";
  ctx.lineWidth = 1.4;
  ctx.stroke();
  return { canvas, left, half };
}

export function startSpace(sky: HTMLCanvasElement, craft: HTMLCanvasElement): () => void {
  const skyCtx = sky.getContext("2d");
  const craftCtx = craft.getContext("2d");
  if (!skyCtx || !craftCtx) return () => {};
  const stars = makeStars();
  const bodies = makeBodies();
  const planets = new Map<Body, HTMLCanvasElement>();
  for (const body of bodies) {
    if (body.kind === "planet") planets.set(body, makePlanet(body.size, body.tint, body.rings));
  }
  const dust = makeBlob("rgba(92, 62, 120, 0.45)");
  const mist = makeBlob("rgba(42, 110, 112, 0.4)");
  const ship = makeCraft();
  const trail: { x: number; y: number }[] = [];
  let raf = 0;
  let alive = true;
  let t = 0.6;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resize() {
    const narrow = Math.min(window.innerWidth, window.innerHeight) < 800;
    const dpr = Math.min(window.devicePixelRatio || 1, narrow ? 1.25 : 1.5);
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    for (const canvas of [sky, craft]) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }
    skyCtx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    craftCtx!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function frame(now: number) {
    if (!alive) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const narrow = Math.min(w, h) < 800;
    if (!reduced) t = (now * (narrow ? 0.00036 : 0.00042)) % TAU;
    const here = flightPoint(t, w, h, narrow);
    const next = flightPoint(t + 0.12, w, h, narrow);
    const later = flightPoint(t + 0.28, w, h, narrow);
    const heading = Math.atan2(next.y - here.y, next.x - here.x);
    const heading2 = Math.atan2(later.y - next.y, later.x - next.x);
    let turn = heading2 - heading;
    if (turn > Math.PI) turn -= TAU;
    if (turn < -Math.PI) turn += TAU;
    const bank = Math.max(-0.28, Math.min(0.28, turn * 1.4));
    const skyC = skyCtx!;
    const shipC = craftCtx!;
    skyC.clearRect(0, 0, w, h);
    shipC.clearRect(0, 0, w, h);
    const drift = reduced ? 0 : Math.sin(now * 0.00007);

    skyC.globalAlpha = 0.9;
    skyC.drawImage(dust, w * 0.02 + drift * 18, h * 0.08, w * 0.55, h * 0.42);
    skyC.drawImage(mist, w * 0.48 - drift * 14, h * 0.46, w * 0.5, h * 0.4);
    skyC.globalAlpha = 1;

    for (const star of stars) {
      const shift = drift * 22 * star.depth;
      skyC.globalAlpha = star.a * (reduced ? 1 : 0.75 + 0.25 * Math.sin(now * 0.0014 + star.tw));
      skyC.fillStyle = star.depth > 0.8 ? "#f4efe4" : "#d9d0c2";
      skyC.beginPath();
      skyC.arc(star.x * w + shift, star.y * h, star.r, 0, TAU);
      skyC.fill();
      if (star.depth > 0.8) {
        skyC.globalAlpha *= 0.7;
        skyC.fillRect(star.x * w + shift - star.r * 2.4, star.y * h - 0.4, star.r * 4.8, 0.8);
        skyC.fillRect(star.x * w + shift - 0.4, star.y * h - star.r * 2.4, 0.8, star.r * 4.8);
      }
    }
    skyC.globalAlpha = 1;

    const bodyScale = narrow ? 0.5 : 1;
    for (const body of bodies) {
      const shift = drift * 28 * body.depth;
      const x = body.u * w + shift;
      const y = body.v * h + drift * 8 * body.depth;
      const size = body.size * bodyScale;
      if (body.kind === "planet") {
        const sprite = planets.get(body);
        if (!sprite) continue;
        const dest = sprite.width * (size / body.size);
        skyC.drawImage(sprite, x - dest / 2, y - dest / 2, dest, dest);
      } else {
        skyC.save();
        skyC.translate(x, y);
        skyC.strokeStyle = body.tint === "teal" ? "rgba(168, 206, 200, 0.55)" : "rgba(232, 220, 196, 0.5)";
        skyC.lineWidth = 1;
        for (let ring = 0; ring < 2; ring += 1) {
          skyC.beginPath();
          skyC.ellipse(0, 0, size, size * 0.42, body.phase + ring * 0.8, 0, TAU);
          skyC.stroke();
          const ang = (reduced ? body.phase : now * 0.00045 * body.spin) + ring * 2.2;
          skyC.fillStyle = "rgba(244, 236, 220, 0.9)";
          skyC.beginPath();
          skyC.arc(Math.cos(ang) * size, Math.sin(ang) * size * 0.42, 1.7, 0, TAU);
          skyC.fill();
        }
        const core = skyC.createRadialGradient(0, 0, 1, 0, 0, 4.2);
        core.addColorStop(0, "#f7f1e6");
        core.addColorStop(1, "rgba(120, 140, 150, 0.2)");
        skyC.fillStyle = core;
        skyC.beginPath();
        skyC.arc(0, 0, 4.2, 0, TAU);
        skyC.fill();
        skyC.restore();
      }
    }

    if (!reduced) {
      const last = trail[0];
      if (!last || Math.hypot(here.x - last.x, here.y - last.y) > 7) {
        trail.unshift({ x: here.x, y: here.y });
        if (trail.length > 16) trail.pop();
      }
    } else if (trail.length === 0) {
      trail.push({ x: here.x, y: here.y });
    }
    shipC.lineCap = "round";
    for (let i = trail.length - 1; i > 0; i -= 1) {
      const bit = trail[i];
      const prev = trail[i - 1];
      if (!bit || !prev) continue;
      const fade = 1 - i / trail.length;
      shipC.globalAlpha = fade * 0.22;
      shipC.strokeStyle = "#b7ddd8";
      shipC.lineWidth = 5.5 * fade;
      shipC.beginPath();
      shipC.moveTo(prev.x, prev.y);
      shipC.lineTo(bit.x, bit.y);
      shipC.stroke();
      shipC.globalAlpha = fade * 0.75;
      shipC.strokeStyle = "#e7f4f1";
      shipC.lineWidth = 1.35 * fade;
      shipC.stroke();
    }
    shipC.globalAlpha = 1;
    const length = 26 - -22.4;
    const fit = (narrow ? 40 : 60) / length;
    const pulse = reduced ? 0.7 : 0.62 + 0.38 * Math.sin(now * 0.004);
    shipC.save();
    shipC.translate(here.x, here.y);
    shipC.rotate(heading + bank);
    shipC.scale(fit, fit);
    const glow = shipC.createRadialGradient(-22, 0, 0.4, -22, 0, 8 + pulse * 2);
    glow.addColorStop(0, `rgba(236, 248, 246, ${0.8 * pulse})`);
    glow.addColorStop(0.35, `rgba(150, 206, 204, ${0.28 * pulse})`);
    glow.addColorStop(1, "rgba(150, 206, 204, 0)");
    shipC.fillStyle = glow;
    shipC.beginPath();
    shipC.arc(-22, 0, 9 + pulse, 0, TAU);
    shipC.fill();
    shipC.drawImage(ship.canvas, -ship.left, -ship.half, ship.canvas.width / RES, ship.canvas.height / RES);
    shipC.restore();

    if (!reduced && !document.hidden) raf = requestAnimationFrame(frame);
  }

  function onResize() {
    resize();
    frame(performance.now());
  }
  function onVisibility() {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      return;
    }
    if (!reduced) raf = requestAnimationFrame(frame);
  }

  resize();
  frame(performance.now());
  window.addEventListener("resize", onResize);
  document.addEventListener("visibilitychange", onVisibility);
  return () => {
    alive = false;
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", onResize);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}
