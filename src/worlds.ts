import * as THREE from "three";
import type { ArenaKind } from "./options";

/** A battleground. It owns the light and scenery; the arena owns the fighters. */
export interface World {
  update(time: number, cheer: number): void;
}

type Updater = (time: number, cheer: number) => void;
type Paint = (ctx: CanvasRenderingContext2D, size: number) => void;

interface Spot {
  x: number;
  y: number;
  z: number;
  turn?: number;
  scale?: number | [number, number, number];
}

const TAU = Math.PI * 2;
const rand = (from: number, to: number) => from + Math.random() * (to - from);
const matte = (color: number, extra: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.95, ...extra });
const glow = (color: number) => new THREE.MeshBasicMaterial({ color });

function paint(size: number, draw: Paint): THREE.CanvasTexture {
  const canvas = createEl("canvas");
  canvas.width = canvas.height = size;
  draw(canvas.getContext("2d")!, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

class Builder {
  readonly updaters: Updater[] = [];
  /** Where the fighting floor ends. */
  readonly edge: number;

  constructor(readonly scene: THREE.Scene, readonly radius: number, readonly calm: boolean) {
    this.edge = radius + 2.6;
  }

  light(sky: number, ground: number, ambient: number, sun: number, strength: number) {
    this.scene.add(new THREE.HemisphereLight(sky, ground, ambient));
    const light = new THREE.DirectionalLight(sun, strength);
    const reach = this.radius + 4;
    light.position.set(6, 14, 7);
    light.castShadow = true;
    light.shadow.mapSize.set(2048, 2048);
    Object.assign(light.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 40 });
    light.shadow.normalBias = 0.03;
    this.scene.add(light);
  }

  /** A gradient all the way round. The fog takes the horizon colour, so the ground melts into it. */
  sky(up: number, horizon: number, down: number, fog?: [near: number, far: number]) {
    const geometry = new THREE.SphereGeometry(90, 32, 24);
    const { position } = geometry.attributes;
    const colors = new Float32Array(position.count * 3);
    const [top, middle, bottom] = [up, horizon, down].map((c) => new THREE.Color(c));
    const color = new THREE.Color();
    for (let i = 0; i < position.count; i++) {
      const height = position.getY(i) / 90;
      color.copy(middle).lerp(height > 0 ? top : bottom, Math.min(1, Math.abs(height) * 1.9));
      color.toArray(colors, i * 3);
    }
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const material = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false });
    this.scene.add(new THREE.Mesh(geometry, material));
    if (fog) this.scene.fog = new THREE.Fog(middle, ...fog);
  }

  floor(draw: Paint, transparent = false) {
    const material = matte(0xffffff, { map: paint(1024, draw), transparent });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(this.edge, 72), material);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);
  }

  /** Endless ground outside the floor. "rise" lifts it into hills, away from the fight. */
  ground(color: number, rise = 0) {
    const geometry = new THREE.RingGeometry(0.01, 85, 72, 48);
    const { position } = geometry.attributes;
    for (let i = 0; i < position.count && rise; i++) {
      const x = position.getX(i);
      const y = position.getY(i);
      const away = Math.min(1, Math.max(0, (Math.hypot(x, y) - this.edge) / 14));
      const wave = 1 + Math.sin(x * 0.21 + 1) * Math.cos(y * 0.17) + 0.4 * Math.sin(x * 0.4 + y * 0.33);
      position.setZ(i, away * Math.max(0, wave) * rise);
    }
    geometry.computeVertexNormals();
    const ground = new THREE.Mesh(geometry, matte(color));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.06;
    ground.receiveShadow = true;
    this.scene.add(ground);
  }

  /** Random places outside the floor, given as distances beyond its edge. */
  around(count: number, from: number, to: number, make: (away: number) => Partial<Spot> = () => ({})): Spot[] {
    return Array.from({ length: count }, (_, i) => {
      const angle = ((i + rand(-0.4, 0.4)) / count) * TAU * (count > 24 ? 7 : 1);
      const away = rand(from, to);
      return {
        x: Math.cos(angle) * (this.edge + away), y: 0, z: Math.sin(angle) * (this.edge + away),
        turn: rand(0, TAU), ...make(away),
      };
    });
  }

  scatter(geometry: THREE.BufferGeometry, material: THREE.Material, spots: Spot[], tints?: number[], lift = 0) {
    const mesh = new THREE.InstancedMesh(geometry, material, spots.length);
    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    spots.forEach(({ x, y, z, turn = 0, scale = 1 }, i) => {
      const [sx, sy, sz] = typeof scale === "number" ? [scale, scale, scale] : scale;
      dummy.position.set(x, y + lift * sy, z);
      dummy.rotation.set(0, turn, 0);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      if (tints) mesh.setColorAt(i, tint.set(tints[i % tints.length]));
    });
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    this.scene.add(mesh);
    return mesh;
  }

  /** The audience: loose pages that hop when something dies. */
  audience(rows: { away: number; y: number; count: number }[]) {
    const seats = rows.flatMap(({ away, y, count }, row) =>
      Array.from({ length: count }, (_, i) => ({ angle: (i / count) * TAU + row * 0.06, r: this.edge + away, y })),
    );
    const crowd = new THREE.InstancedMesh(new THREE.BoxGeometry(0.42, 0.56, 0.05), matte(0xffffff), seats.length);
    const tint = new THREE.Color();
    seats.forEach((_, i) => crowd.setColorAt(i, tint.setHSL(Math.random(), 0.25, rand(0.42, 0.64))));
    crowd.frustumCulled = false;
    this.scene.add(crowd);
    const dummy = new THREE.Object3D();
    this.updaters.push((t, cheer) => {
      seats.forEach(({ angle, r, y }, i) => {
        const hop = Math.abs(Math.sin(t * 7 + i * 1.9)) * cheer * 0.4;
        dummy.position.set(Math.cos(angle) * r, y + 0.3 + hop, Math.sin(angle) * r);
        dummy.rotation.set(0, -angle - Math.PI / 2, Math.sin(t * 2 + i) * 0.08);
        dummy.updateMatrix();
        crowd.setMatrixAt(i, dummy.matrix);
      });
      crowd.instanceMatrix.needsUpdate = true;
    });
  }

  /** Fireflies, sand, embers: soft dots that drift and wrap around. */
  motes(count: number, color: number, size: number, height: number, drift: [number, number, number], opacity = 1) {
    const span = this.edge + 7;
    const start = Array.from({ length: count }, () => [rand(-span, span), rand(0, height), rand(-span, span)]);
    const geometry = new THREE.BufferGeometry();
    const position = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
    geometry.setAttribute("position", position);
    const points = new THREE.Points(geometry, dots(color, size, opacity));
    points.frustumCulled = false;
    this.scene.add(points);
    const wrap = (v: number, low: number, high: number) => low + ((((v - low) % (high - low)) + high - low) % (high - low));
    this.updaters.push((t) => {
      start.forEach(([x, y, z], i) => {
        const sway = Math.sin(t * 0.9 + i) * 0.5;
        position.setXYZ(
          i, wrap(x + drift[0] * t + sway, -span, span), wrap(y + drift[1] * t + sway * 0.3, 0.05, height),
          wrap(z + drift[2] * t + Math.cos(t * 0.7 + i * 2) * 0.5, -span, span),
        );
      });
      position.needsUpdate = true;
    });
  }

  /** Lights on a ring that flicker like fire, or breathe slowly. */
  lamps(count: number, away: number, y: number, colors: number[], power: number, breathe = false) {
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * TAU + 0.3;
      const r = this.edge + away;
      const light = new THREE.PointLight(colors[i % colors.length], power, 12, 1.8);
      light.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
      this.scene.add(light);
      if (this.calm) continue;
      const phase = i * 2.1;
      this.updaters.push((t) => {
        light.intensity = power * (breathe
          ? 1 + Math.sin(t * 1.3 + phase) * 0.25
          : 1 + Math.sin(t * 11 + phase) * 0.12 + Math.sin(t * 23 + phase * 3) * 0.08);
      });
    }
  }

  add(geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    this.scene.add(mesh);
    return mesh;
  }
}

