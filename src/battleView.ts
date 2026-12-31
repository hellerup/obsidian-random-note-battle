import { Arena } from "./arena";
import { randomSeed } from "./dice";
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
  actions: ResultAction[];
  /** Called for a rematch, so new contenders can be drawn. Return null to cancel. */
  rematch(): Promise<Fighter[] | null>;
}

const DEATHS = ["is torn to shreds", "is crumpled up", "is archived for good", "is struck from the vault", "is deleted"];

/** The arena with its log and result panel. Knows nothing about Obsidian. */
export class BattleView {
  private arena: Arena | null = null;
  private readonly root: HTMLElement;
  private destroyed = false;

  constructor(parent: HTMLElement, private readonly options: BattleViewOptions) {
    this.root = parent.ownerDocument.createElement("div");
    this.root.className = "nb-battle";
    parent.append(this.root);
  }

  start(fighters: Fighter[]) {
    if (this.destroyed) return;
    this.clear();
    const { duration, mode } = this.options;
    const battle = createBattle(fighters, { seed: randomSeed(), duration, mode });

    const stage = this.el("div", "nb-stage", this.root);
    const count = this.el("div", "nb-count", stage, `${fighters.length} fighters`);
    const skip = this.el("button", "nb-skip", stage, "Skip");
    const log = this.el("div", "nb-log", this.root);
    const lines = this.logLines(battle);
    if (battle.damageScale > 1) {
      this.el("div", "nb-log-line is-note", log, `Tough crowd: all damage ×${battle.damageScale}`);
    }

    let standing = fighters.length;
    const onEvent = (event: BattleEvent) => {
      if (event.kill) count.textContent = --standing > 1 ? `${standing} standing` : "Winner!";
      if (event.kind === "clash") return;
      const line = this.el("div", `nb-log-line${event.kill ? " is-kill" : ""}`, log, lines(event));
      log.scrollTop = line.offsetTop;
    };
    const onEnd = () => {
      skip.remove();
      this.showResult(stage, battle.fighters[battle.winner]);
    };

    try {
      this.arena = new Arena(stage, battle, { onEvent, onEnd });
      skip.addEventListener("click", () => this.arena?.skip());
    } catch (error) {
      console.error("Note Battle: could not start the 3D arena", error);
      this.el("div", "nb-fallback", stage, "3D graphics are not available here, so this battle was fought on paper.");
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
    const name = (i: number) => battle.fighters[i].name;
    return (e: BattleEvent) => {
      const ac = battle.fighters[e.target].ac;
      if (!e.hit) return `${name(e.attacker)} misses ${name(e.target)} (${e.total} vs AC ${ac})`;
      const blow = `${name(e.attacker)} ${e.crit ? "crits" : "hits"} ${name(e.target)} for ${e.damage}`;
      return e.kill ? `${blow}. ${name(e.target)} ${DEATHS[e.target % DEATHS.length]}!` : blow;
    };
  }

  private showResult(stage: HTMLElement, winner: Fighter) {
    const panel = this.el("div", "nb-result", stage);
    this.el("div", "nb-result-caption", panel, "Last note standing");
    this.el("div", "nb-result-name", panel, winner.name);
    const row = this.el("div", "nb-result-actions", panel);
    for (const action of this.options.actions) {
      const button = this.el("button", action.primary ? "mod-cta" : "", row, action.label);
      button.addEventListener("click", async () => {
        if (action.once) button.disabled = true;
        await action.run(winner);
      });
    }
    const again = this.el("button", "", row, "Rematch");
    again.addEventListener("click", async () => {
      again.disabled = true;
      const fighters = await this.options.rematch();
      if (fighters) this.start(fighters);
      else again.disabled = false;
    });
  }

  private el<K extends keyof HTMLElementTagNameMap>(tag: K, className: string, parent: HTMLElement, text = "") {
    const el = parent.ownerDocument.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    parent.append(el);
    return el;
  }
}
