import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { HAIR, SKIN, type HeroBuilder } from "./kit";
import { SIZE, type Limb } from "./rig";

type Vec = readonly [number, number, number];
type Flat = readonly [number, number];

const TAU = Math.PI * 2;
const UP = new THREE.Vector3(0, 1, 0);
const FRONT = new THREE.Vector3(0, 0, 1);
const smooth = (from: number, to: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * A closed sleeve of rings. The callback places the point at row 0..1 and angle 0..2π, where the
 * angle runs from +x to -z and the rows run upwards for the outside to face out.
 */
function rings(rows: number, segs: number, at: (t: number, a: number, out: THREE.Vector3) => void, caps = false) {
  const position: number[] = [];
  const index: number[] = [];
  const p = new THREE.Vector3();
  const middle = new THREE.Vector3();
  for (let i = 0; i <= rows; i++) {
    for (let j = 0; j < segs; j++) {
      at(i / rows, (j / segs) * TAU, p);
      position.push(p.x, p.y, p.z);
      if (i === rows) continue;
      const a = i * segs + j;
      const b = i * segs + ((j + 1) % segs);
      index.push(a, b, a + segs, b, b + segs, a + segs);
    }
  }
  if (caps) {
    for (const row of [0, rows]) {
      middle.set(0, 0, 0);
      for (let j = 0; j < segs; j++) middle.add(p.fromArray(position, (row * segs + j) * 3));
      middle.divideScalar(segs);
      const c = position.length / 3;
      position.push(middle.x, middle.y, middle.z);
      for (let j = 0; j < segs; j++) {
        const a = row * segs + j;
        const b = row * segs + ((j + 1) % segs);
        if (row) index.push(c, a, b);
        else index.push(c, b, a);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** Turns a [radius, height] outline, bottom first, around the y axis. */
function turned(outline: readonly Flat[], rows: number, segs: number, depth = 1, caps = false) {
  const points = new THREE.SplineCurve(outline.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(rows);
  return rings(rows, segs, (t, a, out) => {
    const p = points[Math.round(t * rows)];
    out.set(Math.cos(a) * p.x, p.y, -Math.sin(a) * p.x * depth);
  }, caps);
}

/** A tapering limb of any shape along a curve: locks, beards, hats. */
function loft(path: readonly Vec[], rows: number, segs: number, size: (t: number, a: number) => Flat) {
  const curve = new THREE.CatmullRomCurve3(path.map((p) => new THREE.Vector3(...p)));
  const [c, tangent, side, normal] = [0, 1, 2, 3].map(() => new THREE.Vector3());
  return rings(rows, segs, (t, a, out) => {
    curve.getPoint(t, c);
    curve.getTangent(t, tangent);
    side.set(1, 0, 0).addScaledVector(tangent, -tangent.x).normalize();
    normal.crossVectors(tangent, side);
    const [rx, rz] = size(t, a);
    out.copy(c).addScaledVector(side, Math.cos(a) * rx).addScaledVector(normal, Math.sin(a) * rz);
  }, true);
}

const taper = (t: number, start = 0.25) => Math.sqrt(Math.max(0, Math.min(1, t / start))) * Math.pow(Math.max(0, 1 - t), 0.65);

function starPoints(r: number): Flat[] {
  return Array.from({ length: 10 }, (_, i) => {
    const a = Math.PI / 2 + (i / 10) * TAU;
    const d = i % 2 ? r * 0.45 : r;
    return [Math.cos(a) * d, Math.sin(a) * d] as const;
  });
}

/** A star with a raised middle, facing +z. */
function star(r: number) {
  const rim = starPoints(r);
  const position: number[] = [];
  rim.forEach(([x, y], i) => {
    const [nx, ny] = rim[(i + 1) % 10];
    position.push(0, 0, 0.018, x, y, -0.004, nx, ny, -0.004);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  g.computeVertexNormals();
  return g;
}

function moon(r: number) {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, r, 0.6, TAU - 0.6, false);
  shape.quadraticCurveTo(-r * 0.35, 0, Math.cos(0.6) * r, Math.sin(0.6) * r);
  return new THREE.ExtrudeGeometry(shape, { depth: 0.014, bevelEnabled: false, curveSegments: 7 });
}

/** Collects parts, so that everything on one joint in one material becomes a single mesh. */
class Parts {
  private readonly groups = new Map<THREE.Object3D, Map<THREE.Material, THREE.BufferGeometry[]>>();

  add(parent: THREE.Object3D, material: THREE.Material, g: THREE.BufferGeometry, at: Vec = [0, 0, 0], turn: Vec = [0, 0, 0], scale: Vec = [1, 1, 1]) {
    g.applyMatrix4(new THREE.Matrix4().compose(
      new THREE.Vector3(...at), new THREE.Quaternion().setFromEuler(new THREE.Euler(...turn)), new THREE.Vector3(...scale),
    ));
    g.deleteAttribute("uv");
    if (!g.index) g.setIndex(Array.from({ length: g.attributes.position.count }, (_, i) => i));
    let byMaterial = this.groups.get(parent);
    if (!byMaterial) this.groups.set(parent, (byMaterial = new Map<THREE.Material, THREE.BufferGeometry[]>()));
    const list = byMaterial.get(material);
    if (list) list.push(g);
    else byMaterial.set(material, [g]);
  }

  /** Lays something that faces +z on a surface. */
  lay(parent: THREE.Object3D, material: THREE.Material, g: THREE.BufferGeometry, at: Vec, facing: Vec, roll = 0) {
    g.rotateZ(roll);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(FRONT, new THREE.Vector3(...facing).normalize()));
    this.add(parent, material, g, at);
  }

  /** A rounded stick between two points. */
  stick(parent: THREE.Object3D, material: THREE.Material, from: Vec, to: Vec, r: number, segs = 8) {
    const [a, b] = [new THREE.Vector3(...from), new THREE.Vector3(...to)];
    const way = b.clone().sub(a);
    const g = new THREE.CapsuleGeometry(r, way.length(), 3, segs);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, way.normalize()));
    const c = a.add(b).multiplyScalar(0.5);
    this.add(parent, material, g, [c.x, c.y, c.z]);
  }

  build(add: (parent: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material) => void) {
    for (const [parent, byMaterial] of this.groups) {
      for (const [material, list] of byMaterial) {
        add(parent, mergeGeometries(list), material);
        for (const g of list) g.dispose();
      }
    }
  }
}

/** Lets the loose end of a mesh drift: each point moves by its own weight. */
function flexible(g: THREE.BufferGeometry, weight: (x: number, y: number, z: number) => number) {
  const attribute = g.attributes.position as THREE.BufferAttribute;
  const now = attribute.array;
  const rest = Float32Array.from(now);
  const weights = new Float32Array(attribute.count);
  for (let i = 0; i < weights.length; i++) weights[i] = weight(rest[i * 3], rest[i * 3 + 1], rest[i * 3 + 2]);
  return (dx: number, dy: number, dz: number) => {
    for (let i = 0; i < weights.length; i++) {
      now[i * 3] = rest[i * 3] + dx * weights[i];
      now[i * 3 + 1] = rest[i * 3 + 1] + dy * weights[i];
      now[i * 3 + 2] = rest[i * 3 + 2] + dz * weights[i];
    }
    attribute.needsUpdate = true;
  };
}

const HEM = 0.55;
const COLS = 34;
const ROWS = 7;
const skirtX = (d: number) => mix(0.232, 0.375, Math.pow(d / HEM, 0.8));
const skirtZ = (d: number) => mix(0.18, 0.335, Math.pow(d / HEM, 0.8));

/**
 * The lower half of the robe, split at the front. Its points follow the legs like a second skin:
 * the front follows whichever leg goes forward, the back whichever goes back, so nothing pokes out.
 */
function buildSkirt(ornaments: boolean) {
  const base: number[] = [];
  const normal: number[] = [];
  const angles: number[] = [];
  const surface = (a: number, d: number, lift: number, out: THREE.Vector3) => {
    const fold = 1 + Math.cos(a * 9) * 0.045 * smooth(0.08, HEM, d);
    return out.set(Math.sin(a) * (skirtX(d) * fold + lift), 0.06 - d * 1.1, Math.cos(a) * (skirtZ(d) * fold + lift));
  };
  const [p, u, v] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const point = (a: number, d: number, lift = 0) => {
    surface(a, d, lift, p);
    base.push(p.x, p.y, p.z);
    surface(a + 0.02, d, lift, u).sub(p);
    surface(a, d + 0.01, lift, v).sub(p);
    v.cross(u).normalize();
    normal.push(v.x, v.y, v.z);
    angles.push(a);
    return angles.length - 1;
  };
  const gap = (d: number) => 0.03 + 0.3 * smooth(0.05, HEM, d);
  const cloth: number[] = [];
  const trim: number[] = [];
  for (let i = 0; i <= ROWS; i++) {
    // The last row of cells is the hem band, the first and last columns edge the split.
    const d = i === ROWS ? HEM : (i / (ROWS - 1)) * (HEM - 0.05);
    for (let j = 0; j <= COLS; j++) {
      const edge = gap(d);
      const band = 0.035 / skirtZ(d);
      const inner = edge + band;
      const a = j === 0 ? edge : j === COLS ? TAU - edge : inner + ((j - 1) / (COLS - 2)) * (TAU - 2 * inner);
      const k = point(a, d);
      if (i === ROWS || j === COLS) continue;
      const list = i === ROWS - 1 || j === 0 || j === COLS - 1 ? trim : cloth;
      const below = k + COLS + 1;
      list.push(k, below, k + 1, k + 1, below, below + 1);
    }
  }
  if (ornaments) {
    for (let n = 0; n < 9; n++) {
      const a = 0.72 + n * 0.605;
      const d = n % 2 ? 0.41 : 0.33;
      const c = point(a, d, 0.024);
      const rim = starPoints(n % 2 ? 0.034 : 0.046).map(([x, y]) => point(a + x / skirtX(d), d - y, 0.009));
      rim.forEach((k, i) => trim.push(c, k, rim[(i + 1) % 10]));
    }
  }
  const rest = Float32Array.from(base);
  const restNormal = Float32Array.from(normal);
  const position = new THREE.Float32BufferAttribute(base, 3);
  const normals = new THREE.Float32BufferAttribute(normal, 3);
  const [clothMesh, trimMesh] = [cloth, trim].map((index) => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", position);
    g.setAttribute("normal", normals);
    g.setIndex(index);
    return g;
  });
  const count = angles.length;
  // Per point: how much it belongs to the left leg, to the front, and how freely it hangs.
  const left = new Float32Array(count);
  const front = new Float32Array(count);
  const loose = new Float32Array(count);
  const low = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const [x, y, z] = [rest[i * 3], rest[i * 3 + 1], rest[i * 3 + 2]];
    left[i] = z > 0 ? (x > 0 ? 1 : 0) : smooth(-0.11, 0.11, x);
    if (z > 0 && Math.abs(x) > 0) left[i] = mix(left[i], smooth(-0.11, 0.11, x), 1 - smooth(0, 0.1, z));
    front[i] = smooth(0.1, 0.9, (Math.cos(angles[i]) + 1) / 2);
    loose[i] = smooth(0, 0.16, -y + 0.03);
    low[i] = smooth(0.27, 0.47, -y);
  }
  const now = position.array;
  const nowNormal = normals.array;
  const move = (leftLeg: Limb, rightLeg: Limb, time: number, step: number) => {
    // Positive is forward. Upper and lower angle of each leg.
    const lu = -leftLeg.top.rotation.x;
    const ll = lu - leftLeg.mid.rotation.x;
    const ru = -rightLeg.top.rotation.x;
    const rl = ru - rightLeg.mid.rotation.x;
    const lfu = lu > 0 ? lu : lu * 0.3;
    const rfu = ru > 0 ? ru : ru * 0.3;
    const lbu = lu < 0 ? lu : lu * 0.3;
    const rbu = ru < 0 ? ru : ru * 0.3;
    const lfl = Math.max(lfu * 0.75, ll);
    const rfl = Math.max(rfu * 0.75, rl);
    const lbl = Math.min(lbu, ll);
    const rbl = Math.min(rbu, rl);
    for (let i = 0; i < count; i++) {
      const [x, y, z] = [i * 3, i * 3 + 1, i * 3 + 2];
      const [l, f, w] = [left[i], front[i], loose[i]];
      const ripple = Math.sin(time * (2 + step * 7) + angles[i] * 3) * (0.02 + step * 0.05) * w;
      const upper = (mix(mix(rbu, rfu, f), mix(lbu, lfu, f), l)) * w;
      const lower = (mix(mix(rbl, rfl, f), mix(lbl, lfl, f), l)) * w + ripple;
      const [cu, su, cl, sl] = [Math.cos(upper), Math.sin(upper), Math.cos(lower), Math.sin(lower)];
      const [py, pz, t] = [rest[y], rest[z], low[i]];
      now[y] = mix(py * cu + pz * su, -SIZE.thigh * cu + (py + SIZE.thigh) * cl + pz * sl, t);
      now[z] = mix(pz * cu - py * su, SIZE.thigh * su + pz * cl - (py + SIZE.thigh) * sl, t);
      now[x] = rest[x];
      const [c, s] = [mix(cu, cl, t), mix(su, sl, t)];
      nowNormal[y] = restNormal[y] * c + restNormal[z] * s;
      nowNormal[z] = restNormal[z] * c - restNormal[y] * s;
    }
    position.needsUpdate = true;
    normals.needsUpdate = true;
  };
  return { clothMesh, trimMesh, move };
}

const R = SIZE.headR;
const TALL = 1.07;
const jaw = (ny: number, slim: number) => 1 - slim * Math.pow(Math.max(0, -ny), 1.7);

export const buildWizard: HeroBuilder = (rig, kit) => {
  const { head, chest, hips } = rig;
  const femme = kit.rand() < 0.45;
  const headgear = kit.pick(["hat", "hat", "hood", "hat", "hat", "circlet", "hat", "hat"] as const);
  const beard = femme ? "none" : kit.pick(["long", "long", "long", "forked", "short", "none"] as const);
  const old = beard === "long" || beard === "forked" ? kit.rand() < 0.75 : kit.rand() < 0.12;
  const hairStyle = femme ? kit.pick(["long", "long", "bob"] as const) : old ? "long" : kit.pick(["short", "short", "long"] as const);
  const glasses = kit.rand() < 0.28;
  const rope = kit.rand() < 0.5;
  const starry = kit.rand() < 0.7;
  const slim = femme ? 0.42 : old ? 0.34 : 0.28;

  const tone = new THREE.Color(kit.pick(SKIN));
  const skin = kit.mat(tone, { roughness: 0.7 });
  const lipTone = kit.mat(tone.clone().lerp(new THREE.Color(femme ? 0xb03048 : 0x7a2f2a), femme ? 0.6 : 0.5));
  const hair = kit.mat(old ? kit.pick([0xf2efe8, 0xdedbd6, 0xc4c2c4]) : kit.pick(HAIR), { side: THREE.DoubleSide });
  const robe = kit.mat(kit.color, { side: THREE.DoubleSide });
  const dark = kit.mat(kit.color.clone().lerp(new THREE.Color(0x120c22), 0.5), { side: THREE.DoubleSide });
  const trim = kit.mat(kit.pick([0xf0c659, 0xf0c659, 0xe4e6ee, 0xf6ead0]), { roughness: 0.45, metalness: 0.15, side: THREE.DoubleSide });
  const leather = kit.mat(0x6e4326);
  const boot = kit.mat(0x4a2f22);
  const trousers = kit.mat(0x3b3448);
  const cream = kit.mat(0xf3e4bf, { side: THREE.DoubleSide });
  const white = kit.mat(0xffffff, { roughness: 0.3 });
  const ink = kit.mat(0x1c1622, { roughness: 0.35 });
  const iris = kit.mat(kit.pick([0x3d86c6, 0x4b9a55, 0x8a5a2c, 0x8b57c2]), { roughness: 0.3 });
  const parts = new Parts();

  // ---- Head ----
  const skull = (segs: number, rows: number, size: (x: number, y: number, z: number) => number, hidden: (x: number, y: number, z: number) => boolean = () => false) => {
    const g = new THREE.SphereGeometry(1, segs, rows);
    const p = g.attributes.position;
    const sunk: boolean[] = [];
    for (let i = 0; i < p.count; i++) {
      const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
      const k = size(x, y, z) * R;
      const s = jaw(y, slim) * k;
      sunk.push(k < R * 0.95 || hidden(x, y, z));
      p.setXYZ(i, x * s * 0.97, y * TALL * k + SIZE.headY, z * s);
    }
    // Leave out what nobody can see.
    const index = Array.from(g.index?.array ?? []);
    const kept: number[] = [];
    for (let i = 0; i < index.length; i += 3) {
      const [a, b, c] = [index[i], index[i + 1], index[i + 2]];
      if (!(sunk[a] && sunk[b] && sunk[c])) kept.push(a, b, c);
    }
    g.setIndex(kept);
    g.computeVertexNormals();
    return g;
  };
  /** Depth of the face at a point, to put features on. */
  const face = (x: number, y: number) => {
    const ny = (y - SIZE.headY) / (R * TALL);
    const s = jaw(ny, slim) * R;
    return Math.sqrt(Math.max(0, 1 - ny * ny - (x / (s * 0.97)) ** 2)) * s;
  };
  const covered = headgear === "hat" || headgear === "hood";
  /** Hair as a second skull. Where there is none it dips under the skin, which leaves a soft hairline. */
  const hairAt = (x: number, y: number, z: number) => {
    const above = smooth(0.5, 0.66, y + Math.abs(x) * 0.12);
    const behind = smooth(-0.18, 0.02, -z + 0.12 + y * 0.12) * smooth(-0.8, -0.55, y);
    const fluff = covered ? 1.055 : 1.1 + Math.cos(Math.atan2(x, z) * 9) * 0.012;
    return mix(0.93, fluff, Math.max(above, behind));
  };
  parts.add(head, skin, skull(20, 14, () => 1, (x, y, z) => hairAt(x, y, z) > 1.03));
  parts.add(head, skin, turned([[0.1, -0.12], [0.082, -0.03], [0.085, 0.1]], 4, 12));
  const eyeY = 0.275;
  for (const s of [-1, 1]) {
    // Ears, with a darker hollow.
    parts.add(head, skin, new THREE.SphereGeometry(1, 8, 6), [s * R * 0.98, 0.25, -0.01], [0, s * -0.35, s * -0.15], [0.032, 0.066, 0.048]);
    const x = s * 0.098;
    const z = face(x, eyeY) - 0.014;
    const size: Vec = [0.056, femme ? 0.066 : 0.058, 0.036];
    const yaw = s * 0.32;
    parts.add(head, white, new THREE.SphereGeometry(1, 9, 6), [x, eyeY, z], [0, yaw, 0], size);
    parts.add(head, iris, new THREE.SphereGeometry(1, 9, 5), [x - s * 0.006, eyeY - 0.004, z + 0.024], [0, yaw * 0.6, 0], [0.032, 0.036, 0.016]);
    parts.add(head, ink, new THREE.SphereGeometry(1, 8, 4), [x - s * 0.007, eyeY - 0.004, z + 0.032], [0, yaw * 0.6, 0], [0.018, 0.021, 0.012]);
    parts.add(head, white, new THREE.SphereGeometry(0.0075, 4, 3), [x + 0.008, eyeY + 0.012, z + 0.043]);
    // The upper lid slopes down to the nose: determined.
    parts.add(head, femme ? ink : skin, new THREE.SphereGeometry(1, 10, 3, 0, TAU, 0, 1.12), [x, eyeY + 0.002, z], [0.12, yaw, s * 0.24], [0.061, size[1] * 1.08, 0.041]);
    if (femme) parts.add(head, skin, new THREE.SphereGeometry(1, 10, 3, 0, TAU, 0, 1.0), [x, eyeY + 0.005, z], [0.1, yaw, s * 0.24], [0.064, size[1] * 1.12, 0.046]);
    const bushy = old ? 1.5 : femme ? 0.7 : 1.1;
    const brow = (bx: number, by: number): Vec => [s * bx, by, face(s * bx, by) + 0.008];
    parts.add(head, hair, loft([brow(0.03, 0.336), brow(0.09, 0.362), brow(0.158, 0.36)], 5, 5, (t) => {
      const r = taper(t, 0.15) * bushy;
      return [0.012 * r + 0.002, 0.018 * r + 0.002];
    }));
  }
  const big = old ? 1.3 : femme ? 0.72 : 1;
  const noseY = 0.212;
  parts.add(head, skin, loft([[0, 0.3, face(0, 0.3) - 0.012], [0, 0.25, face(0, 0.25) + 0.014 * big], [0, noseY, face(0, noseY) + 0.03 * big]], 5, 8,
    (t) => [mix(0.014, 0.024, t) * big, mix(0.014, 0.024, t) * big]));
  parts.add(head, skin, new THREE.SphereGeometry(1, 9, 7), [0, noseY, face(0, noseY) + 0.03 * big], [0, 0, 0], [0.034 * big, 0.029 * big, 0.034 * big]);
  for (const s of [-1, 1]) parts.add(head, skin, new THREE.SphereGeometry(0.018 * big, 6, 4), [s * 0.026 * big, noseY - 0.006, face(0, noseY) + 0.012]);

  const mouthY = 0.128;
  const lip = (x: number, dy: number): Vec => [x, mouthY + dy, face(x, mouthY + dy) + 0.003];
  parts.add(head, lipTone, loft([lip(-0.058, 0.004), lip(-0.02, -0.004), lip(0.024, -0.002), lip(0.066, 0.014)], 6, 4, (t) => {
    const r = 0.4 + Math.sin(t * Math.PI) * 0.6;
    return [(femme ? 0.016 : 0.01) * r, (femme ? 0.012 : 0.008) * r];
  }));
  if (glasses) {
    for (const s of [-1, 1]) {
      parts.add(head, trim, new THREE.TorusGeometry(0.075, 0.007, 4, 16), [s * 0.094, eyeY - 0.004, face(s * 0.094, eyeY) + 0.034], [0, s * 0.2, 0]);
      parts.stick(head, trim, [s * 0.168, eyeY + 0.01, face(0.168, eyeY) + 0.03], [s * 0.262, eyeY + 0.012, 0], 0.006, 5);
    }
    parts.stick(head, trim, [-0.02, eyeY + 0.004, face(0, eyeY) + 0.036], [0.02, eyeY + 0.004, face(0, eyeY) + 0.036], 0.007, 5);
  }

  // ---- Hair and beard ----
  const loosely: ((dx: number, dy: number, dz: number) => void)[] = [];
  const hang = (g: THREE.BufferGeometry, from: number, length: number) => {
    kit.add(head, g, hair);
    loosely.push(flexible(g, (_x, y) => smooth(0, 1, (from - y) / length)));
  };
  const strands = (a: number, n: number, depth: number) => 1 + Math.cos(a * n) * depth;
  parts.add(head, hair, skull(24, 14, (x, y, z) => hairAt(x, y, z), (_x, y) => headgear === "hat" && y > 0.82));
  if (hairStyle === "short") {
    for (const s of [-1, 1]) {
      parts.add(head, hair, loft([[s * 0.245, 0.37, 0.09], [s * 0.268, 0.29, 0.06], [s * 0.255, 0.18, 0.05]], 6, 7, (t) => [0.022 * taper(t), 0.045 * taper(t)]));
    }
    if (headgear !== "hood") {
      for (const x of [-0.13, -0.045, 0.045, 0.13]) {
        parts.add(head, hair, loft([[x, 0.2, -0.24], [x, 0.09, -0.225], [x * 0.9, 0.0, -0.19]], 5, 6, (t) => [0.06 * taper(t, 0.4), 0.045 * taper(t, 0.4)]));
      }
    }
    if (!covered) {
      for (const [i, x] of [-0.15, -0.05, 0.06, 0.15].entries()) {
        const y = 0.45;
        parts.add(head, hair, loft([[x * 0.8, 0.5, 0.15], [x, y, face(x, y) + 0.03], [x + 0.035, 0.375 + (i % 2) * 0.02, face(x + 0.035, 0.38) + 0.018]], 6, 7,
          (t) => [0.05 * taper(t), 0.028 * taper(t)]));
      }
    }
  } else {
    const long = hairStyle === "long";
    if (headgear !== "hood") {
      hang(loft([[0, 0.42, -0.12], [0, 0.22, -0.2], [0, 0.02, -0.19], [0, long ? -0.12 : -0.02, -0.21]], 6, 15, (t, a) => {
        const r = Math.sqrt(Math.min(1, t / 0.2)) * (1 - 0.5 * smooth(0.45, 1, t)) * strands(a, 6, 0.05);
        return [0.265 * r, 0.12 * r];
      }), 0.25, 0.4);
      // Pointed locks break up the outline from behind.
      for (const [x, drop] of [[-0.19, 0.03], [-0.075, -0.03], [0.06, 0], [0.185, 0.02]] as const) {
        const low = (long ? -0.17 : -0.07) + drop;
        hang(loft([[x * 0.7, 0.36, -0.2], [x * 1.05, 0.2, -0.27], [x * 1.1, 0.04, -0.265], [x * 0.85, low, -0.235]], 5, 5,
          (t) => [0.085 * taper(t, 0.4), 0.06 * taper(t, 0.4)]), 0.25, 0.4);
      }
    }
    // Locks in front of the shoulders.
    const end = long ? (old ? -0.2 : -0.3) : 0;
    for (const s of [-1, 1]) {
      hang(loft([[s * 0.2, 0.42, 0.13], [s * 0.262, 0.27, 0.11], [s * 0.235, 0.05, 0.13], [s * 0.18, end * 0.5, 0.215], [s * 0.165, end, 0.235]], 8, 6, (t, a) => {
        const r = Math.sqrt(Math.min(1, t / 0.15 + 0.1)) * Math.pow(1 - t, 0.5) * strands(a + t * 5, 3, 0.14);
        return [0.052 * r, 0.062 * r];
      }), 0.2, 0.45);
    }
    if (headgear !== "hood") {
      // A parted fringe.
      for (const s of [-1, 1]) {
        parts.add(head, hair, loft([[s * 0.015, 0.5, 0.17], [s * 0.07, 0.455, face(s * 0.07, 0.455) + 0.016], [s * 0.165, 0.4, face(s * 0.165, 0.4) + 0.018], [s * 0.235, 0.31, 0.12]], 9, 8,
          (t) => [0.05 * taper(t) + 0.002, 0.024 * taper(t) + 0.002]));
      }
    }
  }
  if (beard !== "none") {
    const full = beard === "short" ? 1.07 : 1.1;
    parts.add(head, hair, skull(24, 14, (x, y, z) => {
      const cheek = smooth(-0.3, -0.42, y - Math.abs(x) * 0.4) * smooth(-0.15, 0.05, z);
      const mouth = smooth(1.15, 0.8, (x / 0.32) ** 2 + ((y + 0.5) / 0.14) ** 2);
      return mix(0.93, full, cheek * (1 - mouth));
    }));
    for (const s of [-1, 1]) {
      const droop = beard === "short" ? 0.115 : 0.06;
      parts.add(head, hair, loft([[0, 0.176, face(0, 0.176) + 0.012], [s * 0.05, 0.168, face(0.05, 0.168) + 0.024], [s * 0.1, 0.135, face(0.1, 0.135) + 0.024], [s * 0.128, droop, face(0.128, 0.09) + 0.03]], 6, 6, (t) => {
        const r = Math.min(1, 0.55 + t * 2) * Math.pow(1 - t, 0.55) * (old ? 1.2 : 0.95);
        return [0.026 * r, 0.022 * r];
      }));
    }
    const mane = (x: number, end: number, width: number) => hang(loft(
      [[x * 0.3, 0.1, 0.15], [x * 0.5, 0.01, 0.215], [x * 0.9, end * 0.45, 0.255], [x * 1.1, end * 0.8, 0.27], [x + 0.03, end, 0.3]], 8, width > 0.12 ? 16 : 10, (t, a) => {
        const r = Math.sqrt(Math.min(1, t / 0.12 + 0.2)) * Math.pow(1 - t, 0.55) * strands(a + Math.sin(t * 5) * 0.25, 5, 0.085);
        return [width * r, 0.085 * r];
      }), 0.06, 0.45);
    if (beard === "long") mane(0, -0.5, 0.17);
    if (beard === "forked") {
      mane(-0.09, -0.36, 0.105);
      mane(0.09, -0.36, 0.105);
      for (const s of [-1, 1]) parts.add(head, trim, new THREE.TorusGeometry(0.05, 0.014, 4, 10), [s * 0.093, -0.23, 0.262], [Math.PI / 2 - 0.1, 0, 0]);
    }
    if (beard === "short") mane(0, -0.1, 0.1);
  }

  // ---- Headgear ----
  let tip: ((dx: number, dy: number, dz: number) => void) | null = null;
  if (headgear === "hat") {
    const hat = new THREE.Group();
    hat.position.set(0, 0.41, -0.01);
    hat.rotation.set(-0.16, 0, kit.rand() * 0.12 - 0.06);
    head.add(hat);
    const lean = kit.pick([-1, 1]) * (0.07 + kit.rand() * 0.09);
    const cone = (t: number) => mix(0.285, 0.02, Math.pow(t, 0.82));
    const path: Vec[] = [[0, -0.02, 0], [0, 0.15, -0.005], [lean * 0.25, 0.33, -0.05], [lean * 0.8, 0.46, -0.17], [lean * 1.6, 0.45, -0.33], [lean * 2.1, 0.34, -0.43]];
    const crown = (t: number, a: number): Flat => {
      // Creases where the cloth gives way.
      const r = cone(t) * (1 + 0.07 * Math.sin(t * 24) * smooth(0.22, 0.4, t) + 0.025 * Math.cos(a * 3 + t * 9) * smooth(0.1, 0.4, t));
      return [r, r];
    };
    const top = loft(path, 18, 13, crown);
    kit.add(hat, top, robe);
    const drift = (x: number, y: number, z: number) => smooth(0.25, 0.75, Math.hypot(x, y, z));
    const drifts = [flexible(top, drift)];
    const bobble = new THREE.SphereGeometry(0.034, 7, 5).translate(...path[5]);
    kit.add(hat, bobble, trim);
    drifts.push(flexible(bobble, drift));
    tip = (dx, dy, dz) => { for (const d of drifts) d(dx, dy, dz); };

    // The brim: thin, wavy, and turned up at the front so the face stays visible from above.
    const reach = 0.47 + kit.rand() * 0.04;
    const brim = (from: number, to: number, thick: number) => rings(4, 24, (t, a, out) => {
      const under = t < 0.5;
      const u = under ? t * 2 : (1 - t) * 2;
      const r = mix(from, to, u);
      const k = (r - 0.25) / (reach - 0.25);
      const [x, z] = [Math.cos(a), -Math.sin(a)];
      const wave = 0.022 * Math.sin(a * 3 + 0.8) + 0.045 * Math.max(0, z) - 0.05 * Math.abs(x) - 0.02;
      out.set(x * r, wave * k * k + (under ? -thick : thick) * (1 - u * u * 0.6), z * r * (z > 0 ? 0.94 : 1));
    });
    parts.add(hat, robe, brim(0.24, reach, 0.012));
    parts.add(hat, trim, brim(reach - 0.03, reach + 0.008, 0.017));
    parts.add(hat, dark, turned([[0.292, 0.005], [0.29, 0.045], [0.268, 0.09]], 2, 18));
    const spin = (a: number, t: number, lift: number): Vec => {
      const r = cone(t) + lift;
      return [Math.sin(a) * r, -0.02 + t * 0.98, Math.cos(a) * r - 0.003];
    };
    if (kit.rand() < 0.5) {
      parts.add(hat, trim, new THREE.TorusGeometry(0.046, 0.011, 4, 4), [0, 0.046, 0.292], [-0.2, 0, Math.PI / 4]);
    } else {
      parts.lay(hat, trim, moon(0.052), [0, 0.05, 0.288], [0, 0.25, 1], 0.5);
    }
    if (starry) {
      for (const [a, t, r] of [[0.55, 0.2, 0.045], [-0.5, 0.25, 0.055], [1.9, 0.17, 0.05], [-1.7, 0.19, 0.045], [2.9, 0.22, 0.055], [0.15, 0.32, 0.034]] as const) {
        parts.lay(hat, trim, star(r), spin(a, t, 0.008), [Math.sin(a), 0.32, Math.cos(a)], a);
      }
    }
  } else if (headgear === "hood") {
    const open = 1.12;
    // Around the z axis: 0 is straight ahead, π the back of the head.
    const cowl = (a: number, th: number, out: THREE.Vector3) => {
      const [x, y, z] = [-Math.cos(a) * Math.sin(th), Math.sin(a) * Math.sin(th), Math.cos(th)];
      const back = smooth(0.3, 1, -z) * smooth(-0.4, 0.8, y + 0.3);
      const r = R * 1.2;
      return out.set(x * r * (1 - (y < 0 ? 0.12 : 0.1) * y * y), SIZE.headY + 0.005 + y * r * (y > 0 ? 1.1 : 0.96) + back * 0.07, z * r + 0.02 - back * 0.12);
    };
    parts.add(head, robe, rings(8, 26, (t, a, out) => { cowl(a, mix(Math.PI - 0.001, open, t), out); }));
    // The hem is a roll around the opening.
    parts.add(head, trim, rings(26, 5, (t, a, out) => {
      cowl(-t * TAU, open, out);
      const wide = 1 + (Math.cos(a) * 0.017) / (R * 1.1);
      out.set(out.x * wide, SIZE.headY + (out.y - SIZE.headY) * wide, out.z + Math.sin(a) * 0.024);
    }));
    // A limp point at the back.
    parts.add(head, robe, loft([[0, 0.44, -0.16], [0, 0.41, -0.35], [0, 0.31, -0.46], [0, 0.17, -0.49]], 8, 11, (t) => {
      const q = mix(0.19, 0.022, Math.pow(t, 0.75));
      return [q, q];
    }));
    parts.add(head, trim, new THREE.SphereGeometry(0.032, 7, 5), [0, 0.165, -0.49]);
    if (starry) parts.lay(head, trim, star(0.045), [0, SIZE.headY + 0.325, 0.135], [0, 0.85, 0.5]);
  } else {
    const y = 0.4;
    const ny = (y - SIZE.headY) / (R * TALL);
    const r = R * Math.sqrt(1 - ny * ny) * 1.12;
    parts.add(head, trim, new THREE.TorusGeometry(r, 0.014, 5, 24), [0, y, 0.004], [Math.PI / 2 + 0.06, 0, 0], [0.98, 1, 1]);
    parts.add(head, trim, new THREE.OctahedronGeometry(0.05), [0, y - 0.005, r + 0.006], [0, 0, 0], [0.8, 1.15, 0.4]);
    parts.add(head, kit.glow(kit.color.clone().lerp(new THREE.Color(0xffffff), 0.55)), new THREE.OctahedronGeometry(0.034), [0, y - 0.005, r + 0.018], [0, 0, 0], [0.8, 1.15, 0.5]);
    for (const s of [-1, 1]) parts.lay(head, trim, star(0.036), [s * r * 0.62, y, r * 0.8], [s * 0.62, 0, 0.8]);
  }

  // ---- Torso ----
  const outline: Flat[] = femme
    ? [[0.236, -0.05], [0.205, 0.03], [0.222, 0.14], [0.262, 0.28], [0.272, 0.4], [0.24, 0.51], [0.13, 0.585], [0.09, 0.63]]
    : [[0.236, -0.05], [0.222, 0.03], [0.24, 0.16], [0.28, 0.32], [0.295, 0.42], [0.255, 0.52], [0.13, 0.59], [0.092, 0.63]];
  const DEPTH = 0.76;
  const girth = (y: number) => {
    let i = 1;
    while (i < outline.length - 1 && outline[i][1] < y) i++;
    const [[r0, y0], [r1, y1]] = [outline[i - 1], outline[i]];
    return mix(r0, r1, Math.min(1, Math.max(0, (y - y0) / (y1 - y0))));
  };
  const bust = (y: number) => (femme ? 0.042 * Math.exp(-(((y - 0.3) / 0.1) ** 2)) : 0);
  const onBody = (a: number, y: number, lift: number): Vec => {
    const r = girth(y);
    return [Math.sin(a) * (r + lift), y, Math.cos(a) * (r * DEPTH + lift + (Math.cos(a) > 0 ? bust(y) : 0))];
  };
  const torso = turned(outline, 11, 20, DEPTH);
  const tp = torso.attributes.position;
  for (let i = 0; i < tp.count; i++) if (tp.getZ(i) > 0) tp.setZ(i, tp.getZ(i) + bust(tp.getY(i)) * smooth(0, 0.16, tp.getZ(i)));
  torso.computeVertexNormals();
  parts.add(chest, robe, torso);
  // A trimmed yoke over the shoulders.
  const collar = (from: number, to: number, lift: number, rows: number) => rings(rows, 24, (t, a, out) => {
    const d = mix(to, from, t);
    const r = mix(0.1, 0.33, Math.pow(d, 0.85)) + lift;
    const point = Math.pow(Math.abs(Math.sin(a)), 6) * d;
    out.set(Math.cos(a) * r, 0.645 - 0.125 * d * d - point * 0.13 + lift * 0.6, -Math.sin(a) * (r * 0.84 + point * 0.012));
  });
  parts.add(chest, trim, collar(0.88, 1.03, 0.014, 1));
  // Front seam below the collar, and a clasp.
  parts.add(chest, trim, loft([onBody(0, 0.02, 0.004), onBody(0, 0.2, 0.006), onBody(0, 0.34, 0.006), onBody(0, 0.44, 0)], 5, 4, () => [0.022, 0.008]));
  parts.lay(chest, trim, kit.rand() < 0.5 ? moon(0.05) : star(0.062), [0, 0.42, 0.29], [0, 0.25, 1], 0.4);

  // Belt.
  const [bx, bz] = [0.234, 0.187];
  if (rope) {
    parts.add(chest, cream, rings(38, 4, (t, a, out) => {
      const m = t * TAU;
      const r = 0.026 * (1 + 0.28 * Math.cos(a * 2 - m * 12));
      const d = Math.cos(a) * r;
      out.set(Math.cos(m) * (bx + d), 0.005 + Math.sin(a) * r, Math.sin(m) * (bz + d));
    }));
  } else {
    parts.add(chest, leather, turned([[bx + 0.006, -0.036], [bx + 0.014, 0], [bx + 0.004, 0.04]], 2, 20, 0.8));
    parts.add(chest, trim, new THREE.TorusGeometry(0.046, 0.011, 4, 4), [0, 0.002, bz + 0.018], [0, 0, Math.PI / 4]);
  }
  // Loose ends hang in front of the split and lift with the knees.
  const ends = new THREE.Group();
  ends.position.set(0, -0.005, bz + 0.022);
  chest.add(ends);
  if (rope) {
    parts.add(ends, cream, new THREE.SphereGeometry(0.036, 7, 5));
    for (const [x, y] of [[-0.05, -0.25], [0.045, -0.2]] as const) {
      parts.stick(ends, cream, [0, 0, 0], [x, y, 0.03], 0.013, 6);
      parts.add(ends, cream, turned([[0.03, -0.07], [0.024, -0.02], [0.012, 0.01]], 3, 8, 1, true), [x * 1.05, y - 0.01, 0.031]);
    }
  } else {
    parts.add(ends, leather, new THREE.BoxGeometry(0.05, 0.24, 0.012), [0.035, -0.13, 0.012], [-0.08, 0, 0.1]);
    parts.add(ends, trim, new THREE.BoxGeometry(0.054, 0.03, 0.016), [0.047, -0.246, 0.022], [-0.08, 0, 0.1]);
  }

  // On the belt: pouches, a potion and a spellbook.
  const beside = (a: number, y: number, lift: number): Vec => [Math.sin(a) * (0.262 + lift), y, Math.cos(a) * (0.215 + lift)];
  const pouch = (a: number, k: number) => {
    parts.add(chest, leather, new THREE.SphereGeometry(1, 8, 5), beside(a, -0.09, 0.03), [0, a, 0], [0.068 * k, 0.074 * k, 0.044 * k]);
    parts.add(chest, boot, new THREE.SphereGeometry(1, 9, 3, 0, TAU, 0, 1.45), beside(a, -0.078, 0.032), [0.1, a, 0], [0.073 * k, 0.07 * k, 0.05 * k]);
    parts.add(chest, trim, new THREE.SphereGeometry(0.012, 6, 5), beside(a, -0.085, 0.032 + 0.05 * k));
  };
  pouch(-1.0, 1);
  if (kit.rand() < 0.6) pouch(-1.85, 0.85);
  const potion = kit.mat(kit.pick([0x54e08a, 0xff6fae, 0x5fd0ff, 0xffb347]), { roughness: 0.12 });
  const vial = beside(0.72, -0.13, 0.05);
  parts.add(chest, potion, turned([[0.012, -0.056], [0.048, -0.042], [0.052, 0], [0.02, 0.042], [0.018, 0.07]], 6, 9, 1, true), vial);
  parts.add(chest, leather, new THREE.CylinderGeometry(0.02, 0.016, 0.034, 8), [vial[0], vial[1] + 0.082, vial[2]]);
  parts.add(chest, trim, new THREE.TorusGeometry(0.021, 0.006, 5, 10), [vial[0], vial[1] + 0.05, vial[2]], [Math.PI / 2, 0, 0]);
  const book = new THREE.Group();
  book.position.set(...beside(1.72, -0.02, 0.05));
  book.rotation.y = 1.72;
  chest.add(book);
  parts.add(book, dark, new THREE.BoxGeometry(0.15, 0.19, 0.012), [0, -0.11, 0.03]);
  parts.add(book, dark, new THREE.BoxGeometry(0.15, 0.19, 0.012), [0, -0.11, -0.03]);
  parts.add(book, dark, new THREE.BoxGeometry(0.014, 0.19, 0.07), [-0.075, -0.11, 0]);
  parts.add(book, cream, new THREE.BoxGeometry(0.135, 0.17, 0.05), [0, -0.11, 0]);
  parts.add(book, leather, new THREE.BoxGeometry(0.024, 0.22, 0.082), [0.03, -0.1, 0]);
  parts.lay(book, trim, star(0.038), [-0.028, -0.11, 0.039], [0, 0, 1]);

  // ---- The note: an open scroll on the back ----
  const [pw, ph] = [0.47, 0.6];
  const back = new THREE.Group();
  back.position.set(0, 0.19, -0.292);
  back.rotation.set(0.05, Math.PI, 0);
  chest.add(back);
  const bend = (g: THREE.BufferGeometry, z: number) => {
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, z + 0.02 * Math.cos((p.getY(i) / ph) * Math.PI) - p.getX(i) ** 2 * 0.25);
    g.computeVertexNormals();
  };
  const page = kit.page(pw, ph);
  bend(page.geometry, 0.008);
  back.add(page);
  const sheet = new THREE.PlaneGeometry(pw + 0.07, ph + 0.06, 4, 6);
  bend(sheet, 0);
  parts.add(back, cream, sheet);
  for (const s of [-1, 1]) {
    const y = s * (ph / 2 + 0.035);
    parts.add(back, cream, new THREE.CylinderGeometry(0.045, 0.045, pw + 0.08, 8), [0, y, 0.012], [0, 0, Math.PI / 2]);
    parts.add(back, leather, new THREE.CylinderGeometry(0.02, 0.02, pw + 0.17, 6), [0, y, 0.012], [0, 0, Math.PI / 2]);
    for (const e of [-1, 1]) parts.add(back, trim, new THREE.SphereGeometry(0.034, 7, 5), [e * (pw / 2 + 0.09), y, 0.012]);
  }
  // The strap that carries it, from the right shoulder to the left hip.
  parts.add(chest, leather, loft([
    onBody(-2.5, 0.5, 0.012), onBody(-1.3, 0.555, 0.03), onBody(-0.75, 0.45, 0.016), onBody(-0.35, 0.33, 0.016),
    onBody(0.2, 0.22, 0.014), onBody(0.75, 0.12, 0.014), onBody(1.4, 0.04, 0.016), onBody(2.4, 0.03, 0.016),
  ], 18, 4, () => [0.014, 0.026]));

  // ---- Arms ----
  for (const [arm, s] of [[rig.rightArm, -1], [rig.leftArm, 1]] as const) {
    parts.add(arm.top, robe, turned([[0.02, -0.335], [0.082, -0.3], [0.092, -0.2], [0.106, -0.06], [0.112, 0.02], [0.08, 0.09], [0.01, 0.115]], 8, 11, 1, true));
    // The wide sleeve hangs away from the elbow, longer on the underside.
    const bell = (from: number, to: number, lift: number, rows: number) => rings(rows, 16, (t, a, out) => {
      const d = mix(to, from, t);
      const r = mix(0.086, 0.158, Math.pow(d, 1.6)) + lift;
      const [x, z] = [Math.cos(a), -Math.sin(a)];
      const under = Math.max(0, -z) * d * d;
      out.set(x * r, 0.03 - 0.225 * d - under * 0.045, z * r - d * d * 0.03 - under * 0.05);
    });
    parts.add(arm.mid, robe, bell(0, 1, 0, 5));
    parts.add(arm.mid, robe, new THREE.SphereGeometry(0.087, 11, 7));
    parts.add(arm.mid, trim, bell(0.86, 1.02, 0.007, 1));
    parts.add(arm.mid, dark, turned([[0.04, -0.27], [0.052, -0.2], [0.075, -0.04]], 3, 8, 1, true));
    // A fist around whatever runs along y, with the back of the hand outwards.
    const at = (a: number, r: number, y: number): Vec => [Math.sin(a) * r * s, y, Math.cos(a) * r];
    parts.add(arm.end, skin, new THREE.SphereGeometry(1, 10, 7), [s * 0.03, 0, -0.03], [0, 0, 0], [0.066, 0.088, 0.08]);
    for (let f = 0; f < 4; f++) {
      const y = 0.063 - f * 0.042;
      const r = 0.079 - Math.abs(f - 1.2) * 0.004;
      parts.add(arm.end, skin, loft([at(1.75, r, y), at(0.95, r + 0.012, y), at(0.2, r + 0.002, y), at(-0.55, r + 0.002, y), at(-1.25, r - 0.006, y)], 5, 5,
        (t) => { const q = 0.0245 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t * 2 - 1), 5)), 0.5); return [q, q]; }));
    }
    parts.add(arm.end, skin, loft([[s * 0.02, 0.035, -0.08], [-s * 0.045, 0.06, -0.065], [-s * 0.08, 0.075, -0.005], [-s * 0.06, 0.08, 0.055]], 5, 6,
      (t) => { const q = 0.029 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t * 2 - 1), 5)), 0.5); return [q, q]; }));
  }

  // ---- Legs ----
  parts.add(hips, trousers, new THREE.SphereGeometry(1, 12, 7), [0, -0.01, 0], [0, 0, 0], [0.215, 0.11, 0.15]);
  for (const leg of [rig.rightLeg, rig.leftLeg]) {
    parts.add(leg.top, trousers, turned([[0.02, -0.44], [0.072, -0.4], [0.078, -0.32], [0.093, -0.1], [0.09, 0], [0.02, 0.08]], 6, 10, 1, true));
    parts.add(leg.mid, trousers, turned([[0.06, -0.3], [0.07, -0.12], [0.074, 0], [0.03, 0.065]], 5, 10, 1, true));
    parts.add(leg.mid, boot, turned([[0.066, -0.36], [0.07, -0.28], [0.086, -0.17], [0.094, -0.13]], 4, 10));
    parts.add(leg.mid, leather, turned([[0.092, -0.165], [0.102, -0.14], [0.098, -0.112], [0.076, -0.108]], 2, 10));
    // A soft boot with a pointed toe that curls up.
    parts.add(leg.end, boot, new THREE.SphereGeometry(0.074, 8, 6), [0, 0.0, 0]);
    parts.add(leg.end, boot, loft([[0, -0.018, -0.095], [0, -0.012, -0.03], [0, -0.016, 0.07], [0, -0.024, 0.15], [0, -0.004, 0.215], [0, 0.045, 0.24]], 8, 8, (t) => {
      const r = Math.sqrt(Math.min(1, t / 0.12)) * Math.pow(1 - t, 0.42);
      return [0.092 * r, mix(0.066, 0.05, t) * r];
    }));
    parts.add(leg.end, leather, loft([[0, -0.066, -0.105], [0, -0.066, 0], [0, -0.066, 0.1], [0, -0.06, 0.185]], 6, 8, (t) => {
      const r = Math.sqrt(Math.sin(Math.min(1, t * 0.95 + 0.05) * Math.PI)) * (0.9 + 0.15 * Math.sin(t * 3));
      return [0.09 * r, 0.014];
    }));
  }

  // ---- Robe ----
  const skirt = buildSkirt(starry);
  kit.add(hips, skirt.clothMesh, robe);
  // Its points move far, so the bounds of the resting shape would hide it too early.
  kit.add(hips, skirt.trimMesh, trim);
  for (const g of [skirt.clothMesh, skirt.trimMesh]) g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, -0.2, 0), 1);

  parts.build((parent, g, m) => kit.add(parent, g, m));

  return (pose) => {
    const { time, stride, step, hurt } = pose;
    skirt.move(rig.leftLeg, rig.rightLeg, time, step);
    const lift = Math.max(-rig.leftLeg.top.rotation.x, -rig.rightLeg.top.rotation.x, 0);
    ends.rotation.x = -lift * 0.85 - chest.rotation.x + Math.sin(time * 2.3) * 0.03;
    ends.rotation.z = Math.sin(time * 1.9 + 1) * 0.05 + Math.sin(stride) * step * 0.12;
    book.rotation.x = Math.sin(stride * 2) * step * 0.08;
    const dx = Math.sin(time * 1.7) * 0.012 + Math.sin(stride) * step * 0.035;
    const flow = step * 0.05 - hurt * 0.05;
    // The beard would sink into the chest if it blew back, so running only pushes it aside.
    for (const move of loosely) move(dx, 0, Math.sin(time * 2.1) * 0.006 + hurt * 0.06);
    if (tip) tip(dx * 2.2, Math.sin(time * 2.6) * 0.012 + Math.abs(Math.sin(stride)) * step * 0.07 - hurt * 0.05, -flow);
  };
};