function dots(color: number, size: number, opacity = 1): THREE.PointsMaterial {
  const map = paint(32, (ctx) => {
    const soft = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    soft.addColorStop(0, "#fff");
    soft.addColorStop(0.4, "rgba(255,255,255,.8)");
    soft.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = soft;
    ctx.fillRect(0, 0, 32, 32);
  });
  return new THREE.PointsMaterial({ color, size, map, transparent: true, opacity, depthWrite: false, fog: false });
}

/** Fades a painted floor out towards its rim, so it blends into the ground. */
function fadeEdge(ctx: CanvasRenderingContext2D, size: number, from = 0.86) {
  const half = size / 2;
  const fade = ctx.createRadialGradient(half, half, half * from, half, half, half);
  fade.addColorStop(0, "#000");
  fade.addColorStop(1, "transparent");
  ctx.globalCompositeOperation = "destination-in";
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, size, size);
  ctx.globalCompositeOperation = "source-over";
}

function ring(ctx: CanvasRenderingContext2D, size: number, style: string, width = 9, at = 0.36) {
  ctx.strokeStyle = style;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size * at, 0, TAU);
  ctx.stroke();
}

function speckle(ctx: CanvasRenderingContext2D, size: number, count: number, color: () => string, small: number, big: number) {
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = color();
    ctx.beginPath();
    ctx.ellipse(rand(0, size), rand(0, size), rand(small, big), rand(small, big) * 0.6, rand(0, 3), 0, TAU);
    ctx.fill();
  }
}

