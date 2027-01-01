import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import esbuild from "esbuild";

const root = fileURLToPath(new URL("..", import.meta.url));

const out = new URL("./.build/lib.mjs", import.meta.url);
mkdirSync(new URL("./.build/", import.meta.url), { recursive: true });
await esbuild.build({
  stdin: {
    contents: ["dice", "sim", "config", "stats", "tasks", "options"].map((m) => `export * from "./src/${m}";`).join("\n"),
    resolveDir: new URL("..", import.meta.url).pathname.replaceAll("%20", " "),
  },
  bundle: true, format: "esm", outfile: out.pathname.replaceAll("%20", " "),
});
const { isRanged, parseArena, parseHero, parseWeapon, pickArena, pickGear, readLooks, describeSource, hasSource, locateTask, readOpenTask, taskName, taskTags, averageDice, createBattle, createRng, parseConfig, parseDice, parseInlineFields, extractStatblock, readStats, rollDice } =
  await import(out);

const fighter = (i, stats = {}) => ({ id: `${i}`, name: `N${i}`, hp: 20, ac: 12, attack: 4, damage: "1d8+2", ...stats });
const group = (n, stats) => Array.from({ length: n }, (_, i) => fighter(i, stats));
const battle = (fighters, seed, mode = "hp", duration = 25) => createBattle(fighters, { seed, duration, mode });

test("dice", () => {
  const avg = (s) => averageDice(parseDice(s));
  assert.equal(avg("2d6+3"), 10);
  assert.equal(avg("1T8 + 1d4 - 1"), 6);
  assert.equal(avg("5 (1d6+2) slashing"), 5.5);
  assert.equal(avg(7), 7);
  assert.equal(avg("d6−1"), 2.5);
  assert.equal(parseDice("none"), null);
  const rng = createRng(1);
  for (let i = 0; i < 2000; i++) {
    const roll = rollDice(rng, parseDice("2d6+3"));
    assert.ok(roll >= 5 && roll <= 15);
  }
});

test("every battle is consistent and fits its schedule", () => {
  const line = [];
  const cases = {
    "duel": group(2), "one-hit wonders": group(2, { hp: 1 }), "tanks": group(2, { hp: 500, damage: "1" }),
    "untouchable": group(4, { ac: 99 }), "melee of 12": group(12), "24 dragons": group(24, { hp: 300, ac: 19, attack: 11, damage: "2d10+8" }),
    "goliath": [fighter(0, { hp: 1000, damage: "10d10" }), ...group(7).map((f, i) => ({ ...f, id: `g${i}` }))],
  };
  for (const [name, fighters] of Object.entries(cases)) {
    let most = 0, least = Infinity, tightest = Infinity;
    for (let seed = 0; seed < 60; seed++) {
      for (const mode of ["hp", "onehit"]) {
        const b = battle(fighters, seed, mode);
        const hp = fighters.map((f) => f.hp);
        let clock = b.introEnd - 1;
        for (const e of b.events) {
          assert.ok(hp[e.attacker] > 0 && hp[e.target] > 0 && e.attacker !== e.target, `${name}: the dead do not fight`);
          assert.ok(e.start < e.impact && e.impact > clock);
          tightest = Math.min(tightest, e.impact - clock);
          clock = e.impact;
          if (e.kind === "attack") hp[e.target] = e.hpAfter;
        }
        assert.deepEqual(hp.map((h, i) => h > 0 && i).filter((i) => i !== false), [b.winner]);
        assert.ok(Math.abs(b.events.at(-1).impact - b.fightEnd) < 1e-6);
        assert.ok(b.fightEnd < b.duration);
        most = Math.max(most, b.events.length);
        least = Math.min(least, b.events.length);
      }
    }
    line.push(`${name}: ${least}-${most} events, tightest gap ${tightest.toFixed(2)}s, scale ×${battle(fighters, 1).damageScale}`);
  }
  console.log(line.join("\n"));
});

test("equal stats give equal odds", () => {
  const n = 5, runs = 5000, wins = Array(n).fill(0);
  for (let seed = 0; seed < runs; seed++) wins[battle(group(n), seed * 7919).winner]++;
  const chi = wins.reduce((s, w) => s + (w - runs / n) ** 2 / (runs / n), 0);
  console.log("wins", wins, "chi²", chi.toFixed(2));
  assert.ok(chi < 18.5, `chi² ${chi}`); // p = 0.001 at 4 degrees of freedom
});

test("better stats win more often", () => {
  for (const better of [{ hp: 40 }, { ac: 18 }, { attack: 10 }, { damage: "2d8+6" }]) {
    let wins = 0;
    for (let seed = 0; seed < 600; seed++) wins += battle([fighter(0, better), fighter(1)], seed).winner === 0;
    console.log(JSON.stringify(better), `${Math.round(wins / 6)}%`);
    assert.ok(wins > 360);
  }
});

