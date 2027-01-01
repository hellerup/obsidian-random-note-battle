import { App, TFile, getAllTags, parseFrontMatterTags, parseLinktext, parseYaml } from "obsidian";
import { hasPlace, type BattleConfig, type PropertyFilter } from "./config";
import { createRng, randomSeed, shuffle, toText } from "./dice";
import { MAX_FIGHTERS, type NoteBattleSettings } from "./settings";
import type { Fighter } from "./sim";
import { extractStatblock, normalizeFields, parseInlineFields, readLooks, readStats } from "./stats";
import { readOpenTask, taskName, taskTags, type Task } from "./tasks";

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

const hasTag = (own: string[], wanted: string[]) =>
  own.some((t) => wanted.some((tag) => t === tag || t.startsWith(`${tag}/`)));

/** Folders, tags and properties narrow each other down; listed and linked notes are added on top. */
async function findNotes(app: App, config: BattleConfig, sourcePath: string): Promise<TFile[]> {
  // The note with the battle in it does not fight, but its tasks may.
  const allowed = (file: TFile) => config.tasks || file.path !== sourcePath;
  const found = new Map<string, TFile>();
  const { folders, tags, properties } = config;

  if (folders.length || tags.length || properties.length) {
    for (const folder of folders) {
      if (folder && !app.vault.getFolderByPath(folder)) throw new Error(`There is no folder called "${folder}".`);
    }
    let files = app.vault.getMarkdownFiles().filter(allowed);
    if (folders.length) files = files.filter((f) => folders.some((d) => !d || f.path.startsWith(`${d}/`)));
    if (tags.length) {
      files = files.filter((file) => {
        const cache = app.metadataCache.getFileCache(file);
        const own = ((cache && getAllTags(cache)) ?? []).map((t) => t.slice(1).toLowerCase());
        return hasTag(own, tags);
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
    if (file?.extension === "md" && allowed(file)) found.set(file.path, file);
    else if (required) throw new Error(`Could not find the note "${link}".`);
  };
  for (const note of config.notes) add(note, true);
  if (config.links) {
    const cache = app.metadataCache.getCache(sourcePath);
    for (const link of [...(cache?.links ?? []), ...(cache?.frontmatterLinks ?? [])]) add(link.link, false);
  }
  return [...found.values()];
}

export interface Contender {
  file: TFile;
  task?: Task;
}

async function findTasks(app: App, file: TFile, tags: string[]): Promise<Contender[]> {
  const cache = app.metadataCache.getFileCache(file);
  const open = (cache?.listItems ?? []).filter((item) => item.task === " ");
  if (!cache || !open.length) return [];

  // A tag on a list item belongs to that item. Any other tag covers every task in the note.
  const itemLines = new Set(cache.listItems?.map((item) => item.position.start.line));
  const noteTags = [
    ...(parseFrontMatterTags(cache.frontmatter) ?? []),
    ...(cache.tags ?? []).filter((t) => !itemLines.has(t.position.start.line)).map((t) => t.tag),
  ].map((t) => t.replace(/^#/, "").toLowerCase());
  const covered = !tags.length || hasTag(noteTags, tags);

  const lines = (await app.vault.cachedRead(file)).split("\n");
  return open.flatMap((item) => {
    const { line } = item.position.start;
    const text = readOpenTask(lines[line]);
    return text && (covered || hasTag(taskTags(text), tags)) ? [{ file, task: { line, text } }] : [];
  });
}

/** Everyone who could be drawn for this battle. */
export async function findContenders(app: App, config: BattleConfig, sourcePath: string): Promise<Contender[]> {
  if (!config.tasks) return (await findNotes(app, config, sourcePath)).map((file) => ({ file }));
  const where = hasPlace(config) ? config : { ...config, folders: [""] };
  const files = await findNotes(app, where, sourcePath);
  return (await Promise.all(files.map((file) => findTasks(app, file, config.tags)))).flat();
}

async function loadFighter(
  app: App, { file, task }: Contender, settings: NoteBattleSettings, fair: boolean,
): Promise<Fighter> {
  const text = task ? task.text : await app.vault.cachedRead(file);
  const sources = [parseInlineFields(text)];
  if (!task) {
    sources.unshift(frontmatter(app, file));
    try {
      sources.push(normalizeFields(parseYaml(extractStatblock(text) ?? "")));
    } catch {
      // A broken statblock only means its values are not used.
    }
  }
  const stats = fair ? settings.defaults : readStats(sources, settings.keys, settings.defaults);
  const name = task ? taskName(task.text) : file.basename;
  return { id: file.path, name, task, ...readLooks(sources), ...stats };
}

export const fighterLimit = (config: BattleConfig, settings: NoteBattleSettings) =>
  Math.min(MAX_FIGHTERS, Math.max(2, Math.round(config.max ?? settings.max)));

export async function drawFighters(
  app: App, config: BattleConfig, settings: NoteBattleSettings, sourcePath: string,
): Promise<Fighter[]> {
  const contenders = await findContenders(app, config, sourcePath);
  if (contenders.length < 2) {
    const found = contenders.length ? "only one matches" : "none match";
    throw new Error(`A battle needs at least two ${config.tasks ? "unchecked tasks" : "notes"}, but ${found}.`);
  }
  const drawn = shuffle(createRng(randomSeed()), contenders).slice(0, fighterLimit(config, settings));
  return Promise.all(drawn.map((contender) => loadFighter(app, contender, settings, config.fair ?? false)));
}

