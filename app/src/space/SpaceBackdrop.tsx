import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../lib/quality.ts";

const base = import.meta.env.BASE_URL;

const PLANETS = [
  ["p-ring", "planet-ring.webp"],
  ["p-teal", "planet-teal.webp"],
  ["p-sand", "planet-sand.webp"],
  ["p-violet", "planet-violet.webp"],
  ["p-ice", "planet-ice.webp"],
] as const;

export function SpaceBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const surface = canvas;
    const context = ctx;
    const stars = Array.from({ length: 80 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() < 0.08 ? 1.7 : 0.8,
      phase: Math.random() * Math.PI * 2,
      speed: 0.35 + Math.random() * 0.45,
    }));
    const reduced = prefersReducedMotion();
    let frame = 0;
    let stop = false;

    function draw(time: number) {
      if (stop) return;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const width = surface.clientWidth;
      const height = surface.clientHeight;
      const pxW = Math.max(1, Math.floor(width * dpr));
      const pxH = Math.max(1, Math.floor(height * dpr));
      if (surface.width !== pxW || surface.height !== pxH) {
        surface.width = pxW;
        surface.height = pxH;
      }
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);
      context.fillStyle = "#f6f1e6";
      for (const star of stars) {
        const wave = reduced ? 0.8 : 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(time / 1000 * star.speed + star.phase));
        context.globalAlpha = wave;
        context.beginPath();
        context.arc(star.x * width, star.y * height, star.r, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
      if (!reduced && document.visibilityState === "visible") frame = window.requestAnimationFrame(draw);
    }

    frame = window.requestAnimationFrame(draw);
    const onVisible = () => {
      if (!reduced && document.visibilityState === "visible") frame = window.requestAnimationFrame(draw);
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      stop = true;
      window.cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  return (
    <div className="space-scene" aria-hidden="true">
      <img
        className="space-sky"
        src={`${base}img/strata-sky-800.webp`}
        srcSet={`${base}img/strata-sky-800.webp 800w, ${base}img/strata-sky.webp 1800w`}
        sizes="100vw"
        width={1800}
        height={1800}
        alt=""
        decoding="async"
      />
      <canvas ref={canvasRef} className="space-twinkle" />
      {PLANETS.map(([place, file]) => (
        <img key={place} className={`space-planet ${place}`} src={`${base}img/${file}`} alt="" />
      ))}
      <div className="space-veil" />
    </div>
  );
}
