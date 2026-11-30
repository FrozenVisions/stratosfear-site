export type Quality = "high" | "medium" | "low" | "none";

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function skipIntro(): boolean {
  return new URLSearchParams(location.search).get("view") === "store";
}

export function detectQuality(): Quality {
  const params = new URLSearchParams(location.search);
  const forced = params.get("quality");
  if (forced === "high" || forced === "medium" || forced === "low" || forced === "none") return forced;
  if (params.get("nowebgl") === "1") return "none";
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return "none";
  } catch {
    return "none";
  }
  const nav = navigator as Navigator & { deviceMemory?: number };
  const memory = nav.deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;
  const narrow = Math.min(window.innerWidth, window.innerHeight) < 780;
  if (memory <= 2 || cores <= 2) return "low";
  if (narrow || memory <= 4) return "medium";
  return "high";
}
