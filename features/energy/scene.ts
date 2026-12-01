import * as THREE from "three";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";
import {
  clamp01,
  ENTRY_END,
  timeline,
  WORD_DURATION,
  WORD_HOLD,
  WORD_STAGGER,
  WORD_START,
  EXIT_DURATION,
} from "./timeline";

const ANGLE = (75 * Math.PI) / 180;
const j = (e: number) => new THREE.Vector3(e * Math.cos(ANGLE), -e * Math.sin(ANGLE), 0);
const power1Out = (u: number) => 1 - (1 - u) * (1 - u);
const cubicOut = (u: number) => 1 - Math.pow(1 - u, 3);
const C1 = 1.70158;
const backOut = (u: number) => 1 + (C1 + 1) * Math.pow(u - 1, 3) + C1 * Math.pow(u - 1, 2);
const backIn = (u: number) => (C1 + 1) * u * u * u - C1 * u * u;


export type Layout = "wide" | "tablet" | "portrait";
export const layoutFor = (aspect: number): Layout =>
  aspect < 0.65 ? "portrait" : aspect < 1.25 ? "tablet" : "wide";

const FINAL_POS: Record<Layout, THREE.Vector3> = {
  wide: new THREE.Vector3(1.1, -0.1, 0),
  tablet: new THREE.Vector3(0.55, -0.1, 0),
  portrait: new THREE.Vector3(0.3, -0.75, 0),
};

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((res, rej) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => res(img);
    img.onerror = () => rej(new Error(`No se pudo cargar ${src}`));
    img.src = src;
  });
}

const PHOTO = { originX: 330, originY: 80, width: 606, centerX: 633 };
const BODY_R_PX = 289;
const MID_Y_PX = 940;
const S = 0.36 / BODY_R_PX;
const toWorld = ([y, r]: number[]) => new THREE.Vector2(r * S, (MID_Y_PX - y) * S);

const PAINTED_PX = [
  [1735, 240], [1715, 262], [1700, 277], [1683, 289],
  [250, 289], [230, 280], [193, 266], [140, 243], [118, 239],
];
const TOP_METAL_PX = [[118, 239], [110, 244], [96, 243], [90, 237], [90, 226], [100, 220], [104, 214], [104, 0]];
const BOTTOM_METAL_PX = [[1770, 0], [1774, 150], [1790, 212], [1790, 222], [1770, 226], [1748, 230], [1735, 240]];
const PAINT_TOP_PX = 118;
const PAINT_BOTTOM_PX = 1735;
export const CAN_HEIGHT = 1700 * S;

