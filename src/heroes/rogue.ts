import * as THREE from "three";
import { HAIR, SKIN, type HeroBuilder, type Kit } from "./kit";
import { SIZE, type Limb, type Pose } from "./rig";

type Vec = readonly [number, number, number];

/** Where a part goes: position, rotation, scale, and optionally a frame around all of that. */
interface Place {
  p?: Vec;
  r?: Vec;
  s?: Vec | number;
  frame?: THREE.Matrix4;
}

type Finish = "matte" | "cloth" | "metal";

interface Piece {
  parent: THREE.Object3D;
  finish: Finish;
  position: number[];
  normal: number[];
  color: number[];
  index: number[];
}

/** Collects painted parts and merges them into one mesh per joint and finish. */
class Sculptor {
  private pieces: Piece[] = [];
  private paint = new THREE.Color();

  constructor(private kit: Kit) {}

  add(parent: THREE.Object3D, geometry: THREE.BufferGeometry, color: THREE.ColorRepresentation, place: Place = {}, finish: Finish = "matte") {
    let piece = this.pieces.find((x) => x.parent === parent && x.finish === finish);
    if (!piece) {
      piece = { parent, finish, position: [], normal: [], color: [], index: [] };
      this.pieces.push(piece);
    }
    const { p = [0, 0, 0], r = [0, 0, 0], s = 1, frame } = place;
    const scale = typeof s === "number" ? new THREE.Vector3(s, s, s) : new THREE.Vector3(...s);
    const matrix = new THREE.Matrix4().compose(
      new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), scale,
    );
    if (frame) matrix.premultiply(frame);
    geometry.applyMatrix4(matrix);
    const start = piece.position.length / 3;
    const { position, normal } = geometry.attributes;
    this.paint.set(color);
    for (let i = 0; i < position.count; i++) {
      piece.position.push(position.getX(i), position.getY(i), position.getZ(i));
      piece.normal.push(normal.getX(i), normal.getY(i), normal.getZ(i));
      piece.color.push(this.paint.r, this.paint.g, this.paint.b);
    }
    const count = geometry.index ? geometry.index.count : position.count;
    const mirrored = matrix.determinant() < 0;
    const [a, b, c] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
    for (let i = 0; i < count; i += 3) {
      const [ia, ib, ic] = [0, 1, 2].map((k) => (geometry.index ? geometry.index.getX(i + k) : i + k));
      a.fromBufferAttribute(position, ia);
      b.fromBufferAttribute(position, ib).sub(a);
      c.fromBufferAttribute(position, ic).sub(a);
      // Closed ends leave triangles without any surface.
      if (b.cross(c).lengthSq() < 1e-14) continue;
      piece.index.push(start + ia, start + (mirrored ? ic : ib), start + (mirrored ? ib : ic));
    }
    geometry.dispose();
  }

  finish() {
    const matte = this.kit.mat(0xffffff, { vertexColors: true });
    const cloth = this.kit.mat(0xffffff, { vertexColors: true, side: THREE.DoubleSide, roughness: 0.9 });
    const metal = this.kit.mat(0xffffff, { vertexColors: true, metalness: 0.55, roughness: 0.32 });
    const materials = { matte, cloth, metal };
    for (const { parent, finish, position, normal, color, index } of this.pieces) {
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
      geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
      geometry.setAttribute("color", new THREE.Float32BufferAttribute(color, 3));
      geometry.setIndex(index);
      this.kit.add(parent, geometry, materials[finish]);
    }
    return materials;
  }
}

const TAU = Math.PI * 2;
const ball = (w = 10, h = 6) => new THREE.SphereGeometry(1, w, h);

/** A surface over u (around, or left to right) and v (upwards), with u and v from 0 to 1. */
function grid(nu: number, nv: number, wrap: boolean, at: (u: number, v: number, out: THREE.Vector3) => void): THREE.BufferGeometry {
  const columns = wrap ? nu : nu + 1;
  const position: number[] = [];
  const index: number[] = [];
  const out = new THREE.Vector3();
  for (let j = 0; j <= nv; j++) {
    for (let i = 0; i < columns; i++) {
      at(i / nu, j / nv, out);
      position.push(out.x, out.y, out.z);
    }
  }
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const [a, b] = [j * columns + i, j * columns + ((i + 1) % columns)];
      index.push(a, b, a + columns, b, b + columns, a + columns);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

/** Height, half width, half depth, and optionally how far the ring moves in z and x. */
type Ring = readonly [y: number, rx: number, rz: number, z?: number, x?: number];

/** A closed body through a stack of oval rings, from bottom to top. */
function loft(rings: readonly Ring[], around = 14): THREE.BufferGeometry {
  const last = rings.length - 1;
  // The first and last rows collapse to a point, which closes the ends.
  return grid(around, last + 2, true, (u, v, out) => {
    const row = Math.round(v * (last + 2));
    const [y, rx, rz, z = 0, x = 0] = rings[Math.min(last, Math.max(0, row - 1))];
    const open = row === 0 || row === last + 2 ? 0 : 1;
    out.set(x + Math.sin(u * TAU) * rx * open, y, z + Math.cos(u * TAU) * rz * open);
  });
}

/** An open band around the body, for belts and cuffs. */
function band(rings: readonly Ring[], around = 16): THREE.BufferGeometry {
  return grid(around, rings.length - 1, true, (u, v, out) => {
    const [y, rx, rz, z = 0, x = 0] = rings[Math.round(v * (rings.length - 1))];
    out.set(x + Math.sin(u * TAU) * rx, y, z + Math.cos(u * TAU) * rz);
  });
}

/** A tube with a varying thickness, for hair, brows, laces and the like. */
function strand(points: readonly Vec[], radii: readonly number[], steps = 5, around = 4, closed = false): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), closed);
  const geometry = new THREE.TubeGeometry(curve, steps, 1, around, closed);
  const position = geometry.attributes.position;
  const [center, point] = [new THREE.Vector3(), new THREE.Vector3()];
  for (let i = 0; i < position.count; i++) {
    const t = Math.floor(i / (around + 1)) / steps;
    const at = t * (radii.length - 1);
    const k = Math.min(radii.length - 2, Math.floor(at));
    const radius = radii.length === 1 ? radii[0] : THREE.MathUtils.lerp(radii[k], radii[k + 1], at - k);
    curve.getPointAt(closed ? t % 1 : t, center);
    point.fromBufferAttribute(position, i).sub(center).multiplyScalar(radius).add(center);
    position.setXYZ(i, point.x, point.y, point.z);
  }
  return geometry;
}