/** Round paving, used where someone built the arena. */
function paving(grout: string, slab: () => string): Paint {
  return (ctx, size) => {
    ctx.fillStyle = grout;
    ctx.fillRect(0, 0, size, size);
    ctx.save();
    ctx.translate(size / 2, size / 2);
    const rings = 8;
    const width = size / 2 / rings;
    for (let r = 0; r < rings; r++) {
      const slabs = Math.max(6, r * 7);
      const offset = Math.random() * 6;
      const gap = 3 / Math.max(width, r * width);
      for (let s = 0; s < slabs; s++) {
        const a = offset + (s / slabs) * TAU;
        const b = offset + ((s + 1) / slabs) * TAU;
        ctx.fillStyle = slab();
        ctx.beginPath();
        ctx.arc(0, 0, (r + 1) * width - 2, a + gap, b - gap);
        ctx.arc(0, 0, r * width + 2, b - gap, a + gap, true);
        ctx.fill();
      }
    }
    ctx.restore();
  };
}

// ------------------------------------------------------------------ places

function colosseum(b: Builder) {
  const { scene, edge, radius } = b;
  const night = new THREE.Color(0x191428);
  scene.background = night;
  scene.fog = new THREE.Fog(night, radius * 3 + 8, radius * 6 + 22);
  b.light(0xb4acea, 0x6b4c38, 2, 0xfff0d8, 2.2);
  const stones = paving("#4d4258", () => `hsl(${rand(28, 42)} ${rand(14, 22)}% ${rand(50, 61)}%)`);
  b.floor((ctx, size) => {
    stones(ctx, size);
    ring(ctx, size, "rgba(150,50,45,.6)");
  });

  const stone = matte(0x6c6279);
  const dark = matte(0x3f384c);
  const wall = matte(0x5d546b, { side: THREE.DoubleSide });
  b.add(new THREE.CylinderGeometry(edge, edge, 0.9, 72, 1, true), wall, 0, 0.45, 0).receiveShadow = true;
  for (let tier = 0; tier < 3; tier++) {
    const inner = edge + tier * 1.3;
    const step = b.add(new THREE.RingGeometry(inner, inner + 1.32, 72), tier % 2 ? stone : dark, 0, 0.9 + tier * 0.55, 0);
    step.rotation.x = -Math.PI / 2;
    b.add(new THREE.CylinderGeometry(inner + 1.3, inner + 1.3, 0.55, 72, 1, true), wall, 0, 1.18 + tier * 0.55, 0);
  }
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * TAU + 0.3;
    const [x, z] = [Math.cos(angle) * (edge + 0.1), Math.sin(angle) * (edge + 0.1)];
    b.add(new THREE.CylinderGeometry(0.26, 0.34, 2.3, 10), stone, x, 1.15, z).castShadow = true;
    b.add(new THREE.ConeGeometry(0.2, 0.62, 8), glow(0xffa234), x, 2.62, z);
  }
  b.lamps(6, -0.5, 2.9, [0xff8a3a], 22);
  b.audience([0, 1, 2].map((tier) => ({ away: 0.65 + tier * 1.3, y: 0.9 + tier * 0.55, count: 54 })));
}

