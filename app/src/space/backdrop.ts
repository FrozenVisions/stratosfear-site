const TAU = Math.PI * 2;

type Star = { x: number; y: number; r: number; a: number; tw: number };
type Body = { u: number; v: number; kind: "planet" | "atom"; hue: number; size: number; spin: number; phase: number };

function makeStars(): Star[] {
  const stars: Star[] = [];
  for (let i = 0; i < 120; i += 1) {
    stars.push({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.35,
      a: 0.35 + Math.random() * 0.65,
      tw: Math.random() * TAU,
    });
  }
  return stars;
}

function makeBodies(): Body[] {
  return [
    { u: 0.18, v: 0.22, kind: "planet", hue: 28, size: 46, spin: 0.2, phase: 0.2 },
    { u: 0.78, v: 0.3, kind: "planet", hue: 200, size: 38, spin: 0.15, phase: 1.1 },
    { u: 0.22, v: 0.72, kind: "planet", hue: 265, size: 34, spin: 0.25, phase: 2 },
    { u: 0.84, v: 0.78, kind: "atom", hue: 168, size: 32, spin: 0.9, phase: 0.4 },
    { u: 0.5, v: 0.16, kind: "atom", hue: 280, size: 28, spin: 0.7, phase: 1.6 },
    { u: 0.62, v: 0.84, kind: "atom", hue: 190, size: 26, spin: 1.1, phase: 2.4 },
  ];
}

function flightPoint(t: number, w: number, h: number, narrow: boolean): { x: number; y: number } {
  if (narrow) {
    return {
      x: w * (0.5 + Math.sin(t) * 0.34),
      y: h * (0.56 + Math.sin(t * 2) * 0.05),
    };
  }
  return {
    x: w * (0.5 + Math.sin(t) * 0.36),
    y: h * (0.3 + Math.sin(t * 2) * 0.12),
  };
}

