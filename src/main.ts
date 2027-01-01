import {
  App, MarkdownPostProcessorContext, MarkdownRenderChild, Modal, Notice, Plugin, TAbstractFile, TFile, TFolder,
} from "obsidian";
import { BattleView, type ResultAction } from "./battleView";
import { countOf, describeSource, emptyConfig, hasSource, parseConfig, type BattleConfig } from "./config";
import { LauncherModal } from "./launcher";
import {
  DEFAULT_SETTINGS, MAX_DURATION, MIN_DURATION, NoteBattleSettingTab, type NoteBattleSettings,
} from "./settings";
import type { Fighter } from "./sim";
import { drawFighters, fighterLimit, findContenders } from "./sources";
import { locateTask } from "./tasks";

const TEMPLATE = "```battle\nfolder: \ntag: \n```\n";

export default class NoteBattlePlugin extends Plugin {
  settings: NoteBattleSettings = DEFAULT_SETTINGS;

  async onload() {
    const saved = ((await this.loadData()) ?? {}) as Partial<NoteBattleSettings>;
    this.settings = {
      ...DEFAULT_SETTINGS,
      ...saved,
      keys: { ...DEFAULT_SETTINGS.keys, ...saved.keys },
      defaults: { ...DEFAULT_SETTINGS.defaults, ...saved.defaults },
    };
    this.addSettingTab(new NoteBattleSettingTab(this.app, this));

    this.registerMarkdownCodeBlockProcessor("battle", (source, el, ctx) => {
      ctx.addChild(new BattleBlock(el, this, source, ctx));
    });

    this.addRibbonIcon("swords", "Start a note battle", () => this.openLauncher());
    this.addCommand({ id: "start", name: "Start a battle", callback: () => this.openLauncher() });
    this.addCommand({
      id: "start-folder",
      name: "Start a battle in the current folder",
      checkCallback: (checking) => {
        const folder = this.app.workspace.getActiveFile()?.parent;
        if (!folder) return false;
        if (!checking) void this.openArena({ ...emptyConfig(), folders: [folder.isRoot() ? "" : folder.path] }, "");
        return true;
      },
    });
    this.addCommand({
      id: "start-links",
      name: "Start a battle between the notes linked here",
      checkCallback: (checking) => {
        const file = this.app.workspace.getActiveFile();
        if (!file) return false;
        if (!checking) void this.openArena({ ...emptyConfig(), links: true }, file.path);
        return true;
      },
    });
    this.addCommand({
      id: "start-tasks",
      name: "Start a battle between the unchecked tasks in this note",
      checkCallback: (checking) => {
        const file = this.app.workspace.getActiveFile();
        if (file?.extension !== "md") return false;
        if (!checking) void this.openArena({ ...emptyConfig(), notes: [file.path], tasks: true }, file.path);
        return true;
      },
    });
    this.addCommand({
      id: "insert-block",
      name: "Insert a battle block",
      editorCallback: (editor) => editor.replaceSelection(TEMPLATE),
    });

    this.registerEvent(
      this.app.workspace.on("file-menu", (menu, file) => {
        if (!(file instanceof TFolder)) return;
        const folders = [file.isRoot() ? "" : file.path];
        menu.addItem((item) =>
          item.setTitle("Start a note battle here").setIcon("swords").onClick(() =>
            this.openArena({ ...emptyConfig(), folders }, ""),
          ),
        );
        menu.addItem((item) =>
          item.setTitle("Start a task battle here").setIcon("swords").onClick(() =>
            this.openArena({ ...emptyConfig(), folders, tasks: true }, ""),
          ),
        );
      }),
    );
    this.registerEvent(
      this.app.workspace.on("files-menu", (menu, files: TAbstractFile[]) => {
        const notes = files.filter((f): f is TFile => f instanceof TFile && f.extension === "md");
        if (notes.length < 2) return;
        menu.addItem((item) =>
          item.setTitle(`Let these ${notes.length} notes battle`).setIcon("swords").onClick(() =>
            this.openArena({ ...emptyConfig(), notes: notes.map((n) => n.path) }, ""),
          ),
        );
      }),
    );
  }

  private openLauncher() {
    new LauncherModal(this.app, this.app.workspace.getActiveFile()?.path ?? "", (config) => {
      void this.openArena(config, this.app.workspace.getActiveFile()?.path ?? "");
    }).open();
  }

  private async openArena(config: BattleConfig, sourcePath: string) {
    const fighters = await this.draw(config, sourcePath);
    if (fighters) new ArenaModal(this.app, this, config, sourcePath, fighters).open();
  }

  /** Draws the contenders, telling the user when that is not possible. */
  async draw(config: BattleConfig, sourcePath: string): Promise<Fighter[] | null> {
    try {
      return await drawFighters(this.app, config, this.settings, sourcePath);
    } catch (error) {
      new Notice((error as Error).message);
      return null;
    }
  }

  createView(parent: HTMLElement, config: BattleConfig, sourcePath: string, actions: ResultAction[]) {
    return new BattleView(parent, {
      duration: Math.min(MAX_DURATION, Math.max(MIN_DURATION, config.duration ?? this.settings.duration)),
      mode: config.mode ?? this.settings.mode,
      arena: config.arena ?? this.settings.arena,
      weapons: config.weapons ?? this.settings.weapons,
      characters: config.characters ?? this.settings.characters,
      actions,
      rematch: () => this.draw(config, sourcePath),
    });
  }

