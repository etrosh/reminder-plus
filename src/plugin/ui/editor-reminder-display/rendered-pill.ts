import { parseReminder } from "model/format";
import { MarkdownDocument } from "model/format/markdown";
import type { Reminder } from "model/reminder";

/** Length of the `"- [x] "` prefix prepended to a rendered task item's text. */
const SYNTHETIC_PREFIX_LENGTH = 6;

/**
 * Container selector Obsidian uses for blocks rendered as HTML inside Live
 * Preview (callouts, tables, embeds).
 */
const LIVE_PREVIEW_BLOCK_SELECTOR = ".cm-embed-block";

/** Container selector for Obsidian Reading View. */
const READING_VIEW_SELECTOR = ".markdown-preview-view";

/** Container selector for this plugin's own rendered titles (list, modal, toast). */
const PLUGIN_MARKDOWN_SELECTOR = ".reminder-markdown";

/**
 * Class stamped on rendered reminder pills, used to keep decoration idempotent
 * and avoid re-parsing text inside an existing pill.
 */
const PILL_CLASS = "reminder-pill";

export type PostProcessorRenderMode =
  "live-preview-block" | "reading-view" | "ignore";

/**
 * Determines whether a markdown post-processor container belongs to a Live
 * Preview rendered block, to Reading View (including detached sections that
 * Obsidian prepares before attaching them), or to a surface that should be
 * left alone (such as this plugin's own reminder list/modal titles).
 */
export function determineRenderMode(el: Element): PostProcessorRenderMode {
  if (el.closest(PLUGIN_MARKDOWN_SELECTOR) != null) {
    return "ignore";
  }
  if (el.closest(LIVE_PREVIEW_BLOCK_SELECTOR) != null) {
    return "live-preview-block";
  }
  if (el.closest(READING_VIEW_SELECTOR) != null || !el.isConnected) {
    return "reading-view";
  }
  return "ignore";
}

/**
 * A reminder found inside a rendered task list item, addressed by
 * `[from, to)` offsets into the item's own text (the concatenation of its
 * text nodes, nested sub-lists excluded).
 */
export type RenderedReminderSpan = {
  reminder: Reminder;
  from: number;
  to: number;
};

/**
 * Parses `text` as the body of a task line and locates the first reminder in
 * it.
 *
 * The text comes from already-rendered HTML, not from the file, so its
 * offsets are the rendered ones: markdown that the renderer consumed (`**`,
 * link syntax, …) is gone.  That is exactly what the caller needs — it has to
 * address text nodes, not source columns — and it works because every
 * reminder format writes its time as literal characters that survive
 * rendering untouched.
 *
 * `checkChar` is the task's status character so that formats which read it
 * (a Tasks-plugin ✅ done date, for instance) see the same line the file has.
 */
export function findReminderInRenderedText(
  sourcePath: string,
  text: string,
  checkChar: string,
): RenderedReminderSpan | null {
  const check = checkChar.length === 1 ? checkChar : " ";
  const doc = new MarkdownDocument(sourcePath, `- [${check}] ${text}`);
  const span = parseReminder(doc)[0];
  if (span === undefined) {
    return null;
  }
  const from = span.columnStart - SYNTHETIC_PREFIX_LENGTH;
  const to = span.columnEnd - SYNTHETIC_PREFIX_LENGTH;
  if (from < 0 || to > text.length || from >= to) {
    return null;
  }
  return { reminder: span.reminder, from, to };
}

/**
 * Collects the text nodes that belong to `item` itself, skipping nested
 * sub-lists and already-rendered pills: a nested task is a task list item of
 * its own and gets decorated on its own turn.
 */
function collectOwnTextNodes(item: Element): Array<Text> {
  const texts: Array<Text> = [];
  const visit = (node: Node) => {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === Node.TEXT_NODE) {
        texts.push(child as Text);
        continue;
      }
      if (child.nodeType !== Node.ELEMENT_NODE) {
        continue;
      }
      const element = child as Element;
      const tagName = element.tagName;
      if (
        tagName === "UL" ||
        tagName === "OL" ||
        element.classList.contains(PILL_CLASS)
      ) {
        continue;
      }
      visit(element);
    }
  };
  visit(item);
  return texts;
}

/** Whether `item` already holds a pill of its own (ignoring nested task items). */
function hasOwnPill(item: Element): boolean {
  for (const pill of Array.from(item.querySelectorAll(`.${PILL_CLASS}`))) {
    if (pill.closest("li.task-list-item") === item) {
      return true;
    }
  }
  return false;
}

