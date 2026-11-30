import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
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
  tex.anisotropy = 2;
  return tex;
}

function stoneTexture(size: number): THREE.CanvasTexture {
  const color = document.createElement("canvas");
  color.width = size;
  color.height = size;
  const cctx = color.getContext("2d");
  if (!cctx) throw new Error("No 2D context");
  const image = cctx.createImageData(size, size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const u = x / size;
      const v = y / size;
      let h = fbm(u * 3.2, v * 3.2) * 0.65 + fbm(u * 11, v * 9) * 0.35;
      const groove = Math.abs(Math.sin(u * Math.PI * 14) * Math.sin(v * Math.PI * 6));
      if (groove < 0.12) h *= 0.35;
      const crack = Math.abs(valueNoise(u * 7.5, v * 2.4) * 2 - 1);
      if (crack > 0.9) h *= 0.25;
      const i = (y * size + x) * 4;
      const tone = 118 + h * 48;
      image.data[i] = tone * 0.92;
      image.data[i + 1] = tone * 0.9;
      image.data[i + 2] = tone * 0.84;
      image.data[i + 3] = 255;
    }
  }
  cctx.putImageData(image, 0, 0);
  const map = canvasTex(color, true);
  map.repeat.set(2.2, 1.4);
  return map;
}

function hullTextures(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No 2D context");
  const wash = ctx.createLinearGradient(0, 0, 0, size);
  wash.addColorStop(0, "#e7edf4");
  wash.addColorStop(0.45, "#c3ccd8");
  wash.addColorStop(1, "#7d8796");
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, size, size);
  for (let y = 0; y < 8; y += 1) {
    for (let x = 0; x < 4; x += 1) {
      const px = 16 + x * 124;
      const py = 12 + y * 62;
      ctx.fillStyle = (x + y) % 2 === 0 ? "#d7e0ea" : "#b4c0ce";
      ctx.fillRect(px, py, 108, 48);
      ctx.strokeStyle = "#2a313c";
      ctx.lineWidth = 3;
      ctx.strokeRect(px, py, 108, 48);
    }
  }
  ctx.fillStyle = "#c6a36a";
  ctx.fillRect(0, size * 0.46, size, 6);
  return canvasTex(canvas, true);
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
const scratchScale = new THREE.Vector3(1, 1, 1);
const scratchQuat = new THREE.Quaternion();
const scratchEuler = new THREE.Euler();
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

function plainGeometry(geo: THREE.BufferGeometry): THREE.BufferGeometry {
  const next = geo.index ? geo.toNonIndexed() : geo.clone();
  for (const name of Object.keys(next.attributes)) {
    if (name !== "position" && name !== "normal" && name !== "uv") next.deleteAttribute(name);
  }
  return next;
}

function bakeGeometry(geo: THREE.BufferGeometry, position: THREE.Vector3, rotation: THREE.Euler, scale: THREE.Vector3): THREE.BufferGeometry {
  const baked = geo.clone();
  scratchQuat.setFromEuler(rotation);
  baked.applyMatrix4(basisMatrix.compose(position, scratchQuat, scale));
  return baked;
}

