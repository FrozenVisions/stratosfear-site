/* Causeway flight — a short autoplaying approach into the shop.
   Original geometry only. Not a full game. */
(() => {
  "use strict";

  const DURATION_MS = 6200;
  const SPEED = 24;

  function curveAt(z) {
    return Math.sin(z * 0.086) * 3.35 + Math.sin(z * 0.033 + 1.15) * 1.7;
  }

  function start(opts) {
    const root = opts.root;
    const canvas = opts.canvas;
    const onCatch = typeof opts.onCatch === "function" ? opts.onCatch : function () {};
    const onDone = typeof opts.onDone === "function" ? opts.onDone : function () {};
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !canvas) {
      onDone();
      return { stop: function () {} };
    }
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) {
      onDone();
      return { stop: function () {} };
    }

    let alive = true;
    let raf = 0;
    const t0 = performance.now();
    let last = t0;
    let camZ = 8;
    let lean = 0;
    let leanTarget = 0;
    let bank = 0;
    let caught = 0;
    let dt = 0.016;
    const keys = { left: false, right: false };
    let pointing = false;
    let pointerId = null;
    let originX = 0;
    let w = window.innerWidth || 390;
    let h = window.innerHeight || 844;
    let dpr = 1;

    const pickups = [];
    for (let i = 0; i < 16; i++) {
      const lanes = [0, -0.78, 0.78];
      pickups.push({
        z: 22 + i * 22,
        lane: lanes[i % 3],
        taken: false,
        hue: i % 2 ? "gold" : "teal",
      });
    }

    const stars = [];
    for (let i = 0; i < 64; i++) {
      stars.push({
        x: Math.random() * 2 - 1,
        y: Math.random() * 2 - 1,
        z: 6 + Math.random() * 80,
        s: 0.4 + Math.random() * 1.3,
      });
    }

    function resize() {
      const cssW = root.clientWidth || window.innerWidth || w;
      const cssH = root.clientHeight || window.innerHeight || h;
      dpr = Math.min(window.devicePixelRatio || 1, cssW < 700 ? 1.35 : 1.6);
      w = cssW;
      h = cssH;
      canvas.width = Math.max(1, Math.floor(cssW * dpr));
      canvas.height = Math.max(1, Math.floor(cssH * dpr));
      canvas.style.width = cssW + "px";
      canvas.style.height = cssH + "px";
    }

    function project(dist, x) {
      const focal = Math.max(w, h) * 0.62;
      const scale = focal / Math.max(dist, 0.85);
      const camX = curveAt(camZ);
      return {
        x: w * 0.5 + (x - camX) * scale,
        y: h * 0.42 + scale * 0.78,
        s: scale,
      };
    }

    function applyKeys() {
      if (pointing) return;
      if (keys.left && !keys.right) leanTarget = -1;
      else if (keys.right && !keys.left) leanTarget = 1;
      else leanTarget = 0;
    }

    function onKeyDown(e) {
      if (!alive) return;
      if (e.key === "ArrowLeft") {
        keys.left = true;
        applyKeys();
        e.preventDefault();
      } else if (e.key === "ArrowRight") {
        keys.right = true;
        applyKeys();
        e.preventDefault();
      } else if (e.key === "Escape") {
        e.preventDefault();
        finish();
      }
    }

    function onKeyUp(e) {
      if (e.key === "ArrowLeft") keys.left = false;
      if (e.key === "ArrowRight") keys.right = false;
      applyKeys();
    }

    function onPointerDown(e) {
      if (!alive) return;
      if (e.target && e.target.closest && e.target.closest("button, a, input, textarea")) return;
      pointing = true;
      pointerId = e.pointerId;
      originX = e.clientX;
      try { root.setPointerCapture(e.pointerId); } catch (_) {}
    }

    function onPointerMove(e) {
      if (!pointing || e.pointerId !== pointerId) return;
      leanTarget = Math.max(-1, Math.min(1, (e.clientX - originX) / 110));
    }

    function onPointerUp(e) {
      if (!pointing || (e.pointerId != null && e.pointerId !== pointerId)) return;
      pointing = false;
      pointerId = null;
      applyKeys();
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    root.addEventListener("pointerdown", onPointerDown);
    root.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerup", onPointerUp);
    root.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("resize", resize);

    function cleanup() {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      root.removeEventListener("pointerdown", onPointerDown);
      root.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerup", onPointerUp);
      root.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("resize", resize);
    }

    function finish() {
      if (!alive) return;
      alive = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      cleanup();
      onDone();
    }

    function stepStars() {
      for (const star of stars) {
        star.z -= SPEED * dt * 0.72;
        if (star.z < 1.5) {
          star.z = 70 + Math.random() * 24;
          star.x = Math.random() * 2 - 1;
          star.y = Math.random() * 2 - 1;
        }
      }
    }

    function drawShip(x, y, roll) {
      const s = Math.max(0.85, Math.min(w, h) / 780);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(roll);
      ctx.fillStyle = "rgba(78, 205, 196, 0.16)";
      ctx.beginPath();
      ctx.ellipse(0, 18 * s, 46 * s, 16 * s, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(0, -34 * s);
      ctx.lineTo(-40 * s, 18 * s);
      ctx.lineTo(-14 * s, 8 * s);
      ctx.closePath();
      ctx.fillStyle = "#243049";
      ctx.fill();
      ctx.strokeStyle = "rgba(232, 220, 200, 0.75)";
      ctx.lineWidth = 1.25;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, -34 * s);
      ctx.lineTo(40 * s, 18 * s);
      ctx.lineTo(14 * s, 8 * s);
      ctx.closePath();
      ctx.fillStyle = "#1c283c";
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, -40 * s);
      ctx.lineTo(13 * s, 20 * s);
      ctx.lineTo(0, 12 * s);
      ctx.lineTo(-13 * s, 20 * s);
      ctx.closePath();
      ctx.fillStyle = "#e8dcc8";
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(0, -8 * s, 5.5 * s, 11 * s, 0, 0, Math.PI * 2);
      ctx.fillStyle = "#4ecdc4";
      ctx.fill();

      ctx.fillStyle = "#9b6dff";
      ctx.beginPath();
      ctx.arc(-11 * s, 16 * s, 3.2 * s, 0, Math.PI * 2);
      ctx.arc(11 * s, 16 * s, 3.2 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawVinyl(p) {
      const dist = p.z - camZ;
      if (dist < 2.2 || dist > 96) return;
      const pos = project(dist, curveAt(p.z) + p.lane);
      const y = pos.y - pos.s * 0.62;
      const r = Math.max(3.5, pos.s * 0.15);
      if (p.taken) return;
      ctx.save();
      ctx.translate(pos.x, y);
      ctx.fillStyle = p.hue === "teal" ? "rgba(78, 205, 196, 0.28)" : "rgba(232, 196, 122, 0.3)";
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.85, 0, Math.PI * 2);
      ctx.fill();
      const grd = ctx.createRadialGradient(-r * 0.2, -r * 0.25, r * 0.1, 0, 0, r);
      grd.addColorStop(0, "#f7f1e6");
      grd.addColorStop(0.18, p.hue === "teal" ? "#1c4a4a" : "#4a3214");
      grd.addColorStop(0.55, "#141820");
      grd.addColorStop(1, "#07090f");
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(232, 220, 200, 0.55)";
      ctx.lineWidth = Math.max(1, r * 0.06);
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#05070e";
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(1.2, r * 0.12), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawPillar(xWorld, dist) {
      const base = project(dist, xWorld);
      const height = base.s * 1.25;
      const width = Math.max(2, base.s * 0.075);
      const top = base.y - height;
      if (height < 6) return;
      ctx.fillStyle = "#2c354c";
      ctx.fillRect(base.x - width / 2, top, width, height);
      ctx.fillStyle = "#4ecdc4";
      ctx.fillRect(base.x - width * 0.75, top, width * 1.5, Math.max(2, base.s * 0.028));
      const gy = top + height * 0.38;
      const gs = width * 0.42;
      ctx.beginPath();
      ctx.moveTo(base.x, gy - gs);
      ctx.lineTo(base.x + gs, gy);
      ctx.lineTo(base.x, gy + gs);
      ctx.lineTo(base.x - gs, gy);
      ctx.closePath();
      ctx.fillStyle = "rgba(232, 220, 200, 0.9)";
      ctx.fill();
    }

    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, "#070b16");
      sky.addColorStop(0.42, "#12182c");
      sky.addColorStop(1, "#05070e");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = "rgba(122, 82, 179, 0.16)";
      ctx.beginPath();
      ctx.ellipse(w * 0.22, h * 0.2, w * 0.28, h * 0.14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(47, 155, 150, 0.1)";
      ctx.beginPath();
      ctx.ellipse(w * 0.8, h * 0.28, w * 0.22, h * 0.12, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(w * 0.5, h * 0.56);
      ctx.rotate(bank);
      ctx.translate(-w * 0.5, -h * 0.56);

      for (const star of stars) {
        const depth = star.z;
        const sx = w * 0.5 + star.x * w * 0.62 * (28 / depth);
        const sy = h * 0.36 + star.y * h * 0.55 * (28 / depth);
        const len = Math.max(2, (10 / depth) * 22);
        ctx.globalAlpha = Math.max(0.15, Math.min(0.9, 1.15 - depth / 95));
        ctx.fillStyle = "#e8dcc8";
        ctx.fillRect(sx, sy, Math.max(1, star.s), len);
      }
      ctx.globalAlpha = 1;

      ctx.strokeStyle = "rgba(232, 220, 200, 0.22)";
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2 + camZ * 0.15;
        const r1 = 30 + ((camZ * 28 + i * 19) % 70);
        const r2 = r1 + 26 + (i % 4) * 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5 + Math.cos(ang) * r1, h * 0.4 + Math.sin(ang) * r1 * 0.42);
        ctx.lineTo(w * 0.5 + Math.cos(ang) * r2, h * 0.4 + Math.sin(ang) * r2 * 0.42);
        ctx.stroke();
      }

      const seg = 4.4;
      const half = 1.85;
      const first = Math.floor(camZ / seg);
      for (let i = 26; i >= 0; i--) {
        const zFar = (first + i + 1) * seg;
        const zNear = (first + i) * seg;
        const dFar = zFar - camZ;
        const dNear = zNear - camZ;
        if (dNear < 1.15) continue;
        const cFar = curveAt(zFar);
        const cNear = curveAt(zNear);
        const p1 = project(dFar, cFar - half);
        const p2 = project(dFar, cFar + half);
        const p3 = project(dNear, cNear + half);
        const p4 = project(dNear, cNear - half);
        const alt = ((first + i) & 1) === 0;
        const fog = Math.max(0, Math.min(0.72, (dNear - 8) / 78));
        const near = Math.max(0, Math.min(1, 1 - dNear / 26));
        ctx.globalAlpha = 1 - fog;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.lineTo(p3.x, p3.y);
        ctx.lineTo(p4.x, p4.y);
        ctx.closePath();
        const lift = Math.round(near * 28);
        ctx.fillStyle = alt
          ? "rgb(" + (22 + lift) + "," + (32 + lift) + "," + (54 + lift) + ")"
          : "rgb(" + (36 + lift) + "," + (48 + lift) + "," + (74 + lift) + ")";
        ctx.fill();
        ctx.strokeStyle = "rgba(78, 205, 196, 0.55)";
        ctx.lineWidth = Math.max(1, p4.s * 0.018);
        ctx.stroke();

        const drop = Math.min(26, p4.s * 0.07);
        ctx.beginPath();
        ctx.moveTo(p4.x, p4.y);
        ctx.lineTo(p3.x, p3.y);
        ctx.lineTo(p3.x, p3.y + drop);
        ctx.lineTo(p4.x, p4.y + drop);
        ctx.closePath();
        ctx.fillStyle = alt ? "#101624" : "#171e30";
        ctx.fill();

        const cA = project(dFar, cFar);
        const cB = project(dNear, cNear);
        ctx.beginPath();
        ctx.moveTo(cA.x, cA.y);
        ctx.lineTo(cB.x, cB.y);
        ctx.strokeStyle = "rgba(232, 220, 200, 0.32)";
        ctx.lineWidth = Math.max(1, p4.s * 0.01);
        ctx.stroke();

        if ((first + i) % 5 === 0 && dNear > 12 && dNear < 48) {
          drawPillar(cNear - half - 0.55, dNear);
          drawPillar(cNear + half + 0.55, dNear);
          if (p4.s > 10) {
            const left = project(dNear, cNear - half - 0.55);
            const right = project(dNear, cNear + half + 0.55);
            const lift = p4.s * 1.2;
            ctx.beginPath();
            ctx.moveTo(left.x, left.y - lift);
            ctx.quadraticCurveTo(
              (left.x + right.x) / 2,
              left.y - lift - p4.s * 0.28,
              right.x,
              right.y - lift
            );
            ctx.strokeStyle = "rgba(232, 220, 200, 0.4)";
            ctx.lineWidth = Math.max(1.5, p4.s * 0.03);
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;
      }

      for (const p of pickups) drawVinyl(p);

      const shipLane = lean * 0.8;
      const under = project(3.6, curveAt(camZ + 3.6) + shipLane);
      const shipX = under.x;
      const shipY = Math.min(under.y + 6, h * 0.74);
      drawShip(shipX, shipY, lean * 0.38 + bank * 0.25);
      ctx.restore();

      const vignette = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.35, w * 0.5, h * 0.55, Math.max(w, h) * 0.72);
      vignette.addColorStop(0, "rgba(0, 0, 0, 0)");
      vignette.addColorStop(1, "rgba(0, 0, 0, 0.55)");
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, w, h);
    }

    function frame(now) {
      if (!alive) return;
      dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      if (w < 2 || h < 2) resize();
      camZ += SPEED * dt;
      lean += (leanTarget - lean) * Math.min(1, dt * 8);
      const deriv = (curveAt(camZ + 26) - curveAt(camZ)) / 26;
      const targetBank = Math.max(-0.34, Math.min(0.34, -deriv * 3.2));
      bank += (targetBank - bank) * Math.min(1, dt * 4.2);

      const shipLane = lean * 0.8;
      for (const p of pickups) {
        if (p.taken) continue;
        const dz = p.z - camZ;
        if (dz < 9 && dz > 2.4 && Math.abs(p.lane - shipLane) < 0.48) {
          p.taken = true;
          caught += 1;
          onCatch(caught);
        }
      }

      stepStars();
      draw();
      if (now - t0 >= DURATION_MS) {
        finish();
        return;
      }
      raf = requestAnimationFrame(frame);
    }

    resize();
    draw();
    raf = requestAnimationFrame(frame);

    return { stop: finish, duration: DURATION_MS };
  }

  window.StratosfearCauseway = { start: start, duration: DURATION_MS };
})();
