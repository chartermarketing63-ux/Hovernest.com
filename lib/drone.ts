import * as THREE from 'three';

/**
 * Procedural, web-ready model of HATZE D1 (R07), Hovernest's delivery drone design:
 * white winged VTOL, 4 lift rotors on twin booms, rear pusher, arch-shaped tail,
 * no landing legs, delivery capsule on a cable. Front of the aircraft faces +Z.
 * Approximated from the design brief; replace with the R07 .glb when available.
 */

export type DroneRig = {
  root: THREE.Group;
  rotors: THREE.Object3D[];
  blurDiscs: THREE.Mesh[];
  leds: THREE.Mesh[];
  setSpin: (speed: number) => void; // 0..1
  /** Staggered build-up: 0 = parts scattered/hidden, 1 = fully assembled. */
  assemble: (t: number) => void;
  update: (dt: number) => void;
  dispose: () => void;
};

function taperedTube(
  curve: THREE.Curve<THREE.Vector3>,
  segs: number,
  radius: number,
  taper: (t: number) => number,
  flatten = 1,
) {
  const geo = new THREE.TubeGeometry(curve, segs, radius, 20, false);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const radial = 21; // radialSegments + 1
  const v = new THREE.Vector3();
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const c = curve.getPointAt(t);
    const s = taper(t);
    for (let j = 0; j < radial; j++) {
      const idx = i * radial + j;
      v.fromBufferAttribute(pos, idx).sub(c);
      v.x *= s;
      v.z *= s;
      v.y *= s * flatten;
      v.add(c);
      pos.setXYZ(idx, v.x, v.y, v.z);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

export function buildDrone(): DroneRig {
  const root = new THREE.Group();
  root.name = 'HATZE-D1';
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x);

  // ---------- materials
  const shell = track(new THREE.MeshPhysicalMaterial({
    color: 0xe9e9ea, roughness: 0.32, metalness: 0.0, clearcoat: 0.8, clearcoatRoughness: 0.25,
  }));
  const shellMid = track(new THREE.MeshPhysicalMaterial({
    color: 0xcfd0d3, roughness: 0.4, clearcoat: 0.5,
  }));
  const dark = track(new THREE.MeshStandardMaterial({ color: 0x1b1c20, roughness: 0.55, metalness: 0.35 }));
  const black = track(new THREE.MeshStandardMaterial({ color: 0x0b0b0d, roughness: 0.35, metalness: 0.2 }));
  const glass = track(new THREE.MeshPhysicalMaterial({
    color: 0x05060a, roughness: 0.05, metalness: 0.4, clearcoat: 1,
  }));
  const purple = track(new THREE.MeshStandardMaterial({
    color: 0x6836ed, emissive: 0x6836ed, emissiveIntensity: 0.55, roughness: 0.35,
  }));
  const red = track(new THREE.MeshStandardMaterial({ color: 0xff2a2a, emissive: 0xff1a1a, emissiveIntensity: 2.2 }));
  const blade = track(new THREE.MeshStandardMaterial({ color: 0x2a2b30, roughness: 0.5, metalness: 0.2 }));
  const blurMat = track(new THREE.MeshBasicMaterial({
    color: 0x9a9aa3, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide,
  }));

  const add = (g: THREE.BufferGeometry, m: THREE.Material, parent: THREE.Object3D = root) => {
    track(g);
    const mesh = new THREE.Mesh(g, m);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    if (parent === root) mesh.userData.stage = stage;
    parent.add(mesh);
    return mesh;
  };
  let stage = 0; // assembly order: 0 body, 1 wings, 2 rotor pods, 3 underside, 4 accent lights

  const leds: THREE.Mesh[] = [];
  const rotors: THREE.Object3D[] = [];
  const blurDiscs: THREE.Mesh[] = [];
  const pushers: THREE.Object3D[] = [];

  // HATZE D1 (R07), approximated from the design brief until the real .glb lands:
  // white winged VTOL, 3.0 m span, 4 lift rotors on two booms, rear pusher,
  // arch-shaped tail, no landing legs, delivery capsule lowered on a cable.

  // ---------- stage 0: fuselage
  const body = add(new THREE.SphereGeometry(1, 64, 48), shell);
  body.scale.set(0.34, 0.3, 1.12);
  body.position.set(0, 0, 0.1);
  const tailCone = add(
    taperedTube(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.02, -0.55),
        new THREE.Vector3(0, 0.06, -1.0),
        new THREE.Vector3(0, 0.1, -1.3),
      ]),
      40, 0.27, (t) => 1 - t * 0.72, 1,
    ),
    shell,
  );
  tailCone.position.y = 0;
  const canopy = add(new THREE.SphereGeometry(1, 48, 32), glass);
  canopy.scale.set(0.2, 0.1, 0.34);
  canopy.position.set(0, 0.2, 0.6);
  const belly = add(new THREE.SphereGeometry(1, 48, 32), shellMid);
  belly.scale.set(0.24, 0.12, 0.7);
  belly.position.set(0, -0.2, 0.05);

  // ---------- stage 1: high straight wing (3.0 m span) with small winglets
  stage = 1;
  for (const s of [-1, 1]) {
    const wing = add(
      taperedTube(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(s * 0.15, 0.27, 0.12),
          new THREE.Vector3(s * 1.6, 0.31, 0.06),
          new THREE.Vector3(s * 3.0, 0.36, -0.02),
        ]),
        80, 0.3, (t) => 1 - t * 0.45, 0.16,
      ),
      shell,
    );
    wing.userData.stage = 1;
    const tip = add(new THREE.BoxGeometry(0.03, 0.26, 0.32), shellMid);
    tip.position.set(s * 3.02, 0.46, -0.04);
    tip.rotation.z = s * -0.15;
    const nav = add(new THREE.SphereGeometry(0.03, 12, 8), red);
    nav.position.set(s * 3.03, 0.36, 0.1);
    leds.push(nav);
  }

  // ---------- stage 2: twin booms with 4 lift rotors + arch tail
  stage = 2;
  const liftRotor = (parent: THREE.Object3D, dir: number) => {
    const motor = new THREE.Group();
    parent.add(motor);
    add(new THREE.CylinderGeometry(0.075, 0.085, 0.18, 32), dark, motor).position.y = 0.06;
    const band = add(new THREE.TorusGeometry(0.083, 0.008, 8, 32), purple, motor);
    band.rotation.x = Math.PI / 2;
    const rotor = new THREE.Group();
    rotor.position.y = 0.17;
    motor.add(rotor);
    add(new THREE.CylinderGeometry(0.03, 0.03, 0.04, 16), dark, rotor);
    for (const bAng of [0, Math.PI]) {
      const bladeGeo = new THREE.BoxGeometry(0.66, 0.008, 0.065);
      bladeGeo.translate(0.33, 0, 0);
      const pp = bladeGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pp.count; i++) {
        const x = pp.getX(i);
        pp.setZ(i, pp.getZ(i) * (1 - (x / 0.66) * 0.55));
        pp.setY(i, pp.getY(i) + (x / 0.66) * 0.02);
      }
      bladeGeo.computeVertexNormals();
      const bl = add(bladeGeo, blade, rotor);
      bl.rotation.y = bAng;
      bl.rotation.x = 0.08 * (bAng === 0 ? 1 : -1);
    }
    rotor.rotation.y = Math.random() * Math.PI;
    rotor.userData.dir = dir;
    rotors.push(rotor);
    const disc = add(new THREE.CircleGeometry(0.68, 48), blurMat, motor);
    disc.rotation.x = -Math.PI / 2;
    disc.position.y = 0.18;
    disc.castShadow = false;
    blurDiscs.push(disc);
    return motor;
  };
  for (const s of [-1, 1]) {
    const boom = new THREE.Group();
    boom.position.set(s * 1.25, 0.2, 0);
    boom.userData.stage = 2;
    root.add(boom);
    const tube = add(new THREE.CapsuleGeometry(0.055, 2.7, 8, 20), shell, boom);
    tube.rotation.x = Math.PI / 2;
    tube.position.z = -0.25;
    for (const fz of [0.95, -1.1]) {
      const m = liftRotor(boom, s * (fz > 0 ? 1 : -1));
      m.position.set(0, 0.02, fz);
    }
  }
  // arch-shaped tail joining the boom ends over the pusher
  add(
    new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.25, 0.2, -1.55),
        new THREE.Vector3(-0.95, 0.72, -1.62),
        new THREE.Vector3(0, 0.98, -1.68),
        new THREE.Vector3(0.95, 0.72, -1.62),
        new THREE.Vector3(1.25, 0.2, -1.55),
      ]),
      80, 0.045, 14, false,
    ),
    shell,
  );
  const tailLed = add(new THREE.SphereGeometry(0.03, 12, 8), red);
  tailLed.position.set(0, 1.02, -1.68);
  leds.push(tailLed);

  // rear pusher propeller at the end of the tail cone
  const pusherHub = add(new THREE.CylinderGeometry(0.06, 0.08, 0.16, 24), dark);
  pusherHub.rotation.x = Math.PI / 2;
  pusherHub.position.set(0, 0.1, -1.38);
  pusherHub.userData.stage = 2;
  const pusher = new THREE.Group();
  pusher.position.set(0, 0.1, -1.48);
  pusher.userData.stage = 2;
  root.add(pusher);
  for (let k = 0; k < 3; k++) {
    const g = new THREE.BoxGeometry(0.42, 0.05, 0.012);
    g.translate(0.21, 0, 0);
    const bl = add(g, blade, pusher);
    bl.rotation.z = (k * Math.PI * 2) / 3;
    bl.rotation.x = 0.35;
  }
  pushers.push(pusher);

  // ---------- stage 3: delivery capsule docked under the belly, on its cable
  stage = 3;
  const cable = add(new THREE.CylinderGeometry(0.006, 0.006, 0.22, 8), black);
  cable.position.set(0, -0.37, 0.05);
  const capsule = add(new THREE.CapsuleGeometry(0.13, 0.22, 10, 24), shell);
  capsule.position.set(0, -0.6, 0.05);
  const capBand = add(new THREE.TorusGeometry(0.133, 0.012, 10, 40), purple);
  capBand.rotation.x = Math.PI / 2;
  capBand.position.set(0, -0.6, 0.05);

  // ---------- stage 4: accent lights
  stage = 4;
  const spine = add(new THREE.CapsuleGeometry(0.016, 0.9, 6, 12), purple);
  spine.rotation.x = Math.PI / 2;
  spine.position.set(0, 0.3, -0.2);
  const noseLed = add(new THREE.SphereGeometry(0.016, 12, 8), purple);
  noseLed.position.set(0, 0.08, 1.2);
  const noseCam = add(new THREE.SphereGeometry(0.06, 24, 16), glass);
  noseCam.position.set(0, -0.1, 1.16);
  noseCam.userData.stage = 0;

  // centre the model around its visual middle
  root.position.y = 0.12;

  let spin = 1;
  const setSpin = (v: number) => { spin = THREE.MathUtils.clamp(v, 0, 1); };
  let tAcc = 0;
  const update = (dt: number) => {
    tAcc += dt;
    for (const r of rotors) r.rotation.y += dt * (6 + 60 * spin) * (r.userData.dir as number);
    for (const pr of pushers) pr.rotation.z += dt * (4 + 40 * spin);
    blurMat.opacity = 0.12 * spin;
    const blink = (Math.sin(tAcc * 5) + 1) / 2;
    red.emissiveIntensity = 0.8 + blink * 2.4;
  };

  // ---------- staggered assembly
  const parts = root.children.map((o) => {
    const dir = o.position.clone();
    if (dir.lengthSq() < 0.01) dir.set(0, 1, 0);
    dir.normalize();
    return {
      o, stage: (o.userData.stage as number) ?? 0,
      p: o.position.clone(), s: o.scale.clone(), r: o.rotation.clone(), dir,
      jitter: Math.random() * 0.06,
    };
  });
  const easeOut = (x: number) => 1 - Math.pow(1 - x, 4);
  const back = (x: number) => 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2);
  const assemble = (t: number) => {
    for (const q of parts) {
      const local = THREE.MathUtils.clamp((t - q.stage * 0.16 - q.jitter) / 0.36, 0, 1);
      const e = easeOut(local);
      const k = 1 - e;
      q.o.visible = local > 0;
      q.o.position.set(
        q.p.x + q.dir.x * k * 2.4,
        q.p.y + q.dir.y * k * 2.4 + k * (q.stage === 3 ? -1.2 : 0.9),
        q.p.z + q.dir.z * k * 2.4,
      );
      const sc = 0.2 + 0.8 * back(local);
      q.o.scale.set(q.s.x * sc, q.s.y * sc, q.s.z * sc);
      q.o.rotation.set(q.r.x + k * 0.8, q.r.y + k * 1.4 * Math.sign(q.p.x || 1), q.r.z);
    }
  };

  const dispose = () => disposables.forEach((d) => d.dispose());
  return { root, rotors, blurDiscs, leds, setSpin, assemble, update, dispose };
}

/** A soft contact shadow as a radial-gradient texture on a ground plane. */
export function contactShadow(size = 6, opacity = 0.55) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, `rgba(0,0,0,${opacity})`);
  grd.addColorStop(0.45, `rgba(0,0,0,${opacity * 0.35})`);
  grd.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(size, size * 0.42),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }),
  );
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

/** Decide whether to render WebGL or the still image. */
export function shouldUse3D(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  if (window.innerWidth < 768) return false;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const conn = (navigator as any).connection;
  if (conn && (conn.saveData || /(^|-)2g|3g/.test(conn.effectiveType || ''))) return false;
  try {
    const c = document.createElement('canvas');
    if (!(c.getContext('webgl2') || c.getContext('webgl'))) return false;
  } catch {
    return false;
  }
  return true;
}
