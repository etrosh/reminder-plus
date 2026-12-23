import {
  changeReminderFormat,
  kanbanPluginReminderFormat,
  reminderPluginReminderFormat,
  tasksPluginReminderFormat,
} from "model/format";
import { DateTime } from "model/time";
import {
  type ReadingViewEditDeps,
  editReminderFromReadingView,
  normalizeMarkdownForComparison,
  resolveSourceReminder,
} from "./reading-view-edit";

function createFakeVault(initialText: string) {
  let content = initialText;
  const notices: Array<string> = [];
  return {
    get content() {
      return content;
    },
    set content(value: string) {
      content = value;
    },
    notices,
    deps(
      chooseDateTime: ReadingViewEditDeps["chooseDateTime"],
    ): ReadingViewEditDeps {
      return {
        readFile: async () => content,
        processFile: async (_path, transform) => {
          content = transform(content);
          return true;
        },
        chooseDateTime,
        notify: (msg) => notices.push(msg),
      };
    },
  };
}

describe("normalizeMarkdownForComparison", () => {
  test("strips bold, wikilinks, aliases, markdown links, and inline code", () => {
    expect(
      normalizeMarkdownForComparison(
        "Review **important** [[Project Plan|plan]] and [spec](https://example.com) `v2`",
      ),
    ).toBe("Review important plan and spec v2");
  });
});

describe("resolveSourceReminder", () => {
  test("matches a formatted Markdown line from rendered plain text without a row hint", () => {
    const md = [
      "# Notes",
      "- [ ] Review **font tuning** [[Typography]] (@2026-12-23 11:00) #design",
    ].join("\n");

    const resolved = resolveSourceReminder(
      "note.md",
      md,
      {
        title: "Review font tuning Typography #design",
        time: DateTime.parse("2026-12-23 11:00"),
        done: false,
      },
      {},
    );

    expect(resolved).not.toBeNull();
    expect(resolved!.row).toBe(1);
    expect(resolved!.originalLine).toContain("**font tuning** [[Typography]]");
  });

  test("disambiguates duplicate reminders using row hint", () => {
    const md = [
      "- [ ] Call Bob (@2026-12-23 11:00)",
      "- [ ] Other task",
      "- [ ] Call Bob (@2026-12-23 11:00)",
    ].join("\n");

    const resolved = resolveSourceReminder(
      "note.md",
      md,
      {
        title: "Call Bob",
        time: DateTime.parse("2026-12-23 11:00"),
        done: false,
      },
      { row: 2, sectionStart: 0, sectionEnd: 2 },
    );

    expect(resolved).not.toBeNull();
    expect(resolved!.row).toBe(2);
  });
});

