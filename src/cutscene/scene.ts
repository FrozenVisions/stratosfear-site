import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Original causeway flight. Geometry, textures and the ship are generated in code.
 * Nothing here is taken from Temple Run or from a film. three.js itself is MIT;
 * RoomEnvironment is three's lighting rig (also MIT) and is never shown on screen.
 */

export const FLIGHT_SECONDS = 8.4;

export type FlightQuality = "high" | "medium" | "low";

export type FlightScene = {
  frame: (seconds: number) => boolean;
  resize: () => void;
  dispose: () => void;
};

const PATH_END = 460;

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
    f *= 2.07;
    a *= 0.5;
  }
  return v;
}

function stoneTextures(size: number): { map: THREE.CanvasTexture; normal: THREE.CanvasTexture } {
  const height = new Float32Array(size * size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const u = x / size;
      const v = y / size;
      let h = fbm(u * 4.5, v * 4.5) * 0.75 + fbm(u * 16, v * 12) * 0.25;
      const crack = Math.abs(valueNoise(u * 9.5, v * 3.2) * 2 - 1);
      if (crack > 0.86) h *= 0.45;
      height[y * size + x] = h;
    }
  }

  const color = document.createElement("canvas");
  color.width = size;
  color.height = size;
  const cctx = color.getContext("2d");
  if (!cctx) throw new Error("No 2D context");
  const image = cctx.createImageData(size, size);
  const normalCanvas = document.createElement("canvas");
  normalCanvas.width = size;
  normalCanvas.height = size;
  const nctx = normalCanvas.getContext("2d");
  if (!nctx) throw new Error("No 2D context");
  const nimage = nctx.createImageData(size, size);

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const h = height[y * size + x];
      const i = (y * size + x) * 4;
      const tone = 34 + h * 46;
      image.data[i] = tone * 0.78;
      image.data[i + 1] = tone * 0.76;
      image.data[i + 2] = tone * 0.72;
      image.data[i + 3] = 255;

      const xl = height[y * size + Math.max(0, x - 1)];
      const xr = height[y * size + Math.min(size - 1, x + 1)];
      const yu = height[Math.max(0, y - 1) * size + x];
      const yd = height[Math.min(size - 1, y + 1) * size + x];
      const nx = (xl - xr) * 2.4;
      const ny = (yu - yd) * 2.4;
      const nz = 1;
      const len = Math.hypot(nx, ny, nz) || 1;
      nimage.data[i] = (nx / len) * 127 + 128;
      nimage.data[i + 1] = (ny / len) * 127 + 128;
      nimage.data[i + 2] = (nz / len) * 127 + 128;
      nimage.data[i + 3] = 255;
    }
  }
  cctx.putImageData(image, 0, 0);
  nctx.putImageData(nimage, 0, 0);

  const map = new THREE.CanvasTexture(color);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 4;
  map.repeat.set(1.6, 1.1);

  const normal = new THREE.CanvasTexture(normalCanvas);
  normal.colorSpace = THREE.NoColorSpace;
  normal.wrapS = THREE.RepeatWrapping;
  normal.wrapT = THREE.RepeatWrapping;
  normal.repeat.copy(map.repeat);
  return { map, normal };
}

function glowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No 2D context");
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
  g.addColorStop(0, "rgba(255,236,210,1)");
  g.addColorStop(0.25, "rgba(255,176,96,0.85)");
  g.addColorStop(0.6, "rgba(255,120,40,0.25)");
  g.addColorStop(1, "rgba(255,120,40,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function samplePath(s: number, target: THREE.Vector3): void {
  const x = Math.sin(s * 0.04) * 18 + Math.sin(s * 0.016 + 0.7) * 7;
  const y = Math.sin(s * 0.026 + 0.3) * 3.4 + Math.cos(s * 0.011) * 1.1;
  target.set(x, y, -s);
}

