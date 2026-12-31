import * as THREE from "three";
import { buildFighter, type FighterModel } from "./fighterModel";
import type { Battle, BattleEvent } from "./sim";

interface Actor {
  model: FighterModel;
  pos: THREE.Vector3;
  velocity: THREE.Vector3;
  angle: number;
  facing: number;
  hp: number;
  alive: boolean;
  opponent: number;
  action: { event: BattleEvent; from: THREE.Vector3 } | null;
  struckAt: number;
  dodgedAt: number;
  diedAt: number;
  spin: THREE.Vector3;
  stride: number;
  label: HTMLElement;
  bar: HTMLElement;
}

interface Popup {
  el: HTMLElement;
  at: THREE.Vector3;
  born: number;
}

export interface ArenaCallbacks {
  onEvent(event: BattleEvent): void;
  onEnd(): void;
}

const PARTICLES = 500;
const PARCHMENT = new THREE.Color(0xf3e7c8);
const SPARK = new THREE.Color(0xffc044);
const RECOVER = 0.28;

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (x: number) => x * x * (3 - 2 * x);
const damp = (from: number, to: number, rate: number, dt: number) => to + (from - to) * Math.exp(-rate * dt);
const turn = (from: number, to: number, rate: number, dt: number) =>
  from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) * (1 - Math.exp(-rate * dt));

export class Arena {
  private readonly win: Window;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(42, 1, 0.1, 120);
  private readonly renderer: THREE.WebGLRenderer;
  private readonly overlay: HTMLElement;
  private readonly observer: ResizeObserver;
  private readonly actors: Actor[];
  private readonly calm: boolean;
  private readonly radius: number;
  private readonly flames: { light: THREE.PointLight; flame: THREE.Mesh; phase: number }[] = [];
  private crowd!: THREE.InstancedMesh;
  private cheer = 0;
  private particles!: THREE.InstancedMesh;
  private readonly bits = Array.from({ length: PARTICLES }, () => ({
    pos: new THREE.Vector3(0, -10, 0), vel: new THREE.Vector3(), rot: new THREE.Euler(),
    life: 0, size: 0, gravity: 9,
  }));
  private nextBit = 0;
  private popups: Popup[] = [];
  private raf = 0;
  private last = 0;
  private time = 0;
  private started = 0;
  private resolved = 0;
  private ended = false;
  private shake = 0;
  private orbit = Math.random() * Math.PI * 2;
  private readonly focus = new THREE.Vector3(0, 1, 0);
  private distance: number;
  private confettiAt = 0;
  private disposed = false;

  constructor(
    private readonly container: HTMLElement,
    private readonly battle: Battle,
    private readonly callbacks: ArenaCallbacks,
  ) {
    const doc = container.ownerDocument;
    this.win = doc.defaultView ?? window;
    this.calm = this.win.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Created first: this is the call that throws when WebGL is unavailable.
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(2, this.win.devicePixelRatio));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.domElement.className = "nb-canvas";
    this.overlay = doc.createElement("div");
    this.overlay.className = "nb-overlay";
    container.append(this.renderer.domElement, this.overlay);