function makeLabelTexture(img: HTMLImageElement, maxAniso: number) {
  const k = img.width / PHOTO.width;
  const W = 2048;
  const half = W / 2;
  const scaleY = half / (Math.PI * BODY_R_PX);
  const H = Math.round((PAINT_BOTTOM_PX - PAINT_TOP_PX) * scaleY);
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingQuality = "high";

  const bands = [...PAINTED_PX].reverse();
  for (let b = 0; b < bands.length - 1; b++) {
    const [y0, r0] = bands[b];
    const [y1, r1] = bands[b + 1];
    if (y1 <= y0) continue;
    const r = ((r0 + r1) / 2) * 0.985;
    const sy = (y0 - PHOTO.originY) * k;
    const sh = (y1 - y0) * k;
    const dy = (y0 - PAINT_TOP_PX) * scaleY;
    const dh = Math.max(1, (y1 - y0) * scaleY);
    for (let face = 0; face < 2; face++) {
      for (let c = 0; c < half; c++) {
        const theta = ((c + 0.5) / half - 0.5) * Math.PI;
        const sx = (PHOTO.centerX + Math.sin(theta) * r - PHOTO.originX) * k;
        ctx.drawImage(img, sx, sy, 1, sh, face * half + c, dy, 1, dh);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.offset.x = 0.25;
  tex.anisotropy = maxAniso;
  return tex;
}

function makeFlavorLabelTexture(img: HTMLImageElement, body: string, maxAniso: number) {
  const W = 2048;
  const half = W / 2;
  const H = Math.round((PAINT_BOTTOM_PX - PAINT_TOP_PX) * (half / (Math.PI * BODY_R_PX)));
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = body;
  ctx.fillRect(0, 0, W, H);
  ctx.imageSmoothingQuality = "high";
  const pw = img.naturalWidth;
  const ph = img.naturalHeight;
  const y0 = 0;
  const sh = ph;
  for (let face = 0; face < 2; face++) {
    for (let c = 0; c < half; c++) {
      const theta = ((c + 0.5) / half - 0.5) * Math.PI;
      const sx = Math.min(pw - 1, Math.max(0, (0.5 + Math.sin(theta) * 0.5) * pw));
      ctx.drawImage(img, sx, y0, 1, sh, face * half + c, 0, 1, H);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.offset.x = 0.25;
  tex.anisotropy = maxAniso;
  return tex;
}

function makeWordTexture(word: string, color: string, outline: boolean, maxAniso: number) {
  const W = 2048;
  const H = 512;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  let size = 420;
  ctx.font = `400 ${size}px Anton`;
  const w = ctx.measureText(word).width;
  if (w > W * 0.94) size = Math.floor((size * W * 0.94) / w);
  ctx.font = `400 ${size}px Anton`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if (outline) {
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(6, size * 0.022);
    ctx.lineJoin = "round";
    ctx.strokeText(word, W / 2, H / 2 + size * 0.04);
  } else {
    ctx.fillStyle = color;
    ctx.fillText(word, W / 2, H / 2 + size * 0.04);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  tex.userData.inkWidth = Math.min(w, W * 0.94) / W;
  return tex;
}

export type CanLook = {
  id: string;
  labelSrc: string;
  photo?: boolean;
  body: string;
  accent: string;
};

export type SceneOptions = {
  canvas: HTMLCanvasElement;
  hdrSrc: string;
  words: string[];
  look: CanLook;
};

export type EnergyScene = {
  update(p: number, spin: number, shiftY?: number): void;
  resize(width: number, height: number): void;
  setLook(look: CanLook): Promise<void>;
  setRim(r: number, g: number, b: number): void;
  dispose(): void;
};

export async function createEnergyScene(opts: SceneOptions): Promise<EnergyScene> {
  const renderer = new THREE.WebGLRenderer({ canvas: opts.canvas, antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
  camera.position.set(0, 0, 5.2);

  const [img, hdr] = await Promise.all([
    loadImage(opts.look.labelSrc),
    new RGBELoader().loadAsync(opts.hdrSrc),
    document.fonts.load("400 100px Anton"),
  ]);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromEquirectangular(hdr);
  scene.environment = envRT.texture;
  hdr.dispose();
  pmrem.dispose();

  const disposables: { dispose(): void }[] = [envRT];
  const metal = new THREE.MeshPhysicalMaterial({
    color: 0xe6e8ea,
    metalness: 1,
    roughness: 0.3,
    clearcoat: 0.3,
    clearcoatRoughness: 0.2,
  });

  const paintedGeo = new THREE.LatheGeometry(PAINTED_PX.map(toWorld), 96);
  const yTop = (MID_Y_PX - PAINT_TOP_PX) * S;
  const yBottom = (MID_Y_PX - PAINT_BOTTOM_PX) * S;
  const pos = paintedGeo.attributes.position;
  const uv = paintedGeo.attributes.uv;
  for (let v = 0; v < pos.count; v++) uv.setY(v, (pos.getY(v) - yBottom) / (yTop - yBottom));
  uv.needsUpdate = true;

  const buildLabel = (look: CanLook, image: HTMLImageElement) => {
    const tex = look.photo ? makeLabelTexture(image, maxAniso) : makeFlavorLabelTexture(image, look.body, maxAniso);
    tex.userData.heightScale = look.photo
      ? 1
      : ((image.naturalHeight / image.naturalWidth) * 2 * BODY_R_PX) / (PAINT_BOTTOM_PX - PAINT_TOP_PX);
    return tex;
  };
  const labelCache = new Map<string, THREE.Texture>();
  const labelTex = buildLabel(opts.look, img);
  labelCache.set(opts.look.id, labelTex);
  const labelMat = new THREE.MeshPhysicalMaterial({
    map: labelTex,
    roughness: 0.32,
    metalness: 0.5,
    clearcoat: 0.5,
    clearcoatRoughness: 0.2,
    envMapIntensity: 1,
  });
  const topGeo = new THREE.LatheGeometry(TOP_METAL_PX.map(toWorld).reverse(), 96);
  const bottomGeo = new THREE.LatheGeometry(BOTTOM_METAL_PX.map(toWorld), 96);

  const tabGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.012, 40);
  const tab = new THREE.Mesh(tabGeo, metal);
  tab.position.set(0, (MID_Y_PX - 104) * S + 0.008, 0.06);
  tab.scale.set(1, 1, 1.45);

  const paintedMesh = new THREE.Mesh(paintedGeo, labelMat);
  const topMesh = new THREE.Mesh(topGeo, metal);
  const bottomMesh = new THREE.Mesh(bottomGeo, metal);
  const tabY = tab.position.y;
  const paintMid = (yTop + yBottom) / 2;
  const applyHeight = (k: number) => {
    paintedMesh.scale.y = k;
    paintedMesh.position.y = paintMid * (1 - k);
    const dTop = (yTop - paintMid) * (k - 1);
    const dBottom = (yBottom - paintMid) * (k - 1);
    topMesh.position.y = dTop;
    tab.position.y = tabY + dTop;
    bottomMesh.position.y = dBottom;
  };

  const spinGroup = new THREE.Group();
  spinGroup.add(paintedMesh, topMesh, bottomMesh, tab);

  applyHeight(labelTex.userData.heightScale);

  const product = new THREE.Group();
  product.add(spinGroup);
  scene.add(product);

  const rimWhite = new THREE.DirectionalLight(0xffffff, 3);
  rimWhite.position.set(-4, 3, -3);
  const rimGreen = new THREE.DirectionalLight(0x7cff00, 2.5);
  rimGreen.position.set(4, -1, -3);
  const key = new THREE.DirectionalLight(0xffffff, 0.6);
  key.position.set(2, 2, 5);
  scene.add(rimWhite, rimGreen, key);
  disposables.push(paintedGeo, topGeo, bottomGeo, metal, labelMat, tabGeo);

  const planeGeo = new THREE.PlaneGeometry(5.3, 1.325);
  disposables.push(planeGeo);
  const wordTextures = (color: string) =>
    opts.words.map((w, i) => makeWordTexture(w, color, i < opts.words.length - 1, maxAniso));
  let wordColor = opts.look.accent;
  const initialWords = wordTextures(wordColor);
  const wordMeshes = opts.words.map((w, i) => {
    const tex = initialWords[i];
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      toneMapped: false,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(planeGeo, mat);
    mesh.renderOrder = 1 + i;
    mesh.visible = false;
    scene.add(mesh);
    disposables.push(mat);
    return mesh;
  });

  await renderer.compileAsync(scene, camera);

  const { exitStart, total, handoffStart } = timeline(opts.words.length);
  let layout: Layout = "wide";
  let viewW = 1;
  let viewH = 1;
  let wordOffsets: number[] = opts.words.map(() => 0);

  const CAN_CLEAR = 0.95;
  function layoutWords() {
    const zDist = camera.position.z - MID.z;
    const halfW = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * zDist * camera.aspect;
    wordOffsets = wordMeshes.map((m, i) => {
      const map = (m.material as THREE.MeshBasicMaterial).map;
      const textW = (map?.userData.inkWidth ?? 0.9) * 5.3 * m.scale.x;
      const wanted = CAN_CLEAR + textW / 2;
      const room = halfW * 0.95 - textW / 2;
      const off = Math.max(0, Math.min(wanted, room));
      return i % 2 === 0 ? -off : off;
    });
  }

  const A = new THREE.Vector3();
  const B = new THREE.Vector3();
  const MID = new THREE.Vector3(0, 0, -1);

  function update(p: number, spin: number, shiftY = 0) {
    const t = clamp01(p) * total;
    if (shiftY > 0.5) camera.setViewOffset(viewW, viewH, 0, Math.min(shiftY, viewH) / 2, viewW, viewH);
    else if (camera.view?.enabled) camera.clearViewOffset();

    let rotZ = 0.2;
    if (p >= handoffStart) {
      const e = cubicOut(clamp01((p - handoffStart) / (1 - handoffStart)));
      product.position.copy(j(4)).lerp(FINAL_POS[layout], e);
      rotZ = 0.2 + (-0.12 - 0.2) * e;
    } else if (t >= exitStart) {
      const u = clamp01((t - exitStart) / EXIT_DURATION);
      product.position.copy(j(4)).multiplyScalar(backIn(u));
    } else {
      const u = clamp01(t / ENTRY_END);
      product.position.copy(j(-4)).multiplyScalar(1 - backOut(u));
    }
    product.rotation.z = rotZ;
    spinGroup.rotation.y = spin;

    wordMeshes.forEach((mesh, i) => {
      const local = (t - (WORD_START + i * WORD_STAGGER)) / WORD_DURATION;
      if (local <= 0 || local >= 1) {
        mesh.visible = false;
        return;
      }
      mesh.visible = true;
      const ox = wordOffsets[i];
      const [h0, h1] = WORD_HOLD;
      if (local < h0) {
        A.copy(j(7)).setZ(2);
        mesh.position.copy(A).lerp(MID, power1Out(local / h0));
      } else if (local <= h1) {
        mesh.position.copy(MID);
      } else {
        B.copy(j(-7)).setZ(-7);
        mesh.position.copy(MID).lerp(B, power1Out((local - h1) / (1 - h1)));
      }
      mesh.position.x += ox;
    });

    renderer.render(scene, camera);
  }

  function resize(width: number, height: number) {
    if (!width || !height) return;
    const aspect = width / height;
    layout = layoutFor(aspect);
    viewW = width;
    viewH = height;
    camera.aspect = aspect;
    camera.position.z = aspect < 0.65 ? 7.1 : 5.2;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    const portrait = layout === "portrait";
    product.scale.setScalar((portrait ? 0.8 : 1.1) * 0.85);
    wordMeshes.forEach((m) => m.scale.setScalar(portrait ? 0.57 : 1));
    layoutWords();
  }

  let lookToken = 0;
  let disposed = false;
  async function setLook(look: CanLook) {
    const token = ++lookToken;
    let tex = labelCache.get(look.id);
    if (!tex) {
      const image = await loadImage(look.labelSrc);
      if (disposed) return;
      tex = labelCache.get(look.id) ?? buildLabel(look, image);
      labelCache.set(look.id, tex);
      renderer.initTexture(tex);
    }
    if (disposed || token !== lookToken) return;
    labelMat.map = tex;
    labelMat.needsUpdate = true;
    applyHeight(tex.userData.heightScale);
    if (look.accent !== wordColor) {
      wordColor = look.accent;
      const next = wordTextures(wordColor);
      wordMeshes.forEach((m, i) => {
        const mat = m.material as THREE.MeshBasicMaterial;
        mat.map?.dispose();
        mat.map = next[i];
        mat.needsUpdate = true;
      });
      layoutWords();
    }
  }

  function setRim(r: number, g: number, b: number) {
    rimGreen.color.setRGB(r, g, b, THREE.SRGBColorSpace);
  }

  function dispose() {
    disposed = true;
    labelCache.forEach((t) => t.dispose());
    labelCache.clear();
    wordMeshes.forEach((m) => (m.material as THREE.MeshBasicMaterial).map?.dispose());
    disposables.forEach((d) => d.dispose());
    scene.environment = null;
    renderer.dispose();
  }

  return { update, resize, setLook, setRim, dispose };
}
