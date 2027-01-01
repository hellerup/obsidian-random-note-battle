export const ARENAS = {
  colosseum: "Colosseum",
  woods: "Woods",
  desert: "Desert",
  sky: "Night sky",
  underground: "Underground",
} as const;
export type ArenaKind = keyof typeof ARENAS;
export type ArenaChoice = ArenaKind | "random";
export const ARENA_CHOICES: Record<ArenaChoice, string> = { ...ARENAS, random: "Random" };

export const WEAPON_SETS = { all: "Melee and ranged", melee: "Melee only", ranged: "Ranged only" } as const;
export type WeaponSet = keyof typeof WEAPON_SETS;

export type WeaponKind = "sword" | "axe" | "hammer" | "pencil" | "dagger" | "bow" | "crossbow" | "wand";
const RANGED: WeaponKind[] = ["bow", "crossbow", "wand"];
export const isRanged = (weapon: WeaponKind) => RANGED.includes(weapon);

export type Hero = "fighter" | "wizard" | "cleric" | "rogue";
export const CHARACTER_CHOICES = {
  mixed: "All classes", fighter: "Only fighters", wizard: "Only wizards", cleric: "Only clerics", rogue: "Only rogues",
  paper: "Paper notes",
} as const;
export type CharacterChoice = keyof typeof CHARACTER_CHOICES;

const HEROES: Hero[] = ["fighter", "wizard", "cleric", "rogue"];
const ARMOURY: Record<Hero, Record<WeaponSet, WeaponKind[]>> = {
  fighter: { all: ["sword", "axe"], melee: ["sword", "axe"], ranged: ["crossbow"] },
  wizard: { all: ["wand", "pencil"], melee: ["pencil"], ranged: ["wand"] },
  cleric: { all: ["hammer"], melee: ["hammer"], ranged: ["wand"] },
  rogue: { all: ["bow", "dagger", "crossbow"], melee: ["dagger"], ranged: ["bow", "crossbow"] },
};
const PAPER_WEAPONS: Record<WeaponSet, WeaponKind[]> = {
  all: ["sword", "bow", "axe", "wand", "hammer", "crossbow", "pencil"],
  melee: ["sword", "axe", "hammer", "pencil"],
  ranged: RANGED,
};
const WIELDER: Record<WeaponKind, Hero> = {
  sword: "fighter", axe: "fighter", hammer: "cleric", wand: "wizard", pencil: "wizard",
  dagger: "rogue", bow: "rogue", crossbow: "rogue",
};

export interface Gear {
  hero: Hero | "paper";
  weapon: WeaponKind;
}

/**
 * Decides who a fighter is and what it carries. What the note says always wins. Fighters arrive in
 * random order, so dealing out the rest in turn is random too.
 */
export function pickGear(
  own: { weapon?: WeaponKind; hero?: Hero }, index: number, characters: CharacterChoice, set: WeaponSet,
): Gear {
  const deal = <T>(options: T[], turn: number) => options[turn % options.length];
  if (characters === "paper") return { hero: "paper", weapon: own.weapon ?? deal(PAPER_WEAPONS[set], index) };
  const mixed = characters === "mixed";
  const hero = own.hero ?? (!mixed ? characters : own.weapon ? WIELDER[own.weapon] : deal(HEROES, index));
  return { hero, weapon: own.weapon ?? deal(ARMOURY[hero][set], mixed ? Math.floor(index / HEROES.length) : index) };
}

/** Understands the class names people use for their characters, in English and Danish. */
export function parseHero(text: string): Hero | undefined {
  const names: [RegExp, Hero][] = [
    [/rogue|thief|assassin|ranger|scout|bard|tyv|snigmorder/, "rogue"],
    [/wizard|mage|sorcer|warlock|witch|druid|troldmand|magiker|heks/, "wizard"],
    [/cleric|priest|monk|healer|præst|munk/, "cleric"],
    [/fighter|warrior|barbarian|paladin|knight|soldier|kriger|ridder/, "fighter"],
  ];
  return names.find(([pattern]) => pattern.test(text.toLowerCase()))?.[1];
}

export function parseArena(text: string): ArenaChoice | undefined {
  const name = text.trim().toLowerCase();
  if (/^(night ?sky|sky|night|stars)$/.test(name)) return "sky";
  if (/^(woods?|forest)$/.test(name)) return "woods";
  if (/^(underground|caves?|dungeon)$/.test(name)) return "underground";
  return Object.hasOwn(ARENA_CHOICES, name) ? (name as ArenaChoice) : undefined;
}

export function pickArena(choice: ArenaChoice): ArenaKind {
  if (choice !== "random") return choice;
  const kinds = Object.keys(ARENAS) as ArenaKind[];
  return kinds[Math.floor(Math.random() * kinds.length)];
}

/** Understands names people already have on their notes, such as "Heavy crossbow" or "Longsword +1". */
export function parseWeapon(text: string): WeaponKind | undefined {
  const names: [RegExp, WeaponKind][] = [
    [/crossbow|armbrøst/, "crossbow"],
    [/bow|\bbue|bue\b/, "bow"],
    [/wand|staff|magic|spell|stav/, "wand"],
    [/dagger|knife|dolk|kniv/, "dagger"],
    [/sword|blade|sværd/, "sword"],
    [/axe|økse/, "axe"],
    [/hammer|mace|club|kølle/, "hammer"],
    [/pencil|\bpen\b|blyant/, "pencil"],
  ];
  return names.find(([pattern]) => pattern.test(text.toLowerCase()))?.[1];
}
