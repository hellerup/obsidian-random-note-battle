import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { HAIR, SKIN, type HeroBuilder } from "./kit";
import { SIZE, type Limb } from "./rig";

const { PI, sin, cos, abs, sqrt, max, min } = Math;
type Table = readonly (readonly [number, number])[];
type Triple = readonly [number, number, number];

const smooth = (from: number, to: number, x: number) => {
  const t = min(1, max(0, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

/** Smooth curve through the points of a table, sorted by the first number. */
function along(table: Table, x: number): number {
  const last = table.length - 1;
  if (x <= table[0][0]) return table[0][1];
  if (x >= table[last][0]) return table[last][1];
  let i = 0;
  while (table[i + 1][0] < x) i++;
  const slope = (k: number) => {
    const [a, b] = [table[max(0, k - 1)], table[min(last, k + 1)]];
    return (b[1] - a[1]) / (b[0] - a[0]);
  };
  const width = table[i + 1][0] - table[i][0];
  const t = (x - table[i][0]) / width;
  const [t2, t3] = [t * t, t * t * t];
  return (2 * t3 - 3 * t2 + 1) * table[i][1] + (t3 - 2 * t2 + t) * width * slope(i)
    + (3 * t2 - 2 * t3) * table[i + 1][1] + (t3 - t2) * width * slope(i + 1);
}

/** A surface from a function of u and v (0 to 1). Outward is where u runs right and v runs up. */
function surface(nu: number, nv: number, closed: boolean, point: (u: number, v: number) => Triple): THREE.BufferGeometry {
  const columns = closed ? nu : nu + 1;
  const position: number[] = [];
  const uv: number[] = [];
  const index: number[] = [];
  for (let j = 0; j <= nv; j++) {
    for (let i = 0; i < columns; i++) {
      position.push(...point(i / nu, j / nv));
      uv.push(i / nu, j / nv);
    }
  }
  const same = (a: number, b: number) =>
    abs(position[a * 3] - position[b * 3]) + abs(position[a * 3 + 1] - position[b * 3 + 1]) + abs(position[a * 3 + 2] - position[b * 3 + 2]) < 1e-6;
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const [a, b] = [j * columns + i, j * columns + ((i + 1) % columns)];
      // At a pole a row shrinks to a point, and half of its triangles with it.
      if (!same(a, b)) index.push(a, b, b + columns);
      if (!same(a + columns, b + columns)) index.push(a, b + columns, a + columns);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

/** A round part along y with a radius per height. */
function turned(table: Table, nv: number, nu = 12, depth = 1, shift: (y: number) => number = () => 0): THREE.BufferGeometry {
  const [low, high] = [table[0][0], table[table.length - 1][0]];
  return surface(nu, nv, true, (u, v) => {
    const y = low + (high - low) * v;
    const r = along(table, y);
    return [r * sin(u * 2 * PI), y, r * cos(u * 2 * PI) * depth + shift(y)];
  });
}

/** A strand along a curve with its own radius at each point. */
function strand(points: readonly Triple[], radius: (t: number) => number, n = 8, sides = 6): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  const tube = new THREE.TubeGeometry(curve, n, 1, sides);
  const p = tube.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i <= n; i++) {
    const centre = curve.getPointAt(i / n);
    for (let j = 0; j <= sides; j++) {
      const k = i * (sides + 1) + j;
      v.fromBufferAttribute(p, k).sub(centre).multiplyScalar(radius(i / n)).add(centre);
      p.setXYZ(k, v.x, v.y, v.z);
    }
  }
  tube.computeVertexNormals();
  return tube;
}

const ball = (r: number, sx = 1, sy = 1, sz = 1, detail = 9) =>
  new THREE.SphereGeometry(r, detail, Math.round(detail * 0.6)).scale(sx, sy, sz);

/** Collects shapes and merges those that share a joint and a material into one mesh. */
class Parts {
  private groups = new Map<THREE.Object3D, Map<THREE.Material, THREE.BufferGeometry[]>>();

  put(parent: THREE.Object3D, material: THREE.Material, geometry: THREE.BufferGeometry, x = 0, y = 0, z = 0) {
    let byMaterial = this.groups.get(parent);
    if (!byMaterial) this.groups.set(parent, (byMaterial = new Map<THREE.Material, THREE.BufferGeometry[]>()));
    const list = byMaterial.get(material) ?? [];
    byMaterial.set(material, list);
    const flat = geometry.index ? geometry.toNonIndexed() : geometry;
    list.push(flat.translate(x, y, z));
  }

  finish(add: (parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material) => void) {
    for (const [parent, byMaterial] of this.groups) {
      for (const [material, list] of byMaterial) add(parent, mergeGeometries(list), material);
    }
  }
}

/* ---- Torso ---- */

const TORSO: Table = [
  [-0.1, 0.235], [0, 0.222], [0.08, 0.23], [0.2, 0.275], [0.32, 0.315], [0.42, 0.312], [0.5, 0.255], [0.56, 0.165], [0.6, 0.13],
];

/** A point on the breastplate. Angle 0 is the front, and the front has a ridge down the middle. */
function torso(angle: number, y: number, out = 0): Triple {
  const r = along(TORSO, y) + out;
  const front = max(0, cos(angle));
  const ridge = 0.035 * Math.exp(-((angle / 0.3) ** 2)) * smooth(0.02, 0.25, y) * (1 - smooth(0.42, 0.55, y));
  return [r * sin(angle), y, r * cos(angle) * 0.8 + ridge + front * 0.012 * smooth(0.1, 0.3, y)];
}

/** A band over the torso, through points of sideways distance and height. */
function band(points: readonly (readonly [number, number])[], width: number, out: number, n = 7): THREE.BufferGeometry {
  const curve = new THREE.SplineCurve(points.map(([x, y]) => new THREE.Vector2(x, y)));
  return surface(n, 2, false, (u, v) => {
    const p = curve.getPoint(u);
    const t = curve.getTangent(u);
    const side = (v - 0.5) * width;
    const y = p.y + t.x * side;
    const r = along(TORSO, y) + out;
    const angle = Math.asin(max(-1, min(1, (p.x - t.y * side) / r)));
    return torso(angle, y, out - abs(v - 0.5) * 0.008);
  });
}

/* ---- Head, around its own centre ---- */

interface Skull { jaw: number }

function skull(s: Skull, angle: number, up: number, out = 0): Triple {
  const [dx, dy, dz] = [cos(up) * sin(angle), sin(up), cos(up) * cos(angle)];
  const t = max(0, -dy);
  return [
    dx * (0.245 * (1 - s.jaw * t * t) + out),
    dy * (0.262 + out),
    dz * ((dz > 0 ? 0.245 + 0.03 * t : 0.25 * (1 - 0.35 * t)) + out),
  ];
}

/** How far forward the face is at a place on it. */
function faceZ(s: Skull, x: number, y: number): number {
  const dy = y / 0.262;
  const t = max(0, -dy);
  const dx = x / (0.245 * (1 - s.jaw * t * t));
  return sqrt(max(0, 1 - dx * dx - dy * dy)) * (0.245 + 0.03 * t);
}

/** A cap over the skull, down to a rim that may differ all the way round. */
function cap(s: Skull, out: number, rim: (angle: number) => number, bumps: (angle: number, v: number) => number = () => 0, nu = 30, nv = 7) {
  return surface(nu, nv, true, (u, v) => {
    const angle = (u * 2 - 1) * PI;
    const from = rim(angle);
    return skull(s, angle, from + (PI / 2 - from) * v, out + bumps(angle, v));
  });
}

function edge(s: Skull, out: number, rim: (angle: number) => number, r: number) {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i < 32; i++) {
    const angle = (i / 32) * 2 * PI - PI;
    points.push(new THREE.Vector3(...skull(s, angle, rim(angle), out)));
  }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points, true), 36, r, 4, true);
}

