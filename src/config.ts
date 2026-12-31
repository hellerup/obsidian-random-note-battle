import type { BattleMode } from "./sim";

export interface BattleConfig {
  folders: string[];
  tags: string[];
  properties: PropertyFilter[];
  notes: string[];
  /** Include every note linked from the note the battle is started in. */
  links: boolean;
  max?: number;
  duration?: number;
  mode?: BattleMode;
  /** Ignore the stats on the notes, giving everyone the same odds. */
  fair?: boolean;
  title?: string;
}

export interface PropertyFilter {
  key: string;
  /** Undefined means "has this property at all". */
  value?: string;
}

export const emptyConfig = (): BattleConfig => ({
  folders: [], tags: [], properties: [], notes: [], links: false,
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
    case "max": case "fighters": config.max = toNumber(key, text); break;
    case "duration": case "seconds": config.duration = toNumber(key, text); break;
    case "fair": config.fair = isYes(text); break;
    case "title": config.title = text; break;
    case "mode":
      if (text !== "hp" && text !== "onehit") throw new Error(`"mode" must be "hp" or "onehit".`);
      config.mode = text;
      break;
    default:
      throw new Error(`Unknown setting "${key}".`);
  }
}

export const hasSource = (c: BattleConfig) =>
  c.links || c.folders.length + c.tags.length + c.properties.length + c.notes.length > 0;

export function describeSource(c: BattleConfig): string {
  const filters = [
    c.folders.length && `in ${c.folders.map((f) => f || "the whole vault").join(" or ")}`,
    c.tags.length && `tagged ${c.tags.map((t) => `#${t}`).join(" or ")}`,
    c.properties.length &&
      `with ${c.properties.map((p) => (p.value ? `${p.key} = ${p.value}` : p.key)).join(" and ")}`,
  ].filter(Boolean);
  const parts = filters.length ? [`Notes ${filters.join(", ")}`] : [];
  if (c.links) parts.push("Notes linked from here");
  if (c.notes.length) parts.push(`${c.notes.length} listed ${c.notes.length === 1 ? "note" : "notes"}`);
  return parts.join(" + ");
}
