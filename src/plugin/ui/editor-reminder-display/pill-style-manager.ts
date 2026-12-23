import type { PillAppearanceOptions } from "model/pill-style";
import { buildPillStyleSheet } from "model/pill-style";
import type { App, EventRef, WorkspaceWindow } from "obsidian";

const STYLE_ATTR = "data-reminder-plus-pill-style";

/**
 * Maintains the plugin's CSS custom properties (`--rp-pill-*`) in the main
 * Obsidian window and in any popout windows, cleaning them up on unload.
 */
export class PillStyleManager {
  private styleElements = new Set<HTMLStyleElement>();
  private currentCss = "";
  private windowOpenRef?: EventRef;

  constructor(private readonly app: App) {}

  onload(options: PillAppearanceOptions): void {
    this.currentCss = buildPillStyleSheet(options);
    this.attachToDocument(this.app.workspace.containerEl.doc);
    this.windowOpenRef = this.app.workspace.on(
      "window-open",
      (win: WorkspaceWindow) => {
        this.attachToDocument(win.doc);
      },
    );
  }

  update(options: PillAppearanceOptions): void {
    this.currentCss = buildPillStyleSheet(options);
    for (const styleEl of Array.from(this.styleElements)) {
      if (!styleEl.isConnected) {
        this.styleElements.delete(styleEl);
        continue;
      }
      styleEl.textContent = this.currentCss;
    }
  }

  destroy(): void {
    if (this.windowOpenRef !== undefined) {
      this.app.workspace.offref(this.windowOpenRef);
      this.windowOpenRef = undefined;
    }
    for (const styleEl of this.styleElements) {
      styleEl.remove();
    }
    this.styleElements.clear();
  }

  private attachToDocument(doc: Document): void {
    const existing = doc.head.querySelector(`style[${STYLE_ATTR}]`);
    if (existing?.instanceOf(HTMLStyleElement)) {
      existing.textContent = this.currentCss;
      this.styleElements.add(existing);
      return;
    }
    const styleEl = doc.createElement("style");
    styleEl.setAttribute(STYLE_ATTR, "true");
    styleEl.textContent = this.currentCss;
    doc.head.appendChild(styleEl);
    this.styleElements.add(styleEl);
  }
}
