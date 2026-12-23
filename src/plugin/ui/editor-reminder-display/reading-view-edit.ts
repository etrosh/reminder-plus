import { t } from "i18n";
import { modifyReminder, parseReminder } from "model/format";
import type { ReminderSpan } from "model/format";
import { MarkdownDocument } from "model/format/markdown";
import { noteNameOf } from "model/note/reader";
import type { DateTime } from "model/time";

/** Hint about where a clicked Reading View pill came from in the source file. */
export type ReadingViewLineHint = {
  /** 0-based line number hint, if known from `sectionInfo` + `data-line`. */
  row?: number;
  /** 0-based inclusive range of the rendered section, if known. */
  sectionStart?: number;
  sectionEnd?: number;
};

/**
 * Snapshot of the clicked reminder as parsed from the rendered HTML.
 * Note that `title` here is rendered plain text (markdown syntax such as `**`
 * or `[[...]]` has already been stripped by Obsidian's renderer).
 */
export type RenderedReminderSnapshot = {
  title: string;
  time: DateTime;
  done: boolean;
};

export type ReadingViewEditResult =
  "applied" | "unchanged" | "cancelled" | "stale" | "refused" | "failed";

/** Dependencies injected so the full edit flow can be unit-tested in Jest. */
export interface ReadingViewEditDeps {
  readFile(path: string): Promise<string | null>;
  /**
   * Atomically reads the latest file text, transforms it synchronously via
   * `transform`, and writes it back (maps directly to `Vault.process()`).
   */
  processFile(
    path: string,
    transform: (latestContent: string) => string,
  ): Promise<boolean>;
  chooseDateTime(initialTime: DateTime): Promise<DateTime | null>;
  notify(message: string): void;
}

const pendingFileEdits = new Map<string, Promise<unknown>>();

function serializeForFile<T>(path: string, task: () => Promise<T>): Promise<T> {
  const previous = pendingFileEdits.get(path) ?? Promise.resolve();
  const next = previous.catch(() => undefined).then(task);
  pendingFileEdits.set(path, next);
  const cleanup = () => {
    if (pendingFileEdits.get(path) === next) {
      pendingFileEdits.delete(path);
    }
  };
  next.then(cleanup, cleanup);
  return next;
}

/**
 * Strips common inline Markdown syntax so a raw source reminder title can be
 * compared against the plain text extracted from Obsidian's rendered HTML.
 */