/** A box with soft, puffy corners. */
function puff(): THREE.BufferGeometry {
  const geometry = ball(8, 6);
  const position = geometry.attributes.position;
  const soft = (x: number) => Math.sign(x) * Math.abs(x) ** 0.5;
  for (let i = 0; i < position.count; i++) {
    const [x, y, z] = [soft(position.getX(i)), soft(position.getY(i)), soft(position.getZ(i))];
    const k = 1 / Math.max(1, Math.hypot(x, y, z) / 1.32);
    position.setXYZ(i, x * k, y * k, z * k);
  }
  geometry.computeVertexNormals();
  return geometry;
}

const mix = (a: THREE.ColorRepresentation, b: THREE.ColorRepresentation, t: number) => new THREE.Color(a).lerp(new THREE.Color(b), t);

const LEATHER = 0x7a4c2c;
const DARK_LEATHER = 0x432b1f;
const STRAP = 0xa8713d;
const TROUSERS = 0x4b4450;
const STEEL = 0xd5dde6;
const BRASS = 0xe0b04a;
const INK = 0x1d1826;
const PAPER = 0xf1e3bd;

/** The head is an egg around this height, relative to the neck. */
const HEAD_Y = 0.28;
const HEAD: Vec = [0.245, 0.275, 0.25];

const CLOAK_TOP = 0.5;
const CLOAK_LENGTH = 0.92;

/** The resting shape of the cloak on the back. u runs from -1 to 1, v from 0 at the top to 1. */
function cloakPoint(u: number, v: number, out: THREE.Vector3) {
  const a = u * 1.25;
  const fold = Math.sin(u * 11) * 0.02 * v * Math.abs(u);
  out.set(
    (Math.sin(a) / Math.sin(1.25)) * (0.3 + v * 0.13),
    CLOAK_TOP - v * CLOAK_LENGTH,
    -(0.2 + v * 0.1 + fold) * (0.25 + 0.75 * Math.cos(a)),
  );
}

/** Something soft whose points are moved every frame. */
interface Cloth {
  position: THREE.BufferAttribute;
  rest: Float32Array;
}

const clothOf = (geometry: THREE.BufferGeometry): Cloth => {
  const position = geometry.attributes.position as THREE.BufferAttribute;
  return { position, rest: Float32Array.from(position.array) };
};

function blowCloak({ position, rest }: Cloth, time: number, lift: number) {
  for (let i = 0; i < position.count; i++) {
    const [x, y, z] = [rest[i * 3], rest[i * 3 + 1], rest[i * 3 + 2]];
    const v = Math.max(0, (CLOAK_TOP - y) / CLOAK_LENGTH);
    const wave = Math.sin(time * 5 + x * 7 - v * 4) * 0.022 * v;
    position.setXYZ(i, x, y + v * v * lift * 0.45, z - v * Math.sqrt(v) * lift + wave);
  }
  position.needsUpdate = true;
}