function woods(b: Builder) {
  const { radius } = b;
  b.sky(0x4c8fc4, 0xbfd9b4, 0x6d9150, [radius * 3 + 12, radius * 5 + 48]);
  b.light(0xd8ecff, 0x5b7a3c, 1.7, 0xfff0c4, 2.5);
  b.ground(0x5c8a3c, 0.5);
  b.floor((ctx, size) => {
    ctx.fillStyle = "#8a6f47";
    ctx.fillRect(0, 0, size, size);
    speckle(ctx, size, 1500, () => `hsl(${rand(28, 40)} ${rand(26, 40)}% ${rand(34, 48)}%)`, 4, 22);
    speckle(ctx, size, 900, () => `hsl(${rand(80, 105)} 42% ${rand(28, 42)}%)`, 2, 9);
    speckle(ctx, size, 220, () => `hsl(${rand(18, 42)} 70% ${rand(42, 56)}%)`, 3, 7);
    ring(ctx, size, "rgba(238,226,190,.45)", 7);
    fadeEdge(ctx, size, 0.76);
  }, true);

  // Trees grow taller further out, so the ones closest never hide the fight.
  const tree = (away: number) => ({ scale: 0.55 + away * 0.055 + rand(0, 0.2) });
  const pines = b.around(64, 2.2, 24, tree);
  const bark = matte(0x6b4a2f);
  b.scatter(new THREE.CylinderGeometry(0.16, 0.24, 1.3, 7), bark, pines, undefined, 0.6);
  const needles = matte(0xffffff, { flatShading: true });
  const greens = [0x2f6b3a, 0x3b7d42, 0x27593a, 0x4a8a45];
  b.scatter(new THREE.ConeGeometry(1.25, 1.7, 8), needles, pines, greens, 1.8);
  b.scatter(new THREE.ConeGeometry(0.98, 1.5, 8), needles, pines, greens, 2.7);
  b.scatter(new THREE.ConeGeometry(0.65, 1.3, 8), needles, pines, greens, 3.5);
  const oaks = b.around(20, 3, 20, tree);
  b.scatter(new THREE.CylinderGeometry(0.2, 0.32, 2, 7), bark, oaks, undefined, 0.9);
  b.scatter(new THREE.IcosahedronGeometry(1.5, 1), needles, oaks, [0x6f9f3d, 0x89a83f, 0xc98a35, 0x5a9143], 2.8);

  b.scatter(new THREE.ConeGeometry(0.07, 0.42, 4), matte(0x7fb04a), b.around(420, -0.7, 9, () => ({ scale: rand(0.6, 1.4) })), undefined, 0.18);
  const caps = b.around(22, -0.5, 1.2, () => ({ scale: rand(0.7, 1.7) }));
  b.scatter(new THREE.CylinderGeometry(0.06, 0.08, 0.24, 7), matte(0xf2e8d5), caps, undefined, 0.12);
  b.scatter(new THREE.SphereGeometry(0.18, 12, 6, 0, TAU, 0, Math.PI / 2), matte(0xd2402f), caps, [0xd2402f, 0xe0862f], 0.22);
  const stumps = b.around(16, 0.9, 1.7, () => ({ scale: rand(0.8, 1.2) }));
  b.scatter(new THREE.CylinderGeometry(0.42, 0.5, 0.45, 10), bark, stumps, undefined, 0.2);
  b.motes(70, 0xfff2a0, 0.2, 4.5, [0.25, 0.08, 0.1], 0.9);
  b.audience([{ away: 0.6, y: 0, count: 38 }, { away: 1.9, y: 0.05, count: 40 }]);
}

