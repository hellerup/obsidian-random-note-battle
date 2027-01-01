# Note Battle

Pick a random note by letting your notes fight in a 3D arena. The last note standing is the result. A battle takes 25 seconds by default.

## Install

1. Copy the `note-battle` folder from `dist/` into `<your vault>/.obsidian/plugins/`.
2. In Obsidian, open **Settings → Community plugins**, reload the list and turn on **Note Battle**.

## Put a battle in a note

````markdown
```battle
title: Who ambushes the party?
folder: Monsters
tag: #forest
max: 8
```
````

| Setting | Meaning |
| --- | --- |
| `folder` | Notes in this folder and its subfolders. `/` is the whole vault. |
| `tag` | Notes with this tag, or a tag nested under it. |
| `property` | Notes with a property or inline field: `type = monster`, or just `type`. |
| `notes` | Specific notes: `[[Goblin]], [[Wolf]]`, or a list with `- [[Goblin]]` lines. |
| `links: true` | Every note linked from this note. |
| `tasks: true` | Unchecked tasks fight instead of notes. See below. |
| `max` | Most fighters. If more notes match, this many are drawn at random. |
| `duration` | Seconds, 10 to 60. |
| `mode` | `hp` (die at 0 HP) or `onehit` (any hit kills). |
| `arena` | `colosseum`, `woods`, `desert`, `sky`, `underground` or `random`. Random if not set here or in the settings. |
| `weapons` | `all`, `melee` or `ranged`. |
| `characters` | `mixed`, `fighter`, `wizard`, `cleric`, `rogue` or `paper`. See below. |
| `fair: true` | Ignore the stats, so every note has the same odds. |

`folder`, `tag` and `property` narrow each other down. Separate several folders or tags with commas to accept any of them. `notes` and `links` are added on top.

You can also start a battle from the swords icon, the command palette, a folder's right-click menu, or by selecting several notes and right-clicking.

## Let tasks battle

Add `tasks: true` and every unchecked task (`- [ ]`) becomes a fighter. This picks one of your ideas:

````markdown
```battle
tasks: true
folder: Ideas
```
````

- Without a folder or other filter, tasks from the whole vault take part.
- With `tag`, a tag on a task covers that task. A tag elsewhere in the note covers all its tasks.
- Tasks in the note with the battle block can take part too.
- Tasks use the default stats, so they have equal odds. To favour one, write stats on it: `- [ ] Learn to juggle [hp:: 40]`.
- The battle never changes your tasks. **Open note** jumps to the winning one.

You can also choose tasks in the start dialog, right-click a folder, or run "Start a battle between the unchecked tasks in this note".

## Characters, battlegrounds and weapons

Set the usual characters, battleground and weapons in the settings, or choose them for one battle:

````markdown
```battle
folder: Monsters
arena: woods
characters: rogue
weapons: ranged
```
````

Without an `arena`, the battleground from the settings is used, which is `random` unless you change it. `random` picks a new battleground for every battle, rematches included.

Notes fight as fighters, wizards, clerics and rogues, with the title on their back. Classes are dealt out at random for each battle. To choose what a note becomes, add a `class` property or inline field to the note or task. Names such as `Paladin 5`, `Warlock` and `High priest` work too. The note then keeps its look from battle to battle, apart from the colour. `characters` decides for the rest: `mixed` uses all four classes, and `paper` turns every note into a walking sheet of paper.

Each class brings its own weapons: swords and axes for fighters, wands and giant pencils for wizards, hammers for clerics, and daggers, bows and crossbows for rogues. With `weapons: ranged`, fighters get crossbows and clerics get wands. To choose a weapon, add a `weapon` property or inline field to the note or task. Names such as `Longbow`, `Heavy crossbow` and `Staff of fire` work too. A chosen weapon is used even when `weapons` says otherwise.

Characters, battlegrounds and weapons only change how a battle looks, never the odds.

## Stats on a note

```yaml
---
hp: 38
ac: 13
attack: 5
damage: 2d6+4
---
```

Inline fields (`hp:: 38`) and the YAML in a `statblock` code block work too. `damage` can be a number or dice, written `2d6` or `2T6`. You can change the property names in the settings.

Any value a note does not have uses its default, which you can also change in the settings:

| Stat | Default |
| --- | --- |
| `hp` | 20 |
| `ac` | 12 |
| `attack` | 4 |
| `damage` | `1d8+2` |

With `fair: true`, every note uses these defaults.

## Rules

- An attack rolls d20 + `attack` and hits when it reaches the target's `ac`. A 20 always hits and doubles the dice; a 1 always misses.
- Stats affect the odds. Notes with the same stats have the same chance.
- If the fighters are too tough to finish in time, everyone's damage is multiplied by the same number, which is shown in the log. If a fight still runs over, every blow lands and hits harder until it ends.

## Develop

`npm install`, then `npm run dev` to rebuild on changes, `npm run build` for a release and `npm test` for the rules. To see a battle without Obsidian, serve this folder and open `/test/demo.html`.