export function startSpace(sky: HTMLCanvasElement, craft: HTMLCanvasElement): () => void {
  const skyCtx = sky.getContext("2d");
  const craftCtx = craft.getContext("2d");
  if (!skyCtx || !craftCtx) return () => {};
  const stars = makeStars();
  const bodies = makeBodies();
  const trail: { x: number; y: number }[] = [];
  let raf = 0;
  let alive = true;
  let t = 0.4;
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

  function drawShip(c: CanvasRenderingContext2D, heading: number, bank: number, scale: number, flicker: number) {
    c.save();
    c.rotate(heading + bank);
    c.scale(scale, scale);
    c.fillStyle = `rgba(255, ${120 + flicker * 40}, 30, 0.95)`;
    c.beginPath();
    c.moveTo(-22, 0);
    c.lineTo(-40 - flicker * 10, -6);
    c.lineTo(-36, 0);
    c.lineTo(-40 - flicker * 8, 6);
    c.closePath();
    c.fill();
    c.fillStyle = "rgba(255, 186, 70, 0.95)";
    c.beginPath();
    c.moveTo(-16, 0);
    c.lineTo(-28, -3.5);
    c.lineTo(-28, 3.5);
    c.closePath();
    c.fill();
    c.fillStyle = "#e7eef4";
    c.beginPath();
    c.ellipse(0, 0, 18, 9, 0, 0, TAU);
    c.fill();
    c.strokeStyle = "rgba(120, 140, 160, 0.7)";
    c.lineWidth = 1;
    c.stroke();
    c.fillStyle = "#e23b22";
    c.beginPath();
    c.moveTo(14, -6);
    c.lineTo(34, 0);
    c.lineTo(14, 6);
    c.closePath();
    c.fill();
    c.fillStyle = "#f07a32";
    c.beginPath();
    c.moveTo(-2, -8);
    c.lineTo(-18, -20);
    c.lineTo(6, -7);
    c.fill();
    c.beginPath();
    c.moveTo(-2, 8);
    c.lineTo(-18, 20);
    c.lineTo(6, 7);
    c.fill();
    c.beginPath();
    c.moveTo(-8, -2);
    c.lineTo(-20, 0);
    c.lineTo(-6, 8);
    c.fill();
    c.fillStyle = "#7fd4ea";
    c.beginPath();
    c.arc(8, -1.5, 2.8, 0, TAU);
    c.fill();
    c.restore();
  }

  function frame(now: number) {
    if (!alive) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const narrow = Math.min(w, h) < 800;
    if (!reduced) t = (now * 0.00042) % TAU;
    const here = flightPoint(t, w, h, narrow);
    const next = flightPoint(t + 0.08, w, h, narrow);
    const later = flightPoint(t + 0.2, w, h, narrow);
    const heading = Math.atan2(next.y - here.y, next.x - here.x);
    const heading2 = Math.atan2(later.y - next.y, later.x - next.x);
    let turn = heading2 - heading;
    if (turn > Math.PI) turn -= TAU;
    if (turn < -Math.PI) turn += TAU;
    const bank = Math.max(-0.55, Math.min(0.55, turn * 2.4));
    const skyC = skyCtx!;
    const shipC = craftCtx!;
    skyC.clearRect(0, 0, w, h);
    shipC.clearRect(0, 0, w, h);

    for (const star of stars) {
      skyC.globalAlpha = star.a * (0.7 + 0.3 * Math.sin(now * 0.0015 + star.tw));
      skyC.fillStyle = "#f4efe4";
      skyC.beginPath();
      skyC.arc(star.x * w, star.y * h, star.r, 0, TAU);
      skyC.fill();
    }
    skyC.globalAlpha = 1;

    const bodyScale = narrow ? 0.62 : 1;
    for (const body of bodies) {
      let x = body.u * w;
      let y = body.v * h;
      if (narrow) y = h * 0.52 + body.v * h * 0.4;
      const size = body.size * bodyScale;
      skyC.save();
      skyC.translate(x, y);
      if (body.kind === "planet") {
        const g = skyC.createRadialGradient(-size * 0.3, -size * 0.35, 2, 0, 0, size);
        g.addColorStop(0, `hsla(${body.hue}, 62%, 78%, 0.95)`);
        g.addColorStop(1, `hsla(${body.hue}, 48%, 36%, 0.9)`);
        skyC.fillStyle = g;
        skyC.beginPath();
        skyC.arc(0, 0, size, 0, TAU);
        skyC.fill();
        skyC.save();
        skyC.beginPath();
        skyC.arc(0, 0, size, 0, TAU);
        skyC.clip();
        skyC.rotate((reduced ? body.phase : now * 0.00012) * body.spin);
        skyC.fillStyle = "rgba(255,255,255,0.28)";
        for (let s = -3; s <= 3; s += 1) skyC.fillRect(-size, s * size * 0.32, size * 2, 3);
        skyC.restore();
      } else {
        skyC.strokeStyle = `hsla(${body.hue}, 70%, 74%, 0.9)`;
        skyC.lineWidth = 1.4;
        for (let ring = 0; ring < 2; ring += 1) {
          skyC.beginPath();
          skyC.ellipse(0, 0, size, size * 0.45, ring * 0.9 + body.phase, 0, TAU);
          skyC.stroke();
          const ang = (reduced ? body.phase : now * 0.0012 * body.spin) + ring * 2;
          skyC.fillStyle = `hsla(${body.hue}, 80%, 78%, 1)`;
          skyC.beginPath();
          skyC.arc(Math.cos(ang) * size, Math.sin(ang) * size * 0.45, 2.6, 0, TAU);
          skyC.fill();
        }
        skyC.fillStyle = "rgba(230, 246, 255, 0.95)";
        skyC.beginPath();
        skyC.arc(0, 0, 3.4, 0, TAU);
        skyC.fill();
      }
      skyC.restore();
    }

    if (!reduced) {
      trail.unshift({ x: here.x, y: here.y });
      if (trail.length > 22) trail.pop();
    } else if (trail.length === 0) {
      trail.push({ x: here.x, y: here.y });
    }
    for (let i = trail.length - 1; i >= 0; i -= 1) {
      const bit = trail[i];
      if (!bit) continue;
      shipC.globalAlpha = (1 - i / trail.length) * 0.8;
      shipC.fillStyle = i % 2 === 0 ? "#ffb15a" : "#ff6a22";
      shipC.beginPath();
      shipC.arc(bit.x, bit.y, narrow ? 3.2 : 4.2, 0, TAU);
      shipC.fill();
    }
    shipC.globalAlpha = 1;
    shipC.save();
    shipC.translate(here.x, here.y);
    const flicker = 0.65 + 0.35 * Math.sin(now * 0.02);
    drawShip(shipC, heading, bank, narrow ? 0.72 : 1.02, flicker);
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