function desert(b: Builder) {
  const { radius, edge } = b;
  b.sky(0x4a97d6, 0xf4dcae, 0xdcb173, [radius * 3 + 14, radius * 5 + 52]);
  b.light(0xfff2d9, 0xc98f4e, 1.35, 0xffedc2, 2.7);
  b.ground(0xdfb06a, 2);
  b.floor((ctx, size) => {
    ctx.fillStyle = "#e0b471";
    ctx.fillRect(0, 0, size, size);
    ctx.lineWidth = 5;
    for (let y = -40; y < size; y += 26) {
      ctx.strokeStyle = `rgba(${Math.random() > 0.5 ? "255,226,165" : "176,124,62"},.35)`;
      ctx.beginPath();
      for (let x = 0; x <= size; x += 32) ctx.lineTo(x, y + Math.sin(x * 0.013 + y * 0.02) * 20);
      ctx.stroke();
    }
    speckle(ctx, size, 260, () => `hsl(33 ${rand(30, 45)}% ${rand(42, 60)}%)`, 2, 6);
    ring(ctx, size, "rgba(140,72,40,.55)", 9);
    fadeEdge(ctx, size);
  }, true);

  // What is left of an old arena.
  const sandstone = matte(0xffffff, { flatShading: true });
  const tones = [0xd9a866, 0xc99757, 0xe2b97c];
  const columns = b.around(9, 0.5, 0.9, () => ({ scale: [1, rand(0.35, 1.15), 1] as [number, number, number] }));
  b.scatter(new THREE.CylinderGeometry(0.34, 0.4, 2.4, 9), sandstone, columns, tones, 1.2);
  b.scatter(new THREE.BoxGeometry(1.1, 0.35, 1.1), sandstone, columns.map((c) => ({ ...c, scale: 1 })), tones, 0.15);
  b.scatter(new THREE.DodecahedronGeometry(0.5), sandstone, b.around(34, 0.6, 14, () => ({ scale: rand(0.3, 1.5) })), tones, 0.2);

  const green = matte(0x4f8a4a);
  const cacti = b.around(17, 2.4, 13, () => ({ scale: rand(0.7, 1.25) }));
  b.scatter(new THREE.CapsuleGeometry(0.26, 1.7, 4, 10), green, cacti, undefined, 1.1);
  for (const side of [-1, 1]) {
    const across = new THREE.CapsuleGeometry(0.15, 0.5, 4, 8).rotateZ(Math.PI / 2).translate(side * 0.42, side * 0.18, 0);
    const up = new THREE.CapsuleGeometry(0.15, 0.6, 4, 8).translate(side * 0.72, 0.36 + side * 0.18, 0);
    b.scatter(across, green, cacti, undefined, 1.1);
    b.scatter(up, green, cacti, undefined, 1.1);
  }
  for (const [angle, size] of [[0.4, 15], [0.75, 10], [2.7, 12], [4.4, 17]]) {
    const pyramid = b.add(
      new THREE.ConeGeometry(size, size * 0.85, 4), matte(0xd6a25e, { flatShading: true }),
      Math.cos(angle) * (edge + 38), size * 0.35, Math.sin(angle) * (edge + 38),
    );
    pyramid.rotation.y = angle;
  }
  b.motes(150, 0xffe7b8, 0.13, 3.2, [2.6, 0.05, 0.9], 0.65);
  b.audience([{ away: 1.3, y: 0.05, count: 44 }, { away: 2.5, y: 0.3, count: 46 }]);
}

