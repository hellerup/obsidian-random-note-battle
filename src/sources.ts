import { App, TFile, getAllTags, parseLinktext, parseYaml } from "obsidian";
import { type BattleConfig, type PropertyFilter } from "./config";
import { createRng, randomSeed, shuffle, toText } from "./dice";
import { MAX_FIGHTERS, type NoteBattleSettings } from "./settings";
import type { Fighter } from "./sim";
import { extractStatblock, normalizeFields, parseInlineFields, readStats } from "./stats";

const frontmatter = (app: App, file: TFile) =>
  normalizeFields(app.metadataCache.getFileCache(file)?.frontmatter);

function valueMatches(value: unknown, wanted: string | undefined): boolean {
  if (wanted === undefined) return value !== undefined && value !== null && value !== false;
  const values = Array.isArray(value) ? value : [value];
  const clean = (v: unknown) => toText(v).trim().replace(/^\[\[|\]\]$/g, "").toLowerCase();
  return values.some((v) => clean(v) === clean(wanted));
}

async function matchesProperties(app: App, file: TFile, filters: PropertyFilter[]): Promise<boolean> {
  const fields = frontmatter(app, file);
  const missing = filters.filter((f) => !valueMatches(fields[f.key], f.value));
  if (!missing.length) return true;
  const inline = parseInlineFields(await app.vault.cachedRead(file));
  return missing.every((f) => valueMatches(inline[f.key], f.value));
}

/** Folders, tags and properties narrow each other down; listed and linked notes are added on top. */
export async function findNotes(app: App, config: BattleConfig, sourcePath: string): Promise<TFile[]> {
  const found = new Map<string, TFile>();
  const { folders, tags, properties } = config;

  if (folders.length || tags.length || properties.length) {
    for (const folder of folders) {
      if (folder && !app.vault.getFolderByPath(folder)) throw new Error(`There is no folder called "${folder}".`);
    }
    let files = app.vault.getMarkdownFiles().filter((f) => f.path !== sourcePath);
    if (folders.length) files = files.filter((f) => folders.some((d) => !d || f.path.startsWith(`${d}/`)));
    if (tags.length) {
      files = files.filter((file) => {
        const cache = app.metadataCache.getFileCache(file);
        const own = ((cache && getAllTags(cache)) ?? []).map((t) => t.slice(1).toLowerCase());
        return own.some((t) => tags.some((tag) => t === tag || t.startsWith(`${tag}/`)));
      });
    }
    if (properties.length) {
      const keep = await Promise.all(files.map((f) => matchesProperties(app, f, properties)));
      files = files.filter((_, i) => keep[i]);
    }
    for (const file of files) found.set(file.path, file);
  }

  const add = (link: string, required: boolean) => {
    const file = app.metadataCache.getFirstLinkpathDest(parseLinktext(link).path, sourcePath);
    if (file?.extension === "md" && file.path !== sourcePath) found.set(file.path, file);
    else if (required) throw new Error(`Could not find the note "${link}".`);
  };
  for (const note of config.notes) add(note, true);
  if (config.links) {
    const cache = app.metadataCache.getCache(sourcePath);
    for (const link of [...(cache?.links ?? []), ...(cache?.frontmatterLinks ?? [])]) add(link.link, false);
  }
  return [...found.values()];
}

async function loadFighter(app: App, file: TFile, settings: NoteBattleSettings, fair: boolean): Promise<Fighter> {
  const base = { id: file.path, name: file.basename };
  if (fair) return { ...base, ...settings.defaults };
  const text = await app.vault.cachedRead(file);
  let statblock = {};
  try {
    statblock = normalizeFields(parseYaml(extractStatblock(text) ?? ""));
  } catch {
    // A broken statblock only means its values are not used.
  }
  const sources = [frontmatter(app, file), parseInlineFields(text), statblock];
  return { ...base, ...readStats(sources, settings.keys, settings.defaults) };
}

export const fighterLimit = (config: BattleConfig, settings: NoteBattleSettings) =>
  Math.min(MAX_FIGHTERS, Math.max(2, Math.round(config.max ?? settings.max)));

export async function drawFighters(
  app: App, config: BattleConfig, settings: NoteBattleSettings, sourcePath: string,
): Promise<Fighter[]> {
  const notes = await findNotes(app, config, sourcePath);
  if (notes.length < 2) {
    throw new Error(`A battle needs at least two notes, but ${notes.length ? "only one matches" : "none match"}.`);
  }
  const drawn = shuffle(createRng(randomSeed()), notes).slice(0, fighterLimit(config, settings));
  return Promise.all(drawn.map((file) => loadFighter(app, file, settings, config.fair ?? false)));
}

