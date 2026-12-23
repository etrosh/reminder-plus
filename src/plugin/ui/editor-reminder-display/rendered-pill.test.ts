import {
  changeReminderFormat,
  dataviewReminderFormat,
  kanbanPluginReminderFormat,
  reminderPluginReminderFormat,
  tasksPluginReminderFormat,
} from "model/format";
import {
  decorateRenderedTaskItem,
  determineRenderMode,
  findReminderInRenderedText,
} from "./rendered-pill";

// Parsed rather than assigned to `innerHTML`, and built without Obsidian's
// `createEl()` helpers, which jsdom doesn't have.
function taskItem(html: string, task: string = ""): Element {
  const doc = new DOMParser().parseFromString(
    `<ul><li class="task-list-item" data-task="${task}">${html}</li></ul>`,
    "text/html",
  );
  return doc.querySelector("li")!;
}

function pill(): HTMLElement {
  const el = new DOMParser()
    .parseFromString("<span></span>", "text/html")
    .querySelector("span")!;
  el.className = "reminder-pill";
  el.textContent = "PILL";
  return el;
}

describe("findReminderInRenderedText", () => {
  test("locates the reminder in the rendered text", () => {
    const found = findReminderInRenderedText(
      "note.md",
      "call Bob (@2026-08-17)",
      " ",
    );
    expect(found).not.toBeNull();
    expect("call Bob (@2026-08-17)".substring(found!.from, found!.to)).toBe(
      "(@2026-08-17)",
    );
    expect(found!.reminder.title).toBe("call Bob");
  });

  test("returns null when the text holds no reminder", () => {
    expect(findReminderInRenderedText("note.md", "call Bob", " ")).toBeNull();
  });
});