function sky(b: Builder) {
  const { scene, edge } = b;
  b.sky(0x070a20, 0x32306f, 0x0a0c26);
  b.light(0xa9b6ff, 0x3b3570, 1.9, 0xdfe6ff, 2.4);
  b.floor((ctx, size) => {
    const deep = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    deep.addColorStop(0, "#6a6fc0");
    deep.addColorStop(1, "#33366f");
    ctx.fillStyle = deep;
    ctx.fillRect(0, 0, size, size);
    speckle(ctx, size, 420, () => `rgba(255,255,255,${rand(0.2, 0.9)})`, 1, 3);
    // Constellations, drawn as short chains of stars.
    for (let c = 0; c < 9; c++) {
      let [x, y] = [rand(180, size - 180), rand(180, size - 180)];
      for (let i = 0; i < 5; i++) {
        const [nx, ny] = [x + rand(-90, 90), y + rand(-90, 90)];
        ctx.strokeStyle = "rgba(214,222,255,.4)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(nx, ny);
        ctx.stroke();
        ctx.fillStyle = "#fff6cf";
        ctx.beginPath();
        ctx.arc(nx, ny, 7, 0, TAU);
        ctx.fill();
        [x, y] = [nx, ny];
      }
    }
    ring(ctx, size, "rgba(255,226,150,.75)", 7);
    ring(ctx, size, "rgba(255,226,150,.9)", 14, 0.488);
  });
  // The floor is the top of a floating rock.
  const rock = matte(0x4a4580, { flatShading: true });
  b.add(new THREE.CylinderGeometry(edge, edge * 0.93, 0.7, 40, 1, true), rock, 0, -0.36, 0);
  b.add(new THREE.CylinderGeometry(edge * 0.93, 0.6, edge * 0.8, 14, 3), rock, 0, -0.7 - edge * 0.4, 0);

  const stars = (count: number, size: number, color: number) => {
    const position = new Float32Array(count * 3);
    const at = new THREE.Vector3();
    for (let i = 0; i < count; i++) at.randomDirection().multiplyScalar(rand(62, 84)).toArray(position, i * 3);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(position, 3));
    const points = new THREE.Points(geometry, dots(color, size));
    scene.add(points);
    b.updaters.push((t) => (points.rotation.y = t * 0.006));
  };
  stars(1300, 0.85, 0xffffff);
  stars(300, 1.6, 0xbfd0ff);
  stars(100, 2.1, 0xffe3a6);

  b.add(new THREE.SphereGeometry(6, 32, 24), glow(0xfff3cf), -48, 7, -40);
  b.add(new THREE.SphereGeometry(3.4, 28, 20), matte(0xd98a6a, { emissive: 0x5a2c22 }), 50, 5, 26);
  const halo = b.add(
    new THREE.RingGeometry(4.4, 6.4, 48),
    new THREE.MeshBasicMaterial({ color: 0xe9c79c, side: THREE.DoubleSide, transparent: true, opacity: 0.7 }), 50, 5, 26,
  );
  halo.rotation.set(1.25, 0.3, 0);

  const cloud = matte(0xc9cdf5, { emissive: 0x2c2c5c });
  const puffs = b.around(26, 1.4, 2.3).flatMap((spot) =>
    [-0.8, 0, 0.8].map((d, i) => ({
      ...spot, x: spot.x + Math.cos(spot.turn ?? 0) * d, z: spot.z + Math.sin(spot.turn ?? 0) * d, y: -0.35,
      scale: [1.1, i === 1 ? 0.62 : 0.42, 0.95] as [number, number, number],
    })),
  );
  b.scatter(new THREE.SphereGeometry(0.9, 14, 10), cloud, puffs);
  const far = b.around(30, 7, 34, () => ({ y: rand(-9, -2), scale: [rand(2, 5), rand(0.6, 1.2), rand(1.5, 3)] as [number, number, number] }));
  b.scatter(new THREE.SphereGeometry(0.9, 12, 8), cloud, far);

  if (!b.calm) {
    for (let i = 0; i < 3; i++) {
      const trail = b.add(new THREE.CylinderGeometry(0.02, 0.13, 5, 6), glow(0xffffff), 0, -99, 0);
      const angle = i * 2.3;
      trail.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), new THREE.Vector3(-Math.sin(angle), -0.45, Math.cos(angle)).normalize());
      b.updaters.push((t) => {
        const p = ((t + i * 2.4) % 7) / 0.9;
        trail.visible = p < 1;
        const along = p * 40 - 20;
        trail.position.set(Math.cos(angle) * 48 - Math.sin(angle) * along, 9 - along * 0.45, Math.sin(angle) * 48 + Math.cos(angle) * along);
      });
    }
  }
  b.motes(60, 0xffeab0, 0.16, 5, [0.1, 0.25, 0.1], 0.9);
  b.audience([{ away: 1.7, y: 0.12, count: 50 }]);
}

