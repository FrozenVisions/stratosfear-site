import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";

/**
 * Original causeway flight. Ship, stone, runes and sky are generated here.
 * Not Temple Run geometry and not a film asset. three.js and its post passes are MIT.
 * RoomEnvironment is only a lighting probe.
 */

export const FLIGHT_SECONDS = 8.6;

export type FlightQuality = "high" | "medium" | "low";

export type FlightScene = {
  frame: (seconds: number) => boolean;
  resize: () => void;
  dispose: () => void;
};

const PATH_END = 420;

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
  for (let i = 0; i < 5; i += 1) {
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
  tex.anisotropy = 8;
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
      const h = height[y * size + x];
      const i = (y * size + x) * 4;
      const tone = 28 + h * 36;
      const lichen = h < 0.38 ? 18 : 0;
      image.data[i] = tone * 0.78;
      image.data[i + 1] = tone * 0.8 + lichen;
      image.data[i + 2] = tone * 0.74 + lichen * 0.3;
      image.data[i + 3] = 255;
      const xl = height[y * size + Math.max(0, x - 1)];
      const xr = height[y * size + Math.min(size - 1, x + 1)];
      const yu = height[Math.max(0, y - 1) * size + x];
      const yd = height[Math.min(size - 1, y + 1) * size + x];
      const nx = (xl - xr) * 3.2;
      const ny = (yu - yd) * 3.2;
      const len = Math.hypot(nx, ny, 1);
      nimage.data[i] = (nx / len) * 127 + 128;
      nimage.data[i + 1] = (ny / len) * 127 + 128;
      nimage.data[i + 2] = (1 / len) * 127 + 128;
      nimage.data[i + 3] = 255;
      const roughV = 150 + (1 - h) * 90;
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
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No 2D context");
  ctx.fillStyle = "#d5dbe6";
  ctx.fillRect(0, 0, size, size);
  for (let y = 0; y < 8; y += 1) {
    for (let x = 0; x < 4; x += 1) {
      const px = 16 + x * 124;
      const py = 12 + y * 62;
      ctx.fillStyle = (x + y) % 2 === 0 ? "#e7edf5" : "#c5cedb";
      ctx.fillRect(px, py, 108, 48);
      ctx.strokeStyle = "#2a313c";
      ctx.lineWidth = 3;
      ctx.strokeRect(px, py, 108, 48);
    }
  }
  ctx.fillStyle = "#c6a36a";
  ctx.fillRect(0, size * 0.46, size, 6);
  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rctx = roughCanvas.getContext("2d");
  if (!rctx) throw new Error("No 2D context");
  rctx.fillStyle = "#9a9a9a";
  rctx.fillRect(0, 0, size, size);
  rctx.strokeStyle = "#e8e8e8";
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
  return 28 + 16 * t + 1.7 * t * t;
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
  basis.quat.setFromRotationMatrix(new THREE.Matrix4().makeBasis(basis.right, basis.up, basis.forward));
}