function distanceAt(seconds: number): number {
  const t = Math.max(0, seconds);
  return 36 + 18 * t + 2.05 * t * t;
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
const discNormal = new THREE.Vector3(0, 0, 1);

function fillBasis(s: number, basis: Basis): void {
  samplePath(s, basis.pos);
  samplePath(s + 0.85, scratchB);
  basis.forward.copy(scratchB).sub(basis.pos);
  if (basis.forward.lengthSq() < 1e-8) basis.forward.set(0, 0, -1);
  basis.forward.normalize();
  basis.right.crossVectors(basis.forward, worldUp);
  if (basis.right.lengthSq() < 1e-8) basis.right.set(1, 0, 0);
  basis.right.normalize();
  basis.up.crossVectors(basis.right, basis.forward).normalize();

  samplePath(s - 1.4, scratchA);
  samplePath(s + 1.4, scratchB);
  const curv = scratchB.x - 2 * basis.pos.x + scratchA.x;
  basis.bank = THREE.MathUtils.clamp(-curv * 0.42, -0.62, 0.62);
  basis.right.applyAxisAngle(basis.forward, basis.bank);
  basis.up.applyAxisAngle(basis.forward, basis.bank);
  const matrix = new THREE.Matrix4().makeBasis(basis.right, basis.up, basis.forward);
  basis.quat.setFromRotationMatrix(matrix);
}

function buildShip(quality: FlightQuality, glow: THREE.Texture): THREE.Group {
  const ship = new THREE.Group();
  const body = new THREE.Group();
  // Nose of the lathe sits on local -Z. Flight basis points local +Z forward.
  body.rotation.y = Math.PI;
  ship.add(body);
  const metal = new THREE.MeshStandardMaterial({
    color: 0xb7c0ce,
    metalness: 0.88,
    roughness: 0.32,
  });
  const metalDark = new THREE.MeshStandardMaterial({
    color: 0x2a313d,
    metalness: 0.74,
    roughness: 0.4,
  });
  const brass = new THREE.MeshStandardMaterial({
    color: 0xc6a36a,
    metalness: 0.7,
    roughness: 0.28,
  });

  const profile = [
    new THREE.Vector2(0.02, -1.55),
    new THREE.Vector2(0.18, -1.25),
    new THREE.Vector2(0.3, -0.85),
    new THREE.Vector2(0.34, -0.2),
    new THREE.Vector2(0.31, 0.35),
    new THREE.Vector2(0.24, 0.9),
    new THREE.Vector2(0.13, 1.35),
    new THREE.Vector2(0.02, 1.62),
  ];
  const hull = new THREE.Mesh(new THREE.LatheGeometry(profile, quality === "low" ? 16 : 28), metal);
  hull.rotation.x = -Math.PI / 2;
  hull.castShadow = quality === "high";
  body.add(hull);

  const canopy = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, quality === "low" ? 12 : 22, 12),
    new THREE.MeshStandardMaterial({
      color: 0x102028,
      metalness: 0.12,
      roughness: 0.05,
      emissive: 0x163848,
      emissiveIntensity: 0.45,
    }),
  );
  canopy.scale.set(0.7, 0.48, 1.2);
  canopy.position.set(0, 0.22, -0.55);
  body.add(canopy);

  const wingGeo = new THREE.BoxGeometry(1.85, 0.04, 0.95);
  wingGeo.translate(1.05, 0, 0.12);
  const wingMat = metalDark;
  const wingL = new THREE.Mesh(wingGeo, wingMat);
  wingL.position.set(0.12, 0.01, 0.15);
  wingL.rotation.z = 0.12;
  wingL.rotation.y = 0.42;
  const wingR = wingL.clone();
  wingR.position.x = -0.12;
  wingR.rotation.z = -0.12;
  wingR.rotation.y = -0.42;
  wingL.castShadow = wingR.castShadow = quality === "high";
  body.add(wingL, wingR);

  const nacelleGeo = new THREE.CylinderGeometry(0.11, 0.15, 0.78, quality === "low" ? 8 : 16);
  nacelleGeo.rotateX(Math.PI / 2);
  for (const side of [-1, 1]) {
    const nacelle = new THREE.Mesh(nacelleGeo, metal);
    nacelle.position.set(side * 0.36, -0.02, 0.95);
    nacelle.castShadow = quality === "high";
    const nozzle = new THREE.Mesh(
      new THREE.CircleGeometry(0.09, 16),
      new THREE.MeshBasicMaterial({ color: 0xffd2a4 }),
    );
    nozzle.position.set(side * 0.36, -0.02, 1.36);
    const flare = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glow,
        color: 0xffb15a,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    flare.position.set(side * 0.36, -0.02, 1.48);
    flare.scale.set(0.7, 0.7, 1);
    const trail = new THREE.Mesh(
      new THREE.PlaneGeometry(0.07, 1.8),
      new THREE.MeshBasicMaterial({
        color: 0xff9a45,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    );
    trail.rotation.x = Math.PI / 2;
    trail.position.set(side * 0.36, -0.02, 2.15);
    body.add(nacelle, nozzle, flare, trail);
  }

  const fin = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.32, 0.46), metalDark);
  fin.position.set(0, 0.24, 0.85);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.02, 1.7), brass);
  stripe.position.set(0, 0.3, -0.05);
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.28, 6), brass);
  antenna.position.set(0, 0.42, -0.15);
  for (const z of [-0.35, 0.25, 0.7]) {
    const radius = z < 0 ? 0.3 : 0.26;
    const band = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.008, 6, quality === "low" ? 12 : 20),
      metalDark,
    );
    band.position.z = z;
    body.add(band);
  }
  body.add(fin, stripe, antenna);

  if (quality !== "low") {
    const engineLight = new THREE.PointLight(0xffb15a, quality === "high" ? 8 : 3.5, 9, 2);
    engineLight.position.set(0, 0.05, 1.45);
    body.add(engineLight);
  }

  ship.userData.glows = body.children.filter((child) => child instanceof THREE.Sprite);
  return ship;
}

