import { Arena } from "./arena";
import { randomSeed } from "./dice";
import { pickArena, type ArenaChoice, type CharacterChoice, type WeaponSet } from "./options";
import { createBattle, type Battle, type BattleEvent, type BattleMode, type Fighter } from "./sim";

export interface ResultAction {
  label: string;
  primary?: boolean;
  /** Buttons that write something can only be used once per battle. */
  once?: boolean;
  run(winner: Fighter): void | Promise<void>;
}

export interface BattleViewOptions {
  duration: number;
  mode: BattleMode;
  arena: ArenaChoice;
  weapons: WeaponSet;
  characters: CharacterChoice;
  actions: ResultAction[];
  /** Called for a rematch, so new contenders can be drawn. Return null to cancel. */
  rematch(): Promise<Fighter[] | null>;
}

const DEATHS = ["is torn to shreds", "is crumpled up", "is archived for good", "is struck from the vault", "is deleted"];

/** The arena with its log and result panel. */
export class BattleView {
  private arena: Arena | null = null;
  private readonly root: HTMLElement;
  private destroyed = false;

  constructor(parent: HTMLElement, private readonly options: BattleViewOptions) {
    this.root = parent.createDiv({ cls: "nb-battle" });
  }

  start(fighters: Fighter[]) {
    if (this.destroyed) return;
    this.clear();
    const { duration, mode, weapons, characters } = this.options;
    const battle = createBattle(fighters, { seed: randomSeed(), duration, mode });

    const stage = this.root.createDiv({ cls: "nb-stage" });
    const count = stage.createDiv({ cls: "nb-count", text: `${fighters.length} fighters` });
    const skip = stage.createEl("button", { cls: "nb-skip", text: "Skip" });
    const log = this.root.createDiv({ cls: "nb-log" });
    const lines = this.logLines(battle);
    if (battle.damageScale > 1) {
      log.createDiv({ cls: "nb-log-line is-note", text: `Tough crowd: all damage ×${battle.damageScale}` });
    }

    let standing = fighters.length;
    const onEvent = (event: BattleEvent) => {
      if (event.kill) count.textContent = --standing > 1 ? `${standing} standing` : "Winner!";
      if (event.kind === "clash") return;
      const line = log.createDiv({ cls: `nb-log-line${event.kill ? " is-kill" : ""}`, text: lines(event) });
      log.scrollTop = line.offsetTop;
    };
    const onEnd = () => {
      skip.remove();
      this.showResult(stage, battle.fighters[battle.winner]);
    };

    try {
      this.arena = new Arena(stage, battle, { arena: pickArena(this.options.arena), weapons, characters, onEvent, onEnd });
      skip.addEventListener("click", () => this.arena?.skip());
    } catch (error) {
      console.error("Note Battle: could not start the 3D arena", error);
      stage.createDiv({ cls: "nb-fallback", text: "3D graphics are not available here, so this battle was fought on paper." });
      battle.events.forEach(onEvent);
      onEnd();
    }
  }

  destroy() {
    this.destroyed = true;
    this.clear();
    this.root.remove();
  }

  private clear() {
    this.arena?.dispose();
    this.arena = null;
    this.root.replaceChildren();
  }

  private logLines(battle: Battle) {
    // Tasks can be whole sentences, which would drown the log.
    const name = (i: number) => {
      const full = battle.fighters[i].name;
      return full.length > 42 ? `${full.slice(0, 40).trimEnd()}…` : full;
    };
    return (e: BattleEvent) => {
      const ac = battle.fighters[e.target].ac;
      if (!e.hit) return `${name(e.attacker)} misses ${name(e.target)} (${e.total} vs AC ${ac})`;
      const blow = `${name(e.attacker)} ${e.crit ? "crits" : "hits"} ${name(e.target)} for ${e.damage}`;
      return e.kill ? `${blow}. ${name(e.target)} ${DEATHS[e.target % DEATHS.length]}!` : blow;
    };
  }

  private showResult(stage: HTMLElement, winner: Fighter) {
    const panel = stage.createDiv({ cls: "nb-result" });
    panel.createDiv({ cls: "nb-result-caption", text: `Last ${winner.task ? "task" : "note"} standing` });
    panel.createDiv({ cls: "nb-result-name", text: winner.name });
    const row = panel.createDiv({ cls: "nb-result-actions" });
    for (const action of this.options.actions) {
      const button = row.createEl("button", { cls: action.primary ? "mod-cta" : "", text: action.label });
      button.addEventListener("click", () => {
        if (action.once) button.disabled = true;
        void action.run(winner);
      });
    }
    const again = row.createEl("button", { text: "Rematch" });
    const rematch = async () => {
      again.disabled = true;
      const fighters = await this.options.rematch();
      if (fighters) this.start(fighters);
      else again.disabled = false;
    };
    again.addEventListener("click", () => void rematch());
  }
}