function buildShip(quality: FlightQuality, glow: THREE.Texture, hullMap: THREE.Texture, hullRough: THREE.Texture): THREE.Group {
  const ship = new THREE.Group();
  const body = new THREE.Group();
  body.rotation.y = Math.PI;
  ship.add(body);

  const metal = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: hullMap,
    roughnessMap: hullRough,
    metalness: 0.86,
    roughness: 0.32,
    emissive: 0x334050,
    emissiveIntensity: 0.35,
  });
  const metalDark = new THREE.MeshStandardMaterial({
    color: 0x6e7888,
    metalness: 0.84,
    roughness: 0.42,
  });
  const nozzleMat = new THREE.MeshBasicMaterial({ color: 0xffe0b0 });
  nozzleMat.toneMapped = false;
  const canopyMat = new THREE.MeshStandardMaterial({
    color: 0x101820,
    metalness: 0.15,
    roughness: 0.04,
    emissive: 0x1a4060,
    emissiveIntensity: 0.6,
  });

  const profile = [
    new THREE.Vector2(0.015, -1.05),
    new THREE.Vector2(0.16, -0.82),
    new THREE.Vector2(0.28, -0.4),
    new THREE.Vector2(0.3, 0.05),
    new THREE.Vector2(0.24, 0.45),
    new THREE.Vector2(0.14, 0.82),
    new THREE.Vector2(0.02, 1.05),
  ];
  const hull = new THREE.Mesh(new THREE.LatheGeometry(profile, quality === "low" ? 18 : 32), metal);
  hull.rotation.x = -Math.PI / 2;
  hull.castShadow = quality === "high";
  body.add(hull);

  const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 12), canopyMat);
  canopy.scale.set(0.72, 0.5, 1.15);
  canopy.position.set(0, 0.16, -0.28);
  body.add(canopy);

  const wingGeo = new THREE.BoxGeometry(1.7, 0.045, 0.55);
  wingGeo.translate(1.05, 0, 0.02);
  const wingL = new THREE.Mesh(wingGeo, metalDark);
  wingL.position.set(0.08, 0, 0.05);
  wingL.rotation.z = 0.08;
  wingL.rotation.y = 0.35;
  const wingR = new THREE.Mesh(wingGeo, metalDark);
  wingR.position.set(-0.08, 0, 0.05);
  wingR.rotation.z = -0.08;
  wingR.rotation.y = -0.35;
  wingR.scale.x = -1;
  body.add(wingL, wingR);

  const nacelleGeo = new THREE.CylinderGeometry(0.09, 0.12, 0.55, 16);
  nacelleGeo.rotateX(Math.PI / 2);
  const tips: THREE.Object3D[] = [];
  for (const side of [-1, 1]) {
    const nacelle = new THREE.Mesh(nacelleGeo, metal);
    nacelle.position.set(side * 0.28, -0.02, 0.62);
    const nozzle = new THREE.Mesh(new THREE.CircleGeometry(0.075, 16), nozzleMat);
    nozzle.position.set(side * 0.28, -0.02, 0.92);
    const flare = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glow,
        color: 0xffb15a,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    flare.position.set(side * 0.28, -0.02, 1.02);
    flare.scale.set(0.55, 0.55, 1);
    const tip = new THREE.Mesh(
      new THREE.SphereGeometry(0.035, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xd7f4ff }),
    );
    tip.material.toneMapped = false;
    tip.position.set(side * 1.85, 0.04, 0.08);
    tips.push(tip);
    body.add(nacelle, nozzle, flare, tip);
  }

  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.22, 0.32), metalDark);
  fin.position.set(0, 0.18, 0.55);
  body.add(fin);
  if (quality !== "low") {
    const engineLight = new THREE.PointLight(0xffb15a, quality === "high" ? 12 : 5, 6, 2);
    engineLight.position.set(0, 0, 1.05);
    body.add(engineLight);
  }
  ship.userData.glows = body.children.filter((child) => child instanceof THREE.Sprite);
  ship.userData.tips = tips;
  ship.scale.setScalar(2.5);
  return ship;
}