function underground(b: Builder) {
  const { radius, edge } = b;
  b.sky(0x08060d, 0x221a2e, 0x120c18, [radius * 2 + 12, radius * 4 + 34]);
  b.light(0x9d93c9, 0x5c3a2a, 1.75, 0xe4e0ff, 1.7);
  b.ground(0x4b4152, 1.4);
  const slabs = paving("#2c2533", () => `hsl(${rand(255, 285)} ${rand(7, 13)}% ${rand(36, 47)}%)`);
  b.floor((ctx, size) => {
    slabs(ctx, size);
    speckle(ctx, size, 300, () => `rgba(20,14,26,${rand(0.15, 0.4)})`, 4, 20);
    ring(ctx, size, "rgba(110,240,225,.6)", 7);
  });

  // A lava moat keeps everyone in.
  const lava = new THREE.MeshBasicMaterial({ color: 0xff6a1f });
  b.add(new THREE.RingGeometry(edge - 0.02, edge + 1.1, 72), lava, 0, -0.02, 0).rotation.x = -Math.PI / 2;
  const hot = new THREE.Color(0xff8a2b);
  const cool = new THREE.Color(0xe2440f);
  b.updaters.push((t) => lava.color.lerpColors(cool, hot, 0.5 + Math.sin(t * 1.6) * 0.5));

  const rock = matte(0xffffff, { flatShading: true });
  const greys = [0x5a4e63, 0x4a4054, 0x6a5a70];
  const spikes = b.around(74, 2.8, 24, (away) => ({
    scale: [rand(0.7, 1.5), 0.5 + away * 0.075 + rand(0, 0.5), rand(0.7, 1.5)] as [number, number, number],
  }));
  b.scatter(new THREE.ConeGeometry(0.75, 3, 7), rock, spikes, greys, 1.4);
  b.scatter(new THREE.DodecahedronGeometry(0.6), rock, b.around(40, 1.4, 12, () => ({ scale: rand(0.5, 1.8) })), greys, 0.2);

  const colors = [0x54f0e0, 0xc06bff, 0x6b9bff];
  colors.forEach((color) => {
    const gem = matte(color, { emissive: color, emissiveIntensity: 0.75, roughness: 0.25, flatShading: true });
    const spots = b.around(9, 1.5, 6).flatMap((spot) =>
      [0, 1, 2].map(() => ({
        ...spot, x: spot.x + rand(-0.4, 0.4), z: spot.z + rand(-0.4, 0.4), turn: rand(0, TAU),
        scale: [1, rand(1.4, 4), 1] as [number, number, number],
      })),
    );
    b.scatter(new THREE.OctahedronGeometry(0.26), gem, spots, undefined, 0.2);
  });
  b.lamps(6, 1, 1.6, [0x54f0e0, 0xff7a30, 0xc06bff], 24, true);

  if (!b.calm) {
    const wing = matte(0x1a1420, { side: THREE.DoubleSide });
    for (let i = 0; i < 7; i++) {
      const bat = new THREE.Group();
      const wings = [-1, 1].map((side) => {
        const shape = new THREE.BufferGeometry();
        shape.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, -0.14, side * 0.62, 0.08, -0.05, 0, 0, 0.2], 3));
        shape.computeVertexNormals();
        const mesh = new THREE.Mesh(shape, wing);
        bat.add(mesh);
        return mesh;
      });
      b.scene.add(bat);
      const r = edge + rand(-1, 4);
      const speed = rand(0.35, 0.6);
      b.updaters.push((t) => {
        const angle = t * speed + i * 0.9;
        bat.position.set(Math.cos(angle) * r, 3.6 + Math.sin(t * 1.3 + i) * 0.7, Math.sin(angle) * r);
        bat.rotation.y = -angle;
        wings.forEach((w, side) => (w.rotation.z = Math.sin(t * 17 + i) * 0.7 * (side ? 1 : -1)));
      });
    }
  }
  b.motes(90, 0xff9a45, 0.14, 5, [0.1, 0.7, 0.1], 0.9);
  b.audience([{ away: 1.7, y: 0.05, count: 46 }, { away: 2.9, y: 0.25, count: 46 }]);
}

const PLACES: Record<ArenaKind, (b: Builder) => void> = { colosseum, woods, desert, sky, underground };

export function createWorld(kind: ArenaKind, scene: THREE.Scene, radius: number, calm: boolean): World {
  const builder = new Builder(scene, radius, calm);
  PLACES[kind](builder);
  return { update: (time, cheer) => builder.updaters.forEach((update) => update(time, cheer)) };
}
