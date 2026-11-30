export type Quality = "high" | "medium" | "low" | "none";

const SOFTWARE_RENDERER =
  /swiftshader|llvmpipe|softpipe|software raster|software renderer|microsoft basic render|virtualbox|mesa offscreen|apple software/i;

export function isSoftwareRenderer(renderer: string): boolean {
  return SOFTWARE_RENDERER.test(renderer);
}

export type GpuSignals = {
  forced: string | null;
  nowebgl: boolean;
  context: "none" | "ok" | "caveat";
  renderer: string;
  frameMs: number | null;
  memory: number;
  cores: number;
};

export function qualityFromSignals(signals: GpuSignals): Quality {
  if (signals.forced === "high" || signals.forced === "medium" || signals.forced === "low" || signals.forced === "none") {
    return signals.forced;
  }
  if (signals.nowebgl || signals.context === "none") return "none";
  const weak =
    signals.context === "caveat" ||
    isSoftwareRenderer(signals.renderer) ||
    (signals.frameMs !== null && signals.frameMs > 12) ||
    signals.memory <= 2 ||
    signals.cores <= 2;
  return weak ? "low" : "medium";
}

export function nextQualityTier(tier: Exclude<Quality, "none">, avgMs: number): Exclude<Quality, "none"> {
  if (avgMs > 20) {
    if (tier === "high") return "medium";
    if (tier === "medium") return "low";
    return "low";
  }
  if (avgMs < 12 && tier === "medium") return "high";
  return tier;
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function skipIntro(): boolean {
  return new URLSearchParams(location.search).get("view") === "store";
}

function rendererString(gl: WebGLRenderingContext | WebGL2RenderingContext): string {
  const ext = gl.getExtension("WEBGL_debug_renderer_info") as { UNMASKED_RENDERER_WEBGL: number } | null;
  const unmasked = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) ?? "") : "";
  return `${unmasked} ${String(gl.getParameter(gl.RENDERER) ?? "")}`;
}

function probeFrameMs(gl: WebGLRenderingContext | WebGL2RenderingContext): number | null {
  const vs = gl.createShader(gl.VERTEX_SHADER);
  const fs = gl.createShader(gl.FRAGMENT_SHADER);
  const program = gl.createProgram();
  if (!vs || !fs || !program) return null;
  gl.shaderSource(vs, "attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }");
  gl.shaderSource(fs, "precision mediump float; void main(){ gl_FragColor = vec4(0.2, 0.3, 0.4, 1.0); }");
  gl.compileShader(vs);
  gl.compileShader(fs);
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(program, "p");
  gl.useProgram(program);
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.finish();
  let sum = 0;
  const frames = 4;
  for (let i = 0; i < frames; i += 1) {
    const t0 = performance.now();
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.finish();
    sum += performance.now() - t0;
  }
  gl.deleteBuffer(buffer);
  gl.deleteProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  return sum / frames;
}

function contextWithCaveat(canvas: HTMLCanvasElement): { gl: WebGLRenderingContext | WebGL2RenderingContext | null; caveat: boolean } {
  const flags: WebGLContextAttributes = { failIfMajorPerformanceCaveat: true, powerPreference: "high-performance" };
  const webgl2 = canvas.getContext("webgl2", flags);
  if (webgl2) return { gl: webgl2, caveat: false };
  const webgl2Plain = canvas.getContext("webgl2");
  if (webgl2Plain) return { gl: webgl2Plain, caveat: true };
  const webgl = canvas.getContext("webgl", flags);
  if (webgl) return { gl: webgl, caveat: false };
  const plain = canvas.getContext("webgl");
  return { gl: plain, caveat: plain !== null };
}

export function detectQuality(): Quality {
  const params = new URLSearchParams(location.search);
  const forced = params.get("quality");
  if (forced === "high" || forced === "medium" || forced === "low" || forced === "none") return forced;
  const nav = navigator as Navigator & { deviceMemory?: number };
  const memory = nav.deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;
  if (params.get("nowebgl") === "1") {
    return qualityFromSignals({ forced: null, nowebgl: true, context: "none", renderer: "", frameMs: null, memory, cores });
  }
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const { gl, caveat } = contextWithCaveat(canvas);
  if (!gl) {
    return qualityFromSignals({ forced: null, nowebgl: false, context: "none", renderer: "", frameMs: null, memory, cores });
  }
  const renderer = rendererString(gl);
  const frameMs = probeFrameMs(gl);
  const lose = gl.getExtension("WEBGL_lose_context") as { loseContext?: () => void } | null;
  lose?.loseContext?.();
  return qualityFromSignals({
    forced: null,
    nowebgl: false,
    context: caveat ? "caveat" : "ok",
    renderer,
    frameMs,
    memory,
    cores,
  });
}