function buildShip(quality: FlightQuality, glow: THREE.Texture, hullMap: THREE.Texture): THREE.Group {
  const ship = new THREE.Group();
  const body = new THREE.Group();
  body.rotation.y = Math.PI;
  ship.add(body);

  const metal = new THREE.MeshLambertMaterial({ color: 0xffffff, map: hullMap });
  const metalDark = new THREE.MeshLambertMaterial({ color: 0x9aa3b2 });
  const nozzleMat = new THREE.MeshBasicMaterial({ color: 0xffe0b0 });
  nozzleMat.toneMapped = false;
  const canopyMat = new THREE.MeshLambertMaterial({ color: 0x1c4d68 });

  const profile = [
    new THREE.Vector2(0.02, -1.08),
    new THREE.Vector2(0.1, -0.92),
    new THREE.Vector2(0.2, -0.62),
    new THREE.Vector2(0.3, -0.28),
    new THREE.Vector2(0.32, 0.02),
    new THREE.Vector2(0.26, 0.28),
    new THREE.Vector2(0.2, 0.48),
    new THREE.Vector2(0.12, 0.78),
    new THREE.Vector2(0.03, 1.08),
  ];
  const hullGeo = new THREE.LatheGeometry(profile, quality === "low" ? 20 : 32);
  hullGeo.rotateX(-Math.PI / 2);
  const nacelleGeo = new THREE.CylinderGeometry(0.09, 0.12, 0.55, quality === "low" ? 8 : 12);
  nacelleGeo.rotateX(Math.PI / 2);
  const leftNacelle = nacelleGeo.clone();
  leftNacelle.translate(-0.28, -0.02, 0.62);
  const rightNacelle = nacelleGeo.clone();
  rightNacelle.translate(0.28, -0.02, 0.62);
  const metalGeo = mergeGeometries([hullGeo, leftNacelle, rightNacelle].map(plainGeometry));
  if (!metalGeo) throw new Error("Hull merge failed");
  body.add(new THREE.Mesh(metalGeo, metal));

  const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.2, quality === "low" ? 12 : 18, 12), canopyMat);
  canopy.scale.set(0.7, 0.42, 1.25);
  canopy.position.set(0, 0.18, -0.22);
  body.add(canopy);

  const wingShape = new THREE.Shape();
  wingShape.moveTo(0, 0.26);
  wingShape.lineTo(1.55, 0.05);
  wingShape.lineTo(1.15, -0.28);
  wingShape.lineTo(0.08, -0.14);
  wingShape.closePath();
  const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
    depth: 0.03,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.014,
    bevelSegments: 1,
    curveSegments: 1,
  });
  const wingL = bakeGeometry(wingGeo, scratchA.set(0.12, 0.02, 0.02), scratchEuler.set(Math.PI / 2, 0.28, 0), scratchScale.set(1, 1, 1));
  const wingR = bakeGeometry(wingGeo, scratchA.set(-0.12, 0.02, 0.02), scratchEuler.set(Math.PI / 2, -0.28, 0), scratchScale.set(-1, 1, 1));
  const finGeo = new THREE.BoxGeometry(0.02, 0.22, 0.32);
  finGeo.translate(0, 0.18, 0.55);
  const darkGeo = mergeGeometries([wingL, wingR, finGeo].map(plainGeometry));
  if (!darkGeo) throw new Error("Wing merge failed");
  body.add(new THREE.Mesh(darkGeo, metalDark));

  const tips: THREE.Object3D[] = [];
  const nozzleGeo = new THREE.CircleGeometry(0.075, 10);
  const tipGeo = new THREE.SphereGeometry(0.035, 6, 6);
  const tipMat = new THREE.MeshBasicMaterial({ color: 0xd7f4ff });
  tipMat.toneMapped = false;
  for (const side of [-1, 1]) {
    const nozzle = new THREE.Mesh(nozzleGeo, nozzleMat);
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
    const tip = new THREE.Mesh(tipGeo, tipMat);
    tip.position.set(side * 1.85, 0.04, 0.08);
    tips.push(tip);
    body.add(nozzle, flare, tip);
  }
  ship.userData.glows = body.children.filter((child) => child instanceof THREE.Sprite);
  ship.userData.tips = tips;
  ship.scale.setScalar(2.5);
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
  renderer.toneMappingExposure = 1.28;
  renderer.setClearColor(0x070814, 1);
  const mobile = Math.min(window.innerWidth, window.innerHeight) < 800;
  let pixelRatio = Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.5);
  renderer.setPixelRatio(pixelRatio);
  renderer.shadowMap.enabled = false;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x1a2230, 48, quality === "low" ? 160 : 240);

  const texSize = quality === "low" ? 96 : 160;
  const stone = new THREE.MeshLambertMaterial({ map: stoneTexture(texSize), color: 0xffffff });
  const glow = glowTexture();
  const ship = buildShip(quality, glow, hullTextures());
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
  planet.material.depthTest = false;
  planet.renderOrder = 1;
  planet.position.set(14, 8, -18);
  planet.scale.setScalar(0.42);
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

  scene.add(new THREE.HemisphereLight(0xd5e2f4, 0x3a342c, 1.15));
  const key = new THREE.DirectionalLight(0xfff1dc, 2.8);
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
  const vineMat = new THREE.MeshLambertMaterial({ color: 0x3f6a38 });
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
    color.setRGB(0.72 + hash01(i) * 0.2, 0.7 + hash01(i + 2) * 0.16, 0.64);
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
      opacity: 0.07,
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

  let composer: EffectComposer | null = null;
  let bloom: UnrealBloomPass | null = null;
  let grade: ShaderPass | null = null;
  if (quality !== "low") {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), quality === "high" ? 0.42 : 0.24, 0.4, 0.84);
    composer.addPass(bloom);
    grade = new ShaderPass(GradeShader);
    grade.enabled = quality === "high";
    composer.addPass(grade);
  }

  const shipBasis = makeBasis();
  const shipPos = new THREE.Vector3();
  const camPos = new THREE.Vector3();
  const look = new THREE.Vector3();
  const desired = new THREE.Vector3();
  const tipA = new THREE.Vector3();
  const tipB = new THREE.Vector3();
  let last = 0;
  let primed = false;
  let trailPrimed = false;
  let direct = quality === "low";
  let tier: FlightQuality = quality;
  let windowMs = 0;
  let windowSum = 0;
  let windowFrames = 0;
  const lockQuality = new URLSearchParams(window.location.search).get("adapt") === "0";
  const glows = ship.userData.glows as THREE.Sprite[];
  const tips = ship.userData.tips as THREE.Object3D[];
  const trailLen = 12;
  const trailA = new Float32Array(trailLen * 3);
  const trailB = new Float32Array(trailLen * 3);
  const trailGeoA = new THREE.BufferGeometry();
  const trailGeoB = new THREE.BufferGeometry();
  const attrA = new THREE.BufferAttribute(trailA, 3);
  const attrB = new THREE.BufferAttribute(trailB, 3);
  trailGeoA.setAttribute("position", attrA);
  trailGeoB.setAttribute("position", attrB);
  const trailMat = new THREE.LineBasicMaterial({ color: 0xffc48a, transparent: true, opacity: 0.85 });
  scene.add(new THREE.Line(trailGeoA, trailMat), new THREE.Line(trailGeoB, trailMat));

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
    composer?.setSize(width, height);
    if (bloom) bloom.setSize(Math.max(1, Math.floor(canvas.width / 2)), Math.max(1, Math.floor(canvas.height / 2)));
    camera.aspect = width / Math.max(1, height);
    camera.updateProjectionMatrix();
  }
  resize();

  function applyTier(next: FlightQuality) {
    tier = next;
    direct = next === "low";
    if (grade) grade.enabled = next === "high";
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
    shipPos.copy(shipBasis.pos).addScaledVector(shipBasis.up, 0.78 - dive * 1.6);
    ship.position.copy(shipPos);
    ship.quaternion.copy(shipBasis.quat);
    ship.rotateX(dive * 0.85);
    ship.rotateZ(shipBasis.bank * 0.25);
    recycle(s);

    const pulse = 0.85 + Math.sin(seconds * 34) * 0.16 + dive * 0.8;
    for (let i = 0; i < glows.length; i += 1) glows[i].scale.setScalar(0.62 * pulse);

    if (tips.length > 1) {
      tips[0].getWorldPosition(tipA);
      tips[1].getWorldPosition(tipB);
      if (!trailPrimed) {
        fillTrail(trailA, attrA, tipA);
        fillTrail(trailB, attrB, tipB);
        trailPrimed = true;
      } else {
        pushTrail(trailA, attrA, tipA);
        pushTrail(trailB, attrB, tipB);
      }
    }

    desired.copy(shipPos).addScaledVector(shipBasis.forward, -3.35).addScaledVector(shipBasis.up, 0.95 - dive * 0.25);
    if (!primed) {
      camPos.copy(desired);
      primed = true;
    } else camPos.lerp(desired, 1 - Math.exp(-3.4 * dt));
    look.copy(shipPos).addScaledVector(shipBasis.forward, 2.5 + dive * 5).addScaledVector(shipBasis.up, 0.95 - dive * 1.6);
    camera.position.copy(camPos);
    camera.up.copy(shipBasis.up);
    const nextFov = 42 + dive * 14;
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

    if (grade && grade.enabled) {
      grade.uniforms.time.value = seconds;
      grade.uniforms.amount.value = 1 + dive * 1.4;
    }
    if (bloom && !direct) bloom.strength = (tier === "high" ? 0.42 : 0.24) + dive * 1.05;

    if (composer && !direct) composer.render();
    else renderer.render(scene, camera);
    return seconds >= FLIGHT_SECONDS;
  }

  renderer.compile(scene, camera);
  if (composer && !direct) {
    const gradeOn = grade?.enabled ?? false;
    if (grade) grade.enabled = true;
    composer.render();
    if (grade) grade.enabled = gradeOn;
    composer.render();
  } else renderer.render(scene, camera);

  function dispose() {
    composer?.dispose();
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