    const count = battle.fighters.length;
    this.radius = Math.min(8.5, 1.9 + count * 0.42);
    this.distance = 11 + this.radius * 1.9;
    this.buildWorld(doc);
    this.actors = battle.fighters.map((_, i) => this.buildActor(i, doc));

    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(container);
    this.resize();
    this.raf = this.win.requestAnimationFrame(this.frame);
  }

  /** Jump straight to the result. */
  skip() {
    if (this.ended) return;
    const { events, fightEnd } = this.battle;
    while (this.resolved < events.length) this.impact(events[this.resolved++], true);
    this.started = events.length;
    for (const actor of this.actors) actor.action = null;
    this.time = Math.max(this.time, fightEnd + 0.8);
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.win.cancelAnimationFrame(this.raf);
    this.observer.disconnect();
    this.scene.traverse((object) => {
      if (object instanceof THREE.InstancedMesh) object.dispose();
      if (object instanceof THREE.Light) object.dispose();
      if (!(object instanceof THREE.Mesh)) return;
      object.geometry.dispose();
      for (const material of [object.material].flat() as THREE.MeshStandardMaterial[]) {
        material.map?.dispose();
        material.dispose();
      }
    });
    this.renderer.dispose();
    // Browsers only allow a handful of live WebGL contexts, so give this one back right away.
    this.renderer.forceContextLoss();
    this.renderer.domElement.remove();
    this.overlay.remove();
  }

  // ---------------------------------------------------------------- setup

  private buildWorld(doc: Document) {
    const { scene, radius } = this;
    const night = new THREE.Color(0x191428);
    scene.background = night;
    scene.fog = new THREE.Fog(night, radius * 3 + 8, radius * 6 + 22);
    scene.add(new THREE.HemisphereLight(0xb4acea, 0x6b4c38, 2));

    const moon = new THREE.DirectionalLight(0xfff0d8, 2.2);
    const reach = radius + 4;
    moon.position.set(6, 14, 7);
    moon.castShadow = true;
    moon.shadow.mapSize.set(2048, 2048);
    Object.assign(moon.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 40 });
    moon.shadow.normalBias = 0.03;
    scene.add(moon);

    // A soft light that travels with the camera, so faces are readable from every side.
    const fill = new THREE.DirectionalLight(0xfff4e6, 1.3);
    fill.position.set(0, 1, 3);
    fill.target.position.set(0, 0, -5);
    this.camera.add(fill, fill.target);
    scene.add(this.camera);

    const floorRadius = radius + 2.6;
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(floorRadius, 72),
      new THREE.MeshStandardMaterial({ map: this.floorTexture(doc), roughness: 0.95 }),
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const stone = new THREE.MeshStandardMaterial({ color: 0x6c6279, roughness: 0.95 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x3f384c, roughness: 1 });
    const wall = new THREE.Mesh(
      new THREE.CylinderGeometry(floorRadius, floorRadius, 0.9, 72, 1, true),
      new THREE.MeshStandardMaterial({ color: 0x5d546b, roughness: 1, side: THREE.DoubleSide }),
    );
    wall.position.y = 0.45;
    wall.receiveShadow = true;
    scene.add(wall);
    for (let tier = 0; tier < 3; tier++) {
      const inner = floorRadius + tier * 1.3;
      const step = new THREE.Mesh(new THREE.RingGeometry(inner, inner + 1.32, 72), tier % 2 ? stone : dark);
      step.rotation.x = -Math.PI / 2;
      step.position.y = 0.9 + tier * 0.55;
      const riser = new THREE.Mesh(
        new THREE.CylinderGeometry(inner + 1.3, inner + 1.3, 0.55, 72, 1, true),
        wall.material,
      );
      riser.position.y = 1.18 + tier * 0.55;
      scene.add(step, riser);
    }

    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2 + 0.3;
      const x = Math.cos(angle) * (floorRadius + 0.1);
      const z = Math.sin(angle) * (floorRadius + 0.1);
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.34, 2.3, 10), stone);
      pillar.position.set(x, 1.15, z);
      pillar.castShadow = true;
      const flame = new THREE.Mesh(
        new THREE.ConeGeometry(0.2, 0.62, 8),
        new THREE.MeshBasicMaterial({ color: 0xffa234 }),
      );
      flame.position.set(x, 2.62, z);
      const light = new THREE.PointLight(0xff8a3a, 22, 11, 1.8);
      light.position.set(x * 0.94, 2.9, z * 0.94);
      scene.add(pillar, flame, light);
      this.flames.push({ light, flame, phase: i * 2.1 });
    }

    // The audience: loose pages in the stands, hopping when something dies.
    const seats = 54 * 3;
    this.crowd = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.42, 0.56, 0.05),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 }),
      seats,
    );
    const tint = new THREE.Color();
    for (let i = 0; i < seats; i++) {
      this.crowd.setColorAt(i, tint.setHSL(Math.random(), 0.25, 0.42 + Math.random() * 0.22));
    }
    this.crowd.frustumCulled = false;
    scene.add(this.crowd);

    this.particles = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(1, 0.7),
      new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }),
      PARTICLES,
    );
    for (let i = 0; i < PARTICLES; i++) this.particles.setColorAt(i, PARCHMENT);
    this.particles.frustumCulled = false;
    scene.add(this.particles);
  }

  private floorTexture(doc: Document): THREE.CanvasTexture {
    const size = 1024;
    const canvas = doc.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#4d4258";
    ctx.fillRect(0, 0, size, size);
    ctx.translate(size / 2, size / 2);
    const rings = 8;
    const width = size / 2 / rings;
    for (let ring = 0; ring < rings; ring++) {
      const slabs = Math.max(6, ring * 7);
      const offset = Math.random() * 6;
      for (let s = 0; s < slabs; s++) {
        const a = offset + (s / slabs) * Math.PI * 2;
        const b = offset + ((s + 1) / slabs) * Math.PI * 2;
        const gap = 3 / Math.max(width, ring * width);
        ctx.fillStyle = `hsl(${28 + Math.random() * 14} ${14 + Math.random() * 8}% ${50 + Math.random() * 11}%)`;
        ctx.beginPath();
        ctx.arc(0, 0, (ring + 1) * width - 2, a + gap, b - gap);
        ctx.arc(0, 0, ring * width + 2, b - gap, a + gap, true);
        ctx.fill();
      }
    }
    ctx.strokeStyle = "rgba(150,50,45,.6)";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.36, 0, Math.PI * 2);
    ctx.stroke();
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    return texture;
  }

  private buildActor(index: number, doc: Document): Actor {
    const { fighters } = this.battle;
    const fighter = fighters[index];
    const toughest = Math.max(...fighters.map((f) => f.hp));
    const size = 0.82 + 0.36 * Math.sqrt(fighter.hp / toughest);
    const model = buildFighter(fighter, index, size, doc);
    this.scene.add(model.root);

    const angle = (index / fighters.length) * Math.PI * 2;
    const label = doc.createElement("div");
    label.className = "nb-label";
    const name = doc.createElement("div");
    name.className = "nb-label-name";
    name.textContent = fighter.name;
    const track = doc.createElement("div");
    track.className = "nb-hp";
    const bar = doc.createElement("div");
    bar.className = "nb-hp-fill";
    track.append(bar);
    label.append(name, track);
    this.overlay.append(label);

    return {
      model, angle, label, bar,
      pos: new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle)).multiplyScalar(this.radius + 1.5),
      velocity: new THREE.Vector3(),
      facing: Math.atan2(-Math.cos(angle), -Math.sin(angle)),
      hp: fighter.hp, alive: true, opponent: -1, action: null,
      struckAt: -9, dodgedAt: -9, diedAt: -1,
      spin: new THREE.Vector3(), stride: Math.random() * 6,
    };
  }

  private resize() {
    const { clientWidth: w, clientHeight: h } = this.container;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  // ---------------------------------------------------------------- loop

  private readonly frame = (now: number) => {
    if (this.disposed) return;
    // Obsidian removes a closed pane without telling us directly.
    if (!this.container.isConnected && this.last) return this.dispose();
    this.raf = this.win.requestAnimationFrame(this.frame);
    // Follow the clock even when frames are slow, so a battle always lasts as long as promised.
    // Anything over a second means the window was hidden, and then the battle waits.
    const elapsed = this.last ? Math.min(1, (now - this.last) / 1000) : 0;
    this.last = now;
    const steps = Math.max(1, Math.ceil(elapsed / 0.05));
    for (let i = 0; i < steps; i++) this.step(elapsed / steps);
    this.renderer.render(this.scene, this.camera);
    this.drawOverlay();

    if (!this.ended && this.time >= this.battle.duration) {
      this.ended = true;
      this.callbacks.onEnd();
    }
  };

  private step(dt: number) {
    this.time += dt;
    const { events } = this.battle;
    while (this.started < events.length && events[this.started].start <= this.time) this.begin(events[this.started++]);
    while (this.resolved < events.length && events[this.resolved].impact <= this.time) this.impact(events[this.resolved++]);
    this.spreadOut(dt);
    this.actors.forEach((actor, i) => (actor.alive ? this.animate(actor, i, dt) : this.fall(actor, dt)));
    this.animateWorld(dt);
    this.moveCamera(dt);
  }

  private begin(event: BattleEvent) {
    const attacker = this.actors[event.attacker];
    attacker.action = { event, from: attacker.pos.clone() };
    attacker.opponent = event.target;
    this.actors[event.target].opponent = event.attacker;
  }

  private impact(event: BattleEvent, silent = false) {
    const target = this.actors[event.target];
    const attacker = this.actors[event.attacker];
    const head = target.pos.clone().setY(target.model.height * 0.6);
    const push = target.pos.clone().sub(attacker.pos).setY(0);
    if (push.lengthSq() < 0.001) push.set(1, 0, 0);
    push.normalize();

    if (event.hit) {
      target.hp = event.hpAfter;
      target.bar.style.width = `${(100 * event.hpAfter) / this.battle.fighters[event.target].hp}%`;
      target.bar.classList.toggle("is-low", target.hp / this.battle.fighters[event.target].hp < 0.35);
    }
    if (event.kill) {
      target.alive = false;
      target.action = null;
      target.label.classList.add("is-dead");
      target.diedAt = this.time;
      target.velocity.copy(push).multiplyScalar(4.5).setY(5);
      target.spin.set(6 + Math.random() * 4, Math.random() * 6 - 3, Math.random() * 8 - 4);
      if (silent) target.model.root.visible = false;
    }
    this.callbacks.onEvent(event);
    if (silent) return;

    if (event.kind === "clash") {
      this.burst(head.lerp(attacker.pos.clone().setY(1.1), 0.5), 14, SPARK, 0.07, 5);
      target.velocity.addScaledVector(push, 3);
      attacker.velocity.addScaledVector(push, -3);
      return;
    }
    if (!event.hit) {
      target.dodgedAt = this.time;
      this.popup(head, "miss", "is-miss");
      return;
    }
    target.struckAt = this.time;
    target.velocity.addScaledVector(push, event.crit ? 6 : 3.5);
    this.popup(head, `${event.crit ? "CRIT " : ""}−${event.damage}`, event.crit ? "is-crit" : "is-hit");
    this.burst(head, event.crit ? 22 : 9, PARCHMENT, 0.13, 4);
    this.shake = Math.max(this.shake, event.kill ? 0.3 : event.crit ? 0.22 : 0.05);
    if (event.kill) {
      this.burst(head, 34, PARCHMENT, 0.2, 5.5);
      this.burst(head, 16, target.model.color, 0.17, 6);
      this.cheer = 1;
    }
  }

  /** Survivors drift to an even, shrinking ring, so gaps left by the dead close up. */
  private spreadOut(dt: number) {
    const living = this.actors.filter((a) => a.alive).sort((a, b) => a.angle - b.angle);
    if (living.length < 2) return;
    const step = (Math.PI * 2) / living.length;
    // Aim for the evenly spaced ring that asks for the least total movement.
    const offset = living.reduce((sum, a, i) => sum + a.angle - i * step, 0) / living.length;
    living.forEach((a, i) => (a.angle = damp(a.angle, offset + i * step, 1.6, dt) + dt * 0.1));
  }

  private ringRadius() {
    const living = this.actors.reduce((n, a) => n + (a.alive ? 1 : 0), 0);
    return Math.min(this.radius, 1.05 + living * 0.44);
  }

  private animate(actor: Actor, index: number, dt: number) {
    const { model } = actor;
    const t = this.time;
    const before = actor.pos.clone();
    const champion = index === this.battle.winner && this.resolved === this.battle.events.length;
    let swing = 0;
    let hop = 0;
    let lookAt: THREE.Vector3 | null = this.actors[actor.opponent]?.alive ? this.actors[actor.opponent].pos : null;

    const action = actor.action;
    if (action) {
      const { event, from } = action;
      const foe = this.actors[event.target];
      lookAt = foe.pos;
      if (t < event.impact) {
        const p = clamp01((t - event.start) / (event.impact - event.start));
        const away = from.clone().sub(foe.pos).setY(0);
        if (away.lengthSq() < 0.001) away.set(1, 0, 0);
        const reach = 0.95 * (model.root.scale.x + foe.model.root.scale.x) * 0.72;
        const strike = foe.pos.clone().addScaledVector(away.normalize(), reach);
        actor.pos.lerpVectors(from, strike, smooth(clamp01(p * 1.1)));
        actor.velocity.set(0, 0, 0);
        hop = Math.sin(Math.PI * clamp01(p * 1.1)) * (event.crit || event === this.battle.events.at(-1) ? 1.3 : 0.4);
        // Raise the weapon, then bring it down in the last fifth.
        swing = p < 0.8 ? -1.1 * smooth(p / 0.8) : -1.1 + 2.9 * ((p - 0.8) / 0.2);
      } else {
        swing = 1.8 * (1 - clamp01((t - event.impact) / RECOVER));
        if (t > event.impact + RECOVER) actor.action = null;
      }
    }

    if (!action || t >= action.event.impact) {
      const r = champion ? 0 : this.ringRadius();
      const intro = clamp01(t / this.battle.introEnd);
      const home = new THREE.Vector3(Math.cos(actor.angle), 0, Math.sin(actor.angle));
      home.multiplyScalar(r + (1 - smooth(intro)) * (this.radius + 1.5 - r));
      const pull = action ? 0 : champion ? 2 : 3.2;
      actor.pos.x = damp(actor.pos.x, home.x, pull, dt);
      actor.pos.z = damp(actor.pos.z, home.z, pull, dt);
      actor.pos.addScaledVector(actor.velocity, dt);
      actor.velocity.multiplyScalar(Math.exp(-7 * dt));
    }
    actor.pos.y = 0;

    if (champion) {
      const since = t - this.battle.fightEnd;
      hop = Math.abs(Math.sin(since * 5)) * 0.55;
      swing = -0.5 + Math.sin(since * 5) * 0.25;
      lookAt = this.camera.position;
    }
    const aim = lookAt ?? new THREE.Vector3();
    actor.facing = turn(actor.facing, Math.atan2(aim.x - actor.pos.x, aim.z - actor.pos.z), 12, dt);

    const speed = dt > 0 ? before.distanceTo(actor.pos) / dt : 0;
    actor.stride += dt * Math.min(22, 3 + speed * 4);
    const stepSize = Math.min(0.9, speed * 0.25);
    model.legs[0].rotation.x = Math.sin(actor.stride) * stepSize;
    model.legs[1].rotation.x = -Math.sin(actor.stride) * stepSize;

    const hurt = clamp01(1 - (t - actor.struckAt) / 0.35);
    const dodge = Math.sin(Math.PI * clamp01((t - actor.dodgedAt) / 0.4));
    const idle = Math.sin(t * 3 + index * 1.7);
    model.root.position.set(actor.pos.x, 0, actor.pos.z);
    model.root.rotation.y = actor.facing;
    model.body.position.set(dodge * 0.5, hop + Math.abs(Math.sin(actor.stride)) * stepSize * 0.09, 0);
    model.body.rotation.set(0.05 + Math.min(0.25, speed * 0.03) - hurt * 0.55, 0, idle * 0.035 - dodge * 0.4);
    model.body.scale.set(1 + hurt * 0.12, 1 - hurt * 0.14 + idle * 0.012, 1);
    model.sword.rotation.set(0.35 + swing, 0, 0.12 + idle * 0.05);
    model.shield.rotation.x = -hurt * 0.4;
    for (const material of model.flash) material.emissive.setRGB(hurt * 0.85, hurt * 0.06, hurt * 0.04);
  }

  private fall(actor: Actor, dt: number) {
    const { root, body } = actor.model;
    if (!root.visible) return;
    const age = this.time - actor.diedAt;
    actor.velocity.y -= 13 * dt;
    actor.pos.addScaledVector(actor.velocity, dt);
    if (actor.pos.y < 0) {
      actor.pos.y = 0;
      actor.velocity.multiplyScalar(0.35).setY(0);
      actor.spin.multiplyScalar(0.2);
    }
    root.position.copy(actor.pos);
    body.rotation.x -= actor.spin.x * dt;
    body.rotation.y += actor.spin.y * dt;
    body.rotation.z += actor.spin.z * dt;
    const glow = clamp01(1 - age / 0.5);
    for (const material of actor.model.flash) material.emissive.setRGB(glow, glow * 0.15, glow * 0.05);
    body.scale.setScalar(Math.max(0.001, 1 - smooth(clamp01((age - 0.35) / 0.75))));
    if (age > 1.15) {
      root.visible = false;
      this.burst(actor.pos.clone().setY(0.4), 14, actor.model.color, 0.14, 3);
    }
  }

  // ---------------------------------------------------------------- effects

  private burst(at: THREE.Vector3, count: number, color: THREE.Color, size: number, speed: number, gravity = 9) {
    for (let i = 0; i < count; i++) {
      const bit = this.bits[this.nextBit];
      bit.pos.copy(at);
      bit.vel.randomDirection().multiplyScalar(speed * (0.4 + Math.random() * 0.7));
      bit.vel.y = Math.abs(bit.vel.y) + 1.2;
      bit.rot.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      bit.life = 1.1 + Math.random() * 1.2;
      bit.size = size * (0.6 + Math.random() * 0.8);
      bit.gravity = gravity;
      this.particles.setColorAt(this.nextBit, color);
      this.nextBit = (this.nextBit + 1) % PARTICLES;
    }
    if (this.particles.instanceColor) this.particles.instanceColor.needsUpdate = true;
  }

  private popup(at: THREE.Vector3, text: string, className: string) {
    const el = this.container.ownerDocument.createElement("div");
    el.className = `nb-popup ${className}`;
    el.textContent = text;
    this.overlay.append(el);
    this.popups.push({ el, at: at.clone().setY(at.y + 0.5), born: this.time });
  }

  private readonly dummy = new THREE.Object3D();

  private animateWorld(dt: number) {
    const { dummy, time: t } = this;
    for (const { light, flame, phase } of this.flames) {
      const flicker = this.calm ? 1 : 1 + Math.sin(t * 11 + phase) * 0.12 + Math.sin(t * 23 + phase * 3) * 0.08;
      light.intensity = 22 * flicker;
      flame.scale.set(1, flicker * 1.05, 1);
    }

    const won = this.resolved === this.battle.events.length;
    this.cheer = won ? 1 : damp(this.cheer, 0, 1.4, dt);
    const perTier = this.crowd.count / 3;
    for (let i = 0; i < this.crowd.count; i++) {
      const tier = Math.floor(i / perTier);
      const angle = ((i % perTier) / perTier) * Math.PI * 2 + tier * 0.06;
      const r = this.radius + 3.25 + tier * 1.3;
      const bounce = Math.abs(Math.sin(t * 7 + i * 1.9)) * this.cheer * 0.4;
      dummy.position.set(Math.cos(angle) * r, 1.2 + tier * 0.55 + bounce, Math.sin(angle) * r);
      dummy.rotation.set(0, -angle - Math.PI / 2, Math.sin(t * 2 + i) * 0.08);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      this.crowd.setMatrixAt(i, dummy.matrix);
    }
    this.crowd.instanceMatrix.needsUpdate = true;

    if (won && t > this.confettiAt && t < this.battle.duration + 4) {
      this.confettiAt = t + 0.16;
      const at = new THREE.Vector3((Math.random() - 0.5) * 5, 4.4, (Math.random() - 0.5) * 5);
      this.burst(at, 7, new THREE.Color().setHSL(Math.random(), 0.85, 0.6), 0.14, 1.6, 2.4);
    }

    this.bits.forEach((bit, i) => {
      if (bit.life > 0) {
        bit.life -= dt;
        bit.vel.y -= bit.gravity * dt;
        bit.vel.multiplyScalar(Math.exp(-1.1 * dt));
        bit.pos.addScaledVector(bit.vel, dt);
        if (bit.pos.y < 0.03) {
          bit.pos.y = 0.03;
          bit.vel.set(0, 0, 0);
        } else {
          bit.rot.x += dt * 7;
          bit.rot.z += dt * 5;
        }
      }
      dummy.position.copy(bit.pos);
      dummy.rotation.copy(bit.rot);
      dummy.scale.setScalar(bit.life > 0 ? bit.size * Math.min(1, bit.life * 2.5) : 0);
      dummy.updateMatrix();
      this.particles.setMatrixAt(i, dummy.matrix);
    });
    this.particles.instanceMatrix.needsUpdate = true;
  }

  private moveCamera(dt: number) {
    const { battle, time: t, camera } = this;
    const living = this.actors.filter((a) => a.alive);
    const won = this.resolved === battle.events.length;
    const target = new THREE.Vector3();
    for (const a of living) target.add(a.pos);
    target.divideScalar(Math.max(1, living.length)).setY(won ? 1.3 : 0.95);

    // Narrow panes see less sideways, so back off to keep the ring in frame.
    const fit = Math.max(1, 1.45 / camera.aspect);
    const wanted = won ? 5.4 * Math.max(1, 1 / camera.aspect) : (4.6 + this.ringRadius() * 1.75) * fit;
    this.distance = damp(this.distance, wanted, won ? 2.2 : 1.7, dt);
    this.focus.lerp(target, 1 - Math.exp(-3 * dt));
    this.orbit += dt * (this.calm ? 0.05 : t < battle.introEnd ? 0.55 : 0.17);

    const pitch = won ? 0.24 : 0.56;
    camera.position.set(
      this.focus.x + Math.sin(this.orbit) * Math.cos(pitch) * this.distance,
      this.focus.y + Math.sin(pitch) * this.distance,
      this.focus.z + Math.cos(this.orbit) * Math.cos(pitch) * this.distance,
    );
    this.shake = damp(this.shake, 0, 7, dt);
    if (!this.calm) {
      camera.position.x += (Math.random() - 0.5) * this.shake;
      camera.position.y += (Math.random() - 0.5) * this.shake;
    }
    camera.lookAt(this.focus);
    camera.updateMatrixWorld();
  }

  private readonly projected = new THREE.Vector3();

  private place(el: HTMLElement, x: number, y: number, z: number, lift = 0) {
    const { clientWidth: w, clientHeight: h } = this.container;
    this.projected.set(x, y, z).project(this.camera);
    const left = ((this.projected.x + 1) / 2) * w;
    const top = ((1 - this.projected.y) / 2) * h - lift;
    el.style.transform = `translate(${left.toFixed(1)}px, ${top.toFixed(1)}px) translate(-50%, -100%)`;
  }

  private drawOverlay() {
    for (const actor of this.actors) {
      if (!actor.alive) continue;
      this.place(actor.label, actor.pos.x, actor.model.height + 0.15 + actor.model.body.position.y, actor.pos.z);
    }
    this.popups = this.popups.filter((popup) => {
      const age = this.time - popup.born;
      if (age > 1) {
        popup.el.remove();
        return false;
      }
      this.place(popup.el, popup.at.x, popup.at.y, popup.at.z, age * 46);
      popup.el.style.opacity = String(Math.min(1, (1 - age) * 2.5));
      return true;
    });
  }
}
