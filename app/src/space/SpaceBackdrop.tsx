import { useEffect, useState } from "react";

export function SpaceBackdrop() {
  const [sky, setSky] = useState<HTMLCanvasElement | null>(null);
  const [craft, setCraft] = useState<HTMLCanvasElement | null>(null);
  useEffect(() => {
    if (!sky || !craft) return;
    let stop = () => {};
    let dead = false;
    const id = window.requestAnimationFrame(() => {
      void import("./backdrop.ts").then((mod) => {
        if (dead) return;
        stop = mod.startSpace(sky, craft);
      });
    });
    return () => {
      dead = true;
      window.cancelAnimationFrame(id);
      stop();
    };
  }, [sky, craft]);
  return (
    <>
      <canvas ref={setSky} className="space-bg" aria-hidden="true" />
      <div className="space-veil" aria-hidden="true" />
      <canvas ref={setCraft} className="space-ship" aria-hidden="true" />
    </>
  );
}
