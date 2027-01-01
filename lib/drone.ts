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
    color: 0xdcdddf, roughness: 0.42, metalness: 0.0, clearcoat: 0.6, clearcoatRoughness: 0.3,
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

  // HATZE D1 (R07), modelled from the HATZE D1 film and design notes:
  // bullet-nosed fuselage, high blended wing (3.0 m span), two booms with
  // 4 lift rotors, ribbon arch tail, rear pusher, belly capsule. No legs.
  const green = track(new THREE.MeshStandardMaterial({ color: 0x3dff9a, emissive: 0x2dff8a, emissiveIntensity: 1.6 }));

  // ---------- stage 0: fuselage (lathe profile, nose at +Z)
  const prof: [number, number][] = [
    [0, 1.62], [0.1, 1.6], [0.2, 1.52], [0.29, 1.36], [0.36, 1.12], [0.41, 0.8], [0.43, 0.4],
    [0.43, 0.0], [0.41, -0.4], [0.35, -0.8], [0.26, -1.2], [0.17, -1.55], [0.1, -1.78], [0, -1.86],
  ];
  const lathe = new THREE.LatheGeometry(prof.map(([r, z]) => new THREE.Vector2(r, z)), 64);
  lathe.rotateX(Math.PI / 2); // lathe axis Y -> Z
  lathe.rotateZ(0);
  // lathe maps profile y to -z after rotation; flip so the nose faces +Z
  lathe.scale(1, 1, -1);
  // slightly taller than wide, flatter belly
  {
    const pp = lathe.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pp.count; i++) {
      const y = pp.getY(i);
      pp.setX(i, pp.getX(i) * 0.9);
      pp.setY(i, y > 0 ? y * 1.05 : y * 0.82);
    }
    lathe.computeVertexNormals();
  }
  const body = add(lathe, shell);
  body.position.y = 0;
  // nose visor slit
  const visor = add(new THREE.CapsuleGeometry(0.035, 0.26, 6, 16), glass);
  visor.rotation.z = Math.PI / 2;
  visor.scale.set(1, 1, 0.5);
  visor.position.set(0, 0.06, 1.5);
  visor.rotation.x = -0.35;
  // dorsal wing-root fairing that blends the wing into the body
  const hump = add(new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), shell);
  hump.scale.set(0.5, 0.2, 0.95);
  hump.position.set(0, 0.24, -0.05);

  // ---------- stage 1: high wing, tapered airfoil, slight dihedral
  stage = 1;
  const wingGeo = (span: number, root: number, tip: number, thick: number) => {
    const sh = new THREE.Shape();
    // airfoil in (chord c 0..1 from LE, thickness t)
    const N = 18;
    const up: [number, number][] = [];
    for (let i = 0; i <= N; i++) {
      const c = 1 - Math.cos((i / N) * Math.PI / 2);
      const t = 0.6 * (0.2969 * Math.sqrt(c) - 0.126 * c - 0.3516 * c * c + 0.2843 * c ** 3 - 0.1036 * c ** 4);
      up.push([c, t]);
    }
    sh.moveTo(0, 0);
    up.forEach(([c, t]) => sh.lineTo(c, t));
    [...up].reverse().forEach(([c, t]) => sh.lineTo(c, -t * 0.5));
    const g = new THREE.ExtrudeGeometry(sh, { depth: span, bevelEnabled: false, steps: 24 });
    const pp = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pp.count; i++) {
      const c = pp.getX(i), t = pp.getY(i), z = pp.getZ(i);
      const f = z / span; // 0 root .. 1 tip
      const chord = root + (tip - root) * f;
      const le = 0.5 * root - 0.15 * f; // leading edge z, gentle sweep
      pp.setXYZ(i, z, t * chord * thick / 0.18 + f * 0.12, le - c * chord);
    }
    g.computeVertexNormals();
    return g;
  };
  for (const s of [-1, 1]) {
    const w = add(wingGeo(2.95, 0.82, 0.3, 0.15), shell);
    w.position.set(s * 0.05, 0.36, 0.1);
    if (s < 0) w.scale.x = -1;
    const nav = add(new THREE.SphereGeometry(0.035, 12, 8), s < 0 ? green : red);
    nav.position.set(s * 3.0, 0.5, -0.05);
    leds.push(nav);
  }

  // ---------- stage 2: booms, lift rotors, ribbon arch, pusher
  stage = 2;
  const liftRotor = (parent: THREE.Object3D, dir: number) => {
    const motor = new THREE.Group();
    parent.add(motor);
    add(new THREE.CylinderGeometry(0.07, 0.09, 0.16, 32), shell, motor).position.y = 0.06;
    add(new THREE.CylinderGeometry(0.055, 0.055, 0.06, 24), black, motor).position.y = 0.17;
    const rotor = new THREE.Group();
    rotor.position.y = 0.22;
    motor.add(rotor);
    add(new THREE.SphereGeometry(0.035, 16, 8), black, rotor);
    for (const bAng of [0, Math.PI]) {
      const bladeGeo = new THREE.BoxGeometry(0.62, 0.01, 0.07);
      bladeGeo.translate(0.31, 0, 0);
      const pp = bladeGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < pp.count; i++) {
        const x = pp.getX(i);
        pp.setZ(i, pp.getZ(i) * (1 - (x / 0.62) * 0.6) + (x / 0.62) * 0.015);
        pp.setY(i, pp.getY(i) + (x / 0.62) * 0.02);
      }
      bladeGeo.computeVertexNormals();
      const bl = add(bladeGeo, black, rotor);
      bl.rotation.y = bAng;
      bl.rotation.x = 0.1 * (bAng === 0 ? 1 : -1);
    }
    rotor.rotation.y = Math.random() * Math.PI;
    rotor.userData.dir = dir;
    rotors.push(rotor);
    const disc = add(new THREE.CircleGeometry(0.64, 48), blurMat, motor);
    disc.rotation.x = -Math.PI / 2;
    disc.position.y = 0.23;
    disc.castShadow = false;
    blurDiscs.push(disc);
    return motor;
  };
  const BX = 1.2, BY = 0.26, BF = 1.05, BR = -1.45;
  for (const s of [-1, 1]) {
    const boom = new THREE.Group();
    boom.position.set(s * BX, BY, 0);
    boom.userData.stage = 2;
    root.add(boom);
    const len = BF - BR;
    const tube = add(new THREE.CapsuleGeometry(0.07, len, 8, 24), shell, boom);
    tube.rotation.x = Math.PI / 2;
    tube.scale.set(1, 1, 1.25);
    tube.position.z = (BF + BR) / 2;
    const f = liftRotor(boom, s);
    f.position.set(0, 0.02, BF);
    const r = liftRotor(boom, -s);
    r.position.set(0, 0.02, BR + 0.12);
  }
  // ribbon arch: rises from the rear of both booms in a tall rounded loop
  {
    const pts = [
      new THREE.Vector3(-BX, BY + 0.05, BR - 0.05),
      new THREE.Vector3(-BX * 1.04, BY + 0.42, BR - 0.16),
      new THREE.Vector3(-BX * 0.9, BY + 0.82, BR - 0.28),
      new THREE.Vector3(-BX * 0.5, BY + 1.02, BR - 0.34),
      new THREE.Vector3(0, BY + 1.06, BR - 0.35),
      new THREE.Vector3(BX * 0.5, BY + 1.02, BR - 0.34),
      new THREE.Vector3(BX * 0.9, BY + 0.82, BR - 0.28),
      new THREE.Vector3(BX * 1.04, BY + 0.42, BR - 0.16),
      new THREE.Vector3(BX, BY + 0.05, BR - 0.05),
    ];
    const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
    const seg = 160;
    const g = new THREE.TubeGeometry(curve, seg, 0.028, 16, false);
    // widen the tube fore-aft into a flat ribbon, broader at the feet
    const pp = g.attributes.position as THREE.BufferAttribute;
    const v = new THREE.Vector3();
    for (let i = 0; i <= seg; i++) {
      const c = curve.getPointAt(i / seg);
      const foot = Math.pow(Math.abs(i / seg - 0.5) * 2, 3);
      for (let j = 0; j < 17; j++) {
        const idx = i * 17 + j;
        v.fromBufferAttribute(pp, idx).sub(c);
        v.z *= 5.5 + foot * 3;
        v.add(c);
        pp.setXYZ(idx, v.x, v.y, v.z);
      }
    }
    g.computeVertexNormals();
    add(g, shell);
    const tl = add(new THREE.SphereGeometry(0.028, 12, 8), red);
    tl.position.set(0, BY + 1.1, BR - 0.35);
    leds.push(tl);
  }
  // rear pusher propeller at the tail of the fuselage
  const pusherHub = add(new THREE.ConeGeometry(0.07, 0.16, 24), black);
  pusherHub.rotation.x = -Math.PI / 2;
  pusherHub.position.set(0, 0.02, -1.93);
  const pusher = new THREE.Group();
  pusher.position.set(0, 0.02, -1.9);
  pusher.userData.stage = 2;
  root.add(pusher);
  for (let k = 0; k < 2; k++) {
    const g = new THREE.BoxGeometry(0.32, 0.05, 0.012);
    g.translate(0.16, 0, 0);
    const bl = add(g, black, pusher);
    bl.rotation.z = k * Math.PI;
    bl.rotation.x = 0.35;
  }
  pushers.push(pusher);

  // ---------- stage 3: delivery capsule docked in the belly
  stage = 3;
  const capsule = new THREE.Group();
  capsule.position.set(0, -0.44, 0.05);
  capsule.userData.stage = 3;
  root.add(capsule);
  const pod = add(new THREE.CapsuleGeometry(0.2, 0.5, 12, 32), shell, capsule);
  pod.rotation.x = Math.PI / 2;
  pod.scale.set(1.05, 1, 0.92);
  const podLine = add(new THREE.TorusGeometry(0.205, 0.006, 6, 48, Math.PI * 0.9), purple, capsule);
  podLine.rotation.set(0, Math.PI / 2, Math.PI * 0.55);
  podLine.scale.set(1, 1, 1);
  const podStrip = add(new THREE.BoxGeometry(0.005, 0.012, 0.56), purple, capsule);
  podStrip.position.set(0.212, -0.05, 0);
  const podStrip2 = podStrip.clone(); podStrip2.position.x = -0.212; capsule.add(podStrip2);
  for (const z of [0.3, -0.3]) {
    const strap = add(new THREE.TorusGeometry(0.2, 0.014, 8, 40, Math.PI), black, capsule);
    strap.rotation.set(0, 0, Math.PI);
    strap.scale.set(1.05, 0.75, 2.2);
    strap.position.set(0, -0.06, z);
  }

  // ---------- stage 4: accent lights
  stage = 4;
  const belly = add(new THREE.CapsuleGeometry(0.008, 0.9, 4, 8), purple);
  belly.rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) {
    const b2 = belly.clone();
    b2.position.set(s * 0.37, -0.12, 0.05);
    b2.userData.stage = 4;
    root.add(b2);
  }
  root.remove(belly);

  // centre the model around its visual middle
  root.position.y = -0.1;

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
