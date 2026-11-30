import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { nextQualityTier } from "../lib/quality.ts";

/**
 * Original causeway flight. Ship, stone, runes and sky are generated here.
 * Not Temple Run geometry and not a film asset. three.js and its post passes are MIT.
 * Lighting is a hemisphere, a key and a rim. Shadows are a soft disc under the hull.
 */

export const FLIGHT_SECONDS = 6.6;

export type FlightQuality = "high" | "medium" | "low";

export type FlightScene = {
  frame: (seconds: number) => boolean;
  resize: () => void;
  dispose: () => void;
};

const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    time: { value: 0 },
    amount: { value: 1 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float time;
    uniform float amount;
    varying vec2 vUv;
    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }
    void main() {
      vec2 uv = vUv;
      float heat = smoothstep(0.18, 0.34, uv.y) * (1.0 - smoothstep(0.4, 0.58, uv.y));
      heat *= smoothstep(0.15, 0.5, uv.x) * (1.0 - smoothstep(0.5, 0.85, uv.x));
      float n = hash(vec2(floor(uv.x * 90.0), floor(uv.y * 50.0 + time * 18.0)));
      uv.x += (n - 0.5) * 0.007 * heat * amount;
      float aberr = 0.0015 * amount;
      vec2 motion = vec2(0.0, 0.0022 * amount);
      vec3 col = vec3(0.0);
      col.r = texture2D(tDiffuse, uv + vec2(aberr, 0.0) + motion).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - vec2(aberr, 0.0) - motion).b;
      col += texture2D(tDiffuse, uv + motion * 1.8).rgb * 0.08;
      vec2 q = uv - 0.5;
      col *= mix(1.0, smoothstep(0.92, 0.28, length(q)), 0.45);
      float grain = (hash(gl_FragCoord.xy + time * 60.0) - 0.5) * 0.05;
      col += grain * amount;
      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

function hash01(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function valueNoise(x: number, y: number): number {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const xf = x - x0;
  const yf = y - y0;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const h = (ix: number, iy: number) => hash01(ix * 19.13 + iy * 47.77);
  const a = h(x0, y0);
  const b = h(x0 + 1, y0);
  const c = h(x0, y0 + 1);
  const d = h(x0 + 1, y0 + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x: number, y: number): number {
  let v = 0;
  let a = 0.55;
  let f = 1;
  for (let i = 0; i < 3; i += 1) {
    v += a * valueNoise(x * f, y * f);
    f *= 2.05;
    a *= 0.5;
  }
  return v;
}

function canvasTex(canvas: HTMLCanvasElement, color: boolean): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

function stoneTextures(size: number): { map: THREE.CanvasTexture; normal: THREE.CanvasTexture; rough: THREE.CanvasTexture } {
  const height = new Float32Array(size * size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const u = x / size;
      const v = y / size;
      let h = fbm(u * 3.2, v * 3.2) * 0.65 + fbm(u * 11, v * 9) * 0.35;
      const groove = Math.abs(Math.sin(u * Math.PI * 14) * Math.sin(v * Math.PI * 6));
      if (groove < 0.12) h *= 0.35;
      const crack = Math.abs(valueNoise(u * 7.5, v * 2.4) * 2 - 1);
      if (crack > 0.9) h *= 0.25;
      height[y * size + x] = h;
    }
  }
  const color = document.createElement("canvas");
  const normal = document.createElement("canvas");
  const rough = document.createElement("canvas");
  for (const canvas of [color, normal, rough]) {
    canvas.width = size;
    canvas.height = size;
  }
  const cctx = color.getContext("2d");
  const nctx = normal.getContext("2d");
  const rctx = rough.getContext("2d");
  if (!cctx || !nctx || !rctx) throw new Error("No 2D context");
  const image = cctx.createImageData(size, size);
  const nimage = nctx.createImageData(size, size);
  const rimage = rctx.createImageData(size, size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const h = height[y * size + x] ?? 0;
      const i = (y * size + x) * 4;
      const tone = 42 + h * 48;
      const lichen = h < 0.34 ? 10 : 0;
      image.data[i] = tone * 0.82;
      image.data[i + 1] = tone * 0.8 + lichen;
      image.data[i + 2] = tone * 0.74;
      image.data[i + 3] = 255;
      const xl = height[y * size + Math.max(0, x - 1)] ?? h;
      const xr = height[y * size + Math.min(size - 1, x + 1)] ?? h;
      const yu = height[Math.max(0, y - 1) * size + x] ?? h;
      const yd = height[Math.min(size - 1, y + 1) * size + x] ?? h;
      const nx = (xl - xr) * 3.2;
      const ny = (yu - yd) * 3.2;
      const len = Math.hypot(nx, ny, 1);
      nimage.data[i] = (nx / len) * 127 + 128;
      nimage.data[i + 1] = (ny / len) * 127 + 128;
      nimage.data[i + 2] = (1 / len) * 127 + 128;
      nimage.data[i + 3] = 255;
      const roughV = 150 + (1 - h) * 80;
      rimage.data[i] = rimage.data[i + 1] = rimage.data[i + 2] = roughV;
      rimage.data[i + 3] = 255;
    }
  }
  cctx.putImageData(image, 0, 0);
  nctx.putImageData(nimage, 0, 0);
  rctx.putImageData(rimage, 0, 0);
  const map = canvasTex(color, true);
  const normalMap = canvasTex(normal, false);
  const roughMap = canvasTex(rough, false);
  map.repeat.set(2.2, 1.4);
  normalMap.repeat.copy(map.repeat);
  roughMap.repeat.copy(map.repeat);
  return { map, normal: normalMap, rough: roughMap };
}

