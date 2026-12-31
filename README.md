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
| `max` | Most fighters. If more notes match, this many are drawn at random. |
| `duration` | Seconds, 10 to 60. |
| `mode` | `hp` (die at 0 HP) or `onehit` (any hit kills). |
| `fair: true` | Ignore the stats, so every note has the same odds. |

`folder`, `tag` and `property` narrow each other down. Separate several folders or tags with commas to accept any of them. `notes` and `links` are added on top.

You can also start a battle from the swords icon, the command palette, a folder's right-click menu, or by selecting several notes and right-clicking.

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