export function normalizeMarkdownForComparison(text: string): string {
  return text
    .replace(
      /!\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,
      (_, target: string, alias?: string) => alias ?? target,
    )
    .replace(
      /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,
      (_, target: string, alias?: string) => alias ?? target,
    )
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/(\*\*|__|\*|_|~~|==)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function titlesCompatible(sourceTitle: string, renderedTitle: string): boolean {
  if (sourceTitle.trim() === renderedTitle.trim()) {
    return true;
  }
  return (
    normalizeMarkdownForComparison(sourceTitle) ===
    normalizeMarkdownForComparison(renderedTitle)
  );
}

/**
 * Resolves a clicked Reading View pill against the actual Markdown source file.
 *
 * Strategy:
 * 1. If `hint.row` points to a line carrying a reminder with the same time and
 *    done status, prefer that exact line (works even when rendered HTML strips
 *    complex Markdown or plugin syntax from the title).
 * 2. Otherwise match by `(time, done, compatible title)`, preferring reminders
 *    inside `[sectionStart, sectionEnd]` and closest to `hint.row`.
 */
export function resolveSourceReminder(
  sourcePath: string,
  markdown: string,
  snapshot: RenderedReminderSnapshot,
  hint: ReadingViewLineHint,
): {
  doc: MarkdownDocument;
  span: ReminderSpan;
  row: number;
  originalLine: string;
} | null {
  const doc = new MarkdownDocument(sourcePath, markdown);
  const lines = markdown.split("\n");
  const spans = parseReminder(doc);

  const matchingTimeAndDone = spans.filter((span) => {
    const row = span.reminder.row();
    return (
      row !== undefined &&
      span.reminder.done === snapshot.done &&
      span.reminder.time.equals(snapshot.time)
    );
  });

  if (matchingTimeAndDone.length === 0) {
    return null;
  }

  // 1. Exact row hit when `data-line` + `sectionInfo` gave us the source row.
  if (hint.row !== undefined) {
    const exactRow = matchingTimeAndDone.find(
      (span) => span.reminder.row() === hint.row,
    );
    if (exactRow !== undefined) {
      const row = exactRow.reminder.row()!;
      return { doc, span: exactRow, row, originalLine: lines[row] ?? "" };
    }
  }

  // 2. Filter by title compatibility (handles rendered HTML vs raw Markdown).
  const titleMatches = matchingTimeAndDone.filter((span) =>
    titlesCompatible(span.reminder.title, snapshot.title),
  );
  const pool = titleMatches.length > 0 ? titleMatches : matchingTimeAndDone;

  // Prefer candidates inside the rendered section when known.
  const inSection =
    hint.sectionStart !== undefined && hint.sectionEnd !== undefined
      ? pool.filter((span) => {
          const row = span.reminder.row()!;
          return row >= hint.sectionStart! && row <= hint.sectionEnd!;
        })
      : [];
  const candidates = inSection.length > 0 ? inSection : pool;

  if (candidates.length === 1) {
    const span = candidates[0]!;
    const row = span.reminder.row()!;
    return { doc, span, row, originalLine: lines[row] ?? "" };
  }

  // Multiple candidates: disambiguate using row proximity if we have a hint,
  // otherwise refuse to guess across unrelated reminders without title match.
  if (hint.row !== undefined) {
    let best: ReminderSpan | null = null;
    let bestDistance = Number.POSITIVE_INFINITY;
    for (const candidate of candidates) {
      const distance = Math.abs(candidate.reminder.row()! - hint.row);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = candidate;
      }
    }
    if (best !== null) {
      const row = best.reminder.row()!;
      return { doc, span: best, row, originalLine: lines[row] ?? "" };
    }
  }

  // Without a row hint, only accept if title narrowed it down unambiguously.
  if (titleMatches.length === 1) {
    const span = titleMatches[0]!;
    const row = span.reminder.row()!;
    return { doc, span, row, originalLine: lines[row] ?? "" };
  }

  return null;
}

/**
 * Finds the row index in `latestLines` that still holds `originalLine`,
 * preferring `expectedRow` and otherwise the nearest identical line (so
 * concurrent inserts/deletes on other lines from Obsidian Sync don't break
 * the edit, while an edit to the reminder's own line is detected as stale).
 */
function findMatchingLineIndex(
  latestLines: ReadonlyArray<string>,
  expectedRow: number,
  originalLine: string,
): number {
  if (latestLines[expectedRow] === originalLine) {
    return expectedRow;
  }
  let bestIndex = -1;
  let bestDistance = Number.POSITIVE_INFINITY;
  for (let i = 0; i < latestLines.length; i++) {
    if (latestLines[i] === originalLine) {
      const distance = Math.abs(i - expectedRow);
      if (distance < bestDistance) {
        bestDistance = distance;
        bestIndex = i;
      }
    }
  }
  return bestIndex;
}

/**
 * Full Reading View reminder edit workflow, independent of CodeMirror
 * `EditorView`:
 *
 * 1. Re-reads the current file and locates the exact source reminder.
 * 2. Opens the original date/time chooser pre-filled with its current time.
 * 3. Computes the rewritten line via `modifyReminder()` (preserving all
 *    formatting, tags, links, checkboxes, and indentation).
 * 4. Atomically applies the single-line change via `Vault.process()` using a
 *    Compare-And-Swap check against `originalLine`, aborting safely with a
 *    user notice if the reminder changed or vanished in the meantime.
 */
