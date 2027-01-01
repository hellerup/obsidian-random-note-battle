import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { HAIR, SKIN, type HeroBuilder } from "./kit";
import { SIZE } from "./rig";

type Vec = [number, number, number];
/** One cross-section of a loft: height, half width, half depth, and how far it is shifted along z. */
type Row = [y: number, rx: number, rz: number, z?: number];
type Span = [from: number, to: number];

const FULL: Span = [-Math.PI, Math.PI];
const R = SIZE.headR;
const clamp = (x: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x));

/** A surface over a grid. v runs down and u runs to the left of the character, seen from outside. */
function grid(cols: number, rows: number, closed: boolean, at: (u: number, v: number, out: THREE.Vector3) => void) {
  const position: number[] = [];
  const index: number[] = [];
  const p = new THREE.Vector3();
  for (let i = 0; i <= rows; i++) {
    for (let j = 0; j <= cols; j++) {
      at(j / cols, i / rows, p);
      position.push(p.x, p.y, p.z);
      if (i === rows || j === cols) continue;
      const a = i * (cols + 1) + j;
      const b = a + cols + 1;
      index.push(a, b, b + 1, a, b + 1, a + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setIndex(index);
  smooth(geometry, cols, closed);
  return geometry;
}

/** Normals, without a visible seam where the surface closes on itself. */
function smooth(geometry: THREE.BufferGeometry, cols: number, closed: boolean) {
  geometry.computeVertexNormals();
  if (!closed) return;
  const n = geometry.attributes.normal;
  const [a, b] = [new THREE.Vector3(), new THREE.Vector3()];
  for (let i = 0; i < n.count; i += cols + 1) {
    a.fromBufferAttribute(n, i).add(b.fromBufferAttribute(n, i + cols)).normalize();
    n.setXYZ(i, a.x, a.y, a.z);
    n.setXYZ(i + cols, a.x, a.y, a.z);
  }
}

interface LoftOptions {
  cols?: number;
  steps?: number;
  /** Angles around the body: 0 is the front, positive is the character's left. */
  span?: Span;
  /** Which part of the height to make, for trims that follow a larger surface. */
  slice?: Span;
  /** Distance outside the described surface. */
  off?: number;
  /** Depth of the folds at the lower edge. */
  folds?: number;
}

/** Smoothly joins the cross-sections, from the first (top) to the last. */
function loft(rows: Row[], options: LoftOptions = {}) {
  const { cols = 16, steps = 2, span = FULL, slice = [0, 1], off = 0, folds = 0 } = options;
  const curve = (pick: (r: Row) => number) => {
    const values = rows.map(pick);
    return (t: number) => {
      const s = clamp(t) * (values.length - 1);
      const i = Math.min(values.length - 2, Math.floor(s));
      const f = s - i;
      const [b, c] = [values[i], values[i + 1]];
      const a = values[i - 1] ?? b;
      const d = values[i + 2] ?? c;
      return b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)));
    };
  };
  const [y, rx, rz, cz] = [curve((r) => r[0]), curve((r) => r[1]), curve((r) => r[2]), curve((r) => r[3] ?? 0)];
  const lines = Math.max(1, Math.round((rows.length - 1) * steps * (slice[1] - slice[0])));
  return grid(cols, lines, span === FULL, (u, v, out) => {
    const t = slice[0] + (slice[1] - slice[0]) * v;
    const a = span[0] + (span[1] - span[0]) * u;
    const fold = 1 + folds * t * t * Math.cos(a * 11);
    out.set(Math.sin(a) * (Math.max(0, rx(t)) * fold + off), y(t), Math.cos(a) * (Math.max(0, rz(t)) * fold + off) + cz(t));
  });
}

/** A round strand along a curve, with a radius that may change on the way. */
function strand(points: Vec[], radius: (t: number) => number, along = 6, around = 5) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  const frames = curve.computeFrenetFrames(along);
  const c = new THREE.Vector3();
  return grid(around, along, true, (u, v, out) => {
    const i = Math.round(v * along);
    const a = -u * Math.PI * 2;
    curve.getPoint(v, c);
    out.copy(c).addScaledVector(frames.normals[i], Math.cos(a) * radius(v)).addScaledVector(frames.binormals[i], Math.sin(a) * radius(v));
  });
}
const taper = (r: number, power = 0.5) => (t: number) => r * Math.pow(Math.sin(Math.PI * clamp(t, 0.004, 0.996)), power);

function ball(r: number, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, detail = 10) {
  return new THREE.SphereGeometry(r, detail, Math.ceil(detail * 0.7)).scale(sx, sy, sz).translate(x, y, z);
}

