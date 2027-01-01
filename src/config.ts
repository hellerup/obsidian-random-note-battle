import {
  ARENAS, CHARACTER_CHOICES, parseArena, WEAPON_SETS, type ArenaChoice, type CharacterChoice, type WeaponSet,
} from "./options";
import type { BattleMode } from "./sim";

export interface BattleConfig {
  folders: string[];
  tags: string[];
  properties: PropertyFilter[];
  notes: string[];
  /** Include every note linked from the note the battle is started in. */
  links: boolean;
  /** Unchecked tasks fight instead of the notes they are written in. */
  tasks: boolean;
  max?: number;
  duration?: number;
  mode?: BattleMode;
  /** Ignore the stats on the notes, giving everyone the same odds. */
  fair?: boolean;
  title?: string;
  arena?: ArenaChoice;
  weapons?: WeaponSet;
  characters?: CharacterChoice;
}

export interface PropertyFilter {
  key: string;
  /** Undefined means "has this property at all". */
  value?: string;
}

export const emptyConfig = (): BattleConfig => ({
  folders: [], tags: [], properties: [], notes: [], links: false, tasks: false,
});

export const normalizeKey = (key: string) => key.trim().toLowerCase().replace(/[\s-]+/g, "_");
export const cleanTag = (tag: string) => tag.trim().replace(/^#/, "").replace(/\/$/, "").toLowerCase();
export const cleanFolder = (folder: string) => folder.trim().replace(/^\/+|\/+$/g, "");

export function parseProperty(text: string): PropertyFilter {
  const match = text.match(/^(.+?)\s*(?:::|=|:)\s*(.*)$/);
  if (!match) return { key: normalizeKey(text) };
  const value = unquote(match[2]);
  return { key: normalizeKey(match[1]), value: value || undefined };
}

const unquote = (text: string) => text.trim().replace(/^(["'])(.*)\1$/, "$2");
const isYes = (text: string) => !/^(false|no|off|0)$/i.test(text.trim());

function toNumber(key: string, text: string): number {
  const value = Number(text);
  if (!text || !Number.isFinite(value)) throw new Error(`"${key}" must be a number, but is "${text}".`);
  return value;
}

/**
 * Parses the body of a battle block. This is deliberately not YAML: there "tag: #monster" is a
 * comment and "[[Note]]" is a nested list, and those are exactly what people will write here.
 */
export function parseConfig(source: string): BattleConfig {
  const config = emptyConfig();
  let listKey = "";
  for (const raw of source.split("\n")) {
    const line = raw.trim();
    if (!line || line.startsWith("//")) continue;
    const item = line.match(/^[-*]\s+(.*)$/);
    if (item) {
      apply(config, listKey || "notes", item[1]);
      continue;
    }
    const pair = line.match(/^([\w -]+?)\s*:\s*(.*)$/);
    if (!pair) {
      if (line.startsWith("[[")) {
        apply(config, "notes", line);
        continue;
      }
      throw new Error(`Could not read "${line}". Write settings as "key: value".`);
    }
    listKey = normalizeKey(pair[1]);
    apply(config, listKey, pair[2]);
  }
  return config;
}

function apply(config: BattleConfig, key: string, value: string) {
  const text = unquote(value);
  const list = () => text.split(",").map(unquote).filter(Boolean);
  switch (key) {
    case "folder": case "folders":
      config.folders.push(...list().map(cleanFolder));
      break;
    case "tag": case "tags":
      config.tags.push(...list().map(cleanTag));
      break;
    case "property": case "properties": case "field": case "where":
      config.properties.push(...list().map(parseProperty));
      break;
    case "note": case "notes": {
      const links = [...text.matchAll(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g)].map((m) => m[1]);
      config.notes.push(...(links.length ? links : list()));
      break;
    }
    case "links": config.links = isYes(text); break;
    case "task": case "tasks": config.tasks = isYes(text); break;
    case "max": case "fighters": config.max = toNumber(key, text); break;
    case "duration": case "seconds": config.duration = toNumber(key, text); break;
    case "fair": config.fair = isYes(text); break;
    case "title": config.title = text; break;
    case "mode":
      if (text !== "hp" && text !== "onehit") throw new Error(`"mode" must be "hp" or "onehit".`);
      config.mode = text;
      break;
    case "arena": case "battleground": case "map":
      // Left empty, it counts as not set.
      if (!text) break;
      config.arena = parseArena(text);
      if (!config.arena) throw new Error(`"${key}" must be ${Object.keys(ARENAS).join(", ")} or random.`);
      break;
    case "weapons":
      if (!Object.hasOwn(WEAPON_SETS, text)) throw new Error('"weapons" must be all, melee or ranged.');
      config.weapons = text as WeaponSet;
      break;
    case "character": case "characters": {
      const choice = text.toLowerCase().replace(/s$/, "");
      if (!text) break;
      if (!Object.hasOwn(CHARACTER_CHOICES, choice)) {
        throw new Error(`"${key}" must be ${Object.keys(CHARACTER_CHOICES).join(", ")}.`);
      }
      config.characters = choice as CharacterChoice;
      break;
    }
    default:
      throw new Error(`Unknown setting "${key}".`);
  }
}

/** True when the settings say where to look, rather than only what to look for. */
export const hasPlace = (c: BattleConfig) =>
  c.links || c.folders.length + c.tags.length + c.properties.length + c.notes.length > 0;

/** Tasks can be gathered from the whole vault, but notes need to be narrowed down. */
export const hasSource = (c: BattleConfig) => c.tasks || hasPlace(c);

/** "1 note", "3 tasks" */
export const countOf = (c: BattleConfig, n: number) => `${n} ${c.tasks ? "task" : "note"}${n === 1 ? "" : "s"}`;

export function describeSource(c: BattleConfig): string {
  const filters = [
    c.folders.length && `in ${c.folders.map((f) => f || "the whole vault").join(" or ")}`,
    c.tags.length && `tagged ${c.tags.map((t) => `#${t}`).join(" or ")}`,
    c.properties.length &&
      `with ${c.properties.map((p) => (p.value ? `${p.key} = ${p.value}` : p.key)).join(" and ")}`,
  ].filter(Boolean);
  if (c.tasks && !hasPlace(c)) return "Unchecked tasks in the whole vault";
  const what = c.tasks ? "Unchecked tasks" : "Notes";
  const parts = filters.length ? [`${what} ${filters.join(", ")}`] : [];
  if (c.links) parts.push(c.tasks ? "Unchecked tasks in notes linked from here" : "Notes linked from here");
  if (c.notes.length) {
    const listed = `${c.notes.length} listed ${c.notes.length === 1 ? "note" : "notes"}`;
    parts.push(c.tasks ? `Unchecked tasks in ${listed}` : listed);
  }
  return parts.join(" + ");
}