test("block settings", () => {
  const c = parseConfig('folder: Monsters/Forest, NPCs/\ntag: #monster\nproperty: type = "beast"\nnotes:\n- [[Goblin|gob]]\n- [[Orc]]\nmax: 6\nfair: true\nmode: onehit');
  assert.deepEqual(c.folders, ["Monsters/Forest", "NPCs"]);
  assert.deepEqual(c.tags, ["monster"]);
  assert.deepEqual(c.properties, [{ key: "type", value: "beast" }]);
  assert.deepEqual(c.notes, ["Goblin", "Orc"]);
  assert.equal(c.max, 6);
  assert.equal(c.fair, true);
  assert.deepEqual(parseConfig("[[A]]\n[[B]]").notes, ["A", "B"]);
  assert.deepEqual(parseConfig("folder: /").folders, [""]);
  assert.throws(() => parseConfig("max: lots"), /number/);
  assert.throws(() => parseConfig("fodler: x"), /Unknown/);
});

test("reading tasks", () => {
  assert.equal(readOpenTask("- [ ] Build a robot"), "Build a robot");
  assert.equal(readOpenTask("\t* [ ] nested "), "nested");
  assert.equal(readOpenTask("> 1. [ ] quoted"), "quoted");
  for (const other of ["- [x] done", "- [-] cancelled", "- plain", "- [ ] ", "[ ] no bullet", undefined]) {
    assert.equal(readOpenTask(other), undefined, other);
  }
  assert.equal(taskName("**Build** a [[Robot|big robot]] #idea/tech [hp:: 40] ➕ 2026-01-02 📅 2026-12-31 ⏫"), "Build a big robot");
  assert.equal(taskName("Water plants 🔁 every week 📅 2026-12-31 ^abc-1"), "Water plants");
  assert.equal(taskName("Read [this](https://example.com) in [[Books#New]]"), "Read this in Books");
  assert.equal(taskName("Issue #42 (see notes)"), "Issue #42 (see notes)");
  assert.equal(taskName("#idea"), "#idea");
  assert.deepEqual(taskTags("x #Idea/Tech y #sjov-æøå"), ["idea/tech", "sjov-æøå"]);
  const note = "# New line\n- [ ] A\n- [ ] B";
  assert.equal(locateTask(note, { line: 2, text: "B" }), 2);
  assert.equal(locateTask(note, { line: 1, text: "B" }), 2);
  assert.equal(locateTask(note, { line: 9, text: "gone" }), 2);
  assert.ok(hasSource(parseConfig("tasks: true")));
  assert.equal(describeSource(parseConfig("tasks: true")), "Unchecked tasks in the whole vault");
  assert.equal(describeSource(parseConfig("tasks: true\nfolder: Ideas")), "Unchecked tasks in Ideas");
  assert.equal(parseConfig("tasks: false\nfolder: Ideas").tasks, false);
});

test("battlegrounds and weapons", () => {
  assert.equal(parseConfig("arena: Night sky").arena, "sky");
  assert.equal(parseConfig("battleground: forest").arena, "woods");
  assert.equal(parseConfig("arena: random\nweapons: ranged").weapons, "ranged");
  assert.equal(parseConfig("arena: random").arena, "random");
  assert.equal(parseConfig("arena:").arena, undefined);
  assert.throws(() => parseConfig("arena: moon"), /must be colosseum, woods/);
  assert.throws(() => parseConfig("weapons: guns"), /all, melee or ranged/);
  assert.equal(parseArena("constructor"), undefined);
  const seen = new Set(Array.from({ length: 400 }, () => pickArena("random")));
  assert.deepEqual([...seen].sort(), ["colosseum", "desert", "sky", "underground", "woods"]);
  for (const [text, kind] of [["Heavy crossbow", "crossbow"], ["Longbow", "bow"], ["Bue", "bow"], ["Langbue +1", "bow"], ["Staff of fire", "wand"],
    ["Longsword +1", "sword"], ["økse", "axe"], ["Warhammer", "hammer"], ["fists", undefined]]) assert.equal(parseWeapon(text), kind, text);
  assert.deepEqual(readLooks([{ class: "Paladin 5" }, parseInlineFields("weapon:: Shortbow")]), { weapon: "bow", hero: "fighter" });
  assert.deepEqual(readLooks([{}]), { weapon: undefined, hero: undefined });
  for (const [text, hero] of [["High Priest", "cleric"], ["troldmand", "wizard"], ["Tyv", "rogue"], ["Warlock", "wizard"], ["baker", undefined]]) {
    assert.equal(parseHero(text), hero, text);
  }
  assert.deepEqual(pickGear({ weapon: "bow" }, 0, "mixed", "melee"), { hero: "rogue", weapon: "bow" });
  assert.deepEqual(pickGear({ hero: "wizard" }, 1, "fighter", "melee"), { hero: "wizard", weapon: "pencil" });
  assert.deepEqual(pickGear({ hero: "wizard" }, 0, "paper", "all"), { hero: "paper", weapon: "sword" });
  assert.equal(parseConfig("characters: Wizards").characters, "wizard");
  assert.equal(parseConfig("characters: paper").characters, "paper");
  assert.throws(() => parseConfig("characters: robots"), /must be mixed/);
  for (const characters of ["mixed", "paper", "fighter", "wizard", "cleric", "rogue"]) {
    const deal = (set) => Array.from({ length: 24 }, (_, i) => pickGear({}, i, characters, set));
    assert.ok(deal("melee").every((g) => !isRanged(g.weapon)), characters);
    assert.ok(deal("ranged").every((g) => isRanged(g.weapon)), characters);
    assert.equal(new Set(deal("all").map((g) => g.hero)).size, characters === "mixed" ? 4 : 1);
  }
  assert.equal(new Set(Array.from({ length: 12 }, (_, i) => pickGear({}, i, "mixed", "all").weapon)).size, 8);
});

