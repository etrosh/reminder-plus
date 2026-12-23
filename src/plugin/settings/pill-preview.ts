import { t } from "i18n";
import {
  type PillAppearanceOptions,
  type PillStatus,
  formatPillDate,
  resolvePillIcon,
} from "model/pill-style";
import { DateTime } from "model/time";
import "plugin/ui/editor-reminder-display/reminder-pill.css";

interface PreviewSample {
  labelKey: string;
  time: DateTime;
  status: PillStatus;
}

function buildSamples(): Array<PreviewSample> {
  const now = DateTime.now();
  return [
    {
      labelKey: "Upcoming",
      time: now.add(2, "days").clone(true),
      status: "upcoming",
    },
    {
      labelKey: "Due soon",
      time: now.add(1, "hours").clone(true),
      status: "due-soon",
    },
    {
      labelKey: "Overdue",
      time: now.add(-1, "days").clone(false),
      status: "overdue",
    },
  ];
}

/**
 * Renders a live preview box of Reminder Plus pills inside the Settings tab.
 * Uses the exact same `.reminder-pill` classes and `--rp-pill-*` CSS variables
 * as notes so every change reflects immediately without writing inline styles.
 */
export function renderPillPreview(
  containerEl: HTMLElement,
  getOptions: () => PillAppearanceOptions,
): () => void {
  const box = containerEl.createDiv("reminder-pill-preview-box");
  box.createDiv({
    cls: "reminder-pill-preview-title",
    text: t("Live preview"),
  });
  const row = box.createDiv("reminder-pill-preview-row");

  const redraw = () => {
    if (!row.isConnected) {
      return;
    }
    row.empty();
    const options = getOptions();
    for (const sample of buildSamples()) {
      const item = row.createDiv("reminder-pill-preview-item");
      item.createSpan({
        cls: "reminder-pill-preview-caption",
        text: `${t(sample.labelKey)}:`,
      });
      const classes = ["reminder-pill"];
      if (options.showStateStyles) {
        classes.push(`reminder-pill--${sample.status}`);
      }
      const pill = item.createSpan({ cls: classes.join(" ") });
      const icon = resolvePillIcon(sample.time, options);
      if (icon) {
        pill.createSpan({ cls: "reminder-pill-icon", text: icon });
      }
      pill.createSpan({
        cls: "reminder-pill-text",
        text: formatPillDate(sample.time, options.dateFormat),
      });
    }
  };

  redraw();
  return redraw;
}
