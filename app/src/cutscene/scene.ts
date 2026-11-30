import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { nextQualityTier } from "../lib/quality.ts";

/**
 * Original causeway flight. Ship, stone, runes and sky are generated here.
 * Not Temple Run geometry and not a film asset. three.js and its post passes are MIT.
 * Lighting is a hemisphere, a key and a rim. Shadows are a soft disc under the hull.
 */

export const FLIGHT_SECONDS = 8;

export type FlightQuality = "high" | "medium" | "low";

export type FlightScene = {
  frame: (seconds: number) => boolean;
  resize: () => void;
  dispose: () => void;
};

function hash01(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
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
      const grain = 0.5 + 0.5 * Math.sin(u * 48 + v * 17) * Math.sin(v * 36 + 1.7);
      const panelU = (u * 4) % 1;
      const panelV = (v * 8) % 1;
      const edge = Math.min(panelU, 1 - panelU, panelV, 1 - panelV);
      const inset = Math.min(1, edge / 0.14);
      let h = 0.34 + inset * 0.42 + grain * 0.08;
      if (edge < 0.035) h = 0.12;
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
      const tone = 78 + h * 96;
      image.data[i] = Math.min(255, tone * 1.16);
      image.data[i + 1] = Math.min(255, tone * 0.9);
      image.data[i + 2] = Math.min(255, tone * 0.66);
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
  map.repeat.set(1, 1);
  normalMap.repeat.copy(map.repeat);
  roughMap.repeat.copy(map.repeat);
  return { map, normal: normalMap, rough: roughMap };
}

function hullTextures(): { map: THREE.CanvasTexture; rough: THREE.CanvasTexture } {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No 2D context");
  const wash = ctx.createLinearGradient(0, 0, 0, size);
  wash.addColorStop(0, "#e7edf2");
  wash.addColorStop(0.5, "#c5ced6");
  wash.addColorStop(1, "#a8b2bc");
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, size, size);
  for (let y = 0; y < 8; y += 1) {
    for (let x = 0; x < 4; x += 1) {
      const px = 16 + x * 124;
      const py = 12 + y * 62;
      ctx.fillStyle = (x + y) % 2 === 0 ? "#d5dee6" : "#c3ccd4";
      ctx.fillRect(px, py, 108, 48);
      ctx.strokeStyle = "#8d98a4";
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

function softShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No 2D context");
  const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 64);
  g.addColorStop(0, "rgba(28,16,10,0.5)");
  g.addColorStop(0.4, "rgba(28,16,10,0.22)");
  g.addColorStop(1, "rgba(28,16,10,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function nebulaTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No 2D context");
  ctx.fillStyle = "#070b18";
  ctx.fillRect(0, 0, 256, 128);
  const sky = ctx.createLinearGradient(0, 0, 0, 128);
  sky.addColorStop(0, "rgba(18, 14, 42, 0.95)");
  sky.addColorStop(0.55, "rgba(12, 22, 48, 0.35)");
  sky.addColorStop(1, "rgba(28, 22, 18, 0.55)");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 256, 128);
  const blobs: [number, number, string, number][] = [
    [40, 30, "rgba(122, 82, 179, 0.7)", 90],
    [150, 55, "rgba(47, 155, 150, 0.55)", 100],
    [230, 80, "rgba(78, 205, 196, 0.4)", 80],
    [80, 100, "rgba(160, 90, 60, 0.35)", 70],
    [200, 20, "rgba(90, 48, 140, 0.5)", 60],
  ];
  for (const [x, y, color, radius] of blobs) {
    const g = ctx.createRadialGradient(x, y, 4, x, y, radius);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 128);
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

const scratchB = new THREE.Vector3();
const worldUp = new THREE.Vector3(0, 1, 0);
const basisMatrix = new THREE.Matrix4();
const discNormal = new THREE.Vector3(0, 0, 1);
const keyOffset = new THREE.Vector3(8, 14, 6);
const rimOffset = new THREE.Vector3(-10, 4, -6);

