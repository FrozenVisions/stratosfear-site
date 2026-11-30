import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../lib/quality.ts";

export function Atmosphere() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = prefersReducedMotion();
    let frame = 0;
    let alive = true;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas!.width = Math.floor(window.innerWidth * dpr);
      canvas!.height = Math.floor(window.innerHeight * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function paint(now: number) {
      if (!alive || !ctx || !canvas) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      const drift = reduced ? 0 : now * 0.000012;
      const wash = ctx.createRadialGradient(w * (0.2 + drift), h * 0.3, 20, w * 0.2, h * 0.3, w * 0.55);
      wash.addColorStop(0, "rgba(88, 72, 120, 0.22)");
      wash.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, w, h);
      const teal = ctx.createRadialGradient(w * 0.82, h * 0.72, 10, w * 0.8, h * 0.7, w * 0.4);
      teal.addColorStop(0, "rgba(47, 90, 96, 0.18)");
      teal.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = teal;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(246,241,232,0.8)";
      for (let i = 0; i < 70; i += 1) {
        const x = ((i * 97) % w) + Math.sin(i) * 4;
        const y = (i * 53) % h;
        ctx.globalAlpha = 0.2 + (i % 7) / 12;
        ctx.fillRect(x, y, 1.1, 1.1);
      }
      ctx.globalAlpha = 1;
      if (!reduced) frame = requestAnimationFrame(paint);
    }

    resize();
    paint(0);
    window.addEventListener("resize", resize);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="atmosphere" aria-hidden="true" />;
}