/** Turns a closed surface into chainmail: every other point stands out and is lighter. */
function mail(geometry: THREE.BufferGeometry, cols: number, closed = true) {
  const p = geometry.attributes.position;
  const n = geometry.attributes.normal;
  // Fold every square along its low corners, so the high ones become separate studs.
  const index: number[] = [];
  for (let a = 0; a + cols + 2 < p.count; a++) {
    const [i, j] = [Math.floor(a / (cols + 1)), a % (cols + 1)];
    if (j === cols) continue;
    const b = a + cols + 1;
    if ((i + j) % 2) index.push(a, b, b + 1, a, b + 1, a + 1);
    else index.push(a, b, a + 1, b, b + 1, a + 1);
  }
  geometry.setIndex(index);
  const color = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const up = (Math.floor(i / (cols + 1)) + (i % (cols + 1))) % 2;
    const d = up * 0.011;
    p.setXYZ(i, p.getX(i) + n.getX(i) * d, p.getY(i) + n.getY(i) * d, p.getZ(i) + n.getZ(i) * d);
    color.fill(up ? 1 : 0.4, i * 3, i * 3 + 3);
  }
  geometry.setAttribute("color", new THREE.BufferAttribute(color, 3));
  smooth(geometry, cols, closed);
  return geometry;
}

