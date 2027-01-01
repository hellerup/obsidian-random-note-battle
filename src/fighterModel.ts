import * as THREE from "three";
import { isRanged, type WeaponKind } from "./options";
import type { Pose } from "./heroes/rig";
import type { Fighter } from "./sim";

const PAGE_W = 1.15;
const PAGE_H = 1.5;
const INK = "#2b2433";

export interface FighterModel {
  root: THREE.Group;
  /** Everything that leans, squashes and hops, leaving root for position and facing. */
  body: THREE.Group;
  /** The hand with the weapon in it. */
  sword: THREE.Group;
  weapon: WeaponKind;
  /** What a ranged weapon is loaded with. */
  ammo: THREE.Object3D | null;
  shield: THREE.Group;
  legs: THREE.Object3D[];
  flash: THREE.MeshStandardMaterial[];
  color: THREE.Color;
  height: number;
  /** Moves the joints of a character. Paper notes have none. */
  pose?: (pose: Pose) => void;
}

export const fighterColor = (index: number) =>
  new THREE.Color().setHSL((0.02 + index * 0.618034) % 1, 0.72, 0.55);

function wrap(ctx: CanvasRenderingContext2D, text: string, width: number, maxLines: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    let rest = word;
    while (rest) {
      const joined = line ? `${line} ${rest}` : rest;
      if (ctx.measureText(joined).width <= width) {
        line = joined;
        rest = "";
      } else if (line) {
        lines.push(line);
        line = "";
      } else {
        // One word wider than the page: break it.
        let cut = rest.length - 1;
        while (cut > 1 && ctx.measureText(rest.slice(0, cut)).width > width) cut--;
        lines.push(rest.slice(0, cut));
        rest = rest.slice(cut);
      }
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] = `${lines[maxLines - 1].slice(0, -1)}…`;
  }
  return lines;
}

/** The page itself: coloured header, a face, the note title, then scribbled lines. */
function pageTexture(name: string, color: THREE.Color): THREE.CanvasTexture {
  const canvas = createEl("canvas");
  canvas.width = 384;
  canvas.height = 500;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#f6ecd2";
  ctx.fillRect(0, 0, 384, 500);
  ctx.fillStyle = `#${color.getHexString()}`;
  ctx.fillRect(0, 0, 384, 34);

  ctx.strokeStyle = INK;
  ctx.lineCap = "round";
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(92, 84);
  ctx.lineTo(160, 108);
  ctx.moveTo(292, 84);
  ctx.lineTo(224, 108);
  ctx.stroke();
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(192, 254, 32, Math.PI * 1.2, Math.PI * 1.8);
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.textAlign = "center";
  const long = name.length > 45;
  const size = long ? 29 : name.length > 22 ? 36 : 46;
  ctx.font = `700 ${size}px Georgia, serif`;
  const lines = wrap(ctx, name, 336, long ? 5 : 3);
  lines.forEach((line, i) => ctx.fillText(line, 192, 304 + i * size * 1.08));

  ctx.strokeStyle = "rgba(43,36,51,.28)";
  ctx.lineWidth = 6;
  for (let y = 304 + lines.length * size * 1.08; y < 480; y += 24) {
    ctx.beginPath();
    ctx.moveTo(44, y);
    ctx.lineTo(y + 24 < 480 ? 340 : 210, y);
    ctx.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/** The back of the page, so a fighter is still recognisable when it faces away. */
export function backTexture(name: string, color: THREE.Color): THREE.CanvasTexture {
  const canvas = createEl("canvas");
  canvas.width = 384;
  canvas.height = 500;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = `#${color.getHexString()}`;
  ctx.fillRect(0, 0, 384, 500);
  ctx.strokeStyle = "rgba(255,255,255,.55)";
  ctx.lineWidth = 8;
  ctx.strokeRect(24, 24, 336, 452);
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  const size = name.length > 45 ? 36 : name.length > 22 ? 44 : 56;
  ctx.font = `700 ${size}px Georgia, serif`;
  const lines = wrap(ctx, name, 300, name.length > 45 ? 8 : 4);
  // An outline keeps the title readable on light colours.
  ctx.strokeStyle = "rgba(30,22,40,.75)";
  ctx.lineWidth = 9;
  ctx.lineJoin = "round";
  lines.forEach((line, i) => {
    const y = 262 + (i - (lines.length - 1) / 2) * size * 1.1;
    ctx.strokeText(line, 192, y);
    ctx.fillText(line, 192, y);
  });
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function mesh(geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geometry, material);
  m.position.set(x, y, z);
  m.castShadow = true;
  return m;
}

export function buildShield(color: THREE.Color): THREE.Group {
  const shield = new THREE.Group();
  const rim = new THREE.MeshStandardMaterial({ color: 0xb9c2cc, metalness: 0.7, roughness: 0.35 });
  const paint = new THREE.MeshStandardMaterial({ color, roughness: 0.8 });
  const disc = mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.06, 24), rim, 0, 0, 0.1);
  const face = mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.08, 24), paint, 0, 0, 0.11);
  disc.rotation.x = face.rotation.x = Math.PI / 2;
  shield.add(disc, face, mesh(new THREE.SphereGeometry(0.08, 12, 8), rim, 0, 0, 0.16));
  return shield;
}