function fillBasis(s: number, basis: Basis): void {
  samplePath(s, basis.pos);
  samplePath(s + 0.8, scratchB);
  basis.forward.copy(scratchB).sub(basis.pos);
  if (basis.forward.lengthSq() < 1e-8) basis.forward.set(0, 0, -1);
  basis.forward.normalize();
  // Right-handed basis: local +Z is the direction of travel, so the nose leads.
  basis.right.crossVectors(worldUp, basis.forward);
  if (basis.right.lengthSq() < 1e-8) basis.right.set(1, 0, 0);
  basis.right.normalize();
  basis.up.crossVectors(basis.forward, basis.right).normalize();
  basis.bank = 0;
  basis.quat.setFromRotationMatrix(basisMatrix.makeBasis(basis.right, basis.up, basis.forward));
}

function buildRocket(quality: FlightQuality, hullMap: THREE.Texture, hullRough: THREE.Texture): THREE.Group {
  const ship = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({
    color: quality === "high" ? 0xf4f7fb : 0xd5dde6,
    map: hullMap,
    roughnessMap: hullRough,
    metalness: quality === "high" ? 0.94 : 0.62,
    roughness: quality === "high" ? 0.14 : 0.46,
    envMapIntensity: quality === "high" ? 1.55 : 0.45,
    emissive: quality === "high" ? 0x1a2838 : 0x121820,
    emissiveIntensity: quality === "high" ? 0.22 : 0.08,
  });
  const livery = new THREE.MeshStandardMaterial({
    color: 0xe24b22,
    metalness: 0.35,
    roughness: 0.38,
    emissive: 0x4a1408,
    emissiveIntensity: 0.25,
  });
  const glass = new THREE.MeshStandardMaterial({
    color: 0x163044,
    metalness: 0.05,
    roughness: 0.06,
    emissive: 0x7fd4ff,
    emissiveIntensity: 0.55,
  });
  const rimMat = new THREE.MeshBasicMaterial({ color: 0xffe1a8 });
  rimMat.toneMapped = false;
  const segments = quality === "high" ? 32 : quality === "medium" ? 22 : 16;
  const craft = new THREE.Group();
  // Lathe axis is Y. Rx(+90) turns it into +Z, the ship's forward.
  // Short fat body, about 2:1, then a red ogive that continues the same radius to a point.
  const body = new THREE.Mesh(
    new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.28, 0),
        new THREE.Vector2(0.48, 0.16),
        new THREE.Vector2(0.6, 0.42),
        new THREE.Vector2(0.64, 0.8),
        new THREE.Vector2(0.64, 1.45),
      ],
      segments,
    ),
    metal,
  );
  body.geometry.rotateX(Math.PI / 2);
  const nose = new THREE.Mesh(
    new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.64, 1.38),
        new THREE.Vector2(0.46, 1.9),
        new THREE.Vector2(0.26, 2.45),
        new THREE.Vector2(0.08, 2.95),
        new THREE.Vector2(0, 3.35),
      ],
      segments,
    ),
    livery,
  );
  nose.geometry.rotateX(Math.PI / 2);
  craft.add(body, nose);
  craft.position.z = -1.3;
  ship.add(craft);

  const finShape = new THREE.Shape();
  finShape.moveTo(0.66, -0.02);
  finShape.lineTo(0.58, 0.42);
  finShape.quadraticCurveTo(1.05, 0.48, 1.22, 0.78);
  finShape.lineTo(0.7, 0.14);
  finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, {
    depth: 0.22,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.05,
    bevelSegments: quality === "low" ? 1 : 2,
    curveSegments: quality === "low" ? 4 : 8,
  });
  finGeo.translate(0, 0, -0.11);
  finGeo.rotateX(-Math.PI / 2);
  for (let i = 0; i < 3; i += 1) {
    const fin = new THREE.Mesh(finGeo, livery);
    fin.rotation.z = 1.2 + (i * Math.PI * 2) / 3;
    fin.position.z = 0.2;
    craft.add(fin);
  }

  const port = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), glass);
  port.scale.set(0.42, 1, 1);
  port.position.set(0.68, 0.06, 1.15);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.028, 8, 18), rimMat);
  rim.rotation.y = Math.PI / 2;
  rim.position.copy(port.position);
  craft.add(port, rim);

  const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 0.22, quality === "low" ? 8 : 14), metal);
  nozzle.rotation.x = Math.PI / 2;
  nozzle.position.z = 0.02;
  craft.add(nozzle);

  const flameMat = (color: number, opacity: number) => {
    const material = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    return material;
  };
  const coreFlame = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.55, quality === "low" ? 8 : 12), flameMat(0xffb03a, 0.8));
  const midFlame = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.9, quality === "low" ? 8 : 12), flameMat(0xff6414, 0.5));
  const outerFlame = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.15, quality === "low" ? 8 : 10), flameMat(0xc42810, 0.28));
  for (const cone of [outerFlame, midFlame, coreFlame]) {
    cone.rotation.x = -Math.PI / 2;
    craft.add(cone);
  }
  coreFlame.position.z = -0.32;
  midFlame.position.z = -0.5;
  outerFlame.position.z = -0.62;

  const flameLight = new THREE.PointLight(0xff8a3a, quality === "high" ? 2.4 : 1.6, 4.2, 2);
  flameLight.position.z = -0.45;
  craft.add(flameLight);

  const nozzleTip = new THREE.Object3D();
  nozzleTip.position.z = -1.15;
  craft.add(nozzleTip);
  ship.userData.flameCones = [coreFlame, midFlame, outerFlame];
  ship.userData.flameLight = flameLight;
  ship.userData.tips = [nozzleTip];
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
  renderer.toneMappingExposure = 1.12;
  renderer.setClearColor(0x070814, 1);
  const mobile = Math.min(window.innerWidth, window.innerHeight) < 800;
  const ratioCap = mobile || quality === "low" ? 1 : quality === "medium" ? 1.25 : 1.5;
  let pixelRatio = Math.min(window.devicePixelRatio || 1, ratioCap);
  renderer.setPixelRatio(pixelRatio);
  renderer.shadowMap.enabled = false;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x1c1814, 0.0036);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04, 0.1, 100, { size: quality === "high" ? 48 : 16 }).texture;
  scene.environment = envTex;

  const stoneMaps = stoneTextures(quality === "high" ? 192 : 96);
  stoneMaps.map.anisotropy = quality === "high" ? 8 : 2;
  const stone = new THREE.MeshStandardMaterial({
    map: stoneMaps.map,
    normalMap: stoneMaps.normal,
    roughnessMap: stoneMaps.rough,
    normalScale: new THREE.Vector2(quality === "high" ? 1.15 : 0.85, quality === "high" ? 1.15 : 0.85),
    roughness: 0.9,
    metalness: 0.05,
  });
  const hull = hullTextures();
  const ship = buildRocket(quality, hull.map, hull.rough);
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

  const hazeCanvas = document.createElement("canvas");
  hazeCanvas.width = 128;
  hazeCanvas.height = 128;
  const hazeCtx = hazeCanvas.getContext("2d");
  if (hazeCtx) {
    const haze = hazeCtx.createRadialGradient(64, 64, 6, 64, 64, 64);
    haze.addColorStop(0, "rgba(255,255,255,0.85)");
    haze.addColorStop(1, "rgba(255,255,255,0)");
    hazeCtx.fillStyle = haze;
    hazeCtx.fillRect(0, 0, 128, 128);
  }
  const hazeMap = new THREE.CanvasTexture(hazeCanvas);
  const cloudOpacity = quality === "high" ? 0.62 : 0.42;
  const clouds: [number, number, number, number, number][] = [
    [-16, 6, -42, 26, 0x7a52b3],
    [14, 2, -34, 22, 0x2f9b96],
    [-4, -6, -48, 20, 0x4ecdc4],
    [8, 12, -55, 18, 0x5a308c],
  ];
  for (const [x, y, z, size, color] of clouds) {
    const material = new THREE.SpriteMaterial({
      map: hazeMap,
      color,
      transparent: true,
      opacity: cloudOpacity,
      depthWrite: false,
    });
    material.fog = false;
    const cloud = new THREE.Sprite(material);
    cloud.position.set(x, y, z);
    cloud.scale.set(size, size * 0.6, 1);
    camera.add(cloud);
  }

  const starCount = quality === "high" ? 420 : quality === "medium" ? 240 : 140;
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
    new THREE.PointsMaterial({ color: 0xf4efe6, size: 0.42, sizeAttenuation: true, depthWrite: false }),
  );
  stars.material.fog = false;
  camera.add(stars);

  scene.add(new THREE.HemisphereLight(0xffe6c2, 0x3a3024, 0.95));
  scene.add(new THREE.AmbientLight(0x2c261c, 0.38));
  const key = new THREE.DirectionalLight(0xffd7a4, 4.6);
  key.position.set(18, 26, 10);
  scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(0x8eb4ff, 0.85);
  scene.add(rim);

  const pathBasis = makeBasis();
  const ribbonLeft = new THREE.Vector3();
  const ribbonRight = new THREE.Vector3();
  function ribbonGeometry(from: number, to: number, step: number, inner: number, outer: number, lift: number): THREE.BufferGeometry {
    const positions: number[] = [];
    const normals: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];
    let count = 0;
    for (let s = from; s <= to; s += step) {
      fillBasis(s, pathBasis);
      ribbonLeft.copy(pathBasis.pos).addScaledVector(pathBasis.right, -outer).addScaledVector(pathBasis.up, lift);
      ribbonRight.copy(pathBasis.pos).addScaledVector(pathBasis.right, inner).addScaledVector(pathBasis.up, lift);
      positions.push(ribbonLeft.x, ribbonLeft.y, ribbonLeft.z, ribbonRight.x, ribbonRight.y, ribbonRight.z);
      normals.push(pathBasis.up.x, pathBasis.up.y, pathBasis.up.z, pathBasis.up.x, pathBasis.up.y, pathBasis.up.z);
      const v = (s - from) / 2.6;
      uvs.push(0, v, 1, v);
      if (count > 0) {
        const index = (count - 1) * 2;
        indices.push(index, index + 2, index + 1, index + 1, index + 2, index + 3);
      }
      count += 1;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geometry.setIndex(indices);
    return geometry;
  }
  const deck = new THREE.Mesh(ribbonGeometry(4, 210, 1.5, 2.7, 2.7, 0.04), stone);
  const trimMat = stone.clone();
  trimMat.color.set(0xd7c4a4);
  const trimLeft = new THREE.Mesh(ribbonGeometry(4, 210, 1.5, -2.55, 2.95, 0.1), trimMat);
  const trimRight = new THREE.Mesh(ribbonGeometry(4, 210, 1.5, 2.95, -2.55, 0.1), trimMat);
  scene.add(deck, trimLeft, trimRight);
  const lightMat = new THREE.MeshBasicMaterial({ color: 0xffc56a });
  const lightCount = quality === "high" ? 36 : 18;
  const guide = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, 0.05, 0.22), lightMat, lightCount * 2);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < lightCount; i += 1) {
    fillBasis(10 + i * 7, pathBasis);
    for (const side of [-1, 1]) {
      dummy.position.copy(pathBasis.pos).addScaledVector(pathBasis.right, side * 2.72).addScaledVector(pathBasis.up, 0.18);
      dummy.quaternion.copy(pathBasis.quat);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      guide.setMatrixAt(i * 2 + (side < 0 ? 0 : 1), dummy.matrix);
    }
  }
  guide.instanceMatrix.needsUpdate = true;
  guide.frustumCulled = false;
  const ARCHES = 5;
  const pillar = new THREE.InstancedMesh(new THREE.BoxGeometry(0.42, 1, 0.42), stone, ARCHES * 2);
  const arches = new THREE.InstancedMesh(new THREE.TorusGeometry(5.4, 0.32, quality === "low" ? 8 : 12, quality === "low" ? 18 : 24, Math.PI), stone, ARCHES);
  const archCenters: THREE.Vector3[] = [];
  const archMatrices: THREE.Matrix4[] = [];
  const pillarCenters: THREE.Vector3[] = [];
  const pillarMatrices: THREE.Matrix4[] = [];
  const hidden = new THREE.Matrix4().makeScale(0, 0, 0);
  for (let i = 0; i < ARCHES; i += 1) {
    fillBasis(28 + i * 36, pathBasis);
    const archCenter = pathBasis.pos.clone().addScaledVector(pathBasis.up, 1.4);
    dummy.position.copy(archCenter);
    dummy.quaternion.copy(pathBasis.quat);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    arches.setMatrixAt(i, dummy.matrix);
    archCenters.push(archCenter);
    archMatrices.push(dummy.matrix.clone());
    for (const side of [-1, 1]) {
      const pillarCenter = pathBasis.pos.clone().addScaledVector(pathBasis.right, side * 5.5).addScaledVector(pathBasis.up, 2.6);
      dummy.position.copy(pillarCenter);
      dummy.quaternion.copy(pathBasis.quat);
      dummy.scale.set(1, 5.2, 1);
      dummy.updateMatrix();
      pillar.setMatrixAt(i * 2 + (side < 0 ? 0 : 1), dummy.matrix);
      pillarCenters.push(pillarCenter);
      pillarMatrices.push(dummy.matrix.clone());
    }
  }
  arches.instanceMatrix.needsUpdate = true;
  pillar.instanceMatrix.needsUpdate = true;
  arches.frustumCulled = false;
  pillar.frustumCulled = false;
  scene.add(guide, arches, pillar);

  const contact = new THREE.Mesh(
    new THREE.CircleGeometry(2.15, 40),
    new THREE.MeshBasicMaterial({ map: softShadowTexture(), transparent: true, depthWrite: false }),
  );
  scene.add(contact);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomStrength = quality === "high" ? 0.08 : 0.04;
  const bloom = new UnrealBloomPass(new THREE.Vector2(128, 128), bloomStrength, 0.32, 0.94);
  const bloomDivisor = quality === "low" ? 4 : quality === "medium" ? 3 : 2;
  composer.addPass(bloom);

  const shipBasis = makeBasis();
  const aheadBasis = makeBasis();
  const shipPos = new THREE.Vector3();
  const camPos = new THREE.Vector3();
  const look = new THREE.Vector3();
  const desired = new THREE.Vector3();
  const seg = new THREE.Vector3();
  const closest = new THREE.Vector3();
  const bankQuat = new THREE.Quaternion();
    const tipA = new THREE.Vector3();
  let last = -1;
  let trailPrimed = false;
  let tier: FlightQuality = quality;
  let windowMs = 0;
  let windowSum = 0;
  let windowFrames = 0;
  const lockQuality = new URLSearchParams(window.location.search).get("adapt") === "0";
  const flameCones = ship.userData.flameCones as THREE.Mesh[];
  const flameLight = ship.userData.flameLight as THREE.PointLight;
  const tips = ship.userData.tips as THREE.Object3D[];
  const trailLen = 18;
  const trailA = new Float32Array(trailLen * 3);
  const trailGeoA = new THREE.BufferGeometry();
  const attrA = new THREE.BufferAttribute(trailA, 3);
  trailGeoA.setAttribute("position", attrA);
  const trailMat = new THREE.LineBasicMaterial({ color: 0xff7a30, transparent: true, opacity: 0.4 });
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

  function blocksView(center: THREE.Vector3, reach: number): boolean {
    seg.copy(shipPos).sub(camPos);
    if (closest.copy(center).sub(camPos).dot(seg) > 0) return true;
    return camPos.distanceToSquared(center) < (reach + 2.4) * (reach + 2.4);
  }

  function clearScenery(mesh: THREE.InstancedMesh, centers: THREE.Vector3[], matrices: THREE.Matrix4[], reach: number) {
    for (let i = 0; i < centers.length; i += 1) {
      mesh.setMatrixAt(i, blocksView(centers[i], reach) ? hidden : matrices[i]!);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }

  function resize() {
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height, false);
    composer.setSize(width, height);
    bloom.setSize(Math.max(1, Math.floor(canvas.width / bloomDivisor)), Math.max(1, Math.floor(canvas.height / bloomDivisor)));
    camera.aspect = width / Math.max(1, height);
    camera.updateProjectionMatrix();
  }
  resize();

  function applyTier(next: FlightQuality) {
    tier = next;
  }

  function frame(seconds: number): boolean {
    const first = last < 0;
    const dt = Math.min(0.05, first ? 0.016 : Math.max(0, seconds - last));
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

    const s = distanceAt(Math.max(0, seconds));
    fillBasis(s, shipBasis);
    fillBasis(s + 4, aheadBasis);
    const turn = THREE.MathUtils.clamp(shipBasis.forward.dot(aheadBasis.right) * -8, -0.7, 0.7);
    const bank = THREE.MathUtils.clamp(turn + Math.sin(seconds * 0.85) * 0.32, -0.95, 0.95);
    const bob = Math.sin(seconds * 1.7) * 0.42;
    const surge = THREE.MathUtils.smoothstep(seconds, FLIGHT_SECONDS - 1.45, FLIGHT_SECONDS - 0.7);
    shipPos.copy(shipBasis.pos).addScaledVector(shipBasis.up, 1.55 + bob).addScaledVector(shipBasis.forward, surge * 0.85);
    ship.position.copy(shipPos);
    bankQuat.setFromAxisAngle(shipBasis.forward, bank);
    ship.quaternion.copy(bankQuat).multiply(shipBasis.quat);

    const pulse = 0.92 + Math.sin(seconds * 22) * 0.08;
    const rich = quality === "high" ? 1.28 : 1;
    const flameStretch = 1 + surge * 0.55;
    flameCones[0].scale.set(rich, (0.85 + pulse * 0.2) * flameStretch, rich);
    flameCones[1].scale.set(rich, (0.9 + pulse * 0.12) * flameStretch, rich);
    flameCones[2].scale.set(rich, (0.88 + pulse * 0.1) * flameStretch, rich);
    flameLight.intensity = (quality === "high" ? 2.6 : 1.5) * pulse * (1 + surge * 0.35);

    if (tips[0]) {
      tips[0].getWorldPosition(tipA);
      if (!trailPrimed) {
        fillTrail(trailA, attrA, tipA);
        trailPrimed = true;
      } else pushTrail(trailA, attrA, tipA);
    }

    const aspect = Math.max(0.4, camera.aspect || 1);
    const narrow = aspect < 0.9;
    const chaseBack = (narrow ? 8.8 : 7.3) * (1 - surge * 0.12);
    const chaseSide = narrow ? 3.7 : 3.25;
    desired.copy(shipPos).addScaledVector(shipBasis.forward, -chaseBack).addScaledVector(shipBasis.right, chaseSide + Math.sin(seconds * 0.7) * 0.16);
    desired.y = shipPos.y + (narrow ? 4.4 : 4.0) + Math.sin(seconds * 1.05) * 0.2;
    camPos.copy(desired);
    look.copy(shipPos)
      .addScaledVector(shipBasis.up, narrow ? 0.32 : 0.22)
      .addScaledVector(shipBasis.right, (narrow ? 0.28 : 0.22) + Math.sin(seconds * 0.55) * 0.12);
    planet.rotation.y = seconds * 0.16;
    planet.position.x = 22 + Math.sin(seconds * 0.22) * 2.6;
    clearScenery(arches, archCenters, archMatrices, 70);
    clearScenery(pillar, pillarCenters, pillarMatrices, 70);
    camera.position.copy(camPos);
    camera.up.copy(worldUp);
    const horizontal = THREE.MathUtils.degToRad(narrow ? 28 : 34);
    const fitted = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(horizontal / 2) / aspect));
    const nextFov = narrow ? THREE.MathUtils.clamp(fitted, 46, 58) : 33;
    if (Math.abs(camera.fov - nextFov) > 0.2) {
      camera.fov = nextFov;
      camera.updateProjectionMatrix();
    }
    camera.lookAt(look);

    key.position.copy(shipPos).add(keyOffset);
    key.target.position.copy(shipPos);
    rim.position.copy(shipPos).add(rimOffset);
    contact.position.copy(shipBasis.pos).addScaledVector(shipBasis.up, 0.08);
    contact.quaternion.setFromUnitVectors(discNormal, shipBasis.up);
    contact.scale.setScalar(quality === "high" ? 1.55 : 1);

    bloom.strength = bloomStrength;

    composer.render();
    return seconds >= FLIGHT_SECONDS;
  }

  renderer.compile(scene, camera);
  frame(0);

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
