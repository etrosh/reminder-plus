import { Reminder } from "model/reminder";
import { DateTime, Time } from "model/time";
import {
  DEFAULT_PILL_APPEARANCE,
  buildPillPresentation,
  buildPillStyleSheet,
  classifyPillStatus,
  formatPillDate,
  sanitizeCssColor,
} from "./pill-style";

describe("classifyPillStatus", () => {
  const defaultTime = Time.parse("09:00");
  const now = DateTime.parse("2026-12-23 11:00");

  test("marks past reminders as overdue", () => {
    const past = Reminder.ofLine(
      "a.md",
      "Past",
      DateTime.parse("2026-12-23 09:00"),
      0,
      false,
    );
    const yesterday = Reminder.ofLine(
      "a.md",
      "Yesterday",
      DateTime.parse("2026-12-22"),
      1,
      false,
    );

    expect(classifyPillStatus(past, defaultTime, now)).toBe("overdue");
    expect(classifyPillStatus(yesterday, defaultTime, now)).toBe("overdue");
  });

  test("marks today's not-yet-expired reminders as due-soon", () => {
    const laterToday = Reminder.ofLine(
      "a.md",
      "Later today",
      DateTime.parse("2026-12-23 16:00"),
      0,
      false,
    );
    const dateOnlyBeforeDefault = Reminder.ofLine(
      "a.md",
      "Today date-only",
      DateTime.parse("2026-12-23"),
      1,
      false,
    );

    expect(classifyPillStatus(laterToday, defaultTime, now)).toBe("due-soon");
    expect(
      classifyPillStatus(
        dateOnlyBeforeDefault,
        defaultTime,
        DateTime.parse("2026-12-23 08:00"),
      ),
    ).toBe("due-soon");
  });

  test("marks future and completed reminders as upcoming", () => {
    const tomorrow = Reminder.ofLine(
      "a.md",
      "Tomorrow",
      DateTime.parse("2026-12-24 10:00"),
      0,
      false,
    );
    const completedPast = Reminder.ofLine(
      "a.md",
      "Done",
      DateTime.parse("2026-12-01 10:00"),
      1,
      true,
    );

    expect(classifyPillStatus(tomorrow, defaultTime, now)).toBe("upcoming");
    expect(classifyPillStatus(completedPast, defaultTime, now)).toBe(
      "upcoming",
    );
  });
});

describe("formatPillDate", () => {
  const withTime = DateTime.parse("2026-12-23 11:00");
  const dateOnly = DateTime.parse("2026-12-24");

  test("formats DD/MM/YYYY HH:mm and omits time for date-only reminders", () => {
    expect(formatPillDate(withTime, "dd-mm-yyyy-time")).toBe(
      "23/12/2026 11:00",
    );
    expect(formatPillDate(dateOnly, "dd-mm-yyyy-time")).toBe("24/12/2026");
  });

  test("formats DD/MM/YYYY without time", () => {
    expect(formatPillDate(withTime, "dd-mm-yyyy")).toBe("23/12/2026");
    expect(formatPillDate(dateOnly, "dd-mm-yyyy")).toBe("24/12/2026");
  });

  test("formats YYYY-MM-DD HH:mm and YYYY-MM-DD", () => {
    expect(formatPillDate(withTime, "yyyy-mm-dd-time")).toBe(
      "2026-12-23 11:00",
    );
    expect(formatPillDate(dateOnly, "yyyy-mm-dd-time")).toBe("2026-12-24");
    expect(formatPillDate(withTime, "yyyy-mm-dd")).toBe("2026-12-23");
  });

  test("formats using the plugin's configured DATE_TIME_FORMATTER", () => {
    expect(formatPillDate(withTime, "plugin")).toBe("2026-12-23 11:00");
    expect(formatPillDate(dateOnly, "plugin")).toBe("2026-12-24");
  });
});

describe("buildPillPresentation", () => {
  test("selects distinct icons for timed vs date-only reminders and respects showIcon=false", () => {
    const timed = Reminder.ofLine(
      "a.md",
      "Timed",
      DateTime.parse("2026-12-25 11:00"),
      0,
      false,
    );
    const dateOnly = Reminder.ofLine(
      "a.md",
      "DateOnly",
      DateTime.parse("2026-12-25"),
      1,
      false,
    );
    const now = DateTime.parse("2026-12-23 10:00");

    expect(
      buildPillPresentation(timed, DEFAULT_PILL_APPEARANCE, undefined, now),
    ).toEqual({
      icon: "⏰",
      text: "25/12/2026 11:00",
      status: "upcoming",
      showStateStyles: true,
    });
    expect(
      buildPillPresentation(dateOnly, DEFAULT_PILL_APPEARANCE, undefined, now),
    ).toEqual({
      icon: "📅",
      text: "25/12/2026",
      status: "upcoming",
      showStateStyles: true,
    });
    expect(
      buildPillPresentation(
        timed,
        { ...DEFAULT_PILL_APPEARANCE, showIcon: false },
        undefined,
        now,
      ).icon,
    ).toBe("");
  });
});

describe("buildPillStyleSheet and sanitizeCssColor", () => {
  test("validates safe CSS colors and rejects injections", () => {
    expect(sanitizeCssColor("#ff5500")).toBe("#ff5500");
    expect(sanitizeCssColor("rgba(255, 0, 0, 0.2)")).toBe(
      "rgba(255, 0, 0, 0.2)",
    );
    expect(sanitizeCssColor("var(--color-red)")).toBe("var(--color-red)");
    expect(sanitizeCssColor("red; background: url(evil)")).toBeNull();
    expect(sanitizeCssColor("")).toBeNull();
  });

  test("emits clamped CSS variables and omits custom colors when disabled", () => {
    const css = buildPillStyleSheet({
      ...DEFAULT_PILL_APPEARANCE,
      useCustomColors: false,
      backgroundColor: "#112233",
      fontSizePercent: 200,
      paddingX: -5,
    });

    expect(css).toContain("--rp-pill-font-size: 1.40em;");
    expect(css).toContain("--rp-pill-padding-x: 0px;");
    expect(css).not.toContain("--rp-pill-bg:");
  });

  test("emits custom color and state accent variables when provided", () => {
    const css = buildPillStyleSheet({
      ...DEFAULT_PILL_APPEARANCE,
      useCustomColors: true,
      backgroundColor: "#1e293b",
      textColor: "#f8fafc",
      borderColor: "#475569",
      overdueColor: "#ef4444",
    });

    expect(css).toContain("--rp-pill-bg: #1e293b;");
    expect(css).toContain("--rp-pill-color: #f8fafc;");
    expect(css).toContain("--rp-pill-border: #475569;");
    expect(css).toContain("--rp-pill-overdue-accent: #ef4444;");
  });
});