/** An armoured warrior: steel plates over a padded coat, with a tabard or sash in the fighter's colour. */
export const buildFighter: HeroBuilder = (rig, kit) => {
  const parts = new Parts();
  const put = parts.put.bind(parts);
  const both = [-1, 1] as const;

  const white = new THREE.Color(0xffffff);
  const black = new THREE.Color(0x14101c);
  const feminine = kit.rand() < 0.45;
  const skinTone = new THREE.Color(kit.pick(SKIN));
  const hairTone = kit.pick(HAIR);
  const headgear = kit.pick(["crest", "plume", "nasal", "bare", "bare"] as const);
  const hairdo = feminine ? kit.pick(["braid", "topknot", "short"] as const) : kit.pick(["short", "topknot", "bald"] as const);
  const beard = feminine ? "none" : hairdo === "bald" && headgear === "bare" ? "full" : kit.pick(["full", "moustache", "none", "full"] as const);
  const outfit = kit.pick(["tabard", "tabard", "sash"] as const);
  const emblem = kit.pick(["cross", "chevron", "pale"] as const);

  const double = { side: THREE.DoubleSide };
  const skin = kit.mat(skinTone, { roughness: 0.7 });
  const blush = kit.mat(skinTone.clone().lerp(new THREE.Color(0xa8342c), 0.3));
  const hair = kit.mat(hairTone, { roughness: 0.9 });
  const steel = kit.mat(kit.pick([0xc9d2dc, 0xb4bec9, 0xd3d2cc]), { metalness: 0.4, roughness: 0.38, ...double });
  const mail = kit.mat(0x6f7785, { metalness: 0.4, roughness: 0.6, flatShading: true, ...double });
  const trim = kit.mat(kit.pick([0xe0b04a, 0xd9a040, 0xc98a52]), { metalness: 0.4, roughness: 0.4 });
  const cloth = kit.mat(kit.color.clone().offsetHSL(0, 0.12, -0.07), double);
  const padding = kit.mat(kit.color.clone().lerp(black, 0.42));
  const light = kit.mat(kit.color.clone().lerp(white, 0.72), double);
  const leather = kit.mat(kit.pick([0x6b4329, 0x54382a, 0x7a4f2c]));
  const sole = kit.mat(0x2c2224);
  const eyeWhite = kit.mat(0xffffff, { roughness: 0.35 });
  const ink = kit.mat(0x1d1420, { roughness: 0.35 });
  const iris = kit.mat(kit.pick([0x4a7fb0, 0x5b8a4a, 0x7a4b28, 0x4d3a30]), { roughness: 0.35 });

  /* Torso */
  const { chest, hips } = rig;
  put(chest, steel, surface(26, 8, true, (u, v) => torso(u * 2 * PI, 0.14 + v * 0.44)));
  // Belly plates, each tucked under the one above.
  for (let i = 0; i < 3; i++) {
    const low = -0.1 + i * 0.08;
    put(chest, steel, surface(22, 1, true, (u, v) => torso(u * 2 * PI, low + v * 0.11, 0.022 - v * 0.02)));
  }
  put(chest, trim, new THREE.TorusGeometry(0.142, 0.022, 5, 18).rotateX(PI / 2).scale(1, 1, 0.9), 0, 0.575, 0);
  put(chest, mail, turned([[0.52, 0.15], [0.6, 0.135], [0.66, 0.115]], 3, 16, 0.92));

  if (outfit === "tabard") {
    const half = (y: number) => 0.95 - 0.35 * smooth(0.3, 0.52, y);
    // Loose enough to clear the belly plates.
    const bib = (y: number) => 0.022 + 0.014 * (1 - smooth(0.1, 0.24, y));
    for (const back of [0, PI]) {
      put(chest, cloth, surface(back ? 6 : 10, back ? 4 : 8, false, (u, v) => {
        const y = 0.02 + v * 0.525;
        return torso(back + (u * 2 - 1) * half(y), y, bib(y));
      }));
      if (back) continue;
      for (const side of both) {
        put(chest, light, surface(1, 8, false, (u, v) => {
          const y = 0.02 + v * 0.525;
          return torso(side * half(y) + (u - 0.5) * 0.13, y, bib(y) + 0.006);
        }));
      }
    }
    if (emblem === "cross") {
      put(chest, light, band([[0, 0.12], [0, 0.27], [0, 0.44]], 0.065, 0.036, 10));
      put(chest, light, band([[-0.12, 0.33], [0, 0.33], [0.12, 0.33]], 0.065, 0.037, 8));
    } else if (emblem === "chevron") {
      for (const y of [0.17, 0.28]) {
        for (const side of both) put(chest, light, band([[side * 0.16, y], [0, y + 0.12]], 0.055, 0.037, 6));
      }
    } else {
      // On the same grid as the tabard, so the cloth never shows through.
      put(chest, light, surface(2, 8, false, (u, v) => {
        const y = 0.02 + v * 0.525;
        return torso((u * 2 - 1) * 0.2 * half(y), y, bib(y) + 0.007);
      }));
    }
  } else {
    put(chest, light, band([[0.22, 0.5], [0.08, 0.33], [-0.2, 0.09]], 0.2, 0.018, 12));
    put(chest, cloth, band([[0.22, 0.5], [0.08, 0.33], [-0.2, 0.09]], 0.16, 0.026, 12));
    put(chest, trim, ball(0.045, 1, 1, 0.5), ...torso(0.62, 0.47, 0.03));
  }

  // Belt with buckle and a pouch.
  put(chest, leather, surface(22, 2, true, (u, v) => torso(u * 2 * PI, -0.045 + v * 0.085, 0.03 + 0.012 * sin(v * PI))));
  const buckleZ = torso(0, 0, 0.045)[2];
  put(chest, trim, new THREE.TorusGeometry(0.05, 0.014, 6, 4).rotateZ(PI / 4).scale(1.15, 1, 1), 0, 0, buckleZ);
  put(chest, trim, ball(0.02, 1, 1, 1, 6), 0, 0, buckleZ);
  put(chest, leather, ball(0.07, 0.9, 1, 0.65), 0.2, -0.07, 0.17);
  put(chest, trim, ball(0.016, 1, 1, 1, 6), 0.215, -0.06, 0.218);

  /* Skirts: front and back swing on their own, so running legs never poke through. */
  const skirts = [0, PI].map((turn) => {
    const pivot = new THREE.Group();
    pivot.position.y = 0.05;
    hips.add(pivot);
    const drape = (half: number, low: number, out: number, folds: number) => (u: number, v: number): Triple => {
      const angle = turn + (u * 2 - 1) * half;
      const y = low * (1 - v);
      const r = 0.215 + out + 0.34 * -y * (1 - 0.35 * -y) + folds * sin(u * PI * 7) * -y;
      return [r * sin(angle), y, r * cos(angle) * 0.86];
    };
    put(pivot, mail, surface(12, 2, false, drape(1.75, -0.27, 0, 0.03)));
    // The tabard below the belt, with a pointed hem.
    const long = turn ? -0.36 : -0.42;
    const flap = drape(0.72, long, 0.022, 0.05);
    const hem = (u: number) => 1 - 0.16 * abs(u * 2 - 1);
    put(pivot, cloth, surface(12, 5, false, (u, v) => flap(u, 1 - (1 - v) * hem(u))));
    const border = drape(0.72, long, 0.03, 0.05);
    put(pivot, light, surface(12, 1, false, (u, v) => border(u, 1 - (1 - v * 0.09 - 0.03) * hem(u))));
    return pivot;
  });
  // Steel plates over the hips cover where the skirts part.
  for (const side of both) {
    put(hips, steel, surface(6, 3, false, (u, v) => {
      const angle = side * PI / 2 + (u * 2 - 1) * (0.42 + 0.12 * v);
      const y = 0.04 - 0.24 * (1 - v) * (1 - 0.25 * (u * 2 - 1) ** 2);
      const r = 0.25 + (1 - v) * 0.075;
      return [r * sin(angle), y, r * cos(angle) * 0.95];
    }));
  }
  put(hips, padding, ball(0.2, 1.1, 0.72, 0.9, 10), 0, -0.02);

  /* Arms */
  const arm = (limb: Limb, side: number) => {
    const { top, mid, end } = limb;
    put(top, padding, ball(0.1), 0, 0);
    put(top, padding, turned([
      [-0.33, 0.066], [-0.29, 0.078], [-0.25, 0.074], [-0.21, 0.088], [-0.17, 0.082], [-0.1, 0.096], [0, 0.095],
    ], 10, 10));
    // Pauldron: three plates, the lower ones peeking out under the upper.
    const tilt = side * 0.28;
    for (const [r, from, to] of [[0.15, -0.6, 0], [0.163, -0.33, 0.35], [0.176, -0.02, PI / 2]] as const) {
      const plate = surface(13, from === -0.02 ? 5 : 2, true, (u, v) => {
        const up = from + (to - from) * v;
        const flare = 1 + 0.07 * (1 - smooth(0, 0.35, v));
        return [r * flare * cos(up) * sin(u * 2 * PI), r * 0.92 * sin(up), r * flare * cos(up) * cos(u * 2 * PI)];
      });
      put(top, steel, plate.rotateZ(tilt), side * 0.025, 0.005, 0);
    }
    put(top, trim, new THREE.TorusGeometry(0.189, 0.012, 4, 18).rotateX(PI / 2).rotateZ(tilt), side * 0.025, 0.002, 0);
    put(top, trim, ball(0.026, 1, 0.7, 1, 6).rotateZ(tilt), side * -0.02, 0.163, 0);

    // Elbow, forearm and the flared cuff of the gauntlet.
    put(mid, steel, ball(0.086, 1, 1, 1));
    put(mid, steel, ball(0.06, 0.45, 1, 1, 8), side * 0.075, 0, 0);
    put(mid, padding, turned([[-0.27, 0.05], [-0.15, 0.068], [-0.05, 0.074], [0, 0.07]], 4, 9));
    put(mid, steel, turned([[-0.265, 0.054], [-0.22, 0.06], [-0.15, 0.08], [-0.085, 0.104]], 4, 12));
    put(mid, trim, new THREE.TorusGeometry(0.103, 0.01, 4, 14).rotateX(PI / 2), 0, -0.087);

    // A fist around the handle, which runs along y through the origin.
    put(end, leather, ball(0.075, 0.72, 1, 1.05), side * 0.042, 0, -0.022);
    put(end, leather, ball(0.06, 1, 1, 1, 7), 0, -0.01, -0.03);
    put(end, steel, ball(0.08, 0.6, 0.85, 0.92), side * 0.062, 0.005, -0.022);
    for (let i = 0; i < 4; i++) {
      const y = 0.057 - i * 0.038;
      const reach = 0.066 - (i === 3 ? 0.006 : 0);
      put(end, leather, strand([
        [side * 0.062, y, 0.025], [side * 0.035, y, reach], [side * -0.015, y, reach + 0.004],
        [side * -0.055, y, 0.036], [side * -0.055, y, 0.002],
      ], (t) => 0.023 - 0.004 * t * t, 5, 5));
      put(end, steel, ball(0.021, 1, 0.9, 1, 5), side * 0.058, y, 0.038);
    }
    put(end, leather, strand([
      [side * 0.02, 0.045, -0.06], [side * -0.03, 0.068, -0.05], [side * -0.062, 0.07, -0.005], [side * -0.05, 0.066, 0.045],
    ], (t) => 0.027 - 0.006 * t, 4, 5));
    put(end, leather, ball(0.022, 1, 1, 1, 6), side * -0.05, 0.066, 0.045);
  };
  arm(rig.rightArm, -1);
  arm(rig.leftArm, 1);

  /* Legs */
  const leg = (limb: Limb, side: number) => {
    const { top, mid, end } = limb;
    put(top, padding, turned([[-0.4, 0.078], [-0.3, 0.09], [-0.12, 0.115], [0.02, 0.112], [0.08, 0.06]], 5, 10));
    put(top, steel, surface(8, 2, false, (u, v) => {
      const angle = (u * 2 - 1) * 1.5;
      const y = -0.34 + v * 0.22;
      const r = 0.1 + 0.032 * v;
      return [r * sin(angle), y, r * cos(angle)];
    }));
    put(mid, padding, ball(0.084));
    put(mid, steel, ball(0.088, 1, 1.05, 0.85), 0, 0.005, 0.03);
    put(mid, trim, ball(0.03, 1, 1.5, 0.5, 6), 0, 0.008, 0.103);
    put(mid, steel, ball(0.055, 0.35, 1, 1, 8), side * 0.088, 0, 0.012);
    // Greave with a shin ridge in front and a calf behind.
    put(mid, steel, surface(12, 5, true, (u, v) => {
      const angle = u * 2 * PI;
      const y = -0.33 + v * 0.29;
      const r = along([[-0.33, 0.082], [-0.28, 0.072], [-0.15, 0.088], [-0.04, 0.09]], y);
      const calf = 0.022 * smooth(0.2, 1, -cos(angle)) * smooth(0, 0.5, v) * (1 - smooth(0.7, 1, v));
      return [r * sin(angle), y, (r + calf) * cos(angle) + 0.016 * Math.exp(-((sin(angle) / 0.3) ** 2)) * max(0, cos(angle))];
    }));
    put(mid, trim, new THREE.TorusGeometry(0.086, 0.011, 4, 14).rotateX(PI / 2), 0, -0.325);

    // Boot, slightly turned out.
    const boot = (g: THREE.BufferGeometry) => g.rotateY(side * 0.14);
    put(end, leather, ball(0.08, 0.98, 1, 1), 0, 0.005, -0.005);
    const foot = (out: number, low: number, high: number, nv: number) => surface(14, nv, true, (u, v) => {
      const angle = u * 2 * PI;
      const z = cos(angle);
      const y = low + (high - low) * v;
      const top = sqrt(max(0, 1 - v ** 2.6));
      const width = 0.074 + 0.018 * smooth(-0.2, 0.7, z) + out;
      return [width * sin(angle) * top, y - (z > 0 ? z * v * 0.02 : 0), 0.052 + (0.148 + out) * z * top];
    });
    put(end, leather, boot(foot(0, -0.058, 0.035, 4)));
    put(end, sole, boot(surface(14, 3, true, (u, v) => {
      const angle = u * 2 * PI;
      const z = cos(angle);
      const w = v === 1 ? 0 : 1;
      const width = 0.084 + 0.018 * smooth(-0.2, 0.7, z);
      return [width * sin(angle) * (v === 0 ? 0 : w), v < 0.5 ? -0.08 : -0.05, 0.052 + 0.158 * z * (v === 0 ? 0 : w)];
    })));
    put(end, steel, boot(ball(0.088, 1, 0.72, 0.95)), side * 0.018, -0.03, 0.128);
  };
  leg(rig.rightLeg, -1);
  leg(rig.leftLeg, 1);

  /* Head */
  const head = new THREE.Group();
  head.position.y = SIZE.headY;
  rig.head.add(head);
  const s: Skull = { jaw: feminine ? 0.4 : 0.2 };
  put(rig.head, skin, turned([[-0.09, 0.115], [0, 0.1], [0.12, 0.105]], 4, 14));
  put(head, skin, surface(22, 13, true, (u, v) => skull(s, u * 2 * PI, (v - 0.5) * PI)));
  if (!feminine && beard !== "full") put(head, skin, ball(0.06, 1.25, 0.75, 0.8), 0, -0.195, faceZ(s, 0, -0.195) - 0.025);

  const [eyeX, eyeY] = [0.094, 0.012];
  for (const side of both) {
    const z = faceZ(s, eyeX, eyeY);
    const turn = side * 0.3;
    const place = (g: THREE.BufferGeometry, material: THREE.Material, dx = 0, dy = 0, dz = 0) =>
      put(head, material, g.translate(dx, dy, dz).rotateY(turn), side * eyeX, eyeY, z - 0.012);
    place(ball(0.06, 1, 1.12, 0.6, 12), eyeWhite);
    place(ball(0.036, 1, 1.1, 0.4, 9), iris, side * -0.012, -0.004, 0.027);
    place(ball(0.022, 1, 1.1, 0.4, 8), ink, side * -0.012, -0.004, 0.036);
    place(ball(0.009, 1, 1, 0.5, 6), eyeWhite, side * -0.012 + 0.012, 0.012, 0.043);
    // A lid that slopes towards the nose gives the determined look.
    const lid = new THREE.SphereGeometry(0.065, 12, 4, 0, 2 * PI, 0, PI * 0.36).scale(1, 1.12, 0.66).rotateZ(side * 0.3);
    place(lid, skin);
    if (feminine) {
      place(strand([[side * -0.05, 0.022, 0.03], [0, 0.046, 0.043], [side * 0.06, 0.036, 0.016], [side * 0.08, 0.052, 0]],
        (t) => 0.006 + 0.003 * t, 6, 4), ink);
    }
    const brow = (x: number, y: number): Triple => [side * x, y, faceZ(s, x, y) + 0.014];
    const thick = feminine ? 0.012 : 0.02;
    put(head, hair, strand([brow(0.032, 0.068), brow(0.09, 0.1), brow(0.16, 0.098)], (t) => thick * (1 - 0.55 * t * t), 5, 5));
  }

  const noseZ = faceZ(s, 0, -0.05);
  const wide = feminine ? 0.85 : 1.1;
  put(head, skin, strand([[0, 0.035, noseZ - 0.012], [0, -0.01, noseZ + 0.012], [0, -0.05, noseZ + 0.03]], (t) => 0.018 + 0.012 * t, 5, 8));
  put(head, skin, ball(0.034, wide, 0.9, 1), 0, -0.053, noseZ + 0.028);
  for (const side of both) put(head, skin, ball(0.02, 1, 0.85, 1, 8), side * 0.028 * wide, -0.061, noseZ + 0.012);

  const lips = (x: number, y: number): Triple => [x, y, faceZ(s, x, y) + 0.003];
  const smirk = (kit.rand() - 0.5) * 0.02;
  if (feminine) put(head, blush, strand([lips(-0.045, -0.136), lips(0, -0.143), lips(0.045, -0.136)], (t) => 0.004 + 0.012 * sin(t * PI), 8, 6));
  put(head, ink, strand([lips(-0.062, -0.136 - smirk), lips(0, -0.126), lips(0.062, -0.136 + smirk)], (t) => 0.004 + 0.005 * sin(t * PI), 9, 6));

  if (headgear === "nasal" || headgear === "bare") {
    for (const side of both) {
      put(head, skin, ball(0.058, 0.5, 1, 0.75).rotateY(side * -0.35), side * 0.248, -0.012, -0.005);
      put(head, blush, ball(0.034, 0.4, 1, 0.7, 8).rotateY(side * -0.35), side * 0.268, -0.01, 0.008);
    }
  }

  if (beard === "full") {
    const length = kit.rand() * 0.05;
    put(head, hair, surface(26, 5, false, (u, v) => {
      const angle = (u * 2 - 1) * 1.45;
      const side = abs(angle);
      const high = -0.72 + 0.72 * smooth(0.3, 1.25, side);
      const up = high - (1 - v) * (0.75 - 0.2 * smooth(0.6, 1.4, side));
      const full = sin(min(1, (1 - v) * 1.6) * PI / 2);
      const locks = 0.008 * sin(u * PI * 13);
      const [x, y, z] = skull(s, angle, up, (0.034 + locks) * full);
      const drop = (1 - v) * (1 - smooth(0.2, 1.1, side));
      return [x, y - drop * (0.03 + length), z + drop * 0.045];
    }));
  }
  if (beard !== "none") {
    for (const side of both) {
      put(head, hair, strand([lips(0, -0.093), lips(side * 0.05, -0.1), lips(side * 0.085, -0.135), lips(side * 0.1, -0.17)]
        .map(([x, y, z]): Triple => [x, y, z + 0.012]), (t) => 0.022 * (1 - 0.7 * t), 8, 6));
    }
  }

  /* Hair and headgear */
  let plume: THREE.Group | null = null;
  if (headgear === "crest" || headgear === "plume") {
    const rim = (angle: number) => {
      const a = abs(angle);
      return 0.42 - 1.05 * smooth(0.8, 1.2, a) + 0.12 * smooth(1.7, 2.5, a);
    };
    put(head, steel, cap(s, 0.026, rim, () => 0, 32, 7));
    put(head, trim, edge(s, 0.03, rim, 0.014));
    for (const side of both) put(head, trim, ball(0.03, 0.5, 1, 1, 10), side * 0.27, 0.02, -0.01);
    plume = new THREE.Group();
    head.add(plume);
    if (headgear === "crest") {
      const arc: Triple[] = [];
      for (let i = 0; i <= 8; i++) {
        const angle = -0.75 + i * 0.36;
        arc.push([0, 0.325 * cos(angle), -0.315 * sin(angle)]);
      }
      put(plume, cloth, strand(arc, (t) => (0.035 + 0.075 * sin(min(1, t * 1.25 + 0.1) * PI * 0.62)) * (1 + 0.07 * sin(t * 60)), 26, 8).scale(0.5, 1, 1));
      put(head, trim, strand(arc.map(([, y, z]): Triple => [0, y * 0.9, z * 0.9]), () => 0.022, 12, 5));
    } else {
      plume.position.set(0, 0.28, -0.03);
      put(plume, trim, turned([[-0.02, 0.05], [0.02, 0.03], [0.06, 0.036]], 4, 10));
      for (const [x, high, far] of [[0, 0.24, 0.36], [-0.06, 0.18, 0.31], [0.06, 0.18, 0.31]] as const) {
        put(plume, x ? cloth : light, strand([
          [0, 0.04, 0], [x * 0.6, high * 0.8, -0.03], [x, high, -far * 0.45], [x * 1.4, high * 0.45, -far * 0.9], [x * 1.5, -0.08, -far],
        ], (t) => 0.018 + 0.05 * sin(min(1, t * 1.1) * PI) ** 0.8, 9, 6));
      }
    }
  } else if (headgear === "nasal") {
    const rim = () => 0.36;
    put(head, steel, surface(26, 7, true, (u, v) => {
      const angle = (u * 2 - 1) * PI;
      const [x, y, z] = skull(s, angle, 0.36 + (PI / 2 - 0.36) * v, 0.028);
      return [x, y + 0.1 * v ** 3, z];
    }));
    put(head, trim, edge(s, 0.032, rim, 0.02));
    for (const side of [0, PI / 2, PI, -PI / 2]) {
      const rib: Triple[] = [];
      for (let i = 0; i <= 5; i++) {
        const [x, y, z] = skull(s, side, 0.36 + (PI / 2 - 0.36) * (i / 5), 0.03);
        rib.push([x, y + 0.1 * (i / 5) ** 3, z]);
      }
      put(head, trim, strand(rib, () => 0.012, 5, 4));
    }
    put(head, steel, strand([[0, 0.11, faceZ(s, 0, 0.1) + 0.036], [0, 0.03, noseZ + 0.042], [0, -0.055, noseZ + 0.066]],
      (t) => 0.021 + 0.012 * t, 6, 8));
    // A horsetail from the point of the helmet.
    plume = new THREE.Group();
    plume.position.set(0, 0.375, 0);
    head.add(plume);
    put(plume, trim, turned([[-0.02, 0.04], [0.03, 0.022], [0.05, 0.03]], 3, 10));
    for (const x of [-0.035, 0, 0.035]) {
      put(plume, cloth, strand([[0, 0.03, 0], [x * 0.7, 0.13, -0.05], [x * 1.6, 0.08, -0.19], [x * 2, -0.08, -0.29], [x * 1.4, -0.22, -0.31]],
        (t) => 0.02 + 0.034 * sin(min(1, t * 1.05) * PI) ** 0.8, 10, 6));
    }
    if (hairdo === "bald") {
      // A mail curtain guards the neck instead of hair.
      put(head, mail, surface(14, 3, false, (u, v) => {
        const angle = PI + (u * 2 - 1) * 1.55;
        const r = 0.262 - 0.012 * sin(v * PI) + 0.006 * sin(u * PI * 7) * (1 - v);
        return [r * sin(angle), 0.095 - 0.3 * (1 - v), r * cos(angle)];
      }));
    } else {
      put(head, hair, cap(s, 0.012, (angle) => 0.5 - 1.05 * smooth(1.3, 1.9, abs(angle)), (angle) => 0.006 * sin(angle * 13)));
    }
  } else if (hairdo !== "bald") {
    // Short hair is a bob on some and cropped on others.
    const long = hairdo !== "short" ? 0.06 : feminine ? 0.42 : 0;
    const rim = (angle: number) => {
      const a = abs(angle);
      return 0.62 - 0.52 * smooth(0.55, 1.15, a) - (0.65 + long) * smooth(feminine ? 1.4 : 1.55, feminine ? 1.75 : 2.1, a);
    };
    const locks = hairdo === "short" ? 0.012 : 0.008;
    put(head, hair, cap(s, 0.032, rim, (angle, v) => locks * sin(angle * 11 + v * 5) * (1 - v) - 0.024 * (1 - smooth(0, 0.18, v)), 38, 6));
    if (hairdo === "short" && !feminine) {
      // Pointed tufts, swept up and to one side.
      const way = kit.rand() < 0.5 ? -1 : 1;
      for (let i = 0; i < 7; i++) {
        const start = way * (0.85 - i * 0.27);
        const row = i % 2;
        put(head, hair, strand([
          skull(s, start, 0.62 + row * 0.22, 0.005), skull(s, start - way * 0.2, 0.86 + row * 0.2, 0.06),
          skull(s, start - way * 0.6, 1.02 + row * 0.16, 0.085), skull(s, start - way * 1.05, 1.0 + row * 0.14, 0.115),
        ], (t) => 0.062 * sqrt(1 - t) * (0.65 + 0.35 * sin(min(1, t * 2) * PI / 2)) + 0.002, 6, 6));
      }
    } else {
      for (const side of both) {
        // Parted hair, swept back over the temples.
        put(head, hair, strand([skull(s, side * 0.08, 0.85, 0.02), skull(s, side * 0.6, 0.62, 0.028), skull(s, side * 1.2, 0.3, 0.03), skull(s, side * 1.8, 0.02, 0.025)],
          (t) => 0.018 + 0.026 * sin(t * PI), 10, 7));
      }
      if (hairdo === "topknot") {
        put(head, cloth, new THREE.TorusGeometry(0.045, 0.018, 6, 14).rotateX(PI / 2 - 0.5), 0, 0.275, -0.1);
        put(head, hair, ball(0.085, 1, 0.85, 1), 0, 0.335, -0.135);
      } else if (hairdo === "braid") {
        for (let i = 0; i < 7; i++) {
          const t = i / 6;
          const x = 0.215 - 0.03 * t;
          const r = 0.05 - 0.014 * t;
          put(head, hair, ball(r, 1.05, 0.85, 1, 8).rotateZ(i % 2 ? 0.5 : -0.5), x, -0.1 - t * 0.33, -0.06 + 0.31 * sin(min(1, t * 1.4) * PI / 2));
        }
        put(head, cloth, ball(0.034, 1, 0.7, 1, 8), 0.185, -0.465, 0.25);
        put(head, hair, ball(0.032, 0.9, 1.5, 0.9, 8), 0.185, -0.51, 0.25);
      }
    }
    // A headband keeps the hair in place, and shows the colour from above.
    put(head, cloth, surface(30, 1, true, (u, v) => skull(s, u * 2 * PI, 0.5 + (v - 0.5) * 0.16 - 0.12 * (1 - cos(u * 2 * PI)), 0.043)));
  }

  /* Cape with the title */
  const cape = new THREE.Group();
  cape.position.set(0, 0.5, -0.262);
  chest.add(cape);
  const [wide2, tall] = [0.56, 0.7];
  const page = kit.page(wide2, tall);
  const hang = (p: THREE.BufferAttribute | THREE.InterleavedBufferAttribute, inward: number) => {
    for (let i = 0; i < p.count; i++) {
      const [x, down] = [p.getX(i), (tall / 2 - p.getY(i)) / tall];
      const across = x / (wide2 / 2);
      p.setX(i, x * (0.93 + 0.17 * down));
      // Rounded over the back, with soft folds towards the hem.
      p.setZ(i, 0.035 * sin(min(1, down * 3) * PI / 2) - 0.05 * across * across * (1 - 0.6 * down) + 0.014 * down * cos(across * PI * 2) - inward);
    }
  };
  hang(page.geometry.attributes.position, 0);
  page.geometry.computeVertexNormals();
  page.position.y = -tall / 2;
  page.rotation.y = PI;
  cape.add(page);
  const lining = new THREE.PlaneGeometry(wide2, tall, 6, 8);
  hang(lining.attributes.position, 0.012);
  // Turned over, so it is seen from the inside and hides the mirrored title.
  lining.index?.array.reverse();
  lining.computeVertexNormals();
  put(cape, padding, lining.rotateY(PI), 0, -tall / 2);
  put(cape, cloth, strand([[-0.28, 0.0, 0.07], [-0.15, 0.015, -0.005], [0, 0.02, -0.02], [0.15, 0.015, -0.005], [0.28, 0.0, 0.07]], () => 0.035, 9, 6));
  for (const side of both) put(cape, trim, ball(0.045, 1, 1, 0.6, 10), side * 0.23, 0.01, -0.005);

  parts.finish((parent, geometry, material) => kit.add(parent, geometry, material));

  const phase = kit.rand() * 6;
  return ({ time, stride, step, hurt }) => {
    const legs = step * abs(sin(stride));
    const breeze = sin(time * 2.1 + phase) * 0.03;
    skirts[0].rotation.x = -legs * 0.85 - breeze * 0.6 - hurt * 0.15;
    skirts[1].rotation.x = legs * 0.55;
    cape.rotation.x = 0.1 + breeze + step * 0.42 + sin(stride * 2 + 1) * step * 0.06 + hurt * 0.25;
    if (plume) plume.rotation.x = -breeze - step * 0.1 + sin(stride * 2) * step * 0.07 - hurt * 0.2;
  };
};