function hullTextures(): { map: THREE.CanvasTexture; rough: THREE.CanvasTexture } {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No 2D context");
  const wash = ctx.createLinearGradient(0, 0, 0, size);
  wash.addColorStop(0, "#8b939e");
  wash.addColorStop(0.5, "#6a727c");
  wash.addColorStop(1, "#4c545e");
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, size, size);
  for (let y = 0; y < 8; y += 1) {
    for (let x = 0; x < 4; x += 1) {
      const px = 16 + x * 124;
      const py = 12 + y * 62;
      ctx.fillStyle = (x + y) % 2 === 0 ? "#7c858f" : "#646c76";
      ctx.fillRect(px, py, 108, 48);
      ctx.strokeStyle = "#2c323a";
      ctx.lineWidth = 3;
      ctx.strokeRect(px, py, 108, 48);
    }
  }
  ctx.fillStyle = "#9aa3ad";
  ctx.fillRect(0, size * 0.46, size, 3);
  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rctx = roughCanvas.getContext("2d");
  if (!rctx) throw new Error("No 2D context");
  rctx.fillStyle = "#8a8a8a";
  rctx.fillRect(0, 0, size, size);
  rctx.strokeStyle = "#d0d0d0";
  rctx.lineWidth = 4;
  for (let y = 0; y < 8; y += 1) {
    for (let x = 0; x < 4; x += 1) rctx.strokeRect(16 + x * 124, 12 + y * 62, 108, 48);
  }
  return { map: canvasTex(canvas, true), rough: canvasTex(roughCanvas, false) };
}

function glowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No 2D context");
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
  g.addColorStop(0, "rgba(255,244,220,1)");
  g.addColorStop(0.2, "rgba(255,170,80,0.9)");
  g.addColorStop(1, "rgba(255,120,40,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function runeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No 2D context");
  ctx.clearRect(0, 0, 128, 128);
  ctx.strokeStyle = "#d9fff4";
  ctx.lineWidth = 6;
  ctx.strokeRect(28, 28, 72, 72);
  ctx.beginPath();
  ctx.arc(64, 64, 18, 0, Math.PI * 2);
  ctx.moveTo(40, 64);
  ctx.lineTo(88, 64);
  ctx.moveTo(64, 36);
  ctx.lineTo(64, 92);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function shaftTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No 2D context");
  const g = ctx.createLinearGradient(0, 0, 64, 0);
  g.addColorStop(0, "rgba(255,220,160,0)");
  g.addColorStop(0.5, "rgba(255,226,180,0.85)");
  g.addColorStop(1, "rgba(255,220,160,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 256);
  const fade = ctx.createLinearGradient(0, 0, 0, 256);
  fade.addColorStop(0, "rgba(0,0,0,0)");
  fade.addColorStop(0.15, "rgba(0,0,0,1)");
  fade.addColorStop(0.8, "rgba(0,0,0,0.4)");
  fade.addColorStop(1, "rgba(0,0,0,0)");
  ctx.globalCompositeOperation = "destination-in";
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 64, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function nebulaTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No 2D context");
  ctx.fillStyle = "#070814";
  ctx.fillRect(0, 0, 512, 256);
  const blobs: [number, number, string][] = [
    [120, 80, "rgba(92, 54, 140, 0.85)"],
    [300, 140, "rgba(36, 92, 110, 0.7)"],
    [420, 60, "rgba(160, 90, 60, 0.35)"],
    [200, 180, "rgba(40, 48, 110, 0.55)"],
  ];
  for (const [x, y, color] of blobs) {
    const g = ctx.createRadialGradient(x, y, 8, x, y, 140);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.mapping = THREE.EquirectangularReflectionMapping;
  return tex;
}

function planetTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No 2D context");
  const g = ctx.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, "#c4a882");
  g.addColorStop(0.45, "#8d5a3c");
  g.addColorStop(1, "#3e2a38");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 128);
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = "#efe2cc";
  for (let i = 0; i < 6; i += 1) ctx.fillRect(0, 16 + i * 18, 256, 4 + (i % 3));
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function samplePath(s: number, target: THREE.Vector3): void {
  const x = Math.sin(s * 0.045) * 16 + Math.sin(s * 0.017 + 0.8) * 6;
  const y = Math.sin(s * 0.03 + 0.4) * 2.4;
  target.set(x, y, -s);
}

function distanceAt(seconds: number): number {
  const t = Math.max(0, seconds);
  return 20 + 17 * t;
}

type Basis = {
  pos: THREE.Vector3;
  forward: THREE.Vector3;
  right: THREE.Vector3;
  up: THREE.Vector3;
  bank: number;
  quat: THREE.Quaternion;
};

function makeBasis(): Basis {
  return {
    pos: new THREE.Vector3(),
    forward: new THREE.Vector3(),
    right: new THREE.Vector3(),
    up: new THREE.Vector3(),
    bank: 0,
    quat: new THREE.Quaternion(),
  };
}

const scratchA = new THREE.Vector3();
const scratchB = new THREE.Vector3();
const worldUp = new THREE.Vector3(0, 1, 0);
const basisMatrix = new THREE.Matrix4();
const discNormal = new THREE.Vector3(0, 0, 1);
const keyOffset = new THREE.Vector3(8, 14, 6);
const rimOffset = new THREE.Vector3(-10, 4, -6);
const shaftOffset = new THREE.Vector3(0, 7, -6);

function fillBasis(s: number, basis: Basis): void {
  samplePath(s, basis.pos);
  samplePath(s + 0.8, scratchB);
  basis.forward.copy(scratchB).sub(basis.pos);
  if (basis.forward.lengthSq() < 1e-8) basis.forward.set(0, 0, -1);
  basis.forward.normalize();
  basis.right.crossVectors(basis.forward, worldUp);
  if (basis.right.lengthSq() < 1e-8) basis.right.set(1, 0, 0);
  basis.right.normalize();
  basis.up.crossVectors(basis.right, basis.forward).normalize();
  samplePath(s - 1.2, scratchA);
  samplePath(s + 1.2, scratchB);
  const curv = scratchB.x - 2 * basis.pos.x + scratchA.x;
  basis.bank = THREE.MathUtils.clamp(-curv * 0.5, -0.55, 0.55);
  basis.right.applyAxisAngle(basis.forward, basis.bank);
  basis.up.applyAxisAngle(basis.forward, basis.bank);
  basis.quat.setFromRotationMatrix(basisMatrix.makeBasis(basis.right, basis.up, basis.forward));
}

