import * as THREE from "three";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const SPACING = 3.5;
const MIN_CLONES = 24;
const OPENING = 4.5;
const DAMP = 10;
const DT_MAX = 0.05;
const MAX_DPR = 1.5;
const PIXEL_BUDGET = 1_300_000;
const MIN_QUALITY = 0.8;
const PI = Math.PI;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const power4Out = (p: number) => 1 - Math.pow(1 - clamp(p, 0, 1), 5);
const wrap = (v: number, min: number, max: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};
const mod = (n: number, m: number) => ((n % m) + m) % m;

const imageCache = new Map<string, Promise<HTMLImageElement>>();
function loadImage(src: string) {
  let p = imageCache.get(src);
  if (!p) {
    p = new Promise<HTMLImageElement>((res, rej) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => img.decode().then(() => res(img), () => res(img));
      img.onerror = () => {
        imageCache.delete(src);
        rej(new Error(`No se pudo cargar ${src}`));
      };
      img.src = src;
    });
    imageCache.set(src, p);
  }
  return p;
}

function labelTexture(img: HTMLImageElement, aniso: number) {
  const tex = new THREE.Texture(img);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = Math.min(8, aniso);
  tex.needsUpdate = true;
  return tex;
}

function wrapLabelUVs(geo: THREE.BufferGeometry) {
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    const s = uv.getX(i);
    const front = s < 0.5;
    const d = s - (front ? 0.25 : 0.75);
    uv.setXY(i, (front ? 0.5 : 1.5) + Math.sin(d * 2 * PI) * 0.5, 0.035 + uv.getY(i) * 0.93);
  }
  uv.needsUpdate = true;
}

const R = 0.6;

function canGeometries(shellH: number) {
  const top = shellH / 2;
  const shell = new THREE.CylinderGeometry(R, R, shellH, 96, 1, true, -PI / 2);
  wrapLabelUVs(shell);
  const topGeo = new THREE.LatheGeometry(
    [
      [R, top], [R * 0.97, top + 0.05], [R * 0.86, top + 0.13], [R * 0.86, top + 0.17],
      [R * 0.83, top + 0.19], [R * 0.8, top + 0.17], [R * 0.79, top + 0.12], [0, top + 0.12],
    ].map(([r, y]) => new THREE.Vector2(r, y)),
    96,
  );
  const bottomGeo = new THREE.LatheGeometry(
    [
      [0, -top - 0.03], [R * 0.72, -top - 0.1], [R * 0.82, -top - 0.13], [R * 0.9, -top - 0.11],
      [R * 0.97, -top - 0.05], [R, -top],
    ].map(([r, y]) => new THREE.Vector2(r, y)),
    96,
  );
  const ring = new THREE.Shape();
  ring.absellipse(0, 0, R * 0.36, R * 0.24, 0, 2 * PI, false, 0);
  const hole = new THREE.Path();
  hole.absellipse(0, -R * 0.08, R * 0.22, R * 0.1, 0, 2 * PI, true, 0);
  ring.holes.push(hole);
  const tabGeo = new THREE.ExtrudeGeometry(ring, { depth: 0.012, bevelEnabled: false, curveSegments: 32 });
  tabGeo.rotateX(-PI / 2);
  tabGeo.translate(0, top + 0.122, R * 0.12);
  const rivetGeo = new THREE.CylinderGeometry(R * 0.06, R * 0.06, 0.02, 20);
  rivetGeo.translate(0, top + 0.13, R * 0.12 + R * 0.14);

  for (const g of [shell, topGeo, bottomGeo, tabGeo, rivetGeo]) g.rotateX(PI / 2);
  return { shell, topGeo, bottomGeo, tabGeo, rivetGeo };
}

export type CarouselFlavor = { name: string; front: string; back: string };

export type CarouselOptions = {
  canvas: HTMLCanvasElement;
  section: HTMLElement;
  hdrSrc: string;
  flavors: CarouselFlavor[];
  reduced: boolean;
  onIndex: (i: number) => void;
};

export type FlavorCarousel = {
  step(dir: number): void;
  goTo(i: number): void;
  setPaused(p: boolean): void;
  setReduced(r: boolean): void;
  setActive(a: boolean): void;
  replay(): void;
  dispose(): void;
};