export function createFlight(canvas: HTMLCanvasElement, quality: FlightQuality): FlightScene {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: quality !== "low",
    powerPreference: "high-performance",
    stencil: false,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.28;
  renderer.setClearColor(0x070814, 1);
  let pixelRatio = quality === "high" ? Math.min(window.devicePixelRatio || 1, 1.5) : quality === "medium" ? Math.min(window.devicePixelRatio || 1, 1.15) : 1;
  renderer.setPixelRatio(pixelRatio);
  const shadows = quality === "high";
  renderer.shadowMap.enabled = shadows;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0c1020, quality === "low" ? 0.012 : 0.0065);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const texSize = quality === "high" ? 384 : 256;
  const stoneMaps = stoneTextures(texSize);
  const stone = new THREE.MeshStandardMaterial({
    map: stoneMaps.map,
    normalMap: stoneMaps.normal,
    roughnessMap: stoneMaps.rough,
    normalScale: new THREE.Vector2(1.35, 1.35),
    color: 0xffffff,
    roughness: 0.92,
    metalness: 0.04,
  });
  const hull = hullTextures();
  const glow = glowTexture();
  const ship = buildShip(quality, glow, hull.map, hull.rough);
  scene.add(ship);

  const camera = new THREE.PerspectiveCamera(46, 1, 0.05, 800);
  scene.add(camera);

  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(90, 32, 20),
    new THREE.MeshBasicMaterial({ map: nebulaTexture(), side: THREE.BackSide, depthWrite: false }),
  );
  sky.material.fog = false;
  sky.frustumCulled = false;
  camera.add(sky);

  const planet = new THREE.Mesh(
    new THREE.SphereGeometry(4.2, 32, 24),
    new THREE.MeshBasicMaterial({ map: planetTexture() }),
  );
  planet.material.fog = false;
  planet.position.set(22, 14, -48);
  camera.add(planet);

  const starCount = quality === "low" ? 400 : 900;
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
  key.castShadow = shadows;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 40;
  key.shadow.camera.left = -8;
  key.shadow.camera.right = 8;
  key.shadow.camera.top = 8;
  key.shadow.camera.bottom = -8;
  key.shadow.bias = -0.0005;
  scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(0x8eb4ff, 0.85);
  scene.add(rim);

  const spacing = 2.35;
  const count = Math.floor(PATH_END / spacing);
  const slab = new THREE.InstancedMesh(new THREE.BoxGeometry(4.4, 0.72, 1.7), stone, count);
  slab.receiveShadow = shadows;
  const pillar = new THREE.InstancedMesh(new THREE.BoxGeometry(0.42, 1, 0.42), stone, count);
  const rubble = new THREE.InstancedMesh(new THREE.BoxGeometry(0.7, 0.28, 0.55), stone, 40);
  scene.add(slab, pillar, rubble);
  const vineMat = new THREE.MeshStandardMaterial({ color: 0x3f6a38, roughness: 0.85 });
  const vines = new THREE.InstancedMesh(new THREE.SphereGeometry(0.12, 6, 5), vineMat, 80);
  scene.add(vines);
  const runeMat = new THREE.MeshBasicMaterial({
    map: runeTexture(),
    color: 0xbffff0,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  runeMat.toneMapped = false;
  const runes: THREE.Mesh[] = [];
  const archGeo = new THREE.TorusGeometry(4.8, 0.32, 10, 20, Math.PI);
  const arches: THREE.Mesh[] = [];

  const dummy = new THREE.Object3D();
  const basis = makeBasis();
  const color = new THREE.Color();
  let slabN = 0;
  let pillarN = 0;
  let rubbleN = 0;
  let vineN = 0;

  for (let i = 0; i < count; i += 1) {
    const s = 8 + i * spacing;
    const gap = i % 13 === 8;
    fillBasis(s, basis);
    if (!gap) {
      const crumble = hash01(i + 4) > 0.86;
      dummy.position.copy(basis.pos).addScaledVector(basis.up, -0.2);
      if (crumble) dummy.position.addScaledVector(basis.right, (hash01(i) - 0.5) * 0.8);
      dummy.quaternion.copy(basis.quat);
      dummy.scale.set(crumble ? 0.72 : 1, 1, crumble ? 0.8 : 1);
      if (crumble) dummy.rotateZ((hash01(i + 1) - 0.5) * 0.4);
      dummy.updateMatrix();
      slab.setMatrixAt(slabN, dummy.matrix);
      color.setRGB(0.72 + hash01(i) * 0.2, 0.7 + hash01(i + 2) * 0.16, 0.64);
      slab.setColorAt(slabN, color);
      slabN += 1;
      if (i % 17 === 3) {
        const rune = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), runeMat);
        rune.position.copy(basis.pos).addScaledVector(basis.up, 0.06);
        rune.quaternion.copy(basis.quat);
        rune.rotateX(-Math.PI / 2);
        scene.add(rune);
        runes.push(rune);
      }
    }
    if (i % 4 === 0 && hash01(i + 9) > 0.15) {
      const height = 2.4 + hash01(i + 6) * 2.2;
      const side = i % 8 === 0 ? 1 : -1;
      dummy.position.copy(basis.pos).addScaledVector(basis.right, side * 3.6).addScaledVector(basis.up, height / 2);
      dummy.quaternion.copy(basis.quat);
      dummy.scale.set(1, height, 1);
      dummy.rotation.set(0, 0, 0);
      dummy.quaternion.copy(basis.quat);
      dummy.updateMatrix();
      pillar.setMatrixAt(pillarN, dummy.matrix);
      color.setRGB(0.62, 0.6, 0.56);
      pillar.setColorAt(pillarN, color);
      pillarN += 1;
      if (hash01(i + 12) > 0.45 && vineN < 76) {
        for (let v = 0; v < 4; v += 1) {
          dummy.position
            .copy(basis.pos)
            .addScaledVector(basis.right, side * 3.6)
            .addScaledVector(basis.up, height - 0.3 - v * 0.35)
            .addScaledVector(basis.forward, (hash01(i + v) - 0.5) * 0.3);
          dummy.quaternion.identity();
          dummy.scale.setScalar(0.7 + v * 0.15);
          dummy.updateMatrix();
          vines.setMatrixAt(vineN, dummy.matrix);
          vineN += 1;
        }
      }
    }
    if (i % 18 === 0) {
      const arch = new THREE.Mesh(archGeo, stone);
      arch.position.copy(basis.pos).addScaledVector(basis.up, 0.05);
      arch.quaternion.copy(basis.quat);
      scene.add(arch);
      arches.push(arch);
    }
    if (hash01(i + 15) > 0.92 && rubbleN < 40) {
      dummy.position.copy(basis.pos).addScaledVector(basis.right, (hash01(i) - 0.5) * 3).addScaledVector(basis.up, 0.05);
      dummy.quaternion.copy(basis.quat);
      dummy.rotateX(0.8);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      rubble.setMatrixAt(rubbleN, dummy.matrix);
      rubbleN += 1;
    }
  }
  slab.count = slabN;
  pillar.count = pillarN;
  rubble.count = rubbleN;
  vines.count = vineN;
  for (const mesh of [slab, pillar, rubble, vines]) {
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }

  const shaftMat = new THREE.MeshBasicMaterial({
    map: shaftTexture(),
    transparent: true,
    opacity: 0.14,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  });
  const shafts: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i += 1) {
    const shaft = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 14), shaftMat);
    scene.add(shaft);
    shafts.push(shaft);
  }

  let composer: EffectComposer | null = null;
  let bloom: UnrealBloomPass | null = null;
  let grade: ShaderPass | null = null;
  if (quality !== "low") {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(512, 512), quality === "high" ? 0.62 : 0.35, 0.45, 0.78);
    composer.addPass(bloom);
    grade = new ShaderPass(GradeShader);
    composer.addPass(grade);
  }

  const shipBasis = makeBasis();
  const camPos = new THREE.Vector3();
  const look = new THREE.Vector3();
  const desired = new THREE.Vector3();
  let last = 0;
  let primed = false;
  let slowFrames = 0;
  let direct = quality === "low";
  const trailLen = 18;
  const trailA = Array.from({ length: trailLen }, () => new THREE.Vector3());
  const trailB = Array.from({ length: trailLen }, () => new THREE.Vector3());
  const trailGeoA = new THREE.BufferGeometry().setFromPoints(trailA);
  const trailGeoB = new THREE.BufferGeometry().setFromPoints(trailB);
  const trailMat = new THREE.LineBasicMaterial({ color: 0xffc48a, transparent: true, opacity: 0.85 });
  const lineA = new THREE.Line(trailGeoA, trailMat);
  const lineB = new THREE.Line(trailGeoB, trailMat.clone());
  scene.add(lineA, lineB);
  const tipWorld = new THREE.Vector3();

  function resize() {
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height, false);
    composer?.setSize(width, height);
    camera.aspect = width / Math.max(1, height);
    camera.updateProjectionMatrix();
  }
  resize();

  function degrade() {
    direct = true;
    pixelRatio = 1;
    renderer.setPixelRatio(1);
    renderer.shadowMap.enabled = false;
    key.castShadow = false;
    resize();
  }

  function frame(seconds: number): boolean {
    const dt = Math.min(0.05, last ? seconds - last : 0.016);
    last = seconds;
    if (!direct && dt > 0.034) slowFrames += 1;
    else slowFrames = Math.max(0, slowFrames - 1);
    if (slowFrames > 10) degrade();

    const dive = THREE.MathUtils.smoothstep(seconds, FLIGHT_SECONDS - 1.5, FLIGHT_SECONDS);
    const s = distanceAt(seconds) + dive * dive * 28;
    fillBasis(s, shipBasis);
    const shipPos = shipBasis.pos.clone().addScaledVector(shipBasis.up, 0.78 - dive * 1.6);
    ship.position.copy(shipPos);
    ship.quaternion.copy(shipBasis.quat);
    ship.rotateX(dive * 0.85);
    ship.rotateZ(shipBasis.bank * 0.25);

    const glows = ship.userData.glows as THREE.Sprite[];
    const pulse = 0.85 + Math.sin(seconds * 34) * 0.16 + dive * 0.8;
    for (const flare of glows) flare.scale.setScalar(0.62 * pulse);

    const tips = ship.userData.tips as THREE.Object3D[];
    tips.forEach((tip, index) => {
      tip.getWorldPosition(tipWorld);
      const trail = index === 0 ? trailA : trailB;
      for (let p = trail.length - 1; p > 0; p -= 1) trail[p].copy(trail[p - 1]);
      trail[0].copy(tipWorld);
    });
    trailGeoA.setFromPoints(trailA);
    trailGeoB.setFromPoints(trailB);

    desired.copy(shipPos).addScaledVector(shipBasis.forward, -3.35).addScaledVector(shipBasis.up, 0.95 - dive * 0.25);
    if (!primed) {
      camPos.copy(desired);
      primed = true;
    } else camPos.lerp(desired, 1 - Math.exp(-7 * dt));
    look.copy(shipPos).addScaledVector(shipBasis.forward, 2.5 + dive * 5).addScaledVector(shipBasis.up, 0.95 - dive * 1.6);
    camera.position.copy(camPos);
    camera.up.copy(shipBasis.up);
    const nextFov = 42 + dive * 14;
    if (Math.abs(camera.fov - nextFov) > 0.2) {
      camera.fov = nextFov;
      camera.updateProjectionMatrix();
    }
    camera.lookAt(look);

    key.position.copy(shipPos).add(new THREE.Vector3(8, 14, 6));
    key.target.position.copy(shipPos);
    rim.position.copy(shipPos).add(new THREE.Vector3(-10, 4, -6));
    shafts.forEach((shaft, index) => {
      shaft.position.copy(shipPos).add(new THREE.Vector3(-2 + index * 2.2, 6, -4 - index));
      shaft.lookAt(shipPos.x, shipPos.y, shipPos.z);
      shaft.rotateX(0.4);
    });

    if (grade) {
      grade.uniforms.time.value = seconds;
      grade.uniforms.amount.value = 1 + dive * 1.4;
    }
    if (bloom) bloom.strength = (quality === "high" ? 0.62 : 0.35) + dive * 1.5;

    if (composer && !direct) composer.render();
    else renderer.render(scene, camera);
    return seconds >= FLIGHT_SECONDS;
  }

  function dispose() {
    composer?.dispose();
    renderer.dispose();
    pmrem.dispose();
    envTex.dispose();
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      const material = mesh.material;
      if (Array.isArray(material)) material.forEach((item) => item.dispose());
      else if (material && "dispose" in material) material.dispose();
    });
  }

  return { frame, resize, dispose };
}
