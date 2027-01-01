import { App, PluginSettingTab, Setting, type SettingDefinitionControl, type SettingDefinitionItem } from "obsidian";
import type NoteBattlePlugin from "./main";
import { parseDice, toText } from "./dice";
import {
  ARENA_CHOICES, CHARACTER_CHOICES, WEAPON_SETS, type ArenaChoice, type CharacterChoice, type WeaponSet,
} from "./options";
import type { BattleMode, Stats } from "./sim";
import type { StatKeys } from "./stats";

export interface NoteBattleSettings {
  duration: number;
  max: number;
  mode: BattleMode;
  arena: ArenaChoice;
  weapons: WeaponSet;
  characters: CharacterChoice;
  keys: StatKeys;
  defaults: Stats;
}

export const DEFAULT_SETTINGS: NoteBattleSettings = {
  duration: 25,
  max: 12,
  mode: "hp",
  arena: "random",
  weapons: "all",
  characters: "mixed",
  keys: {
    hp: "hp, hit_points, health, kp",
    ac: "ac, armor_class, armour_class",
    attack: "attack, to_hit, attack_bonus",
    damage: "damage, dmg, damage_dice, skade",
  },
  defaults: { hp: 20, ac: 12, attack: 4, damage: "1d8+2" },
};

export const MIN_DURATION = 10;
export const MAX_DURATION = 60;
export const MAX_FIGHTERS = 24;

const STATS: [keyof Stats, string][] = [
  ["hp", "Hit points"], ["ac", "Armor class"], ["attack", "Attack bonus"], ["damage", "Damage"],
];

export class NoteBattleSettingTab extends PluginSettingTab {
  constructor(app: App, private readonly plugin: NoteBattlePlugin) {
    super(app, plugin);
  }

  /** Read by Obsidian 1.13 and later, which also makes these settings searchable. */
  getSettingDefinitions(): SettingDefinitionItem[] {
    return [
      {
        name: "Battle length",
        desc: "Seconds from the first step into the arena to the winner.",
        control: { type: "slider", key: "duration", min: MIN_DURATION, max: MAX_DURATION, step: 1 },
      },
      {
        name: "Most fighters in one battle",
        desc: "When more notes match, this many are drawn at random.",
        control: { type: "slider", key: "max", min: 2, max: MAX_FIGHTERS, step: 1 },
      },
      {
        name: "When a note is hit",
        control: {
          type: "dropdown",
          key: "mode",
          options: { hp: "It loses HP and dies at 0", onehit: "It dies at once" },
        },
      },
      {
        name: "Battleground",
        control: { type: "dropdown", key: "arena", options: ARENA_CHOICES },
      },
      {
        name: "Characters",
        desc: "Only changes how a battle looks. A class property on a note is always used, except for paper notes.",
        control: { type: "dropdown", key: "characters", options: CHARACTER_CHOICES },
      },
      {
        name: "Weapons",
        desc: "Only changes how a battle looks. A weapon property on a note is always used.",
        control: { type: "dropdown", key: "weapons", options: WEAPON_SETS },
      },
      {
        type: "group",
        heading: "Property names (separate alternatives with commas)",
        items: STATS.map(([stat, label]) => ({
          name: `${label} property`,
          control: {
            type: "text",
            key: `keys.${stat}`,
            validate: (value: string) => (value.trim() ? undefined : "Enter at least one property name."),
          },
        })),
      },
      {
        type: "group",
        heading: "Values for notes without stats",
        items: STATS.map(([stat, label]) => ({
          name: `Default ${label.toLowerCase()}`,
          control: {
            type: "text",
            key: `defaults.${stat}`,
            validate: (value: string) => checkDefault(stat, value),
          },
        })),
      },
    ];
  }

  getControlValue(key: string): unknown {
    const { settings } = this.plugin;
    const [group, stat] = key.split(".") as [string, keyof Stats];
    if (group === "keys") return settings.keys[stat];
    if (group === "defaults") return String(settings.defaults[stat]);
    return settings[key as "duration" | "max" | "mode" | "arena" | "weapons" | "characters"];
  }

  async setControlValue(key: string, value: unknown): Promise<void> {
    const { settings } = this.plugin;
    const [group, stat] = key.split(".") as [string, keyof Stats];
    const text = toText(value).trim();
    if (group === "keys") settings.keys[stat] = text;
    else if (group === "defaults" && stat === "damage") settings.defaults.damage = text;
    else if (group === "defaults" && stat !== "damage") settings.defaults[stat] = Math.round(Number(text));
    else if (key === "mode") settings.mode = value as BattleMode;
    else if (key === "arena") settings.arena = value as ArenaChoice;
    else if (key === "characters") settings.characters = value as CharacterChoice;
    else if (key === "weapons") settings.weapons = value as WeaponSet;
    else if (key === "duration" || key === "max") settings[key] = Number(value);
    await this.plugin.saveData(settings);
  }

  /** Only called by Obsidian versions before 1.13. Draws the same definitions by hand. */
  display(): void {
    this.containerEl.empty();
    for (const item of this.getSettingDefinitions()) {
      if ("type" in item && item.type === "group") {
        new Setting(this.containerEl).setName(item.heading ?? "").setHeading();
        for (const child of item.items ?? []) this.addControl(child as SettingDefinitionControl);
      } else {
        this.addControl(item as SettingDefinitionControl);
      }
    }
  }

  private addControl({ name, desc, control }: SettingDefinitionControl) {
    const setting = new Setting(this.containerEl).setName(name).setDesc(desc ?? "");
    const value = this.getControlValue(control.key);
    const save = (next: unknown) => void this.setControlValue(control.key, next);
    if (control.type === "slider") {
      setting.addSlider((s) =>
        s.setLimits(control.min, control.max, control.step).setValue(value as number).onChange(save),
      );
    } else if (control.type === "dropdown") {
      setting.addDropdown((d) => d.addOptions(control.options).setValue(value as string).onChange(save));
    } else if (control.type === "text") {
      setting.addText((t) =>
        t.setValue(value as string).onChange((next) => {
          if (!control.validate?.(next)) save(next);
        }),
      );
    }
  }
}

function checkDefault(stat: keyof Stats, value: string): string | undefined {
  if (stat === "damage") return parseDice(value) ? undefined : "Enter a number or dice, such as 1d8+2.";
  const number = Number(value);
  if (!value.trim() || !Number.isFinite(number)) return "Enter a number.";
  return stat === "hp" && number < 1 ? "Hit points must be at least 1." : undefined;
}
