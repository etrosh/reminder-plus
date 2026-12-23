import { t } from "i18n";
import type ReminderPlugin from "main";
import { type PillPresentation, buildPillPresentation } from "model/pill-style";
import { EditorView, WidgetType } from "@codemirror/view";
import { openChooserAndApplyEdit } from "./edit-reminder";
import type { ReminderLocation } from "./edit-reminder";
import type { ReminderPillSpan } from "./types";
import ReminderPillComponent from "./ReminderPill.svelte";

/**
 * The Svelte component mounted into each pill's DOM, keyed by that DOM.
 *
 * CodeMirror can call `toDOM()` on the same widget instance more than once
 * (e.g. when a line is redrawn as the viewport moves), and hands the DOM to
 * a different, `eq()`-equal widget instance when decorations are rebuilt.
 * Keeping the component on the widget instance would make `destroy()` tear
 * down whichever component was mounted last — possibly one that's still on
 * screen, leaving an empty pill — so it's tracked per DOM element instead.
 */
const mountedComponents = new WeakMap<HTMLElement, ReminderPillComponent>();

/** Renders a single reminder's time text as a clickable pill. */
export class ReminderPillWidget extends WidgetType {
  /**
   * The tooltip as rendered, captured when the widget is built.
   *
   * It is part of `eq()` because it follows the active language.
   */
  private readonly title: string;
  private readonly presentation: PillPresentation;

  constructor(
    private readonly span: ReminderPillSpan,
    private readonly plugin: ReminderPlugin,
  ) {
    super();
    this.title = t("Reminder: {title}", { title: span.reminder.title });
    this.presentation = buildPillPresentation(
      span.reminder,
      plugin.settings.pillAppearanceOptions(),
      plugin.settings.reminderTime.value,
    );
  }

  override eq(other: ReminderPillWidget): boolean {
    // Compare rendered content only, not positions: the click flow re-resolves
    // the reminder from the widget's current DOM position, so correctness never
    // depends on the captured span.
    return (
      this.span.text === other.span.text &&
      this.span.reminder.title === other.span.reminder.title &&
      this.title === other.title &&
      this.presentation.icon === other.presentation.icon &&
      this.presentation.text === other.presentation.text &&
      this.presentation.status === other.presentation.status &&
      this.presentation.showStateStyles === other.presentation.showStateStyles
    );
  }

  override toDOM(view: EditorView): HTMLElement {
    const container = createSpan();
    const component = new ReminderPillComponent({
      target: container,
      props: {
        icon: this.presentation.icon,
        label: this.presentation.text,
        title: this.title,
        status: this.presentation.status,
        showStateStyles: this.presentation.showStateStyles,
      },
    });
    component.$on("activate", () => {
      // Fire-and-forget: this is a user-initiated action from a DOM event
      // handler, there's nothing to await it against.
      void this.activate(view, container);
    });
    mountedComponents.set(container, component);
    return container;
  }

  override destroy(dom: HTMLElement): void {
    mountedComponents.get(dom)?.$destroy();
    mountedComponents.delete(dom);
  }

  override ignoreEvent(): boolean {
    return false;
  }

  private async activate(
    view: EditorView,
    container: HTMLElement,
  ): Promise<void> {
    try {
      await openChooserAndApplyEdit(view, this.plugin, () =>
        locatePill(view, container),
      );
    } catch {
      // The chooser was cancelled (or a genuine failure occurred); either
      // way there's nothing to recover, leave the document untouched.
    }
  }
}

/**
 * Reads the pill's line straight off its own DOM position, which — unlike the
 * span captured when the decoration was built — is always current.
 */
function locatePill(
  view: EditorView,
  container: HTMLElement,
): ReminderLocation | null {
  if (!view.dom.contains(container)) {
    // The widget was removed while e.g. the chooser modal was open;
    // posAtDOM() would throw on a detached node.
    return null;
  }
  const pos = view.posAtDOM(container);
  return { lineNumber: view.state.doc.lineAt(pos).number, preferPos: pos };
}
