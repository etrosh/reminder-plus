import { t } from "i18n";
import type ReminderPlugin from "main";
import type { Reminder } from "model/reminder";
import { EditorView } from "@codemirror/view";
import type {
  MarkdownPostProcessor,
  MarkdownPostProcessorContext,
} from "obsidian";
import { MarkdownRenderChild } from "obsidian";
import { openChooserAndApplyEdit } from "./edit-reminder";
import type { ReminderLocation } from "./edit-reminder";
import { decorateRenderedTaskItem, determineRenderMode } from "./rendered-pill";
import ReminderPillComponent from "./ReminderPill.svelte";

/** Keeps the pill's Svelte component alive exactly as long as the rendered block. */
class ReminderPillRenderChild extends MarkdownRenderChild {
  constructor(
    containerEl: HTMLElement,
    private readonly component: ReminderPillComponent,
  ) {
    super(containerEl);
  }

  override onunload(): void {
    this.component.$destroy();
  }
}

/**
 * Renders reminder pills inside HTML blocks produced by Obsidian's markdown
 * post-processor pipeline:
 *
 * - In Live Preview, blocks Obsidian replaces with HTML widgets (callouts,
 *   tables, … — identified by `.cm-embed-block`) are controlled by
 *   `editorReminderDisplay` (#359).
 * - In Reading View (desktop and mobile), rendered task items are controlled
 *   by `readingViewReminderDisplay`.
 * - This plugin's own rendered titles (`.reminder-markdown`) are excluded.
 */
export function createRenderedBlockPillPostProcessor(
  plugin: ReminderPlugin,
): MarkdownPostProcessor {
  return (el: HTMLElement, ctx: MarkdownPostProcessorContext) => {
    const mode = determineRenderMode(el);
    if (mode === "ignore") {
      return;
    }
    if (
      mode === "live-preview-block" &&
      !plugin.settings.editorReminderDisplay.value
    ) {
      return;
    }
    if (
      mode === "reading-view" &&
      !plugin.settings.readingViewReminderDisplay.value
    ) {
      return;
    }
    for (const item of Array.from(el.querySelectorAll("li.task-list-item"))) {
      decorateRenderedTaskItem(item, ctx.sourcePath, (reminder) =>
        buildPill(plugin, ctx, reminder),
      );
    }
  };
}

function buildPill(
  plugin: ReminderPlugin,
  ctx: MarkdownPostProcessorContext,
  reminder: Reminder,
): HTMLElement {
  const container = createSpan();
  const component = new ReminderPillComponent({
    target: container,
    props: {
      label: `⏰ ${reminder.time.toString()}`,
      title: t("Reminder: {title}", { title: reminder.title }),
    },
  });
  component.$on("activate", () => {
    // Fire-and-forget: this is a user-initiated action from a DOM event
    // handler, there's nothing to await it against.
    void activate(plugin, container);
  });
  ctx.addChild(new ReminderPillRenderChild(container, component));
  return container;
}

async function activate(
  plugin: ReminderPlugin,
  container: HTMLElement,
): Promise<void> {
  const editorEl = container.closest(".cm-editor");
  const view = editorEl?.instanceOf(HTMLElement)
    ? EditorView.findFromDOM(editorEl)
    : null;
  if (view === null) {
    return;
  }
  try {
    await openChooserAndApplyEdit(view, plugin, () =>
      locateRenderedPill(view, container),
    );
  } catch {
    // The chooser was cancelled (or a genuine failure occurred); either way
    // there's nothing to recover, leave the document untouched.
  }
}

/**
 * Works out which source line the pill stands for.
 *
 * The pill sits inside a block widget that replaces the whole block, so
 * `posAtDOM()` resolves to the block's *first* line however deep the pill is
 * — every pill in one callout would otherwise answer with the same position.
 * Obsidian stamps each rendered task's checkbox with `data-line`, its 0-based
 * offset within that block, which is exactly what closes the gap.  Nested
 * task items carry their own offset, so they resolve to their own line.
 */
function locateRenderedPill(
  view: EditorView,
  container: HTMLElement,
): ReminderLocation | null {
  if (!view.dom.contains(container)) {
    // The block was re-rendered while e.g. the chooser modal was open;
    // posAtDOM() would throw on a detached node.
    return null;
  }
  const item = container.closest("li.task-list-item");
  const offset = Number(
    item?.querySelector("input[data-line]")?.getAttribute("data-line"),
  );
  if (!Number.isInteger(offset) || offset < 0) {
    return null;
  }
  const blockStart = view.state.doc.lineAt(view.posAtDOM(container)).number;
  return { lineNumber: blockStart + offset };
}
