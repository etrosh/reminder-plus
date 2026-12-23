import type { Reminder } from "model/reminder";
import { DATE_TIME_FORMATTER, DateTime, type Time } from "model/time";

export type PillStatus = "upcoming" | "due-soon" | "overdue";

export type PillDateFormatOption =
  | "dd-mm-yyyy-time"
  | "dd-mm-yyyy"
  | "yyyy-mm-dd-time"
  | "yyyy-mm-dd"
  | "plugin";

export const PILL_DATE_FORMAT_OPTIONS: ReadonlyArray<{
  value: PillDateFormatOption;
  label: string;
}> = [
  { value: "dd-mm-yyyy-time", label: "23/12/2026 11:00 (DD/MM/YYYY HH:mm)" },
  { value: "dd-mm-yyyy", label: "23/12/2026 (DD/MM/YYYY)" },
  { value: "yyyy-mm-dd-time", label: "2026-12-23 11:00 (YYYY-MM-DD HH:mm)" },
  { value: "yyyy-mm-dd", label: "2026-12-23 (YYYY-MM-DD)" },
  { value: "plugin", label: "Use plugin date format" },
];

export interface PillAppearanceOptions {
  useCustomColors: boolean;
  backgroundColor: string;
  textColor: string;
  borderColor: string;
  fontSizePercent: number;
  paddingX: number;
  paddingY: number;
  borderRadius: number;
  showIcon: boolean;
  iconWithTime: string;
  iconDateOnly: string;
  showStateStyles: boolean;
  upcomingColor: string;
  dueSoonColor: string;
  overdueColor: string;
  dateFormat: PillDateFormatOption;
}

export const DEFAULT_PILL_APPEARANCE: PillAppearanceOptions = {
  useCustomColors: false,
  backgroundColor: "",
  textColor: "",
  borderColor: "",
  fontSizePercent: 90,
  paddingX: 6,
  paddingY: 1,
  borderRadius: 8,
  showIcon: true,
  iconWithTime: "⏰",
  iconDateOnly: "📅",
  showStateStyles: true,
  upcomingColor: "",
  dueSoonColor: "",
  overdueColor: "",
  dateFormat: "dd-mm-yyyy-time",
};

export type PillPresentation = {
  icon: string;
  text: string;
  status: PillStatus;
  showStateStyles: boolean;
};

export function isPillDateFormatOption(
  value: string,
): value is PillDateFormatOption {
  return PILL_DATE_FORMAT_OPTIONS.some((option) => option.value === value);
}

/**
 * Classifies a reminder's visual status using the exact same expiry semantics
 * as `Reminders.getExpiredReminders()` and `groupReminders()`:
 * - `overdue`: already expired at `now` (date-only reminders use `defaultTime`)
 * - `due-soon`: due today (same calendar day as `now`) and not yet expired
 * - `upcoming`: tomorrow or later, or already marked done
 */
export function classifyPillStatus(
  reminder: Pick<Reminder, "time" | "done" | "isExpired">,
  defaultTime?: Time,
  now: DateTime = DateTime.now(),
): PillStatus {
  if (reminder.done) {
    return "upcoming";
  }
  if (reminder.isExpired(now.getTimeInMillis(), defaultTime)) {
    return "overdue";
  }
  if (reminder.time.toYYYYMMDD(defaultTime) === now.toYYYYMMDD(defaultTime)) {
    return "due-soon";
  }
  return "upcoming";
}

/**
 * Formats a reminder's `DateTime` for display inside a pill according to the
 * selected `PillDateFormatOption`. Date-only reminders never show a bogus
 * midnight time even when a date+time format is selected.
 */
export function formatPillDate(
  time: DateTime,
  format: PillDateFormatOption,
): string {
  switch (format) {
    case "dd-mm-yyyy-time":
      return time.hasTimePart
        ? time.formatForDisplay("DD/MM/YYYY HH:mm")
        : time.formatForDisplay("DD/MM/YYYY");
    case "dd-mm-yyyy":
      return time.formatForDisplay("DD/MM/YYYY");
    case "yyyy-mm-dd-time":
      return time.hasTimePart
        ? time.formatForDisplay("YYYY-MM-DD HH:mm")
        : time.formatForDisplay("YYYY-MM-DD");
    case "yyyy-mm-dd":
      return time.formatForDisplay("YYYY-MM-DD");
    case "plugin":
      return DATE_TIME_FORMATTER.toString(time);
  }
}