  async openWinner(winner: Fighter) {
    const file = this.app.vault.getFileByPath(winner.id);
    if (!file) {
      new Notice(`${winner.id} no longer exists.`);
      return;
    }
    const line = winner.task && locateTask(await this.app.vault.cachedRead(file), winner.task);
    await this.app.workspace.getLeaf("tab").openFile(file, line === undefined ? {} : { eState: { line } });
  }

  /** Writes the winner into a note, after the given line or at the end. */
  async saveResult(target: TFile, winner: Fighter, afterLine?: number) {
    const file = this.app.vault.getFileByPath(winner.id);
    const link = file ? this.app.fileManager.generateMarkdownLink(file, target.path) : winner.name;
    const result = winner.task ? `${winner.name} (from ${link})` : link;
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    const stamp =
      `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ` +
      `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    await this.app.vault.process(target, (text) => {
      const lines = text.split("\n");
      const at = afterLine === undefined ? lines.length : afterLine + 1;
      const added = ["", `**Battle winner:** ${result} (${stamp})`];
      if (lines[at]?.trim()) added.push("");
      lines.splice(at, 0, ...added);
      return lines.join("\n");
    });
    new Notice(`Result added to ${target.basename}.`);
  }
}

class ArenaModal extends Modal {
  private view: BattleView | null = null;

  constructor(
    app: App,
    private readonly plugin: NoteBattlePlugin,
    private readonly config: BattleConfig,
    private readonly sourcePath: string,
    private readonly fighters: Fighter[],
  ) {
    super(app);
  }

  onOpen() {
    this.modalEl.addClass("nb-modal");
    const actions: ResultAction[] = [
      {
        label: "Open note",
        primary: true,
        run: async (winner) => {
          this.close();
          await this.plugin.openWinner(winner);
        },
      },
    ];
    const active = this.app.workspace.getActiveFile();
    if (active?.extension === "md") {
      actions.push({
        label: `Add result to ${active.basename}`,
        once: true,
        run: (winner) => this.plugin.saveResult(active, winner),
      });
    }
    this.view = this.plugin.createView(this.contentEl, this.config, this.sourcePath, actions);
    this.view.start(this.fighters);
  }

  onClose() {
    this.view?.destroy();
    this.view = null;
  }
}

/** A ```battle block: a card with a start button that turns into the arena. */
class BattleBlock extends MarkdownRenderChild {
  private view: BattleView | null = null;

  constructor(
    el: HTMLElement,
    private readonly plugin: NoteBattlePlugin,
    private readonly source: string,
    private readonly ctx: MarkdownPostProcessorContext,
  ) {
    super(el);
  }

  onload() {
    this.containerEl.addClass("nb-block");
    let config: BattleConfig;
    try {
      config = parseConfig(this.source);
      if (!hasSource(config)) throw new Error("Choose who fights: add a folder, tag, property, notes or links.");
    } catch (error) {
      const card = this.containerEl.createDiv({ cls: "nb-card" });
      card.createDiv({ cls: "nb-card-text nb-error", text: (error as Error).message });
      return;
    }
    this.renderCard(config);
  }

  onunload() {
    this.view?.destroy();
    this.view = null;
  }

  private renderCard(config: BattleConfig) {
    const { app } = this.plugin;
    const card = this.containerEl.createDiv({ cls: "nb-card" });
    const text = card.createDiv({ cls: "nb-card-text" });
    text.createDiv({ cls: "nb-card-title", text: config.title ?? (config.tasks ? "Task battle" : "Note battle") });
    const detail = text.createDiv({ cls: "nb-card-detail", text: describeSource(config) });
    const button = card.createEl("button", { cls: "mod-cta", text: "Start battle" });

    const count = async () => {
      try {
        const { length } = await findContenders(app, config, this.ctx.sourcePath);
        const limit = fighterLimit(config, this.plugin.settings);
        const drawn = length > limit ? `, ${limit} drawn at random` : "";
        detail.setText(`${describeSource(config)}: ${countOf(config, length)}${drawn}`);
        detail.removeClass("nb-error");
      } catch (error) {
        detail.setText((error as Error).message);
        detail.addClass("nb-error");
      }
    };
    void count();
    // At startup the note can render before tags and properties are indexed.
    this.registerEvent(app.metadataCache.on("resolved", () => void (card.isConnected && count())));

    this.registerDomEvent(button, "click", async () => {
      button.disabled = true;
      const fighters = await this.plugin.draw(config, this.ctx.sourcePath);
      button.disabled = false;
      if (!fighters) return;
      card.remove();
      this.view = this.plugin.createView(this.containerEl, config, this.ctx.sourcePath, [
        { label: "Open note", primary: true, run: (winner) => this.plugin.openWinner(winner) },
        { label: "Save result", once: true, run: (winner) => this.save(winner) },
      ]);
      this.view.start(fighters);
    });
  }

  private async save(winner: Fighter) {
    const target = this.plugin.app.vault.getFileByPath(this.ctx.sourcePath);
    if (!target) return;
    await this.plugin.saveResult(target, winner, this.ctx.getSectionInfo(this.containerEl)?.lineEnd);
  }
}