function buildRocket(quality: FlightQuality, glow: THREE.Texture, hullMap: THREE.Texture, hullRough: THREE.Texture): THREE.Group {
  const ship = new THREE.Group();
  const body = new THREE.Group();
  body.rotation.y = Math.PI;
  ship.add(body);

  const metal = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: hullMap,
    roughnessMap: hullRough,
    metalness: 0.9,
    roughness: 0.32,
    emissive: 0x1c2836,
    emissiveIntensity: 0.22,
  });
  const metalDark = new THREE.MeshStandardMaterial({
    color: 0x6e7784,
    metalness: 0.86,
    roughness: 0.4,
  });
  const glass = new THREE.MeshStandardMaterial({
    color: 0x9fd4f2,
    metalness: 0.12,
    roughness: 0.04,
    emissive: 0x123044,
    emissiveIntensity: 0.85,
  });
  const segments = quality === "low" ? 20 : 28;
  const profile = [
    new THREE.Vector2(0.01, 1.72),
    new THREE.Vector2(0.16, 1.38),
    new THREE.Vector2(0.34, 1.02),
    new THREE.Vector2(0.44, 0.62),
    new THREE.Vector2(0.46, 0.05),
    new THREE.Vector2(0.45, -0.48),
    new THREE.Vector2(0.34, -0.86),
    new THREE.Vector2(0.2, -1.12),
  ];
  const hull = new THREE.Mesh(new THREE.LatheGeometry(profile, segments), metal);
  hull.rotation.x = -Math.PI / 2;
  body.add(hull);

  const finShape = new THREE.Shape();
  finShape.moveTo(0.4, 0.42);
  finShape.lineTo(1.15, 0.28);
  finShape.lineTo(1.22, -0.34);
  finShape.lineTo(0.42, -0.5);
  finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.09, bevelEnabled: false });
  finGeo.translate(0, 0, -0.045);
  finGeo.rotateX(Math.PI / 2);
  for (let i = 0; i < 4; i += 1) {
    const fin = new THREE.Mesh(finGeo, metalDark);
    fin.rotation.z = Math.PI / 4 + (i / 4) * Math.PI * 2;
    fin.position.z = 0.78;
    body.add(fin);
  }

  const port = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), glass);
  port.scale.set(1, 0.55, 1);
  port.position.set(0, 0.42, -0.15);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.018, 8, 16), metalDark);
  rim.rotation.x = Math.PI / 2;
  rim.position.copy(port.position);
  body.add(port, rim);

  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 0.22, quality === "low" ? 10 : 16), metalDark);
  nozzle.rotation.x = Math.PI / 2;
  nozzle.position.set(0, 0, 1.12);
  body.add(nozzle);

  const flameMat = (color: number, opacity: number) => {
    const material = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    material.toneMapped = false;
    return material;
  };
  const innerFlame = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.7, 12), flameMat(0xfff6d8, 0.95));
  const outerFlame = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.05, 12), flameMat(0xff7a32, 0.55));
  for (const cone of [innerFlame, outerFlame]) {
    cone.rotation.x = -Math.PI / 2;
    body.add(cone);
  }
  innerFlame.position.set(0, 0, 1.5);
  outerFlame.position.set(0, 0, 1.75);

  const flames: THREE.Sprite[] = [];
  [0xfff4dc, 0xffb15a].forEach((color, index) => {
    const flare = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glow,
        color,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    flare.position.set(0, 0, 1.55 + index * 0.38);
    flare.scale.setScalar(0.42 + index * 0.22);
    flames.push(flare);
    body.add(flare);
  });

  const flameLight = new THREE.PointLight(0xffb15a, 5, 8, 2);
  flameLight.position.set(0, 0, 1.5);
  body.add(flameLight);

  const nozzleTip = new THREE.Object3D();
  nozzleTip.position.set(0, 0, 2.15);
  body.add(nozzleTip);
  ship.userData.flames = flames;
  ship.userData.flameCones = [innerFlame, outerFlame];
  ship.userData.flameLight = flameLight;
  ship.userData.tips = [nozzleTip];
  ship.scale.setScalar(2.15);
  return ship;
}