describe("decorateRenderedTaskItem", () => {
  test("replaces the reminder text of a task rendered inside a callout", () => {
    const item = taskItem(
      `<input type="checkbox"> call Bob (@2026-08-17)`,
      " ",
    );

    expect(decorateRenderedTaskItem(item, "note.md", pill)).toBe(true);
    expect(item.querySelectorAll(".reminder-pill")).toHaveLength(1);
    expect(item.textContent).toBe(" call Bob PILL");
  });

  test("keeps the text around the reminder intact", () => {
    const item = taskItem(`(@2026-08-17) call <strong>Bob</strong> today`);

    expect(decorateRenderedTaskItem(item, "note.md", pill)).toBe(true);
    expect(item.textContent).toBe("PILL call Bob today");
    expect(item.querySelector("strong")!.textContent).toBe("Bob");
  });

  test("leaves a task without a reminder untouched", () => {
    const item = taskItem("call Bob");

    expect(decorateRenderedTaskItem(item, "note.md", pill)).toBe(false);
    expect(item.textContent).toBe("call Bob");
  });

  test("ignores the reminder of a nested task item", () => {
    const item = taskItem(
      `call Bob<ul><li class="task-list-item">nested (@2026-08-17)</li></ul>`,
    );

    expect(decorateRenderedTaskItem(item, "note.md", pill)).toBe(false);
    expect(item.querySelectorAll(".reminder-pill")).toHaveLength(0);
  });

  test("decorates both parent and nested task items independently", () => {
    const item = taskItem(
      `<input type="checkbox"> parent (@2026-12-23 11:00)<ul><li class="task-list-item" data-task=" "><input type="checkbox"> child (@2026-12-24)</li></ul>`,
      " ",
    );
    const child = item.querySelector("ul li.task-list-item")!;

    expect(decorateRenderedTaskItem(item, "note.md", pill)).toBe(true);
    expect(decorateRenderedTaskItem(child, "note.md", pill)).toBe(true);
    expect(item.querySelectorAll(".reminder-pill")).toHaveLength(2);
  });

  test("preserves links and tags adjacent to the reminder", () => {
    const item = taskItem(
      `<input type="checkbox"> Check <a class="internal-link" data-href="Project">Project</a> (@2026-12-23 11:00) <a class="tag" href="#work">#work</a>`,
      " ",
    );

    expect(decorateRenderedTaskItem(item, "note.md", pill)).toBe(true);
    expect(item.querySelectorAll(".reminder-pill")).toHaveLength(1);
    expect(item.querySelector("a.internal-link")?.textContent).toBe("Project");
    expect(item.querySelector("a.tag")?.textContent).toBe("#work");
  });

  test("replaces a reminder whose date is split across multiple HTML nodes (daily note link)", () => {
    const item = taskItem(
      `<input type="checkbox"> Call Bob (@<a class="internal-link" data-href="2026-12-23">2026-12-23</a> 11:00) <a class="tag" href="#urgent">#urgent</a>`,
      " ",
    );

    expect(decorateRenderedTaskItem(item, "note.md", pill)).toBe(true);
    expect(item.querySelectorAll(".reminder-pill")).toHaveLength(1);
    expect(item.querySelector("a.internal-link")).toBeNull();
    expect(item.querySelector("a.tag")?.textContent).toBe("#urgent");
    expect(item.textContent).toBe(" Call Bob PILL #urgent");
  });

  test("leaves the DOM untouched when a multi-node span would partially split an external link", () => {
    const item = taskItem(
      `<input type="checkbox"> <a href="https://example.com">Link text (@2026-12-23</a> 11:00)`,
      " ",
    );

    expect(decorateRenderedTaskItem(item, "note.md", pill)).toBe(false);
    expect(item.querySelectorAll(".reminder-pill")).toHaveLength(0);
    expect(item.querySelector("a")?.textContent).toBe("Link text (@2026-12-23");
  });

  test("is idempotent when called more than once on the same task item", () => {
    const item = taskItem(
      `<input type="checkbox"> Task (@2026-12-23 11:00)`,
      " ",
    );

    expect(decorateRenderedTaskItem(item, "note.md", pill)).toBe(true);
    expect(decorateRenderedTaskItem(item, "note.md", pill)).toBe(false);
    expect(item.querySelectorAll(".reminder-pill")).toHaveLength(1);
  });

  test("recognizes Tasks, Kanban, and Dataview formats when enabled", () => {
    changeReminderFormat([
      reminderPluginReminderFormat,
      tasksPluginReminderFormat,
      kanbanPluginReminderFormat,
      dataviewReminderFormat,
    ]);
    try {
      const tasksItem = taskItem(
        `<input type="checkbox"> Ship release 📅 2026-12-24`,
        " ",
      );
      const kanbanItem = taskItem(
        `<input type="checkbox"> Plan sprint @{2026-12-25}`,
        " ",
      );
      const dataviewItem = taskItem(
        `<input type="checkbox"> Review budget [due:: 2026-12-26]`,
        " ",
      );

      expect(decorateRenderedTaskItem(tasksItem, "note.md", pill)).toBe(true);
      expect(decorateRenderedTaskItem(kanbanItem, "note.md", pill)).toBe(true);
      expect(decorateRenderedTaskItem(dataviewItem, "note.md", pill)).toBe(
        true,
      );
      expect(tasksItem.textContent).toBe(" Ship release PILL");
      expect(kanbanItem.textContent).toBe(" Plan sprint PILL");
      expect(dataviewItem.textContent).toBe(" Review budget PILL");
    } finally {
      changeReminderFormat([reminderPluginReminderFormat]);
    }
  });
});

describe("determineRenderMode", () => {
  afterEach(() => {
    document.body.replaceChildren();
  });

  test("returns live-preview-block inside .cm-embed-block", () => {
    const wrapper = document.createElement("div");
    wrapper.className = "cm-embed-block";
    const el = document.createElement("div");
    wrapper.appendChild(el);
    document.body.appendChild(wrapper);

    expect(determineRenderMode(el)).toBe("live-preview-block");
  });

  test("returns reading-view inside .markdown-preview-view", () => {
    const wrapper = document.createElement("div");
    wrapper.className = "markdown-preview-view";
    const el = document.createElement("div");
    wrapper.appendChild(el);
    document.body.appendChild(wrapper);

    expect(determineRenderMode(el)).toBe("reading-view");
  });

  test("returns reading-view for detached sections being prepared by Obsidian", () => {
    const el = document.createElement("div");

    expect(determineRenderMode(el)).toBe("reading-view");
  });

  test("ignores elements inside .reminder-markdown", () => {
    const wrapper = document.createElement("span");
    wrapper.className = "reminder-markdown";
    const el = document.createElement("div");
    wrapper.appendChild(el);
    document.body.appendChild(wrapper);

    expect(determineRenderMode(el)).toBe("ignore");
  });

  test("ignores unrelated connected containers", () => {
    const el = document.createElement("div");
    document.body.appendChild(el);

    expect(determineRenderMode(el)).toBe("ignore");
  });
});
