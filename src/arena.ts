import * as THREE from "three";
import { buildCharacter } from "./characters";
import { buildProjectile, type FighterModel } from "./fighterModel";
import { isRanged, pickGear, type ArenaKind, type CharacterChoice, type WeaponSet } from "./options";
import type { Battle, BattleEvent } from "./sim";
import { createWorld, type World } from "./worlds";

interface Actor {
  model: FighterModel;
  pos: THREE.Vector3;
  velocity: THREE.Vector3;
  angle: number;
  facing: number;
  hp: number;
  alive: boolean;
  opponent: number;
  action: { event: BattleEvent; from: THREE.Vector3; launch: number; launched: boolean } | null;
  struckAt: number;
  dodgedAt: number;
  diedAt: number;
  spin: THREE.Vector3;
  stride: number;
  label: HTMLElement;
  bar: HTMLElement;
}

interface Projectile {
  mesh: THREE.Object3D;
  from: THREE.Vector3;
  target: Actor;
  launch: number;
  impact: number;
  /** How far beside the target it passes. 0 is a hit. */
  wide: number;
  trail: THREE.Color | null;
}

interface Popup {
  el: HTMLElement;
  at: THREE.Vector3;
  born: number;
}

export interface ArenaOptions {
  arena: ArenaKind;
  weapons: WeaponSet;
  characters: CharacterChoice;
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

/** Frees the GPU memory of an object and everything in it. */
function disposeObject(root: THREE.Object3D) {
  root.traverse((object) => {
    if (object instanceof THREE.InstancedMesh) object.dispose();
    if (object instanceof THREE.Light) object.dispose();
    if (!(object instanceof THREE.Mesh || object instanceof THREE.Points)) return;
    const { geometry, material } = object as THREE.Mesh | THREE.Points;
    geometry.dispose();
    for (const one of Array.isArray(material) ? material : [material]) {
      if (one instanceof THREE.MeshStandardMaterial || one instanceof THREE.PointsMaterial) one.map?.dispose();
      one.dispose();
    }
  });
}

export class Arena {
  private readonly win: Window;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
  private readonly renderer: THREE.WebGLRenderer;
  private readonly overlay: HTMLElement;
  private readonly observer: ResizeObserver;
  private readonly actors: Actor[];
  private readonly calm: boolean;
  private readonly radius: number;
  private readonly world: World;
  private projectiles: Projectile[] = [];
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
    private readonly options: ArenaOptions,
  ) {
    this.win = container.ownerDocument.defaultView ?? window;
    this.calm = this.win.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Created first: this is the call that throws when WebGL is unavailable.
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(2, this.win.devicePixelRatio));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.domElement.className = "nb-canvas";
    container.append(this.renderer.domElement);
    this.overlay = container.createDiv({ cls: "nb-overlay" });

