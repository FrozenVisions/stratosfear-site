const TAU = Math.PI * 2;

type Star = { x: number; y: number; r: number; a: number; tw: number };
type Body = { x: number; y: number; kind: "planet" | "atom"; hue: number; size: number; spin: number };

function pathPoint(t: number): { x: number; y: number } {
  return {
    x: Math.sin(t) * 460 + Math.sin(t * 2.15 + 0.4) * 150,
    y: Math.sin(t * 0.82 + 0.7) * 280 + Math.cos(t * 1.55) * 110,
  };
}

function makeBodies(): Body[] {
  const bodies: Body[] = [];
  for (let i = 0; i < 4; i += 1) {
    const t = (i / 4) * TAU + 0.35;
    const p = pathPoint(t);
    const n = pathPoint(t + 0.2);
    const dx = n.x - p.x;
    const dy = n.y - p.y;
    const len = Math.hypot(dx, dy) || 1;
    const side = i % 2 === 0 ? 1 : -1;
    bodies.push({
      x: p.x + (-dy / len) * side * 190,
      y: p.y + (dx / len) * side * 190,
      kind: "planet",
      hue: [28, 190, 265, 330][i] ?? 28,
      size: 34 + (i % 3) * 10,
      spin: 0.15 + i * 0.07,
    });
  }
  for (let i = 0; i < 3; i += 1) {
    const t = (i / 3) * TAU + 1.1;
    const p = pathPoint(t);
    const n = pathPoint(t + 0.2);
    const dx = n.x - p.x;
    const dy = n.y - p.y;
    const len = Math.hypot(dx, dy) || 1;
    const side = i % 2 === 0 ? -1 : 1;
    bodies.push({
      x: p.x + (-dy / len) * side * 150,
      y: p.y + (dx / len) * side * 150,
      kind: "atom",
      hue: [168, 200, 280][i] ?? 168,
      size: 28 + i * 6,
      spin: 0.6 + i * 0.2,
    });
  }
  return bodies;
}

function makeStars(): Star[] {
  const stars: Star[] = [];
  for (let i = 0; i < 110; i += 1) {
    stars.push({
      x: Math.random() * 2400 - 1200,
      y: Math.random() * 1600 - 800,
      r: Math.random() * 1.3 + 0.3,
      a: 0.25 + Math.random() * 0.6,
      tw: Math.random() * TAU,
    });
  }
  return stars;
}

