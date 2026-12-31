import { App, PluginSettingTab, Setting } from "obsidian";
import type NoteBattlePlugin from "./main";
import { parseDice } from "./dice";
import type { BattleMode, Stats } from "./sim";
import type { StatKeys } from "./stats";

export interface NoteBattleSettings {
  duration: number;
  max: number;
  mode: BattleMode;
  keys: StatKeys;
  defaults: Stats;
}

export const DEFAULT_SETTINGS: NoteBattleSettings = {
  duration: 25,
  max: 12,
  mode: "hp",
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

export class NoteBattleSettingTab extends PluginSettingTab {
  constructor(app: App, private readonly plugin: NoteBattlePlugin) {
    super(app, plugin);
  }

  display(): void {
    const { containerEl } = this;
    const { settings } = this.plugin;
    const save = () => this.plugin.saveData(settings);
    containerEl.empty();

    new Setting(containerEl)
      .setName("Battle length")
      .setDesc("Seconds from the first step into the arena to the winner.")
      .addSlider((s) =>
        s.setLimits(MIN_DURATION, MAX_DURATION, 1).setValue(settings.duration).onChange((v) => {
          settings.duration = v;
          void save();
        }),
      );
    new Setting(containerEl)
      .setName("Most fighters in one battle")
      .setDesc("When more notes match, this many are drawn at random.")
      .addSlider((s) =>
        s.setLimits(2, MAX_FIGHTERS, 1).setValue(settings.max).onChange((v) => {
          settings.max = v;
          void save();
        }),
      );
    new Setting(containerEl)
      .setName("When a note is hit")
      .addDropdown((d) =>
        d
          .addOptions({ hp: "It loses HP and dies at 0", onehit: "It dies at once" })
          .setValue(settings.mode)
          .onChange((v) => {
            settings.mode = v as BattleMode;
            void save();
          }),
      );

    new Setting(containerEl)
      .setName("Property names")
      .setDesc("Where to find each value on a note. Separate alternatives with commas; the first match is used.")
      .setHeading();
    const names: [keyof StatKeys, string][] = [
      ["hp", "Hit points"], ["ac", "Armor class"], ["attack", "Attack bonus"], ["damage", "Damage"],
    ];
    for (const [key, label] of names) {
      new Setting(containerEl).setName(label).addText((t) =>
        t.setValue(settings.keys[key]).onChange((v) => {
          settings.keys[key] = v.trim() || DEFAULT_SETTINGS.keys[key];
          void save();
        }),
      );
    }

    new Setting(containerEl)
      .setName("Values for notes without stats")
      .setDesc("Used for each value a note does not have.")
      .setHeading();
    for (const [key, label] of names) {
      new Setting(containerEl).setName(label).addText((t) =>
        t.setValue(String(settings.defaults[key])).onChange((v) => {
          if (key === "damage") {
            if (!parseDice(v)) return;
            settings.defaults.damage = v.trim();
          } else {
            const number = Number(v);
            if (!v.trim() || !Number.isFinite(number)) return;
            settings.defaults[key] = key === "hp" ? Math.max(1, Math.round(number)) : Math.round(number);
          }
          void save();
        }),
      );
    }
  }
}