    const count = battle.fighters.length;
    this.radius = Math.min(8.5, 1.9 + count * 0.42);
    this.distance = 11 + this.radius * 1.9;
    this.world = createWorld(options.arena, this.scene, this.radius, this.calm);
    this.buildStage();
    this.actors = battle.fighters.map((_, i) => this.buildActor(i));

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
    for (const actor of this.actors) {
      actor.action = null;
      if (actor.model.ammo) actor.model.ammo.visible = true;
    }
    for (const { mesh } of this.projectiles) mesh.visible = false;
    this.time = Math.max(this.time, fightEnd + 0.8);
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.win.cancelAnimationFrame(this.raf);
    this.observer.disconnect();
    disposeObject(this.scene);
    this.renderer.dispose();
    // Browsers only allow a handful of live WebGL contexts, so give this one back right away.
    this.renderer.forceContextLoss();
    this.renderer.domElement.remove();
    this.overlay.remove();
  }

  // ---------------------------------------------------------------- setup

  private buildStage() {
    const { scene } = this;
    // A soft light that travels with the camera, so faces are readable from every side.
    const fill = new THREE.DirectionalLight(0xfff4e6, 1.3);
    fill.position.set(0, 1, 3);
    fill.target.position.set(0, 0, -5);
    this.camera.add(fill, fill.target);
    scene.add(this.camera);

    this.particles = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(1, 0.7),
      new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }),
      PARTICLES,
    );
    for (let i = 0; i < PARTICLES; i++) this.particles.setColorAt(i, PARCHMENT);
    this.particles.frustumCulled = false;
    scene.add(this.particles);
  }

  private buildActor(index: number): Actor {
    const { fighters } = this.battle;
    const fighter = fighters[index];
    const toughest = Math.max(...fighters.map((f) => f.hp));
    const size = 0.82 + 0.36 * Math.sqrt(fighter.hp / toughest);
    const model = buildCharacter(fighter, index, size, pickGear(fighter, index, this.options.characters, this.options.weapons));
    this.scene.add(model.root);

    const angle = (index / fighters.length) * Math.PI * 2;
    const label = this.overlay.createDiv({ cls: "nb-label" });
    label.createDiv({ cls: "nb-label-name", text: fighter.name });
    const bar = label.createDiv({ cls: "nb-hp" }).createDiv({ cls: "nb-hp-fill" });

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
      this.options.onEnd();
    }
  };

  private step(dt: number) {
    this.time += dt;
    const { events } = this.battle;
    while (this.started < events.length && events[this.started].start <= this.time) this.begin(events[this.started++]);
    while (this.resolved < events.length && events[this.resolved].impact <= this.time) this.impact(events[this.resolved++]);
    this.spreadOut(dt);
    this.actors.forEach((actor, i) => (actor.alive ? this.animate(actor, i, dt) : this.fall(actor, dt)));
    this.moveProjectiles();
    this.animateWorld(dt);
    this.moveCamera(dt);
  }

  private begin(event: BattleEvent) {
    const attacker = this.actors[event.attacker];
    const time = event.impact - event.start;
    // A shot leaves in time to land exactly on the impact.
    const launch = event.impact - Math.min(time * 0.5, 0.42);
    attacker.action = { event, from: attacker.pos.clone(), launch, launched: false };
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
    this.options.onEvent(event);
    if (silent) return;

    if (event.kind === "clash" && isRanged(attacker.model.weapon)) {
      this.burst(head, 14, SPARK, 0.07, 5);
      target.velocity.addScaledVector(push, 3);
      return;
    }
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
    const ranged = isRanged(model.weapon);
    if (action) {
      const { event, from } = action;
      const foe = this.actors[event.target];
      lookAt = foe.pos;
      if (ranged) {
        swing = this.aimAndShoot(actor, foe, action);
        if (t > event.impact + RECOVER) actor.action = null;
      } else if (t < event.impact) {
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

    if (!action || ranged || t >= action.event.impact) {
      const r = champion ? 0 : this.ringRadius();
      const intro = clamp01(t / this.battle.introEnd);
      const home = new THREE.Vector3(Math.cos(actor.angle), 0, Math.sin(actor.angle));
      home.multiplyScalar(r + (1 - smooth(intro)) * (this.radius + 1.5 - r));
      const pull = action && !ranged ? 0 : champion ? 2 : 3.2;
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

    const hurt = clamp01(1 - (t - actor.struckAt) / 0.35);
    const dodge = Math.sin(Math.PI * clamp01((t - actor.dodgedAt) / 0.4));
    const idle = Math.sin(t * 3 + index * 1.7);
    model.root.position.set(actor.pos.x, 0, actor.pos.z);
    model.root.rotation.y = actor.facing;
    model.body.position.set(dodge * 0.5, hop + Math.abs(Math.sin(actor.stride)) * stepSize * 0.09, 0);
    model.body.rotation.set(0.05 + Math.min(0.25, speed * 0.03) - hurt * 0.55, 0, idle * 0.035 - dodge * 0.4);
    model.body.scale.set(1 + hurt * 0.12, 1 - hurt * 0.14 + idle * 0.012, 1);
    if (model.pose) {
      model.pose({ time: t + index * 0.6, stride: actor.stride, step: stepSize, swing, ranged: ranged && !champion, hurt });
    } else {
      model.legs[0].rotation.x = Math.sin(actor.stride) * stepSize;
      model.legs[1].rotation.x = -Math.sin(actor.stride) * stepSize;
      model.sword.rotation.set((ranged && !champion ? 0.08 : 0.35) + swing, 0, 0.12 + idle * 0.05);
      model.shield.rotation.x = -hurt * 0.4;
    }
    for (const material of model.flash) material.emissive.setRGB(hurt * 0.85, hurt * 0.06, hurt * 0.04);
  }

  /** Draws, holds and fires. Returns how far the weapon is tilted. */
  private aimAndShoot(actor: Actor, foe: Actor, action: NonNullable<Actor["action"]>): number {
    const { event, launch } = action;
    const { model } = actor;
    const t = this.time;
    const magic = model.weapon === "wand";
    if (t < launch) {
      const draw = smooth(clamp01((t - event.start) / Math.max(0.01, launch - event.start)));
      if (model.ammo) {
        model.ammo.visible = true;
        if (magic) model.ammo.scale.setScalar(1 + draw * 1.1);
        else model.ammo.position.z = -0.3 * draw;
      }
      return magic ? -0.7 * draw : -0.1 * draw;
    }
    if (!action.launched) {
      action.launched = true;
      if (model.ammo) model.ammo.visible = false;
      const from = model.sword.localToWorld(new THREE.Vector3(0, magic ? 1 : 0.1, magic ? 0 : 0.4));
      const mesh = buildProjectile(model.weapon, model.color);
      mesh.scale.setScalar(event === this.battle.events.at(-1) ? 1.5 : 1.15);
      this.scene.add(mesh);
      const missed = event.kind === "attack" && !event.hit;
      this.projectiles.push({
        mesh, from, target: foe, launch, impact: event.impact,
        wide: missed ? (event.target % 2 ? 1 : -1) * 1.1 : 0, trail: magic ? model.color : null,
      });
    }
    const since = t - launch;
    if (since > 0.35 && model.ammo) {
      model.ammo.visible = true;
      model.ammo.position.z = 0;
      if (magic) model.ammo.scale.setScalar(1);
    }
    return magic ? 0.9 * (1 - clamp01(since / 0.4)) : -0.3 * (1 - clamp01(since / 0.25));
  }

  private moveProjectiles() {
    this.projectiles = this.projectiles.filter((shot) => {
      const p = (this.time - shot.launch) / Math.max(0.01, shot.impact - shot.launch);
      // Hits end in the target, misses fly on past it.
      if (p >= (shot.wide ? 1.9 : 1)) {
        shot.mesh.removeFromParent();
        disposeObject(shot.mesh);
        return false;
      }
      const goal = shot.target.pos.clone().setY(shot.target.model.height * 0.52);
      const side = new THREE.Vector3(goal.z - shot.from.z, 0, shot.from.x - goal.x).normalize();
      goal.addScaledVector(side, shot.wide);
      const next = shot.from.clone().lerp(goal, p);
      next.y += Math.sin(Math.PI * Math.min(1, p)) * 0.35;
      shot.mesh.position.copy(next);
      shot.mesh.lookAt(goal.clone().sub(shot.from).add(next));
      if (shot.trail) this.burst(next, 1, shot.trail, 0.11, 0.5, 0.5);
      return true;
    });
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
    const el = this.overlay.createDiv({ cls: `nb-popup ${className}`, text });
    this.popups.push({ el, at: at.clone().setY(at.y + 0.5), born: this.time });
  }

  private readonly dummy = new THREE.Object3D();

  private animateWorld(dt: number) {
    const { dummy, time: t } = this;
    const won = this.resolved === this.battle.events.length;
    this.cheer = won ? 1 : damp(this.cheer, 0, 1.4, dt);
    this.world.update(t, this.cheer);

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
    // A tall winner, hat and all, has to fit below its own name.
    const tall = won ? Math.max(1, (living[0]?.model.height ?? 0) / 2.2) : 1;
    const target = new THREE.Vector3();
    for (const a of living) target.add(a.pos);
    target.divideScalar(Math.max(1, living.length)).setY(won ? 1.3 * tall : 0.95);

    // Narrow panes see less sideways, so back off to keep the ring in frame.
    const fit = Math.max(1, 1.45 / camera.aspect);
    const wanted = won ? 5.4 * tall * Math.max(1, 1 / camera.aspect) : (4.6 + this.ringRadius() * 1.75) * fit;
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
