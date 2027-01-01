export interface Task {
  /** Line number in the note, from 0. */
  line: number;
  /** Everything after the checkbox, exactly as written. */
  text: string;
}

const OPEN_TASK = /^[\s>]*(?:[-*+]|\d+[.)])\s+\[ \]\s+(.*\S)/;
const TAG = /(^|\s)#(?!\d+(?:\s|$))([\p{L}\p{N}\p{Extended_Pictographic}_/-]+)/gu;

/** The text of an unchecked task, or undefined when the line is something else. */
export const readOpenTask = (line: string | undefined) => line?.match(OPEN_TASK)?.[1];

/** Where a task is now. Its line number may have shifted since the battle began. */
export function locateTask(noteText: string, task: Task): number {
  const lines = noteText.split("\n");
  if (readOpenTask(lines[task.line]) === task.text) return task.line;
  const found = lines.findIndex((line) => readOpenTask(line) === task.text);
  return found < 0 ? Math.min(task.line, lines.length - 1) : found;
}

export const taskTags = (text: string) => [...text.matchAll(TAG)].map((m) => m[2].toLowerCase());

/** A readable name: no stats, dates, tags or formatting. */
export function taskName(text: string): string {
  const plain = text
    .replace(/[[(][^[\]():\n]+::[^\])\n]*[\])]/g, "")
    .replace(/%%.*?%%/g, "")
    .replace(/\s\^[\w-]+$/, "")
    // Dates, repeats and priorities written by the Tasks plugin.
    .replace(/🔁[^➕⏳🛫📅✅❌⏰🔺⏫🔼🔽⏬#]*/gu, "")
    .replace(/(?:➕|⏳|🛫|📅|✅|❌|⏰)\uFE0F?\s*\d{4}-\d{2}-\d{2}/gu, "")
    .replace(/(?:🔺|⏫|🔼|🔽|⏬)\uFE0F?/gu, "")
    .replace(/!?\[\[([^\]|]+)\|([^\]]+)\]\]/g, "$2")
    .replace(/!?\[\[([^\]#]+)[^\]]*\]\]/g, "$1")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\*\*|__|~~|==|`/g, "");
  const tidy = (s: string) => s.replace(/\s+/g, " ").trim();
  return tidy(plain.replace(TAG, "$1")) || tidy(plain) || tidy(text);
}