/** Resolves the icon to show on a pill, or an empty string when icons are off. */
export function resolvePillIcon(
  time: DateTime,
  options: Pick<
    PillAppearanceOptions,
    "showIcon" | "iconWithTime" | "iconDateOnly"
  >,
): string {
  if (!options.showIcon) {
    return "";
  }
  return (
    time.hasTimePart ? options.iconWithTime : options.iconDateOnly
  ).trim();
}

/** Builds all display props for a single pill (shared by Live Preview, Reading View, and settings preview). */
export function buildPillPresentation(
  reminder: Pick<Reminder, "time" | "done" | "isExpired">,
  options: PillAppearanceOptions,
  defaultTime?: Time,
  now: DateTime = DateTime.now(),
): PillPresentation {
  return {
    icon: resolvePillIcon(reminder.time, options),
    text: formatPillDate(reminder.time, options.dateFormat),
    status: classifyPillStatus(reminder, defaultTime, now),
    showStateStyles: options.showStateStyles,
  };
}

function clamp(
  value: number,
  min: number,
  max: number,
  fallback: number,
): number {
  if (!Number.isFinite(value)) {
    return fallback;
  }
  return Math.min(Math.max(value, min), max);
}

/**
 * Accepts only safe CSS color literals (hex, rgb/rgba/hsl/hsla, var(--...),
 * or plain CSS color keywords) so invalid or malformed strings cannot break
 * the generated stylesheet.
 */
export function sanitizeCssColor(raw: string): string | null {
  const value = raw.trim();
  if (value.length === 0) {
    return null;
  }
  if (/^#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(value)) {
    return value;
  }
  if (/^[a-zA-Z]{3,24}$/.test(value)) {
    return value;
  }
  if (/^(?:rgb|rgba|hsl|hsla)\([0-9.,%\s/+-]+\)$/.test(value)) {
    return value;
  }
  if (/^var\(--[a-zA-Z0-9_-]+\)$/.test(value)) {
    return value;
  }
  return null;
}

/**
 * Generates the CSS custom property block applied to Obsidian documents for
 * Reminder Plus pills. Only variables are emitted — no inline styles are ever
 * written to notes.
 */
export function buildPillStyleSheet(options: PillAppearanceOptions): string {
  const fontSizePercent = clamp(
    options.fontSizePercent,
    60,
    140,
    DEFAULT_PILL_APPEARANCE.fontSizePercent,
  );
  const paddingX = clamp(
    options.paddingX,
    0,
    24,
    DEFAULT_PILL_APPEARANCE.paddingX,
  );
  const paddingY = clamp(
    options.paddingY,
    0,
    12,
    DEFAULT_PILL_APPEARANCE.paddingY,
  );
  const borderRadius = clamp(
    options.borderRadius,
    0,
    24,
    DEFAULT_PILL_APPEARANCE.borderRadius,
  );

  const vars: Array<string> = [
    `--rp-pill-font-size: ${(fontSizePercent / 100).toFixed(2)}em;`,
    `--rp-pill-padding-x: ${paddingX}px;`,
    `--rp-pill-padding-y: ${paddingY}px;`,
    `--rp-pill-radius: ${borderRadius}px;`,
  ];

  if (options.useCustomColors) {
    const bg = sanitizeCssColor(options.backgroundColor);
    const text = sanitizeCssColor(options.textColor);
    const border = sanitizeCssColor(options.borderColor);
    if (bg !== null) {
      vars.push(`--rp-pill-bg: ${bg};`);
    }
    if (text !== null) {
      vars.push(`--rp-pill-color: ${text};`);
    }
    if (border !== null) {
      vars.push(`--rp-pill-border: ${border};`);
    }
  }

  const upcomingAccent = sanitizeCssColor(options.upcomingColor);
  if (upcomingAccent !== null) {
    vars.push(`--rp-pill-upcoming-accent: ${upcomingAccent};`);
  }
  const dueSoonAccent = sanitizeCssColor(options.dueSoonColor);
  if (dueSoonAccent !== null) {
    vars.push(`--rp-pill-due-soon-accent: ${dueSoonAccent};`);
  }
  const overdueAccent = sanitizeCssColor(options.overdueColor);
  if (overdueAccent !== null) {
    vars.push(`--rp-pill-overdue-accent: ${overdueAccent};`);
  }

  return `:root {\n  ${vars.join("\n  ")}\n}\n`;
}