export async function createFlavorCarousel(opts: CarouselOptions): Promise<FlavorCarousel> {
  const { canvas, section, flavors } = opts;
  const N = flavors.length;

  const [images, hdr] = await Promise.all([
    Promise.all(flavors.map((f) => Promise.all([loadImage(f.front), loadImage(f.back)]))),
    new RGBELoader().loadAsync(opts.hdrSrc).catch(() => {
      throw new Error(`No se pudo cargar ${opts.hdrSrc}`);
    }),
    document.fonts.ready,
  ]);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.72;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const aniso = renderer.capabilities.getMaxAnisotropy();

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(20, 1, 0.1, 200);
  camera.position.set(0, 0, 29);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envRT = pmrem.fromEquirectangular(hdr);
  scene.environment = envRT.texture;
  hdr.dispose();

  const disposables: { dispose(): void }[] = [envRT, pmrem];

  const metal = new THREE.MeshPhysicalMaterial({
    color: 0xa4abb3,
    metalness: 0.9,
    roughness: 0.2,
    sheen: 0.8,
    clearcoat: 1,
    envMapIntensity: 3,
    side: THREE.DoubleSide,
  });
  disposables.push(metal);

  const labelMats = images.map(([front]) => {
    const map = labelTexture(front, aniso);
    const mat = new THREE.MeshPhysicalMaterial({
      map,
      color: 0xd3d3d3,
      metalness: 0.12,
      roughness: 0.62,
      sheen: 0.05,
      clearcoat: 0.12,
      clearcoatRoughness: 0.3,
      envMapIntensity: 0.35,
    });
    renderer.initTexture(map);
    disposables.push(map, mat);
    return mat;
  });

  const aspects = images.map(([front]) => (0.93 * front.naturalHeight) / front.naturalWidth).sort((a, b) => a - b);
  const shellH = clamp((aspects[Math.floor(aspects.length / 2)] * 2 * R) / 1.15, 1.6, 3.4);
  const { shell, topGeo, bottomGeo, tabGeo, rivetGeo } = canGeometries(shellH);
  const metalGeo = mergeGeometries([topGeo, bottomGeo, tabGeo, rivetGeo].map((g) => (g.index ? g.toNonIndexed() : g)));
  disposables.push(shell, topGeo, bottomGeo, tabGeo, rivetGeo, metalGeo);

  const perFlavor = Math.ceil(MIN_CLONES / N);
  const total = N * perFlavor;
  const HALF = (total * SPACING) / 2;
  const shells = labelMats.map((mat) => {
    const m = new THREE.InstancedMesh(shell, mat, perFlavor);
    m.name = "Shell";
    m.frustumCulled = false;
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(m);
    return m;
  });
  const metalMesh = new THREE.InstancedMesh(metalGeo, metal, total);
  metalMesh.name = "Metal";
  metalMesh.frustumCulled = false;
  metalMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(metalMesh);
  disposables.push(...shells, metalMesh);

  const canPos = new THREE.Vector3();
  const canQuat = new THREE.Quaternion();
  const canEuler = new THREE.Euler();
  const canScale = new THREE.Vector3(1.2, 1.2, 1.2);
  const canMatrix = new THREE.Matrix4();
  const childMatrix = new THREE.Matrix4();
  const childEuler = new THREE.Euler();
  const childQuat = new THREE.Quaternion();
  const childScale = new THREE.Vector3(1, 1, 1.15);
  const zero = new THREE.Vector3();
  const hidden = new THREE.Matrix4().makeScale(0, 0, 0);

  const spots = [
    { pos: [0, 3.5, 0], target: [0, 0, 1] },
    { pos: [0, -3, 2], target: [0, 0, 1.8] },
  ].map(({ pos, target }) => {
    const s = new THREE.SpotLight(0xffffff, 0, 8, PI / 4, 1, 0.1);
    s.position.set(pos[0], pos[1], pos[2]);
    s.target.position.set(target[0], target[1], target[2]);
    scene.add(s, s.target);
    return s;
  });

  let width = 1;
  let height = 1;
  let ratio = 1;
  let position = 0;
  let target = 0;
  let elapsed = 0;
  let reduced = opts.reduced;
  let paused = false;
  let active = false;
  let pageVisible = !document.hidden;
  let raf = 0;
  let last = 0;
  let lastIndex = -1;
  let dirty = true;
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  const drag = { id: -1, startX: 0, startY: 0, lastX: 0, lastDelta: 0, lastTime: 0, horizontal: false, decided: false };

  const indexOf = (t: number) => mod(Math.round(t / SPACING), N);
  const emitIndex = () => {
    const i = indexOf(target);
    if (i !== lastIndex) {
      lastIndex = i;
      opts.onIndex(i);
    }
  };

  function layout() {
    const q = power4Out((elapsed - 2) / 2.5);
    const spacing = lerp(10, 1, q);
    const wave = q;
    const aspect = width / height;
    camera.position.z = lerp(25, 29, power4Out((elapsed - 1) / 2.5)) * (aspect < 0.8 ? 1.08 : 1);

    const ramp = 30 * power4Out(elapsed / 2.5);
    const light = lerp(ramp, 50, q);
    for (const s of spots) {
      s.intensity = light / 2;
      s.angle = (PI / 4) * (2 - q);
    }

    for (let i = 0; i < total; i++) {
      const x = wrap(i * SPACING - position, -HALF, HALF);
      const canX = x * spacing;
      const shellMesh = shells[i % N];
      const slot = Math.floor(i / N);
      if (Math.abs(canX) >= 30) {
        shellMesh.setMatrixAt(slot, hidden);
        metalMesh.setMatrixAt(i, hidden);
        continue;
      }
      const influence = clamp(1 - Math.abs(x) / SPACING, 0, 1);
      const yaw = (canX * 0.5 - PI / 9) * wave;
      canPos.set(canX, Math.sin(canX * 0.25 * ratio * wave), (-Math.abs(x) - 0.2) * wave);
      canEuler.set(
        (-PI / 9) * wave + (mouse.sy / 1280) * 0.2 * influence,
        yaw + (mouse.sx / 1280) * 0.2 * influence,
        (PI / 16) * wave,
      );
      canMatrix.compose(canPos, canQuat.setFromEuler(canEuler), canScale);
      const spin = (PI / 9) * (1 - q) * influence;
      childEuler.set(-PI / 2, 0, yaw * 0.6 + spin);
      childMatrix.compose(zero, childQuat.setFromEuler(childEuler), childScale);
      canMatrix.multiply(childMatrix);
      shellMesh.setMatrixAt(slot, canMatrix);
      metalMesh.setMatrixAt(i, canMatrix);
    }
    for (const m of shells) m.instanceMatrix.needsUpdate = true;
    metalMesh.instanceMatrix.needsUpdate = true;
  }

  function render() {
    layout();
    renderer.render(scene, camera);
  }

  function frame(now: number) {
    raf = 0;
    if (!running()) return;
    const dt = Math.min(DT_MAX, last ? (now - last) / 1000 : 0);
    last = now;
    elapsed = reduced ? OPENING : Math.min(OPENING, elapsed + dt);
    if (drag.id < 0 || !drag.horizontal) target = Math.round(target / SPACING) * SPACING;
    const k = 1 - Math.exp(-DAMP * dt);
    position = reduced ? target : position + (target - position) * k;
    mouse.sx += (mouse.x - mouse.sx) * k;
    mouse.sy += (mouse.y - mouse.sy) * k;
    if (Math.abs(target - position) < 1e-4) position = target;

    const settled =
      elapsed >= OPENING &&
      drag.id < 0 &&
      position === target &&
      Math.abs(mouse.x - mouse.sx) < 0.5 &&
      Math.abs(mouse.y - mouse.sy) < 0.5;
    if (!settled || dirty) {
      render();
      dirty = false;
      adaptResolution(dt);
    }
    raf = requestAnimationFrame(frame);
  }

  let quality = 1;
  let frameAvg = 1 / 60;
  let slowFrames = 0;
  const targetRatio = () =>
    Math.min(window.devicePixelRatio || 1, MAX_DPR, Math.sqrt(PIXEL_BUDGET / Math.max(1, width * height))) * quality;
  const applyRatio = () => {
    renderer.setPixelRatio(targetRatio());
    renderer.setSize(width, height, false);
  };
  function adaptResolution(dt: number) {
    if (!dt) return;
    frameAvg += (dt - frameAvg) * 0.15;
    slowFrames = frameAvg > 0.021 ? slowFrames + 1 : 0;
    if (slowFrames > 20 && quality > MIN_QUALITY) {
      quality = Math.max(MIN_QUALITY, quality - 0.1);
      applyRatio();
      slowFrames = 0;
      frameAvg = 1 / 60;
    }
  }

  const running = () => active && pageVisible && !paused;
  function sync() {
    if (running()) {
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    } else if (raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  function moveTarget(t: number) {
    target = t;
    if (paused || reduced) {
      target = Math.round(target / SPACING) * SPACING;
      position = target;
      if (paused) render();
    }
    emitIndex();
  }

  const onPointerDown = (e: PointerEvent) => {
    if (drag.id >= 0 || (e.pointerType === "mouse" && e.button !== 0)) return;
    drag.id = e.pointerId;
    drag.startX = drag.lastX = e.clientX;
    drag.startY = e.clientY;
    drag.lastDelta = 0;
    drag.lastTime = performance.now();
    drag.horizontal = false;
    drag.decided = false;
  };
  const onPointerMove = (e: PointerEvent) => {
    const rect = section.getBoundingClientRect();
    if (e.pointerType === "mouse") {
      mouse.x = e.clientX - (rect.left + rect.width / 2);
      mouse.y = e.clientY - (rect.top + rect.height / 2);
    }
    if (e.pointerId !== drag.id) return;
    if (!drag.decided) {
      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      if (Math.hypot(dx, dy) < 8) return;
      drag.decided = true;
      drag.horizontal = Math.abs(dx) > Math.abs(dy);
      if (!drag.horizontal) {
        drag.id = -1;
        return;
      }
      canvas.setPointerCapture?.(e.pointerId);
      drag.lastX = e.clientX;
    }
    const delta = e.clientX - drag.lastX;
    drag.lastX = e.clientX;
    drag.lastDelta = delta;
    drag.lastTime = performance.now();
    moveTarget(target - delta * 0.02);
  };
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const onPointerUp = (e: PointerEvent) => {
    if (e.pointerId !== drag.id) return;
    const wasDrag = drag.horizontal;
    drag.id = -1;
    drag.horizontal = false;
    if (canvas.hasPointerCapture?.(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
    if (wasDrag) {
      const throwBy = performance.now() - drag.lastTime < 100 ? -drag.lastDelta * 0.16 : 0;
      moveTarget(Math.round((target + throwBy) / SPACING) * SPACING);
      return;
    }
    if (drag.decided) return;
    const rect = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    for (const m of shells) m.computeBoundingSphere();
    const hit = raycaster.intersectObjects(shells, false)[0];
    if (!hit || hit.instanceId === undefined) return;
    const canIndex = hit.instanceId * N + shells.indexOf(hit.object as (typeof shells)[number]);
    const x = wrap(canIndex * SPACING - position, -HALF, HALF);
    if (x > SPACING / 2) moveTarget(Math.round(target / SPACING) * SPACING + SPACING);
    else if (x < -SPACING / 2) moveTarget(Math.round(target / SPACING) * SPACING - SPACING);
  };
  const onPointerLeave = (e: PointerEvent) => {
    if (e.pointerType === "mouse") mouse.x = mouse.y = 0;
  };
  let wheelLock = 0;
  const onWheel = (e: WheelEvent) => {
    if (e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 4) return;
    e.preventDefault();
    const now = performance.now();
    if (now < wheelLock) return;
    wheelLock = now + 280;
    api.step(e.deltaX > 0 ? 1 : -1);
  };

  canvas.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerUp);
  section.addEventListener("pointerleave", onPointerLeave);
  section.addEventListener("wheel", onWheel, { passive: false });

  const onVisibility = () => {
    pageVisible = !document.hidden;
    sync();
  };
  document.addEventListener("visibilitychange", onVisibility);

  await renderer.compileAsync(scene, camera);

  const ro = new ResizeObserver(() => {
    width = Math.max(1, canvas.clientWidth);
    height = Math.max(1, canvas.clientHeight);
    ratio = clamp(1440 / Math.max(1, section.clientWidth), 1, 2.4);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    applyRatio();
    dirty = true;
    if (!raf) render();
  });
  ro.observe(canvas);

  emitIndex();

  const api: FlavorCarousel = {
    step(dir) {
      moveTarget(Math.round(target / SPACING) * SPACING + dir * SPACING);
    },
    goTo(i) {
      const cur = indexOf(target);
      let diff = mod(i - cur, N);
      if (diff > N / 2) diff -= N;
      moveTarget(Math.round(target / SPACING) * SPACING + diff * SPACING);
    },
    setPaused(p) {
      paused = p;
      sync();
    },
    setReduced(r) {
      reduced = r;
      if (r) {
        elapsed = OPENING;
        target = Math.round(target / SPACING) * SPACING;
        position = target;
        render();
      }
    },
    setActive(a) {
      active = a;
      sync();
    },
    replay() {
      elapsed = reduced ? OPENING : 0;
      position = target = 0;
      mouse.x = mouse.y = mouse.sx = mouse.sy = 0;
      drag.id = -1;
      emitIndex();
      render();
      sync();
    },
    dispose() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      section.removeEventListener("pointerleave", onPointerLeave);
      section.removeEventListener("wheel", onWheel);
      document.removeEventListener("visibilitychange", onVisibility);
      disposables.forEach((d) => d.dispose());
      scene.environment = null;
      renderer.dispose();
    },
  };
  return api;
}
