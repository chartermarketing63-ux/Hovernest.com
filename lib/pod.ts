import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { contactShadow } from './drone';

/**
 * HATZE D1 delivery capsule, modelled from the film's exploded view.
 * explode(t): 0 closed, ~0.35 lower doors open, 1 every part pulled apart.
 */
export type PodPart = { key: string; label: string; anchor: THREE.Object3D; center: THREE.Vector3 };

export function createPodStage(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  const key = new THREE.SpotLight(0xffffff, 70, 30, Math.PI / 5, 0.6, 1.4);
  key.position.set(1, 8, 4);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(0xb9a6ff, 1.4);
  rim.position.set(-5, 2, -5);
  scene.add(rim, new THREE.HemisphereLight(0xffffff, 0x111118, 0.5));

  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x);
  const shell = track(new THREE.MeshPhysicalMaterial({ color: 0xe4e4e6, roughness: 0.38, clearcoat: 0.6, clearcoatRoughness: 0.3, side: THREE.DoubleSide }));
  const inner = track(new THREE.MeshStandardMaterial({ color: 0x17171b, roughness: 0.6, side: THREE.DoubleSide }));
  const black = track(new THREE.MeshStandardMaterial({ color: 0x0e0e10, roughness: 0.45, metalness: 0.2, side: THREE.DoubleSide }));
  const metal = track(new THREE.MeshStandardMaterial({ color: 0xb8b9bd, roughness: 0.25, metalness: 0.9 }));
  const purple = track(new THREE.MeshStandardMaterial({ color: 0x6836ed, emissive: 0x7b4dff, emissiveIntensity: 1.4 }));
  const card = track(new THREE.MeshStandardMaterial({ color: 0xa8734a, roughness: 0.85 }));
  const cardTop = track(new THREE.MeshStandardMaterial({ color: 0xeeeae2, roughness: 0.8 }));
  const label = track(new THREE.MeshStandardMaterial({ color: 0xf4f2ec, roughness: 0.9 }));

  const root = new THREE.Group();
  scene.add(root);
  const R = 0.5, L = 1.5; // radius, length of the cylindrical mid-section (axis X)
  const mesh = (g: THREE.BufferGeometry, m: THREE.Material, parent: THREE.Object3D) => {
    track(g);
    const o = new THREE.Mesh(g, m);
    o.castShadow = o.receiveShadow = true;
    parent.add(o);
    return o;
  };
  type Part = { o: THREE.Group; home: THREE.Vector3; out: THREE.Vector3; rotOut: THREE.Euler; delay: number; key: string; label: string };
  const parts: Part[] = [];
  const part = (key: string, labelTxt: string, out: [number, number, number], rotOut: [number, number, number] = [0, 0, 0], delay = 0) => {
    const o = new THREE.Group();
    root.add(o);
    const p: Part = { o, home: new THREE.Vector3(), out: new THREE.Vector3(...out), rotOut: new THREE.Euler(...rotOut), delay, key, label: labelTxt };
    parts.push(p);
    return o;
  };

  // top shell: upper half-cylinder with its inner lining and purple light line
  const top = part('shell', 'Top shell', [0, 1.05, 0], [0, 0, 0], 0.1);
  const half = new THREE.CylinderGeometry(R, R, L, 64, 1, true, 0, Math.PI);
  half.rotateZ(Math.PI / 2);
  mesh(half, shell, top);
  const halfIn = new THREE.CylinderGeometry(R * 0.96, R * 0.96, L, 64, 1, true, 0, Math.PI);
  halfIn.rotateZ(Math.PI / 2);
  mesh(halfIn, inner, top);
  for (const z of [1, -1]) {
    const line = mesh(new THREE.BoxGeometry(L * 0.86, 0.016, 0.01), purple, top);
    line.position.set(0, 0.02, z * (R + 0.002));
  }
  // logo plate
  const logo = mesh(new THREE.BoxGeometry(0.34, 0.08, 0.01), purple, top);
  logo.position.set(0.15, 0.24, R * 0.97);
  logo.rotation.x = -0.5;

  // winch hook / latch on top
  const hook = part('hook', 'Winch latch', [0, 1.9, 0], [0, 1.2, 0], 0.0);
  mesh(new THREE.CylinderGeometry(0.05, 0.09, 0.08, 24), metal, hook).position.y = R + 0.04;
  mesh(new THREE.SphereGeometry(0.06, 20, 12), metal, hook).position.y = R + 0.12;
  const cable = mesh(new THREE.CylinderGeometry(0.006, 0.006, 3, 8), black, hook);
  cable.position.y = R + 1.62;

  // docking rail under the shell
  const rail = part('rail', 'Docking rail', [0, 0.55, 0.0], [0, 0, 0], 0.15);
  mesh(new THREE.BoxGeometry(L * 0.8, 0.03, 0.2), metal, rail).position.y = -0.02;
  for (const x of [-0.45, 0.45]) mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.09, 16), metal, rail).position.set(x, -0.08, 0);

  // end caps (domes) at both ends
  for (const s of [-1, 1]) {
    const cap = part(s < 0 ? 'capL' : 'capR', 'End cap', [s * 1.15, 0.1, 0.15], [0, s * 0.5, s * 0.25], 0.2);
    const d = new THREE.SphereGeometry(R, 48, 24, 0, Math.PI);
    d.rotateY(s > 0 ? Math.PI / 2 : -Math.PI / 2);
    d.scale(0.62, 1, 1);
    mesh(d, shell, cap).position.x = s * L / 2;
    const dIn = new THREE.SphereGeometry(R * 0.96, 48, 24, 0, Math.PI);
    dIn.rotateY(s > 0 ? Math.PI / 2 : -Math.PI / 2);
    dIn.scale(0.6, 1, 1);
    mesh(dIn, inner, cap).position.x = s * L / 2;
    const pin = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.12, 16), metal, cap);
    pin.rotation.z = Math.PI / 2;
    pin.position.set(s * (L / 2 - 0.02), 0, 0);
  }

  // lower doors: two quarter-cylinders that swing open, then pull away
  for (const s of [-1, 1]) {
    const door = part(s < 0 ? 'doorL' : 'doorR', 'Lower door', [0, -0.75, s * 0.55], [s * 0.9, 0, 0], 0.3);
    const q = new THREE.CylinderGeometry(R, R, L, 40, 1, true, s > 0 ? Math.PI * 1.5 : Math.PI, Math.PI / 2);
    q.rotateZ(Math.PI / 2);
    q.translate(0, 0, -s * R); // hinge along the side edge
    mesh(q, black, door);
    parts[parts.length - 1].home.set(0, 0, s * R);
  }

  // parcel inside, with two retaining bands
  const parcel = part('parcel', 'Parcel bay · 3 kg', [0, -0.05, 0], [0, 0.35, 0], 0.4);
  const box = mesh(new THREE.BoxGeometry(0.78, 0.5, 0.56), card, parcel);
  box.position.y = -0.06;
  const lid = mesh(new THREE.BoxGeometry(0.8, 0.06, 0.58), cardTop, parcel);
  lid.position.y = 0.2;
  const tag = mesh(new THREE.BoxGeometry(0.24, 0.14, 0.005), label, parcel);
  tag.position.set(0.12, -0.08, 0.283);
  const bands = part('bands', 'Retaining bands', [0, -0.05, -0.75], [0, 0, 0], 0.45);
  for (const x of [-0.26, 0.26]) {
    const ring = mesh(new THREE.TorusGeometry(0.43, 0.012, 8, 64), black, bands);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = x;
  }

  // grip straps (the black loops under the capsule)
  for (const s of [-1, 1]) {
    const st = part(s < 0 ? 'strapL' : 'strapR', 'Grip strap', [s * 0.9, -1.25, 0], [0, 0, s * 0.3], 0.35);
    const u = new THREE.TorusGeometry(0.3, 0.02, 8, 40, Math.PI);
    u.rotateZ(Math.PI);
    u.scale(1, 1.3, 1);
    const m = mesh(u, black, st);
    m.rotation.y = Math.PI / 2;
    m.position.set(s * 0.45, -R * 0.55, 0);
  }

  const shadow = contactShadow(5, 0.6);
  shadow.position.y = -1.35;
  scene.add(shadow);

  const clamp = (v: number) => Math.min(1, Math.max(0, v));
  const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  /** t in 0..1. 0..0.35: doors swing open; 0.35..1: full explode. */
  const explode = (t: number) => {
    const open = ease(clamp(t / 0.35));
    const ex = clamp((t - 0.3) / 0.7);
    for (const p of parts) {
      const e = ease(clamp((ex - p.delay * 0.6) / (1 - p.delay * 0.6)));
      let sx = 0, sy = 0, sz = 0;
      if (p.key.startsWith('door')) {
        // hinge along the bottom edge: swing down and out before pulling away
        const s = p.key === 'doorL' ? -1 : 1;
        p.o.rotation.x = -s * open * 1.1 + p.rotOut.x * e * 0.2;
        sy = -open * 0.12;
      } else {
        p.o.rotation.set(p.rotOut.x * e, p.rotOut.y * e, p.rotOut.z * e);
      }
      if (p.key === 'parcel' || p.key === 'bands') sy += -open * 0.35 - e * 0.15;
      p.o.position.set(p.home.x + p.out.x * e + sx, p.home.y + p.out.y * e + sy, p.home.z + p.out.z * e + sz);
    }
  };

  const anchors: PodPart[] = [];
  const seen = new Set<string>();
  for (const p of parts) {
    if (seen.has(p.label)) continue;
    seen.add(p.label);
    p.o.position.copy(p.home);
    root.updateMatrixWorld(true);
    const c = p.o.worldToLocal(new THREE.Box3().setFromObject(p.o).getCenter(new THREE.Vector3()));
    anchors.push({ key: p.key, label: p.label, anchor: p.o, center: c });
  }

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const dispose = () => { disposables.forEach((d) => d.dispose()); env.dispose(); pmrem.dispose(); renderer.dispose(); };
  return { renderer, scene, camera, root, explode, anchors, resize, dispose };
}
