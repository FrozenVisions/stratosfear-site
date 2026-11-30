import { useEffect, useState } from "react";

export function SpaceBackdrop() {
  const [node, setNode] = useState<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = node;
    if (!canvas) return;
    let stop = () => {};
    let dead = false;
    const id = window.requestAnimationFrame(() => {
      void import("./backdrop.ts").then((mod) => {
        if (dead) return;
        stop = mod.startSpace(canvas);
      });
    });
    return () => {
      dead = true;
      window.cancelAnimationFrame(id);
      stop();
    };
  }, [node]);
  return (
    <>
      <canvas ref={setNode} className="space-bg" aria-hidden="true" />
      <div className="space-veil" aria-hidden="true" />
    </>
  );
}