/** Points along +z, the way fighters face. */
export function buildProjectile(kind: WeaponKind, color: THREE.Color): THREE.Group {
  const g = new THREE.Group();
  if (kind === "wand") {
    const bright = new THREE.MeshBasicMaterial({ color: color.clone().lerp(new THREE.Color(0xffffff), 0.45) });
    g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.15, 1), bright));
    const halo = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.4, depthWrite: false });
    g.add(new THREE.Mesh(new THREE.SphereGeometry(0.25, 14, 10), halo));
    return g;
  }
  const length = kind === "bow" ? 0.95 : 0.6;
  const wood = new THREE.MeshStandardMaterial({ color: 0xc79a5b, roughness: 0.7 });
  const steel = new THREE.MeshStandardMaterial({ color: 0xe6ecf2, metalness: 0.6, roughness: 0.3 });
  const feather = new THREE.MeshStandardMaterial({ color, roughness: 0.7 });
  g.add(mesh(new THREE.CylinderGeometry(0.025, 0.025, length, 6).rotateX(Math.PI / 2), wood));
  g.add(mesh(new THREE.ConeGeometry(0.065, 0.17, 6).rotateX(Math.PI / 2), steel, 0, 0, length / 2 + 0.06));
  for (const turn of [0, Math.PI / 2]) {
    g.add(mesh(new THREE.BoxGeometry(0.17, 0.012, 0.18).rotateZ(turn), feather, 0, 0, -length / 2 + 0.08));
  }
  return g;
}

export function buildRanged(kind: WeaponKind, color: THREE.Color): { weapon: THREE.Group; ammo: THREE.Object3D } {
  const weapon = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({ color: 0x8a5630, roughness: 0.7 });
  const accent = new THREE.MeshStandardMaterial({ color, roughness: 0.5 });
  const string = new THREE.MeshStandardMaterial({ color: 0xf5efe0, roughness: 0.6 });
  const ammo = buildProjectile(kind, color);
  const holder = new THREE.Group();
  holder.add(ammo);
  weapon.add(holder);
  if (kind === "wand") {
    weapon.add(mesh(new THREE.CylinderGeometry(0.035, 0.055, 1.05, 8), wood, 0, 0.32, 0));
    weapon.add(mesh(new THREE.TorusGeometry(0.11, 0.03, 8, 18), accent, 0, 0.86, 0));
    holder.position.y = 1.02;
    holder.scale.setScalar(0.75);
  } else if (kind === "bow") {
    const arc = Math.PI * 0.86;
    const limbs = mesh(new THREE.TorusGeometry(0.62, 0.04, 8, 24, arc).rotateZ(-arc / 2).rotateY(-Math.PI / 2), wood, 0, 0, -0.5);
    const half = 0.62 * Math.sin(arc / 2);
    weapon.add(limbs, mesh(new THREE.CylinderGeometry(0.01, 0.01, half * 2, 4), string, 0, 0, -0.5 + 0.62 * Math.cos(arc / 2)));
    weapon.add(mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.22, 8), accent, 0, 0, 0.12));
    holder.position.set(0, 0.04, 0.05);
  } else {
    weapon.add(mesh(new THREE.BoxGeometry(0.11, 0.12, 0.95), wood, 0, 0.05, 0.12));
    const arc = Math.PI * 0.6;
    weapon.add(mesh(new THREE.TorusGeometry(0.5, 0.04, 8, 20, arc).rotateX(Math.PI / 2).rotateY(arc / 2 - Math.PI / 2), accent, 0, 0.1, 0.02));
    weapon.add(mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.8, 4).rotateZ(Math.PI / 2), string, 0, 0.1, 0.3));
    holder.position.set(0, 0.16, 0.3);
  }
  return { weapon, ammo };
}