export function createFlight(canvas: HTMLCanvasElement, quality: FlightQuality): FlightScene {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: quality !== "low",
    alpha: false,
    powerPreference: "high-performance",
    stencil: false,
    depth: true,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.setClearColor(0x0b0d14, 1);
  renderer.autoClear = false;
  let pixelRatio = quality === "high" ? Math.min(window.devicePixelRatio || 1, 1.6) : quality === "medium" ? Math.min(window.devicePixelRatio || 1, 1.25) : 1;
  renderer.setPixelRatio(pixelRatio);
  const shadows = quality === "high";
  renderer.shadowMap.enabled = shadows;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0b0d14, quality === "low" ? 0.016 : 0.011);
  const starScene = new THREE.Scene();
  const starShell = new THREE.Group();
  starScene.add(starShell);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const texSize = quality === "low" ? 192 : quality === "medium" ? 256 : 320;
  const { map, normal } = stoneTextures(texSize);
  const stone = new THREE.MeshStandardMaterial({
    map,
    normalMap: normal,
    normalScale: new THREE.Vector2(0.65, 0.65),
    color: 0xffffff,
    roughness: 0.86,
    metalness: 0.04,
  });

  const glow = glowTexture();
  const ship = buildShip(quality, glow);
  ship.scale.setScalar(2.05);
  scene.add(ship);

  const hemi = new THREE.HemisphereLight(0xc9d7ef, 0x3a2c1e, 0.95);
  const ambient = new THREE.AmbientLight(0x24180f, 0.28);
  const key = new THREE.DirectionalLight(0xfff1dc, 4.4);
  key.castShadow = shadows;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 48;
  key.shadow.camera.left = -10;
  key.shadow.camera.right = 10;
  key.shadow.camera.top = 10;
  key.shadow.camera.bottom = -10;
  key.shadow.bias = -0.0006;
  const rim = new THREE.DirectionalLight(0x9eb6ee, 0.9);
  scene.add(hemi, ambient, key, key.target, rim);

  const camera = new THREE.PerspectiveCamera(46, 1, 0.15, 900);
  scene.add(camera);

  const spacing = 2.5;
  const slabCount = Math.floor(PATH_END / spacing);
  const slab = new THREE.InstancedMesh(new THREE.BoxGeometry(3.5, 0.58, 2.05), stone, slabCount);
  slab.receiveShadow = shadows;
  const kerb = new THREE.InstancedMesh(new THREE.BoxGeometry(0.34, 0.42, 2.05), stone, slabCount * 2);
  const pillar = new THREE.InstancedMesh(new THREE.BoxGeometry(0.46, 1, 0.46), stone, slabCount);
  const capital = new THREE.InstancedMesh(new THREE.BoxGeometry(0.72, 0.16, 0.72), stone, slabCount);
  const lintel = new THREE.InstancedMesh(new THREE.BoxGeometry(10.4, 0.42, 0.7), stone, Math.ceil(slabCount / 8));
  const rubble = new THREE.InstancedMesh(new THREE.BoxGeometry(0.4, 0.4, 1.1), stone, 48);
  slab.count = slabCount;
  scene.add(slab, kerb, pillar, capital, lintel, rubble);

  const dummy = new THREE.Object3D();
  const basis = makeBasis();
  const color = new THREE.Color();
  let pillarN = 0;
  let capitalN = 0;
  let lintelN = 0;
  let rubbleN = 0;
  let kerbN = 0;
  const braziers: THREE.Vector3[] = [];
  const brazierS: number[] = [];

  for (let i = 0; i < slabCount; i += 1) {
    const s = i * spacing;
    fillBasis(s, basis);
    const lift = (hash01(i + 3) - 0.5) * 0.05;
    dummy.position.copy(basis.pos).addScaledVector(basis.up, -0.15 + lift);
    dummy.quaternion.copy(basis.quat);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    slab.setMatrixAt(i, dummy.matrix);
    color.setRGB(0.55 + hash01(i) * 0.28, 0.48 + hash01(i + 2) * 0.22, 0.4 + hash01(i + 4) * 0.16);
    slab.setColorAt(i, color);

    for (const side of [-1, 1]) {
      dummy.position.copy(basis.pos).addScaledVector(basis.right, side * 2.05).addScaledVector(basis.up, 0.02);
      dummy.quaternion.copy(basis.quat);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      kerb.setMatrixAt(kerbN, dummy.matrix);
      color.setRGB(0.42, 0.38, 0.32);
      kerb.setColorAt(kerbN, color);
      kerbN += 1;
    }

    if (i % 3 === 0) {
      const broken = hash01(i + 11) > 0.84;
      const missing = hash01(i + 19) > 0.93;
      const side = i % 2 === 0 ? 1 : -1;
      const height = (broken ? 1.3 : 3.1 + hash01(i + 5) * 2.4) * (missing ? 0 : 1);
      if (height > 0.2) {
        dummy.position.copy(basis.pos).addScaledVector(basis.right, side * 4.7).addScaledVector(basis.up, height / 2);
        dummy.quaternion.copy(basis.quat);
        dummy.scale.set(1, height, 1);
        dummy.updateMatrix();
        pillar.setMatrixAt(pillarN, dummy.matrix);
        color.setRGB(0.5, 0.45, 0.38);
        pillar.setColorAt(pillarN, color);
        pillarN += 1;

        if (!broken) {
          dummy.position.copy(basis.pos).addScaledVector(basis.right, side * 4.7).addScaledVector(basis.up, height + 0.08);
          dummy.scale.set(1, 1, 1);
          dummy.updateMatrix();
          capital.setMatrixAt(capitalN, dummy.matrix);
          capital.setColorAt(capitalN, color);
          capitalN += 1;
        }
      }
      if (hash01(i + 23) > 0.78 && rubbleN < 48) {
        dummy.position.copy(basis.pos).addScaledVector(basis.right, side * 1.7).addScaledVector(basis.up, 0.12);
        dummy.quaternion.copy(basis.quat);
        dummy.rotateX(1.15);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        rubble.setMatrixAt(rubbleN, dummy.matrix);
        rubble.setColorAt(rubbleN, color);
        rubbleN += 1;
      }
    }

    if (i % 8 === 0) {
      const gate = 4.6;
      dummy.position.copy(basis.pos).addScaledVector(basis.up, gate);
      dummy.quaternion.copy(basis.quat);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      lintel.setMatrixAt(lintelN, dummy.matrix);
      color.setRGB(0.48, 0.42, 0.35);
      lintel.setColorAt(lintelN, color);
      lintelN += 1;
    }

    if (i % 11 === 0) {
      const spot = basis.pos.clone().addScaledVector(basis.right, 2.15).addScaledVector(basis.up, 0.35);
      braziers.push(spot);
      brazierS.push(s);
    }
  }

  pillar.count = pillarN;
  capital.count = capitalN;
  lintel.count = lintelN;
  rubble.count = rubbleN;
  kerb.count = kerbN;
  for (const mesh of [slab, kerb, pillar, capital, lintel, rubble]) {
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }

  const bowlMat = new THREE.MeshStandardMaterial({ color: 0x3a3228, roughness: 0.8, metalness: 0.1 });
  const fires: THREE.Sprite[] = [];
  for (const spot of braziers) {
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.12, 8), bowlMat);
    bowl.position.copy(spot);
    const flame = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glow,
        color: 0xff8a3a,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    flame.position.copy(spot);
    flame.position.y += 0.18;
    flame.scale.set(0.55, 0.7, 1);
    scene.add(bowl, flame);
    fires.push(flame);
  }

  const brazierLights: THREE.PointLight[] = [];
  if (quality === "high") {
    for (let i = 0; i < 2; i += 1) {
      const light = new THREE.PointLight(0xff8a3c, 4.5, 11, 2);
      scene.add(light);
      brazierLights.push(light);
    }
  }

  const starCount = quality === "low" ? 500 : quality === "high" ? 1600 : 900;
  const starPos = new Float32Array(starCount * 3);
  const starCol = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i += 1) {
    const r = 80 + hash01(i) * 520;
    const theta = hash01(i + 1) * Math.PI * 2;
    const phi = Math.acos(2 * hash01(i + 2) - 1);
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi);
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    const warm = hash01(i + 4) > 0.82;
    starCol[i * 3] = warm ? 1 : 0.9;
    starCol[i * 3 + 1] = warm ? 0.86 : 0.91;
    starCol[i * 3 + 2] = warm ? 0.7 : 0.96;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute("color", new THREE.BufferAttribute(starCol, 3));
  starShell.add(
    new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({
        size: quality === "low" ? 1.3 : 1.7,
        sizeAttenuation: true,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
      }),
    ),
  );

  const dustCount = quality === "low" ? 180 : quality === "high" ? 700 : 380;
  const dustPos = new Float32Array(dustCount * 3);
  const dustBasis = makeBasis();
  for (let i = 0; i < dustCount; i += 1) {
    fillBasis(hash01(i + 8) * PATH_END, dustBasis);
    const p = dustBasis.pos
      .clone()
      .addScaledVector(dustBasis.right, (hash01(i + 9) - 0.5) * 7)
      .addScaledVector(dustBasis.up, hash01(i + 10) * 3.2);
    dustPos[i * 3] = p.x;
    dustPos[i * 3 + 1] = p.y;
    dustPos[i * 3 + 2] = p.z;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  scene.add(
    new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        color: 0xe6d7c4,
        size: 0.045,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
        sizeAttenuation: true,
      }),
    ),
  );

  const lineCount = quality === "low" ? 24 : quality === "high" ? 48 : 36;
  const speedMat = new THREE.MeshBasicMaterial({
    color: 0xf4efe6,
    transparent: true,
    opacity: 0.12,
    depthWrite: false,
  });
  const speed = new THREE.InstancedMesh(new THREE.BoxGeometry(0.012, 0.012, 1), speedMat, lineCount);
  const lines = Array.from({ length: lineCount }, (_, i) => ({
    x: Math.cos(hash01(i + 30) * Math.PI * 2) * (1.6 + hash01(i + 34) * 2.4),
    y: Math.sin(hash01(i + 31) * Math.PI * 2) * (0.9 + hash01(i + 35) * 1.4),
    z: -6 - hash01(i + 32) * 28,
    len: 0.8 + hash01(i + 33) * 1.6,
  }));
  camera.add(speed);

  const contact = new THREE.Mesh(
    new THREE.CircleGeometry(0.95, 20),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.38, depthWrite: false }),
  );
  scene.add(contact);

  const shipBasis = makeBasis();
  const camPos = new THREE.Vector3();
  const look = new THREE.Vector3();
  const desired = new THREE.Vector3();
  const camUp = new THREE.Vector3(0, 1, 0);
  let last = 0;
  let primed = false;
  let slowFrames = 0;
  let tier: FlightQuality = quality;

  function resize() {
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height, false);
    camera.aspect = width / Math.max(1, height);
    camera.updateProjectionMatrix();
  }
  resize();

  function degrade() {
    if (tier === "low") return;
    tier = "low";
    pixelRatio = 1;
    renderer.setPixelRatio(1);
    renderer.shadowMap.enabled = false;
    key.castShadow = false;
    key.intensity = 2.4;
    for (const light of brazierLights) light.intensity = 0;
    resize();
  }

  function frame(seconds: number): boolean {
    const dt = Math.min(0.05, last ? seconds - last : 0.016);
    last = seconds;
    if (dt > 0.028) slowFrames += 1;
    else slowFrames = Math.max(0, slowFrames - 1);
    if (slowFrames > 12) degrade();

    const s = distanceAt(seconds);
    const speedNorm = THREE.MathUtils.clamp((s - distanceAt(Math.max(0, seconds - 0.2))) / 2.2, 0, 1);
    fillBasis(s, shipBasis);
    const shipPos = shipBasis.pos.clone().addScaledVector(shipBasis.up, 0.82 + Math.sin(seconds * 1.7) * 0.025);
    ship.position.copy(shipPos);
    ship.quaternion.copy(shipBasis.quat);
    ship.rotateZ(shipBasis.bank * 0.35);
    const glows = ship.userData.glows as THREE.Sprite[];
    const pulse = 0.75 + Math.sin(seconds * 32) * 0.12 + speedNorm * 0.35;
    for (const flare of glows) flare.scale.setScalar(0.62 * pulse);

    contact.position.copy(shipBasis.pos).addScaledVector(shipBasis.up, 0.05);
    contact.quaternion.setFromUnitVectors(discNormal, shipBasis.up);

    desired
      .copy(shipPos)
      .addScaledVector(shipBasis.forward, -4.15)
      .addScaledVector(shipBasis.up, 1.2);
    desired.x += Math.sin(seconds * 1.6) * 0.04;
    desired.y += Math.sin(seconds * 2.2) * 0.02;
    if (!primed) {
      camPos.copy(desired);
      primed = true;
    } else {
      camPos.lerp(desired, 1 - Math.exp(-5.5 * dt));
    }
    look.copy(shipPos).addScaledVector(shipBasis.forward, 2.4).addScaledVector(shipBasis.up, 0.05);
    camUp.copy(shipBasis.up).lerp(worldUp, 0.38).normalize();
    camera.position.copy(camPos);
    camera.up.copy(camUp);
    camera.lookAt(look);
    starShell.position.copy(camera.position);

    key.position.copy(shipPos).add(new THREE.Vector3(14, 22, 10));
    key.target.position.copy(shipPos);
    rim.position.copy(shipPos).add(new THREE.Vector3(-16, 8, -12));

    let lightIndex = 0;
    for (let i = 0; i < brazierS.length && lightIndex < brazierLights.length; i += 1) {
      if (brazierS[i] > s && brazierS[i] < s + 36) {
        brazierLights[lightIndex].position.copy(braziers[i]);
        lightIndex += 1;
      }
    }

    speedMat.opacity = 0.04 + speedNorm * 0.22;
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      line.z += dt * (10 + speedNorm * 46);
      if (line.z > -1.4) {
        line.z = -26 - hash01(i + seconds) * 20;
        const spin = hash01(i * 3 + Math.floor(seconds));
        line.x = Math.cos(spin * Math.PI * 2) * (1.6 + hash01(i + 4) * 2.4);
        line.y = Math.sin(spin * Math.PI * 2) * (0.9 + hash01(i + 6) * 1.4);
      }
      dummy.position.set(line.x, line.y, line.z);
      dummy.scale.set(1, 1, line.len * (0.6 + speedNorm));
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      speed.setMatrixAt(i, dummy.matrix);
    }
    speed.instanceMatrix.needsUpdate = true;

    for (const flame of fires) {
      const sScale = 0.55 + Math.sin(seconds * 9 + flame.position.x) * 0.08;
      flame.scale.set(sScale, sScale * 1.25, 1);
    }

    renderer.clear();
    renderer.render(starScene, camera);
    renderer.clearDepth();
    renderer.render(scene, camera);
    return seconds >= FLIGHT_SECONDS;
  }

  function dispose() {
    renderer.dispose();
    pmrem.dispose();
    envTex.dispose();
    map.dispose();
    normal.dispose();
    glow.dispose();
    scene.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.geometry) mesh.geometry.dispose();
      const material = mesh.material;
      if (Array.isArray(material)) material.forEach((item) => item.dispose());
      else if (material) material.dispose();
    });
  }

  return { frame, resize, dispose };
}