/** Reads the task's status character from the `data-task` attribute Obsidian puts on rendered task items. */
function checkCharOf(item: Element): string {
  const task = item.getAttribute("data-task");
  return task === null || task === "" ? " " : task;
}

type TextPoint = {
  node: Text;
  offset: number;
};

function locateBoundary(
  textNodes: ReadonlyArray<Text>,
  target: number,
  isEnd: boolean,
): TextPoint | null {
  let offset = 0;
  for (const node of textNodes) {
    const end = offset + node.data.length;
    if (
      isEnd
        ? target >= offset && target <= end
        : target >= offset && target < end
    ) {
      return { node, offset: target - offset };
    }
    offset = end;
  }
  return null;
}

function hasPreviousNonEmptySibling(node: Node): boolean {
  let sib = node.previousSibling;
  while (sib !== null) {
    if (sib.nodeType === Node.ELEMENT_NODE) {
      return true;
    }
    if (sib.nodeType === Node.TEXT_NODE && (sib as Text).data.length > 0) {
      return true;
    }
    sib = sib.previousSibling;
  }
  return false;
}

function hasNextNonEmptySibling(node: Node): boolean {
  let sib = node.nextSibling;
  while (sib !== null) {
    if (sib.nodeType === Node.ELEMENT_NODE) {
      return true;
    }
    if (sib.nodeType === Node.TEXT_NODE && (sib as Text).data.length > 0) {
      return true;
    }
    sib = sib.nextSibling;
  }
  return false;
}

/**
 * Checks that every ancestor strictly between `point.node` and `ancestor` is
 * entered/exited cleanly at its boundary, so deleting the range will not slice
 * an unrelated outer link or formatting element in half.
 */
function isCleanBoundary(
  point: TextPoint,
  ancestor: Node,
  side: "start" | "end",
): boolean {
  if (point.node === ancestor || point.node.parentNode === ancestor) {
    return true;
  }
  if (side === "start" && point.offset !== 0) {
    return false;
  }
  if (side === "end" && point.offset !== point.node.data.length) {
    return false;
  }
  let current: Node | null = point.node;
  while (current !== null && current.parentNode !== ancestor) {
    if (
      side === "start"
        ? hasPreviousNonEmptySibling(current)
        : hasNextNonEmptySibling(current)
    ) {
      return false;
    }
    current = current.parentNode;
  }
  return current !== null;
}

/**
 * Replaces a reminder span that crosses multiple text nodes (for instance
 * `(@[[2026-12-23]])`, where Obsidian renders the daily-note link as an `<a>`
 * between `"(@"` and `")"`).
 *
 * Returns `false` without mutating the DOM if replacing the range would
 * partially split an enclosing element or touch checkboxes / nested lists.
 */
function replaceMultiNodeSpan(
  item: Element,
  start: TextPoint,
  end: TextPoint,
  pillEl: HTMLElement,
): boolean {
  const range = item.ownerDocument.createRange();
  range.setStart(start.node, start.offset);
  range.setEnd(end.node, end.offset);

  const ancestor = range.commonAncestorContainer;
  if (!item.contains(ancestor)) {
    return false;
  }
  if (
    !isCleanBoundary(start, ancestor, "start") ||
    !isCleanBoundary(end, ancestor, "end")
  ) {
    return false;
  }
  const fragment = range.cloneContents();
  if (fragment.querySelector("input, ul, ol") !== null) {
    return false;
  }

  range.deleteContents();
  range.insertNode(pillEl);
  return true;
}

/**
 * Replaces the reminder time inside one rendered task list item with the
 * element `createPill` builds for it.
 *
 * Returns `false` — leaving the DOM untouched — when the item holds no
 * reminder, is already decorated, or when the reminder span cannot be replaced
 * without partially splitting an unrelated enclosing HTML element.
 */
export function decorateRenderedTaskItem(
  item: Element,
  sourcePath: string,
  createPill: (reminder: Reminder) => HTMLElement,
): boolean {
  if (hasOwnPill(item)) {
    return false;
  }
  const textNodes = collectOwnTextNodes(item);
  const text = textNodes.map((node) => node.data).join("");
  const span = findReminderInRenderedText(sourcePath, text, checkCharOf(item));
  if (span === null) {
    return false;
  }

  const start = locateBoundary(textNodes, span.from, false);
  const end = locateBoundary(textNodes, span.to, true);
  if (start === null || end === null) {
    return false;
  }

  if (start.node === end.node) {
    const reminderNode = start.node.splitText(start.offset);
    reminderNode.splitText(end.offset - start.offset);
    reminderNode.replaceWith(createPill(span.reminder));
    return true;
  }

  return replaceMultiNodeSpan(item, start, end, createPill(span.reminder));
}
