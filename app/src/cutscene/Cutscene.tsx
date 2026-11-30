import { useEffect, useRef, useState } from "react";
import type { Quality } from "../lib/quality.ts";
import { drawFlatFlight, FLAT_SECONDS } from "./fallback.ts";

const FLIGHT_SECONDS = 8;

type FlightScene = {
  frame: (seconds: number) => boolean;
  resize: () => void;
  dispose: () => void;
};

const logo = `${import.meta.env.BASE_URL}img/logo.webp`;

export function Cutscene({
  mode,
  quality,
  onDone,
}: {
  mode: "flight" | "still" | "flat";
  quality: Exclude<Quality, "none">;
  onDone: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const flareRef = useRef<HTMLDivElement>(null);
  const done = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;
  const [phase, setPhase] = useState<"hold" | "run" | "still">(mode === "still" ? "still" : "hold");

  function finish() {
    if (done.current) return;
    done.current = true;
    onDoneRef.current();
  }

  useEffect(() => {
    document.body.classList.add("is-locked");
    const skip = document.getElementById("cut-skip");
    skip?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        finish();
      }
      if (event.key === "Tab") {
        event.preventDefault();
        skip?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("is-locked");
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (mode !== "still") return;
    const timer = window.setTimeout(finish, 1400);
    return () => window.clearTimeout(timer);
  }, [mode]);

  useEffect(() => {
    if (mode === "still") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    let dead = false;
    let raf = 0;
    let scene: FlightScene | null = null;
    let useFlat = mode === "flat";

    const paintHud = (seconds: number, duration: number) => {
      const p = Math.min(1, seconds / duration);
      const flare = Math.min(1, Math.max(0, (seconds - (duration - 0.8)) / 0.8));
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
      if (flareRef.current) flareRef.current.style.opacity = String(flare);
    };

    const startClock = () => {
      let lastNow = performance.now();
      let elapsed = 0;
      const loop = (now: number) => {
        if (dead || done.current) return;
        const step = Math.min(0.05, Math.max(0, (now - lastNow) / 1000));
        lastNow = now;
        elapsed += step;
        const seconds = elapsed;
        if (useFlat) {
          const ctx = canvas.getContext("2d");
          const width = canvas.clientWidth || window.innerWidth;
          const height = canvas.clientHeight || window.innerHeight;
          const narrow = Math.min(window.innerWidth, window.innerHeight) < 800;
          const dpr = Math.min(window.devicePixelRatio || 1, narrow ? 1 : 1.5);
          const nextW = Math.floor(width * dpr);
          const nextH = Math.floor(height * dpr);
          if (canvas.width !== nextW || canvas.height !== nextH) {
            canvas.width = nextW;
            canvas.height = nextH;
          }
          if (ctx) {
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const ended = drawFlatFlight(ctx, seconds, width, height);
            paintHud(seconds, FLAT_SECONDS);
            if (ended) {
              finish();
              return;
            }
          }
        } else if (scene) {
          const ended = scene.frame(seconds);
          paintHud(seconds, FLIGHT_SECONDS);
          if (ended) {
            finish();
            return;
          }
        }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    };

    if (useFlat) {
      setPhase("run");
      startClock();
    } else {
      void import("./scene.ts")
        .then((mod) => {
          if (dead || done.current) return;
          try {
            scene = mod.createFlight(canvas, quality);
            setPhase("run");
            startClock();
          } catch {
            useFlat = true;
            setPhase("run");
            startClock();
          }
        })
        .catch(() => {
          if (dead || done.current) return;
          useFlat = true;
          setPhase("run");
          startClock();
        });
    }

    const onResize = () => scene?.resize();
    window.addEventListener("resize", onResize);
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      scene?.dispose();
    };
  }, [mode, quality]);

  return (
    <section className="cutscene" role="dialog" aria-modal="true" aria-labelledby="cut-title">
      <h2 id="cut-title" className="sr-only">
        Crossing the causeway
      </h2>
      {mode !== "still" ? <canvas ref={canvasRef} aria-hidden="true" /> : null}
      <div className="cut-vignette" aria-hidden="true" />
      <div className="cut-flare" ref={flareRef} style={{ opacity: 0 }} aria-hidden="true" />
      {phase === "hold" && mode === "flight" ? (
        <div className="cut-hold">
          <div>
            <img src={logo} alt="" />
            <p className="kicker">Preparing the causeway</p>
          </div>
        </div>
      ) : null}
      {mode === "still" ? (
        <div className="cut-still">
          <div>
            <img src={logo} alt="" />
            <p className="hold-title">Stratosfear Records</p>
            <p className="kicker">Mansfield</p>
          </div>
        </div>
      ) : (
        <p className="cut-kicker">The long causeway</p>
      )}
      <button type="button" id="cut-skip" className="skip" onClick={finish}>
        Skip
      </button>
      {mode !== "still" ? <div className="cut-progress" ref={progressRef} style={{ transform: "scaleX(0)" }} /> : null}
    </section>
  );
}