describe("editReminderFromReadingView", () => {
  test("updates only the targeted reminder line while preserving formatting, links, tags, and indentation", async () => {
    const vault = createFakeVault(
      [
        "# Tasks",
        "  - [ ] Review **fonts** [[Guide]] (@2026-12-23 11:00) #ui",
        "- [ ] Untouched task (@2026-12-24)",
      ].join("\n"),
    );

    const result = await editReminderFromReadingView(
      vault.deps(async (initialTime) => {
        expect(initialTime.toString()).toBe("2026-12-23 11:00");
        return DateTime.parse("2026-12-25 14:30");
      }),
      "folder/Tasks.md",
      {
        title: "Review fonts Guide #ui",
        time: DateTime.parse("2026-12-23 11:00"),
        done: false,
      },
      () => ({ row: 1, sectionStart: 1, sectionEnd: 2 }),
    );

    expect(result).toBe("applied");
    expect(vault.notices).toEqual([]);
    expect(vault.content).toBe(
      [
        "# Tasks",
        "  - [ ] Review **fonts** [[Guide]] (@2026-12-25 14:30) #ui",
        "- [ ] Untouched task (@2026-12-24)",
      ].join("\n"),
    );
  });

  test("preserves concurrent edits on other lines (e.g. Obsidian Sync inserting lines above)", async () => {
    const vault = createFakeVault(
      ["- [ ] Task A (@2026-12-23 11:00)", "- [ ] Task B (@2026-12-24)"].join(
        "\n",
      ),
    );

    const result = await editReminderFromReadingView(
      vault.deps(async () => {
        // Simulate Obsidian Sync prepending a note line while the calendar is open.
        vault.content =
          "# Synced heading\n\n" + vault.content + "\n- [ ] Synced task";
        return DateTime.parse("2026-12-26 09:00");
      }),
      "Tasks.md",
      {
        title: "Task A",
        time: DateTime.parse("2026-12-23 11:00"),
        done: false,
      },
      () => ({ row: 0, sectionStart: 0, sectionEnd: 1 }),
    );

    expect(result).toBe("applied");
    expect(vault.notices).toEqual([]);
    expect(vault.content).toBe(
      [
        "# Synced heading",
        "",
        "- [ ] Task A (@2026-12-26 09:00)",
        "- [ ] Task B (@2026-12-24)",
        "- [ ] Synced task",
      ].join("\n"),
    );
  });

  test("aborts safely and notifies the user if the reminder line changed while the modal was open", async () => {
    const vault = createFakeVault("- [ ] Task A (@2026-12-23 11:00)");

    const result = await editReminderFromReadingView(
      vault.deps(async () => {
        // Another device changed the reminder's time while the calendar was open.
        vault.content = "- [ ] Task A (@2026-12-30 18:00)";
        return DateTime.parse("2026-12-25 09:00");
      }),
      "folder/Tasks.md",
      {
        title: "Task A",
        time: DateTime.parse("2026-12-23 11:00"),
        done: false,
      },
      () => ({ row: 0 }),
    );

    expect(result).toBe("stale");
    expect(vault.content).toBe("- [ ] Task A (@2026-12-30 18:00)");
    expect(vault.notices).toHaveLength(1);
    expect(vault.notices[0]).toContain("Task A");
    expect(vault.notices[0]).toContain("Tasks");
  });

  test("leaves the file untouched when the user cancels the calendar modal", async () => {
    const original = "- [ ] Task A (@2026-12-23 11:00)";
    const vault = createFakeVault(original);

    const result = await editReminderFromReadingView(
      vault.deps(async () => null),
      "Tasks.md",
      {
        title: "Task A",
        time: DateTime.parse("2026-12-23 11:00"),
        done: false,
      },
      () => ({ row: 0 }),
    );

    expect(result).toBe("cancelled");
    expect(vault.content).toBe(original);
    expect(vault.notices).toEqual([]);
  });

  test("returns unchanged without writing if the selected date/time is identical", async () => {
    let processCalls = 0;
    const content = "- [ ] Task A (@2026-12-23 11:00)";
    const deps: ReadingViewEditDeps = {
      readFile: async () => content,
      processFile: async () => {
        processCalls++;
        return true;
      },
      chooseDateTime: async () => DateTime.parse("2026-12-23 11:00"),
      notify: () => {},
    };

    const result = await editReminderFromReadingView(
      deps,
      "Tasks.md",
      {
        title: "Task A",
        time: DateTime.parse("2026-12-23 11:00"),
        done: false,
      },
      () => ({ row: 0 }),
    );

    expect(result).toBe("unchanged");
    expect(processCalls).toBe(0);
  });

  test("edits Tasks and Kanban format reminders from Reading View without altering syntax", async () => {
    changeReminderFormat([
      reminderPluginReminderFormat,
      tasksPluginReminderFormat,
      kanbanPluginReminderFormat,
    ]);
    try {
      const vault = createFakeVault(
        [
          "- [ ] Prepare slides 📅 2026-12-23 #work",
          "- [ ] Sync board @{2026-12-24}",
        ].join("\n"),
      );

      const tasksRes = await editReminderFromReadingView(
        vault.deps(async () => DateTime.parse("2026-12-28")),
        "Board.md",
        {
          title: "Prepare slides #work",
          time: DateTime.parse("2026-12-23"),
          done: false,
        },
        () => ({ row: 0, sectionStart: 0, sectionEnd: 1 }),
      );
      const kanbanRes = await editReminderFromReadingView(
        vault.deps(async () => DateTime.parse("2026-12-29")),
        "Board.md",
        {
          title: "Sync board",
          time: DateTime.parse("2026-12-24"),
          done: false,
        },
        () => ({ row: 1, sectionStart: 0, sectionEnd: 1 }),
      );

      expect(tasksRes).toBe("applied");
      expect(kanbanRes).toBe("applied");
      expect(vault.content).toBe(
        [
          "- [ ] Prepare slides 📅 2026-12-28 #work",
          "- [ ] Sync board @{2026-12-29}",
        ].join("\n"),
      );
    } finally {
      changeReminderFormat([reminderPluginReminderFormat]);
    }
  });
});
