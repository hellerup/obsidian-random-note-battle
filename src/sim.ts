import type { Hero, WeaponKind } from "./options";
import type { Task } from "./tasks";
import { createRng, parseDice, pick, rollDice, rollDie, shuffle, type Dice, type Rng } from "./dice";

export interface Stats {
  hp: number;
  ac: number;
  attack: number;
  damage: string;
}

export interface Fighter extends Stats {
  /** Path of the note. */
  id: string;
  name: string;
  /** Set when the fighter is a task inside that note. */
  task?: Task;
  /** Only changes how attacks look. */
  weapon?: WeaponKind;
  hero?: Hero;
}

export type BattleMode = "hp" | "onehit";

export interface BattleEvent {
  /** A clash is pure theatre: weapons meet, nothing is rolled. */
  kind: "attack" | "clash";
  attacker: number;
  target: number;
  roll: number;
  total: number;
  hit: boolean;
  crit: boolean;
  damage: number;
  hpAfter: number;
  kill: boolean;
  /** Fighters standing before this event. */
  alive: number;
  /** Seconds from the start of the battle. */
  start: number;
  impact: number;
}

export interface Battle {
  fighters: Fighter[];
  events: BattleEvent[];
  winner: number;
  /** All damage is multiplied by this when the fight would otherwise run too long. */
  damageScale: number;
  introEnd: number;
  fightEnd: number;
  duration: number;
}

export interface BattleOptions {
  seed: number;
  duration: number;
  mode: BattleMode;
}

// "Cost" is screen time, where 1 is one attack in a duel. Bigger melees overlap, so each attack costs less.
const MAX_COST = 32;
const MIN_COST = 15;
const FINAL_BLOW_COST = 2.5;
const cost = (alive: number) => 1 / Math.min(5, Math.max(1, alive / 2));

function fight(fighters: Fighter[], dice: Dice[], rng: Rng, mode: BattleMode, scale: number) {
  const hp = fighters.map((f) => f.hp);
  const lastAttacker = fighters.map(() => -1);
  const events: BattleEvent[] = [];
  let alive = fighters.map((_, i) => i);
  let spent = 0;

  while (alive.length > 1) {
    for (const attacker of shuffle(rng, alive)) {
      if (hp[attacker] <= 0) continue;
      if (alive.length < 2) break;

      const grudge = lastAttacker[attacker];
      const target =
        grudge >= 0 && hp[grudge] > 0 && rng() < 0.45
          ? grudge
          : pick(rng, alive.filter((i) => i !== attacker));

      // Past the time budget every blow lands, and hits harder and harder.
      const overtime = spent > MAX_COST ? 2 ** Math.ceil((spent - MAX_COST) / 1.5) : 1;
      const roll = rollDie(rng, 20);
      const total = roll + fighters[attacker].attack;
      const crit = roll === 20;
      const hit = crit || overtime > 1 || (roll !== 1 && total >= fighters[target].ac);
      let damage = 0;
      if (hit) {
        damage =
          mode === "onehit"
            ? hp[target]
            : Math.max(1, Math.round(rollDice(rng, dice[attacker], crit) * scale * overtime));
        hp[target] = Math.max(0, hp[target] - damage);
        lastAttacker[target] = attacker;
      }
      const kill = hp[target] === 0;
      events.push({
        kind: "attack", attacker, target, roll, total, hit, crit, damage,
        hpAfter: hp[target], kill, alive: alive.length, start: 0, impact: 0,
      });
      spent += cost(alive.length);
      if (kill) alive = alive.filter((i) => i !== target);
    }
  }
  return { events, winner: alive[0], spent };
}

/**
 * Finds the damage multiplier that makes a typical fight fit the time budget. It uses its own
 * rehearsals rather than the real fight, so it cannot tilt the result.
 */
function findDamageScale(fighters: Fighter[], dice: Dice[], rng: Rng): number {
  const rehearsals = 12;
  for (let scale = 1; scale < 1e6; scale = scale < 2 ? scale + 0.5 : Math.ceil(scale * 1.3)) {
    let spent = 0;
    for (let i = 0; i < rehearsals; i++) spent += fight(fighters, dice, rng, "hp", scale).spent;
    if (spent / rehearsals <= MAX_COST * 0.75) return scale;
  }
  return 1e6;
}

/** Very short fights get extra weapon clashes so there is always something to watch. */
function addClashes(events: BattleEvent[], count: number, rng: Rng, spent: number): BattleEvent[] {
  const out = [...events];
  while (spent < MIN_COST) {
    const at = Math.floor(rng() * out.length);
    const dead = new Set(out.slice(0, at).filter((e) => e.kill).map((e) => e.target));
    const living = Array.from({ length: count }, (_, i) => i).filter((i) => !dead.has(i));
    const [attacker, target] = shuffle(rng, living);
    out.splice(at, 0, {
      kind: "clash", attacker, target, roll: 0, total: 0, hit: false, crit: false, damage: 0,
      hpAfter: -1, kill: false, alive: living.length, start: 0, impact: 0,
    });
    spent += cost(living.length);
  }
  return out;
}

function schedule(events: BattleEvent[], from: number, to: number) {
  const last = events.length - 1;
  const costs = events.map((e, i) => (i === last ? FINAL_BLOW_COST : cost(e.alive)));
  const perCost = (to - from) / costs.reduce((a, b) => a + b, 0);
  const lastImpact = new Map<number, number>();
  let clock = from;
  events.forEach((event, i) => {
    clock += costs[i] * perCost;
    // Impacts stay in event order, so nobody ever strikes after dying.
    event.impact = clock;
    const windup = i === last ? 1.5 : Math.min(0.6, Math.max(0.35, costs[i] * perCost));
    const free = (lastImpact.get(event.attacker) ?? from - 1) + 0.12;
    event.start = Math.min(event.impact - 0.05, Math.max(event.impact - windup, free));
    lastImpact.set(event.attacker, event.impact);
  });
}

export function createBattle(fighters: Fighter[], options: BattleOptions): Battle {
  if (fighters.length < 2) throw new Error("A battle needs at least two notes.");
  const rng = createRng(options.seed);
  const dice = fighters.map((f) => parseDice(f.damage) ?? { terms: [], flat: 1 });
  const damageScale =
    options.mode === "hp" ? findDamageScale(fighters, dice, createRng(options.seed ^ 0x5bd1e995)) : 1;
  const result = fight(fighters, dice, rng, options.mode, damageScale);
  const events = addClashes(result.events, fighters.length, rng, result.spent);

  const introEnd = Math.min(3, options.duration * 0.15);
  const fightEnd = options.duration - Math.min(4, options.duration * 0.17);
  schedule(events, introEnd, fightEnd);
  return {
    fighters, events, winner: result.winner, damageScale, introEnd, fightEnd,
    duration: options.duration,
  };
}