export async function editReminderFromReadingView(
  deps: ReadingViewEditDeps,
  sourcePath: string,
  snapshot: RenderedReminderSnapshot,
  getHint: () => ReadingViewLineHint,
): Promise<ReadingViewEditResult> {
  const fileName = noteNameOf(sourcePath);

  let initialContent: string | null;
  try {
    initialContent = await deps.readFile(sourcePath);
  } catch (e) {
    console.error("Failed to read reminder file: path=%s", sourcePath, e);
    deps.notify(
      t("Could not update the reminder in {file}", { file: fileName }),
    );
    return "failed";
  }
  if (initialContent === null) {
    deps.notify(
      t(
        '"{title}" in {file} changed or was removed, so the reminder was not updated',
        { title: snapshot.title, file: fileName },
      ),
    );
    return "stale";
  }

  const initialHint = getHint();
  const initial = resolveSourceReminder(
    sourcePath,
    initialContent,
    snapshot,
    initialHint,
  );
  if (initial === null) {
    deps.notify(
      t(
        '"{title}" in {file} changed or was removed, so the reminder was not updated',
        { title: snapshot.title, file: fileName },
      ),
    );
    return "stale";
  }

  const chosen = await deps.chooseDateTime(initial.span.reminder.time);
  if (chosen === null) {
    return "cancelled";
  }
  if (chosen.equals(initial.span.reminder.time)) {
    return "unchanged";
  }

  // Re-read and apply under per-file serialization so rapid consecutive edits
  // on the same note never race each other.
  return serializeForFile(sourcePath, async () => {
    let preWriteContent: string | null;
    try {
      preWriteContent = await deps.readFile(sourcePath);
    } catch (e) {
      console.error("Failed to re-read reminder file: path=%s", sourcePath, e);
      deps.notify(
        t("Could not update the reminder in {file}", { file: fileName }),
      );
      return "failed";
    }
    if (preWriteContent === null) {
      deps.notify(
        t(
          '"{title}" in {file} changed or was removed, so the reminder was not updated',
          { title: initial.span.reminder.title, file: fileName },
        ),
      );
      return "stale";
    }

    const preWriteLines = preWriteContent.split("\n");
    const preWriteRow = findMatchingLineIndex(
      preWriteLines,
      initial.row,
      initial.originalLine,
    );
    if (preWriteRow < 0) {
      deps.notify(
        t(
          '"{title}" in {file} changed or was removed, so the reminder was not updated',
          { title: initial.span.reminder.title, file: fileName },
        ),
      );
      return "stale";
    }

    const workingDoc = new MarkdownDocument(sourcePath, preWriteContent);
    const targetSpan = parseReminder(workingDoc).find(
      (span) =>
        span.reminder.row() === preWriteRow &&
        span.reminder.done === initial.span.reminder.done &&
        span.reminder.time.equals(initial.span.reminder.time),
    );
    if (targetSpan === undefined) {
      deps.notify(
        t(
          '"{title}" in {file} changed or was removed, so the reminder was not updated',
          { title: initial.span.reminder.title, file: fileName },
        ),
      );
      return "stale";
    }

    const modified = await modifyReminder(workingDoc, targetSpan.reminder, {
      time: chosen,
    });
    if (!modified) {
      deps.notify(
        t("Could not update the reminder in {file}", { file: fileName }),
      );
      return "refused";
    }

    const updatedLine = workingDoc.toMarkdown().split("\n")[preWriteRow];
    if (updatedLine === undefined) {
      deps.notify(
        t("Could not update the reminder in {file}", { file: fileName }),
      );
      return "failed";
    }
    if (updatedLine === initial.originalLine) {
      return "unchanged";
    }

    let casOutcome: "applied" | "stale" = "stale";
    try {
      const processed = await deps.processFile(sourcePath, (latestContent) => {
        const latestLines = latestContent.split("\n");
        const targetIndex = findMatchingLineIndex(
          latestLines,
          preWriteRow,
          initial.originalLine,
        );
        if (targetIndex < 0) {
          casOutcome = "stale";
          return latestContent;
        }
        latestLines[targetIndex] = updatedLine;
        casOutcome = "applied";
        return latestLines.join("\n");
      });
      if (!processed) {
        casOutcome = "stale";
      }
    } catch (e) {
      console.error("Failed to write reminder file: path=%s", sourcePath, e);
      deps.notify(
        t("Could not update the reminder in {file}", { file: fileName }),
      );
      return "failed";
    }

    if (casOutcome === "stale") {
      deps.notify(
        t(
          '"{title}" in {file} changed or was removed, so the reminder was not updated',
          { title: initial.span.reminder.title, file: fileName },
        ),
      );
    }
    return casOutcome;
  });
}