export function buildWeapon(kind: WeaponKind, color: THREE.Color): THREE.Group {
  const g = new THREE.Group();
  const steel = new THREE.MeshStandardMaterial({ color: 0xdfe6ee, metalness: 0.75, roughness: 0.28 });
  const wood = new THREE.MeshStandardMaterial({ color: 0x74492a, roughness: 0.8 });
  const accent = new THREE.MeshStandardMaterial({ color, roughness: 0.5 });
  if (kind === "sword") {
    g.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.28, 8), wood, 0, 0, 0));
    g.add(mesh(new THREE.BoxGeometry(0.34, 0.06, 0.08), accent, 0, 0.16, 0));
    g.add(mesh(new THREE.BoxGeometry(0.11, 0.86, 0.03), steel, 0, 0.6, 0));
    const tip = mesh(new THREE.ConeGeometry(0.078, 0.18, 4), steel, 0, 1.12, 0);
    tip.scale.z = 0.3;
    tip.rotation.y = Math.PI / 4;
    g.add(tip);
  } else if (kind === "axe") {
    g.add(mesh(new THREE.CylinderGeometry(0.035, 0.045, 1.05, 8), wood, 0, 0.35, 0));
    const blade = mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.05, 20, 1, false, 0, Math.PI), steel, 0.02, 0.72, 0);
    blade.rotation.x = Math.PI / 2;
    g.add(blade);
  } else if (kind === "hammer") {
    g.add(mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.95, 8), wood, 0, 0.3, 0));
    g.add(mesh(new THREE.BoxGeometry(0.46, 0.27, 0.27), steel, 0, 0.82, 0));
    g.add(mesh(new THREE.BoxGeometry(0.1, 0.3, 0.3), accent, 0, 0.82, 0));
  } else if (kind === "dagger") {
    g.add(mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.22, 8), wood, 0, 0, 0));
    g.add(mesh(new THREE.BoxGeometry(0.22, 0.045, 0.07), accent, 0, 0.12, 0));
    g.add(mesh(new THREE.ConeGeometry(0.075, 0.55, 4).scale(1, 1, 0.35), steel, 0, 0.41, 0));
  } else {
    // A giant pencil, because these are notes after all.
    const yellow = new THREE.MeshStandardMaterial({ color: 0xf2b632, roughness: 0.55 });
    const bare = new THREE.MeshStandardMaterial({ color: 0xe8c79a, roughness: 0.8 });
    const lead = new THREE.MeshStandardMaterial({ color: 0x26222c });
    const eraser = new THREE.MeshStandardMaterial({ color: 0xe57f8d });
    g.add(mesh(new THREE.CylinderGeometry(0.075, 0.075, 1, 6), yellow, 0, 0.35, 0));
    g.add(mesh(new THREE.CylinderGeometry(0.03, 0.075, 0.18, 6), bare, 0, 0.94, 0));
    g.add(mesh(new THREE.ConeGeometry(0.03, 0.08, 6), lead, 0, 1.07, 0));
    g.add(mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.12, 8), eraser, 0, -0.2, 0));
  }
  return g;
}

export function buildFighter(fighter: Fighter, index: number, size: number, weapon: WeaponKind): FighterModel {
  const color = fighterColor(index);
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  root.scale.setScalar(size);

  const paper = new THREE.MeshStandardMaterial({ color: 0xe9dcbb, roughness: 0.9 });
  const front = new THREE.MeshStandardMaterial({ map: pageTexture(fighter.name, color), roughness: 0.85 });
  const back = new THREE.MeshStandardMaterial({ color, roughness: 0.8 });
  const cover = new THREE.MeshStandardMaterial({ map: backTexture(fighter.name, color), roughness: 0.8 });
  const page = new THREE.BoxGeometry(PAGE_W, PAGE_H, 0.07, 10, 8, 1);
  // Curl the page a little so it reads as paper instead of a plank.
  const p = page.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    p.setZ(i, p.getZ(i) - x * x * 0.32 - Math.max(0, y) ** 2 * 0.12);
  }
  page.computeVertexNormals();
  const pageMesh = new THREE.Mesh(page, [paper, paper, paper, paper, front, cover]);
  pageMesh.position.y = 0.42 + PAGE_H / 2;
  pageMesh.castShadow = true;
  body.add(pageMesh);

  const white = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 });
  const ink = new THREE.MeshStandardMaterial({ color: 0x1d1826, roughness: 0.3 });
  for (const side of [-1, 1]) {
    const eye = mesh(new THREE.SphereGeometry(0.125, 16, 12), white, side * 0.2, 1.46, 0.02);
    eye.scale.z = 0.6;
    body.add(eye, mesh(new THREE.SphereGeometry(0.058, 10, 8), ink, side * 0.18, 1.45, 0.085));
  }

  const limb = new THREE.MeshStandardMaterial({ color: 0x3a3145, roughness: 0.8 });
  const legs = [-1, 1].map((side) => {
    const leg = new THREE.Group();
    leg.position.set(side * 0.25, 0.46, 0);
    leg.add(mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.4, 8), limb, 0, -0.2, 0));
    leg.add(mesh(new THREE.BoxGeometry(0.17, 0.11, 0.3), back, 0, -0.4, 0.06));
    body.add(leg);
    return leg;
  });

  const sword = new THREE.Group();
  sword.position.set(-PAGE_W / 2 - 0.08, 1.02, 0.1);
  sword.add(mesh(new THREE.SphereGeometry(0.1, 12, 10), limb));
  const ranged = isRanged(weapon) ? buildRanged(weapon, color) : null;
  const held = ranged?.weapon ?? buildWeapon(weapon, color);
  held.scale.setScalar(1.05);
  sword.add(held);
  body.add(sword);

  const shield = new THREE.Group();
  shield.position.set(PAGE_W / 2 + 0.08, 0.98, 0.14);
  shield.add(mesh(new THREE.SphereGeometry(0.1, 12, 10), limb));
  if (fighter.ac >= 14) shield.add(buildShield(color));
  body.add(shield);

  return { root, body, sword, weapon, ammo: ranged?.ammo ?? null, shield, legs, flash: [paper, front, cover], color, height: 2.05 * size };
}
