/* Shared WebGL planet renderer. One context, blit to each planet canvas. */
(() => {
  "use strict";

  const VERT = `
    attribute vec2 aPos;
    void main() {
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const FRAG = `
    precision mediump float;
    uniform vec2 uRes;
    uniform vec3 uColA, uColB, uColC, uGlow, uRingCol;
    uniform float uRot, uHasRings, uTilt, uType, uSeed, uSpinAxis;
    uniform vec3 uLight;

    float hash(vec3 p) {
      p = fract(p * vec3(0.1031, 0.1030, 0.0973) + uSeed);
      p += dot(p, p.yxz + 33.33);
      return fract((p.x + p.y) * p.z);
    }
    float noise(vec3 p) {
      vec3 i = floor(p);
      vec3 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x),
            mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
        mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
            mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
        f.z
      );
    }
    float fbm(vec3 p) {
      float a = 0.0;
      float w = 0.5;
      for (int i = 0; i < 4; i++) {
        a += w * noise(p);
        p *= 2.03;
        w *= 0.5;
      }
      return a;
    }
    mat3 rotY(float a) {
      float c = cos(a), s = sin(a);
      return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
    }
    mat3 rotX(float a) {
      float c = cos(a), s = sin(a);
      return mat3(1.0, 0.0, 0.0, 0.0, c, -s, 0.0, s, c);
    }

    vec3 surfaceColor(vec3 p, vec3 n) {
      vec3 pr = rotY(uRot) * rotX(uSpinAxis) * p;
      vec3 col;
      if (uType < 0.5) {
        float lat = pr.y;
        float swirl = fbm(pr * 3.2 + vec3(uRot * 0.15, 0.0, 0.0));
        float bands = sin(lat * 16.0 + swirl * 3.5);
        float bands2 = sin(lat * 7.0 - swirl * 2.0);
        col = mix(uColA, uColB, 0.5 + 0.5 * bands);
        col = mix(col, uColC, smoothstep(-0.2, 0.85, bands2) * 0.45);
        col *= 0.85 + 0.2 * swirl;
      } else if (uType < 1.5) {
        float n1 = fbm(pr * 4.5);
        float n2 = fbm(pr * 9.0 + 17.0);
        col = mix(uColA, uColB, n1);
        col = mix(col, uColC, smoothstep(0.55, 0.85, n2) * 0.4);
        float crater = smoothstep(0.62, 0.5, n2);
        col *= 1.0 - crater * 0.35;
        n = normalize(n + (n2 - 0.5) * 0.35 * n);
      } else {
        float swirl = fbm(pr * 2.6);
        float veins = fbm(pr * 7.0 + swirl);
        col = mix(uColA, uColB, swirl);
        col = mix(col, uColC, smoothstep(0.45, 0.8, veins) * 0.5);
        col = mix(col, vec3(0.92, 0.95, 0.98), 0.12 * swirl);
      }
      return col;
    }

    void main() {
      vec2 uv = (gl_FragCoord.xy / uRes) * 2.0 - 1.0;
      vec3 ro = vec3(0.0, 0.0, 2.4);
      vec3 rd = normalize(vec3(uv, -1.25));

      float R = 0.64;
      vec3 oc = ro;
      float b = dot(oc, rd);
      float c = dot(oc, oc) - R * R;
      float h = b * b - c;
      bool hitSph = h > 0.0;
      float tSph = 1e9;
      vec3 p, n, sphCol = vec3(0.0);
      float sphAlpha = 0.0;

      if (hitSph) {
        tSph = -b - sqrt(h);
        if (tSph < 0.0) tSph = -b + sqrt(h);
        if (tSph > 0.0) {
          p = ro + rd * tSph;
          n = normalize(p);
          vec3 albedo = surfaceColor(p, n);

          /* Vinyl grooves on the facing disc, slight 3D on the sphere */
          vec3 pr = rotY(uRot * 0.85) * p;
          float rad = length(pr.xy);
          float grooves = 0.5 + 0.5 * sin(rad * 102.0 + noise(pr * 18.0) * 0.7);
          albedo *= 0.90 + 0.14 * grooves;

          /* Soft spindle so it still reads as a record */
          float hole = smoothstep(0.09, 0.055, rad);
          albedo = mix(albedo, vec3(0.03, 0.04, 0.07), hole * 0.92);
          float label = smoothstep(0.20, 0.16, rad) * smoothstep(0.07, 0.11, rad);
          albedo = mix(albedo, mix(uColC, uColA, 0.4) * 0.7, label * 0.55);

          vec3 L = normalize(uLight);
          float ndl = dot(n, L);
          float lambert = smoothstep(-0.2, 0.62, ndl);
          float night = 0.07 + 0.1 * (0.5 + 0.5 * n.y);
          sphCol = albedo * (night + (1.0 - night) * lambert);

          /* Terminator warm/cool wrap */
          float term = smoothstep(0.22, -0.05, ndl) * smoothstep(-0.55, -0.02, ndl);
          sphCol += mix(uColB, uGlow, 0.4) * term * 0.28;

          /* Specular vinyl sheen */
          vec3 H = normalize(L - rd);
          float spec = pow(max(dot(n, H), 0.0), 42.0);
          float aniso = pow(max(dot(n, H), 0.0), 12.0) * (0.35 + 0.65 * grooves);
          sphCol += vec3(1.0, 0.96, 0.88) * (spec * 0.45 + aniso * 0.18);

          /* Atmospheric rim */
          float fres = pow(1.0 - max(dot(n, -rd), 0.0), 2.6);
          sphCol += uGlow * fres * 0.95;
          sphCol += uGlow * 0.05 * (1.0 - lambert);
          sphAlpha = 1.0;
        } else {
          hitSph = false;
        }
      }

      /* Tilted ring plane: z is depth, ring in a rotated plane */
      vec4 ring = vec4(0.0);
      if (uHasRings > 0.5) {
        float tilt = uTilt;
        vec3 rN = normalize(vec3(0.0, cos(tilt), sin(tilt)));
        float denom = dot(rd, rN);
        if (abs(denom) > 0.001) {
          float tR = -dot(ro, rN) / denom;
          if (tR > 0.0) {
            vec3 rp = ro + rd * tR;
            /* Coordinates in the ring plane */
            vec3 rX = normalize(cross(abs(rN.y) > 0.7 ? vec3(1,0,0) : vec3(0,1,0), rN));
            vec3 rY = cross(rN, rX);
            vec2 rq = vec2(dot(rp, rX), dot(rp, rY));
            float rr = length(rq);
            float inner = 0.74;
            float outer = 0.995;
            if (rr > inner && rr < outer) {
              float bands = 0.55 + 0.45 * sin(rr * 62.0);
              float gap = smoothstep(0.0, 0.012, rr - inner) * smoothstep(0.0, 0.02, outer - rr);
              /* Cassini-like darker division */
              gap *= 1.0 - 0.55 * smoothstep(0.015, 0.0, abs(rr - 0.80));
              float shade = 0.65 + 0.35 * bands;
              /* Lighting on the ring by facing the light */
              float rLit = 0.55 + 0.45 * max(dot(rN * sign(denom), normalize(uLight)), 0.0);
              float alpha = 0.72 * gap * shade;
              /* Soft density variation */
              alpha *= 0.75 + 0.25 * noise(vec3(rq * 6.0, uSeed));
              vec3 rc = uRingCol * (0.55 + 0.45 * rLit) * shade;
              rc += uGlow * 0.12;
              ring = vec4(rc, alpha);
              /* Depth vs sphere: front or back */
              if (hitSph && tR > tSph) {
                ring.a = 0.0; /* occluded by sphere */
              }
            }
          }
        }
      }

      vec3 col = vec3(0.0);
      float alpha = 0.0;
      if (ring.a > 0.0 && hitSph) {
        /* Ring in front of the sphere */
        col = mix(sphCol, ring.rgb, ring.a);
        alpha = 1.0;
      } else if (hitSph) {
        col = sphCol;
        alpha = 1.0;
      } else if (ring.a > 0.0) {
        col = ring.rgb;
        alpha = ring.a;
      }

      /* Soft atmosphere halo just outside the limb */
      float disk = length(uv);
      float halo = smoothstep(R / 1.15 + 0.12, R / 1.15, disk);
      if (!hitSph) {
        col += uGlow * halo * 0.22;
        alpha = max(alpha, halo * 0.22);
      }

      if (alpha < 0.01) discard;
      gl_FragColor = vec4(col, alpha);
    }
  `;

  let gl = null;
  let glCanvas = null;
  let program = null;
  let buf = null;
  let loc = {};
  const worlds = [];
  let raf = 0;
  let lastT = 0;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = () => window.innerWidth < 761 || window.matchMedia("(pointer: coarse)").matches;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.warn("Stratosfear planet shader:", gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function initGL() {
    glCanvas = document.createElement("canvas");
    const opts = { alpha: true, premultipliedAlpha: false, antialias: false, depth: false, stencil: false };
    gl = glCanvas.getContext("webgl", opts) || glCanvas.getContext("experimental-webgl", opts);
    if (!gl) return false;
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) return false;
    program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn("Stratosfear planet link:", gl.getProgramInfoLog(program));
      return false;
    }
    buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, "aPos");
    loc = {
      aPos,
      uRes: gl.getUniformLocation(program, "uRes"),
      uColA: gl.getUniformLocation(program, "uColA"),
      uColB: gl.getUniformLocation(program, "uColB"),
      uColC: gl.getUniformLocation(program, "uColC"),
      uGlow: gl.getUniformLocation(program, "uGlow"),
      uRingCol: gl.getUniformLocation(program, "uRingCol"),
      uRot: gl.getUniformLocation(program, "uRot"),
      uHasRings: gl.getUniformLocation(program, "uHasRings"),
      uTilt: gl.getUniformLocation(program, "uTilt"),
      uType: gl.getUniformLocation(program, "uType"),
      uSeed: gl.getUniformLocation(program, "uSeed"),
      uSpinAxis: gl.getUniformLocation(program, "uSpinAxis"),
      uLight: gl.getUniformLocation(program, "uLight"),
    };
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    return true;
  }

  function hexToRgb(hex) {
    const h = hex.replace("#", "");
    const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }

  function fitCanvas(world) {
    const el = world.canvas;
    const css = Math.max(64, Math.round(el.getBoundingClientRect().width));
    const dpr = Math.min(window.devicePixelRatio || 1, mobile() ? 1.25 : 1.75);
    const px = Math.max(64, Math.round(css * dpr));
    if (el.width !== px || el.height !== px) {
      el.width = px;
      el.height = px;
    }
    world.size = px;
  }

  function ensureGLSize(px) {
    if (glCanvas.width !== px || glCanvas.height !== px) {
      glCanvas.width = px;
      glCanvas.height = px;
      gl.viewport(0, 0, px, px);
    }
  }

  function drawWorld(world) {
    if (!gl || !program) return;
    fitCanvas(world);
    ensureGLSize(world.size);
    gl.viewport(0, 0, world.size, world.size);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(loc.aPos);
    gl.vertexAttribPointer(loc.aPos, 2, gl.FLOAT, false, 0, 0);
    const p = world.palette;
    gl.uniform2f(loc.uRes, world.size, world.size);
    gl.uniform3fv(loc.uColA, p.a);
    gl.uniform3fv(loc.uColB, p.b);
    gl.uniform3fv(loc.uColC, p.c);
    gl.uniform3fv(loc.uGlow, p.glow);
    gl.uniform3fv(loc.uRingCol, p.ring);
    gl.uniform1f(loc.uRot, world.rot);
    gl.uniform1f(loc.uHasRings, world.rings ? 1 : 0);
    gl.uniform1f(loc.uTilt, world.tilt);
    gl.uniform1f(loc.uType, world.type);
    gl.uniform1f(loc.uSeed, world.seed);
    gl.uniform1f(loc.uSpinAxis, world.axis);
    gl.uniform3fv(loc.uLight, world.light);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    const ctx = world.ctx;
    ctx.clearRect(0, 0, world.size, world.size);
    ctx.drawImage(glCanvas, 0, 0);
  }

  function tick(t) {
    const dt = lastT ? Math.min(0.05, (t - lastT) / 1000) : 0.016;
    lastT = t;
    for (const world of worlds) {
      const btn = world.canvas.closest(".planet");
      const fast = btn && (btn.matches(":hover") || btn.matches(":focus-visible") || btn.classList.contains("is-spinning"));
      const target = reduced ? 0 : fast ? 2.6 : 0.28;
      world.speed += (target - world.speed) * 0.08;
      if (!reduced) world.rot += world.speed * dt;
      drawWorld(world);
    }
    if (reduced) return;
    raf = requestAnimationFrame(tick);
  }

  function start() {
    if (reduced) {
      worlds.forEach(drawWorld);
      return;
    }
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    lastT = 0;
  }

  function clear() {
    worlds.length = 0;
  }

  function attach(canvas, rec) {
    if (!gl && !initGL()) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const typeMap = { bands: 0, craters: 1, ice: 2 };
    const pal = rec.planet || {};
    const to3 = (v, fallback) => {
      if (Array.isArray(v)) return v.length === 3 ? v : fallback;
      if (typeof v === "string") return hexToRgb(v);
      return fallback;
    };
    const world = {
      canvas,
      ctx,
      rings: !!rec.rings,
      type: typeMap[rec.surface] != null ? typeMap[rec.surface] : 0,
      seed: (rec.id || "x").split("").reduce((s, ch) => s + ch.charCodeAt(0), 0) * 0.017,
      tilt: pal.tilt != null ? pal.tilt : -0.42,
      axis: pal.axis != null ? pal.axis : 0.18,
      light: pal.light || [0.55, 0.42, 0.7],
      palette: {
        a: to3(pal.a, [0.4, 0.25, 0.2]),
        b: to3(pal.b, [0.15, 0.2, 0.35]),
        c: to3(pal.c, [0.7, 0.6, 0.45]),
        glow: to3(pal.glow, [0.45, 0.7, 0.75]),
        ring: to3(pal.ring, [0.85, 0.8, 0.7]),
      },
      rot: pal.phase || 0,
      speed: reduced ? 0 : 0.28,
      size: 0,
    };
    worlds.push(world);
    fitCanvas(world);
    drawWorld(world);
  }

  function attachAll(root, recordsById) {
    clear();
    root.querySelectorAll(".planet").forEach((btn) => {
      const canvas = btn.querySelector("canvas.planet-canvas");
      const rec = recordsById[btn.dataset.id];
      if (canvas && rec) attach(canvas, rec);
    });
    start();
  }

  window.addEventListener("resize", () => {
    worlds.forEach((w) => {
      fitCanvas(w);
      if (reduced) drawWorld(w);
    });
  });


  function hasWebGL() {
    if (gl) return true;
    try { return initGL(); } catch (e) { return false; }
  }

  window.StratosfearPlanets = { attach, attachAll, clear, start, stop, hasWebGL };

})();