/** The invented sun sign: a disc with long and short rays, facing +z. */
function sun(radius: number, rays: number, depth: number) {
  const shape = new THREE.Shape();
  for (let i = 0; i < rays * 2; i++) {
    const a = (i / (rays * 2)) * Math.PI * 2 + Math.PI / 2;
    const r = i % 2 ? radius * 0.55 : radius * (i % 4 ? 0.8 : 1);
    if (i) shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    else shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
}

export const buildCleric: HeroBuilder = (rig, kit) => {
  const feminine = kit.rand() < 0.5;
  const style = kit.pick(feminine ? (["wimple", "braids", "braids", "coif", "mitre"] as const) : (["tonsure", "tonsure", "mitre", "coif"] as const));
  const beard = feminine ? "none" : kit.pick(["none", "short", "full", "full"] as const);
  const tone = new THREE.Color(kit.pick(SKIN));
  const hairTone = kit.pick(HAIR);

  const skin = kit.mat(tone);
  const blush = kit.mat(tone.clone().multiply(new THREE.Color(0xe8a596)));
  const hair = kit.mat(hairTone);
  // A little deeper than the fighter colour, because the arena light washes large pale areas out.
  const cloth = kit.mat(kit.color.clone().multiplyScalar(0.8), { side: THREE.DoubleSide });
  const deep = kit.mat(kit.color.clone().multiplyScalar(0.45));
  const cream = kit.mat(0xf4e8cc, { side: THREE.DoubleSide });
  const gold = kit.mat(0xe9ae32, { metalness: 0.35, roughness: 0.38, side: THREE.DoubleSide });
  const leather = kit.mat(kit.pick([0x6d4326, 0x54382a, 0x7d5533]));
  const sole = kit.mat(0x2c211d);
  const rings = kit.mat(0xc3cbd6, { vertexColors: true, metalness: 0.3, roughness: 0.45, side: THREE.DoubleSide });
  const white = kit.mat(0xffffff, { roughness: 0.35 });
  const ink = kit.mat(0x1e1720, { roughness: 0.4 });
  const iris = kit.mat(kit.pick([0x4d7fb0, 0x5d8a4a, 0x7a4a25, 0x6a5a8c]), { roughness: 0.4 });
  const light = kit.glow(0xffcf55);

  // Everything with the same material on the same joint becomes one mesh.
  const batches = new Map<THREE.Object3D, Map<THREE.Material, THREE.BufferGeometry[]>>();
  const put = (parent: THREE.Object3D, material: THREE.Material, ...geometries: THREE.BufferGeometry[]) => {
    const own = batches.get(parent) ?? new Map<THREE.Material, THREE.BufferGeometry[]>();
    batches.set(parent, own);
    const list = own.get(material) ?? [];
    own.set(material, list);
    for (const g of geometries) {
      g.deleteAttribute("uv");
      if (!g.index) g.setIndex(Array.from({ length: g.attributes.position.count }, (_, i) => i));
      list.push(g);
    }
  };
  const hang = (parent: THREE.Object3D, x: number, y: number, z: number) => {
    const group = new THREE.Group();
    group.position.set(x, y, z);
    parent.add(group);
    return group;
  };

  const { chest, hips, head } = rig;

  // ---- Torso -------------------------------------------------------------
  const waist = feminine ? 0.18 : 0.225;
  const bust = feminine ? 0.232 : 0.27;
  const torso: Row[] = [
    [0.6, 0.09, 0.08], [0.55, 0.2, 0.13], [0.47, bust + 0.02, 0.18], [0.33, bust, feminine ? 0.205 : 0.2, 0.012],
    [0.18, (waist + bust) / 2, 0.178, 0.01], [0.05, waist, 0.16], [-0.06, waist + 0.02, 0.165], [-0.13, 0.12, 0.1],
  ];
  put(chest, cloth, loft(torso, { cols: 18 }));
  // The stole runs down the front on both sides of the sun.
  for (const s of [-1, 1]) {
    const from: Span = s < 0 ? [-0.95, -0.52] : [0.52, 0.95];
    put(chest, cream, loft(torso, { cols: 4, span: from, slice: [0.25, 0.86], off: 0.014 }));
    for (const edge of [0.52, 0.93]) {
      put(chest, gold, loft(torso, { cols: 1, span: s < 0 ? [-edge - 0.05, -edge] : [edge, edge + 0.05], slice: [0.25, 0.86], off: 0.018 }));
    }
  }
  const emblem = kit.pick([8, 10, 12]);
  put(chest, gold, sun(0.115, emblem, 0.02).rotateX(-0.06).translate(0, 0.235, 0.2));
  put(chest, cream, ball(0.045, 0, 0.235, 0.222, 1, 1, 0.4));

  // Shoulder mantle, with a dip at the front and the back.
  const mantle: Row[] = [[0.625, 0.115, 0.108], [0.59, 0.19, 0.145], [0.535, 0.31, 0.19], [0.46, 0.385, 0.232], [0.4, 0.4, 0.25]];
  const drape = (g: THREE.BufferGeometry) => {
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const side = Math.abs(p.getX(i)) / 0.4;
      p.setY(i, p.getY(i) - clamp((0.6 - p.getY(i)) * 4) * 0.035 * (1 - side));
    }
    return g;
  };
  const cape = kit.rand() < 0.5 ? cream : deep;
  put(chest, cape, drape(loft(mantle, { cols: 18 })));
  put(chest, gold, drape(loft(mantle, { cols: 18, slice: [0.86, 1], off: 0.006 })));
  put(chest, skin, loft([[0.72, 0.088, 0.088], [0.55, 0.095, 0.092]], { steps: 1 }));
  put(chest, rings, mail(loft([[0.675, 0.108, 0.106], [0.64, 0.118, 0.115], [0.6, 0.15, 0.135]], { cols: 20, steps: 2 }), 20));

  // Pendant.
  put(chest, leather, strand([[-0.13, 0.6, 0.1], [-0.1, 0.5, 0.215], [0, 0.43, 0.262], [0.1, 0.5, 0.215], [0.13, 0.6, 0.1]], () => 0.009, 8, 4));
  put(chest, gold, new THREE.CylinderGeometry(0.042, 0.042, 0.02, 14).rotateX(Math.PI / 2).translate(0, 0.405, 0.268));
  put(chest, cream, ball(0.022, 0, 0.405, 0.28, 1, 1, 0.6, 8));

  // ---- Hips and surcoat --------------------------------------------------
  put(hips, deep, loft([[0.08, waist, 0.16], [-0.02, 0.235, 0.175], [-0.1, 0.22, 0.165], [-0.16, 0.09, 0.08]], { cols: 18 }));
  const belt: Row[] = [[0.105, waist + 0.02, 0.178], [0.07, waist + 0.032, 0.19], [0.025, waist + 0.038, 0.194]];
  put(hips, leather, loft(belt, { cols: 20, steps: 1 }));
  put(hips, gold, new THREE.TorusGeometry(0.042, 0.012, 4, 12).translate(0, 0.065, 0.2));

  const skirt: Row[] = [[0.05, waist + 0.02, 0.18], [-0.08, 0.262, 0.212], [-0.28, 0.3, 0.238], [-0.5, 0.345, 0.268]];
  const panels = [rig.leftLeg, rig.rightLeg].flatMap((leg, i) => [1, -1].map((front) => {
    const s = i ? -1 : 1;
    const pivot = hang(hips, 0, 0, front * 0.06);
    const turn = (a: number, b: number): Span => {
      const [from, to] = front > 0 ? [a, b] : [Math.PI - b, Math.PI - a];
      return s > 0 ? [from, to] : [-to, -from];
    };
    const place = (g: THREE.BufferGeometry) => g.translate(0, 0, -front * 0.06);
    const edge = front > 0 ? 0.03 : 0;
    put(pivot, cloth, place(loft(skirt, { cols: 9, span: turn(edge, 1.5), folds: 0.035 })));
    put(pivot, gold,
      place(loft(skirt, { cols: 9, span: turn(edge, 1.5), slice: [0.92, 1], off: 0.005, folds: 0.035 })),
      place(loft(skirt, { cols: 1, span: turn(1.43, 1.5), off: 0.005, folds: 0.035 })));
    // Stole ends in front, a cream centre panel at the back.
    const strip = front > 0 ? hang(pivot, 0, 0.03, 0.12) : pivot;
    const lay = (g: THREE.BufferGeometry) => (front > 0 ? place(g).translate(0, -0.03, -0.12) : place(g));
    const wide = front > 0 ? turn(0.2, 0.68) : turn(0, 0.42);
    const reach = front > 0 ? 0.9 : 0.84;
    put(strip, cream, lay(loft(skirt, { cols: 3, span: wide, slice: [0, reach], off: 0.02, folds: 0.02 })));
    put(strip, gold, lay(loft(skirt, { cols: 3, span: wide, slice: [reach - 0.13, reach - 0.06], off: 0.025, folds: 0.02 })));
    put(strip, gold, lay(loft(skirt, { cols: 3, span: wide, slice: [reach - 0.025, reach], off: 0.026, folds: 0.02 })));
    return { pivot, strip, leg, front };
  }));

  // A small book on a chain at the left hip.
  const book = hang(hips, waist + 0.05, 0.03, 0.03);
  put(book, gold, strand([[0, 0.01, 0], [0.035, -0.04, 0.01], [0.055, -0.1, 0]], () => 0.008, 6, 5));
  put(book, leather, new THREE.BoxGeometry(0.018, 0.19, 0.15).translate(0.033, -0.195, 0), new THREE.BoxGeometry(0.018, 0.19, 0.15).translate(0.093, -0.195, 0), new THREE.BoxGeometry(0.07, 0.19, 0.016).translate(0.063, -0.195, -0.07));
  put(book, cream, new THREE.BoxGeometry(0.046, 0.17, 0.13).translate(0.063, -0.195, 0));
  put(book, gold, sun(0.05, 8, 0.008).rotateY(Math.PI / 2).translate(0.1, -0.195, 0), new THREE.BoxGeometry(0.085, 0.03, 0.012).translate(0.063, -0.195, 0.074));

  // Prayer beads at the right hip.
  const beads = hang(hips, -waist - 0.03, 0.03, 0.07);
  for (let i = 0; i <= 14; i++) {
    const t = (i / 14) * 2 - 1;
    const big = i % 7 === 0;
    put(beads, big ? gold : leather, new THREE.IcosahedronGeometry(big ? 0.03 : 0.023, 0).translate(-0.045 - (1 - t * t) * 0.035, -0.23 * (1 - t * t), t * 0.075));
  }
  put(beads, gold, sun(0.045, 8, 0.012).rotateY(-Math.PI / 2).translate(-0.075, -0.3, 0));

  // ---- Arms --------------------------------------------------------------
  const arm = feminine ? 0.9 : 1.04;
  for (const [limb, s] of [[rig.rightArm, -1], [rig.leftArm, 1]] as const) {
    const sleeve: Row[] = [[0.118, 0, 0], [0.1, 0.075, 0.075], [0.03, 0.118 * arm, 0.118 * arm], [-0.07, 0.116 * arm, 0.116 * arm], [-0.15, 0.124 * arm, 0.124 * arm]];
    put(limb.top, cloth, loft(sleeve, { cols: 12 }));
    put(limb.top, gold, loft(sleeve, { cols: 12, steps: 2, slice: [0.89, 1], off: 0.005 }));
    put(limb.top, rings, mail(loft([[-0.1, 0.09 * arm, 0.09 * arm], [-0.31, 0.082 * arm, 0.082 * arm]], { cols: 12, steps: 5 }), 12));
    put(limb.mid, rings,
      mail(loft([[0.085, 0.01, 0.01], [0.06, 0.06 * arm, 0.06 * arm], [0, 0.088 * arm, 0.088 * arm], [-0.05, 0.085 * arm, 0.085 * arm], [-0.1, 0.08 * arm, 0.08 * arm]], { cols: 12, steps: 2 }), 12));
    const bracer: Row[] = [[-0.085, 0.1 * arm, 0.1 * arm], [-0.17, 0.08 * arm, 0.08 * arm], [-0.255, 0.062, 0.062]];
    put(limb.mid, leather, loft(bracer, { cols: 12 }));
    put(limb.mid, gold, loft(bracer, { cols: 12, steps: 2, slice: [0, 0.14], off: 0.005 }), loft(bracer, { cols: 12, steps: 2, slice: [0.87, 1], off: 0.005 }));

    // A fist around the handle, which runs along y.
    put(limb.end, skin, ball(0.08, s * 0.045, 0, -0.012, 0.6, 1.05, 0.95), ball(0.057, s * 0.012, 0, -0.012, 1, 1, 1, 8));
    for (let i = 0; i < 4; i++) {
      const r = i === 3 ? 0.022 : 0.026;
      put(limb.end, skin, strand([[s * 0.06, 0.06 - i * 0.041, 0.012], [s * 0.042, 0.06 - i * 0.041, 0.056], [-s * 0.018, 0.058 - i * 0.041, 0.062], [-s * 0.056, 0.056 - i * 0.041, 0.022], [-s * 0.046, 0.055 - i * 0.041, -0.012]], taper(r, 0.3), 5, 5));
    }
    put(limb.end, skin, strand([[s * 0.04, 0.04, -0.05], [s * 0.005, 0.085, -0.045], [-s * 0.045, 0.092, -0.005], [-s * 0.052, 0.088, 0.035]], taper(0.027, 0.3), 5, 5));
  }

  // ---- Legs --------------------------------------------------------------
  for (const limb of [rig.rightLeg, rig.leftLeg]) {
    put(limb.top, deep, loft([[0.1, 0, 0], [0.07, 0.085, 0.085], [0, 0.118, 0.12], [-0.18, 0.108, 0.112], [-0.37, 0.088, 0.09]], { cols: 12, steps: 1 }));
    put(limb.mid, deep, ball(0.092, 0, 0, 0, 1, 1, 1.02, 8), loft([[0, 0.09, 0.092], [-0.12, 0.084, 0.088]], { cols: 12, steps: 1 }));
    const boot: Row[] = [[-0.075, 0.106, 0.11], [-0.17, 0.1, 0.106, -0.008], [-0.28, 0.08, 0.086], [-0.36, 0.084, 0.09]];
    put(limb.mid, leather, loft(boot, { cols: 10 }));
    put(limb.mid, sole, loft([[-0.055, 0.1, 0.104], [-0.07, 0.118, 0.123], [-0.12, 0.12, 0.125], [-0.135, 0.1, 0.105]], { cols: 12, steps: 1 }));
    put(limb.mid, sole, loft([[-0.215, 0.098, 0.103], [-0.255, 0.09, 0.096]], { cols: 12, steps: 1 }));
    const foot = ball(1, 0, 0, 0, 1, 1, 1, 12);
    const p = foot.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
      const lift = y > 0 ? 0.1 - clamp(z) * 0.03 : 0.058;
      p.setXYZ(i, x * (0.088 + z * 0.012), Math.max(y * lift, -0.055), z * 0.158 + 0.055);
    }
    foot.computeVertexNormals();
    put(limb.end, leather, foot, ball(0.086, 0, 0, 0, 1, 1, 1, 8));
    put(limb.end, sole, new THREE.CylinderGeometry(1, 1, 0.028, 16).scale(0.1, 1, 0.168).translate(0, -0.065, 0.056));
  }

  // ---- Head --------------------------------------------------------------
  const jaw = feminine ? 0.02 : 0.17;
  const width = (y: number) => 0.95 * (y < 0 ? 1 + jaw * Math.sin(Math.PI * clamp(-y)) + y * 0.08 : 1);
  const depth = (y: number, z: number) => z * R * 0.96 + Math.max(0, z) * R * 0.16 * clamp(-y) ** 2;
  /** Maps a direction to the surface of the head, k times as far out. */
  const skull = (x: number, y: number, z: number, k: number, out: THREE.Vector3) =>
    out.set(x * width(y) * R * k, SIZE.headY + y * R * k, depth(y, z) * k);
  /** Depth of the face at a position relative to the centre of the head. */
  const face = (x: number, y: number) => depth(y / R, Math.sqrt(Math.max(0, 1 - (y / R) ** 2 - (x / R / width(y / R)) ** 2)));
  const on = (x: number, y: number, off = 0): Vec => [x, SIZE.headY + y, face(x, y) + off];
  /** A layer on the head between two polar angles, measured from the crown or from the face. */
  const shell = (pole: "crown" | "face", cols: number, rows: number, from: (a: number) => number, to: (a: number) => number, thick: (a: number, v: number) => number) =>
    grid(cols, rows, true, (u, v, out) => {
      const a = (u * 2 - 1) * Math.PI;
      const f = from(a) + (to(a) - from(a)) * v;
      const k = 1 + thick(a, v);
      if (pole === "crown") skull(Math.sin(f) * Math.sin(a), Math.cos(f), Math.sin(f) * Math.cos(a), k, out);
      else skull(-Math.sin(f) * Math.sin(a), Math.sin(f) * Math.cos(a), Math.cos(f), k, out);
    });

  put(head, skin, grid(20, 13, true, (u, v, out) => {
    const a = (u * 2 - 1) * Math.PI;
    skull(Math.sin(v * Math.PI) * Math.sin(a), Math.cos(v * Math.PI), Math.sin(v * Math.PI) * Math.cos(a), 1, out);
  }));
  // Nose, with a bridge and wings.
  const nose = feminine ? 0.85 : 1.15;
  put(head, skin,
    strand([on(0, 0.035, -0.012), on(0, -0.01, 0.012), on(0, -0.052, 0.03 * nose), on(0, -0.075, 0.008)], (t) => (0.014 + 0.018 * Math.sin(Math.PI * Math.min(1, t * 0.8))) * nose, 6, 7),
    ball(0.032 * nose, 0, SIZE.headY - 0.056, face(0, -0.056) + 0.022 * nose, 1, 0.85, 0.9, 10));
  const mouthY = -0.132;
  put(head, feminine ? blush : ink, strand([on(-0.052, mouthY - 0.008, 0.002), on(-0.02, mouthY + 0.003, 0.004), on(0.02, mouthY + 0.003, 0.004), on(0.055, mouthY + 0.004, 0.002)], taper(feminine ? 0.012 : 0.009, 0.4), 8, 6));
  put(head, blush, ball(0.03, 0, SIZE.headY + mouthY - 0.026, face(0, mouthY - 0.026) - 0.006, 1.1, 0.4, 0.4, 8));

  const covered = style === "coif" || style === "wimple";
  for (const s of [-1, 1]) {
    const [ex, ey] = [s * 0.093, 0.01];
    const z = face(ex, ey);
    const turn = (g: THREE.BufferGeometry) => g.rotateY(s * 0.3).translate(ex, SIZE.headY + ey, z);
    put(head, white, turn(ball(0.058, 0, 0, -0.002, 0.95, feminine ? 1.12 : 1, 0.42)));
    put(head, iris, turn(ball(0.034, -s * 0.008, -0.004, 0.018, 1, 1.12, 0.35)));
    put(head, ink, turn(ball(0.02, -s * 0.009, -0.004, 0.026, 1, 1.15, 0.35, 10)));
    put(head, white, turn(ball(0.009, -s * 0.009 + 0.01, 0.012, 0.034, 1, 1, 0.5, 6)));
    // Upper lid, lowered towards the nose: a resolute look.
    put(head, skin, turn(new THREE.SphereGeometry(0.063, 10, 4, 0, Math.PI * 2, 0, 1.12).scale(1, feminine ? 1.1 : 1, 0.5).rotateZ(s * 0.22)));
    put(head, ink, strand([on(ex - s * 0.056, ey + 0.018, 0.018), on(ex - s * 0.01, ey + 0.037, 0.03), on(ex + s * 0.04, ey + 0.036, 0.024), on(ex + s * (feminine ? 0.076 : 0.06), ey + (feminine ? 0.034 : 0.016), 0.012)], taper(feminine ? 0.0105 : 0.007, 0.4), 6, 4));
    put(head, hair, strand([on(ex - s * 0.058, ey + 0.063, 0.014), on(ex, ey + 0.088, 0.016), on(ex + s * 0.065, ey + 0.083, 0.008)], (t) => (feminine ? 0.011 : 0.018) * (1.05 - 0.75 * t) * Math.min(1, t * 9 + 0.25), 6, 5));
    if (!covered) {
      put(head, skin, ball(0.062, s * R * 0.95, SIZE.headY - 0.015, -0.01, 0.45, 1.1, 0.8, 8));
      put(head, blush, ball(0.036, s * (R * 0.95 + 0.017), SIZE.headY - 0.012, 0.002, 0.45, 1.1, 0.8, 6));
    }
  }

  if (beard !== "none") {
    const long = beard === "full" ? 1 : 0.35;
    // From ear to ear, below the mouth, then down over the chin.
    put(head, hair, grid(20, 7, false, (u, v, out) => {
      const a = (u * 2 - 1) * 1.62;
      const mid = Math.cos(a) ** 2;
      const top = 1.42 + 0.76 * Math.min(1, mid * 1.5);
      const f = top + (2.75 - top) * v;
      const bulk = 0.006 + Math.min(1, mid * 5 + 0.06) * (0.024 + Math.sin(Math.PI * Math.min(1, v * 1.15 + 0.08)) * (0.07 + 0.1 * long * mid)) + 0.012 * (Math.round(u * 20) % 2 ? 1 : -1);
      skull(Math.sin(f) * Math.sin(a), Math.cos(f), Math.sin(f) * Math.cos(a), 1 + bulk, out);
      const down = Math.max(0, v - 0.25) * long;
      out.y -= down * mid * (0.13 + 0.022 * (Math.round(u * 20) % 2 ? 1 : -1));
      out.z += down * mid * 0.06;
    }));
    for (const s of [-1, 1]) {
      put(head, hair, strand([on(s * 0.004, -0.092, 0.012), on(s * 0.045, -0.1, 0.02), on(s * 0.085, -0.128, 0.014), on(s * 0.112, -0.165, 0.006)], (t) => 0.026 * (1 - t * 0.75) * Math.min(1, t * 6 + 0.3), 6, 6));
    }
  }

  const hairline = (a: number) => {
    const c = Math.cos(a);
    return c > 0 ? 1.52 - 0.62 * Math.pow(c, 0.6) : 1.52 + 0.85 * Math.pow(-c, 0.6);
  };
  // Two columns per lock of hair. The front is a groove, so it can be parted there.
  const LOCKS = 14;
  const lock = (a: number) => -Math.cos(a * LOCKS);
  const locks = (a: number, v: number) => (0.02 + 0.1 * Math.sin(Math.PI * clamp(v * 0.85 + 0.1))) * (1 + 0.22 * lock(a));
  if (style === "tonsure") {
    put(head, hair, shell("crown", LOCKS * 2, 6, (a) => 0.66 + 0.04 * lock(a), (a) => Math.max(0.98, hairline(a)) + 0.07 * lock(a),
      (a, v) => 0.012 + (0.1 - 0.035 * Math.cos(a)) * Math.sin(Math.PI * clamp(v * 0.9 + 0.08)) * (1 + 0.28 * lock(a))));
  } else if (style === "mitre") {
    put(head, hair, shell("crown", LOCKS * 2, 6, () => 0.7, hairline, locks));
    const peak = (a: number) => 0.13 + 0.2 * Math.abs(Math.cos(a)) ** 1.4;
    const cap = (span: Span, slice: Span, off: number, cols: number) => grid(cols, slice[1] - slice[0] > 0.5 ? 6 : 1, span === FULL, (u, v, out) => {
      const a = span[0] + (span[1] - span[0]) * u;
      const t = slice[1] + (slice[0] - slice[1]) * v;
      out.set(Math.sin(a) * (0.268 * (1 + 0.06 * Math.sin(t * 2.4) - 0.2 * t * t) + off), SIZE.headY + 0.115 + t * peak(a) + 0.02 * Math.cos(a), Math.cos(a) * (0.272 * (1 - 0.9 * Math.pow(t, 1.9)) + off));
    });
    put(head, cloth, cap(FULL, [0, 1], 0, 28));
    put(head, gold, cap(FULL, [0, 0.07], 0.012, 28), cap(FULL, [0.27, 0.32], 0.01, 28), cap(FULL, [0.96, 1.02], 0.008, 28));
    put(head, cream, cap(FULL, [0.06, 0.28], 0.007, 28), cap([-0.22, 0.22], [0.3, 0.96], 0.008, 2), cap([Math.PI - 0.22, Math.PI + 0.22], [0.3, 0.96], 0.008, 2));
    put(head, gold, sun(0.05, 8, 0.014).rotateX(-0.12).translate(0, SIZE.headY + 0.18, 0.282));
  } else if (covered) {
    const open = (a: number) => 0.96 + 0.06 * Math.cos(a) - 0.05 * Math.cos(2 * a);
    const metal = style === "coif";
    const hood = shell("face", metal ? 24 : 28, metal ? 12 : 8, open, () => Math.PI, (_, v) => 0.045 + 0.06 * Math.min(1, v * 5));
    const neck: Row[] = [[0.15, 0.17, 0.16, -0.01], [0.07, 0.155, 0.15], [0.02, 0.18, 0.165], [-0.04, 0.25, 0.2]];
    const collar = loft(neck, { cols: 20, steps: 2 });
    put(head, metal ? rings : cream, metal ? mail(hood, 24) : hood, metal ? mail(collar, 20) : collar);
    put(head, metal ? leather : gold, shell("face", 24, 2, (a) => open(a) - 0.02, (a) => open(a) + 0.075, (_, v) => 0.05 + 0.04 * Math.sin(Math.PI * v) + 0.01));
    if (metal) {
      put(head, gold, loft([[SIZE.headY + 0.17, 0.243, 0.245, -0.002], [SIZE.headY + 0.125, 0.268, 0.27, -0.002]], { cols: 24, steps: 1 }));
    } else {
      // The veil over it falls down the back.
      const veil: Row[] = [[0.585, 0.04, 0.05, -0.02], [0.56, 0.16, 0.16, -0.02], [0.45, 0.285, 0.285, -0.025], [0.28, 0.325, 0.31, -0.03], [0.08, 0.33, 0.285, -0.04], [-0.12, 0.38, 0.28, -0.05]];
      const back: Span = [1.15, Math.PI * 2 - 1.15];
      put(head, cloth, loft(veil, { cols: 18, span: back, folds: 0.05 }));
      put(head, gold, loft(veil, { cols: 18, span: back, slice: [0.94, 1], off: 0.005, folds: 0.05 }));
      for (const s of [-1, 1]) put(head, gold, loft(veil, { cols: 1, steps: 2, span: s > 0 ? [1.15, 1.22] : [-1.22, -1.15], off: 0.005, folds: 0.05 }));
    }
  } else {
    put(head, hair, shell("crown", LOCKS * 2, 8, () => 0,
      // Parted in the middle and swept low over the temples.
      (a) => (Math.cos(a) > 0 ? 1.62 - 0.68 * Math.cos(a) ** 3 : hairline(a) + 0.1) + 0.04 * lock(a),
      (a, v) => (0.03 + 0.09 * Math.sin(Math.PI * clamp(v * 0.8 + 0.12))) * (1 + 0.34 * lock(a) * Math.min(1, v * 3)) * (Math.abs(a) < 0.1 ? 0.45 : 1)));
    // Each plait is two strands wound around each other.
    for (const s of [-1, 1]) {
      for (const phase of [0, Math.PI]) {
        const points = Array.from({ length: 13 }, (_, i): Vec => {
          const t = i / 12;
          const w = phase + t * Math.PI * 5;
          return [s * (0.262 + 0.02 * Math.sin(t * 3)) + Math.cos(w) * 0.026, 0.22 - t * 0.44, 0.045 + 0.16 * Math.sin(t * 1.7) + Math.sin(w) * 0.02];
        });
        put(head, hair, strand(points, (t) => (0.043 - t * 0.012) * Math.min(1, t * 8 + 0.3), 15, 5));
      }
      put(head, gold, ball(0.04, s * 0.262, -0.225, 0.205, 1, 0.7, 1, 8));
      put(head, hair, ball(0.036, s * 0.262, -0.268, 0.207, 0.9, 1.4, 0.9, 8));
    }
    put(head, gold, new THREE.TorusGeometry(0.288, 0.013, 4, 28).scale(0.955, 0.98, 1).rotateX(Math.PI / 2 - 0.1).translate(0, SIZE.headY + 0.115, 0));
    put(head, gold, sun(0.045, 8, 0.014).translate(0, SIZE.headY + 0.145, 0.278));
    put(head, iris, ball(0.018, 0, SIZE.headY + 0.145, 0.294, 1, 1, 0.6, 8));
  }

  // ---- Halo --------------------------------------------------------------
  const halo = hang(head, 0, SIZE.headY + 0.07, -0.3);
  put(halo, light, new THREE.TorusGeometry(0.34, 0.013, 4, 32));
  // Loose rays around the ring, so it reads as a sun.
  for (let i = 0; i < 12; i++) {
    put(halo, light, new THREE.OctahedronGeometry(1).scale(0.013, i % 2 ? 0.022 : 0.042, 0.008).translate(0, i % 2 ? 0.393 : 0.413, 0).rotateZ((i / 12) * Math.PI * 2));
  }

  // ---- Banner ------------------------------------------------------------
  const [bw, bh] = [0.5, 0.62];
  const banner = hang(chest, 0, 0.47, -0.285);
  const bend = (g: THREE.BufferGeometry) => {
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) - p.getX(i) ** 2 * 0.45);
    g.computeVertexNormals();
    return g;
  };
  const page = kit.page(bw, bh);
  bend(page.geometry);
  page.rotation.y = Math.PI;
  page.position.set(0, -bh / 2 - 0.02, -0.012);
  banner.add(page);
  const sheet = (w: number, h: number, x: number, y: number, z: number, cols: number) =>
    bend(new THREE.PlaneGeometry(w, h, cols, 1).translate(x, y, 0)).rotateY(Math.PI).translate(0, -bh / 2 - 0.02, z);
  put(banner, cream, sheet(bw + 0.05, bh + 0.05, 0, 0, -0.004, 6));
  for (const s of [-1, 1]) {
    put(banner, gold, sheet(bw + 0.05, 0.035, 0, s * (bh / 2 + 0.008), -0.016, 6), sheet(0.035, bh + 0.05, s * (bw / 2 + 0.008), 0, -0.016, 1));
  }
  put(banner, gold, new THREE.CylinderGeometry(0.018, 0.018, bw + 0.1, 8).rotateZ(Math.PI / 2).translate(0, 0.005, -0.005));
  for (const s of [-1, 1]) put(banner, gold, ball(0.034, s * (bw / 2 + 0.06), 0.005, -0.005, 1, 1, 1, 8));
  for (let i = 0; i < 9; i++) {
    const x = (i / 8 - 0.5) * bw;
    put(banner, cream, new THREE.ConeGeometry(0.024, 0.07, 4).translate(x, -bh - 0.07, x * x * 0.45 - 0.004));
  }
  for (const s of [-1, 1]) put(chest, leather, strand([[s * 0.2, 0.475, -0.29], [s * 0.19, 0.55, -0.2], [s * 0.15, 0.6, -0.1]], () => 0.011, 4, 4));

  for (const [parent, own] of batches) {
    for (const [material, list] of own) kit.add(parent, mergeGeometries(list), material).castShadow = material !== light;
  }

  return ({ time, stride, step, hurt }) => {
    const breeze = Math.sin(time * 2.1) * 0.02;
    const bounce = Math.sin(stride * 2) * step;
    for (const { pivot, strip, leg, front } of panels) {
      const thigh = leg.top.rotation.x;
      // Each panel is carried by the leg under it, so a leg never comes through.
      pivot.rotation.x = front > 0
        ? Math.min(thigh, 0) - 0.02 + breeze - hurt * 0.12
        : Math.max(thigh, 0) + leg.mid.rotation.x * 0.4 + step * 0.08 + breeze;
      if (front > 0) strip.rotation.x = -0.02 - Math.abs(bounce) * 0.07 - hurt * 0.1;
    }
    book.rotation.set(bounce * 0.25 + breeze, 0, 0.06 + Math.abs(bounce) * 0.12);
    beads.rotation.set(-bounce * 0.35 - breeze, 0, -0.06 - Math.abs(bounce) * 0.15 - hurt * 0.2);
    banner.rotation.x = 0.05 + step * 0.54 + bounce * 0.06 + breeze + hurt * 0.15;
    halo.rotation.z = time * 0.35;
  };
};