export function createFlight(canvas: HTMLCanvasElement, quality: FlightQuality): FlightScene {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    powerPreference: "high-performance",
    stencil: false,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setClearColor(0x070814, 1);
  const mobile = Math.min(window.innerWidth, window.innerHeight) < 800;
  let pixelRatio = Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.5);
  renderer.setPixelRatio(pixelRatio);
  renderer.shadowMap.enabled = false;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0c1020, 0.0062);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const stoneMaps = stoneTextures(192);
  const stone = new THREE.MeshStandardMaterial({
    map: stoneMaps.map,
    normalMap: stoneMaps.normal,
    roughnessMap: stoneMaps.rough,
    normalScale: new THREE.Vector2(1.2, 1.2),
    roughness: 0.9,
    metalness: 0.05,
  });
  const hull = hullTextures();
  const glow = glowTexture();
  const ship = buildRocket(quality, glow, hull.map, hull.rough);
  scene.add(ship);

  const camera = new THREE.PerspectiveCamera(46, 1, 0.05, 800);
  scene.add(camera);

  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(90, 24, 16),
    new THREE.MeshBasicMaterial({ map: nebulaTexture(), side: THREE.BackSide, depthWrite: false }),
  );
  sky.material.fog = false;
  sky.frustumCulled = false;
  camera.add(sky);

  const planet = new THREE.Mesh(
    new THREE.SphereGeometry(4.2, 24, 16),
    new THREE.MeshBasicMaterial({ map: planetTexture() }),
  );
  planet.material.fog = false;
  planet.position.set(22, 14, -48);
  camera.add(planet);

  const starCount = quality === "low" ? 140 : 280;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i += 1) {
    const r = 30 + hash01(i) * 55;
    const theta = hash01(i + 2) * Math.PI * 2;
    const phi = Math.acos(2 * hash01(i + 3) - 1);
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi) * 0.65;
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({ color: 0xf7f2ea, size: 0.16, sizeAttenuation: true, depthWrite: false }),
  );
  stars.material.fog = false;
  camera.add(stars);

  scene.add(new THREE.HemisphereLight(0xc5d4ee, 0x2a241c, 0.7));
  scene.add(new THREE.AmbientLight(0x1a140e, 0.25));
  const key = new THREE.DirectionalLight(0xfff1dc, 4.2);
  key.position.set(18, 26, 10);
  scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(0x8eb4ff, 0.85);
  scene.add(rim);

  const POOL = 40;
  const SPACING = 2.5;
  const ARCHES = quality === "low" ? 3 : 5;
  const vineCount = quality === "low" ? 0 : 10;
  const runeCount = quality === "low" ? 4 : 7;
  const segS = new Float32Array(POOL);
  const archS = new Float32Array(ARCHES);
  const archStep = SPACING * 8;
  const dummy = new THREE.Object3D();
  const basis = makeBasis();
  const color = new THREE.Color();
  const slab = new THREE.InstancedMesh(new THREE.BoxGeometry(4.4, 0.72, 1.7), stone, POOL);
  const pillar = new THREE.InstancedMesh(new THREE.BoxGeometry(0.42, 1, 0.42), stone, POOL);
  const rubble = new THREE.InstancedMesh(new THREE.BoxGeometry(0.7, 0.28, 0.55), stone, 8);
  const vineMat = new THREE.MeshStandardMaterial({ color: 0x3f6a38, roughness: 0.85 });
  const vines = vineCount > 0 ? new THREE.InstancedMesh(new THREE.SphereGeometry(0.14, 5, 4), vineMat, vineCount) : null;
  const runeMat = new THREE.MeshBasicMaterial({
    map: runeTexture(),
    color: 0xbffff0,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  runeMat.toneMapped = false;
  const runes = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.7, 0.7), runeMat, runeCount);
  const arches = new THREE.InstancedMesh(new THREE.TorusGeometry(4.8, 0.32, 8, 14, Math.PI), stone, ARCHES);
  const causeway = vines ? [slab, pillar, rubble, vines, runes, arches] : [slab, pillar, rubble, runes, arches];
  for (const mesh of causeway) {
    mesh.frustumCulled = false;
    scene.add(mesh);
  }
  const runeOf = new Int8Array(POOL).fill(-1);
  for (let i = 2, slot = 0; i < POOL && slot < runeCount; i += 6, slot += 1) runeOf[i] = slot;

  function hideInstance(mesh: THREE.InstancedMesh, index: number) {
    dummy.position.set(0, -80, 0);
    dummy.quaternion.identity();
    dummy.scale.set(0, 0, 0);
    dummy.updateMatrix();
    mesh.setMatrixAt(index, dummy.matrix);
  }

  function layoutSegment(index: number) {
    const along = segS[index];
    const gap = index % 13 === 8;
    fillBasis(along, basis);
    if (gap) hideInstance(slab, index);
    else {
      const crumble = hash01(index + 4) > 0.86;
      dummy.position.copy(basis.pos).addScaledVector(basis.up, -0.2);
      if (crumble) dummy.position.addScaledVector(basis.right, (hash01(index) - 0.5) * 0.8);
      dummy.quaternion.copy(basis.quat);
      dummy.scale.set(crumble ? 0.72 : 1, 1, crumble ? 0.8 : 1);
      if (crumble) dummy.rotateZ((hash01(index + 1) - 0.5) * 0.4);
      dummy.updateMatrix();
      slab.setMatrixAt(index, dummy.matrix);
    }
    const showPillar = !gap && index % 4 === 0 && hash01(index + 9) > 0.15;
    const vineSlot = (index / 4) | 0;
    if (!showPillar) {
      hideInstance(pillar, index);
      if (vines && index % 4 === 0 && vineSlot < vineCount) hideInstance(vines, vineSlot);
    } else {
      const height = 2.4 + hash01(index + 6) * 2.2;
      const side = index % 8 === 0 ? 1 : -1;
      dummy.position.copy(basis.pos).addScaledVector(basis.right, side * 3.6).addScaledVector(basis.up, height / 2);
      dummy.quaternion.copy(basis.quat);
      dummy.scale.set(1, height, 1);
      dummy.updateMatrix();
      pillar.setMatrixAt(index, dummy.matrix);
      if (vines && vineSlot < vineCount) {
          dummy.position.copy(basis.pos).addScaledVector(basis.right, side * 3.55).addScaledVector(basis.up, height - 0.45);
          dummy.quaternion.identity();
          dummy.scale.setScalar(0.9 + hash01(index) * 0.4);
          dummy.updateMatrix();
          vines.setMatrixAt(vineSlot, dummy.matrix);
      }
    }
    const runeSlot = runeOf[index];
    if (runeSlot >= 0) {
      if (gap) hideInstance(runes, runeSlot);
      else {
        dummy.position.copy(basis.pos).addScaledVector(basis.up, 0.2);
        dummy.quaternion.copy(basis.quat);
        dummy.rotateX(-Math.PI / 2);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        runes.setMatrixAt(runeSlot, dummy.matrix);
      }
    }
    if (index % 5 === 3) {
      const rubbleSlot = (index / 5) | 0;
      if (rubbleSlot < rubble.count) {
        if (hash01(index + 15) > 0.55) {
          dummy.position.copy(basis.pos).addScaledVector(basis.right, (hash01(index) - 0.5) * 3).addScaledVector(basis.up, 0.05);
          dummy.quaternion.copy(basis.quat);
          dummy.rotateX(0.8);
          dummy.scale.set(1, 1, 1);
          dummy.updateMatrix();
          rubble.setMatrixAt(rubbleSlot, dummy.matrix);
        } else hideInstance(rubble, rubbleSlot);
      }
    }
  }

  function layoutArch(index: number) {
    fillBasis(archS[index], basis);
    dummy.position.copy(basis.pos).addScaledVector(basis.up, 0.05);
    dummy.quaternion.copy(basis.quat);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    arches.setMatrixAt(index, dummy.matrix);
  }

  for (let i = 0; i < POOL; i += 1) {
    segS[i] = 16 + i * SPACING;
    layoutSegment(i);
    color.setRGB(0.46 + hash01(i) * 0.16, 0.44 + hash01(i + 2) * 0.12, 0.4);
    slab.setColorAt(i, color);
    color.setRGB(0.62, 0.6, 0.56);
    pillar.setColorAt(i, color);
  }
  for (let i = 0; i < ARCHES; i += 1) {
    archS[i] = 34 + i * archStep;
    layoutArch(i);
  }
  for (const mesh of causeway) {
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }

  const shaft = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 14),
    new THREE.MeshBasicMaterial({
      map: shaftTexture(),
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    }),
  );
  const shaftTilt = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.4);
  scene.add(shaft);

  const contact = new THREE.Mesh(
    new THREE.CircleGeometry(1.25, 14),
    new THREE.MeshBasicMaterial({ color: 0x05060c, transparent: true, opacity: 0.42, depthWrite: false }),
  );
  scene.add(contact);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), quality === "high" ? 0.42 : quality === "medium" ? 0.3 : 0.24, 0.4, 0.82);
  composer.addPass(bloom);
  const grade = new ShaderPass(GradeShader);
  grade.enabled = quality === "high";
  composer.addPass(grade);

  const shipBasis = makeBasis();
  const shipPos = new THREE.Vector3();
  const camPos = new THREE.Vector3();
  const look = new THREE.Vector3();
  const desired = new THREE.Vector3();
    const tipA = new THREE.Vector3();
  let last = 0;
  let primed = false;
  let trailPrimed = false;
  let tier: FlightQuality = quality;
  let windowMs = 0;
  let windowSum = 0;
  let windowFrames = 0;
  const lockQuality = new URLSearchParams(window.location.search).get("adapt") === "0";
  const flames = ship.userData.flames as THREE.Sprite[];
  const flameCones = ship.userData.flameCones as THREE.Mesh[];
  const flameLight = ship.userData.flameLight as THREE.PointLight;
  const tips = ship.userData.tips as THREE.Object3D[];
  const trailLen = 18;
  const trailA = new Float32Array(trailLen * 3);
  const trailGeoA = new THREE.BufferGeometry();
  const attrA = new THREE.BufferAttribute(trailA, 3);
  trailGeoA.setAttribute("position", attrA);
  const trailMat = new THREE.LineBasicMaterial({ color: 0xffc48a, transparent: true, opacity: 0.9 });
  scene.add(new THREE.Line(trailGeoA, trailMat));

  function pushTrail(data: Float32Array, attr: THREE.BufferAttribute, point: THREE.Vector3) {
    data.copyWithin(3, 0, (trailLen - 1) * 3);
    data[0] = point.x;
    data[1] = point.y;
    data[2] = point.z;
    attr.needsUpdate = true;
  }

  function fillTrail(data: Float32Array, attr: THREE.BufferAttribute, point: THREE.Vector3) {
    for (let p = 0; p < trailLen; p += 1) {
      data[p * 3] = point.x;
      data[p * 3 + 1] = point.y;
      data[p * 3 + 2] = point.z;
    }
    attr.needsUpdate = true;
  }

  function recycle(camS: number) {
    const span = POOL * SPACING;
    let dirty = false;
    for (let i = 0; i < POOL; i += 1) {
      if (segS[i] < camS - SPACING * 6) {
        segS[i] += span;
        layoutSegment(i);
        dirty = true;
      }
    }
    if (dirty) {
      slab.instanceMatrix.needsUpdate = true;
      pillar.instanceMatrix.needsUpdate = true;
      rubble.instanceMatrix.needsUpdate = true;
      if (vines) vines.instanceMatrix.needsUpdate = true;
      runes.instanceMatrix.needsUpdate = true;
    }
    const archSpan = ARCHES * archStep;
    let archDirty = false;
    for (let i = 0; i < ARCHES; i += 1) {
      if (archS[i] < camS - archStep) {
        archS[i] += archSpan;
        layoutArch(i);
        archDirty = true;
      }
    }
    if (archDirty) arches.instanceMatrix.needsUpdate = true;
  }

  function resize() {
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height, false);
    composer.setSize(width, height);
    bloom.setSize(Math.max(1, Math.floor(canvas.width / 2)), Math.max(1, Math.floor(canvas.height / 2)));
    camera.aspect = width / Math.max(1, height);
    camera.updateProjectionMatrix();
  }
  resize();

  function applyTier(next: FlightQuality) {
    tier = next;
    grade.enabled = next === "high";
  }

  function frame(seconds: number): boolean {
    const first = last === 0;
    const dt = Math.min(0.05, first ? 0.016 : seconds - last);
    last = seconds;
    if (!lockQuality && tier !== "low" && !first) {
      windowMs += dt * 1000;
      windowSum += dt * 1000;
      windowFrames += 1;
      if (windowMs >= 500) {
        const next = nextQualityTier(tier, windowSum / windowFrames);
        if (next !== tier) applyTier(next);
        windowMs = 0;
        windowSum = 0;
        windowFrames = 0;
      }
    }

    const dive = THREE.MathUtils.smoothstep(seconds, FLIGHT_SECONDS - 1.15, FLIGHT_SECONDS);
    const s = distanceAt(seconds) + dive * dive * 28;
    fillBasis(s, shipBasis);
    shipPos.copy(shipBasis.pos).addScaledVector(shipBasis.up, 1.05 - dive * 1.6);
    ship.position.copy(shipPos);
    ship.quaternion.copy(shipBasis.quat);
    ship.rotateX(dive * 0.85);
    ship.rotateZ(shipBasis.bank * 0.25);
    recycle(s);

    const pulse = 0.82 + Math.sin(seconds * 28) * 0.2 + dive * 0.45;
    for (let i = 0; i < flames.length; i += 1) flames[i].scale.setScalar((0.38 + i * 0.18) * pulse);
    flameCones[0].scale.set(pulse, 0.85 + pulse * 0.3, pulse);
    flameCones[1].scale.set(0.9 + pulse * 0.25, 0.9 + pulse * 0.4, 0.9 + pulse * 0.25);
    flameLight.intensity = 4 + pulse * 3;

    if (tips[0]) {
      tips[0].getWorldPosition(tipA);
      if (!trailPrimed) {
        fillTrail(trailA, attrA, tipA);
        trailPrimed = true;
      } else pushTrail(trailA, attrA, tipA);
    }

    const chaseBack = mobile ? 9.4 : 7.8;
    const chaseUp = mobile ? 3.4 : 2.7;
    const chaseSide = mobile ? 1.35 : 1.2;
    desired.copy(shipPos).addScaledVector(shipBasis.forward, -chaseBack).addScaledVector(shipBasis.up, chaseUp - dive * 0.35).addScaledVector(shipBasis.right, chaseSide);
    if (!primed) {
      camPos.copy(desired);
      primed = true;
    } else camPos.lerp(desired, 1 - Math.exp(-6 * dt));
    look.copy(shipPos).addScaledVector(shipBasis.forward, 2.4 + dive * 5).addScaledVector(shipBasis.up, 0.2 - dive * 1.5);
    camera.position.copy(camPos);
    camera.up.copy(shipBasis.up);
    const nextFov = (mobile ? 40 : 34) + dive * 12;
    if (Math.abs(camera.fov - nextFov) > 0.2) {
      camera.fov = nextFov;
      camera.updateProjectionMatrix();
    }
    camera.lookAt(look);

    key.position.copy(shipPos).add(keyOffset);
    key.target.position.copy(shipPos);
    rim.position.copy(shipPos).add(rimOffset);
    shaft.position.copy(shipPos).add(shaftOffset);
    shaft.lookAt(shipPos);
    shaft.quaternion.multiply(shaftTilt);
    contact.position.copy(shipPos).addScaledVector(shipBasis.up, -0.62);
    contact.quaternion.setFromUnitVectors(discNormal, shipBasis.up);

    if (grade.enabled) {
      grade.uniforms.time.value = seconds;
      grade.uniforms.amount.value = 1 + dive * 1.4;
    }
    bloom.strength = (tier === "high" ? 0.42 : tier === "medium" ? 0.3 : 0.24) + dive * 0.55;

    composer.render();
    return seconds >= FLIGHT_SECONDS;
  }

  renderer.compile(scene, camera);
  const gradeOn = grade.enabled;
  grade.enabled = true;
  composer.render();
  grade.enabled = gradeOn;
  composer.render();

  function dispose() {
    composer.dispose();
    envTex.dispose();
    pmrem.dispose();
    renderer.dispose();
    const seen = new Set<object>();
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.geometry && !seen.has(mesh.geometry)) {
        seen.add(mesh.geometry);
        mesh.geometry.dispose();
      }
      const material = mesh.material;
      const list = Array.isArray(material) ? material : material ? [material] : [];
      for (const item of list) {
        if (seen.has(item)) continue;
        seen.add(item);
        item.dispose();
      }
    });
  }

  return { frame, resize, dispose };
}
