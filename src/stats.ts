import { normalizeKey } from "./config";
import { averageDice, parseDice, toText } from "./dice";
import { parseHero, parseWeapon, type Hero, type WeaponKind } from "./options";
import type { Stats } from "./sim";

export type Fields = Record<string, unknown>;

export interface StatKeys {
  hp: string;
  ac: string;
  attack: string;
  damage: string;
}

export function normalizeFields(fields: unknown): Fields {
  if (!fields || typeof fields !== "object") return {};
  return Object.fromEntries(Object.entries(fields).map(([k, v]) => [normalizeKey(k), v]));
}

/** Reads Dataview-style fields: "hp:: 20" on its own line, or [hp:: 20] / (hp:: 20) inside text. */
export function parseInlineFields(text: string): Fields {
  const fields: Fields = {};
  const add = (key: string, value: string) => {
    const name = normalizeKey(key.replace(/[*_]{2}/g, ""));
    if (name && !(name in fields)) fields[name] = value.trim();
  };
  const body = text.replace(/^---\n[\s\S]*?\n---/, "").replace(/```[\s\S]*?```/g, "");
  for (const m of body.matchAll(/[[(]([^[\]():\n]+)::\s*([^\])\n]*)[\])]/g)) add(m[1], m[2]);
  for (const m of body.matchAll(/^\s*(?:[-*]\s+)?([^:[\](\n]+?)::[ \t]*(.+)$/gm)) add(m[1], m[2]);
  return fields;
}

/** The YAML inside a Fantasy Statblocks code block, if the note has one. */
export const extractStatblock = (text: string) => text.match(/```statblock\s*\n([\s\S]*?)```/)?.[1];

function toNumber(value: unknown): number | undefined {
  const text = toText(value).trim();
  // "45 (6d10+12)" means 45, while a bare "6d10+12" means its average.
  const leading = text.match(/^[+-]?\d+(?:\.\d+)?(?!\s*[dt]\s*\d|\d|\.)/i);
  if (leading) return Math.round(Number(leading[0]));
  const dice = parseDice(text);
  return dice ? Math.round(averageDice(dice)) : undefined;
}

function find(sources: Fields[], keys: string): string | undefined {
  const names = keys.split(",").map(normalizeKey).filter(Boolean);
  for (const source of sources) {
    for (const name of names) {
      const value = source[name];
      const text = toText(Array.isArray(value) ? (value as unknown[])[0] : value);
      if (text) return text;
    }
  }
  return undefined;
}

/** Statblocks describe attacks in prose: "+4 to hit ... Hit: 5 (1d6 + 2) slashing damage." */
function fromActions(sources: Fields[]): { attack?: number; damage?: string } {
  for (const source of sources) {
    if (!Array.isArray(source.actions)) continue;
    for (const action of source.actions as Fields[]) {
      const text = toText(action?.desc);
      const damage = toText(action?.damage_dice) || text.match(/\d*\s*[dt]\d+(?:\s*[+-]\s*\d+)?/i)?.[0];
      if (!damage) continue;
      const attack = action?.attack_bonus ?? text.match(/([+-]\d+)/)?.[1];
      return { damage, attack: toNumber(attack) };
    }
  }
  return {};
}

/** How the fighter looks. None of it affects the odds. */
export const readLooks = (sources: Fields[]): { weapon?: WeaponKind; hero?: Hero } => ({
  weapon: parseWeapon(find(sources, "weapon, våben") ?? ""),
  hero: parseHero(find(sources, "class, klasse") ?? ""),
});

export function readStats(sources: Fields[], keys: StatKeys, defaults: Stats): Stats {
  const action = fromActions(sources);
  const damage = find(sources, keys.damage) ?? action.damage;
  return {
    hp: Math.max(1, toNumber(find(sources, keys.hp)) ?? defaults.hp),
    ac: toNumber(find(sources, keys.ac)) ?? defaults.ac,
    attack: toNumber(find(sources, keys.attack)) ?? action.attack ?? defaults.attack,
    damage: damage && parseDice(damage) ? damage : defaults.damage,
  };
}
