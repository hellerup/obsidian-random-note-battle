import { AbstractInputSuggest, App, Modal, Setting, TFolder, getAllTags } from "obsidian";
import { cleanFolder, cleanTag, emptyConfig, countOf, hasSource, parseProperty, type BattleConfig } from "./config";
import { ARENA_CHOICES, CHARACTER_CHOICES, type ArenaChoice, type CharacterChoice } from "./options";
import { findContenders } from "./sources";

class TextSuggest extends AbstractInputSuggest<string> {
  constructor(
    app: App,
    private readonly input: HTMLInputElement,
    private readonly options: string[],
    private readonly choose: (value: string) => void,
  ) {
    super(app, input);
  }
  getSuggestions(query: string) {
    const q = query.toLowerCase().replace(/^#/, "");
    return this.options.filter((o) => o.toLowerCase().includes(q)).slice(0, 50);
  }
  renderSuggestion(value: string, el: HTMLElement) {
    el.setText(value);
  }
  selectSuggestion(value: string) {
    this.input.value = value;
    this.choose(value);
    this.close();
  }
}

/** Asks who should fight, with a live count of the matching notes. */
export class LauncherModal extends Modal {
  private folder = "";
  private tag = "";
  private property = "";
  private tasks = false;
  private arena?: ArenaChoice;
  private characters?: CharacterChoice;
  private fair = false;
  private check = 0;

  constructor(app: App, private readonly sourcePath: string, private readonly launch: (c: BattleConfig) => void) {
    super(app);
  }

  onOpen() {
    this.titleEl.setText("Start a note battle");
    const { contentEl } = this;
    const folders = this.app.vault.getAllLoadedFiles().filter((f): f is TFolder => f instanceof TFolder);
    const tags = new Set<string>();
    for (const file of this.app.vault.getMarkdownFiles()) {
      const cache = this.app.metadataCache.getFileCache(file);
      for (const tag of (cache && getAllTags(cache)) ?? []) tags.add(tag.slice(1));
    }

    new Setting(contentEl)
      .setName("Who fights")
      .addDropdown((d) =>
        d.addOptions({ notes: "Notes", tasks: "Unchecked tasks" }).onChange((v) => {
          this.tasks = v === "tasks";
          void this.refresh();
        }),
      );
    const field = (name: string, desc: string, hint: string, options: string[], set: (v: string) => void) =>
      new Setting(contentEl).setName(name).setDesc(desc).addText((text) => {
        const change = (value: string) => {
          set(value);
          void this.refresh();
        };
        text.setPlaceholder(hint).onChange(change);
        if (options.length) new TextSuggest(this.app, text.inputEl, options, change);
      });
    field("Folder", "Includes subfolders.", "Encounters", folders.map((f) => f.path).sort(), (v) => (this.folder = v));
    field("Tag", "Includes nested tags.", "monster", [...tags].sort(), (v) => (this.tag = v));
    field("Property", "A property or an inline field on the note.", "type = monster", [], (v) => (this.property = v));
    new Setting(contentEl).setName("Battleground").addDropdown((d) =>
      d.addOptions({ "": "Same as in settings", ...ARENA_CHOICES }).onChange((v) => {
        this.arena = (v || undefined) as ArenaChoice | undefined;
      }),
    );
    new Setting(contentEl).setName("Characters").addDropdown((d) =>
      d.addOptions({ "": "Same as in settings", ...CHARACTER_CHOICES }).onChange((v) => {
        this.characters = (v || undefined) as CharacterChoice | undefined;
      }),
    );
    new Setting(contentEl)
      .setName("Same odds for everyone")
      .setDesc("Ignore the stats on notes and tasks.")
      .addToggle((t) => t.onChange((v) => (this.fair = v)));

    this.footer = new Setting(contentEl).addButton((b) => {
      this.button = b.buttonEl;
      b.setButtonText("Start battle").setCta().onClick(() => {
        this.close();
        this.launch(this.config());
      });
    });
    void this.refresh();
  }

  private footer!: Setting;
  private button!: HTMLButtonElement;

  onClose() {
    this.contentEl.empty();
  }

  private config(): BattleConfig {
    const config = emptyConfig();
    if (this.folder.trim()) config.folders.push(cleanFolder(this.folder));
    if (this.tag.trim()) config.tags.push(cleanTag(this.tag));
    if (this.property.trim()) config.properties.push(parseProperty(this.property));
    config.tasks = this.tasks;
    config.arena = this.arena;
    config.characters = this.characters;
    config.fair = this.fair;
    return config;
  }

  private async refresh() {
    const check = ++this.check;
    const config = this.config();
    let status = "Fill in at least one field. Several fields narrow each other down.";
    let ready = false;
    if (hasSource(config)) {
      try {
        const { length } = await findContenders(this.app, config, this.sourcePath);
        ready = length > 1;
        const found = `${countOf(config, length)} found.`;
        status = ready ? found : `${found} A battle needs at least two.`;
      } catch (error) {
        status = (error as Error).message;
      }
    }
    if (check !== this.check) return;
    this.footer.setDesc(status);
    this.button.disabled = !ready;
  }
}
