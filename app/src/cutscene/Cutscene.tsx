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
  onFade,
  onDone,
}: {
  mode: "flight" | "still" | "flat";
  quality: Exclude<Quality, "none">;
  onFade: () => void;
  onDone: () => void;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const done = useRef(false);
  const fading = useRef(false);
  const onDoneRef = useRef(onDone);
  const onFadeRef = useRef(onFade);
  onDoneRef.current = onDone;
  onFadeRef.current = onFade;
  const [phase, setPhase] = useState<"hold" | "run" | "still">(mode === "still" ? "still" : "hold");

  const beginFadeRef = useRef<() => void>(() => {});
  const fadeTimerRef = useRef(0);

  function finish() {
    if (done.current) return;
    done.current = true;
    onDoneRef.current();
  }

  function beginFade() {
    if (fading.current) return;
    fading.current = true;
    rootRef.current?.classList.add("is-fading");
    onFadeRef.current();
    window.clearTimeout(fadeTimerRef.current);
    fadeTimerRef.current = window.setTimeout(() => finish(), 420);
  }
  beginFadeRef.current = beginFade;

  function stopTap(event: { preventDefault: () => void; stopPropagation: () => void }) {
    event.preventDefault();
    event.stopPropagation();
  }

  useEffect(() => () => window.clearTimeout(fadeTimerRef.current), []);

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
    let watch = 0;
    let firstFrameLimit = 0;
    let scene: FlightScene | null = null;
    let useFlat = mode === "flat";
    const onLost = (event: Event) => {
      event.preventDefault();
      finish();
    };
    const end = () => {
      window.clearInterval(watch);
      canvas.removeEventListener("webglcontextlost", onLost);
      finish();
    };

    const paintHud = (seconds: number, duration: number) => {
      const p = Math.min(1, seconds / duration);
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
      if (seconds >= duration - 0.4) beginFadeRef.current();
    };

    const startClock = () => {
      const origin = performance.now();
      let lastTick = origin;
      let frames = 0;
      firstFrameLimit = window.setTimeout(() => end(), 4000);
      const loop = () => {
        if (dead || done.current || fading.current) return;
        const wall = performance.now();
        if (frames > 0 && wall - lastTick > 2500) {
          end();
          return;
        }
        const seconds = (wall - origin) / 1000;
        try {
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
                beginFadeRef.current();
                return;
              }
            }
          } else if (scene) {
            const ended = scene.frame(seconds);
            paintHud(seconds, FLIGHT_SECONDS);
            if (ended) {
              beginFadeRef.current();
              return;
            }
          }
        } catch {
          end();
          return;
        }
        frames += 1;
        lastTick = performance.now();
        if (frames === 1) {
          window.clearTimeout(firstFrameLimit);
          watch = window.setInterval(() => {
            if (dead || done.current) {
              window.clearInterval(watch);
              return;
            }
            if (!fading.current && performance.now() - lastTick > 2500) end();
          }, 250);
        }
        raf = requestAnimationFrame(loop);
      };
      canvas.addEventListener("webglcontextlost", onLost);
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
            end();
          }
        })
        .catch(() => {
          if (dead || done.current) return;
          end();
        });
    }

    const onResize = () => scene?.resize();
    window.addEventListener("resize", onResize);
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(firstFrameLimit);
      window.clearInterval(watch);
      canvas.removeEventListener("webglcontextlost", onLost);
      window.removeEventListener("resize", onResize);
      scene?.dispose();
    };
  }, [mode, quality]);

  return (
    <section
      ref={rootRef}
      className="cutscene"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cut-title"
      onPointerDown={stopTap}
      onPointerUp={stopTap}
      onClick={stopTap}
    >
      <h2 id="cut-title" className="sr-only">
        Crossing the causeway
      </h2>
      {mode !== "still" ? <canvas ref={canvasRef} aria-hidden="true" /> : null}
      <div className="cut-vignette" aria-hidden="true" />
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
      <button
        type="button"
        id="cut-skip"
        className="skip"
        onPointerDown={stopTap}
        onPointerUp={stopTap}
        onClick={(event) => {
          stopTap(event);
          beginFadeRef.current();
        }}
      >
        Skip
      </button>
      {mode !== "still" ? <div className="cut-progress" ref={progressRef} style={{ transform: "scaleX(0)" }} /> : null}
    </section>
  );
}