test("settings work on old and new Obsidian versions", async () => {
  const stub = `
    export const drawn = [];
    export class PluginSettingTab { constructor() { this.containerEl = { empty() {} }; } }
    const input = (kind) => ({ kind, setLimits() { return this; }, addOptions() { return this; }, setValue(v) { this.value = v; return this; }, onChange(f) { this.change = f; return this; } });
    export class Setting {
      constructor() { drawn.push(this); }
      setName(n) { this.name = n; return this; } setDesc() { return this; } setHeading() { return this; }
      addSlider(f) { f(this.input = input("slider")); return this; }
      addDropdown(f) { f(this.input = input("dropdown")); return this; }
      addText(f) { f(this.input = input("text")); return this; }
    }`;
  const file = new URL("./.build/settings.mjs", import.meta.url);
  await esbuild.build({
    stdin: { contents: 'export * from "./src/settings.ts"; export { drawn } from "obsidian";', resolveDir: root },
    bundle: true, format: "esm", outfile: fileURLToPath(file),
    plugins: [{ name: "stub", setup(b) {
      b.onResolve({ filter: /^obsidian$/ }, () => ({ path: "obsidian", namespace: "stub" }));
      b.onLoad({ filter: /.*/, namespace: "stub" }, () => ({ contents: stub }));
    } }],
  });
  const { DEFAULT_SETTINGS, NoteBattleSettingTab, drawn } = await import(file);
  assert.equal(DEFAULT_SETTINGS.arena, "random");
  const settings = structuredClone(DEFAULT_SETTINGS);
  let saves = 0;
  const tab = new NoteBattleSettingTab({}, { settings, saveData: async () => void saves++ });

  // Every control reads its current value, accepts it, and writes it back unchanged.
  const controls = tab.getSettingDefinitions().flatMap((d) => d.items ?? [d]).map((d) => d.control);
  assert.equal(controls.length, 14);
  for (const { key, validate } of controls) {
    const value = tab.getControlValue(key);
    assert.notEqual(value, undefined, key);
    assert.equal(validate?.(value), undefined, key);
    await tab.setControlValue(key, value);
  }
  assert.deepEqual(settings, DEFAULT_SETTINGS);
  assert.equal(saves, 14);

  tab.display();
  const field = (name) => drawn.find((s) => s.name === name).input;
  assert.equal(drawn.length, 16);
  field("Default hit points").change("35");
  field("Default hit points").change("0");
  field("Default armor class").change("abc");
  field("Default damage").change("2d6");
  field("Hit points property").change("life");
  field("Battle length").change(30);
  field("When a note is hit").change("onehit");
  field("Battleground").change("desert");
  field("Weapons").change("ranged");
  field("Characters").change("paper");
  assert.equal(settings.characters, "paper");
  assert.equal(settings.arena, "desert");
  assert.equal(settings.weapons, "ranged");
  assert.deepEqual(settings.defaults, { hp: 35, ac: 12, attack: 4, damage: "2d6" });
  assert.equal(settings.keys.hp, "life");
  assert.equal(settings.duration, 30);
  assert.equal(settings.mode, "onehit");
});

test("stats from properties, inline fields and statblocks", () => {
  const keys = { hp: "hp, kp", ac: "ac", attack: "attack", damage: "damage, skade" };
  const base = { hp: 20, ac: 12, attack: 4, damage: "1d8+2" };
  const text = "---\nx: y\n---\nhp:: 33\n- **AC**:: 15 (leather)\nIt has [skade:: 2T6+1] today";
  assert.deepEqual(readStats([{}, parseInlineFields(text)], keys, base), { hp: 33, ac: 15, attack: 4, damage: "2T6+1" });
  assert.equal(readStats([{ hp: "45 (6d10+12)" }], keys, base).hp, 45);
  assert.equal(readStats([{ hp: "6d10+12" }], keys, base).hp, 45);
  assert.equal(readStats([{ hp: "12d6" }], keys, base).hp, 42);
  assert.deepEqual(readStats([{ damage: "lots", hp: 0, ac: null }], keys, base), { ...base, hp: 1 });
  const actions = [{ name: "Multiattack", desc: "Two attacks." }, { name: "Bite", desc: "+6 to hit. Hit: 9 (2d4 + 4) piercing" }];
  assert.deepEqual(readStats([{ actions }], keys, base), { ...base, attack: 6, damage: "2d4 + 4" });
  assert.equal(extractStatblock("a\n```statblock\nhp: 9\n```\n"), "hp: 9\n");
});