export const buildRogue: HeroBuilder = (rig, kit) => {
  const { chest, head, hips } = rig;
  const s = new Sculptor(kit);

  const feminine = kit.rand() < 0.5;
  const skin = new THREE.Color(kit.pick(SKIN));
  const hair = new THREE.Color(kit.pick(HAIR));
  const headgear = kit.pick(["hood", "hood", "hood", "hair", "bandana"] as const);
  const masked = kit.rand() < 0.3;
  const mark = kit.pick(["none", "none", "patch", "scar"] as const);
  const beard = !feminine && !masked ? kit.pick(["none", "goatee", "stubble"] as const) : "none";
  const eyeColor = kit.pick([0x3f8f5a, 0x3a74b8, 0x7a4a22, 0xc08a2a]);
  const doubleStrap = kit.rand() < 0.4;
  const leather = new THREE.Color(kit.pick([LEATHER, 0x5e4436, 0x6b5a3c]));

  const color = mix(kit.color, 0x140f22, 0.06);
  const dark = mix(color, 0x140f22, 0.42);
  const light = mix(color, 0xffffff, 0.28);
  const blush = mix(skin, 0xa03a30, 0.22);

  // ---- Torso -------------------------------------------------------------------------------
  const waist = feminine ? 0.165 : 0.19;
  const torso: readonly Ring[] = feminine
    ? [[-0.07, 0.205, 0.15], [0.03, waist, 0.128], [0.12, 0.178, 0.135], [0.22, 0.208, 0.158, 0.008], [0.31, 0.226, 0.178, 0.016], [0.4, 0.228, 0.16, 0.004], [0.48, 0.2, 0.13], [0.55, 0.12, 0.1]]
    : [[-0.07, 0.205, 0.152], [0.03, waist, 0.14], [0.12, 0.205, 0.15], [0.22, 0.235, 0.165], [0.33, 0.255, 0.175], [0.42, 0.25, 0.165], [0.49, 0.21, 0.14], [0.56, 0.12, 0.1]];
  s.add(chest, loft(torso, 18), leather);
  /** Half width and half depth of the torso at a height. */
  const girth = (y: number): [number, number, number] => {
    let k = 0;
    while (k < torso.length - 2 && torso[k + 1][0] < y) k++;
    const [a, b] = [torso[k], torso[k + 1]];
    const t = THREE.MathUtils.clamp((y - a[0]) / (b[0] - a[0]), 0, 1);
    return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, (a[3] ?? 0) + ((b[3] ?? 0) - (a[3] ?? 0)) * t];
  };
  const onTorso = (a: number, y: number, lift: number): Vec => {
    const [rx, rz, z] = girth(y);
    return [Math.sin(a) * (rx + lift), y, z + Math.cos(a) * (rz + lift)];
  };

  // A shirt showing in the open front of the jerkin, closed with laces.
  s.add(chest, grid(4, 6, false, (u, v, out) => {
    const y = 0.02 + v * 0.42;
    out.set(...onTorso((u - 0.5) * (0.18 + v * 0.36), y, 0.006));
  }), mix(PAPER, 0xffffff, 0.2));
  for (const side of [-1, 1]) {
    s.add(chest, strand([0.02, 0.16, 0.3, 0.44].map((y) => onTorso(side * (0.09 + ((y - 0.02) / 0.42) * 0.18), y, 0.008)), [0.011, 0.011], 6, 5), DARK_LEATHER);
  }
  for (let i = 0; i < 5; i++) {
    const y = 0.05 + i * 0.07;
    const a = 0.1 + i * 0.033;
    for (const side of [-1, 1]) {
      s.add(chest, strand([onTorso(-side * a, y, 0.014), onTorso(0, y + 0.03, 0.02), onTorso(side * a, y + 0.06, 0.014)], [0.008, 0.008], 2, 3), DARK_LEATHER);
    }
  }

  // Bandolier from the left shoulder to the right hip, with vials and throwing knives.
  const strapAt = (a: number, side: number, lift: number): Vec => onTorso(a, 0.22 + side * Math.sin(a) * 0.23, lift);
  const strap = (side: number, width: number, tone: THREE.ColorRepresentation) => {
    s.add(chest, grid(22, 3, true, (u, v, out) => {
      const row = Math.round(v * 3);
      const [x, y, z] = strapAt(u * TAU, side, row === 0 || row === 3 ? 0.004 : 0.022);
      out.set(x, y + (row < 2 ? -width : width), z);
    }), tone);
  };
  strap(1, 0.032, STRAP);
  if (doubleStrap) strap(-1, 0.02, DARK_LEATHER);
  const potions = [0x59d67a, 0xe8584f, 0x5aa9f0];
  [-0.95, -0.62, -0.3, 0.42, 0.78].forEach((a, i) => {
    const [x, y, z] = strapAt(a, 1, 0.035);
    const frame = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0, a, 0)).setPosition(x, y, z);
    if (i < 3) {
      s.add(chest, new THREE.CapsuleGeometry(0.021, 0.045, 2, 7), potions[i], { frame }, "metal");
      s.add(chest, new THREE.CylinderGeometry(0.013, 0.015, 0.03, 5), 0xd9b27c, { p: [0, 0.05, 0], frame });
    } else {
      s.add(chest, new THREE.ConeGeometry(0.022, 0.11, 4), STEEL, { p: [0, -0.06, 0], r: [Math.PI, 0, 0], s: [1, 1, 0.4], frame }, "metal");
      s.add(chest, new THREE.CapsuleGeometry(0.012, 0.045, 1, 5), DARK_LEATHER, { p: [0, 0.03, 0], frame });
      s.add(chest, ball(5, 3), BRASS, { p: [0, 0.066, 0], s: 0.015, frame }, "metal");
    }
  });

  // Neck, collar and the shoulder cowl.
  s.add(chest, loft([[0.46, 0.1, 0.09], [0.56, 0.082, 0.08], [0.72, 0.078, 0.078]], 12), skin);
  const cowl: readonly Ring[] = [
    [0.41, 0.468, 0.272], [0.49, 0.458, 0.262], [0.572, 0.405, 0.24], [0.62, 0.285, 0.2], [0.645, 0.18, 0.16], [0.68, 0.135, 0.14, 0.005], [0.7, 0.15, 0.155, 0.01],
  ];
  s.add(chest, grid(30, cowl.length - 1, true, (u, v, out) => {
    const row = Math.round(v * (cowl.length - 1));
    const [y, rx, rz, z = 0] = cowl[row];
    const a = u * TAU;
    const loose = Math.max(0, 1 - row / 4);
    const fold = 1 + Math.cos(a * 9) * 0.028 * loose;
    // The hem has torn points, and dips in front and at the back.
    const hem = row === 0 ? (Math.round(u * 30) % 3 === 0 ? -0.055 : 0.012) - Math.abs(Math.cos(a)) * 0.02 : 0;
    out.set(Math.sin(a) * rx * fold, y + hem, z + Math.cos(a) * rz * fold);
  }), color, {}, "cloth");
  // A brooch holds it together.
  s.add(chest, new THREE.CylinderGeometry(0.036, 0.042, 0.02, 10), BRASS, { p: [0, 0.545, 0.25], r: [1.05, 0, 0] }, "metal");
  s.add(chest, ball(8, 6), light, { p: [0, 0.55, 0.262], s: [0.022, 0.022, 0.014] }, "metal");

  // ---- Hips --------------------------------------------------------------------------------
  s.add(hips, loft([[-0.13, 0.12, 0.1], [-0.08, 0.215, 0.14], [0.02, 0.215, 0.155], [0.08, 0.19, 0.14]], 16), TROUSERS);
  s.add(hips, grid(24, 3, true, (u, v, out) => {
    const row = 3 - Math.round(v * 3);
    const a = u * TAU;
    const slit = row === 3 && Math.round(u * 24) % 6 === 0 ? 0.05 : 0;
    const wide = [0.19, 0.225, 0.262, 0.285][row];
    out.set(Math.sin(a) * wide, [0.06, 0, -0.07, -0.15][row] + slit, Math.cos(a) * (wide - 0.055));
  }), mix(leather, 0x000000, 0.12), {}, "cloth");
  // The sash, with a belt slung below it.
  s.add(hips, band([[0.01, waist + 0.035, 0.168], [0.035, waist + 0.055, 0.186], [0.06, waist + 0.045, 0.176], [0.085, waist + 0.055, 0.186], [0.115, waist + 0.02, 0.158]], 18), color, {}, "cloth");
  const tilt: Place = { r: [0, 0, 0.09] };
  s.add(hips, band([[-0.06, 0.24, 0.187], [-0.055, 0.257, 0.204], [-0.015, 0.247, 0.194], [-0.01, 0.225, 0.172]], 18), DARK_LEATHER, tilt, "cloth");
  s.add(hips, new THREE.TorusGeometry(0.036, 0.009, 5, 4), BRASS, { p: [0, -0.035, 0.203], r: [0, 0, Math.PI / 4] }, "metal");
  const pouch = (a: number, y: number, size: number, tone: THREE.ColorRepresentation) => {
    const frame = new THREE.Matrix4().makeRotationY(a).setPosition(Math.sin(a) * 0.27, y, Math.cos(a) * 0.215);
    s.add(hips, puff(), tone, { s: [0.048 * size, 0.05 * size, 0.03 * size], frame });
    s.add(hips, puff(), DARK_LEATHER, { p: [0, 0.028 * size, 0.006], s: [0.052 * size, 0.026 * size, 0.032 * size], frame });
    s.add(hips, ball(5, 3), BRASS, { p: [0, 0.008 * size, 0.048 * size], s: 0.01, frame }, "metal");
  };
  pouch(-0.75, -0.085, 1, STRAP);
  pouch(-1.35, -0.09, 1.15, leather);
  pouch(2.3, -0.06, 1.1, STRAP);
  // The coin purse, a little too full.
  const purse = new THREE.Matrix4().makeRotationY(1.25).setPosition(0.275, -0.12, 0.085);
  s.add(hips, loft([[-0.065, 0.025, 0.025], [-0.05, 0.052, 0.046], [-0.015, 0.058, 0.05], [0.02, 0.036, 0.032], [0.035, 0.018, 0.018], [0.06, 0.034, 0.03]], 10), 0xc9a066, { frame: purse });
  s.add(hips, new THREE.TorusGeometry(0.021, 0.006, 4, 8), DARK_LEATHER, { p: [0, 0.034, 0], r: [Math.PI / 2, 0, 0], frame: purse });
  for (const [x, z, r] of [[-0.012, 0.004, 0.4], [0.014, 0, -0.5]] as const) {
    s.add(hips, new THREE.CylinderGeometry(0.02, 0.02, 0.007, 8), BRASS, { p: [x, 0.07, z], r: [Math.PI / 2, 0, r], frame: purse }, "metal");
  }
  // A ring of lockpicks.
  const picks = new THREE.Matrix4().makeRotationY(-0.36).setPosition(-0.1, -0.08, 0.215);
  s.add(hips, new THREE.TorusGeometry(0.022, 0.005, 3, 9), STEEL, { frame: picks }, "metal");
  for (const r of [-0.35, 0, 0.35]) {
    s.add(hips, strand([[0, -0.02, 0], [0, -0.09, 0.004], [0.004, -0.115, 0.004], [0.018, -0.118, 0.004]], [0.005, 0.005], 4, 3), STEEL, { r: [0, 0, r], frame: picks }, "metal");
  }
  // Loose ends of the sash.
  const sash = new THREE.Group();
  sash.position.set(0.12, 0.05, 0.17);
  hips.add(sash);
  s.add(sash, ball(8, 6), color, { s: [0.045, 0.036, 0.034] });
  [[-0.05, 0.34, 0.13], [0.05, 0.27, -0.1]].forEach(([shift, length, turn], i) => {
    s.add(sash, grid(3, 6, false, (u, v, out) => {
      const w = 1 - v;
      const end = w === 1 ? (u === 0 ? 0.05 : u === 1 ? -0.02 : 0.02) : 0;
      out.set((u - 0.5) * (0.045 + w * 0.05) + shift * w, -w * length + end, 0.012 + i * 0.012 + Math.sin(w * 5) * 0.014 + Math.sin(u * 3) * 0.008 + w * 0.03);
    }), i ? light : color, { r: [0, 0, turn * 0.5] }, "cloth");
  });

  // ---- Arms --------------------------------------------------------------------------------
  const arm = (limb: Limb, side: number) => {
    const { top, mid, end } = limb;
    const size = feminine ? 0.88 : 1;
    const up = SIZE.upperArm;
    const low = SIZE.foreArm;
    // Sleeve, gathered above the elbow.
    s.add(top, loft([
      [-up - 0.02, 0.066 * size, 0.066 * size], [-up + 0.03, 0.084 * size, 0.084 * size], [-0.17, 0.092 * size, 0.094 * size],
      [-0.06, 0.1 * size, 0.102 * size], [0.01, 0.092 * size, 0.092 * size], [0.06, 0.052, 0.054],
    ], 11), dark);
    s.add(top, band([[-0.215, 0.09 * size, 0.092 * size], [-0.21, 0.1 * size, 0.102 * size], [-0.185, 0.1 * size, 0.102 * size], [-0.18, 0.09 * size, 0.092 * size]], 10), STRAP);
    s.add(mid, ball(10, 5), dark, { s: 0.078 * size });
    s.add(mid, loft([[-0.13, 0.062 * size, 0.062 * size], [-0.06, 0.074 * size, 0.074 * size], [0, 0.074 * size, 0.074 * size]], 10), dark);
    // Bracer with two straps and a stitched plate on the outside.
    s.add(mid, loft([
      [-low + 0.025, 0.05 * size, 0.05 * size], [-low + 0.04, 0.06 * size, 0.06 * size], [-0.17, 0.068 * size, 0.068 * size], [-0.085, 0.084 * size, 0.084 * size], [-0.07, 0.076 * size, 0.076 * size],
    ], 11), leather);
    for (const y of [-0.115, -0.2]) {
      const r = (y === -0.2 ? 0.071 : 0.084) * size;
      s.add(mid, band([[y - 0.012, r - 0.012, r - 0.012], [y - 0.01, r, r], [y + 0.01, r + 0.002, r + 0.002], [y + 0.012, r - 0.01, r - 0.01]], 10), DARK_LEATHER);
      s.add(mid, ball(5, 3), BRASS, { p: [side * r, y, 0], s: [0.008, 0.013, 0.013] }, "metal");
    }
    s.add(mid, ball(8, 4), skin, { p: [0, -low, 0], s: 0.05 * size });

    // A fist around the handle, which runs along y. The back of the hand is on the outside.
    const hand = (x: number) => side * x;
    s.add(end, puff(), DARK_LEATHER, { p: [hand(0.034), 0, -0.018], s: [0.03, 0.058, 0.048] });
    s.add(end, ball(8, 5), DARK_LEATHER, { p: [hand(0.005), 0, -0.04], s: [0.048, 0.055, 0.036] });
    for (let i = 0; i < 4; i++) {
      const y = 0.048 - i * 0.032;
      const r = i === 3 ? 0.052 : 0.058;
      s.add(end, strand([[hand(0.045), y, 0.012], [hand(0.036), y, r - 0.012], [0, y, r + 0.002], [hand(-0.036), y, r - 0.016]], [0.021, 0.021, 0.019], 3, 5), DARK_LEATHER);
      s.add(end, strand([[hand(-0.008), y, r + 0.001], [hand(-0.04), y, r - 0.02], [hand(-0.05), y, 0.012], [hand(-0.036), y, -0.008]], [0.017, 0.018, 0.017, 0], 4, 5), skin);
    }
    s.add(end, strand([[hand(0), 0.035, -0.05], [hand(-0.036), 0.055, -0.03], [hand(-0.052), 0.066, 0.006], [hand(-0.036), 0.068, 0.036]], [0.024, 0.023, 0.02, 0.006], 5, 5), skin);
  };
  arm(rig.rightArm, -1);
  arm(rig.leftArm, 1);

  // ---- Legs --------------------------------------------------------------------------------
  const boot = mix(leather, DARK_LEATHER, 0.6);
  const leg = (limb: Limb, side: number) => {
    const { top, mid, end } = limb;
    const { thigh, shin } = SIZE;
    s.add(top, loft([[-thigh - 0.02, 0.07, 0.072], [-thigh + 0.05, 0.084, 0.088], [-0.2, 0.103, 0.108], [-0.08, 0.118, 0.128], [0, 0.112, 0.125], [0.06, 0.07, 0.08]], 12), TROUSERS);
    s.add(mid, ball(10, 5), TROUSERS, { s: [0.082, 0.082, 0.085] });
    s.add(mid, loft([[-0.2, 0.066, 0.07], [-0.08, 0.08, 0.084, -0.006], [0, 0.079, 0.082]], 12), TROUSERS);
    // Soft boot with a folded cuff.
    s.add(mid, loft([[-shin - 0.01, 0.058, 0.062], [-shin + 0.05, 0.066, 0.07, -0.004], [-0.2, 0.082, 0.09, -0.01], [-0.12, 0.092, 0.096, -0.006], [-0.1, 0.082, 0.086]], 12), boot);
    s.add(mid, grid(16, 3, true, (u, v, out) => {
      const row = Math.round(v * 3);
      const r = [0.112, 0.116, 0.108, 0.084][row];
      const point = row === 0 ? Math.cos(u * TAU) * 0.025 + (Math.round(u * 16) % 2) * 0.012 : 0;
      out.set(Math.sin(u * TAU) * r, [-0.185, -0.15, -0.1, -0.088][row] + point, Math.cos(u * TAU) * r - 0.005);
    }), leather, {}, "cloth");
    s.add(mid, band([[-0.292, 0.066, 0.07], [-0.288, 0.076, 0.08], [-0.265, 0.079, 0.083], [-0.26, 0.068, 0.072]], 10), STRAP);
    // Foot, lofted from heel to toe. Turning it forward makes -z of the rings point up.
    const lay: Place = { r: [Math.PI / 2, 0, side * -0.12], p: [0, -0.08, 0] };
    s.add(end, ball(10, 5), boot, { p: [0, 0.002, -0.002], s: [0.066, 0.07, 0.07] });
    s.add(end, loft([
      [-0.092, 0.035, 0.03, -0.055], [-0.075, 0.06, 0.05, -0.062], [-0.02, 0.068, 0.056, -0.066], [0.06, 0.07, 0.048, -0.058],
      [0.13, 0.076, 0.04, -0.05], [0.185, 0.058, 0.032, -0.048], [0.222, 0.022, 0.016, -0.054],
    ], 10), boot, lay);
    s.add(end, loft([
      [-0.1, 0.035, 0.012, -0.012], [-0.08, 0.063, 0.012, -0.012], [0.04, 0.07, 0.012, -0.014], [0.13, 0.08, 0.012, -0.013], [0.19, 0.06, 0.012, -0.016], [0.225, 0.02, 0.01, -0.026],
    ], 10), 0x2a1c16, lay);
  };
  leg(rig.rightLeg, -1);
  leg(rig.leftLeg, 1);
  // Strap around the right thigh with a small case of tools.
  const thigh = rig.rightLeg.top;
  for (const y of [-0.15, -0.21]) {
    const r = y === -0.15 ? 0.112 : 0.104;
    s.add(thigh, band([[y - 0.014, r - 0.008, r], [y - 0.012, r + 0.008, r + 0.014], [y + 0.012, r + 0.01, r + 0.016], [y + 0.014, r - 0.008, r]], 14), DARK_LEATHER);
  }
  s.add(thigh, puff(), STRAP, { p: [-0.125, -0.18, 0.015], s: [0.02, 0.055, 0.038] });
  s.add(thigh, ball(5, 3), BRASS, { p: [-0.152, -0.165, 0.015], s: 0.011 }, "metal");

  // ---- Head --------------------------------------------------------------------------------
  const jaw = feminine ? 0.42 : 0.27;
  const chin = 0.035;
  /** Pushes a direction out to the surface of the head, relative to its centre. */
  const skull = (x: number, y: number, z: number, out: THREE.Vector3, size = 1) => {
    const low = Math.max(0, -y);
    out.set(x * HEAD[0] * size * (1 - jaw * low ** 1.7), y * HEAD[1] * size, z * HEAD[2] * size + chin * low * low);
    return out;
  };
  /** The point on the face at x and y, a little in front of the skin. */
  const face = (x: number, y: number, lift = 0): Vec => {
    const low = Math.max(0, -y / HEAD[1]);
    const nx = x / (HEAD[0] * (1 - jaw * low ** 1.7));
    const z = HEAD[2] * Math.sqrt(Math.max(0, 1 - nx * nx - (y / HEAD[1]) ** 2)) + chin * low * low;
    return [x, HEAD_Y + y, z + lift];
  };
  const v3 = new THREE.Vector3();
  const headShape = ball(20, 13);
  const hp = headShape.attributes.position;
  for (let i = 0; i < hp.count; i++) {
    skull(hp.getX(i), hp.getY(i), hp.getZ(i), v3);
    hp.setXYZ(i, v3.x, v3.y, v3.z);
  }
  headShape.computeVertexNormals();
  s.add(head, headShape, skin, { p: [0, HEAD_Y, 0] });

  for (const side of [-1, 1]) {
    s.add(head, ball(10, 8), skin, { p: [side * 0.247, HEAD_Y - 0.02, -0.015], r: [0, side * -0.35, side * -0.12], s: [0.022, 0.058, 0.04] });

    const patched = mark === "patch" && side === 1;
    const [ex, ey, ez] = face(side * 0.1, -0.005, -0.008);
    const frame = new THREE.Matrix4().makeRotationY(side * 0.36).setPosition(ex, ey, ez);
    if (patched) {
      s.add(head, ball(10, 6), INK, { s: [0.074, 0.07, 0.036], frame });
    } else {
      s.add(head, ball(12, 6), 0xfffdf5, { s: [0.06, 0.056, 0.032], frame });
      s.add(head, ball(10, 5), eyeColor, { p: [side * -0.012, -0.008, 0.021], s: [0.033, 0.035, 0.015], frame });
      s.add(head, ball(8, 4), INK, { p: [side * -0.013, -0.008, 0.031], s: [0.019, 0.022, 0.009], frame });
      s.add(head, ball(5, 3), 0xffffff, { p: [0.002, 0.006, 0.04], s: 0.0075, frame });
      // Heavy lids, slanting down to the nose, for a sly look.
      s.add(head, new THREE.SphereGeometry(1, 12, 4, 0, TAU, 0, Math.PI * 0.41), mix(skin, blush, 0.6), { r: [0.08, 0, side * 0.2], s: [0.066, 0.062, 0.045], frame });
      s.add(head, strand([[side * -0.056, -0.002, 0.024], [side * -0.02, 0.012, 0.045], [side * 0.03, 0.022, 0.04], [side * (feminine ? 0.076 : 0.06), feminine ? 0.036 : 0.022, 0.012]], [0.004, 0.008, 0.009, 0.002], 6, 4), INK, { frame });
      s.add(head, new THREE.SphereGeometry(1, 10, 3, 0, TAU, Math.PI * 0.74, Math.PI * 0.26), mix(skin, blush, 0.4), { s: [0.064, 0.061, 0.041], frame });
    }
    // One brow is always a little higher than the other.
    const lift = side === 1 ? 0.014 : 0;
    const thick = feminine ? 0.011 : 0.016;
    s.add(head, strand([face(side * 0.035, 0.058 + lift * 0.4, 0.01), face(side * 0.09, 0.083 + lift, 0.014), face(side * 0.165, 0.088 + lift, 0.012)], [thick * 0.8, thick, 0.002], 6, 6), mix(hair, INK, 0.35));
  }
  if (mark === "patch") {
    s.add(head, grid(24, 1, true, (u, v, out) => {
      const a = u * TAU;
      const y = 0.09 - Math.sin(a) * 0.32 * (Math.cos(a) > 0 ? 1 : 0.5);
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      skull(Math.sin(a) * r, y, Math.cos(a) * r, out, 1.025);
      out.y += HEAD_Y + 0.02 + (v - 0.5) * 0.022;
    }), INK, {}, "cloth");
  }
  if (mark === "scar") {
    const scar = mix(skin, 0xffd9d0, 0.45);
    s.add(head, strand([face(-0.125, 0.12, 0.002), face(-0.108, 0.075, 0.012), face(-0.112, 0.055, 0.004)], [0.002, 0.008, 0.004], 5, 5), scar);
    s.add(head, strand([face(-0.108, -0.06, 0.003), face(-0.12, -0.09, 0.003), face(-0.112, -0.125, 0.002)], [0.005, 0.008, 0.001], 5, 5), scar);
  }

  // Nose and mouth, or a mask over them.
  const nose = feminine ? 0.85 : 1.05;
  const [, ny, nz] = face(0, -0.055);
  s.add(head, loft([
    [-0.034, 0.012, 0.012, 0.004], [-0.026, 0.034 * nose, 0.036 * nose, 0.006], [-0.008, 0.031 * nose, 0.044 * nose, 0.006], [0.025, 0.02 * nose, 0.026 * nose, 0.002], [0.065, 0.015, 0.012, -0.004],
  ], 10), mix(skin, blush, 0.25), { p: [0, ny, nz] });
  if (masked) {
    s.add(head, grid(24, 4, true, (u, v, out) => {
      const a = u * TAU;
      const front = Math.max(0, Math.cos(a));
      const y = THREE.MathUtils.lerp(-0.97, -0.12 + front ** 6 * 0.06 - (1 - front) * 0.1, v);
      const r = Math.sqrt(1 - y * y);
      skull(Math.sin(a) * r, y, Math.cos(a) * r, out, 1.025 + front * 0.03);
      // Room for the nose.
      const near = Math.max(0, 1 - Math.hypot(out.x / 0.07, (out.y + 0.06) / 0.1));
      out.z += near * 0.075;
      out.y += HEAD_Y;
    }), dark, {}, "cloth");
  } else {
    const lip = mix(skin, feminine ? 0xa8283a : 0x7a2a24, feminine ? 0.55 : 0.35);
    if (feminine) s.add(head, ball(10, 6), lip, { p: face(0.008, -0.158, -0.002), r: [0, 0, 0.12], s: [0.036, 0.013, 0.014] });
    // The smirk pulls up to one side.
    s.add(head, strand([face(-0.056, -0.142, 0.002), face(-0.015, -0.147, 0.005), face(0.04, -0.138, 0.004), face(0.078, -0.108, 0.002)], [0.003, 0.0085, 0.009, 0.004], 10, 5), 0x4a1d1c);
    s.add(head, strand([face(0.084, -0.122, 0), face(0.094, -0.102, 0.001), face(0.09, -0.082, 0)], [0.001, 0.005, 0.001], 4, 4), blush);
    if (beard === "goatee") {
      s.add(head, strand([face(0, -0.172, 0), face(0, -0.205, 0.008), face(0, -0.24, 0.02), [0, HEAD_Y - 0.31, 0.2]], [0.012, 0.034, 0.034, 0], 6, 6), hair);
      for (const side of [-1, 1]) {
        s.add(head, strand([face(0, -0.118, 0.008), face(side * 0.045, -0.118, 0.009), face(side * 0.095, -0.098, 0.004)], [0.009, 0.011, 0.001], 5, 5), hair);
      }
    } else if (beard === "stubble") {
      s.add(head, grid(18, 3, false, (u, v, out) => {
        const a = (u - 0.5) * 2.9;
        const y = THREE.MathUtils.lerp(-0.96, -0.66 + Math.abs(u - 0.5) * 0.9, v);
        const r = Math.sqrt(1 - y * y);
        skull(Math.sin(a) * r, y, Math.cos(a) * r, out, 1.012);
        out.y += HEAD_Y;
      }), mix(skin, hair, 0.38), {}, "cloth");
    }
  }

  /** Covers the head from the crown down to a line given as polar angles in front, at the ears and behind. */
  const cap = (front: number, ear: number, back: number, size: number) => grid(20, 6, true, (u, v, out) => {
    const a = u * TAU;
    const c = Math.cos(a);
    const phi = (1 - v) * (c > 0 ? THREE.MathUtils.lerp(ear, front, c ** 1.5) : THREE.MathUtils.lerp(ear, back, -c));
    skull(Math.sin(a) * Math.sin(phi), Math.cos(phi), c * Math.sin(phi), out, size);
    out.y += HEAD_Y;
  });
  const lock = (points: readonly Vec[], radius: number, tone = hair) =>
    s.add(head, strand(points, [radius * 0.7, radius, radius * 0.75, 0], 5, 4), tone);
  const sheen = mix(hair, 0xffd9a0, 0.13);

  const loose = new THREE.Group();
  let hoodCloth: THREE.BufferGeometry | null = null;

  if (headgear === "hood") {
    // Rings from the opening back to the tip: depth, half width, half height, height of the centre.
    const rings = [
      [0.15, 0.246, 0.275, 0.005], [0.12, 0.282, 0.305, 0.008], [0.03, 0.31, 0.326, 0.01], [-0.09, 0.308, 0.325, 0.015],
      [-0.2, 0.262, 0.285, 0.05], [-0.29, 0.185, 0.21, 0.12], [-0.37, 0.115, 0.13, 0.2], [-0.45, 0.06, 0.068, 0.25], [-0.53, 0.002, 0.002, 0.26],
    ] as const;
    const hoodPoint = (u: number, row: number, size: number, out: THREE.Vector3) => {
      const a = u * TAU;
      const c = Math.cos(a);
      const [z, rx, ry, cy] = rings[row];
      const near = Math.max(0, 1 - row / 4);
      out.set(
        Math.sin(a) * rx * size * (c < 0 ? 1 - 0.12 * c * c * near : 1),
        HEAD_Y + cy + c * ry * size + Math.max(0, c) ** 8 * 0.05 * near,
        // The top reaches over the forehead.
        z + near * (c > 0 ? c * c * 0.09 : c * 0.03),
      );
    };
    hoodCloth = grid(28, rings.length - 1, true, (u, v, out) => hoodPoint(u, Math.round(v * (rings.length - 1)), 1, out));
    s.add(head, grid(20, 3, true, (u, v, out) => hoodPoint(u, Math.round(v * 3), 0.965, out)), mix(dark, 0x000000, 0.45), {}, "cloth");
    const rim: Vec[] = [];
    for (let i = 0; i < 20; i++) {
      hoodPoint(i / 20, 0, 1, v3);
      rim.push([v3.x, v3.y, v3.z]);
    }
    s.add(head, strand(rim, [0.017], 30, 5, true), light);
    // Hair peeking out.
    const sweep = kit.rand() < 0.5 ? -1 : 1;
    lock([[sweep * 0.02, HEAD_Y + 0.25, 0.14], [sweep * 0.06, HEAD_Y + 0.2, 0.2], [sweep * 0.13, HEAD_Y + 0.13, 0.215], [sweep * 0.185, HEAD_Y + 0.06, 0.185]], 0.036);
    lock([[sweep * 0.0, HEAD_Y + 0.25, 0.14], [sweep * -0.03, HEAD_Y + 0.2, 0.205], [sweep * -0.07, HEAD_Y + 0.15, 0.225], [sweep * -0.13, HEAD_Y + 0.115, 0.215]], 0.032, sheen);
    lock([[sweep * 0.05, HEAD_Y + 0.25, 0.13], [sweep * 0.05, HEAD_Y + 0.19, 0.2], [sweep * 0.06, HEAD_Y + 0.14, 0.24], [sweep * 0.035, HEAD_Y + 0.1, 0.25]], 0.026);
    if (feminine) {
      for (const side of [-1, 1]) {
        lock([[side * 0.19, HEAD_Y + 0.13, 0.11], [side * 0.222, HEAD_Y, 0.13], [side * 0.2, HEAD_Y - 0.14, 0.155], [side * 0.14, HEAD_Y - 0.27, 0.2]], 0.036);
      }
    }
  } else {
    // The hood lies in folds around the neck, with its tip down the back.
    s.add(chest, strand([[-0.15, 0.655, 0.12], [-0.215, 0.66, -0.02], [-0.13, 0.675, -0.17], [0, 0.68, -0.215], [0.13, 0.675, -0.17], [0.215, 0.66, -0.02], [0.15, 0.655, 0.12]], [0.012, 0.05, 0.068, 0.075, 0.068, 0.05, 0.012], 14, 7), color);
    s.add(chest, strand([[-0.12, 0.62, -0.17], [0, 0.6, -0.25], [0.12, 0.62, -0.17]], [0.03, 0.075, 0.03], 8, 8), dark);
    s.add(chest, loft([[0.36, 0.004, 0.004, -0.335], [0.42, 0.045, 0.03, -0.315], [0.5, 0.1, 0.05, -0.285], [0.58, 0.14, 0.065, -0.24], [0.65, 0.13, 0.055, -0.2]], 12), color);

    if (headgear === "bandana") {
      s.add(head, cap(Math.PI * 0.3, Math.PI * 0.5, Math.PI * 0.7, 1.05), hair, {}, "cloth");
      s.add(head, cap(Math.PI * 0.335, Math.PI * 0.41, Math.PI * 0.53, 1.09), color, {}, "cloth");
      const edge: Vec[] = [];
      for (let i = 0; i < 20; i++) {
        const c = Math.cos((i / 20) * TAU);
        const phi = Math.PI * (c > 0 ? THREE.MathUtils.lerp(0.41, 0.335, c ** 1.5) : THREE.MathUtils.lerp(0.41, 0.53, -c));
        const n = Math.sin((i / 20) * TAU);
        skull(n * Math.sin(phi), Math.cos(phi), c * Math.sin(phi), v3, 1.09);
        edge.push([v3.x, v3.y + HEAD_Y, v3.z]);
      }
      s.add(head, strand(edge, [0.021], 24, 5, true), light);
      s.add(head, ball(8, 6), light, { p: [0, HEAD_Y - 0.02, -0.285], s: [0.05, 0.036, 0.034] });
      loose.position.set(0, HEAD_Y - 0.03, -0.295);
      for (const side of [-1, 1]) {
        s.add(loose, grid(2, 5, false, (u, v, out) => {
          const w = 1 - v;
          out.set((u - 0.5) * (0.03 + w * 0.06) + side * w * 0.09, -w * (side === 1 ? 0.24 : 0.19) + (w === 1 ? u * 0.05 : 0), -w * 0.05 - Math.sin(w * 6) * 0.015);
        }), side === 1 ? color : light, {}, "cloth");
        // Sideburns, or longer strands.
        const down = feminine ? 0.2 : 0.09;
        lock([[side * 0.225, HEAD_Y + 0.07, 0.07], [side * 0.243, HEAD_Y - 0.02, 0.08], [side * 0.228, HEAD_Y - down * 0.7, 0.09], [side * 0.2, HEAD_Y - down, 0.11]], 0.03);
      }
    } else {
      s.add(head, cap(Math.PI * 0.27, Math.PI * 0.47, Math.PI * 0.7, 1.075), hair, {}, "cloth");
      // Fringe, falling to one side.
      const sweep = kit.rand() < 0.5 ? -1 : 1;
      for (let i = 0; i < 6; i++) {
        const x = sweep * (-0.14 + i * 0.05);
        const drop = 0.1 + ((i * 7) % 3) * 0.018;
        lock([[x * 0.5, HEAD_Y + 0.285, 0.03], [x * 0.9, HEAD_Y + 0.25, 0.165], [x + sweep * 0.035, HEAD_Y + 0.17, 0.228 - Math.abs(x) * 0.25], [x + sweep * 0.075, HEAD_Y + drop, 0.245 - Math.abs(x) * 0.5]], 0.044, i % 2 ? sheen : hair);
      }
      for (const side of [-1, 1]) {
        lock([[side * 0.2, HEAD_Y + 0.15, 0.09], [side * 0.245, HEAD_Y + 0.05, 0.085], [side * 0.245, HEAD_Y - 0.04, 0.08], [side * 0.215, HEAD_Y - (feminine ? 0.2 : 0.1), 0.1]], 0.036);
      }
      if (feminine) {
        // A high ponytail.
        loose.position.set(0, HEAD_Y + 0.17, -0.24);
        s.add(head, new THREE.TorusGeometry(0.042, 0.019, 6, 12), light, { p: [0, HEAD_Y + 0.17, -0.235], r: [0.55, 0, 0] });
        s.add(loose, strand([[0, 0, 0.03], [0, 0.05, -0.08], [0, -0.05, -0.2], [0, -0.22, -0.2], [0.02, -0.4, -0.14]], [0.035, 0.07, 0.085, 0.07, 0], 12, 9), hair);
        s.add(loose, strand([[0.02, 0, 0.02], [0.05, 0.03, -0.09], [0.07, -0.08, -0.18], [0.08, -0.3, -0.19]], [0.02, 0.04, 0.045, 0], 8, 6), sheen);
        s.add(loose, strand([[-0.02, 0, 0.02], [-0.05, 0.03, -0.09], [-0.07, -0.1, -0.19], [-0.07, -0.33, -0.15]], [0.02, 0.04, 0.045, 0], 8, 6), sheen);
      } else {
        // Short and unruly: tufts all over the crown and neck.
        for (let i = 0; i < 13; i++) {
          const low = i < 7;
          const a = (low ? 1.3 + i * 0.63 : 0.9 + (i - 7) * 0.9) + kit.rand() * 0.25;
          const root = low ? 1.0 : 0.3;
          const long = 0.62 + kit.rand() * 0.25;
          const out = 1.24 + kit.rand() * 0.16;
          // Combed away from the crown, with the tip standing out from the head.
          const along = [[0, 0.98], [0.35, 1.1], [0.72, 1.15], [1, out]].map(([t, size]): Vec => {
            const phi = root + t * long;
            const turn = a + t * 0.25;
            skull(Math.sin(turn) * Math.sin(phi), Math.cos(phi), Math.cos(turn) * Math.sin(phi), v3, size);
            return [v3.x, v3.y + HEAD_Y, v3.z];
          });
          lock(along, 0.062, i % 3 ? hair : sheen);
        }
      }
    }
  }
  head.add(loose);

  // ---- Cloak, with the stolen page pinned to it ----------------------------------------------
  const cloak = grid(16, 9, false, (u, v, out) => {
    const x = u * 2 - 1;
    const down = 1 - v;
    const torn = [0, 0.09, 0.02, 0.12, 0.04][Math.round(u * 16) % 5] * (down === 1 ? 1 : down > 0.85 ? 0.25 : 0);
    // Seen from behind, left to right is towards -x.
    cloakPoint(-x, down * (1 - torn), out);
  });
  const PAGE_TOP = 0.2;
  const PAGE_LONG = 0.6;
  /** Lays a flat sheet of 2 by 2 on the cloak. */
  const pin = (geometry: THREE.BufferGeometry, width: number, extra: number, lift: number) => {
    const position = geometry.attributes.position;
    geometry.computeBoundingBox();
    const { max } = geometry.boundingBox!;
    for (let i = 0; i < position.count; i++) {
      const [x, y] = [position.getX(i) / max.x, position.getY(i) / max.y];
      cloakPoint(-x * width, PAGE_TOP - extra + ((1 - y) / 2) * (PAGE_LONG + extra * 2), v3);
      position.setXYZ(i, v3.x, v3.y, v3.z - lift);
    }
    geometry.computeVertexNormals();
  };
  const page = kit.page(0.46, 0.6);
  pin(page.geometry, 0.5, 0, 0.034);
  chest.add(page);
  const backing = new THREE.PlaneGeometry(1, 1, 6, 8);
  const bp = backing.attributes.position;
  for (let i = 0; i < bp.count; i++) {
    if (Math.abs(bp.getX(i)) > 0.49 || Math.abs(bp.getY(i)) > 0.49) {
      const k = 1 - (i % 3) * 0.018;
      bp.setXYZ(i, bp.getX(i) * k, bp.getY(i) * k, 0);
    }
  }
  pin(backing, 0.61, 0.045, 0.024);

  // Pinned up by two dabs of sealing wax.
  const pins = grid(16, 1, false, (u, v, out) => {
    const i = Math.min(15, Math.round(u * 16));
    const a = ((i % 8) / 7) * TAU;
    cloakPoint(i < 8 ? -0.42 : 0.42, PAGE_TOP + 0.045, out);
    out.set(out.x + Math.cos(a) * 0.03 * v, out.y + Math.sin(a) * 0.03 * v, out.z - 0.05 + v * 0.02);
  });

  const cape = mix(color, dark, 0.45);
  const { cloth } = s.finish();
  /** Soft parts get a mesh of their own, in one colour. */
  const soft = (parent: THREE.Object3D, geometry: THREE.BufferGeometry, tone: THREE.ColorRepresentation, edge?: THREE.Color) => {
    const count = geometry.attributes.position.count;
    const [base, end] = [new THREE.Color(tone), edge ?? new THREE.Color(tone)];
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) base.clone().lerp(end, 1 - i / count).toArray(colors, i * 3);
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    kit.add(parent, geometry, cloth);
    return clothOf(geometry);
  };
  const sheets = [soft(chest, cloak, cape, mix(cape, dark, 0.7)), soft(chest, backing, PAPER), soft(chest, pins, 0xb3262e), clothOf(page.geometry)];
  const hood = hoodCloth ? soft(head, hoodCloth, color) : null;

  return ({ time, stride, step, hurt }: Pose) => {
    const bounce = Math.sin(stride * 2) * step;
    const lift = 0.03 + step * 0.42 + bounce * 0.05 + hurt * 0.16 + Math.sin(time * 2.1) * 0.015;
    for (const sheet of sheets) blowCloak(sheet, time, lift);
    sash.rotation.x = -0.05 - step * 0.35 + bounce * 0.2 + Math.sin(time * 2.6) * 0.05;
    sash.rotation.z = Math.sin(time * 1.9) * 0.05 + Math.sin(stride) * step * 0.18;
    loose.rotation.x = 0.05 + step * 0.35 + bounce * 0.15 + hurt * 0.3 + Math.sin(time * 2.4) * 0.05;
    loose.rotation.z = Math.sin(time * 1.7) * 0.05 + Math.sin(stride) * step * 0.2;
    if (hood) {
      const { position, rest } = hood;
      const side = Math.sin(time * 2.2) * 0.02 + Math.sin(stride) * step * 0.05;
      const up = bounce * 0.05 + hurt * 0.06 + Math.sin(time * 2.7) * 0.012;
      for (let i = 0; i < position.count; i++) {
        const z = rest[i * 3 + 2];
        const loosen = Math.max(0, -z - 0.18) / 0.35;
        position.setXYZ(i, rest[i * 3] + side * loosen * loosen, rest[i * 3 + 1] + up * loosen * loosen, z);
      }
      position.needsUpdate = true;
    }
  };
};
