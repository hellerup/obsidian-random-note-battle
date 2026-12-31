export type Rng = () => number;

/** Text for a value read from a note. Lists and nested objects have no sensible text, so they count as empty. */
export const toText = (value: unknown): string =>
  typeof value === "string" ? value : typeof value === "number" || typeof value === "boolean" ? String(value) : "";

/** Small seedable generator (mulberry32), so a battle can be replayed and tested. */
export function createRng(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randomSeed(): number {
  return crypto.getRandomValues(new Uint32Array(1))[0];
}

export const rollDie = (rng: Rng, sides: number) => 1 + Math.floor(rng() * sides);
export const pick = <T>(rng: Rng, list: T[]): T => list[Math.floor(rng() * list.length)];

export function shuffle<T>(rng: Rng, list: T[]): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export interface Dice {
  terms: { sign: 1 | -1; count: number; sides: number }[];
  flat: number;
}

// "d" is the usual dice letter, "t" is the Scandinavian one (1T6).
const DICE_EXPRESSION = /(\d*)\s*[dt]\s*(\d+)(?:\s*[+-]\s*\d+(?:\s*[dt]\s*\d+)?)*/i;

/** Parses "7", "2d6+3", "1T8 + 1d4", "5 (1d6+2) slashing". Returns null when there is nothing to roll. */
export function parseDice(input: unknown): Dice | null {
  const text = toText(input).replace(/[−–]/g, "-");
  const expression = text.match(DICE_EXPRESSION)?.[0];
  if (!expression) {
    const flat = text.match(/-?\d+/);
    return flat ? { terms: [], flat: Number(flat[0]) } : null;
  }
  const dice: Dice = { terms: [], flat: 0 };
  for (const [, op, count, sides, flat] of expression.matchAll(/([+-]?)\s*(?:(\d*)\s*[dt]\s*(\d+)|(\d+))/gi)) {
    const sign = op === "-" ? -1 : 1;
    if (sides) {
      dice.terms.push({
        sign,
        count: Math.min(100, Number(count || 1)),
        sides: Math.max(1, Number(sides)),
      });
    } else {
      dice.flat += sign * Number(flat);
    }
  }
  return dice;
}

export function rollDice(rng: Rng, dice: Dice, crit = false): number {
  let total = dice.flat;
  for (const term of dice.terms) {
    const count = term.count * (crit ? 2 : 1);
    for (let i = 0; i < count; i++) total += term.sign * rollDie(rng, term.sides);
  }
  // Flat damage has no dice to double, so double the number itself.
  if (crit && dice.terms.length === 0) total *= 2;
  return Math.max(1, total);
}

export function averageDice(dice: Dice): number {
  return dice.terms.reduce((sum, t) => sum + (t.sign * t.count * (t.sides + 1)) / 2, dice.flat);
}