export function startSpace(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const stars = makeStars();
  const bodies = makeBodies();
  const trail: { x: number; y: number }[] = [];
  let raf = 0;
  let alive = true;
  let t = 0.8;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resize() {
    const narrow = Math.min(window.innerWidth, window.innerHeight) < 800;
    const dpr = Math.min(window.devicePixelRatio || 1, narrow ? 1.25 : 1.5);
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawShip(heading: number, bank: number) {
    const c = ctx!;
    c.save();
    c.rotate(heading + bank * 0.65);
    c.fillStyle = "rgba(255, 150, 40, 0.55)";
    c.beginPath();
    c.ellipse(-18, 0, 10, 4.5, 0, 0, TAU);
    c.fill();
    c.fillStyle = "rgba(255, 90, 20, 0.35)";
    c.beginPath();
    c.ellipse(-24, 0, 7, 3, 0, 0, TAU);
    c.fill();
    c.fillStyle = "rgba(214, 222, 230, 0.82)";
    c.beginPath();
    c.ellipse(0, 0, 16, 8, 0, 0, TAU);
    c.fill();
    c.fillStyle = "rgba(214, 64, 36, 0.9)";
    c.beginPath();
    c.moveTo(12, -5);
    c.lineTo(28, 0);
    c.lineTo(12, 5);
    c.closePath();
    c.fill();
    c.fillStyle = "rgba(232, 112, 42, 0.9)";
    c.beginPath();
    c.moveTo(-6, -7);
    c.lineTo(-16, -16);
    c.lineTo(2, -6);
    c.fill();
    c.beginPath();
    c.moveTo(-6, 7);
    c.lineTo(-16, 16);
    c.lineTo(2, 6);
    c.fill();
    c.beginPath();
    c.moveTo(-4, 0);
    c.lineTo(-14, 0);
    c.lineTo(-2, 7);
    c.fill();
    c.fillStyle = "rgba(120, 210, 230, 0.9)";
    c.beginPath();
    c.arc(6, -1, 2.4, 0, TAU);
    c.fill();
    c.restore();
  }

  function frame(now: number) {
    if (!alive) return;
    const c = ctx!;
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (!reduced) t = now * 0.00018;
    const here = pathPoint(t);
    const next = pathPoint(t + 0.05);
    const after = pathPoint(t + 0.14);
    const heading = Math.atan2(next.y - here.y, next.x - here.x);
    const heading2 = Math.atan2(after.y - next.y, after.x - next.x);
    let turn = heading2 - heading;
    if (turn > Math.PI) turn -= TAU;
    if (turn < -Math.PI) turn += TAU;
    const bank = Math.max(-0.7, Math.min(0.7, turn * 4));
    const camX = here.x - w * 0.5;
    const camY = here.y - h * 0.62;

    c.clearRect(0, 0, w, h);
    for (const star of stars) {
      const sx = star.x - camX * 0.25;
      const sy = star.y - camY * 0.25;
      const x = ((sx % w) + w) % w;
      const y = ((sy % h) + h) % h;
      c.globalAlpha = star.a * (0.65 + 0.35 * Math.sin(now * 0.001 + star.tw));
      c.fillStyle = "#efe6d6";
      c.beginPath();
      c.arc(x, y, star.r, 0, TAU);
      c.fill();
    }
    c.globalAlpha = 1;

    for (const body of bodies) {
      const x = body.x - camX;
      const y = body.y - camY;
      if (x < -80 || y < -80 || x > w + 80 || y > h + 80) continue;
      c.save();
      c.translate(x, y);
      if (body.kind === "planet") {
        const g = c.createRadialGradient(-body.size * 0.3, -body.size * 0.3, 4, 0, 0, body.size);
        g.addColorStop(0, `hsla(${body.hue}, 45%, 72%, 0.7)`);
        g.addColorStop(1, `hsla(${body.hue}, 40%, 28%, 0.55)`);
        c.fillStyle = g;
        c.beginPath();
        c.arc(0, 0, body.size, 0, TAU);
        c.fill();
        c.save();
        c.beginPath();
        c.arc(0, 0, body.size, 0, TAU);
        c.clip();
        c.rotate((reduced ? 0.4 : now * 0.0001) * body.spin);
        c.fillStyle = "rgba(255,255,255,0.16)";
        for (let s = -2; s <= 2; s += 1) c.fillRect(-body.size, s * body.size * 0.38, body.size * 2, 3);
        c.restore();
      } else {
        c.strokeStyle = `hsla(${body.hue}, 55%, 70%, 0.45)`;
        c.lineWidth = 1.2;
        for (let ring = 0; ring < 2; ring += 1) {
          c.beginPath();
          c.ellipse(0, 0, body.size, body.size * 0.42, ring * 0.8, 0, TAU);
          c.stroke();
          const ang = (reduced ? 0.6 : now * 0.001) * body.spin + ring;
          c.fillStyle = `hsla(${body.hue}, 70%, 76%, 0.8)`;
          c.beginPath();
          c.arc(Math.cos(ang) * body.size, Math.sin(ang) * body.size * 0.42, 2.2, 0, TAU);
          c.fill();
        }
        c.fillStyle = "rgba(200, 230, 240, 0.75)";
        c.beginPath();
        c.arc(0, 0, 3.2, 0, TAU);
        c.fill();
      }
      c.restore();
    }

    if (!reduced) {
      trail.unshift({ x: here.x, y: here.y });
      if (trail.length > 18) trail.pop();
    }
    for (let i = trail.length - 1; i >= 0; i -= 1) {
      const bit = trail[i];
      if (!bit) continue;
      c.globalAlpha = (1 - i / trail.length) * 0.35;
      c.fillStyle = "#ff8a3a";
      c.beginPath();
      c.arc(bit.x - camX, bit.y - camY, 2.2, 0, TAU);
      c.fill();
    }
    c.globalAlpha = 0.9;
    c.save();
    c.translate(here.x - camX, here.y - camY);
    drawShip(heading, bank);
    c.restore();
    c.globalAlpha = 1;

    if (!reduced && !document.hidden) raf = requestAnimationFrame(frame);
  }

  function onResize() {
    resize();
    if (reduced || document.hidden) frame(performance.now());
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
